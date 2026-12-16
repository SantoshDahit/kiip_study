/* Optional Google sign-in: saves the kiip_ progress to Firestore (users/{uid}) and merges it between devices.
   The config only names the project. Access is limited by the rules in firestore.rules. */
const SDK = 'https://www.gstatic.com/firebasejs/13.5.1/';
const CONFIG = {
  apiKey: 'AIzaSyAeLcsO-PwW8q6pKH1stBpLSnXcjOBPlqk',
  authDomain: 'kiip-study-a1fdc.firebaseapp.com',
  projectId: 'kiip-study-a1fdc',
  appId: '1:182216271827:web:6443e6c87b69afacb8b126'
};
const $ = id => document.getElementById(id), LS = localStorage;
/* stays on the device: screen position, settings, and a mock test that is still running */
const SKIP = new Set(['kiip_exam', 'kiip_pkCur', 'kiip_unit', 'kiip_ocur', 'kiip_vtopic', 'kiip_vsize', 'kiip_slow', 'kiip_hwOn', 'kiip_rdLv', 'kiip_goalDay']);
const mine = k => /^kiip_/.test(k) && !SKIP.has(k);

/* ---------- merge ---------- */
const isO = v => v && typeof v === 'object' && !Array.isArray(v);
const canon = v => JSON.stringify(v, (_, x) => isO(x) ? Object.fromEntries(Object.keys(x).sort().map(k => [k, x[k]])) : x);
const eq = (a, b) => canon(a) === canon(b);
/* b = last synced copy on this device, l = this device now, r = online copy */
function merge(b, l, r, path = []) {
  if (eq(l, r) || eq(r, b)) return l;
  if (eq(l, b)) return r;
  if (l === undefined) return r;
  if (r === undefined) return l;
  const top = path[0] || '';
  if (top === 'kiip_srs' && path.length === 2) return (l.n || 0) >= (r.n || 0) ? l : r;
  if (top === 'kiip_streak') return l.last !== r.last ? (l.last > r.last ? l : r) : (l.n >= r.n ? l : r);
  if (top === 'kiip_today' && path.length === 1 && l.dn !== r.dn) return l.dn > r.dn ? l : r;
  if (top === 'kiip_place' || /^kiip_of_/.test(top)) return b === undefined ? r : l;
  if (top === 'kiip_mock') return l.length >= r.length ? l : r;
  if (top === 'kiip_exams') return [...new Map([...r, ...l].map(x => [canon(x), x])).values()].sort((x, y) => x.d < y.d ? -1 : x.d > y.d ? 1 : 0).slice(-20);
  if (Array.isArray(l) && Array.isArray(r)) {
    const gone = new Set((Array.isArray(b) ? b : []).filter(x => !l.includes(x) || !r.includes(x)));
    return [...new Set([...r, ...l])].filter(x => !gone.has(x));
  }
  if (isO(l) && isO(r)) {
    const o = {};
    for (const k of new Set([...Object.keys(r), ...Object.keys(l)])) {
      const v = merge(isO(b) ? b[k] : undefined, l[k], r[k], [...path, k]);
      if (v !== undefined) o[k] = v;
    }
    return o;
  }
  if (typeof l === 'number' && typeof r === 'number') return Math.max(l, r);
  if (typeof l === 'boolean' && typeof r === 'boolean') return l || r;
  if (/^kiip_oa_/.test(top)) return String(l).length >= String(r).length ? l : r;
  return b === undefined ? r : l;
}

/* ---------- this browser ---------- */
const parse = (t, d) => { try { return JSON.parse(t); } catch (e) { return d; } };
function snap() {
  const o = {};
  for (let i = 0; i < LS.length; i++) { const k = LS.key(i); if (mine(k)) { const v = parse(LS.getItem(k)); if (v !== undefined) o[k] = v; } }
  return o;
}
const rawSet = Storage.prototype.setItem;
const getBase = () => parse(LS.getItem('ksync_base'), {}) || {};
const setBase = o => rawSet.call(LS, 'ksync_base', JSON.stringify(o));
let quiet = false;
Storage.prototype.setItem = function (k, v) { rawSet.call(this, k, v); if (this === LS && user && !quiet && mine(String(k))) later(); };

/* The page keeps scores in memory, so online changes are written only together with a reload. */
function apply(next, seen) {
  if (!eq(snap(), seen)) { later(); return; }
  quiet = true;
  try {
    Object.keys(seen).forEach(k => { if (!(k in next)) LS.removeItem(k); });
    Object.entries(next).forEach(([k, v]) => { if (!eq(v, seen[k])) rawSet.call(LS, k, JSON.stringify(v)); });
    setBase(next);
  } catch (e) { quiet = false; show('error', 'This browser has no space left to store the progress.'); return; }
  sessionStorage.setItem('ksync_at', Date.now());
  location.reload();
}
const inQuiz = () => ['.rqb .rqq-o', '#vocab .opts', '#win', '#panel .opts', '#fxB'].some(s => { const e = document.querySelector(s); return e && e.offsetParent !== null; });
let touched = false;
['pointerdown', 'keydown'].forEach(t => addEventListener(t, () => { touched = true; }, { capture: true, passive: true }));

