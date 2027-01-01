import type { Messages } from '../messages';

/** Slovenčina */
const sk: Messages = {
  homeTitle: 'Logoly, generátor log: štýl PornHub a ďalšie',
  homeDescription:
    'Zadajte názov a uvidíte hotové logá, od štýlu PornHub po minimalistický nápis. Zmeňte písmo, farby a rozloženie a stiahnite si SVG, PDF alebo PNG. Zadarmo a s otvoreným zdrojovým kódom.',

  home: 'Domov',
  menu: 'Menu',
  allStyles: 'Všetky štýly',
  favorites: 'Uložené',
  save: 'Uložiť',

  pageTitle: 'Zadajte názov a uvidíte svoje logo',
  faqTitle: 'Časté otázky',
  faq: [
    [
      'Môžem logá používať komerčne?',
      'Áno. Písma majú otvorenú licenciu (OFL, Apache alebo UFL) a ikony pochádzajú z projektu Lucide (licencia ISC). Oboje komerčné použitie povoľuje. Skôr než logo použijete, overte si, že názov ani návrh nie sú v rozpore s cudzou ochrannou známkou.',
    ],
    [
      'Odosiela sa môj názov na server?',
      'Nie. Logá sa kreslia vo vašom prehliadači a uložené logá zostávajú v tomto zariadení. Ďalšie písma sa sťahujú od Googlu, až keď si ich zobrazíte, a váš názov sa pritom neodosiela. Google Analytics a Microsoft Clarity merajú, ako sa web používa, ale nezaznamenávajú nič z toho, čo napíšete.',
    ],
    [
      'Musím si kvôli SVG alebo PDF inštalovať písma?',
      'Nie. Text je už prevedený na krivky, takže všade vyzerá rovnako.',
    ],
  ],

  name: 'Názov',
  namePlaceholder: 'Značka, obchod alebo projekt',
  sub: 'Slogan, nepovinný',
  subPlaceholder: 'Napríklad káva a pečivo',
  field: 'Odvetvie na výber ikony, nepovinné',
  anyField: 'Ľubovoľné',
  again: 'Iné návrhy',
  more: 'Zobraziť ďalšie',
  filterLabel: 'Filtrovať podľa štýlu',
  all: 'Všetko',
  hiddenNote: {
    one: '{count} štýl je teraz skrytý: {list}.',
    few: '{count} štýly sú teraz skryté: {list}.',
    many: '{count} štýlu je teraz skrytého: {list}.',
    other: '{count} štýlov je teraz skrytých: {list}.',
  },
  hiddenItem: '{name} ({why})',
  separator: ', ',
  missingNote: 'Vynechané znaky, ktoré v písmach chýbajú: {chars}.',
  noFavorites: 'Zatiaľ nemáte nič uložené. Pri logu, ktoré sa vám páči, kliknite na srdiečko.',
  noMatch: 'Tento štýl sa k názvu nehodí. Skúste iný.',
  noUsableName: 'V názve nie sú žiadne použiteľné znaky. Skúste písmená alebo číslice.',
  loadingFonts: 'Načítavajú sa písma',
  loadedSize: ', zatiaľ {size} MB',
  fontFailed: 'Písmo sa nenačítalo. Obnovte stránku a skúste to znova.',
  openCard: 'Upraviť: {style}',

  editor: 'Úprava loga',
  previous: 'Predchádzajúce',
  next: 'Ďalšie',
  undo: 'Späť',
  reset: 'Obnoviť',
  back: 'Späť',
  subShort: 'Slogan',
  font: 'Písmo',
  searchFonts: 'Hľadať písmo',
  fontCategory: 'Kategória písma',
  allFonts: 'Všetko',
  recommendedFonts: 'Odporúčané',
  fontCategories: {
    sans: 'Bezpätkové',
    serif: 'Pätkové',
    display: 'Ozdobné',
    hand: 'Rukopisné',
    mono: 'Neproporcionálne',
  },
  fontCount: {
    one: '{count} písmo',
    few: '{count} písma',
    many: '{count} písma',
    other: '{count} písem',
  },
  noFont:
    'Nenašlo sa žiadne písmo. Skúste hľadať inak. Písmu môže chýbať aj niektorý znak vášho názvu.',
  loadingLibrary: 'Načítavajú sa ďalšie písma…',
  libraryFailed: 'Ďalšie písma sa nenačítali.',
  retry: 'Skúsiť znova',
  italicFonts: 'Kurzíva',
  slant: 'Stojaté písmo alebo kurzíva',
  slants: { upright: 'Stojaté', italic: 'Kurzíva' },
  weight: 'Hrúbka',
  weights: {
    100: 'Vlasové',
    200: 'Veľmi tenké',
    300: 'Tenké',
    400: 'Základné',
    500: 'Stredné',
    600: 'Polotučné',
    700: 'Tučné',
    800: 'Veľmi tučné',
    900: 'Čierne',
  },
  palette: 'Farby',
  paletteItem: 'Paleta {number}',
  colors: {
    bg: 'Pozadie',
    fg: 'Text',
    ac: 'Akcent',
    on: 'Text na akcente',
    c1: 'Farba 1',
    c2: 'Farba 2',
    c3: 'Farba 3',
  },
  swapColors: 'Vymeniť pozadie a text',
  colorCode: '{color}, kód farby',
  badColor: 'Zapíšte kód takto: #FF9900 alebo #F90',
  lines: 'Rozdelenie názvu',
  lineCounts: { 1: 'Jeden riadok', 2: 'Dva riadky' },
  icon: 'Ikona',
  iconCategory: 'Kategória ikon',
  allIcons: 'Všetky ikony',
  splitAt: 'Rozdeliť za znakom',
  letterCase: 'Veľkosť písmen',
  cases: {
    as: 'Ako je zadané',
    lower: 'malé písmená',
    upper: 'VEĽKÉ PÍSMENÁ',
    title: 'Prvé Písmená Veľké',
  },
  tracking: 'Rozostup písmen',
  size: 'Veľkosť písma',
  flip: 'Prevrátiť text',
  flips: { none: 'Nie', h: 'Vodorovne', v: 'Zvislo', r: '180°' },
  markLetters: 'Písmená v malej ikone',
  markCounts: { 1: 'Jedno', 2: 'Dve' },
  mockNav: 'Navigačná lišta',
  mockTab: 'Karta prehliadača',
  mockApp: 'Ikona aplikácie',
  mockMono: 'Jednofarebne',
  notFit: 'Názov „{name}“ sa nehodí k štýlu „{style}“: {why}.',
  fontMissing: 'Vynechané znaky, ktoré v písmach chýbajú: {chars}',
  lowContrast: 'Dve farby sú si veľmi podobné, text sa môže zle čítať.',
  fontRetry: 'Písmo sa nenačítalo.',

  exportSize: 'Veľkosť',
  customSize: 'Vlastná',
  width: 'Šírka',
  height: 'Výška',
  sizeRange: 'Šírka a výška musia byť celé čísla od {min} do {max}.',
  withBackground: 'S pozadím',
  square: 'Štvorec',
  downloadKit: 'Stiahnuť celú sadu',
  singleFile: 'Jeden súbor',
  downloadIcons: 'Všetky ikony',
  copySvg: 'Kopírovať SVG',
  working: 'Spracúva sa…',
  savedSvg: 'SVG je stiahnuté.',
  savedPng: 'PNG je stiahnuté.',
  savedGif: 'GIF je stiahnuté.',
  savedPdf: 'PDF je stiahnuté.',
  savedIco: 'Súbor favicon.ico je stiahnutý.',
  savedIcons: 'Ikony webu sú stiahnuté. Postup nájdete v README.txt.',
  copied: 'SVG je skopírované. Môžete ho vložiť do Figmy a podobných nástrojov.',
  copyFailed: 'Prehliadač zablokoval kopírovanie. Stiahnite si namiesto toho súbor.',
  saveFailed: 'Uloženie sa nepodarilo. Skúste to znova alebo použite „Kopírovať SVG“.',
  packing: 'Balenie {step}/{total}…',
  savedKit: 'Celá sada je stiahnutá. Jednotlivé súbory opisuje README.txt.',
  // README.txt in the full set
  kit: {
    fileName: 'README.txt',
    title: '{name}: súbory loga',
    style: 'Štýl: {style}',
    font: 'Písmo: {font} ({license}, zadarmo aj na komerčné použitie)',
    icons: 'Ikony: Lucide (licencia ISC, zadarmo aj na komerčné použitie)',
    colors: 'Farby',
    logoFolder:
      'Priečinok logo: súbory SVG a PDF sú vektorové a zostanú ostré v akejkoľvek veľkosti, preto ich používajte na grafiku a tlač. Súbory PNG majú dlhšiu stranu 2048 pixelov.',
    withBackground: 'originál s pozadím',
    onLight: 'priehľadné, na svetlé pozadie',
    onDark: 'priehľadné, na tmavé pozadie',
    adjusted: ' (s upravenou farbou textu)',
    oneColor: 'jednofarebné, na pečiatky, gravírovanie a vodoznaky',
    socialFolder:
      'Priečinok social: profilový obrázok (avatar-800), štvorcový obrázok a náhľad odkazu (1200x630).',
    iconFolder:
      'Priečinok icon: ikony pre web a aplikácie. app-icon-1024 má ostré rohy, pretože obchody s aplikáciami ich zaobľujú samy.',
    siteRoot: 'Tieto súbory nahrajte do koreňového priečinka webu:',
    siteHead: 'Do <head> pridajte tieto riadky:',
    trademark:
      'Skôr než logo použijete, overte si, že názov ani návrh nie sú v rozpore s cudzou ochrannou známkou.',
  },

  toasts: {
    favoriteRemoved: 'Odstránené z uložených.',
    favoriteUpdated: 'Uložené logo je aktualizované.',
    changesKept: 'Úpravy zostávajú v prehľade. Natrvalo ich uložíte srdiečkom.',
  },

  notAffiliated: 'Logoly nie je nijako spojené so značkami Pornhub, YouTube, iQIYI, Youku a Picas.',
  source: 'Zdrojový kód',
  notFoundTitle: 'Stránka sa nenašla',
  backHome: 'Prejsť na úvodnú stránku',
  crashTitle: 'Niečo sa pokazilo',
  crashText:
    'Zvyčajne pomôže obnoviť stránku. Ak sa to opakuje, dajte nám, prosím, vedieť na GitHube.',

  language: 'Jazyk',
  chooseLanguage: 'Vyberte jazyk',
  searchLanguages: 'Hľadať jazyk',
  noLanguage: 'Jazyk sa nenašiel.',
  close: 'Zavrieť',

  stats: {
    title: 'Štatistika návštev',
    text: 'Môžeme pomocou Google Analytics a Microsoft Clarity zisťovať, ako sa web používa? Ukladajú súbory cookie a zaznamenávajú otvorené stránky, kliknutia a posúvanie, ale nie vaše názvy ani logá. Ak odmietnete, všetko bude fungovať ďalej.',
    agree: 'Súhlasím',
    decline: 'Odmietnuť',
    choice: 'Voľba cookies',
  },

  makeTitle: 'Tvorba loga: {style}',
  makeDescription:
    'Zadajte názov a hneď ho uvidíte vo vyhotovení „{style}“. Zmeňte písmo, farby a rozloženie a stiahnite si SVG, PDF alebo PNG. Zadarmo, aj na komerčné použitie.',
  pornhubDescription:
    'Vložte vlastné slová do loga v štýle PornHub, vedľa seba alebo pod sebou. Zmeňte farby a písmo a stiahnite si PNG, SVG alebo PDF do mému, streamu či prezentácie. Zadarmo a bez spojenia s Pornhubom.',
  makeOne: 'Vytvoriť logo',

  pages: {
    about: 'O projekte',
    contact: 'Kontakt',
    privacy: 'Ochrana osobných údajov',
    terms: 'Podmienky používania',
    licenses: 'Licencie písem a ikon',
  },
  updated: 'Posledná aktualizácia: {date}',
  translated:
    'Toto je preklad. Ak sa líši od [anglickej verzie]({english}), platí anglická verzia.',

  styles: {
    pornhub: {
      name: 'Štýl PornHub',
      opts: {
        lay: ['Rozloženie', { h: 'Vedľa seba', v: 'Pod sebou' }],
        side: ['Poloha bloku', { last: 'Druhá polovica', first: 'Prvá polovica' }],
      },
    },
    youtube: {
      name: 'Štýl YouTube',
      opts: {
        lay: ['Rozloženie', { h: 'Vedľa seba', v: 'Pod sebou' }],
        side: ['Poloha bloku', { last: 'Druhá polovica', first: 'Prvá polovica' }],
      },
    },
    iqiyi: {
      name: 'Štýl iQIYI',
      opts: {
        gap: ['Otvorenie rámika', { side: 'Vľavo a vpravo', corner: 'Dva rohy', none: 'Uzavretý' }],
      },
    },
    youku: {
      name: 'Štýl Youku',
      opts: {
        lay: ['Rozloženie', { h: 'Vedľa seba', v: 'Pod sebou' }],
      },
    },
    picas: {
      name: 'Štýl Picas',
      opts: {
        slant: ['Stojaté písmo alebo kurzíva', { it: 'Kurzíva', up: 'Stojaté' }],
      },
    },
    play: {
      name: 'Trojfarebné tlačidlo prehrávania',
      opts: {
        cut: ['Tvar', { v: 'Zvislé rezy', h: 'Vodorovné rezy', step: 'Tri šípky' }],
        lay: ['Rozloženie', { h: 'Vedľa seba', v: 'Pod sebou' }],
        txt: ['Názov', { yes: 'Zobraziť', no: 'Len tlačidlo' }],
      },
    },
    heart: {
      name: 'Srdce z písmen',
      opts: {
        kind: ['Písmená', { tile: 'Na dlaždiciach', bare: 'Bez dlaždíc' }],
        n: ['Počet písmen', { 5: 'Menej', 7: 'Viac' }],
        txt: ['Názov', { no: 'Len srdce', yes: 'Zobraziť' }],
      },
    },
    block: {
      name: 'Farebný blok',
      opts: {
        side: ['Poloha bloku', { last: 'Druhá polovica', first: 'Prvá polovica' }],
        r: ['Tvar bloku', { round: 'Zaoblený', square: 'Hranatý', pill: 'Pilulka' }],
      },
    },
    word: { name: 'Textové logo' },
    icon: {
      name: 'Ikona + text',
      opts: {
        lay: ['Rozloženie', { h: 'Vedľa seba', v: 'Pod sebou' }],
        base: ['Štýl ikony', { none: 'Obrys', color: 'Farebný obrys', fill: 'Na dlaždici' }],
      },
    },
    badge: {
      name: 'Iniciála v odznaku',
      opts: {
        shape: ['Tvar', { round: 'Zaoblený', circle: 'Kruh', square: 'Štvorec', drop: 'Kvapka' }],
        n: ['Písmená', { 1: 'Jedno', 2: 'Dve' }],
      },
    },
    accent: {
      name: 'Farebný akcent',
      opts: {
        kind: [
          'Akcent',
          {
            dot: 'Bodka na konci',
            under: 'Podčiarknutie',
            letter: 'Jedno farebné písmeno',
            top: 'Bodka hore',
          },
        ],
      },
    },
    frame: {
      name: 'V rámčeku',
      opts: {
        kind: ['Rámček', { line: 'Jeden riadok', two: 'Dva riadky', pill: 'Rozdelená pilulka' }],
        sw: ['Linka', { thin: 'Tenká', bold: 'Hrubá' }],
      },
    },
    code: {
      name: 'Znaky kódu',
      opts: {
        kind: [
          'Znak',
          { tag: 'Značka </>', bracket: 'Zátvorky', path: 'Cesta ~/', prompt: 'Terminál' },
        ],
      },
    },
    swap: {
      name: 'Tvar namiesto písmena',
      opts: {
        kind: [
          'Tvar',
          {
            solid: 'Plný kruh',
            half: 'Dvojfarebný kruh',
            target: 'Krúžok s bodkou',
            moon: 'Polmesiac',
          },
        ],
      },
    },
    tiles: {
      name: 'Dlaždice s písmenami',
      opts: {
        shape: ['Dlaždica', { square: 'Hranatá', round: 'Zaoblená', circle: 'Okrúhla' }],
        col: ['Farba', { one: 'Jedna farba', alt: 'Striedavé farby' }],
      },
    },
    weight: {
      name: 'Tučné a tenké',
      opts: { order: ['Poradie', { bold: 'Najprv tučné', thin: 'Najprv tenké' }] },
    },
    split: {
      name: 'Dvojfarebné',
      opts: { dir: ['Smer', { v: 'Vľavo / vpravo', h: 'Hore / dole', d: 'Šikmo' }] },
    },
    slice: {
      name: 'Rozrezané',
      opts: { kind: ['Rez', { shift: 'Posunutý', gap: 'Tenká medzera', diag: 'Šikmý' }] },
    },
    overlap: {
      name: 'Prelínanie farieb',
      opts: { ov: ['Prekrytie', { '.13': 'Menšie', '.22': 'Väčšie' }] },
    },
    pixel: {
      name: 'Pixelové',
      opts: { cur: ['Kurzor', { none: 'Žiadny', under: 'Podčiarkovník', block: 'Blok' }] },
    },
    stack: {
      name: 'Mriežka písmen',
      opts: {
        base: ['Blok na pozadí', { none: 'Vypnuté', fill: 'Zapnuté' }],
        col: ['Farba', { one: 'Jedna farba', alt: 'Striedavé riadky' }],
      },
    },
    combo: {
      name: 'Odznak + názov',
      opts: {
        shape: [
          'Tvar odznaku',
          { round: 'Zaoblený', circle: 'Kruh', square: 'Štvorec', drop: 'Kvapka' },
        ],
        n: ['Písmená v odznaku', { 1: 'Jedno', 2: 'Dve' }],
      },
    },
    pattern: {
      name: 'Vzor z názvu',
      opts: {
        kind: ['Vzor', { sq: 'Štvorce', dot: 'Bodky', arc: 'Štvrťkruhy' }],
        v: ['Variant', { 1: 'Č. 1', 2: 'Č. 2', 3: 'Č. 3', 4: 'Č. 4' }],
        txt: ['Názov', { yes: 'Zobraziť', no: 'Len vzor' }],
      },
    },
    stripe: {
      name: 'Pásikavé',
      opts: {
        dir: ['Smer', { h: 'Vodorovne', d: 'Šikmo' }],
        n: ['Hustota', { 7: 'Jemné pásiky', 5: 'Hrubé pásiky' }],
      },
    },
    hop: {
      name: 'Skákajúce písmená',
      opts: { kind: ['Pohyb', { updown: 'Hore a dole', arch: 'Oblúk', tilt: 'Naklonenie' }] },
    },
    shadow: {
      name: 'Tvrdý tieň',
      opts: { kind: ['Tieň', { box: 'Rámček', text: 'Text', pill: 'Pilulka' }] },
    },
    ring: {
      name: 'Text v kruhu',
      opts: {
        mid: ['Stred', { icon: 'Ikona', letter: 'Iniciála', none: 'Prázdny' }],
        dot: ['Oddeľovacie bodky', { yes: 'Zapnuté', no: 'Vypnuté' }],
      },
    },
    crop: {
      name: 'Orezaný okraj',
      opts: { kind: ['Okraj', { bottom: 'Dole', top: 'Hore', side: 'Po stranách' }] },
    },
    tag: {
      name: 'Tvarovaný štítok',
      opts: {
        shape: ['Tvar', { bubble: 'Bublina', arrow: 'Šípka', ticket: 'Vstupenka', flag: 'Vlajka' }],
      },
    },
    sub: {
      name: 'Názov + slogan',
      opts: {
        kind: [
          'Rozloženie',
          { below: 'Malý text dole', line: 'Oddelené linkou', side: 'Vedľa seba' },
        ],
      },
    },
    skew: {
      name: 'Šikmý pás',
      opts: {
        kind: ['Štýl', { band: 'Jeden pás', two: 'Dvojfarebný', line: 'Kurzíva s podčiarknutím' }],
      },
    },
  },

  fields: {
    food: 'Jedlo a nápoje',
    tech: 'Technológie',
    design: 'Dizajn',
    nature: 'Príroda',
    business: 'Biznis',
    education: 'Vzdelávanie',
    health: 'Zdravie',
    media: 'Médiá',
    travel: 'Cestovanie',
  },

  reasons: {
    unusable: 'v názve nie sú žiadne použiteľné znaky',
    latinOnly: 'len pre latinku',
    noLight: 'tradičné a zriedkavé čínske znaky nemajú tenký rez',
    noPixel: 'v pixelovom písme tieto znaky chýbajú',
    tooShort: 'názov je príliš krátky',
    needsOA: 'v názve musí byť písmeno O alebo A',
    upTo6: 'názov môže mať najviac 6 znakov',
    from4To12: 'názov musí mať 4 až 12 znakov a nesmie miešať rôzne abecedy',
    atLeast3: 'názov musí mať aspoň 3 znaky',
    needsTagline: 'zobrazí sa, keď doplníte slogan',
  },
};

export default sk;
