import type { Messages } from '../messages';

/** 日本語 */
const ja: Messages = {
  homeTitle: 'Logoly ロゴジェネレーター：PornHub風など多数',
  homeDescription:
    '名前を入力するだけで、PornHub風からシンプルな文字ロゴまで、完成したロゴが見られます。フォント、配色、レイアウトを変えて、SVG、PDF、PNGでダウンロードできます。無料のオープンソースです。',

  home: 'ホーム',
  menu: 'メニュー',
  allStyles: 'すべてのスタイル',
  favorites: '保存済み',
  save: '保存',

  pageTitle: '名前を入力して、ロゴを見る',
  faqTitle: 'よくある質問',
  faq: [
    [
      'ロゴを商用利用できますか？',
      'はい。フォントはオープンソース（OFL、Apache、UFLのいずれかのライセンス）で、アイコンはLucide（ISCライセンス）のものです。どちらも商用利用が認められています。ロゴを使う前に、名前とデザインが他者の商標と重ならないことをご確認ください。',
    ],
    [
      '入力した名前はサーバーに送信されますか？',
      'いいえ。ロゴはブラウザ内で描画され、保存したロゴもこの端末にだけ残ります。追加のフォントは表示するときにGoogleからダウンロードされますが、名前は送信されません。サイトの利用状況はGoogle AnalyticsとMicrosoft Clarityで計測しており、入力内容は含まれません。',
    ],
    [
      'SVGやPDFを使うのに、フォントのインストールは必要ですか？',
      '必要ありません。文字はパスに変換済みなので、どこで開いても同じように表示されます。',
    ],
  ],

  name: '名前',
  namePlaceholder: 'ブランド、お店、プロジェクトなど',
  sub: 'キャッチコピー（任意）',
  subPlaceholder: '例：コーヒーとパン',
  field: '業種（任意、アイコン選びに使用）',
  anyField: '指定なし',
  again: '別の案を見る',
  more: 'もっと見る',
  filterLabel: 'スタイルで絞り込む',
  all: 'すべて',
  moreStyles: 'ほかのスタイル',
  searchStyles: 'スタイルを検索',
  noStyle: 'スタイルが見つかりません。',
  styleGroups: {
    brand: 'ブランド風',
    text: '文字だけ',
    shape: 'ブロックと枠',
    mark: 'アイコンと模様',
    hidden: '現在は非表示',
  },
  missingNote: 'フォントにない文字を省きました：{chars}',
  noFavorites: '保存したロゴはまだありません。気に入ったロゴのハートを押してください。',
  noMatch: 'このスタイルは名前に合いません。別のスタイルをお試しください。',
  noUsableName: 'この名前には使える文字がありません。別の文字や数字をお試しください。',
  loadingFonts: 'フォントを読み込み中',
  loadedSize: '（{size} MB読み込み済み）',
  fontFailed: 'フォントを読み込めませんでした。ページを再読み込みしてください。',
  openCard: '調整：{style}',

  editor: 'ロゴを調整',
  previous: '前へ',
  next: '次へ',
  undo: '元に戻す',
  reset: 'リセット',
  back: '戻る',
  subShort: 'キャッチコピー',
  font: 'フォント',
  searchFonts: 'フォントを検索',
  fontCategory: 'フォントの分類',
  allFonts: 'すべて',
  recommendedFonts: 'おすすめ',
  fontCategories: {
    sans: 'サンセリフ',
    serif: 'セリフ',
    display: '装飾',
    hand: '手書き',
    mono: '等幅',
  },
  fontCount: { other: '{count}種類のフォント' },
  noFont:
    'フォントが見つかりません。別の名前で検索してください。名前の一部の文字がフォントに含まれていない可能性もあります。',
  loadingLibrary: 'ほかのフォントを読み込み中…',
  libraryFailed: 'ほかのフォントを読み込めませんでした。',
  retry: '再試行',
  italicFonts: 'イタリック',
  slant: '正体またはイタリック',
  slants: { upright: '正体', italic: 'イタリック' },
  weight: '太さ',
  weights: {
    100: 'シン',
    200: 'エクストラライト',
    300: 'ライト',
    400: 'レギュラー',
    500: 'ミディアム',
    600: 'セミボールド',
    700: 'ボールド',
    800: 'エクストラボールド',
    900: 'ブラック',
  },
  palette: '配色',
  paletteItem: '配色{number}',
  colors: {
    bg: '背景',
    fg: '文字',
    ac: 'アクセント',
    on: 'アクセント上の文字',
    c1: '色1',
    c2: '色2',
    c3: '色3',
  },
  swapColors: '背景と文字の色を入れ替える',
  colorCode: '{color}のカラーコード',
  badColor: '#FF9900 や #F90 の形で入力してください',
  lines: '名前の行数',
  lineCounts: { 1: '1行', 2: '2行' },
  icon: 'アイコン',
  iconCategory: 'アイコンの分類',
  allIcons: 'すべてのアイコン',
  splitAt: '分ける位置',
  letterCase: '大文字と小文字',
  cases: {
    as: '入力どおり',
    lower: 'すべて小文字',
    upper: 'すべて大文字',
    title: '先頭だけ大文字',
  },
  tracking: '文字間隔',
  size: '文字サイズ',
  flip: '文字の反転',
  flips: { none: 'なし', h: '左右反転', v: '上下反転', r: '180°' },
  markLetters: '小さいアイコンの文字数',
  markCounts: { 1: '1文字', 2: '2文字' },
  mockNav: 'ナビゲーションバー',
  mockTab: 'ブラウザのタブ',
  mockApp: 'アプリアイコン',
  mockMono: '単色',
  notFit: '「{name}」には「{style}」を使えません：{why}',
  fontMissing: 'フォントにない文字を省きました：{chars}',
  lowContrast: '2つの色が近いため、文字が読みにくいかもしれません。',
  fontRetry: 'フォントを読み込めませんでした。',

  exportSize: 'サイズ',
  customSize: 'カスタム',
  width: '幅',
  height: '高さ',
  sizeRange: '幅と高さは{min}から{max}までの整数で入力してください。',
  withBackground: '背景',
  square: '正方形',
  downloadKit: '一式をダウンロード',
  singleFile: '個別ファイル',
  downloadIcons: 'サイトアイコン一式',
  copySvg: 'SVGをコピー',
  working: '処理中…',
  savedSvg: 'SVGをダウンロードしました。',
  savedPng: 'PNGをダウンロードしました。',
  savedGif: 'GIFをダウンロードしました。',
  savedPdf: 'PDFをダウンロードしました。',
  savedIco: 'favicon.icoをダウンロードしました。',
  savedIcons: 'サイト用アイコンをダウンロードしました。設置方法はREADME.txtにあります。',
  copied: 'SVGをコピーしました。Figmaなどのツールに貼り付けられます。',
  copyFailed: 'ブラウザがコピーをブロックしました。代わりにファイルをダウンロードしてください。',
  saveFailed: '保存できませんでした。もう一度試すか、「SVGをコピー」を使ってください。',
  packing: 'ファイルをまとめています {step}/{total}…',
  savedKit: '一式をダウンロードしました。各ファイルの説明はREADME.txtにあります。',
  kit: {
    fileName: 'README.txt',
    title: '{name}のロゴファイル',
    style: 'スタイル：{style}',
    font: 'フォント：{font}（{license}、無料で商用利用可）',
    icons: 'アイコン：Lucide（ISCライセンス、無料で商用利用可）',
    colors: '色',
    logoFolder:
      'logoフォルダ：SVGとPDFはベクター形式で、どのサイズでも鮮明です。デザインや印刷にはこちらを使ってください。PNGは長辺が2048ピクセルです。',
    withBackground: '背景付きの元のロゴ',
    onLight: '背景は透明、明るい背景用',
    onDark: '背景は透明、暗い背景用',
    adjusted: '（文字色を調整済み）',
    oneColor: '単色、スタンプや刻印、透かし用',
    socialFolder:
      'socialフォルダ：プロフィール画像（avatar-800）、正方形の画像、リンクのプレビュー画像（1200x630）。',
    iconFolder:
      'iconフォルダ：ウェブサイトとアプリのアイコン。app-icon-1024の角が四角いのは、アプリストア側で角丸に加工されるためです。',
    siteRoot: '次のファイルをウェブサイトのルートに置いてください：',
    siteHead: '次の行を<head>に追加してください：',
    trademark: 'ロゴを使う前に、名前とデザインが他者の商標と重ならないことをご確認ください。',
  },

  toasts: {
    favoriteRemoved: '保存済みから削除しました。',
    favoriteUpdated: '保存したロゴを更新しました。',
    changesKept: '変更したロゴは一覧に残っています。保存するにはハートを押してください。',
  },

  notAffiliated: 'LogolyはPornhub、YouTube、iQIYI、Youku、Picasとは一切関係ありません。',
  source: 'ソースコード',
  notFoundTitle: 'ページが見つかりません',
  backHome: 'ホームに戻る',
  crashTitle: '問題が発生しました',
  crashText:
    'ページを再読み込みすると、たいていは直ります。何度も起きる場合は、GitHubでお知らせください。',

  language: '言語',
  chooseLanguage: '言語を選択',
  searchLanguages: '言語を検索',
  noLanguage: '言語が見つかりません。',
  close: '閉じる',

  stats: {
    title: 'アクセス統計',
    text: 'サイトの使われ方を知るために、Google AnalyticsとMicrosoft Clarityを使用してもよろしいですか？Cookieを設定し、開いたページ、クリック、スクロールを記録しますが、入力した名前やロゴは含まれません。拒否しても、すべての機能を使えます。',
    agree: '同意する',
    decline: '拒否する',
    choice: 'Cookieの選択',
  },

  makeTitle: '{style}のロゴメーカー',
  makeDescription:
    '名前を入力するだけで、「{style}」のロゴがすぐに見られます。フォント、配色、レイアウトを変えて、SVG、PDF、PNGでダウンロードできます。無料で、商用利用もできます。',
  pornhubDescription:
    '好きな言葉でPornHub風のロゴを作れます。横並びにも縦並びにもできます。色とフォントを変えて、PNG、SVG、PDFでダウンロードし、ネタ画像や配信画面、スライドに使えます。無料で、Pornhubとは関係ありません。',
  makeOne: '作ってみる',

  pages: {
    about: 'Logolyについて',
    contact: 'お問い合わせ',
    privacy: 'プライバシーポリシー',
    terms: '利用規約',
    licenses: 'フォントとアイコンのライセンス',
  },
  updated: '最終更新日：{date}',
  translated:
    'このページは翻訳です。[英語版]({english})と内容が異なる場合は、英語版が優先されます。',

  styles: {
    pornhub: {
      name: 'PornHub風',
      opts: {
        lay: ['レイアウト', { h: '横並び', v: '縦並び' }],
        side: ['ブロックの位置', { last: '後半', first: '前半' }],
      },
    },
    youtube: {
      name: 'YouTube風',
      opts: {
        lay: ['レイアウト', { h: '横並び', v: '縦並び' }],
        side: ['ブロックの位置', { last: '後半', first: '前半' }],
      },
    },
    iqiyi: {
      name: 'iQIYI風',
      opts: {
        gap: ['枠の開き', { side: '左右', corner: '対角', none: 'なし' }],
      },
    },
    youku: {
      name: 'Youku風',
      opts: {
        lay: ['レイアウト', { h: '横並び', v: '縦並び' }],
      },
    },
    picas: {
      name: 'Picas風',
      opts: {
        slant: ['正体またはイタリック', { it: 'イタリック', up: '正体' }],
      },
    },
    play: {
      name: '3色の再生ボタン',
      opts: {
        cut: ['形', { v: '縦に分割', h: '横に分割', step: '3つの矢印' }],
        lay: ['レイアウト', { h: '横並び', v: '縦並び' }],
        txt: ['名前', { yes: '表示', no: '再生ボタンだけ' }],
      },
    },
    heart: {
      name: '文字のハート',
      opts: {
        kind: ['文字', { tile: 'タイル付き', bare: '文字だけ' }],
        n: ['文字の数', { 5: '少なめ', 7: '多め' }],
        txt: ['名前', { no: 'ハートだけ', yes: '表示' }],
      },
    },
    block: {
      name: 'カラーブロック',
      opts: {
        side: ['ブロックの位置', { last: '後半', first: '前半' }],
        r: ['ブロックの形', { round: '角丸', square: '四角', pill: 'カプセル' }],
      },
    },
    word: { name: '文字だけ' },
    icon: {
      name: 'アイコン＋文字',
      opts: {
        lay: ['レイアウト', { h: '横並び', v: '縦並び' }],
        base: ['アイコンの種類', { none: '線', color: '色付きの線', fill: '台座付き' }],
      },
    },
    badge: {
      name: '頭文字バッジ',
      opts: {
        shape: ['形', { round: '角丸', circle: '円', square: '四角', drop: 'しずく' }],
        n: ['文字数', { 1: '1文字', 2: '2文字' }],
      },
    },
    accent: {
      name: 'ワンポイント',
      opts: {
        kind: [
          'アクセント',
          { dot: '末尾の点', under: '下線', letter: '1文字だけ色を変える', top: '右上の点' },
        ],
      },
    },
    frame: {
      name: '枠付き文字',
      opts: {
        kind: ['枠', { line: '1行', two: '2行', pill: '仕切り付きカプセル' }],
        sw: ['線の太さ', { thin: '細い', bold: '太い' }],
      },
    },
    code: {
      name: 'コード記号',
      opts: {
        kind: [
          '記号',
          { tag: 'タグ </>', bracket: '角括弧', path: 'パス ~/', prompt: 'ターミナル' },
        ],
      },
    },
    swap: {
      name: '図形入り文字',
      opts: {
        kind: ['図形', { solid: '塗りの円', half: '2色の円', target: '輪と点', moon: '三日月' }],
      },
    },
    tiles: {
      name: '文字タイル',
      opts: {
        shape: ['タイル', { square: '四角', round: '角丸', circle: '円' }],
        col: ['色', { one: '単色', alt: '交互' }],
      },
    },
    weight: {
      name: '太字と細字',
      opts: { order: ['順序', { bold: '太字が先', thin: '細字が先' }] },
    },
    split: {
      name: 'ツートン分割',
      opts: { dir: ['方向', { v: '左右', h: '上下', d: '斜め' }] },
    },
    slice: {
      name: 'スライス',
      opts: { kind: ['切り方', { shift: 'ずらす', gap: '細いすき間', diag: '斜め' }] },
    },
    overlap: {
      name: '重なる色',
      opts: { ov: ['重なり', { '.13': '少なめ', '.22': '多め' }] },
    },
    pixel: {
      name: 'ピクセル',
      opts: { cur: ['カーソル', { none: 'なし', under: '下線', block: 'ブロック' }] },
    },
    stack: {
      name: '文字グリッド',
      opts: {
        base: ['背景ブロック', { none: 'オフ', fill: 'オン' }],
        col: ['色', { one: '単色', alt: '1行ごとに交互' }],
      },
    },
    combo: {
      name: 'バッジ＋名前',
      opts: {
        shape: ['バッジの形', { round: '角丸', circle: '円', square: '四角', drop: 'しずく' }],
        n: ['バッジの文字数', { 1: '1文字', 2: '2文字' }],
      },
    },
    pattern: {
      name: '名前の模様',
      opts: {
        kind: ['模様', { sq: '四角', dot: '点', arc: '四分円' }],
        v: ['バリエーション', { 1: 'その1', 2: 'その2', 3: 'その3', 4: 'その4' }],
        txt: ['名前', { yes: '表示', no: '模様だけ' }],
      },
    },
    stripe: {
      name: 'ストライプ',
      opts: {
        dir: ['方向', { h: '横', d: '斜め' }],
        n: ['細かさ', { 7: '細かい', 5: '粗い' }],
      },
    },
    hop: {
      name: '弾む文字',
      opts: { kind: ['動き', { updown: '上下', arch: 'アーチ', tilt: '傾き' }] },
    },
    shadow: {
      name: 'くっきり影',
      opts: { kind: ['影', { box: '四角', text: '文字', pill: 'カプセル' }] },
    },
    ring: {
      name: '円形文字',
      opts: {
        mid: ['中央', { icon: 'アイコン', letter: '頭文字', none: 'なし' }],
        dot: ['区切りの点', { yes: 'オン', no: 'オフ' }],
      },
    },
    crop: {
      name: '端で切れた文字',
      opts: { kind: ['切る場所', { bottom: '下', top: '上', side: '左右' }] },
    },
    tag: {
      name: 'ラベル',
      opts: {
        shape: ['形', { bubble: '吹き出し', arrow: '矢印', ticket: 'チケット', flag: '旗' }],
      },
    },
    sub: {
      name: '名前＋キャッチコピー',
      opts: {
        kind: ['レイアウト', { below: '下に小さく', line: '間に細い線', side: '横並び' }],
      },
    },
    skew: {
      name: '斜めの帯',
      opts: {
        kind: ['種類', { band: '1本の帯', two: 'ツートン', line: 'イタリックと下線' }],
      },
    },
  },

  fields: {
    food: '飲食',
    tech: 'テクノロジー',
    design: 'デザイン',
    nature: '自然',
    business: 'ビジネス',
    education: '教育',
    health: '健康',
    media: 'メディア',
    travel: '旅行',
  },

  reasons: {
    unusable: '名前に使える文字がない',
    latinOnly: 'ラテン文字のみ対応',
    noLight: '繁体字と珍しい漢字には細いウェイトがない',
    noPixel: 'ピクセルフォントにこの文字がない',
    tooShort: '名前が短すぎる',
    needsOA: '名前にOかAが必要',
    upTo6: '名前は6文字まで',
    from4To12: '名前は4〜12文字で、異なる種類の文字は混在不可',
    atLeast3: '名前は3文字以上必要',
    needsTagline: 'キャッチコピーを入力すると表示',
  },
};

export default ja;
