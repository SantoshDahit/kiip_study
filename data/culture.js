/* Floating Korean culture in the side margins (wide screens only).
   Each item: [korean name, english name, short meaning, svg body or {g:'glyph'}].
   Drawings are simple original line art (viewBox 0 0 48 48). */
(() => {
const S = 'stroke="currentColor" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"';
const F = (c, o = .6) => `fill="${c}" fill-opacity="${o}" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"`;
const RED = '#cd2e3a', BLUE = '#2a5db0', PINK = '#f4b6cf', GOLD = '#f2c94c', GREEN = '#7cc47a', JADE = '#a8d5a2', BROWN = '#b07a4a', WHITE = '#ffffff';
const svg = b => `<svg viewBox="0 0 48 48">${b}</svg>`;

const ITEMS = [
['태극', 'Taegeuk', 'balance of yin and yang, centre of the flag', svg(`<path d="M4 24A20 20 0 0 1 44 24A10 10 0 0 1 24 24A10 10 0 0 0 4 24Z" fill="${RED}" fill-opacity=".75"/><path d="M4 24A20 20 0 0 0 44 24A10 10 0 0 1 24 24A10 10 0 0 0 4 24Z" fill="${BLUE}" fill-opacity=".75"/><circle cx="24" cy="24" r="20" ${S}/>`)],
['무궁화', 'Rose of Sharon', 'national flower: "never fading"', svg([0,72,144,216,288].map(a => `<ellipse cx="24" cy="13" rx="7.5" ry="11" transform="rotate(${a} 24 24)" ${F(PINK,.55)} stroke-width="1.2"/>`).join('') + `<circle cx="24" cy="24" r="4.5" fill="#c2185b" fill-opacity=".85"/>`)],
['부채', 'Folding fan', 'fan dance and summer cool', svg(`<path d="M24 42L5 20A26 26 0 0 1 43 20Z" ${F('#e7b48c',.4)}/>` + [[10,14],[16,10],[24,8],[32,10],[38,14]].map(([x,y]) => `<path d="M24 42L${x} ${y}" ${S} opacity=".7"/>`).join('') + `<circle cx="24" cy="41" r="1.8" fill="currentColor"/>`)],
['방패연', 'Shield kite', 'flown at New Year to send bad luck away', svg(`<rect x="12" y="6" width="24" height="28" rx="1.5" ${F(WHITE,.2)}/><circle cx="24" cy="20" r="5" ${S}/><path d="M12 6L36 34M36 6L12 34M24 6v28M12 20h24" ${S} opacity=".55"/><path d="M12 6h24v4H12z" fill="${RED}" fill-opacity=".75"/><path d="M24 34c-3 4 3 6 0 12" ${S}/>`)],
['청사초롱', 'Blue-red lantern', 'welcomes guests at weddings', svg(`<path d="M24 2v5M20 39v7M24 39v8M28 39v7" ${S}/><rect x="13" y="7" width="22" height="4" rx="1" fill="currentColor" fill-opacity=".6"/><path d="M14 11h20v13H14z" fill="${RED}" fill-opacity=".75"/><path d="M14 24h20v11H14z" fill="${BLUE}" fill-opacity=".75"/><rect x="14" y="11" width="20" height="24" ${S}/><rect x="13" y="35" width="22" height="4" rx="1" fill="currentColor" fill-opacity=".6"/>`)],
['한옥', 'Hanok', 'traditional house with 온돌 floor heating', svg(`<path d="M3 21C10 21 14 12 24 10C34 12 38 21 45 21C40 22 37 21 24 20C11 21 8 22 3 21Z" ${F('currentColor',.35)}/><path d="M9 21v19h30V21M14 26h20v14M19 26v14M29 26v14M5 40h38" ${S}/>`)],
['복주머니', 'Lucky pouch', 'New Year gift: "carry your 복 (luck)"', svg(`<path d="M17 16c-9 8-11 26 7 26s16-18 7-26" ${F('#c2185b',.5)}/><path d="M15 13c4 3 14 3 18 0M18 15c-2-6 1-9 6-9s8 3 6 9" ${S}/><path d="M21 28l3 3 3-3-3-3z" fill="${GOLD}" fill-opacity=".95"/>`)],
['N서울타워', 'N Seoul Tower', 'landmark on 남산 with love locks', svg(`<path d="M24 2v8M21 10h6l-1 6h-4zM22 22l-1 18h6l-1-18M14 42c4-4 16-4 20 0" ${S}/><ellipse cx="24" cy="19" rx="7" ry="3.5" ${F('currentColor',.35)}/>`)],
['송편', 'Songpyeon', 'half-moon rice cake for 추석', svg(`<path d="M6 30C6 18 18 12 30 14C40 16 44 24 42 30Z" ${F(JADE,.6)}/><path d="M12 30C12 22 20 18 28 19" ${S} opacity=".6"/><path d="M8 36h34" ${S} opacity=".5"/>`)],
['한복', 'Hanbok', 'traditional clothes for holidays and weddings', svg(`<path d="M17 6l7 5 7-5 5 4-4 7H16l-4-7z" ${F(GOLD,.6)}/><path d="M24 11l-4 6h8z" ${F(WHITE,.6)}/><path d="M24 17l5 6M26 17l1 9" stroke="${RED}" stroke-width="2" stroke-linecap="round"/><path d="M16 17h16l7 25H9z" ${F(RED,.55)}/><path d="M18 30h12" ${S} opacity=".5"/>`)],
['갓', 'Gat', 'Joseon scholar\'s horsehair hat', svg(`<ellipse cx="24" cy="30" rx="20" ry="5" ${F('#2b2b3a',.55)}/><path d="M17 29V16c0-4 14-4 14 0v13" ${F('#2b2b3a',.55)}/><path d="M17 33c0 6 3 10 7 12M31 33c0 6-3 10-7 12" ${S} opacity=".7"/>`)],
['장구', 'Janggu', 'hourglass drum of 풍물 folk music', svg(`<path d="M6 12l14 8v8L6 36z" ${F(RED,.55)}/><path d="M42 12l-14 8v8l14 8z" ${F(BLUE,.55)}/><path d="M20 22h8v4h-8z" ${F(GOLD,.8)}/><path d="M6 12l36 24M42 12L6 36" ${S} opacity=".45"/><path d="M38 6l-6 10" ${S}/>`)],
['김치', 'Kimchi', 'fermented cabbage, made together at 김장', svg(`<path d="M10 34C8 22 14 10 24 8c10 2 16 14 14 26-6 6-22 6-28 0Z" ${F(RED,.55)}/><path d="M24 10v28M24 18l-7-4M24 18l7-4M24 26l-8-4M24 26l8-4" ${S} opacity=".6"/><path d="M10 34c6 5 22 5 28 0" stroke="${GREEN}" stroke-width="3" fill="none" stroke-linecap="round"/>`)],
['비빔밥', 'Bibimbap', 'rice "mixed" with vegetables and 고추장', svg(`<path d="M5 22h38c0 12-8 18-19 18S5 34 5 22z" ${F('currentColor',.3)}/><circle cx="24" cy="18" r="4" fill="${GOLD}" fill-opacity=".95"/><circle cx="24" cy="18" r="1.6" fill="#f08a24"/><path d="M10 21c2-4 5-5 8-4M30 17c3-1 6 0 8 4" stroke="${GREEN}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M16 21c1-3 3-3 4-2" stroke="${RED}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M28 21c1-2 4-2 5 0" stroke="${BROWN}" stroke-width="3" fill="none" stroke-linecap="round"/>`)],
['떡국', 'Tteokguk', 'New Year soup: eat it and you are a year older', svg(`<path d="M5 20h38c0 12-8 18-19 18S5 32 5 20z" ${F('currentColor',.3)}/>` + [[14,18],[22,16],[30,18],[18,20],[27,20],[35,19]].map(([x,y]) => `<ellipse cx="${x}" cy="${y}" rx="4" ry="2" ${F(WHITE,.85)} stroke-width="1"/>`).join('') + `<path d="M20 14l3-2 3 2" stroke="${GOLD}" stroke-width="2" fill="none"/>`)],
['거북선', 'Turtle ship', 'iron-roofed warship of 이순신', svg(`<path d="M4 30h40l-5 8H9z" ${F(BROWN,.6)}/><path d="M8 30c2-10 30-10 32 0" ${F('currentColor',.35)}/>` + [12,17,22,27,32,37].map(x => `<path d="M${x} 24l1-3 1 3" ${S}/>`).join('') + `<path d="M40 27c3-1 5-4 4-7l-3 3" ${F(RED,.6)}/><path d="M24 22V8M24 9l9 6H24" ${S}/>`)],
['하회탈', 'Hahoe mask', 'smiling mask of the 하회 village mask dance', svg(`<path d="M10 18c0-10 28-10 28 0v8c0 12-6 18-14 18s-14-6-14-18z" ${F('#e8c49a',.65)}/><path d="M14 20c2-3 6-3 8 0M26 20c2-3 6-3 8 0M15 31c5 6 13 6 18 0M22 26l2 2" ${S}/>`)],
['윷놀이', 'Yutnori', 'stick-throwing board game at 설날', svg([8,17,26,35].map((x,i) => `<rect x="${x}" y="${i%2?10:14}" width="6" height="26" rx="3" ${F(i===3?WHITE:BROWN,.6)} transform="rotate(${[-12,-4,6,14][i]} ${x+3} 26)"/>`).join(''))],
['제기', 'Jegi', 'shuttlecock you kick to keep it in the air', svg(`<circle cx="24" cy="36" r="5" ${F(GOLD,.8)}/><path d="M24 31C14 24 12 12 16 6M24 31c-4-8-4-18 0-25M24 31c4-8 4-18 0-25M24 31c10-7 12-19 8-25" ${S}/><path d="M16 6c3 2 5 2 8 0 3 2 5 2 8 0" stroke="${RED}" stroke-width="2" fill="none"/>`)],
['첨성대', 'Cheomseongdae', 'Silla star observatory, about 1,400 years old', svg(`<path d="M18 6h12v4H18zM19 10c-1 10-6 18-7 32h24c-1-14-6-22-7-32z" ${F('#d9c3a0',.55)}/><path d="M15 20h18M14 26h20M13 32h22M12 38h24" ${S} opacity=".5"/><rect x="21" y="20" width="6" height="6" fill="#2b2b3a" fill-opacity=".6"/><path d="M8 42h32" ${S}/>`)],
['인삼', 'Ginseng', 'famous Korean root for health', svg(`<path d="M24 16c-3 6-4 12-3 18l-5 8M21 30l-7 2M24 22c3 6 3 12 1 18l4 6M26 32l7 1" stroke="#d9b38c" stroke-width="3.2" fill="none" stroke-linecap="round"/><path d="M24 16V8M24 8l-6-4M24 8l6-4M24 8V2" ${S}/><circle cx="24" cy="3" r="2" fill="${RED}" fill-opacity=".9"/><path d="M18 4c-3 0-5 2-5 4M30 4c3 0 5 2 5 4" stroke="${GREEN}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`)],
['까치', 'Magpie', 'bird that brings good news', svg(`<path d="M8 26c4-8 12-10 18-8l8-6 2 3-6 6c2 6-2 12-10 12-6 0-10-3-12-7z" ${F('#2b2b3a',.6)}/><path d="M14 26c3 3 8 3 12 0" fill="${WHITE}" fill-opacity=".85" stroke="none"/><path d="M8 26L2 30M30 27l12 10M18 37l-2 6M22 37l1 6" ${S}/><circle cx="31" cy="14" r="1" fill="currentColor"/>`)],
['학', 'Crane', 'symbol of long life', svg(`<path d="M8 30c6-4 14-4 20-2l8-14c1-3 4-4 6-2l-4 2-8 16c-2 6-12 8-22 0z" ${F(WHITE,.6)}/><path d="M8 30l-4-4M20 34l-2 10M24 33l1 11" ${S}/><circle cx="41" cy="11" r="1.6" fill="${RED}"/><path d="M8 30c4 1 8 0 10-2" stroke="#2b2b3a" stroke-width="2" fill="none"/>`)],
['매듭', 'Maedeup', 'decorative knot for good wishes', svg(`<path d="M24 4l10 10-10 10-10-10z" ${F(RED,.6)}/><path d="M24 10l4 4-4 4-4-4z" ${S}/><path d="M24 24v4" ${S}/><path d="M18 28h12l-2 16h-8z" ${F(RED,.55)}/><path d="M21 30v12M24 30v13M27 30v12" ${S} opacity=".6"/>`)],
['연등', 'Lotus lantern', 'lit on Buddha\'s Birthday', svg(`<path d="M24 10c-4 6-4 14 0 22 4-8 4-16 0-22z" ${F(PINK,.7)}/><path d="M24 32c-6-4-12-10-14-18 6 1 12 6 14 18zM24 32c6-4 12-10 14-18-6 1-12 6-14 18z" ${F(PINK,.55)}/><path d="M24 32c-8 0-14-4-18-10 6-1 14 2 18 10zM24 32c8 0 14-4 18-10-6-1-14 2-18 10z" ${F('#f7d3e2',.6)}/><path d="M24 2v8M24 32v8" ${S}/>`)],
['장독', 'Onggi jar', 'clay jars for 된장, 고추장 and 간장', svg(`<path d="M16 10h16v4H16z" ${F(BROWN,.7)}/><path d="M16 14c-8 4-10 12-8 20 2 6 8 8 16 8s14-2 16-8c2-8 0-16-8-20z" ${F(BROWN,.6)}/><path d="M12 26c8 2 16 2 24 0" ${S} opacity=".5"/>`)],
['가야금', 'Gayageum', '12-string zither', svg(`<path d="M6 34L40 8l4 5-34 26z" ${F(BROWN,.55)}/>` + [0,1,2,3,4].map(i => `<path d="M${10+i*1.2} ${33-i*1.6}L${41+i*0.6} ${10.5+i*1}" stroke="currentColor" stroke-width=".8" opacity=".7"/>`).join('') + [16,22,28,34].map((x,i) => `<path d="M${x} ${29-i*4.5}l2 3" stroke="${GOLD}" stroke-width="2"/>`).join(''))],
['돌하르방', 'Dol hareubang', 'Jeju stone grandfather who protects', svg(`<path d="M15 14c0-8 18-8 18 0H15z" ${F('#8a8a96',.7)}/><path d="M14 14h20v4c0 8-2 24-10 24s-10-16-10-24z" ${F('#8a8a96',.55)}/><circle cx="19" cy="20" r="2.4" ${S}/><circle cx="29" cy="20" r="2.4" ${S}/><path d="M22 27h4M17 32h14M17 36h14" ${S}/>`)],
['수저', 'Sujeo', 'spoon and chopsticks set', svg(`<ellipse cx="14" cy="10" rx="5" ry="7" ${F('#c9ced6',.7)}/><path d="M14 17v27" stroke="#c9ced6" stroke-width="3" stroke-linecap="round"/><path d="M28 4l3 40M36 4l-1 40" stroke="#c9ced6" stroke-width="2.6" stroke-linecap="round"/><path d="M14 17v27M28 4l3 40M36 4l-1 40" ${S} opacity=".5"/>`)],
['태권도', 'Taekwondo', 'Korean martial art, an Olympic sport', svg(`<path d="M8 20h32v6H8z" ${F('#2b2b3a',.7)}/><path d="M20 20l4 6 4-6M22 26l-6 18M26 26l6 18" stroke="#2b2b3a" stroke-opacity=".75" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M20 20l4 6 4-6" ${S}/>`)],
['한글', 'Hangul', 'alphabet made by 세종대왕 in 1443', {g:'한글'}],
['안녕', 'Annyeong', 'hi / bye (casual)', {g:'안녕'}],
['감사', 'Gamsa', 'thanks: 감사합니다', {g:'감사'}],
['정', 'Jeong', 'warm, deep bond between people', {g:'정'}],
['우리', 'Uri', '"we / our": 우리 집, 우리 엄마', {g:'우리'}],
['힘내요', 'Himnaeyo', 'cheer up, you can do it!', {g:'힘내요'}],
['사랑', 'Sarang', 'love', {g:'사랑'}],
['꿈', 'Kkum', 'dream', {g:'꿈'}],
['ㅎ', 'Hieut', 'Hangul letter h', {g:'ㅎ'}],
];

window.KIIP_CULTURE = ITEMS;

/* Culture strip inside the Vocabulary section: works on phones and tablets too. */
const artOf = it => typeof it[3] === 'string' ? it[3] : `<b class="gl" style="font-size:${[0,40,30,24][Math.min(it[3].g.length,3)]}px">${it[3].g}</b>`;
const buildStrip = () => {
  const host = document.getElementById('cstrip');
  if (!host) return;
  const cards = ITEMS.filter(it => typeof it[3] === 'string').map(it => `<figure class="cs-i"><div class="cs-a">${artOf(it)}</div><figcaption><b>${it[0]}</b><span>${it[1]}</span><em>${it[2]}</em></figcaption></figure>`).join('');
  host.innerHTML = `<div class="cs-track">${cards}${cards.replace(/<figure class="cs-i">/g, '<figure class="cs-i" aria-hidden="true">')}</div>`;
  const tr = host.firstChild;
  const pause = on => tr.classList.toggle('paused', on);
  host.addEventListener('pointerdown', () => pause(!tr.classList.contains('paused')));
};
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', buildStrip); else buildStrip();

const box = document.querySelector('.floaty');
if (!box) return;
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
let queue = [], qi = 0;
const next = () => { if (qi >= queue.length) { queue = shuffle(ITEMS.slice()); qi = 0; } return queue[qi++]; };
const fill = (el, it) => {
  const art = typeof it[3] === 'string' ? it[3] : `<b class="gl" style="font-size:calc(var(--s)*${[1,1,.62,.46][Math.min(it[3].g.length,3)]})">${it[3].g}</b>`;
  el.innerHTML = `<i>${art}</i><small class="fn"><b>${it[0]}</b>${it[1]}<em>${it[2]}</em></small>`;
};
const D = 52, PER = 5;            // seconds per trip, items per lane
const lanes = [['l', .3], ['l', .68], ['r', .68], ['r', .38]];
lanes.forEach(([side, f], li) => {
  for (let k = 0; k < PER; k++) {
    const el = document.createElement('span');
    el.className = 'fl';
    const x = side === 'l' ? `calc((100vw - 1480px)/2*${f})` : `calc(100vw - (100vw - 1480px)/2*${f})`;
    const delay = -(k * D / PER + (li % 2) * D / PER / 2 + (side === 'r' ? D / PER / 4 : 0));
    el.style.cssText = `--x:${x};--sz:${54 + (k % 3) * 6}px;--d:${D}s;--dl:${delay.toFixed(1)}s`;
    fill(el, next());
    el.addEventListener('animationiteration', e => { if (e.target === el && e.animationName === 'flRise') fill(el, next()); });
    box.appendChild(el);
  }
});
})();
