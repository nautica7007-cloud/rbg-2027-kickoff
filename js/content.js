/*
 * 2027 RBG NEW YEAR KICK OFF — 콘텐츠 설정 파일
 * ------------------------------------------------------------------
 * 사이트에 표시되는 문구 · 일정 · 수상 · 갤러리는 이 파일만 수정하면 됩니다.
 * (연락처는 index.html 의 ENDING / FOOTER 영역에 직접 들어 있습니다.)
 *
 * ※ 아래 내용 중 신년사 · 프로그램 순서 · 시상 부문 등은 PRD를 바탕으로 한
 *    초안 문구입니다. 실제 확정 내용으로 교체해 주세요.
 */
window.RBG_CONTENT = {

  /* 행사 기본 정보 ------------------------------------------------ */
  event: {
    date: '2027. 01. 14',             // 예: '2027. 01. 04 (MON) 14:00'
    venue: '연세대 백주년기념관',       // 예: 'RBG 본사 대강당'
    note: '2027년 1월 14일(목), 연세대 백주년기념관에서 진행됩니다. 상세 일정은 추후 안내드립니다.'
  },

  /* 메인 비주얼 영상 ---------------------------------------------- */
  // video 에 mp4 경로(예: 'media/main.mp4')를 넣으면 메인 배경 영상 + 재생/음소거 버튼이 켜집니다.
  // 비워 두면 3D 골드 그래픽만 표시됩니다.
  hero: {
    video: '',
    poster: ''
  },

  /* 03. NEW YEAR MESSAGE ------------------------------------------ */
  message: {
    headline: '새로운 시작,\n더 위대한 RBG를 향해',
    body: [
      '로한뷰티션그룹 가족 여러분, 2027년 새해가 밝았습니다.',
      '지난 한 해 각자의 자리에서 고객 한 분 한 분에게 진심을 다해 주신 모든 구성원께 깊이 감사드립니다. 여러분의 손끝에서 시작된 작은 변화들이 모여 오늘의 RBG를 만들었습니다.',
      '2027년, 우리는 다시 출발선에 섭니다. 익숙함에 머무르지 않고 더 멀리 내다보며, 서로를 더 단단히 연결하고, 두려움 없이 도전하겠습니다. 한 사람의 성장이 팀의 성장이 되고, 팀의 성장이 RBG의 미래가 되는 한 해를 함께 만들어 갑시다.'
    ],
    sign: '로한뷰티션그룹 대표이사',
    directions: [
      { en: 'FUTURE', title: '미래를 준비하는 경영', desc: '변화하는 뷰티 시장을 먼저 읽고, 다음 10년을 위한 기반을 다집니다.' },
      { en: 'CONNECTION', title: '연결로 완성되는 조직', desc: '본사와 지점, 리더와 구성원이 하나의 방향으로 소통하고 협력합니다.' },
      { en: 'CHALLENGE', title: '멈추지 않는 도전', desc: '새로운 시도를 응원하고, 실패에서 배우는 문화를 만들어 갑니다.' }
    ],
    keyMessage: 'ONE TEAM으로 연결되고, 도전으로 성장하며, 함께 미래를 엽니다.'
  },

  /* 04. 2027 VISION ----------------------------------------------- */
  vision: [
    {
      icon: 'fa-solid fa-bullseye', en: 'BUSINESS GOAL', title: '경영 목표',
      desc: '지속 가능한 성장을 위한 2027 경영 목표를 공유합니다.',
      points: ['내실 있는 성장 기반 구축', '지점 경쟁력 강화', '효율적인 운영 체계 확립']
    },
    {
      icon: 'fa-solid fa-gem', en: 'BRAND GROWTH', title: '브랜드 성장 전략',
      desc: 'RBG만의 정체성을 더 선명하게, 더 넓게 전합니다.',
      points: ['프리미엄 브랜드 가치 강화', '일관된 브랜드 경험 설계', '디지털 채널 확대']
    },
    {
      icon: 'fa-solid fa-seedling', en: 'CULTURE & TALENT', title: '조직문화 및 인재 육성',
      desc: '사람이 성장하는 조직이 가장 멀리 갑니다.',
      points: ['체계적인 교육 프로그램', '성장을 인정하는 평가와 보상', '서로 존중하는 ONE TEAM 문화']
    },
    {
      icon: 'fa-solid fa-hand-sparkles', en: 'SERVICE INNOVATION', title: '고객 서비스 혁신',
      desc: '고객이 기억하는 경험, 다시 찾고 싶은 RBG를 만듭니다.',
      points: ['고객 중심 서비스 표준 고도화', '세심한 맞춤 케어', '고객 목소리 기반 개선']
    }
  ],

  /* 05. OUR PEOPLE ------------------------------------------------ */
  // name 을 비워 두면 '소개 준비 중' 으로 표시됩니다. photo 에 이미지 경로를 넣으면 사진이 표시됩니다.
  leaders: [
    { role: '대표이사', en: 'CEO', name: '', photo: '', desc: 'RBG의 비전과 방향을 이끕니다.' },
    { role: '경영진', en: 'EXECUTIVE', name: '', photo: '', desc: '전략과 운영으로 성장을 뒷받침합니다.' },
    { role: '지점 리더', en: 'BRANCH LEADER', name: '', photo: '', desc: '현장에서 고객과 팀을 연결합니다.' },
    { role: '교육 리더', en: 'EDUCATION LEADER', name: '', photo: '', desc: '구성원의 기술과 성장을 책임집니다.' }
  ],

  // 지점 정보. 예: { name: '강남점', desc: '2019 OPEN · 구성원 12명', photo: '' }
  branches: [],

  story: [
    { en: 'BEGINNING', title: '진심에서 시작된 첫걸음', desc: '아름다움에 대한 진심 하나로 RBG의 이야기가 시작되었습니다.' },
    { en: 'GROWTH', title: '함께 쌓아 올린 성장', desc: '구성원 한 사람 한 사람의 노력이 모여 브랜드가 되었습니다.' },
    { en: 'CONNECTION', title: '하나로 연결된 팀', desc: '지점과 지점, 사람과 사람이 이어져 더 큰 힘을 만들었습니다.' },
    { en: '2027', title: 'A GREATER RBG', desc: '이제 더 위대한 RBG를 향한 새로운 장을 엽니다.' }
  ],

  /* 06. EVENT PROGRAM --------------------------------------------- */
  // time 을 입력하면(예: '14:00') 순번 대신 시간이 표시됩니다.
  program: [
    { time: '', en: 'OPENING', title: '오프닝', desc: '2027 오프닝 영상 상영 및 개회 선언' },
    { time: '', en: 'NEW YEAR MESSAGE', title: '대표이사 신년사', desc: '새해 인사와 2027 경영 방향 공유' },
    { time: '', en: '2027 VISION', title: '비전 선포', desc: '경영 목표 · 브랜드 전략 · 조직문화 · 서비스 혁신 발표' },
    { time: '', en: 'RBG AWARDS', title: '시상식', desc: '한 해를 빛낸 구성원과 지점 시상' },
    { time: '', en: '2027 PROMISE', title: '새해 다짐', desc: '구성원 새해 다짐 공유 및 응원 메시지' },
    { time: '', en: 'ONE TEAM', title: '단체 세리머니', desc: 'ONE TEAM 세리머니 및 기념 촬영' },
    { time: '', en: 'CLOSING', title: '폐회', desc: '폐회 인사 및 네트워킹' }
  ],

  highlights: [
    { icon: 'fa-solid fa-flag', en: 'VISION DECLARATION', title: '2027 비전 선포식', desc: '모든 구성원이 하나의 목표를 확인하는 순간.' },
    { icon: 'fa-solid fa-trophy', en: 'RBG AWARDS', title: 'RBG 어워즈', desc: '한 해의 성과와 노력을 함께 축하합니다.' },
    { icon: 'fa-solid fa-pen-nib', en: 'PROMISE WALL', title: '프로미스 월', desc: '웹페이지에 남긴 새해 다짐을 현장에서 함께 나눕니다.' }
  ],

  /* 07. RBG AWARDS ------------------------------------------------ */
  // winner 를 입력하면 수상자가 공개됩니다. record 는 수상 기록/성과(선택).
  awards: [
    { icon: 'fa-solid fa-crown', en: 'GRAND PRIX', title: '대상', desc: '한 해 동안 가장 탁월한 성과로 RBG를 빛낸 주인공', winner: '', record: '' },
    { icon: 'fa-solid fa-store', en: 'BEST BRANCH', title: '최우수 지점상', desc: '팀워크와 성과로 모범이 된 지점', winner: '', record: '' },
    { icon: 'fa-solid fa-scissors', en: 'BEST DESIGNER', title: '최우수 디자이너상', desc: '뛰어난 기술과 감각으로 고객의 신뢰를 얻은 디자이너', winner: '', record: '' },
    { icon: 'fa-solid fa-heart', en: 'BEST SERVICE', title: '고객감동상', desc: '진심 어린 서비스로 고객에게 감동을 전한 구성원', winner: '', record: '' },
    { icon: 'fa-solid fa-arrow-trend-up', en: 'RISING STAR', title: '성장상', desc: '눈부신 성장으로 내일이 더 기대되는 구성원', winner: '', record: '' },
    { icon: 'fa-solid fa-medal', en: 'LOYALTY', title: '장기근속상', desc: '오랜 시간 RBG와 함께 걸어온 든든한 동료', winner: '', record: '' }
  ],

  /* 09. GALLERY --------------------------------------------------- */
  // type: 'photo' | 'video'
  // photo → src 에 이미지 경로
  // video → src 에 mp4 경로 또는 youtube 에 유튜브 영상 ID, poster 에 썸네일(선택)
  // size : '' | 'wide' | 'tall'
  // src 가 비어 있으면 '업로드 예정' 타일로 표시됩니다.
  gallery: [
    { type: 'video', title: '2027 OPENING FILM', caption: '오프닝 영상', src: '', youtube: '', poster: '', size: 'wide' },
    { type: 'photo', title: 'OPENING', caption: '개회 현장', src: '', size: '' },
    { type: 'photo', title: 'NEW YEAR MESSAGE', caption: '대표이사 신년사', src: '', size: 'tall' },
    { type: 'photo', title: 'VISION', caption: '비전 선포', src: '', size: '' },
    { type: 'photo', title: 'RBG AWARDS', caption: '시상식', src: '', size: '' },
    { type: 'video', title: 'AWARDS HIGHLIGHT', caption: '시상식 하이라이트', src: '', youtube: '', poster: '', size: '' },
    { type: 'photo', title: 'ONE TEAM', caption: '단체 기념 촬영', src: '', size: 'wide' },
    { type: 'photo', title: 'BEHIND', caption: '현장 스케치', src: '', size: '' }
  ]
};
