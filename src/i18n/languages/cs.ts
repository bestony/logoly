import type { Messages } from '../messages';

/** Čeština */
const cs: Messages = {
  homeTitle: 'Logoly, generátor log: styl PornHub a další',
  homeDescription:
    'Zadejte název a uvidíte hotová loga, od stylu PornHub po minimalistický nápis. Změňte písmo, barvy a rozvržení a stáhněte si SVG, PDF nebo PNG. Zdarma a s otevřeným zdrojovým kódem.',

  home: 'Domů',
  menu: 'Menu',
  allStyles: 'Všechny styly',
  favorites: 'Uložené',
  save: 'Uložit',

  pageTitle: 'Zadejte název a uvidíte své logo',
  faqTitle: 'Časté dotazy',
  faq: [
    [
      'Můžu loga používat komerčně?',
      'Ano. Písma mají otevřenou licenci (OFL, Apache nebo UFL) a ikony pocházejí z projektu Lucide (licence ISC). Obojí komerční použití dovoluje. Než logo použijete, ověřte si, že název ani návrh nekolidují s cizí ochrannou známkou.',
    ],
    [
      'Odesílá se můj název na server?',
      'Ne. Loga se kreslí ve vašem prohlížeči a uložená loga zůstávají v tomto zařízení. Další písma se stahují od Googlu, až když si je zobrazíte, a váš název se přitom neodesílá. Google Analytics a Microsoft Clarity měří, jak se web používá, ale nezaznamenávají nic z toho, co napíšete.',
    ],
    [
      'Musím si kvůli SVG nebo PDF instalovat písma?',
      'Ne. Text je už převedený na křivky, takže vypadá všude stejně.',
    ],
  ],

  name: 'Název',
  namePlaceholder: 'Značka, obchod nebo projekt',
  sub: 'Slogan, nepovinný',
  subPlaceholder: 'Například káva a pečivo',
  field: 'Obor pro výběr ikony, nepovinný',
  anyField: 'Libovolný',
  again: 'Jiné návrhy',
  more: 'Zobrazit další',
  filterLabel: 'Filtrovat podle stylu',
  all: 'Vše',
  hiddenNote: {
    one: '{count} styl je teď skrytý: {list}.',
    few: '{count} styly jsou teď skryté: {list}.',
    many: '{count} stylu je teď skryto: {list}.',
    other: '{count} stylů je teď skrytých: {list}.',
  },
  hiddenItem: '{name} ({why})',
  separator: ', ',
  missingNote: 'Vynechané znaky, které v písmech chybí: {chars}.',
  noFavorites: 'Zatím nemáte nic uloženého. U loga, které se vám líbí, klikněte na srdíčko.',
  noMatch: 'Tento styl se k názvu nehodí. Zkuste jiný.',
  noUsableName: 'V názvu nejsou žádné použitelné znaky. Zkuste písmena nebo číslice.',
  loadingFonts: 'Načítání písem',
  loadedSize: ', zatím {size} MB',
  fontFailed: 'Písmo se nenačetlo. Obnovte stránku a zkuste to znovu.',
  openCard: 'Upravit: {style}',

  editor: 'Úprava loga',
  previous: 'Předchozí',
  next: 'Další',
  undo: 'Zpět',
  reset: 'Obnovit',
  back: 'Zpět',
  subShort: 'Slogan',
  font: 'Písmo',
  searchFonts: 'Hledat písmo',
  fontCategory: 'Kategorie písma',
  allFonts: 'Vše',
  recommendedFonts: 'Doporučené',
  fontCategories: {
    sans: 'Bezpatkové',
    serif: 'Patkové',
    display: 'Ozdobné',
    hand: 'Rukopisné',
    mono: 'Neproporcionální',
  },
  fontCount: {
    one: '{count} písmo',
    few: '{count} písma',
    many: '{count} písma',
    other: '{count} písem',
  },
  noFont:
    'Nenašlo se žádné písmo. Zkuste hledat jinak. Písmu také může chybět některý znak vašeho názvu.',
  loadingLibrary: 'Načítání dalších písem…',
  libraryFailed: 'Další písma se nenačetla.',
  retry: 'Zkusit znovu',
  italicFonts: 'Kurzíva',
  slant: 'Stojaté písmo nebo kurzíva',
  slants: { upright: 'Stojaté', italic: 'Kurzíva' },
  weight: 'Tloušťka',
  weights: {
    100: 'Vlasové',
    200: 'Velmi tenké',
    300: 'Tenké',
    400: 'Základní',
    500: 'Střední',
    600: 'Polotučné',
    700: 'Tučné',
    800: 'Velmi tučné',
    900: 'Černé',
  },
  palette: 'Barvy',
  paletteItem: 'Paleta {number}',
  colors: {
    bg: 'Pozadí',
    fg: 'Text',
    ac: 'Akcent',
    on: 'Text na akcentu',
    c1: 'Barva 1',
    c2: 'Barva 2',
    c3: 'Barva 3',
  },
  swapColors: 'Prohodit pozadí a text',
  colorCode: '{color}, kód barvy',
  badColor: 'Zapište kód takto: #FF9900 nebo #F90',
  lines: 'Rozložení názvu',
  lineCounts: { 1: 'Jeden řádek', 2: 'Dva řádky' },
  icon: 'Ikona',
  iconCategory: 'Kategorie ikon',
  allIcons: 'Všechny ikony',
  splitAt: 'Rozdělit za znakem',
  letterCase: 'Velikost písmen',
  cases: {
    as: 'Jak je zadáno',
    lower: 'malá písmena',
    upper: 'VELKÁ PÍSMENA',
    title: 'První Písmena Velká',
  },
  tracking: 'Rozestup písmen',
  size: 'Velikost písma',
  flip: 'Převrátit text',
  flips: { none: 'Ne', h: 'Vodorovně', v: 'Svisle', r: '180°' },
  markLetters: 'Písmena v malé ikoně',
  markCounts: { 1: 'Jedno', 2: 'Dvě' },
  mockNav: 'Navigační lišta',
  mockTab: 'Karta prohlížeče',
  mockApp: 'Ikona aplikace',
  mockMono: 'Jednobarevně',
  notFit: 'Název „{name}“ se nehodí ke stylu „{style}“: {why}.',
  fontMissing: 'Vynechané znaky, které v písmech chybí: {chars}',
  lowContrast: 'Dvě barvy jsou si velmi blízké, text se může špatně číst.',
  fontRetry: 'Písmo se nenačetlo.',

  exportSize: 'Velikost',
  customSize: 'Vlastní',
  width: 'Šířka',
  height: 'Výška',
  sizeRange: 'Šířka a výška musí být celá čísla od {min} do {max}.',
  withBackground: 'S pozadím',
  square: 'Čtverec',
  downloadKit: 'Stáhnout celou sadu',
  singleFile: 'Jeden soubor',
  downloadIcons: 'Všechny ikony',
  copySvg: 'Kopírovat SVG',
  working: 'Zpracování…',
  savedSvg: 'SVG je stažené.',
  savedPng: 'PNG je stažené.',
  savedGif: 'GIF je stažené.',
  savedPdf: 'PDF je stažené.',
  savedIco: 'Soubor favicon.ico je stažený.',
  savedIcons: 'Ikony webu jsou stažené. Postup najdete v README.txt.',
  copied: 'SVG je zkopírované. Můžete ho vložit do Figmy a podobných nástrojů.',
  copyFailed: 'Prohlížeč kopírování zablokoval. Stáhněte si místo toho soubor.',
  saveFailed: 'Uložení se nepovedlo. Zkuste to znovu, nebo použijte „Kopírovat SVG“.',
  packing: 'Balení {step}/{total}…',
  savedKit: 'Celá sada je stažená. Jednotlivé soubory popisuje README.txt.',
  // README.txt in the full set
  kit: {
    fileName: 'README.txt',
    title: '{name}: soubory loga',
    style: 'Styl: {style}',
    font: 'Písmo: {font} ({license}, zdarma i pro komerční použití)',
    icons: 'Ikony: Lucide (licence ISC, zdarma i pro komerční použití)',
    colors: 'Barvy',
    logoFolder:
      'Složka logo: soubory SVG a PDF jsou vektorové a zůstanou ostré v jakékoli velikosti, proto je používejte pro grafiku a tisk. Soubory PNG mají delší stranu 2048 pixelů.',
    withBackground: 'originál s pozadím',
    onLight: 'průhledné, na světlé pozadí',
    onDark: 'průhledné, na tmavé pozadí',
    adjusted: ' (s upravenou barvou textu)',
    oneColor: 'jednobarevné, na razítka, gravírování a vodoznaky',
    socialFolder:
      'Složka social: profilový obrázek (avatar-800), čtvercový obrázek a náhled odkazu (1200x630).',
    iconFolder:
      'Složka icon: ikony pro web a aplikace. app-icon-1024 má ostré rohy, protože obchody s aplikacemi je zaoblují samy.',
    siteRoot: 'Tyto soubory nahrajte do kořenové složky webu:',
    siteHead: 'Do <head> přidejte tyto řádky:',
    trademark:
      'Než logo použijete, ověřte si, že název ani návrh nekolidují s cizí ochrannou známkou.',
  },

  toasts: {
    favoriteRemoved: 'Odebráno z uložených.',
    favoriteUpdated: 'Uložené logo je aktualizované.',
    changesKept: 'Úpravy zůstávají v přehledu. Natrvalo je uložíte srdíčkem.',
  },

  notAffiliated: 'Logoly není nijak spojeno se značkami Pornhub, YouTube, iQIYI, Youku a Picas.',
  source: 'Zdrojový kód',
  notFoundTitle: 'Stránka nenalezena',
  backHome: 'Přejít na úvodní stránku',
  crashTitle: 'Něco se pokazilo',
  crashText:
    'Obvykle pomůže stránku obnovit. Pokud se to opakuje, dejte nám prosím vědět na GitHubu.',

  language: 'Jazyk',
  chooseLanguage: 'Vyberte jazyk',
  searchLanguages: 'Hledat jazyk',
  noLanguage: 'Jazyk nebyl nalezen.',
  close: 'Zavřít',

  stats: {
    title: 'Statistika návštěv',
    text: 'Můžeme pomocí Google Analytics a Microsoft Clarity zjišťovat, jak se web používá? Ukládají soubory cookie a zaznamenávají otevřené stránky, kliknutí a posouvání, ale ne vaše názvy ani loga. Když odmítnete, vše bude fungovat dál.',
    agree: 'Souhlasím',
    decline: 'Odmítnout',
    choice: 'Volba cookies',
  },

  makeTitle: 'Tvorba loga: {style}',
  makeDescription:
    'Zadejte název a hned ho uvidíte v provedení „{style}“. Změňte písmo, barvy a rozvržení a stáhněte si SVG, PDF nebo PNG. Zdarma, i pro komerční použití.',
  pornhubDescription:
    'Vložte vlastní slova do loga ve stylu PornHub, vedle sebe nebo pod sebou. Změňte barvy a písmo a stáhněte si PNG, SVG nebo PDF do memu, streamu či prezentace. Zdarma a bez spojení s Pornhubem.',
  makeOne: 'Vytvořit logo',

  pages: {
    about: 'O projektu',
    contact: 'Kontakt',
    privacy: 'Ochrana osobních údajů',
    terms: 'Podmínky používání',
    licenses: 'Licence písem a ikon',
  },
  updated: 'Poslední aktualizace: {date}',
  translated:
    'Toto je překlad. Pokud se liší od [anglické verze]({english}), platí anglická verze.',

  styles: {
    pornhub: {
      name: 'Styl PornHub',
      opts: {
        lay: ['Rozvržení', { h: 'Vedle sebe', v: 'Pod sebou' }],
        side: ['Poloha bloku', { last: 'Druhá polovina', first: 'První polovina' }],
      },
    },
    youtube: {
      name: 'Styl YouTube',
      opts: {
        lay: ['Rozvržení', { h: 'Vedle sebe', v: 'Pod sebou' }],
        side: ['Poloha bloku', { last: 'Druhá polovina', first: 'První polovina' }],
      },
    },
    iqiyi: {
      name: 'Styl iQIYI',
      opts: {
        gap: ['Otevření rámečku', { side: 'Vlevo a vpravo', corner: 'Dva rohy', none: 'Uzavřený' }],
      },
    },
    youku: {
      name: 'Styl Youku',
      opts: {
        lay: ['Rozvržení', { h: 'Vedle sebe', v: 'Pod sebou' }],
      },
    },
    picas: {
      name: 'Styl Picas',
      opts: {
        slant: ['Stojaté písmo nebo kurzíva', { it: 'Kurzíva', up: 'Stojaté' }],
      },
    },
    play: {
      name: 'Tříbarevné tlačítko přehrávání',
      opts: {
        cut: ['Tvar', { v: 'Svislé řezy', h: 'Vodorovné řezy', step: 'Tři šipky' }],
        lay: ['Rozvržení', { h: 'Vedle sebe', v: 'Pod sebou' }],
        txt: ['Název', { yes: 'Zobrazit', no: 'Jen tlačítko' }],
      },
    },
    heart: {
      name: 'Srdce z písmen',
      opts: {
        kind: ['Písmena', { tile: 'Na dlaždicích', bare: 'Bez dlaždic' }],
        n: ['Počet písmen', { 5: 'Méně', 7: 'Více' }],
        txt: ['Název', { no: 'Jen srdce', yes: 'Zobrazit' }],
      },
    },
    block: {
      name: 'Barevný blok',
      opts: {
        side: ['Poloha bloku', { last: 'Druhá polovina', first: 'První polovina' }],
        r: ['Tvar bloku', { round: 'Zaoblený', square: 'Hranatý', pill: 'Pilulka' }],
      },
    },
    word: { name: 'Textové logo' },
    icon: {
      name: 'Ikona + text',
      opts: {
        lay: ['Rozvržení', { h: 'Vedle sebe', v: 'Pod sebou' }],
        base: ['Styl ikony', { none: 'Obrys', color: 'Barevný obrys', fill: 'Na dlaždici' }],
      },
    },
    badge: {
      name: 'Iniciála v odznaku',
      opts: {
        shape: ['Tvar', { round: 'Zaoblený', circle: 'Kruh', square: 'Čtverec', drop: 'Kapka' }],
        n: ['Písmena', { 1: 'Jedno', 2: 'Dvě' }],
      },
    },
    accent: {
      name: 'Barevný akcent',
      opts: {
        kind: [
          'Akcent',
          {
            dot: 'Tečka na konci',
            under: 'Podtržení',
            letter: 'Jedno barevné písmeno',
            top: 'Tečka nahoře',
          },
        ],
      },
    },
    frame: {
      name: 'V rámečku',
      opts: {
        kind: ['Rámeček', { line: 'Jeden řádek', two: 'Dva řádky', pill: 'Rozdělená pilulka' }],
        sw: ['Linka', { thin: 'Tenká', bold: 'Silná' }],
      },
    },
    code: {
      name: 'Znaky kódu',
      opts: {
        kind: [
          'Znak',
          { tag: 'Značka </>', bracket: 'Závorky', path: 'Cesta ~/', prompt: 'Terminál' },
        ],
      },
    },
    swap: {
      name: 'Tvar místo písmene',
      opts: {
        kind: [
          'Tvar',
          {
            solid: 'Plný kruh',
            half: 'Dvoubarevný kruh',
            target: 'Kroužek s tečkou',
            moon: 'Půlměsíc',
          },
        ],
      },
    },
    tiles: {
      name: 'Dlaždice s písmeny',
      opts: {
        shape: ['Dlaždice', { square: 'Hranatá', round: 'Zaoblená', circle: 'Kulatá' }],
        col: ['Barva', { one: 'Jedna barva', alt: 'Střídavé barvy' }],
      },
    },
    weight: {
      name: 'Tučné a tenké',
      opts: { order: ['Pořadí', { bold: 'Nejdřív tučné', thin: 'Nejdřív tenké' }] },
    },
    split: {
      name: 'Dvoubarevné',
      opts: { dir: ['Směr', { v: 'Vlevo / vpravo', h: 'Nahoře / dole', d: 'Šikmo' }] },
    },
    slice: {
      name: 'Rozříznuté',
      opts: { kind: ['Řez', { shift: 'Posunutý', gap: 'Tenká mezera', diag: 'Šikmý' }] },
    },
    overlap: {
      name: 'Prolínání barev',
      opts: { ov: ['Překrytí', { '.13': 'Menší', '.22': 'Větší' }] },
    },
    pixel: {
      name: 'Pixelové',
      opts: { cur: ['Kurzor', { none: 'Žádný', under: 'Podtržítko', block: 'Blok' }] },
    },
    stack: {
      name: 'Mřížka písmen',
      opts: {
        base: ['Blok na pozadí', { none: 'Vypnuto', fill: 'Zapnuto' }],
        col: ['Barva', { one: 'Jedna barva', alt: 'Střídavé řádky' }],
      },
    },
    combo: {
      name: 'Odznak + název',
      opts: {
        shape: [
          'Tvar odznaku',
          { round: 'Zaoblený', circle: 'Kruh', square: 'Čtverec', drop: 'Kapka' },
        ],
        n: ['Písmena v odznaku', { 1: 'Jedno', 2: 'Dvě' }],
      },
    },
    pattern: {
      name: 'Vzor z názvu',
      opts: {
        kind: ['Vzor', { sq: 'Čtverce', dot: 'Tečky', arc: 'Čtvrtkruhy' }],
        v: ['Varianta', { 1: 'Č. 1', 2: 'Č. 2', 3: 'Č. 3', 4: 'Č. 4' }],
        txt: ['Název', { yes: 'Zobrazit', no: 'Jen vzor' }],
      },
    },
    stripe: {
      name: 'Pruhované',
      opts: {
        dir: ['Směr', { h: 'Vodorovně', d: 'Šikmo' }],
        n: ['Hustota', { 7: 'Jemné pruhy', 5: 'Hrubé pruhy' }],
      },
    },
    hop: {
      name: 'Skákající písmena',
      opts: { kind: ['Pohyb', { updown: 'Nahoru a dolů', arch: 'Oblouk', tilt: 'Naklonění' }] },
    },
    shadow: {
      name: 'Tvrdý stín',
      opts: { kind: ['Stín', { box: 'Rámeček', text: 'Text', pill: 'Pilulka' }] },
    },
    ring: {
      name: 'Text v kruhu',
      opts: {
        mid: ['Střed', { icon: 'Ikona', letter: 'Iniciála', none: 'Prázdný' }],
        dot: ['Oddělovací tečky', { yes: 'Zapnuto', no: 'Vypnuto' }],
      },
    },
    crop: {
      name: 'Oříznutý okraj',
      opts: { kind: ['Okraj', { bottom: 'Dole', top: 'Nahoře', side: 'Po stranách' }] },
    },
    tag: {
      name: 'Tvarovaný štítek',
      opts: {
        shape: ['Tvar', { bubble: 'Bublina', arrow: 'Šipka', ticket: 'Vstupenka', flag: 'Vlajka' }],
      },
    },
    sub: {
      name: 'Název + slogan',
      opts: {
        kind: [
          'Rozvržení',
          { below: 'Malý text dole', line: 'Oddělené linkou', side: 'Vedle sebe' },
        ],
      },
    },
    skew: {
      name: 'Šikmý pruh',
      opts: {
        kind: ['Styl', { band: 'Jeden pruh', two: 'Dvoubarevný', line: 'Kurzíva s podtržením' }],
      },
    },
  },

  fields: {
    food: 'Jídlo a pití',
    tech: 'Technologie',
    design: 'Design',
    nature: 'Příroda',
    business: 'Byznys',
    education: 'Vzdělávání',
    health: 'Zdraví',
    media: 'Média',
    travel: 'Cestování',
  },

  reasons: {
    unusable: 'v názvu nejsou žádné použitelné znaky',
    latinOnly: 'jen pro latinku',
    noLight: 'tradiční a vzácné čínské znaky nemají tenký řez',
    noPixel: 'v pixelovém písmu tyto znaky chybí',
    tooShort: 'název je příliš krátký',
    needsOA: 'v názvu musí být písmeno O nebo A',
    upTo6: 'název může mít nejvýš 6 znaků',
    from4To12: 'název musí mít 4 až 12 znaků a nesmí míchat různé abecedy',
    atLeast3: 'název musí mít aspoň 3 znaky',
    needsTagline: 'zobrazí se, až doplníte slogan',
  },
};

export default cs;