/* ---------- online ---------- */
let fb = null, user = null, timer = 0, running = false, again = false, waiting = null;
let loading = null;
const load = () => loading || (loading = (async () => {
  const [a, au, fs] = await Promise.all(['app', 'auth', 'firestore-lite'].map(n => import(SDK + 'firebase-' + n + '.js')));
  const app = a.initializeApp(CONFIG), auth = au.getAuth(app);
  fb = { au, fs, auth, db: fs.getFirestore(app) };
  au.onAuthStateChanged(auth, onUser);
})().catch(e => { loading = null; throw e; }));

const later = (ms = 3000) => { clearTimeout(timer); timer = setTimeout(() => sync(), ms); };
async function sync(force) {
  if (!user || !fb) return;
  if (running) { again = true; return; }
  running = true; clearTimeout(timer); show('saving');
  const me = user.uid;
  try {
    let L, M;
    await fb.fs.runTransaction(fb.db, async tx => {
      const ref = fb.fs.doc(fb.db, 'users', me), s = await tx.get(ref);
      L = snap();
      const R = s.exists() ? parse(s.data().d, {}) : {};
      M = merge(s.exists() ? getBase() : {}, L, R) || {};
      if (!s.exists() || !eq(M, R)) tx.set(ref, { v: 1, d: JSON.stringify(M), at: fb.fs.serverTimestamp() });
    });
    if (!user || user.uid !== me) return;
    setBase(L); rawSet.call(LS, 'ksync_uid', me);
    if (eq(M, L)) { waiting = null; show('saved'); }
    else {
      waiting = [M, L];
      const justDid = Date.now() - (+sessionStorage.getItem('ksync_at') || 0) < 15000;
      if (force || (!touched && !inQuiz() && !justDid)) apply(M, L); else show('waiting');
    }
  } catch (e) {
    const c = String(e && e.code || '');
    show('error', /permission-denied/.test(c) ? 'The online storage refused access. Your progress is still safe in this browser.'
      : !navigator.onLine || /unavailable|network/.test(c) ? 'You are offline. Your progress will be saved when you are back online.'
      : 'Could not save online right now. Your progress is still safe in this browser.');
  } finally { running = false; if (again) { again = false; later(); } }
}

let clicked = false;
async function onUser(u) {
  user = u;
  if (!u) { LS.removeItem('ksync_on'); show('out'); return; }
  rawSet.call(LS, 'ksync_on', '1');
  const owner = LS.getItem('ksync_uid');
  if (owner && owner !== u.uid) {
    if (!confirm('The progress in this browser belongs to another Google account. Continue and replace it with the progress of ' + (u.email || 'this account') + '?')) { await fb.au.signOut(fb.auth); return; }
    quiet = true; Object.keys(snap()).forEach(k => LS.removeItem(k)); quiet = false;
    LS.removeItem('ksync_base'); LS.removeItem('ksync_uid');
    await sync(true); if (!waiting) location.reload(); return;
  }
  const f = clicked; clicked = false; await sync(f);
}
async function signIn() {
  const b = $('syIn'); b.disabled = true;
  try { await load(); clicked = true; await fb.au.signInWithPopup(fb.auth, new fb.au.GoogleAuthProvider()); }
  catch (e) {
    clicked = false; const c = String(e && e.code || '');
    if (!/popup-closed|cancelled-popup/.test(c)) show('out', /popup-blocked/.test(c) ? 'Your browser blocked the sign-in window. Press the button once more, or allow pop-ups for this site.'
      : 'Sign-in did not work. Check your internet. If you opened this page inside another app (such as KakaoTalk), open it in Chrome or Safari.');
  }
  b.disabled = false;
}

/* ---------- card on Home ---------- */
function show(st, msg) {
  const on = st !== 'out';
  $('syOut').hidden = on; $('syOn').hidden = !on;
  $('syErr').textContent = !on && msg || ''; $('syErr').hidden = on || !msg;
  if (!on) return;
  $('syMail').textContent = user && user.email || 'your Google account';
  $('syState').textContent = { saving: 'Saving…', saved: 'Progress saved ✓', waiting: 'New progress from your other device', error: 'Not saved online yet' }[st];
  $('syMsg').textContent = st === 'error' ? msg : st === 'waiting' ? 'Load it when you are ready. The page will reload.' : 'It saves by itself. Sign in with the same account on your other devices to continue there.';
  $('syLoad').hidden = st !== 'waiting'; $('syRetry').hidden = st !== 'error';
}
$('syIn').onclick = signIn;
$('syOff').onclick = async () => { await sync(); await fb.au.signOut(fb.auth); };
$('syLoad').onclick = () => sync(true);
$('syRetry').onclick = () => sync();
document.addEventListener('visibilitychange', () => { if (!user) return; if (document.hidden) { if (!eq(snap(), getBase())) sync(); } else { touched = false; sync(); } });
addEventListener('online', () => sync());
/* loaded at once for signed-in users, otherwise only when the card comes into view (so the sign-in window opens without delay) */
if (LS.getItem('ksync_on')) { $('syOut').hidden = true; load().catch(() => { $('syOut').hidden = false; }); }
else new IntersectionObserver((es, o) => { if (es.some(e => e.isIntersecting)) { o.disconnect(); load().catch(() => {}); } }).observe($('copyProg'));
