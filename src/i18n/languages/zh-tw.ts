import type { Messages } from '../messages';

/** 繁體中文（台灣） */
const zhTw: Messages = {
  homeTitle: 'Logoly Logo 產生器：PornHub 風格與更多',
  homeDescription:
    '輸入名稱，馬上看到完成的 Logo，從 PornHub 風格到極簡文字都有。更換字型、配色和排列方式，再下載 SVG、PDF 或 PNG。免費且開放原始碼。',

  home: '首頁',
  menu: '選單',
  allStyles: '所有風格',
  favorites: '收藏',
  save: '收藏',

  pageTitle: '輸入名稱，馬上看到 Logo',
  faqTitle: '常見問題',
  faq: [
    [
      '做好的 Logo 可以商用嗎？',
      '可以。字型都是開源字型（採用 OFL、Apache 或 UFL 授權），圖示來自 Lucide（ISC 授權），都允許商業使用。正式使用前，請先確認名稱和圖形沒有與他人的商標衝突。',
    ],
    [
      '我輸入的名稱會傳到伺服器嗎？',
      '不會。Logo 是在你的瀏覽器裡畫出來的，收藏也只存在這台裝置上。其他字型會在你檢視時從 Google 下載，過程中不會送出你的名稱。網站用 Google Analytics 和 Microsoft Clarity 統計使用情況，不包含你輸入的任何內容。',
    ],
    ['使用 SVG 或 PDF 需要另外安裝字型嗎？', '不需要。文字已經轉成路徑，在哪裡開啟都一樣。'],
  ],

  name: '名稱',
  namePlaceholder: '品牌、店家或專案名稱',
  sub: '標語，選填',
  subPlaceholder: '例如：咖啡與麵包',
  field: '產業，選填，用來挑選圖示',
  anyField: '不限',
  again: '換一批',
  more: '顯示更多',
  filterLabel: '依風格篩選',
  all: '全部',
  moreStyles: '更多風格',
  searchStyles: '搜尋風格',
  noStyle: '找不到這種風格。',
  styleGroups: {
    brand: '品牌風格',
    text: '純文字',
    shape: '色塊和邊框',
    mark: '圖示和圖案',
    hidden: '暫時隱藏',
  },
  missingNote: '字型裡沒有這些字元，已先略過：{chars}。',
  noFavorites: '還沒有收藏。看到喜歡的 Logo，按一下愛心就能收藏。',
  noMatch: '這個名稱不適合這種風格，換一種試試。',
  noUsableName: '這個名稱裡沒有可用的字元，請改用文字或數字試試。',
  loadingFonts: '正在載入字型',
  loadedSize: '，已下載 {size} MB',
  fontFailed: '字型載入失敗，請重新整理頁面再試一次。',
  openCard: '調整：{style}',

  editor: '調整 Logo',
  previous: '上一個',
  next: '下一個',
  undo: '復原',
  reset: '重設',
  back: '返回',
  subShort: '標語',
  font: '字型',
  searchFonts: '搜尋字型',
  fontCategory: '字型分類',
  allFonts: '全部',
  recommendedFonts: '推薦',
  fontCategories: {
    sans: '無襯線',
    serif: '襯線',
    display: '裝飾',
    hand: '手寫',
    mono: '等寬',
  },
  fontCount: { other: '{count} 款字型' },
  noFont: '找不到字型。換個關鍵字試試，也可能是這款字型缺少名稱裡的某個字。',
  loadingLibrary: '正在載入更多字型…',
  libraryFailed: '無法載入更多字型。',
  retry: '再試一次',
  italicFonts: '斜體',
  slant: '正體或斜體',
  slants: { upright: '正體', italic: '斜體' },
  weight: '字重',
  weights: {
    100: '極細',
    200: '特細',
    300: '細',
    400: '標準',
    500: '中等',
    600: '中粗',
    700: '粗',
    800: '特粗',
    900: '極粗',
  },
  palette: '配色',
  paletteItem: '配色 {number}',
  colors: {
    bg: '背景',
    fg: '文字',
    ac: '強調色',
    on: '強調色上的文字',
    c1: '顏色 1',
    c2: '顏色 2',
    c3: '顏色 3',
  },
  swapColors: '背景和文字互換',
  colorCode: '{color}，色碼',
  badColor: '請寫成 #FF9900 或 #F90',
  lines: '名稱排成',
  lineCounts: { 1: '一行', 2: '兩行' },
  icon: '圖示',
  iconCategory: '圖示分類',
  allIcons: '全部圖示',
  splitAt: '從第幾個字後面分開',
  letterCase: '大小寫',
  cases: { as: '照輸入內容', lower: '全部小寫', upper: '全部大寫', title: '字首大寫' },
  tracking: '字距',
  size: '字級',
  flip: '翻轉',
  flips: { none: '不翻轉', h: '左右翻', v: '上下翻', r: '180°' },
  markLetters: '小圖示裡的字數',
  markCounts: { 1: '一個字', 2: '兩個字' },
  mockNav: '網站導覽列',
  mockTab: '瀏覽器分頁',
  mockApp: 'App 圖示',
  mockMono: '單色',
  notFit: '「{name}」不適合「{style}」：{why}。',
  fontMissing: '字型裡沒有這些字元，已先略過：{chars}',
  lowContrast: '有兩種顏色太接近，文字可能不容易看清楚。',
  fontRetry: '字型載入失敗。',

  exportSize: '尺寸',
  customSize: '自訂',
  width: '寬',
  height: '高',
  sizeRange: '寬和高要填 {min} 到 {max} 的整數。',
  withBackground: '背景',
  square: '正方形',
  downloadKit: '下載整套',
  singleFile: '單一檔案',
  downloadIcons: '全部網站圖示',
  copySvg: '複製 SVG',
  working: '處理中…',
  savedSvg: '已下載 SVG。',
  savedPng: '已下載 PNG。',
  savedGif: '已下載 GIF。',
  savedPdf: '已下載 PDF。',
  savedIco: '已下載 favicon.ico。',
  savedIcons: '已下載網站圖示，用法寫在 README.txt 裡。',
  copied: '已複製 SVG，可以貼到 Figma 等工具裡。',
  copyFailed: '瀏覽器不允許複製，請改用下載。',
  saveFailed: '儲存失敗。請再試一次，或改用「複製 SVG」。',
  packing: '正在打包 {step}/{total}…',
  savedKit: '已下載整套檔案，各檔案的說明都在 README.txt 裡。',
  kit: {
    fileName: 'README.txt',
    title: '{name} Logo 檔案',
    style: '風格：{style}',
    font: '字型：{font}（{license}，可免費商用）',
    icons: '圖示：Lucide（ISC 授權，可免費商用）',
    colors: '顏色',
    logoFolder:
      'logo 資料夾：SVG 和 PDF 是向量檔，放到多大都清晰，設計和印刷時請用這兩種。PNG 的長邊為 2048 像素。',
    withBackground: '含背景的原始版本',
    onLight: '透明背景，適合放在淺色背景上',
    onDark: '透明背景，適合放在深色背景上',
    adjusted: '（已調整文字顏色）',
    oneColor: '單色版，適合印章、雕刻和浮水印',
    socialFolder: 'social 資料夾：大頭貼（avatar-800）、正方形圖片和連結預覽圖（1200x630）。',
    iconFolder:
      'icon 資料夾：網站和 App 圖示。app-icon-1024 是直角，因為應用程式商店會自動加上圓角。',
    siteRoot: '請把這些檔案放在網站的根目錄：',
    siteHead: '再把下面幾行加到 <head> 裡：',
    trademark: '使用這個 Logo 之前，請先確認名稱和圖形沒有與他人的商標衝突。',
  },

  toasts: {
    favoriteRemoved: '已取消收藏。',
    favoriteUpdated: '已更新收藏的 Logo。',
    changesKept: '修改後的 Logo 會留在頁面上，按一下愛心就能收藏。',
  },

  notAffiliated: 'Logoly 與 Pornhub、YouTube、愛奇藝、優酷和 Picas 沒有任何關係。',
  source: '原始碼',
  notFoundTitle: '找不到這個頁面',
  backHome: '回到首頁',
  crashTitle: '發生錯誤',
  crashText: '重新整理頁面通常就能解決。如果一直發生，請到 GitHub 告訴我們。',

  language: '語言',
  chooseLanguage: '選擇語言',
  searchLanguages: '搜尋語言',
  noLanguage: '找不到這種語言。',
  close: '關閉',

  stats: {
    title: '造訪統計',
    text: '可以使用 Google Analytics 和 Microsoft Clarity 瞭解大家如何使用網站嗎？它們會設定 Cookie，記錄你開啟的頁面、點擊和捲動，不包含你的名字和 Logo。拒絕後所有功能仍可正常使用。',
    agree: '同意',
    decline: '拒絕',
    choice: 'Cookie 選擇',
  },

  makeTitle: '{style} Logo 產生器',
  makeDescription:
    '輸入名稱，馬上看到「{style}」的 Logo。更換字型、配色和排列方式，再下載 SVG、PDF 或 PNG。免費，也可以商用。',
  pornhubDescription:
    '用你自己的文字做一個 PornHub 風格的 Logo，左右或上下排列都可以。更換顏色和字型，再下載 PNG、SVG 或 PDF，用在迷因圖、直播畫面或簡報。免費，與 Pornhub 沒有任何關係。',
  makeOne: '做一個',

  pages: {
    about: '關於',
    contact: '聯絡我們',
    privacy: '隱私權政策',
    terms: '服務條款',
    licenses: '字型與圖示授權',
  },
  updated: '最後更新：{date}',
  translated: '本頁為翻譯版本。如與[英文版]({english})有出入，以英文版為準。',

  styles: {
    pornhub: {
      name: 'PornHub 風格',
      opts: {
        lay: ['排列', { h: '左右', v: '上下' }],
        side: ['色塊位置', { last: '後半段', first: '前半段' }],
      },
    },
    youtube: {
      name: 'YouTube 風格',
      opts: {
        lay: ['排列', { h: '左右', v: '上下' }],
        side: ['色塊位置', { last: '後半段', first: '前半段' }],
      },
    },
    iqiyi: {
      name: '愛奇藝風格',
      opts: {
        gap: ['邊框開口', { side: '左右兩側', corner: '對角', none: '不開口' }],
      },
    },
    youku: {
      name: '優酷風格',
      opts: {
        lay: ['排列', { h: '左右', v: '上下' }],
      },
    },
    picas: {
      name: 'Picas 風格',
      opts: {
        slant: ['正體或斜體', { it: '斜體', up: '正體' }],
      },
    },
    play: {
      name: '三色播放鍵',
      opts: {
        cut: ['切法', { v: '直切', h: '橫切', step: '三個箭頭' }],
        lay: ['排列', { h: '左右', v: '上下' }],
        txt: ['名稱', { yes: '顯示', no: '只要播放鍵' }],
      },
    },
    heart: {
      name: '拼字愛心',
      opts: {
        kind: ['拼塊', { tile: '方塊', bare: '只有字' }],
        n: ['字數', { 5: '少一點', 7: '多一點' }],
        txt: ['名稱', { no: '只要愛心', yes: '顯示' }],
      },
    },
    block: {
      name: '色塊 + 文字',
      opts: {
        side: ['色塊位置', { last: '後半段', first: '前半段' }],
        r: ['色塊形狀', { round: '圓角', square: '直角', pill: '膠囊' }],
      },
    },
    word: { name: '純文字' },
    icon: {
      name: '圖示 + 文字',
      opts: {
        lay: ['排列', { h: '左右', v: '上下' }],
        base: ['圖示樣式', { none: '線條', color: '彩色線條', fill: '加上底色' }],
      },
    },
    badge: {
      name: '字首徽章',
      opts: {
        shape: ['形狀', { round: '圓角方形', circle: '圓形', square: '直角方形', drop: '水滴' }],
        n: ['字數', { 1: '一個字', 2: '兩個字' }],
      },
    },
    accent: {
      name: '文字加點綴',
      opts: {
        kind: ['點綴', { dot: '結尾圓點', under: '底線', letter: '一個字換色', top: '右上圓點' }],
      },
    },
    frame: {
      name: '外框文字',
      opts: {
        kind: ['外框', { line: '一行', two: '兩行', pill: '膠囊分隔' }],
        sw: ['線條', { thin: '細', bold: '粗' }],
      },
    },
    code: {
      name: '程式碼符號',
      opts: {
        kind: ['符號', { tag: '標籤 </>', bracket: '方括號', path: '路徑 ~/', prompt: '終端機' }],
      },
    },
    swap: {
      name: '字母換圖形',
      opts: {
        kind: ['圖形', { solid: '實心圓', half: '雙色圓', target: '圓環加圓點', moon: '弦月' }],
      },
    },
    tiles: {
      name: '逐字方塊',
      opts: {
        shape: ['方塊', { square: '直角', round: '圓角', circle: '圓形' }],
        col: ['顏色', { one: '單色', alt: '雙色交替' }],
      },
    },
    weight: {
      name: '粗細對比',
      opts: { order: ['順序', { bold: '先粗後細', thin: '先細後粗' }] },
    },
    split: {
      name: '雙色分割',
      opts: { dir: ['方向', { v: '左右', h: '上下', d: '斜向' }] },
    },
    slice: {
      name: '切割錯位',
      opts: { kind: ['切法', { shift: '錯開', gap: '細縫', diag: '斜切' }] },
    },
    overlap: {
      name: '疊色文字',
      opts: { ov: ['重疊', { '.13': '少一點', '.22': '多一點' }] },
    },
    pixel: {
      name: '像素字',
      opts: { cur: ['游標', { none: '無', under: '底線', block: '方塊' }] },
    },
    stack: {
      name: '文字方陣',
      opts: {
        base: ['底色方塊', { none: '關', fill: '開' }],
        col: ['顏色', { one: '單色', alt: '逐行換色' }],
      },
    },
    combo: {
      name: '徽章 + 名稱',
      opts: {
        shape: [
          '徽章形狀',
          { round: '圓角方形', circle: '圓形', square: '直角方形', drop: '水滴' },
        ],
        n: ['徽章字數', { 1: '一個字', 2: '兩個字' }],
      },
    },
    pattern: {
      name: '名稱圖案',
      opts: {
        kind: ['圖案', { sq: '方格', dot: '圓點', arc: '扇形' }],
        v: ['變化', { 1: '圖案 1', 2: '圖案 2', 3: '圖案 3', 4: '圖案 4' }],
        txt: ['名稱', { yes: '顯示', no: '只要圖案' }],
      },
    },
    stripe: {
      name: '條紋字',
      opts: {
        dir: ['方向', { h: '橫向', d: '斜向' }],
        n: ['疏密', { 7: '細密', 5: '粗疏' }],
      },
    },
    hop: {
      name: '跳動文字',
      opts: { kind: ['動態', { updown: '一上一下', arch: '拱形', tilt: '左右傾斜' }] },
    },
    shadow: {
      name: '硬陰影',
      opts: { kind: ['陰影', { box: '方框', text: '文字', pill: '膠囊' }] },
    },
    ring: {
      name: '環形文字',
      opts: {
        mid: ['中間', { icon: '圖示', letter: '字首', none: '留空' }],
        dot: ['分隔圓點', { yes: '開', no: '關' }],
      },
    },
    crop: {
      name: '貼邊裁切',
      opts: { kind: ['裁切邊', { bottom: '底部', top: '頂部', side: '左右' }] },
    },
    tag: {
      name: '造型標籤',
      opts: {
        shape: ['形狀', { bubble: '對話框', arrow: '箭頭', ticket: '票券', flag: '旗幟' }],
      },
    },
    sub: {
      name: '名稱 + 標語',
      opts: {
        kind: ['排列', { below: '下方小字', line: '中間細線', side: '左右並排' }],
      },
    },
    skew: {
      name: '斜切色帶',
      opts: {
        kind: ['樣式', { band: '一條色帶', two: '雙色', line: '斜體加底線' }],
      },
    },
  },

  fields: {
    food: '餐飲',
    tech: '科技',
    design: '設計',
    nature: '自然',
    business: '商業',
    education: '教育',
    health: '健康',
    media: '媒體',
    travel: '旅遊',
  },

  reasons: {
    unusable: '名稱裡沒有可用的字元',
    latinOnly: '只支援拉丁字母',
    noLight: '繁體字和罕用字沒有細字重',
    noPixel: '像素字型缺少這些字',
    tooShort: '名稱太短',
    needsOA: '名稱裡要有字母 O 或 A',
    upTo6: '名稱最多 6 個字',
    from4To12: '名稱需為 4 到 12 個字，且不能混用不同文字',
    atLeast3: '名稱至少要 3 個字',
    needsTagline: '填寫標語後就會出現',
  },

  // 引擎內建和 Google 上的中文字型
  fonts: {
    '思源黑体 粗': '思源黑體 粗',
    '思源黑体 中': '思源黑體 中',
    '思源黑体 细': '思源黑體 細',
    思源宋体: '思源宋體',
    站酷快乐体: '站酷快樂體',
    站酷小薇: '站酷小薇',
    站酷庆科黄油体: '站酷慶科黃油體',
    缝合像素: '縫合像素',
    'Ma Shan Zheng': '馬善政毛筆楷書',
    'Zhi Mang Xing': '志莽行書',
    'Liu Jian Mao Cao': '劉建毛草',
    'Long Cang': '龍藏體',
    'LXGW WenKai TC': '霞鶩文楷 TC',
    'LXGW Marker Gothic': '霞鶩漫黑',
    'WDXL Lubrifont SC': 'WDXL 滑油字',
    'Chiron GoRound TC': '昭源環方',
    'Chiron Hei HK': '昭源黑體',
    'Chiron Sung HK': '昭源宋體',
    'Chocolate Classical Sans': '朱古力黑體',
    'Cactus Classical Serif': '仙人掌明體',
    Huninn: '粉圓體',
    Iansui: '芫荽',
  },
};

export default zhTw;
