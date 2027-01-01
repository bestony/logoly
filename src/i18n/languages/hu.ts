import type { Messages } from '../messages';

/** Magyar */
const hu: Messages = {
  homeTitle: 'Logoly logógenerátor: PornHub-stílus és mások',
  homeDescription:
    'Írj be egy nevet, és kész logókat látsz a PornHub-stílustól a minimalista feliratig. Módosítsd a betűtípust, a színeket és az elrendezést, majd töltsd le SVG, PDF vagy PNG formátumban. Ingyenes és nyílt forráskódú.',

  home: 'Főoldal',
  menu: 'Menü',
  allStyles: 'Minden stílus',
  favorites: 'Mentettek',
  save: 'Mentés',

  pageTitle: 'Írj be egy nevet, és nézd meg a logódat',
  faqTitle: 'Kérdések',
  faq: [
    [
      'Használhatom a logókat kereskedelmi célra?',
      'Igen. A betűtípusok nyílt forráskódúak (OFL, Apache vagy UFL licenc), az ikonok a Lucide gyűjteményéből származnak (ISC licenc), és mindkettő használható kereskedelmi célra. Mielőtt használni kezdesz egy logót, ellenőrizd, hogy a név és a grafika nem ütközik-e más védjegyével.',
    ],
    [
      'Elküldi az oldal a beírt nevet egy szerverre?',
      'Nem. A logók a böngésződben készülnek, a mentettek pedig ezen az eszközön maradnak. A további betűtípusok a Google szervereiről töltődnek le, amikor megnézed őket, a beírt név nélkül. A Google Analytics és a Microsoft Clarity az oldal használatát méri, de semmit sem kap meg abból, amit beírsz.',
    ],
    [
      'Kell betűtípust telepítenem az SVG vagy a PDF használatához?',
      'Nem. A szöveg már görbékké van alakítva, így mindenhol ugyanúgy néz ki.',
    ],
  ],

  name: 'Név',
  namePlaceholder: 'Márka, bolt vagy projekt',
  sub: 'Szlogen, nem kötelező',
  subPlaceholder: 'Például kávé és pékáru',
  field: 'Iparág, nem kötelező, az ikonokhoz',
  anyField: 'Bármelyik',
  again: 'Új logók',
  more: 'Több logó',
  filterLabel: 'Szűrés stílus szerint',
  all: 'Összes',
  moreStyles: 'További stílusok',
  searchStyles: 'Stílus keresése',
  noStyle: 'Nincs ilyen stílus.',
  styleGroups: {
    brand: 'Márkastílusok',
    text: 'Csak szöveg',
    shape: 'Blokkok és keretek',
    mark: 'Ikonok és minták',
    hidden: 'Most nem látható',
  },
  missingNote: 'Kimaradt karakterek, mert nincsenek meg a betűtípusokban: {chars}.',
  noFavorites: 'Még nincs mentett logód. Koppints a szívre annál, amelyik tetszik.',
  noMatch: 'Ez a stílus nem illik a névhez. Próbálj ki egy másikat.',
  noUsableName: 'Ebben a névben nincs használható karakter. Próbáld betűkkel vagy számokkal.',
  loadingFonts: 'Betűtípusok betöltése',
  loadedSize: ', eddig {size} MB',
  fontFailed: 'A betűtípus nem töltődött be. Frissítsd az oldalt, és próbáld újra.',
  openCard: 'Módosítás: {style}',

  editor: 'Logó módosítása',
  previous: 'Előző',
  next: 'Következő',
  undo: 'Visszavon',
  reset: 'Eredeti',
  back: 'Vissza',
  subShort: 'Szlogen',
  font: 'Betűtípus',
  searchFonts: 'Betűtípus keresése',
  fontCategory: 'Betűtípus-kategória',
  allFonts: 'Összes',
  recommendedFonts: 'Ajánlott',
  fontCategories: {
    sans: 'Talpatlan',
    serif: 'Talpas',
    display: 'Díszítő',
    hand: 'Kézírásos',
    mono: 'Fix szélességű',
  },
  fontCount: { one: '{count} betűtípus', other: '{count} betűtípus' },
  noFont:
    'Nincs találat. Keress másik névre. Az is lehet, hogy a betűtípusból hiányzik a neved egyik karaktere.',
  loadingLibrary: 'További betűtípusok betöltése…',
  libraryFailed: 'A további betűtípusok nem töltődtek be.',
  retry: 'Újra',
  italicFonts: 'Dőlt',
  slant: 'Álló vagy dőlt',
  slants: { upright: 'Álló', italic: 'Dőlt' },
  weight: 'Vastagság',
  weights: {
    100: 'Hajszálvékony',
    200: 'Extravékony',
    300: 'Vékony',
    400: 'Normál',
    500: 'Közepes',
    600: 'Félkövér',
    700: 'Kövér',
    800: 'Extrakövér',
    900: 'Fekete',
  },
  palette: 'Színek',
  paletteItem: '{number}. paletta',
  colors: {
    bg: 'Háttér',
    fg: 'Szöveg',
    ac: 'Kiemelés',
    on: 'Szöveg a kiemelésen',
    c1: '1. szín',
    c2: '2. szín',
    c3: '3. szín',
  },
  swapColors: 'Háttér és szöveg színének cseréje',
  colorCode: '{color}, színkód',
  badColor: 'Így írd be a kódot: #FF9900 vagy #F90',
  lines: 'Név tördelése',
  lineCounts: { 1: 'Egy sor', 2: 'Két sor' },
  icon: 'Ikon',
  iconCategory: 'Ikonkategória',
  allIcons: 'Összes ikon',
  splitAt: 'Felosztás e karakter után',
  letterCase: 'Kis- és nagybetűk',
  cases: { as: 'Ahogy beírtad', lower: 'kisbetűs', upper: 'NAGYBETŰS', title: 'Nagy Kezdőbetűs' },
  tracking: 'Betűköz',
  size: 'Betűméret',
  flip: 'Szöveg tükrözése',
  flips: { none: 'Nincs', h: 'Vízszintesen', v: 'Függőlegesen', r: '180°' },
  markLetters: 'Betűk a kis ikonban',
  markCounts: { 1: 'Egy', 2: 'Kettő' },
  mockNav: 'Navigációs sáv',
  mockTab: 'Böngészőlap',
  mockApp: 'Alkalmazásikon',
  mockMono: 'Egyszínű',
  notFit: '„{name}” nem készíthető el „{style}” stílusban: {why}.',
  fontMissing: 'Kimaradt karakterek, mert nincsenek meg a betűtípusokban: {chars}',
  lowContrast: 'Két szín nagyon közel áll egymáshoz, ezért a szöveg nehezen olvasható lehet.',
  fontRetry: 'A betűtípus nem töltődött be.',

  exportSize: 'Méret',
  customSize: 'Egyéni',
  width: 'Szélesség',
  height: 'Magasság',
  sizeRange: 'A szélesség és a magasság {min} és {max} közötti egész szám legyen.',
  withBackground: 'Háttér',
  square: 'Négyzet',
  downloadKit: 'Csomag letöltése',
  singleFile: 'Egyetlen fájl',
  downloadIcons: 'Összes ikon',
  copySvg: 'SVG másolása',
  working: 'Feldolgozás…',
  savedSvg: 'Az SVG letöltve.',
  savedPng: 'A PNG letöltve.',
  savedGif: 'A GIF letöltve.',
  savedPdf: 'A PDF letöltve.',
  savedIco: 'A favicon.ico letöltve.',
  savedIcons: 'A webhelyikonok letöltve. A README.txt leírja, hogyan add hozzá őket.',
  copied: 'Az SVG a vágólapra került. Beillesztheted a Figmába és hasonló eszközökbe.',
  copyFailed: 'A böngésző letiltotta a másolást. Töltsd le inkább a fájlt.',
  saveFailed: 'A mentés nem sikerült. Próbáld újra, vagy használd az „SVG másolása” gombot.',
  packing: 'Csomagolás: {step}/{total}…',
  savedKit: 'A teljes csomag letöltve. A fájlok leírását a README.txt tartalmazza.',
  // README.txt in the full set
  kit: {
    fileName: 'README.txt',
    title: '{name}: logófájlok',
    style: 'Stílus: {style}',
    font: 'Betűtípus: {font} ({license}, kereskedelmi célra is ingyenes)',
    icons: 'Ikonok: Lucide (ISC licenc, kereskedelmi célra is ingyenes)',
    colors: 'Színek',
    logoFolder:
      'logo mappa: az SVG- és PDF-fájlok vektorosak, és bármilyen méretben élesek maradnak, ezért tervezéshez és nyomtatáshoz ezeket használd. A PNG-fájlok hosszabb oldala 2048 képpont.',
    withBackground: 'az eredeti, háttérrel',
    onLight: 'átlátszó, világos háttérre',
    onDark: 'átlátszó, sötét háttérre',
    // added after onLight or onDark
    adjusted: ' (módosított szövegszínnel)',
    oneColor: 'egyszínű, bélyegzőhöz, gravírozáshoz és vízjelhez',
    socialFolder: 'social mappa: profilkép (avatar-800), négyzetes kép és linkelőnézet (1200x630).',
    iconFolder:
      'icon mappa: webhely- és alkalmazásikonok. Az app-icon-1024 sarkai szögletesek, mert az alkalmazásboltok maguk kerekítik le őket.',
    siteRoot: 'Tedd ezeket a fájlokat a webhelyed gyökérkönyvtárába:',
    siteHead: 'Add hozzá ezeket a sorokat a <head> részhez:',
    trademark:
      'Mielőtt használni kezded a logót, ellenőrizd, hogy a név és a grafika nem ütközik-e más védjegyével.',
  },

  toasts: {
    favoriteRemoved: 'Eltávolítva a mentettek közül.',
    favoriteUpdated: 'A mentett logó frissült.',
    changesKept: 'A módosítások a kártyán maradtak. Koppints a szívre a mentésükhöz.',
  },

  notAffiliated:
    'A Logoly nem áll kapcsolatban a következőkkel: Pornhub, YouTube, iQIYI, Youku, Picas.',
  source: 'Forráskód',
  notFoundTitle: 'Az oldal nem található',
  backHome: 'Vissza a főoldalra',
  crashTitle: 'Hiba történt',
  crashText: 'Az oldal frissítése általában segít. Ha a hiba ismétlődik, jelezd nekünk a GitHubon.',

  language: 'Nyelv',
  chooseLanguage: 'Nyelv kiválasztása',
  searchLanguages: 'Nyelv keresése',
  noLanguage: 'Nincs ilyen nyelv.',
  close: 'Bezárás',

  stats: {
    title: 'Látogatási statisztika',
    text: 'Használhatjuk a Google Analyticset és a Microsoft Clarityt, hogy lássuk, hogyan használják a webhelyet? Cookie-kat helyeznek el, és rögzítik a megnyitott oldalakat, a kattintásokat és a görgetést, de a neveidet és a logóidat nem. Ha elutasítod, minden ugyanúgy működik.',
    agree: 'Elfogadom',
    decline: 'Elutasítom',
    choice: 'Cookie-beállítások',
  },

  // The page of each style. {style} is a style name, such as Pixel
  makeTitle: 'Logókészítő: {style}',
  makeDescription:
    'Írj be egy nevet, és máris látod „{style}” változatban. Módosítsd a betűtípust, a színeket és az elrendezést, majd töltsd le SVG, PDF vagy PNG formátumban. Ingyenes, kereskedelmi célra is.',
  pornhubDescription:
    'Tedd a saját szavaidat egy PornHub-stílusú logóba, egymás mellé vagy egymás alá. Módosítsd a színeket és a betűtípust, majd töltsd le PNG, SVG vagy PDF formátumban mémhez, streamhez vagy diához. Ingyenes, és nincs kapcsolatban a Pornhubbal.',
  makeOne: 'Logó készítése',

  // Links in the footer
  pages: {
    about: 'A Logolyról',
    contact: 'Kapcsolat',
    privacy: 'Adatvédelem',
    terms: 'Felhasználási feltételek',
    licenses: 'Betűtípus- és ikonlicencek',
  },
  updated: 'Utolsó frissítés: {date}',
  // Shown on translated pages only. Keep [text]({english})
  translated:
    'Ez egy fordítás. Ha eltér az [angol változattól]({english}), az angol változat az irányadó.',

  // Name of each style, then its options: [option name, { value: name }]
  styles: {
    pornhub: {
      name: 'PornHub-stílus',
      opts: {
        lay: ['Elrendezés', { h: 'Egymás mellett', v: 'Egymás alatt' }],
        side: ['Blokk helye', { last: 'Második fél', first: 'Első fél' }],
      },
    },
    youtube: {
      name: 'YouTube-stílus',
      opts: {
        lay: ['Elrendezés', { h: 'Egymás mellett', v: 'Egymás alatt' }],
        side: ['Blokk helye', { last: 'Második fél', first: 'Első fél' }],
      },
    },
    iqiyi: {
      name: 'iQIYI-stílus',
      opts: {
        gap: [
          'Keret nyílása',
          { side: 'Bal és jobb oldalt', corner: 'Két sarokban', none: 'Zárt' },
        ],
      },
    },
    youku: {
      name: 'Youku-stílus',
      opts: {
        lay: ['Elrendezés', { h: 'Egymás mellett', v: 'Egymás alatt' }],
      },
    },
    picas: {
      name: 'Picas-stílus',
      opts: {
        slant: ['Álló vagy dőlt', { it: 'Dőlt', up: 'Álló' }],
      },
    },
    play: {
      name: 'Háromszínű lejátszás gomb',
      opts: {
        cut: ['Forma', { v: 'Függőleges vágás', h: 'Vízszintes vágás', step: 'Három nyíl' }],
        lay: ['Elrendezés', { h: 'Egymás mellett', v: 'Egymás alatt' }],
        txt: ['Név', { yes: 'Látható', no: 'Csak a gomb' }],
      },
    },
    heart: {
      name: 'Betűkből álló szív',
      opts: {
        kind: ['Betűk', { tile: 'Csempéken', bare: 'Csempe nélkül' }],
        n: ['Betűk száma', { 5: 'Kevesebb', 7: 'Több' }],
        txt: ['Név', { no: 'Csak a szív', yes: 'Látható' }],
      },
    },
    block: {
      name: 'Színes blokk',
      opts: {
        side: ['Blokk helye', { last: 'Második fél', first: 'Első fél' }],
        r: ['Blokk alakja', { round: 'Lekerekített', square: 'Szögletes', pill: 'Kapszula' }],
      },
    },
    word: { name: 'Csak szöveg' },
    icon: {
      name: 'Ikon + szöveg',
      opts: {
        lay: ['Elrendezés', { h: 'Egymás mellett', v: 'Egymás alatt' }],
        base: ['Ikon stílusa', { none: 'Vonalas', color: 'Színes vonalas', fill: 'Csempén' }],
      },
    },
    badge: {
      name: 'Kezdőbetűs embléma',
      opts: {
        shape: [
          'Alakzat',
          { round: 'Lekerekített', circle: 'Kör', square: 'Négyzet', drop: 'Csepp' },
        ],
        n: ['Betűk', { 1: 'Egy', 2: 'Kettő' }],
      },
    },
    accent: {
      name: 'Színes kiemelés',
      opts: {
        kind: [
          'Kiemelés',
          { dot: 'Pont a végén', under: 'Aláhúzás', letter: 'Egy színes betű', top: 'Pont felül' },
        ],
      },
    },
    frame: {
      name: 'Keretes',
      opts: {
        kind: ['Keret', { line: 'Egy sor', two: 'Két sor', pill: 'Osztott kapszula' }],
        sw: ['Vonal', { thin: 'Vékony', bold: 'Vastag' }],
      },
    },
    code: {
      name: 'Kódjelek',
      opts: {
        kind: [
          'Jel',
          { tag: 'Címke </>', bracket: 'Zárójelek', path: 'Útvonal ~/', prompt: 'Terminál' },
        ],
      },
    },
    swap: {
      name: 'Forma betű helyett',
      opts: {
        kind: [
          'Forma',
          {
            solid: 'Teli kör',
            half: 'Kétszínű kör',
            target: 'Gyűrű ponttal',
            moon: 'Félhold',
          },
        ],
      },
    },
    tiles: {
      name: 'Betűcsempék',
      opts: {
        shape: ['Csempe', { square: 'Négyzet', round: 'Lekerekített', circle: 'Kör' }],
        col: ['Szín', { one: 'Egyszínű', alt: 'Váltakozó' }],
      },
    },
    weight: {
      name: 'Vastag és vékony',
      opts: { order: ['Sorrend', { bold: 'Elöl a vastag', thin: 'Elöl a vékony' }] },
    },
    split: {
      name: 'Kétszínű osztás',
      opts: { dir: ['Irány', { v: 'Bal / jobb', h: 'Fent / lent', d: 'Átlós' }] },
    },
    slice: {
      name: 'Szeletelt betűk',
      opts: { kind: ['Vágás', { shift: 'Eltolt', gap: 'Vékony rés', diag: 'Átlós' }] },
    },
    overlap: {
      name: 'Átfedő színek',
      opts: { ov: ['Átfedés', { '.13': 'Kisebb', '.22': 'Nagyobb' }] },
    },
    pixel: {
      name: 'Pixeles',
      opts: { cur: ['Kurzor', { none: 'Nincs', under: 'Alulvonás', block: 'Blokk' }] },
    },
    stack: {
      name: 'Betűrács',
      opts: {
        base: ['Háttérblokk', { none: 'Nincs', fill: 'Van' }],
        col: ['Szín', { one: 'Egyszínű', alt: 'Soronként váltakozó' }],
      },
    },
    combo: {
      name: 'Embléma + név',
      opts: {
        shape: [
          'Embléma alakja',
          { round: 'Lekerekített', circle: 'Kör', square: 'Négyzet', drop: 'Csepp' },
        ],
        n: ['Betűk az emblémában', { 1: 'Egy', 2: 'Kettő' }],
      },
    },
    pattern: {
      name: 'Minta a névből',
      opts: {
        kind: ['Minta', { sq: 'Négyzetek', dot: 'Pontok', arc: 'Negyedkörök' }],
        v: ['Változat', { 1: '1.', 2: '2.', 3: '3.', 4: '4.' }],
        txt: ['Név', { yes: 'Látható', no: 'Csak a minta' }],
      },
    },
    stripe: {
      name: 'Csíkos betűk',
      opts: {
        dir: ['Irány', { h: 'Vízszintes', d: 'Átlós' }],
        n: ['Sűrűség', { 7: 'Sűrű', 5: 'Ritka' }],
      },
    },
    hop: {
      name: 'Ugráló betűk',
      opts: { kind: ['Mozgás', { updown: 'Fel és le', arch: 'Ívben', tilt: 'Megdöntve' }] },
    },
    shadow: {
      name: 'Kemény árnyék',
      opts: { kind: ['Árnyék', { box: 'Téglalap', text: 'Szöveg', pill: 'Kapszula' }] },
    },
    ring: {
      name: 'Körbe írt szöveg',
      opts: {
        mid: ['Közép', { icon: 'Ikon', letter: 'Kezdőbetű', none: 'Üres' }],
        dot: ['Elválasztó pontok', { yes: 'Van', no: 'Nincs' }],
      },
    },
    crop: {
      name: 'Levágott szél',
      opts: { kind: ['Szél', { bottom: 'Alsó', top: 'Felső', side: 'Oldalsó' }] },
    },
    tag: {
      name: 'Formázott címke',
      opts: {
        shape: [
          'Forma',
          { bubble: 'Szövegbuborék', arrow: 'Nyíl', ticket: 'Jegy', flag: 'Zászló' },
        ],
      },
    },
    sub: {
      name: 'Név + szlogen',
      opts: {
        kind: [
          'Elrendezés',
          { below: 'Kis szöveg alul', line: 'Vékony vonal közte', side: 'Egymás mellett' },
        ],
      },
    },
    skew: {
      name: 'Ferde sáv',
      opts: {
        kind: ['Stílus', { band: 'Egy sáv', two: 'Kétszínű', line: 'Dőlt, aláhúzva' }],
      },
    },
  },

  // Icon categories
  fields: {
    food: 'Étel és ital',
    tech: 'Technológia',
    design: 'Design',
    nature: 'Természet',
    business: 'Üzlet',
    education: 'Oktatás',
    health: 'Egészség',
    media: 'Média',
    travel: 'Utazás',
  },

  // Why a style can’t be used with a name. Shown inside notFit and in the style window, so no capital and no period
  reasons: {
    unusable: 'a névben nincs használható karakter',
    latinOnly: 'csak latin betűkkel működik',
    noLight: 'a hagyományos és ritka kínai írásjegyeknek nincs vékony változatuk',
    noPixel: 'a pixeles betűtípusban nincsenek meg ezek a karakterek',
    tooShort: 'a név túl rövid',
    needsOA: 'a névben kell lennie ékezet nélküli O vagy A betűnek',
    upTo6: 'a név legfeljebb 6 karakter lehet',
    from4To12: 'a névnek 4–12 karakterből kell állnia, írásrendszerek keverése nélkül',
    atLeast3: 'a névnek legalább 3 karakterből kell állnia',
    needsTagline: 'adj meg egy szlogent, hogy láthasd',
  },
};

export default hu;
