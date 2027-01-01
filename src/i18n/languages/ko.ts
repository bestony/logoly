import type { Messages } from '../messages';

/** 한국어 */
const ko: Messages = {
  homeTitle: 'Logoly 로고 생성기: PornHub 스타일과 그 밖의 스타일',
  homeDescription:
    '이름을 입력하면 PornHub 스타일부터 미니멀 워드마크까지 완성된 로고를 바로 볼 수 있습니다. 글꼴, 색상, 레이아웃을 바꾸고 SVG, PDF, PNG로 다운로드하세요. 무료 오픈소스입니다.',

  home: '홈',
  menu: '메뉴',
  allStyles: '모든 스타일',
  favorites: '저장한 로고',
  save: '저장',

  pageTitle: '이름을 입력하고 로고를 확인하세요',
  faqTitle: '자주 묻는 질문',
  faq: [
    [
      '로고를 상업적으로 사용할 수 있나요?',
      '네. 글꼴은 오픈소스(OFL, Apache 또는 UFL 라이선스)이고 아이콘은 Lucide(ISC 라이선스)에서 제공하며, 모두 상업적 사용을 허용합니다. 로고를 사용하기 전에 이름과 디자인이 다른 사람의 상표와 충돌하지 않는지 확인하세요.',
    ],
    [
      '입력한 이름이 서버로 전송되나요?',
      '아니요. 로고는 브라우저에서 그려지고, 저장한 로고도 이 기기에만 남습니다. 추가 글꼴은 화면에 표시될 때 Google에서 다운로드되며 이름은 전송되지 않습니다. Google Analytics와 Microsoft Clarity로 사이트 이용 현황을 측정하지만 입력한 내용은 포함되지 않습니다.',
    ],
    [
      'SVG나 PDF를 사용하려면 글꼴을 설치해야 하나요?',
      '아니요. 글자가 이미 패스로 변환되어 있어 어디서나 똑같이 보입니다.',
    ],
  ],

  name: '이름',
  namePlaceholder: '브랜드, 가게 또는 프로젝트',
  sub: '슬로건(선택)',
  subPlaceholder: '예: 커피와 빵',
  field: '업종(선택, 아이콘 추천용)',
  anyField: '전체',
  again: '다른 로고 보기',
  more: '더 보기',
  filterLabel: '스타일별로 보기',
  all: '전체',
  moreStyles: '스타일 더 보기',
  searchStyles: '스타일 검색',
  noStyle: '스타일을 찾을 수 없습니다.',
  styleGroups: {
    brand: '브랜드 스타일',
    text: '글자만',
    shape: '블록과 테두리',
    mark: '아이콘과 무늬',
    hidden: '지금은 숨김',
  },
  missingNote: '글꼴에 없는 글자를 제외했습니다: {chars}.',
  noFavorites: '아직 저장한 로고가 없습니다. 마음에 드는 로고의 하트를 누르세요.',
  noMatch: '이 스타일은 이름과 맞지 않습니다. 다른 스타일을 선택해 보세요.',
  noUsableName: '이름에 사용할 수 있는 글자가 없습니다. 다른 글자나 숫자를 입력해 보세요.',
  loadingFonts: '글꼴 불러오는 중',
  loadedSize: ', {size}MB 완료',
  fontFailed: '글꼴을 불러오지 못했습니다. 새로고침한 뒤 다시 시도하세요.',
  openCard: '편집: {style}',

  editor: '로고 편집',
  previous: '이전',
  next: '다음',
  undo: '실행 취소',
  reset: '초기화',
  back: '뒤로',
  subShort: '슬로건',
  font: '글꼴',
  searchFonts: '글꼴 검색',
  fontCategory: '글꼴 분류',
  allFonts: '전체',
  recommendedFonts: '추천',
  fontCategories: {
    sans: '산세리프',
    serif: '세리프',
    display: '장식체',
    hand: '손글씨',
    mono: '고정폭',
  },
  fontCount: { other: '글꼴 {count}개' },
  noFont:
    '글꼴을 찾을 수 없습니다. 다른 이름으로 검색해 보세요. 글꼴에 이름의 일부 글자가 없을 수도 있습니다.',
  loadingLibrary: '글꼴을 더 불러오는 중…',
  libraryFailed: '글꼴을 더 불러오지 못했습니다.',
  retry: '다시 시도',
  italicFonts: '이탤릭',
  slant: '정체 또는 이탤릭',
  slants: { upright: '정체', italic: '이탤릭' },
  weight: '굵기',
  weights: {
    100: '씬',
    200: '엑스트라라이트',
    300: '라이트',
    400: '레귤러',
    500: '미디엄',
    600: '세미볼드',
    700: '볼드',
    800: '엑스트라볼드',
    900: '블랙',
  },
  palette: '색상',
  paletteItem: '색상 조합 {number}',
  colors: {
    bg: '배경',
    fg: '글자',
    ac: '강조색',
    on: '강조색 위 글자',
    c1: '색상 1',
    c2: '색상 2',
    c3: '색상 3',
  },
  swapColors: '배경색과 글자색 바꾸기',
  colorCode: '{color} 색상 코드',
  badColor: '색상 코드는 #FF9900 또는 #F90처럼 입력하세요',
  lines: '이름 줄 수',
  lineCounts: { 1: '한 줄', 2: '두 줄' },
  icon: '아이콘',
  iconCategory: '아이콘 분류',
  allIcons: '모든 아이콘',
  splitAt: '나누는 위치',
  letterCase: '대소문자',
  cases: {
    as: '입력한 대로',
    lower: '모두 소문자',
    upper: '모두 대문자',
    title: '첫 글자만 대문자',
  },
  tracking: '자간',
  size: '글자 크기',
  flip: '글자 뒤집기',
  flips: { none: '없음', h: '좌우 반전', v: '상하 반전', r: '180°' },
  markLetters: '작은 아이콘의 글자 수',
  markCounts: { 1: '한 글자', 2: '두 글자' },
  mockNav: '내비게이션 바',
  mockTab: '브라우저 탭',
  mockApp: '앱 아이콘',
  mockMono: '단색',
  notFit: '‘{name}’에는 ‘{style}’ 스타일이 맞지 않습니다: {why}.',
  fontMissing: '글꼴에 없는 글자를 제외했습니다: {chars}',
  lowContrast: '두 색상이 매우 비슷해서 글자를 읽기 어려울 수 있습니다.',
  fontRetry: '글꼴을 불러오지 못했습니다.',

  exportSize: '크기',
  customSize: '직접 입력',
  width: '너비',
  height: '높이',
  sizeRange: '너비와 높이는 {min}에서 {max} 사이의 정수여야 합니다.',
  withBackground: '배경',
  square: '정사각형',
  downloadKit: '전체 세트 다운로드',
  singleFile: '개별 파일',
  downloadIcons: '웹사이트 아이콘 전체',
  copySvg: 'SVG 복사',
  working: '처리 중…',
  savedSvg: 'SVG를 다운로드했습니다.',
  savedPng: 'PNG를 다운로드했습니다.',
  savedGif: 'GIF를 다운로드했습니다.',
  savedPdf: 'PDF를 다운로드했습니다.',
  savedIco: 'favicon.ico를 다운로드했습니다.',
  savedIcons: '웹사이트 아이콘을 다운로드했습니다. 적용 방법은 README.txt에 있습니다.',
  copied: 'SVG를 복사했습니다. Figma 같은 도구에 붙여 넣을 수 있습니다.',
  copyFailed: '브라우저에서 복사를 차단했습니다. 대신 파일을 다운로드하세요.',
  saveFailed: '저장하지 못했습니다. 다시 시도하거나 ‘SVG 복사’를 이용하세요.',
  packing: '파일 묶는 중 {step}/{total}…',
  savedKit: '전체 세트를 다운로드했습니다. 각 파일의 설명은 README.txt에 있습니다.',
  kit: {
    fileName: 'README.txt',
    title: '{name} 로고 파일',
    style: '스타일: {style}',
    font: '글꼴: {font}({license}, 상업적 사용 무료)',
    icons: '아이콘: Lucide(ISC 라이선스, 상업적 사용 무료)',
    colors: '색상',
    logoFolder:
      'logo 폴더: SVG와 PDF는 벡터 파일이라 어떤 크기에서도 선명하므로 디자인과 인쇄에 사용하세요. PNG는 긴 변이 2048픽셀입니다.',
    withBackground: '배경이 있는 원본',
    onLight: '투명 배경, 밝은 배경용',
    onDark: '투명 배경, 어두운 배경용',
    adjusted: '(글자색 조정됨)',
    oneColor: '단색, 도장, 각인, 워터마크용',
    socialFolder:
      'social 폴더: 프로필 이미지(avatar-800), 정사각형 이미지, 링크 미리보기 이미지(1200x630).',
    iconFolder:
      'icon 폴더: 웹사이트 및 앱 아이콘. 앱 스토어에서 모서리를 둥글게 처리하므로 app-icon-1024의 모서리는 각져 있습니다.',
    siteRoot: '다음 파일을 웹사이트의 루트에 넣으세요:',
    siteHead: '다음 줄을 <head>에 추가하세요:',
    trademark:
      '로고를 사용하기 전에 이름과 디자인이 다른 사람의 상표와 충돌하지 않는지 확인하세요.',
  },

  toasts: {
    favoriteRemoved: '저장한 로고에서 삭제했습니다.',
    favoriteUpdated: '저장한 로고를 업데이트했습니다.',
    changesKept: '변경한 로고가 목록에 남아 있습니다. 계속 보관하려면 하트를 누르세요.',
  },

  notAffiliated: 'Logoly는 Pornhub, YouTube, iQIYI, Youku, Picas와 아무런 관련이 없습니다.',
  source: '소스 코드',
  notFoundTitle: '페이지를 찾을 수 없습니다',
  backHome: '홈으로 이동',
  crashTitle: '문제가 발생했습니다',
  crashText: '대부분 새로고침하면 해결됩니다. 문제가 계속되면 GitHub에서 알려 주세요.',

  language: '언어',
  chooseLanguage: '언어 선택',
  searchLanguages: '언어 검색',
  noLanguage: '언어를 찾을 수 없습니다.',
  close: '닫기',

  stats: {
    title: '방문 통계',
    text: '사이트 이용 방식을 파악하기 위해 Google Analytics와 Microsoft Clarity를 사용해도 될까요? 쿠키를 설정하고 열어 본 페이지, 클릭, 스크롤을 기록하지만 입력한 이름과 로고는 포함되지 않습니다. 거부해도 모든 기능을 사용할 수 있습니다.',
    agree: '동의',
    decline: '거부',
    choice: '쿠키 선택',
  },

  makeTitle: '{style} 로고 만들기',
  makeDescription:
    '이름을 입력하면 ‘{style}’ 로고를 바로 볼 수 있습니다. 글꼴, 색상, 레이아웃을 바꾸고 SVG, PDF, PNG로 다운로드하세요. 무료이며 상업적으로도 사용할 수 있습니다.',
  pornhubDescription:
    '원하는 문구로 PornHub 스타일 로고를 만드세요. 가로로도, 위아래로도 배치할 수 있습니다. 색상과 글꼴을 바꾸고 PNG, SVG, PDF로 다운로드해 밈, 방송 화면, 슬라이드에 사용하세요. 무료이며 Pornhub와는 관련이 없습니다.',
  makeOne: '만들어 보기',

  pages: {
    about: 'Logoly 소개',
    contact: '문의하기',
    privacy: '개인정보처리방침',
    terms: '이용약관',
    licenses: '글꼴 및 아이콘 라이선스',
  },
  updated: '최종 업데이트: {date}',
  translated:
    '이 페이지는 번역본입니다. [영어 원문]({english})과 내용이 다를 경우 영어 원문이 우선합니다.',

  styles: {
    pornhub: {
      name: 'PornHub 스타일',
      opts: {
        lay: ['레이아웃', { h: '가로', v: '세로' }],
        side: ['블록 위치', { last: '뒷부분', first: '앞부분' }],
      },
    },
    youtube: {
      name: 'YouTube 스타일',
      opts: {
        lay: ['레이아웃', { h: '가로', v: '세로' }],
        side: ['블록 위치', { last: '뒷부분', first: '앞부분' }],
      },
    },
    iqiyi: {
      name: 'iQIYI 스타일',
      opts: {
        gap: ['테두리 열림', { side: '좌우', corner: '대각선 모서리', none: '없음' }],
      },
    },
    youku: {
      name: 'Youku 스타일',
      opts: {
        lay: ['레이아웃', { h: '가로', v: '세로' }],
      },
    },
    picas: {
      name: 'Picas 스타일',
      opts: {
        slant: ['정체 또는 이탤릭', { it: '이탤릭', up: '정체' }],
      },
    },
    play: {
      name: '3색 재생 버튼',
      opts: {
        cut: ['모양', { v: '세로로 나누기', h: '가로로 나누기', step: '화살표 세 개' }],
        lay: ['레이아웃', { h: '가로', v: '세로' }],
        txt: ['이름', { yes: '표시', no: '재생 버튼만' }],
      },
    },
    heart: {
      name: '글자 하트',
      opts: {
        kind: ['글자', { tile: '타일 위', bare: '글자만' }],
        n: ['글자 수', { 5: '적게', 7: '많게' }],
        txt: ['이름', { no: '하트만', yes: '표시' }],
      },
    },
    block: {
      name: '컬러 블록',
      opts: {
        side: ['블록 위치', { last: '뒷부분', first: '앞부분' }],
        r: ['블록 모양', { round: '둥근 모서리', square: '각진 모서리', pill: '캡슐' }],
      },
    },
    word: { name: '워드마크' },
    icon: {
      name: '아이콘 + 글자',
      opts: {
        lay: ['레이아웃', { h: '가로', v: '세로' }],
        base: ['아이콘 스타일', { none: '선', color: '컬러 선', fill: '타일 위' }],
      },
    },
    badge: {
      name: '이니셜 배지',
      opts: {
        shape: ['모양', { round: '둥근 사각형', circle: '원', square: '사각형', drop: '물방울' }],
        n: ['글자 수', { 1: '한 글자', 2: '두 글자' }],
      },
    },
    accent: {
      name: '포인트 장식',
      opts: {
        kind: [
          '포인트',
          { dot: '끝 점', under: '밑줄', letter: '한 글자만 색상 변경', top: '위쪽 점' },
        ],
      },
    },
    frame: {
      name: '테두리',
      opts: {
        kind: ['테두리', { line: '한 줄', two: '두 줄', pill: '나뉜 캡슐' }],
        sw: ['선 굵기', { thin: '얇게', bold: '굵게' }],
      },
    },
    code: {
      name: '코드 기호',
      opts: {
        kind: ['기호', { tag: '태그 </>', bracket: '대괄호', path: '경로 ~/', prompt: '터미널' }],
      },
    },
    swap: {
      name: '도형 글자',
      opts: {
        kind: ['도형', { solid: '채운 원', half: '투톤 원', target: '고리와 점', moon: '초승달' }],
      },
    },
    tiles: {
      name: '글자 타일',
      opts: {
        shape: ['타일', { square: '사각형', round: '둥근 사각형', circle: '원' }],
        col: ['색상', { one: '단색', alt: '번갈아' }],
      },
    },
    weight: {
      name: '굵기 대비',
      opts: { order: ['순서', { bold: '굵은 글자 먼저', thin: '얇은 글자 먼저' }] },
    },
    split: {
      name: '투톤 분할',
      opts: { dir: ['방향', { v: '좌우', h: '상하', d: '대각선' }] },
    },
    slice: {
      name: '슬라이스',
      opts: { kind: ['자르기', { shift: '어긋나게', gap: '얇은 틈', diag: '대각선' }] },
    },
    overlap: {
      name: '겹친 색상',
      opts: { ov: ['겹침', { '.13': '적게', '.22': '많이' }] },
    },
    pixel: {
      name: '픽셀',
      opts: { cur: ['커서', { none: '없음', under: '밑줄', block: '블록' }] },
    },
    stack: {
      name: '글자 격자',
      opts: {
        base: ['배경 블록', { none: '끄기', fill: '켜기' }],
        col: ['색상', { one: '단색', alt: '줄마다 번갈아' }],
      },
    },
    combo: {
      name: '배지 + 이름',
      opts: {
        shape: [
          '배지 모양',
          { round: '둥근 사각형', circle: '원', square: '사각형', drop: '물방울' },
        ],
        n: ['배지 글자 수', { 1: '한 글자', 2: '두 글자' }],
      },
    },
    pattern: {
      name: '이름 패턴',
      opts: {
        kind: ['패턴', { sq: '사각형', dot: '점', arc: '사분원' }],
        v: ['변형', { 1: '1번', 2: '2번', 3: '3번', 4: '4번' }],
        txt: ['이름', { yes: '표시', no: '패턴만' }],
      },
    },
    stripe: {
      name: '줄무늬',
      opts: {
        dir: ['방향', { h: '가로', d: '대각선' }],
        n: ['간격', { 7: '촘촘하게', 5: '넓게' }],
      },
    },
    hop: {
      name: '통통 튀는 글자',
      opts: { kind: ['움직임', { updown: '위아래', arch: '아치', tilt: '기울임' }] },
    },
    shadow: {
      name: '또렷한 그림자',
      opts: { kind: ['그림자', { box: '상자', text: '글자', pill: '캡슐' }] },
    },
    ring: {
      name: '원형 글자',
      opts: {
        mid: ['가운데', { icon: '아이콘', letter: '이니셜', none: '비우기' }],
        dot: ['구분 점', { yes: '켜기', no: '끄기' }],
      },
    },
    crop: {
      name: '가장자리 자르기',
      opts: { kind: ['자를 위치', { bottom: '아래', top: '위', side: '양옆' }] },
    },
    tag: {
      name: '모양 라벨',
      opts: {
        shape: ['모양', { bubble: '말풍선', arrow: '화살표', ticket: '티켓', flag: '깃발' }],
      },
    },
    sub: {
      name: '이름 + 슬로건',
      opts: {
        kind: ['레이아웃', { below: '아래에 작게', line: '사이에 얇은 선', side: '나란히' }],
      },
    },
    skew: {
      name: '사선 띠',
      opts: {
        kind: ['스타일', { band: '띠 하나', two: '투톤', line: '이탤릭과 밑줄' }],
      },
    },
  },

  fields: {
    food: '음식과 음료',
    tech: '기술',
    design: '디자인',
    nature: '자연',
    business: '비즈니스',
    education: '교육',
    health: '건강',
    media: '미디어',
    travel: '여행',
  },

  reasons: {
    unusable: '이름에 사용할 수 있는 글자가 없음',
    latinOnly: '라틴 문자만 지원',
    noLight: '번체자와 드문 한자는 얇은 굵기가 없음',
    noPixel: '픽셀 글꼴에 없는 글자가 있음',
    tooShort: '이름이 너무 짧음',
    needsOA: '이름에 O 또는 A가 필요함',
    upTo6: '이름은 최대 6자까지 가능',
    from4To12: '이름은 4~12자여야 하며 서로 다른 문자를 섞을 수 없음',
    atLeast3: '이름이 3자 이상이어야 함',
    needsTagline: '슬로건을 입력하면 표시됨',
  },
};

export default ko;
