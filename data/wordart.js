/* Pictures for vocabulary flashcards: shown faintly in the card's empty space
   when a word has a matching picture. Simple original line art, viewBox 0 0 48 48. */
(() => {
const S = 'stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"';
const F = (c, o = .5) => `fill="${c}" fill-opacity="${o}" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"`;
const R = '#cd2e3a', B = '#2a5db0', G = '#f2c94c', GR = '#6dbb6a', BR = '#b07a4a', SKY = '#7fb3e6';
const A = {
house: `<path d="M6 22L24 8l18 14" ${S}/><path d="M10 20v20h28V20" ${F(G,.35)}/><path d="M20 40V28h8v12" ${S}/><path d="M33 12v6" ${S}/>`,
heater: `<rect x="8" y="14" width="32" height="22" rx="3" ${F(R,.3)}/><path d="M15 18v14M21 18v14M27 18v14M33 18v14M12 40v-4M36 40v-4" ${S}/><path d="M18 10c-2-3 2-4 0-7M26 10c-2-3 2-4 0-7" ${S} opacity=".6"/>`,
wrench: `<path d="M30 6a8 8 0 0 0-8 10L8 30a4 4 0 0 0 6 6l14-14a8 8 0 0 0 10-8l-5 3-4-4 3-5z" ${F('#9aa3ad',.45)}/>`,
brief: `<rect x="6" y="16" width="36" height="24" rx="3" ${F(BR,.4)}/><path d="M18 16v-4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v4M6 26h36M22 26v4h4v-4" ${S}/>`,
moon: `<path d="M30 6a16 16 0 1 0 12 26A13 13 0 0 1 30 6z" ${F(G,.5)}/><path d="M12 10l1 2 2 1-2 1-1 2-1-2-2-1 2-1z" fill="currentColor"/>`,
cheers: `<path d="M10 12h12l-2 18a4 4 0 0 1-8 0z" ${F(G,.5)}/><path d="M26 12h12l-2 18a4 4 0 0 1-8 0z" ${F(G,.5)}/><path d="M16 34v8M32 34v8M12 42h8M28 42h8M22 6l2 3M26 6l-2 3" ${S}/>`,
coin: `<circle cx="20" cy="22" r="13" ${F(G,.55)}/><path d="M14 17l3 10 3-8 3 8 3-10M13 21h14" ${S}/><circle cx="33" cy="32" r="9" ${F(G,.35)}/>`,
card: `<rect x="5" y="12" width="38" height="24" rx="4" ${F(B,.35)}/><path d="M5 19h38" stroke="currentColor" stroke-width="4"/><rect x="10" y="26" width="8" height="5" rx="1" ${F(G,.8)}/>`,
hospital: `<path d="M8 40V14h32v26" ${F('#ffffff',.35)}/><path d="M20 20h8v6h6v8h-6v6h-8v-6h-6v-8h6z" ${F(R,.6)}/><path d="M4 40h40" ${S}/>`,
pill: `<rect x="8" y="18" width="32" height="13" rx="6.5" transform="rotate(-35 24 24)" ${F('#ffffff',.3)}/><path d="M18 31l12-14" ${S}/><path d="M12 26a6.5 6.5 0 0 0 11 7l6-8" fill="${R}" fill-opacity=".5"/>`,
thermo: `<path d="M20 30V10a4 4 0 0 1 8 0v20a7 7 0 1 1-8 0z" ${F('#ffffff',.3)}/><circle cx="24" cy="36" r="4" fill="${R}" fill-opacity=".8"/><path d="M24 33V16" stroke="${R}" stroke-width="3" stroke-linecap="round"/><path d="M32 14h4M32 20h4M32 26h4" ${S}/>`,
syringe: `<path d="M30 8l10 10M35 13l-4 4M33 15L15 33l-4-4L29 11zM11 29l-5 5 8 8 5-5M6 34l-2 2" ${S}/><path d="M29 11L15 25l4 4 14-14z" fill="${SKY}" fill-opacity=".5"/>`,
bag: `<path d="M9 16h30l-3 26H12z" ${F(R,.35)}/><path d="M17 20v-6a7 7 0 0 1 14 0v6" ${S}/><path d="M17 31l4-4 3 3 7-6" ${S} opacity=".6"/>`,
box: `<path d="M6 16l18-8 18 8v20l-18 8-18-8z" ${F(BR,.4)}/><path d="M6 16l18 8 18-8M24 24v20M15 12l18 8" ${S}/>`,
bus: `<rect x="8" y="6" width="32" height="32" rx="5" ${F(GR,.45)}/><path d="M8 22h32M12 12h24v10H12zM14 38v4M34 38v4" ${S}/><circle cx="15" cy="30" r="2" fill="currentColor"/><circle cx="33" cy="30" r="2" fill="currentColor"/>`,
car: `<path d="M6 30v-6l5-10h26l5 10v6z" ${F(B,.4)}/><path d="M14 16l-3 8h26l-3-8M6 30h36" ${S}/><circle cx="14" cy="32" r="4" ${F('#333',.6)}/><circle cx="34" cy="32" r="4" ${F('#333',.6)}/>`,
family: `<circle cx="15" cy="12" r="5" ${S}/><circle cx="33" cy="12" r="5" ${S}/><circle cx="24" cy="25" r="4" ${S}/><path d="M7 38c0-10 16-10 16 0M25 38c0-10 16-10 16 0" ${F(G,.35)}/><path d="M18 42c0-7 12-7 12 0" ${F(R,.35)}/>`,
baby: `<circle cx="24" cy="18" r="11" ${F('#f4b6cf',.4)}/><path d="M20 17h.1M28 17h.1M21 23c2 2 4 2 6 0M24 7c-2-3 2-4 2-1" ${S}/><path d="M14 30c-4 4-4 10 0 12h20c4-2 4-8 0-12" ${F('#ffffff',.3)}/>`,
elder: `<circle cx="20" cy="10" r="5" ${F('#dddddd',.5)}/><path d="M20 15c-4 4-6 10-4 16l-4 11M18 26l6 4 2 12M24 20l8 6" ${S}/><path d="M32 26v16" stroke="${BR}" stroke-width="2.4" stroke-linecap="round"/>`,
ballot: `<path d="M8 22h32v20H8z" ${F(B,.35)}/><path d="M18 22h12" ${S}/><path d="M16 22V6h16v16" ${F('#ffffff',.6)}/><path d="M20 13l3 3 6-6" stroke="${R}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
scales: `<path d="M24 6v34M14 42h20M8 12h32" ${S}/><path d="M8 12l-5 12h10zM40 12l-5 12h10z" ${S}/><path d="M3 24a5 4 0 0 0 10 0zM35 24a5 4 0 0 0 10 0z" ${F(G,.55)}/>`,
dome: `<path d="M12 22a12 12 0 0 1 24 0" ${F('#8fb8a8',.5)}/><path d="M24 6v4M8 22h32M10 26h28M12 26v12M18 26v12M24 26v12M30 26v12M36 26v12M6 40h36" ${S}/>`,
passport: `<rect x="11" y="5" width="26" height="38" rx="3" ${F('#2e3f8f',.55)}/><circle cx="24" cy="20" r="6" ${S}/><path d="M18 20h12M24 14c-3 4-3 8 0 12M24 14c3 4 3 8 0 12M17 33h14M19 37h10" ${S}/>`,
doc: `<path d="M12 4h18l8 8v32H12z" ${F('#ffffff',.4)}/><path d="M30 4v8h8M17 20h16M17 26h16M17 32h10" ${S}/><path d="M28 36l3 3 6-7" stroke="${R}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`,
recycle: `<path d="M24 6l6 10h-4M24 6l-6 10M14 22l-6 10h12M8 32l4 8h10M34 22l6 10-4 8H28M40 32H30" ${S}/><path d="M18 16l6-10 6 10M10 32l4-8M36 24l4 8" stroke="${GR}" stroke-width="3.2" fill="none" stroke-linecap="round" opacity=".7"/>`,
mask: `<path d="M10 18c8-4 20-4 28 0v10c-4 8-24 8-28 0z" ${F('#ffffff',.55)}/><path d="M10 20c-6 0-6 8 0 8M38 20c6 0 6 8 0 8M14 22h20M14 26h20" ${S}/><path d="M6 8c2 2 4 2 6 0M36 8c2 2 4 2 6 0M20 4c2 2 4 2 6 0" ${S} opacity=".5"/>`,
globe: `<circle cx="24" cy="24" r="17" ${F(SKY,.4)}/><path d="M11 18c6 0 8 4 12 4s4 6 0 8-2 8 2 10M30 8c-2 4 2 6 6 6s4 6 2 8" ${S}/><path d="M36 36l6 6" stroke="${R}" stroke-width="3" stroke-linecap="round"/>`,
sun: `<circle cx="24" cy="24" r="9" ${F(G,.75)}/><path d="M24 4v6M24 38v6M4 24h6M38 24h6M10 10l4 4M34 34l4 4M10 38l4-4M34 14l4-4" ${S}/>`,
cloud: `<path d="M14 36a8 8 0 0 1-1-16 11 11 0 0 1 21-3 9 9 0 0 1 2 19z" ${F('#c7cdd6',.55)}/>`,
rain: `<path d="M14 26a7 7 0 0 1-1-14 10 10 0 0 1 19-3 8 8 0 0 1 2 17z" ${F('#9aa6b6',.55)}/><path d="M14 32l-2 6M22 32l-2 6M30 32l-2 6M18 40l-2 5M26 40l-2 5" stroke="${B}" stroke-width="2.2" stroke-linecap="round"/>`,
typhoon: `<path d="M24 24m-3 0a3 3 0 1 0 6 0a3 3 0 1 0-6 0M24 14c-12 0-14 10-8 14M24 34c12 0 14-10 8-14M14 20c-6 4-8 12-2 18M34 28c6-4 8-12 2-18" ${S}/>`,
snow: `<path d="M24 4v40M7 14l34 20M7 34l34-20M20 7l4 4 4-4M20 41l4-4 4 4" stroke="${SKY}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
mountain: `<path d="M4 40l14-24 8 12 6-8 12 20z" ${F(GR,.45)}/><path d="M14 23l4-7 4 6" ${F('#ffffff',.8)}/><path d="M30 8v8M30 8l6 3-6 2" stroke="${R}" stroke-width="2" fill="none"/>`,
fish: `<path d="M8 6c10 6 14 18 14 32" ${S}/><path d="M22 38v4" ${S}/><path d="M26 26c6-6 14-4 16 2-2 6-10 8-16 2l-4 4v-12z" ${F(SKY,.55)}/><circle cx="37" cy="27" r="1.2" fill="currentColor"/>`,
note: `<path d="M18 34V10l20-4v24" ${S}/><ellipse cx="13" cy="34" rx="6" ry="4.5" ${F('#9b6bd6',.55)}/><ellipse cx="33" cy="30" rx="6" ry="4.5" ${F('#9b6bd6',.55)}/><path d="M18 16l20-4" ${S}/>`,
frame: `<rect x="6" y="8" width="36" height="30" rx="2" ${F(BR,.35)}/><rect x="11" y="13" width="26" height="20" ${F('#ffffff',.5)}/><path d="M11 30l8-8 6 6 4-4 8 8" ${S}/><circle cx="31" cy="18" r="2.5" fill="${G}"/>`,
suitcase: `<rect x="8" y="14" width="32" height="26" rx="4" ${F(R,.35)}/><path d="M18 14v-4h12v4M16 14v26M32 14v26M14 44h.1M34 44h.1" ${S}/>`,
camera: `<rect x="5" y="14" width="38" height="26" rx="4" ${F('#555',.35)}/><path d="M17 14l3-5h8l3 5" ${S}/><circle cx="24" cy="27" r="8" ${F(SKY,.5)}/><circle cx="36" cy="20" r="1.5" fill="currentColor"/>`,
grad: `<path d="M4 18l20-9 20 9-20 9z" ${F('#333',.55)}/><path d="M12 22v9c4 5 20 5 24 0v-9M40 20v12" ${S}/><circle cx="40" cy="33" r="2" fill="${G}"/>`,
phone: `<rect x="13" y="4" width="22" height="40" rx="4" ${F('#333',.35)}/><rect x="16" y="9" width="16" height="26" rx="1" ${F(SKY,.5)}/><path d="M21 40h6M19 15h10M19 20h7M19 25h10" ${S}/>`,
fire: `<path d="M24 4c2 8 12 12 12 24a12 12 0 0 1-24 0c0-6 3-9 5-12 0 4 2 6 4 6-2-6 0-12 3-18z" ${F('#f08a24',.65)}/><path d="M24 26c1 4 5 5 5 10a5 5 0 0 1-10 0c0-3 3-5 5-10z" fill="${G}" fill-opacity=".9"/>`,
extinguisher: `<path d="M17 16h14v26a3 3 0 0 1-3 3h-8a3 3 0 0 1-3-3z" ${F(R,.65)}/><path d="M20 16v-4h8v4M28 10h8l4 4M24 12V8" ${S}/><rect x="19" y="24" width="10" height="8" ${F('#ffffff',.6)}/>`,
exit: `<rect x="4" y="12" width="40" height="24" rx="3" ${F(GR,.55)}/><circle cx="20" cy="18" r="2" fill="currentColor"/><path d="M20 21l-3 6 4 2-2 5M20 23l5 3M18 27l-4 1M30 24h8M35 21l3 3-3 3" ${S}/>`,
quake: `<path d="M8 40V18h14v22M26 40V10h14v30" ${F('#9aa3ad',.4)}/><path d="M4 44l6-3 6 3 6-3 6 3 6-3 6 3 6-3M12 22h6M12 28h6M30 14h6M30 20h6M30 26h6" ${S}/><path d="M22 18l4-4" stroke="${R}" stroke-width="2.4"/>`,
crown: `<path d="M8 34L6 14l10 8 8-12 8 12 10-8-2 20z" ${F(G,.7)}/><path d="M8 38h32" ${S}/><circle cx="24" cy="26" r="2.5" fill="${R}"/>`,
palace: `<path d="M4 18c6 0 10-6 20-8 10 2 14 8 20 8-6 2-14 1-20 0-6 1-14 2-20 0z" ${F('#2f6b5a',.55)}/><path d="M9 19v8h30v-8M6 27c6 0 12-3 18-4 6 1 12 4 18 4M10 28v12h28V28M20 40v-7h8v7M4 40h40" ${S}/><path d="M10 28h28v4H10z" fill="${R}" fill-opacity=".45"/>`,
flag: `<path d="M8 4v40" ${S}/><path d="M8 6h32v22H8z" ${F('#ffffff',.6)}/><path d="M18 17a6 6 0 0 1 12 0a3 3 0 0 1-6 0a3 3 0 0 0-6 0z" fill="${R}" fill-opacity=".8"/><path d="M18 17a6 6 0 0 0 12 0a3 3 0 0 1-6 0a3 3 0 0 0-6 0z" fill="${B}" fill-opacity=".8"/>`,
island: `<path d="M4 34c6-3 12-3 20 0s14 3 20 0" stroke="${B}" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M10 33c2-6 18-6 22 0" ${F(G,.6)}/><path d="M22 30c0-8 2-14 4-18M26 12c-4-2-8 0-10 4M26 12c4-2 8 0 10 4M26 12c-2-4-6-4-8-2M26 12c2-4 6-4 8-2" stroke="${GR}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`,
pot: `<path d="M8 20h32v12a10 10 0 0 1-10 10H18A10 10 0 0 1 8 32z" ${F('#9aa3ad',.5)}/><path d="M4 22h4M40 22h4M20 16h8M18 10c-1-3 2-4 1-7M24 10c-1-3 2-4 1-7M30 10c-1-3 2-4 1-7" ${S}/>`,
chili: `<path d="M30 10c-4 0-6 4-8 10-3 10-8 16-16 20 12 2 24-6 26-20 1-6 0-9-2-10z" ${F(R,.7)}/><path d="M30 10c0-4 3-6 6-6M28 10c2-2 6-2 8 0" stroke="${GR}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
clock: `<circle cx="24" cy="24" r="18" ${F('#ffffff',.4)}/><path d="M24 12v12l8 5" ${S}/><path d="M24 7v2M24 39v2M7 24h2M39 24h2" ${S}/>`,
heart: `<path d="M24 40S6 29 6 17a9 9 0 0 1 18-3 9 9 0 0 1 18 3c0 12-18 23-18 23z" ${F('#e85d8a',.6)}/>`,
bow: `<circle cx="16" cy="10" r="5" ${S}/><path d="M16 15c4 4 10 6 16 4M22 18l2 10M14 16l-4 12M10 28h16M14 28l-2 14M22 28l2 14" ${S}/><path d="M30 14c4-4 10-2 12 2" ${S} opacity=".5"/>`,
handshake: `<path d="M4 20l8-6 8 4 6-4 8 2 10 6" ${S}/><path d="M12 22l10 10a3 3 0 0 0 4-4M18 28l6 6a3 3 0 0 0 4-4M24 26l6 6a3 3 0 0 0 4-4l-8-8" ${F('#f2c9a0',.55)}/>`,
book: `<path d="M24 12c-6-4-14-4-20-2v28c6-2 14-2 20 2 6-4 14-4 20-2V10c-6-2-14-2-20 2z" ${F(B,.3)}/><path d="M24 12v28" ${S}/>`,
};
const MAP = {
house: '월세 전세 보증금 관리비 집주인 세입자 이사하다 부동산 전입신고 집들이 이웃 1인 가구 수도권',
heater: '난방', wrench: '고장 나다',
brief: '출근하다 퇴근하다 출장 업무 동료 근무하다 취업 구직 채용 정규직 비정규직 아르바이트 직장 경력 승진하다 퇴직하다 자영업 창업 노동자 휴직',
moon: '야근 새벽', cheers: '회식 화해하다',
coin: '연봉 월급 현금 송금하다 이체하다 저축하다 이자 잔액 대출 수수료 세금 최저임금 생활비 투자 벌금 세뱃돈 장학금 지원금 물가 비용 절약하다 연말정산 환전하다 소비 정가 가성비',
card: '신용카드 계좌 할부 교통카드',
hospital: '진료 입원하다 퇴원하다 건강 검진 응급실 증상 회복하다', pill: '처방전 소화가 안 되다', thermo: '열이 나다 기온 기침', syringe: '예방 주사',
bag: '환불 교환 할인 반품 중고 구입하다 품절 장을 보다 기념품', box: '배송 소포',
bus: '환승 정류장 갈아타다 출퇴근 시간', car: '운전면허 주차하다 교통사고 막히다',
family: '핵가족 맞벌이 다문화 가정 결혼하다 부부 배우자 친척 신혼 시부모 조카 이혼',
baby: '저출산 출산 육아 어린이집 돌잔치 돌보다', elder: '고령화 노인 효도',
ballot: '선거 투표하다', scales: '헌법 법원 재판 처벌 위반하다 권리 의무 평등 인권 차별', dome: '국회 정책 제도',
passport: '여권 체류 출입국 관리 사무소 외국인 등록증 신분증 이민자',
doc: '서류 신청하다 발급하다 제출하다 증명서 이력서 자기소개서 사직서 계약하다 번호표 접수 신고하다 연장하다 변경하다 주민센터',
recycle: '재활용 분리수거 일회용품 쓰레기 환경 오염', mask: '미세먼지 황사', globe: '기후 변화 자연재해',
sun: '맑다 무덥다', cloud: '흐리다', rain: '장마 소나기 습하다', typhoon: '태풍', snow: '영하 쌀쌀하다',
mountain: '등산', fish: '낚시 어촌', note: '악기 연주하다 공연 동호회', frame: '전시회 관람하다',
suitcase: '짐 여행지 숙소 왕복 편도 출발하다 도착하다 당일치기 관광지 휴가', camera: '경치',
grad: '입학 졸업 학기 수업 과제 성적 학원 전공 담임 선생님 사교육 학부모 진로 자격증',
phone: '댓글 검색하다 가입하다 비밀번호 화면 충전하다 광고 방송 기사 가짜 뉴스 개인 정보 정보 연락하다',
fire: '화재', extinguisher: '소화기', exit: '비상구 대피하다', quake: '지진',
crown: '왕 조선 고려', palace: '궁 문화유산 역사 유물 삼국 시대', flag: '독립 통일 분단 민주주의',
island: '섬 반도',
pot: '끓이다 볶다 재료 조리법 양념 반찬 굽다 썰다 섞다 외식 맛보다', chili: '맵다',
clock: '오전 오후 일정 약속 늦다 일찍 평일', heart: '그립다 설레다 사랑',
bow: '세배 예절 존댓말 존중하다', handshake: '배려 사과하다 소개하다 부탁하다 친하다 어울리다',
book: '공부 습관',
};
const IDX = {};
for (const [k, v] of Object.entries(MAP)) {
  // multi-word entries: match the longest first
  const words = ['출입국 관리 사무소','외국인 등록증','다문화 가정','건강 검진','예방 주사','소화가 안 되다','열이 나다','고장 나다','장을 보다','출퇴근 시간','기후 변화','환경 오염','가짜 뉴스','개인 정보','삼국 시대','1인 가구','담임 선생님','자연재해']
    .filter(w => v.includes(w));
  let rest = v; words.forEach(w => { IDX[w] = k; rest = rest.replace(w, ' '); });
  rest.split(/\s+/).filter(Boolean).forEach(w => { IDX[w] = k; });
}
/* culture objects (송편, 떡국, 김치 …) reuse the strip drawings */
const CULT = {};
(window.KIIP_CULTURE || []).forEach(it => { if (typeof it[3] === 'string') CULT[it[0]] = it[3]; });
window.KIIP_WORDART = word => {
  if (CULT[word]) return CULT[word];
  const k = IDX[word];
  return k ? `<svg viewBox="0 0 48 48">${A[k]}</svg>` : '';
};
})();
