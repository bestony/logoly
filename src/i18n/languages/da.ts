import type { Messages } from '../messages';

/** Dansk */
const da: Messages = {
  homeTitle: 'Logoly logogenerator: PornHub-stil og mere',
  homeDescription:
    'Skriv et navn, og få færdige logoer, fra PornHub-stil til enkel tekst. Skift skrifttype, farver og layout, og hent derefter SVG, PDF eller PNG. Gratis og open source.',

  home: 'Forside',
  menu: 'Menu',
  allStyles: 'Alle stilarter',
  favorites: 'Gemte',
  save: 'Gem',

  pageTitle: 'Skriv et navn, og se dit logo',
  faqTitle: 'Spørgsmål',
  faq: [
    [
      'Må jeg bruge logoerne kommercielt?',
      'Ja. Skrifttyperne er open source (OFL-, Apache- eller UFL-licens), og ikonerne kommer fra Lucide (ISC-licens). Begge dele må bruges kommercielt. Før du bruger et logo, skal du tjekke, at navnet og designet ikke er i konflikt med andres varemærker.',
    ],
    [
      'Bliver mit navn sendt til en server?',
      'Nej. Logoerne tegnes i din browser, og dem, du gemmer, bliver på denne enhed. Ekstra skrifttyper hentes fra Google, når du ser dem, uden at dit navn sendes med. Google Analytics og Microsoft Clarity måler, hvordan siden bruges, uden noget af det, du skriver.',
    ],
    [
      'Skal jeg installere skrifttyper for at bruge SVG- eller PDF-filen?',
      'Nej. Teksten er allerede omdannet til kurver, så den ser ens ud overalt.',
    ],
  ],

  name: 'Navn',
  namePlaceholder: 'Brand, butik eller projekt',
  sub: 'Slogan, valgfrit',
  subPlaceholder: 'F.eks. kaffe og brød',
  field: 'Branche, valgfrit, til ikoner',
  anyField: 'Alle',
  again: 'Nye forslag',
  more: 'Vis flere',
  filterLabel: 'Filtrer efter stil',
  all: 'Alle',
  moreStyles: 'Flere stilarter',
  searchStyles: 'Søg efter stil',
  noStyle: 'Stilen blev ikke fundet.',
  styleGroups: {
    brand: 'Brandstile',
    text: 'Kun tekst',
    shape: 'Blokke og rammer',
    mark: 'Ikoner og mønstre',
    hidden: 'Skjult lige nu',
  },
  missingNote: 'Udeladt, fordi skrifttyperne ikke har dem: {chars}.',
  noFavorites: 'Du har ikke gemt noget endnu. Tryk på hjertet på et logo, du kan lide.',
  noMatch: 'Denne stil passer ikke til navnet. Prøv en anden.',
  noUsableName: 'Navnet har ingen tegn, der kan bruges. Prøv med bogstaver eller tal.',
  loadingFonts: 'Indlæser skrifttyper',
  loadedSize: ', {size} MB indtil nu',
  fontFailed: 'Skrifttypen blev ikke indlæst. Genindlæs siden for at prøve igen.',
  openCard: 'Tilpas: {style}',

  editor: 'Tilpas logo',
  previous: 'Forrige',
  next: 'Næste',
  undo: 'Fortryd',
  reset: 'Nulstil',
  back: 'Tilbage',
  subShort: 'Slogan',
  font: 'Skrifttype',
  searchFonts: 'Søg efter skrifttyper',
  fontCategory: 'Skrifttypekategori',
  allFonts: 'Alle',
  recommendedFonts: 'Anbefalede',
  fontCategories: {
    sans: 'Uden seriffer',
    serif: 'Med seriffer',
    display: 'Display',
    hand: 'Håndskrift',
    mono: 'Fast bredde',
  },
  fontCount: { one: '{count} skrifttype', other: '{count} skrifttyper' },
  noFont:
    'Ingen skrifttyper fundet. Prøv en anden søgning. Skrifttypen kan også mangle et tegn i dit navn.',
  loadingLibrary: 'Indlæser flere skrifttyper…',
  libraryFailed: 'Flere skrifttyper kunne ikke indlæses.',
  retry: 'Prøv igen',
  italicFonts: 'Kursiv',
  slant: 'Opretstående eller kursiv',
  slants: { upright: 'Opretstående', italic: 'Kursiv' },
  weight: 'Vægt',
  weights: {
    100: 'Tynd',
    200: 'Ekstra let',
    300: 'Let',
    400: 'Normal',
    500: 'Medium',
    600: 'Halvfed',
    700: 'Fed',
    800: 'Ekstra fed',
    900: 'Ultrafed',
  },
  palette: 'Farver',
  paletteItem: 'Palet {number}',
  colors: {
    bg: 'Baggrund',
    fg: 'Tekst',
    ac: 'Accentfarve',
    on: 'Tekst på accentfarve',
    c1: 'Farve 1',
    c2: 'Farve 2',
    c3: 'Farve 3',
  },
  swapColors: 'Byt om på baggrund og tekst',
  colorCode: '{color}, farvekode',
  badColor: 'Skriv koden sådan: #FF9900 eller #F90',
  lines: 'Navnet står på',
  lineCounts: { 1: 'Én linje', 2: 'To linjer' },
  icon: 'Ikon',
  iconCategory: 'Ikonkategori',
  allIcons: 'Alle ikoner',
  splitAt: 'Del efter tegn nr.',
  letterCase: 'Store og små bogstaver',
  cases: {
    as: 'Som skrevet',
    lower: 'små bogstaver',
    upper: 'STORE BOGSTAVER',
    title: 'Stort Forbogstav',
  },
  tracking: 'Bogstavafstand',
  size: 'Skriftstørrelse',
  flip: 'Vend teksten',
  flips: { none: 'Nej', h: 'Vandret', v: 'Lodret', r: '180°' },
  markLetters: 'Bogstaver i det lille ikon',
  markCounts: { 1: 'Ét', 2: 'To' },
  mockNav: 'Navigationslinje',
  mockTab: 'Browserfane',
  mockApp: 'Appikon',
  mockMono: 'Én farve',
  notFit: '”{name}” passer ikke til ”{style}”: {why}.',
  fontMissing: 'Udeladt, fordi skrifttyperne ikke har dem: {chars}',
  lowContrast: 'To af farverne ligger meget tæt, så teksten kan være svær at læse.',
  fontRetry: 'Skrifttypen blev ikke indlæst.',

  exportSize: 'Størrelse',
  customSize: 'Tilpasset',
  width: 'Bredde',
  height: 'Højde',
  sizeRange: 'Bredde og højde skal være hele tal fra {min} til {max}.',
  withBackground: 'Med baggrund',
  square: 'Kvadratisk',
  downloadKit: 'Hent hele pakken',
  singleFile: 'Enkelt fil',
  downloadIcons: 'Alle websiteikoner',
  copySvg: 'Kopiér SVG',
  working: 'Arbejder…',
  savedSvg: 'SVG hentet.',
  savedPng: 'PNG hentet.',
  savedGif: 'GIF hentet.',
  savedPdf: 'PDF hentet.',
  savedIco: 'favicon.ico hentet.',
  savedIcons: 'Websiteikonerne er hentet. README.txt viser, hvordan du tilføjer dem.',
  copied: 'SVG kopieret. Du kan sætte den ind i Figma og lignende værktøjer.',
  copyFailed: 'Browseren blokerede kopieringen. Hent filen i stedet.',
  saveFailed: 'Filen blev ikke gemt. Prøv igen, eller brug ”Kopiér SVG”.',
  packing: 'Pakker {step}/{total}…',
  savedKit: 'Hele pakken er hentet. README.txt forklarer hver fil.',
  // README.txt i pakken
  kit: {
    fileName: 'README.txt',
    title: 'Logofiler: {name}',
    style: 'Stil: {style}',
    font: 'Skrifttype: {font} ({license}, gratis til kommerciel brug)',
    icons: 'Ikoner: Lucide (ISC-licens, gratis til kommerciel brug)',
    colors: 'Farver',
    logoFolder:
      'Mappen logo: SVG- og PDF-filerne er vektorfiler og står skarpt i alle størrelser, så brug dem til design og tryk. PNG-filerne er 2048 pixels på den lange side.',
    withBackground: 'originalen med baggrund',
    onLight: 'gennemsigtig, til lyse baggrunde',
    onDark: 'gennemsigtig, til mørke baggrunde',
    // tilføjes efter onLight eller onDark
    adjusted: ' (tekstfarven er tilpasset)',
    oneColor: 'én farve, til stempler, gravering og vandmærker',
    socialFolder:
      'Mappen social: profilbillede (avatar-800), kvadratisk billede og linkbillede (1200x630).',
    iconFolder:
      'Mappen icon: ikoner til websites og apps. app-icon-1024 har skarpe hjørner, fordi app-butikkerne selv afrunder dem.',
    siteRoot: 'Læg disse filer i roden af dit website:',
    siteHead: 'Tilføj disse linjer i <head>:',
    trademark:
      'Før du bruger logoet, skal du tjekke, at navnet og designet ikke er i konflikt med andres varemærker.',
  },

  toasts: {
    favoriteRemoved: 'Fjernet fra gemte.',
    favoriteUpdated: 'Det gemte logo er opdateret.',
    changesKept: 'Dine ændringer bliver på væggen. Tryk på hjertet for at gemme dem.',
  },

  notAffiliated: 'Logoly har ingen tilknytning til Pornhub, YouTube, iQIYI, Youku eller Picas.',
  source: 'Kildekode',
  notFoundTitle: 'Siden blev ikke fundet',
  backHome: 'Gå til forsiden',
  crashTitle: 'Noget gik galt',
  crashText:
    'Det hjælper som regel at genindlæse siden. Hvis det bliver ved, så skriv til os på GitHub.',

  language: 'Sprog',
  chooseLanguage: 'Vælg sprog',
  searchLanguages: 'Søg efter sprog',
  noLanguage: 'Sproget blev ikke fundet.',
  close: 'Luk',

  stats: {
    title: 'Besøgsstatistik',
    text: 'Må vi bruge Google Analytics og Microsoft Clarity til at se, hvordan webstedet bruges? De sætter cookies og registrerer åbnede sider, klik og rulning, men ikke dine navne eller logoer. Hvis du afviser, virker alt stadig.',
    agree: 'Accepter',
    decline: 'Afvis',
    choice: 'Cookievalg',
  },

  // Siden for hver stil
  makeTitle: 'Logogenerator: {style}',
  makeDescription:
    'Skriv et navn, og se det med det samme i stilen ”{style}”. Skift skrifttype, farver og layout, og hent derefter SVG, PDF eller PNG. Gratis, også til kommerciel brug.',
  pornhubDescription:
    'Sæt dine egne ord i et logo i PornHub-stil, side om side eller oven på hinanden. Skift farver og skrifttype, og hent PNG, SVG eller PDF til et meme, en stream eller et slide. Gratis og uden tilknytning til Pornhub.',
  makeOne: 'Lav et logo',

  // Links i sidefoden
  pages: {
    about: 'Om',
    contact: 'Kontakt',
    privacy: 'Privatliv',
    terms: 'Vilkår',
    licenses: 'Licenser til skrifttyper og ikoner',
  },
  updated: 'Senest opdateret: {date}',
  translated:
    'Dette er en oversættelse. Hvis den afviger fra den [engelske version]({english}), gælder den engelske version.',

  styles: {
    pornhub: {
      name: 'PornHub-stil',
      opts: {
        lay: ['Layout', { h: 'Ved siden af hinanden', v: 'Under hinanden' }],
        side: ['Blokkens placering', { last: 'Sidste halvdel', first: 'Første halvdel' }],
      },
    },
    youtube: {
      name: 'YouTube-stil',
      opts: {
        lay: ['Layout', { h: 'Ved siden af hinanden', v: 'Under hinanden' }],
        side: ['Blokkens placering', { last: 'Sidste halvdel', first: 'Første halvdel' }],
      },
    },
    iqiyi: {
      name: 'iQIYI-stil',
      opts: {
        gap: [
          'Åbning i rammen',
          { side: 'Venstre og højre', corner: 'To hjørner', none: 'Lukket' },
        ],
      },
    },
    youku: {
      name: 'Youku-stil',
      opts: {
        lay: ['Layout', { h: 'Ved siden af hinanden', v: 'Under hinanden' }],
      },
    },
    picas: {
      name: 'Picas-stil',
      opts: {
        slant: ['Opretstående eller kursiv', { it: 'Kursiv', up: 'Opretstående' }],
      },
    },
    play: {
      name: 'Trefarvet afspilningsknap',
      opts: {
        cut: ['Form', { v: 'Lodrette snit', h: 'Vandrette snit', step: 'Tre pile' }],
        lay: ['Layout', { h: 'Ved siden af hinanden', v: 'Under hinanden' }],
        txt: ['Navn', { yes: 'Vis', no: 'Kun afspilningsknap' }],
      },
    },
    heart: {
      name: 'Bogstavhjerte',
      opts: {
        kind: ['Bogstaver', { tile: 'På fliser', bare: 'Uden fliser' }],
        n: ['Antal', { 5: 'Færre', 7: 'Flere' }],
        txt: ['Navn', { no: 'Kun hjerte', yes: 'Vis' }],
      },
    },
    block: {
      name: 'Farveblok',
      opts: {
        side: ['Blokkens placering', { last: 'Sidste halvdel', first: 'Første halvdel' }],
        r: ['Blokkens form', { round: 'Afrundet', square: 'Kantet', pill: 'Pille' }],
      },
    },
    word: { name: 'Ordmærke' },
    icon: {
      name: 'Ikon + tekst',
      opts: {
        lay: ['Layout', { h: 'Ved siden af hinanden', v: 'Under hinanden' }],
        base: ['Ikonstil', { none: 'Streg', color: 'Farvet streg', fill: 'På flise' }],
      },
    },
    badge: {
      name: 'Initialemblem',
      opts: {
        shape: ['Form', { round: 'Afrundet', circle: 'Cirkel', square: 'Kvadrat', drop: 'Dråbe' }],
        n: ['Bogstaver', { 1: 'Ét', 2: 'To' }],
      },
    },
    accent: {
      name: 'Farvet detalje',
      opts: {
        kind: [
          'Detalje',
          {
            dot: 'Prik til sidst',
            under: 'Understregning',
            letter: 'Ét farvet bogstav',
            top: 'Prik øverst',
          },
        ],
      },
    },
    frame: {
      name: 'Ramme',
      opts: {
        kind: ['Ramme', { line: 'Én linje', two: 'To linjer', pill: 'Delt pille' }],
        sw: ['Streg', { thin: 'Tynd', bold: 'Tyk' }],
      },
    },
    code: {
      name: 'Kodetegn',
      opts: {
        kind: ['Tegn', { tag: 'Tag </>', bracket: 'Klammer', path: 'Sti ~/', prompt: 'Terminal' }],
      },
    },
    swap: {
      name: 'Bogstav som form',
      opts: {
        kind: [
          'Form',
          {
            solid: 'Udfyldt cirkel',
            half: 'Tofarvet cirkel',
            target: 'Ring og prik',
            moon: 'Halvmåne',
          },
        ],
      },
    },
    tiles: {
      name: 'Bogstavfliser',
      opts: {
        shape: ['Flise', { square: 'Kvadrat', round: 'Afrundet', circle: 'Cirkel' }],
        col: ['Farve', { one: 'Én farve', alt: 'Skiftende' }],
      },
    },
    weight: {
      name: 'Fed og let',
      opts: { order: ['Rækkefølge', { bold: 'Fed først', thin: 'Let først' }] },
    },
    split: {
      name: 'Tofarvet snit',
      opts: {
        dir: ['Retning', { v: 'Venstre / højre', h: 'Top / bund', d: 'Diagonalt' }],
      },
    },
    slice: {
      name: 'Skårne bogstaver',
      opts: { kind: ['Snit', { shift: 'Forskudt', gap: 'Smal sprække', diag: 'Diagonalt' }] },
    },
    overlap: {
      name: 'Overlappende farver',
      opts: { ov: ['Overlap', { '.13': 'Mindre', '.22': 'Mere' }] },
    },
    pixel: {
      name: 'Pixel',
      opts: { cur: ['Markør', { none: 'Ingen', under: 'Understreg', block: 'Blok' }] },
    },
    stack: {
      name: 'Bogstavgitter',
      opts: {
        base: ['Baggrundsblok', { none: 'Fra', fill: 'Til' }],
        col: ['Farve', { one: 'Én farve', alt: 'Skiftende rækker' }],
      },
    },
    combo: {
      name: 'Emblem + navn',
      opts: {
        shape: [
          'Emblemets form',
          { round: 'Afrundet', circle: 'Cirkel', square: 'Kvadrat', drop: 'Dråbe' },
        ],
        n: ['Bogstaver i emblemet', { 1: 'Ét', 2: 'To' }],
      },
    },
    pattern: {
      name: 'Navnemønster',
      opts: {
        kind: ['Mønster', { sq: 'Kvadrater', dot: 'Prikker', arc: 'Kvartcirkler' }],
        v: ['Variant', { 1: 'Nr. 1', 2: 'Nr. 2', 3: 'Nr. 3', 4: 'Nr. 4' }],
        txt: ['Navn', { yes: 'Vis', no: 'Kun mønster' }],
      },
    },
    stripe: {
      name: 'Striber',
      opts: {
        dir: ['Retning', { h: 'Vandret', d: 'Diagonalt' }],
        n: ['Tæthed', { 7: 'Fin', 5: 'Grov' }],
      },
    },
    hop: {
      name: 'Hoppende bogstaver',
      opts: { kind: ['Bevægelse', { updown: 'Op og ned', arch: 'Bue', tilt: 'På skrå' }] },
    },
    shadow: {
      name: 'Hård skygge',
      opts: { kind: ['Skygge', { box: 'Boks', text: 'Tekst', pill: 'Pille' }] },
    },
    ring: {
      name: 'Tekst i cirkel',
      opts: {
        mid: ['Midte', { icon: 'Ikon', letter: 'Initial', none: 'Tom' }],
        dot: ['Skilleprikker', { yes: 'Til', no: 'Fra' }],
      },
    },
    crop: {
      name: 'Beskåret kant',
      opts: { kind: ['Kant', { bottom: 'Bund', top: 'Top', side: 'Sider' }] },
    },
    tag: {
      name: 'Formet etiket',
      opts: {
        shape: ['Form', { bubble: 'Taleboble', arrow: 'Pil', ticket: 'Billet', flag: 'Flag' }],
      },
    },
    sub: {
      name: 'Navn + slogan',
      opts: {
        kind: [
          'Layout',
          {
            below: 'Lille tekst under',
            line: 'Tynd linje imellem',
            side: 'Ved siden af hinanden',
          },
        ],
      },
    },
    skew: {
      name: 'Skråt bånd',
      opts: {
        kind: ['Stil', { band: 'Ét bånd', two: 'Tofarvet', line: 'Kursiv med understregning' }],
      },
    },
  },

  // Ikonkategorier
  fields: {
    food: 'Mad og drikke',
    tech: 'Teknologi',
    design: 'Design',
    nature: 'Natur',
    business: 'Erhverv',
    education: 'Uddannelse',
    health: 'Sundhed',
    media: 'Medier',
    travel: 'Rejser',
  },

  reasons: {
    unusable: 'navnet har ingen tegn, der kan bruges',
    latinOnly: 'kun latinske bogstaver',
    noLight: 'traditionelle og sjældne tegn findes ikke i en let vægt',
    noPixel: 'pixelskrifttypen mangler disse tegn',
    tooShort: 'navnet er for kort',
    needsOA: 'navnet skal indeholde et O eller et A',
    upTo6: 'navnet må højst have 6 tegn',
    from4To12: 'navnet skal have 4 til 12 tegn og må ikke blande skriftsystemer',
    atLeast3: 'navnet skal have mindst 3 tegn',
    needsTagline: 'tilføj et slogan for at se den',
  },
};

export default da;
