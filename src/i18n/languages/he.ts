import type { Messages } from '../messages';

/** עברית */
const he: Messages = {
  homeTitle: 'Logoly, מחולל לוגו: סגנון PornHub ועוד',
  homeDescription:
    'מקלידים שם ומקבלים לוגואים מוכנים, מסגנון PornHub ועד טקסט מינימליסטי. אפשר לשנות גופן, צבעים ופריסה, ואז להוריד SVG, PDF או PNG. בחינם ובקוד פתוח.',

  home: 'דף הבית',
  menu: 'תפריט',
  allStyles: 'כל הסגנונות',
  favorites: 'שמורים',
  save: 'שמירה',

  pageTitle: 'מקלידים שם, רואים לוגו',
  faqTitle: 'שאלות נפוצות',
  faq: [
    [
      'אפשר להשתמש בלוגואים לצרכים מסחריים?',
      'כן. הגופנים הם בקוד פתוח (ברישיון OFL, Apache או UFL) והאייקונים מגיעים מ-Lucide (ברישיון ISC). כל הרישיונות מתירים שימוש מסחרי. לפני שמשתמשים בלוגו, כדאי לבדוק שהשם והעיצוב לא מתנגשים עם סימן מסחר של מישהו אחר.',
    ],
    [
      'השם שלי נשלח לשרת?',
      'לא. הלוגואים מצוירים בדפדפן שלכם, והלוגואים השמורים נשארים במכשיר הזה. גופנים נוספים יורדים מ-Google כשאתם צופים בהם, בלי השם שלכם. Google Analytics ו-Microsoft Clarity מודדים את השימוש באתר, בלי שום דבר ממה שאתם מקלידים.',
    ],
    [
      'צריך להתקין גופנים כדי להשתמש ב-SVG או ב-PDF?',
      'לא. הטקסט כבר הומר לקווי מתאר, ולכן הוא נראה אותו דבר בכל מקום.',
    ],
  ],

  name: 'שם',
  namePlaceholder: 'מותג, חנות או פרויקט',
  sub: 'סלוגן, לא חובה',
  subPlaceholder: 'למשל קפה ולחם',
  field: 'תחום, לא חובה, לבחירת אייקונים',
  anyField: 'הכול',
  again: 'לוגואים אחרים',
  more: 'הצגת עוד',
  filterLabel: 'סינון לפי סגנון',
  all: 'הכול',
  moreStyles: 'עוד סגנונות',
  searchStyles: 'חיפוש סגנון',
  noStyle: 'לא נמצא סגנון.',
  styleGroups: {
    brand: 'סגנונות של מותגים',
    text: 'טקסט בלבד',
    shape: 'בלוקים ומסגרות',
    mark: 'סמלים ודוגמאות',
    hidden: 'מוסתרים כרגע',
  },
  missingNote: 'התווים האלה הושמטו כי הם לא קיימים בגופנים: {chars}.',
  noFavorites: 'עדיין לא נשמר כלום. לחצו על הלב בלוגו שמוצא חן בעיניכם.',
  noMatch: 'הסגנון הזה לא מתאים לשם. נסו סגנון אחר.',
  noUsableName: 'אין בשם הזה תווים שאפשר להשתמש בהם. נסו אותיות או מספרים.',
  loadingFonts: 'הגופנים נטענים',
  loadedSize: ', ירדו {size} MB עד כה',
  fontFailed: 'הגופן לא נטען. רעננו את הדף כדי לנסות שוב.',
  openCard: 'התאמה: {style}',

  editor: 'התאמת הלוגו',
  previous: 'הקודם',
  next: 'הבא',
  undo: 'ביטול',
  reset: 'איפוס',
  back: 'חזרה',
  subShort: 'סלוגן',
  font: 'גופן',
  searchFonts: 'חיפוש גופנים',
  fontCategory: 'קטגוריית גופנים',
  allFonts: 'הכול',
  recommendedFonts: 'מומלצים',
  fontCategories: {
    sans: 'סנס סריף',
    serif: 'סריף',
    display: 'כותרת',
    hand: 'כתב יד',
    mono: 'רוחב אחיד',
  },
  fontCount: { one: 'גופן אחד', two: 'שני גופנים', other: '{count} גופנים' },
  noFont: 'לא נמצאו גופנים. נסו לחפש שם אחר. ייתכן גם שחסר בגופן תו שמופיע בשם שהקלדתם.',
  loadingLibrary: 'עוד גופנים נטענים…',
  libraryFailed: 'הגופנים הנוספים לא נטענו.',
  retry: 'ניסיון נוסף',
  italicFonts: 'נטוי',
  slant: 'ישר או נטוי',
  slants: { upright: 'ישר', italic: 'נטוי' },
  weight: 'משקל',
  weights: {
    100: 'דק',
    200: 'קל במיוחד',
    300: 'קל',
    400: 'רגיל',
    500: 'בינוני',
    600: 'מודגש למחצה',
    700: 'מודגש',
    800: 'מודגש במיוחד',
    900: 'שחור',
  },
  palette: 'צבעים',
  paletteItem: 'ערכת צבעים {number}',
  colors: {
    bg: 'רקע',
    fg: 'טקסט',
    ac: 'הדגשה',
    on: 'טקסט על הדגשה',
    c1: 'צבע 1',
    c2: 'צבע 2',
    c3: 'צבע 3',
  },
  swapColors: 'החלפה בין הרקע לטקסט',
  colorCode: '{color}, קוד צבע',
  badColor: 'יש לכתוב את הקוד כך: ⁦#FF9900⁩ או ⁦#F90⁩',
  lines: 'השם יופיע',
  lineCounts: { 1: 'בשורה אחת', 2: 'בשתי שורות' },
  icon: 'אייקון',
  iconCategory: 'קטגוריית אייקונים',
  allIcons: 'כל האייקונים',
  splitAt: 'פיצול אחרי תו מספר',
  letterCase: 'אותיות גדולות או קטנות',
  cases: {
    as: 'כפי שהוקלד',
    lower: 'אותיות קטנות',
    upper: 'אותיות גדולות',
    title: 'אות ראשונה גדולה',
  },
  tracking: 'ריווח בין אותיות',
  size: 'גודל הטקסט',
  flip: 'היפוך הטקסט',
  flips: { none: 'ללא', h: 'אופקי', v: 'אנכי', r: '180°' },
  markLetters: 'אותיות באייקון הקטן',
  markCounts: { 1: 'אחת', 2: 'שתיים' },
  mockNav: 'סרגל ניווט',
  mockTab: 'כרטיסייה בדפדפן',
  mockApp: 'אייקון של אפליקציה',
  mockMono: 'צבע אחד',
  notFit: 'השם ”{name}” לא מתאים לסגנון ”{style}”: {why}.',
  fontMissing: 'התווים האלה הושמטו כי הם לא קיימים בגופנים: {chars}',
  lowContrast: 'שני צבעים קרובים מאוד זה לזה, ולכן אולי יהיה קשה לקרוא את הטקסט.',
  fontRetry: 'הגופן לא נטען.',

  exportSize: 'גודל',
  customSize: 'מותאם אישית',
  width: 'רוחב',
  height: 'גובה',
  sizeRange: 'הרוחב והגובה צריכים להיות מספרים שלמים מ-{min} עד {max}.',
  withBackground: 'עם רקע',
  square: 'ריבועי',
  downloadKit: 'הורדת הערכה המלאה',
  singleFile: 'קובץ יחיד',
  downloadIcons: 'כל אייקוני האתר',
  copySvg: 'העתקת SVG',
  working: 'רק רגע…',
  savedSvg: 'קובץ ה-SVG ירד.',
  savedPng: 'קובץ ה-PNG ירד.',
  savedGif: 'קובץ ה-GIF ירד.',
  savedPdf: 'קובץ ה-PDF ירד.',
  savedIco: 'הקובץ favicon.ico ירד.',
  savedIcons: 'אייקוני האתר ירדו. בקובץ README.txt יש הסבר איך להוסיף אותם.',
  copied: 'ה-SVG הועתק. אפשר להדביק אותו ב-Figma ובכלים דומים.',
  copyFailed: 'הדפדפן חסם את ההעתקה. אפשר להוריד את הקובץ במקום.',
  saveFailed: 'ההורדה נכשלה. נסו שוב, או השתמשו באפשרות ”העתקת SVG”.',
  packing: 'אריזה {step}/{total}…',
  savedKit: 'הערכה המלאה ירדה. בקובץ README.txt יש הסבר על כל קובץ.',
  // README.txt in the full set
  kit: {
    fileName: 'README.txt',
    title: 'קובצי הלוגו של {name}',
    style: 'סגנון: {style}',
    font: 'גופן: {font} ({license}, חינם לשימוש מסחרי)',
    icons: 'אייקונים: Lucide (רישיון ISC, חינם לשימוש מסחרי)',
    colors: 'צבעים',
    logoFolder:
      'התיקייה logo: קובצי SVG ו-PDF הם וקטוריים ונשארים חדים בכל גודל, ולכן כדאי להשתמש בהם לעיצוב ולדפוס. בקובצי PNG הצד הארוך הוא 2048 פיקסלים.',
    withBackground: 'המקור, עם הרקע שלו',
    onLight: 'שקוף, לרקעים בהירים',
    onDark: 'שקוף, לרקעים כהים',
    // added after onLight or onDark
    adjusted: ' (צבע הטקסט הותאם)',
    oneColor: 'צבע אחד, לחותמות, לחריטה ולסימני מים',
    socialFolder:
      'התיקייה social: תמונת פרופיל (avatar-800), תמונה ריבועית ותצוגה מקדימה לקישור (1200x630).',
    iconFolder:
      'התיקייה icon: אייקונים לאתר ולאפליקציה. לקובץ app-icon-1024 יש פינות ישרות, כי חנויות האפליקציות מעגלות אותן.',
    siteRoot: 'שימו את הקבצים האלה בתיקיית השורש של האתר:',
    siteHead: 'הוסיפו את השורות האלה בתוך <head>:',
    trademark: 'לפני שמשתמשים בלוגו, כדאי לבדוק שהשם והעיצוב לא מתנגשים עם סימן מסחר של מישהו אחר.',
  },

  toasts: {
    favoriteRemoved: 'הוסר מהשמורים.',
    favoriteUpdated: 'הלוגו השמור עודכן.',
    changesKept: 'השינויים נשארים כאן בדף. לחצו על הלב כדי לשמור אותם.',
  },

  notAffiliated: 'אין קשר בין Logoly לבין Pornhub,‏ YouTube,‏ iQIYI,‏ Youku או Picas.',
  source: 'קוד המקור',
  notFoundTitle: 'הדף לא נמצא',
  backHome: 'לדף הבית',
  crashTitle: 'משהו השתבש',
  crashText: 'בדרך כלל רענון של הדף עוזר. אם זה ממשיך לקרות, ספרו לנו ב-GitHub.',

  language: 'שפה',
  chooseLanguage: 'בחירת שפה',
  searchLanguages: 'חיפוש שפה',
  noLanguage: 'לא נמצאה שפה.',
  close: 'סגירה',

  stats: {
    title: 'סטטיסטיקת ביקורים',
    text: 'אפשר להשתמש ב-Google Analytics וב-Microsoft Clarity כדי לראות איך משתמשים באתר? הם שומרים קובצי Cookie ומתעדים את הדפים שאתם פותחים, לחיצות וגלילה, אבל לא את השמות והלוגואים שלכם. גם אם תסרבו, הכול ימשיך לעבוד.',
    agree: 'מסכימים',
    decline: 'מסרבים',
    choice: 'בחירת קובצי Cookie',
  },

  // The page of each style. {style} is a style name, such as Pixel
  makeTitle: 'מחולל לוגו: {style}',
  makeDescription:
    'מקלידים שם ורואים אותו מיד בסגנון ”{style}”. אפשר לשנות גופן, צבעים ופריסה, ואז להוריד SVG, PDF או PNG. בחינם, גם לשימוש מסחרי.',
  pornhubDescription:
    'שימו את המילים שלכם בלוגו בסגנון PornHub, זו לצד זו או זו מעל זו. אפשר לשנות צבעים וגופן ולהוריד PNG, SVG או PDF למם, לשידור או למצגת. בחינם וללא קשר ל-Pornhub.',
  makeOne: 'יצירת לוגו כזה',

  // Links in the footer
  pages: {
    about: 'אודות',
    contact: 'יצירת קשר',
    privacy: 'פרטיות',
    terms: 'תנאי שימוש',
    licenses: 'רישיונות הגופנים והאייקונים',
  },
  updated: 'עדכון אחרון: {date}',
  // Shown on translated pages only. Keep [text]({english})
  translated:
    'זהו תרגום. אם יש הבדל בינו לבין [הגרסה באנגלית]({english}), הגרסה באנגלית היא הקובעת.',

  // Name of each style, then its options: [option name, { value: name }]
  styles: {
    pornhub: {
      name: 'סגנון PornHub',
      opts: {
        lay: ['פריסה', { h: 'זה לצד זה', v: 'זה מעל זה' }],
        side: ['מיקום הבלוק', { last: 'החצי השני', first: 'החצי הראשון' }],
      },
    },
    youtube: {
      name: 'סגנון YouTube',
      opts: {
        lay: ['פריסה', { h: 'זה לצד זה', v: 'זה מעל זה' }],
        side: ['מיקום הבלוק', { last: 'החצי השני', first: 'החצי הראשון' }],
      },
    },
    iqiyi: {
      name: 'סגנון iQIYI',
      opts: {
        gap: ['פתח במסגרת', { side: 'משמאל ומימין', corner: 'שתי פינות', none: 'סגורה' }],
      },
    },
    youku: {
      name: 'סגנון Youku',
      opts: {
        lay: ['פריסה', { h: 'זה לצד זה', v: 'זה מעל זה' }],
      },
    },
    picas: {
      name: 'סגנון Picas',
      opts: {
        slant: ['ישר או נטוי', { it: 'נטוי', up: 'ישר' }],
      },
    },
    play: {
      name: 'כפתור הפעלה בשלושה צבעים',
      opts: {
        cut: ['צורה', { v: 'חיתוך אנכי', h: 'חיתוך אופקי', step: 'שלושה חצים' }],
        lay: ['פריסה', { h: 'זה לצד זה', v: 'זה מעל זה' }],
        txt: ['שם', { yes: 'מוצג', no: 'רק הכפתור' }],
      },
    },
    heart: {
      name: 'לב מאותיות',
      opts: {
        kind: ['אותיות', { tile: 'על אריחים', bare: 'בלי אריחים' }],
        n: ['כמות', { 5: 'פחות', 7: 'יותר' }],
        txt: ['שם', { no: 'רק הלב', yes: 'מוצג' }],
      },
    },
    block: {
      name: 'בלוק צבע',
      opts: {
        side: ['מיקום הבלוק', { last: 'החצי השני', first: 'החצי הראשון' }],
        r: ['צורת הבלוק', { round: 'מעוגל', square: 'ריבועי', pill: 'גלולה' }],
      },
    },
    word: { name: 'טקסט בלבד' },
    icon: {
      name: 'אייקון + טקסט',
      opts: {
        lay: ['פריסה', { h: 'זה לצד זה', v: 'זה מעל זה' }],
        base: ['סגנון האייקון', { none: 'קו', color: 'קו צבעוני', fill: 'על אריח' }],
      },
    },
    badge: {
      name: 'תג ראשי תיבות',
      opts: {
        shape: ['צורה', { round: 'מעוגל', circle: 'עיגול', square: 'ריבוע', drop: 'טיפה' }],
        n: ['אותיות', { 1: 'אחת', 2: 'שתיים' }],
      },
    },
    accent: {
      name: 'נגיעת צבע',
      opts: {
        kind: [
          'נגיעה',
          { dot: 'נקודה בסוף', under: 'קו תחתון', letter: 'אות אחת צבעונית', top: 'נקודה למעלה' },
        ],
      },
    },
    frame: {
      name: 'במסגרת',
      opts: {
        kind: ['מסגרת', { line: 'בשורה אחת', two: 'בשתי שורות', pill: 'גלולה חצויה' }],
        sw: ['עובי הקו', { thin: 'דק', bold: 'עבה' }],
      },
    },
    code: {
      name: 'סימני קוד',
      opts: {
        // \u200e keeps ~/ from turning into /~ in right-to-left text
        kind: [
          'סימן',
          {
            tag: 'תגית </>',
            bracket: 'סוגריים מרובעים',
            path: 'נתיב \u200e~/\u200e',
            prompt: 'מסוף',
          },
        ],
      },
    },
    swap: {
      name: 'אות שהופכת לצורה',
      opts: {
        kind: [
          'צורה',
          {
            solid: 'עיגול מלא',
            half: 'עיגול בשני צבעים',
            target: 'טבעת ונקודה',
            moon: 'סהר',
          },
        ],
      },
    },
    tiles: {
      name: 'אותיות באריחים',
      opts: {
        shape: ['אריח', { square: 'ריבועי', round: 'מעוגל', circle: 'עגול' }],
        col: ['צבע', { one: 'צבע אחד', alt: 'לסירוגין' }],
      },
    },
    weight: {
      name: 'מודגש וקל',
      opts: { order: ['סדר', { bold: 'קודם מודגש', thin: 'קודם קל' }] },
    },
    split: {
      name: 'אותיות בשני צבעים',
      opts: { dir: ['כיוון', { v: 'שמאל / ימין', h: 'למעלה / למטה', d: 'אלכסון' }] },
    },
    slice: {
      name: 'אותיות חתוכות',
      opts: { kind: ['חיתוך', { shift: 'מוסט', gap: 'רווח דק', diag: 'אלכסוני' }] },
    },
    overlap: {
      name: 'צבעים חופפים',
      opts: { ov: ['חפיפה', { '.13': 'פחות', '.22': 'יותר' }] },
    },
    pixel: {
      name: 'פיקסלים',
      opts: { cur: ['סמן', { none: 'ללא', under: 'קו תחתון', block: 'בלוק' }] },
    },
    stack: {
      name: 'רשת אותיות',
      opts: {
        base: ['בלוק רקע', { none: 'בלי', fill: 'עם' }],
        col: ['צבע', { one: 'צבע אחד', alt: 'שורות לסירוגין' }],
      },
    },
    combo: {
      name: 'תג + שם',
      opts: {
        shape: ['צורת התג', { round: 'מעוגל', circle: 'עיגול', square: 'ריבוע', drop: 'טיפה' }],
        n: ['אותיות בתג', { 1: 'אחת', 2: 'שתיים' }],
      },
    },
    pattern: {
      name: 'דפוס מהשם',
      opts: {
        kind: ['דפוס', { sq: 'ריבועים', dot: 'נקודות', arc: 'רבעי עיגול' }],
        v: ['גרסה', { 1: 'מס׳ 1', 2: 'מס׳ 2', 3: 'מס׳ 3', 4: 'מס׳ 4' }],
        txt: ['שם', { yes: 'מוצג', no: 'רק הדפוס' }],
      },
    },
    stripe: {
      name: 'פסים',
      opts: {
        dir: ['כיוון', { h: 'אופקי', d: 'אלכסוני' }],
        n: ['רוחב הפסים', { 7: 'צר', 5: 'רחב' }],
      },
    },
    hop: {
      name: 'אותיות מקפצות',
      opts: { kind: ['תנועה', { updown: 'למעלה ולמטה', arch: 'קשת', tilt: 'בהטיה' }] },
    },
    shadow: {
      name: 'צל חד',
      opts: { kind: ['צל', { box: 'תיבה', text: 'טקסט', pill: 'גלולה' }] },
    },
    ring: {
      name: 'טקסט במעגל',
      opts: {
        mid: ['מרכז', { icon: 'אייקון', letter: 'אות ראשונה', none: 'ריק' }],
        dot: ['נקודות הפרדה', { yes: 'עם', no: 'בלי' }],
      },
    },
    crop: {
      name: 'קצה חתוך',
      opts: { kind: ['קצה', { bottom: 'למטה', top: 'למעלה', side: 'בצדדים' }] },
    },
    tag: {
      name: 'תווית מעוצבת',
      opts: {
        shape: ['צורה', { bubble: 'בועת דיבור', arrow: 'חץ', ticket: 'כרטיס', flag: 'דגל' }],
      },
    },
    sub: {
      name: 'שם + סלוגן',
      opts: {
        kind: ['פריסה', { below: 'טקסט קטן מתחת', line: 'קו דק ביניהם', side: 'זה לצד זה' }],
      },
    },
    skew: {
      name: 'פס אלכסוני',
      opts: {
        kind: ['סגנון', { band: 'פס אחד', two: 'שני צבעים', line: 'נטוי עם קו תחתון' }],
      },
    },
  },

  // Icon categories
  fields: {
    food: 'אוכל ומשקאות',
    tech: 'טכנולוגיה',
    design: 'עיצוב',
    nature: 'טבע',
    business: 'עסקים',
    education: 'חינוך',
    health: 'בריאות',
    media: 'מדיה',
    travel: 'תיירות',
  },

  // Why a style can’t be used with a name. Shown inside notFit and in the style window, so no capital and no period
  reasons: {
    unusable: 'אין בשם תווים שאפשר להשתמש בהם',
    latinOnly: 'אותיות לטיניות בלבד',
    noLight: 'לתווים מסורתיים ונדירים אין משקל קל',
    noPixel: 'התווים האלה חסרים בגופן הפיקסלים',
    tooShort: 'השם קצר מדי',
    needsOA: 'השם צריך לכלול את האות הלטינית O או A',
    upTo6: 'בשם יכולים להיות עד 6 תווים',
    from4To12: 'בשם צריכים להיות 4 עד 12 תווים, בלי לערבב סוגי כתב',
    atLeast3: 'בשם צריכים להיות לפחות 3 תווים',
    needsTagline: 'הוסיפו סלוגן כדי לראות את הסגנון',
  },
};

export default he;
