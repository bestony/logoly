import type { Messages } from '../messages';

/** Nederlands */
const nl: Messages = {
  homeTitle: 'Logoly logogenerator: PornHub-stijl en meer',
  homeDescription:
    'Typ een naam en zie kant-en-klare logo’s, van de PornHub-stijl tot minimalistische tekst. Pas lettertype, kleuren en indeling aan en download SVG, PDF of PNG. Gratis en open source.',

  home: 'Home',
  menu: 'Menu',
  allStyles: 'Alle stijlen',
  favorites: 'Bewaard',
  save: 'Bewaren',

  pageTitle: 'Typ een naam, zie je logo',
  faqTitle: 'Veelgestelde vragen',
  faq: [
    [
      'Mag ik de logo’s commercieel gebruiken?',
      'Ja. De lettertypen zijn open source (OFL-, Apache- of UFL-licentie) en de iconen komen van Lucide (ISC-licentie). Beide mag je commercieel gebruiken. Controleer voordat je een logo gebruikt of de naam en het ontwerp niet botsen met het merk van iemand anders.',
    ],
    [
      'Wordt mijn naam naar een server gestuurd?',
      'Nee. Logo’s worden in je browser getekend en bewaarde logo’s blijven op dit apparaat. Extra lettertypen worden bij Google gedownload zodra je ze bekijkt, zonder je naam mee te sturen. Google Analytics en Microsoft Clarity meten hoe de site wordt gebruikt, zonder iets van wat je typt.',
    ],
    [
      'Moet ik lettertypen installeren om de SVG of PDF te gebruiken?',
      'Nee. De tekst is al omgezet naar vectorvormen en ziet er dus overal hetzelfde uit.',
    ],
  ],

  name: 'Naam',
  namePlaceholder: 'Merk, winkel of project',
  sub: 'Slogan, optioneel',
  subPlaceholder: 'Bijvoorbeeld koffie en brood',
  field: 'Branche, optioneel, voor iconen',
  anyField: 'Alle',
  again: 'Nieuwe set',
  more: 'Meer tonen',
  filterLabel: 'Filteren op stijl',
  all: 'Alle',
  moreStyles: 'Meer stijlen',
  searchStyles: 'Stijl zoeken',
  noStyle: 'Geen stijl gevonden.',
  styleGroups: {
    brand: 'Merkstijlen',
    text: 'Alleen tekst',
    shape: 'Blokken en kaders',
    mark: 'Iconen en patronen',
    hidden: 'Nu verborgen',
  },
  missingNote: 'Weggelaten omdat de lettertypen ze niet hebben: {chars}.',
  noFavorites: 'Nog niets bewaard. Tik op het hartje bij een logo dat je mooi vindt.',
  noMatch: 'Deze stijl past niet bij de naam. Probeer een andere.',
  noUsableName: 'Deze naam heeft geen bruikbare tekens. Probeer letters of cijfers.',
  loadingFonts: 'Lettertypen laden',
  loadedSize: ', {size} MB tot nu toe',
  fontFailed: 'Het lettertype is niet geladen. Vernieuw de pagina om het opnieuw te proberen.',
  openCard: 'Aanpassen: {style}',

  editor: 'Logo aanpassen',
  previous: 'Vorige',
  next: 'Volgende',
  undo: 'Stap terug',
  reset: 'Reset',
  back: 'Terug',
  subShort: 'Slogan',
  font: 'Lettertype',
  searchFonts: 'Lettertypen zoeken',
  fontCategory: 'Lettertypecategorie',
  allFonts: 'Alle',
  recommendedFonts: 'Aanbevolen',
  fontCategories: {
    sans: 'Schreefloos',
    serif: 'Met schreef',
    display: 'Decoratief',
    hand: 'Handschrift',
    mono: 'Monospace',
  },
  fontCount: { one: '{count} lettertype', other: '{count} lettertypen' },
  noFont:
    'Geen lettertypen gevonden. Zoek op een andere naam. Misschien mist het lettertype een teken uit jouw naam.',
  loadingLibrary: 'Meer lettertypen laden…',
  libraryFailed: 'Meer lettertypen laden is niet gelukt.',
  retry: 'Opnieuw proberen',
  italicFonts: 'Cursief',
  slant: 'Rechtop of cursief',
  slants: { upright: 'Rechtop', italic: 'Cursief' },
  weight: 'Letterdikte',
  weights: {
    100: 'Dun',
    200: 'Extra licht',
    300: 'Licht',
    400: 'Normaal',
    500: 'Medium',
    600: 'Halfvet',
    700: 'Vet',
    800: 'Extra vet',
    900: 'Ultravet',
  },
  palette: 'Kleuren',
  paletteItem: 'Kleurenpalet {number}',
  colors: {
    bg: 'Achtergrond',
    fg: 'Tekst',
    ac: 'Accent',
    on: 'Tekst op accent',
    c1: 'Kleur 1',
    c2: 'Kleur 2',
    c3: 'Kleur 3',
  },
  swapColors: 'Achtergrond en tekst omwisselen',
  colorCode: '{color}, kleurcode',
  badColor: 'Schrijf de code zo: #FF9900 of #F90',
  lines: 'Naam op',
  lineCounts: { 1: 'Eén regel', 2: 'Twee regels' },
  icon: 'Icoon',
  iconCategory: 'Icooncategorie',
  allIcons: 'Alle iconen',
  splitAt: 'Splitsen na teken',
  letterCase: 'Hoofdletters',
  cases: {
    as: 'Zoals getypt',
    lower: 'kleine letters',
    upper: 'HOOFDLETTERS',
    title: 'Elk Woord Een Hoofdletter',
  },
  tracking: 'Letterafstand',
  size: 'Tekengrootte',
  flip: 'Tekst spiegelen',
  flips: { none: 'Nee', h: 'Horizontaal', v: 'Verticaal', r: '180°' },
  markLetters: 'Letters in het kleine icoon',
  markCounts: { 1: 'Eén', 2: 'Twee' },
  mockNav: 'Navigatiebalk',
  mockTab: 'Browsertabblad',
  mockApp: 'App-icoon',
  mockMono: 'Eén kleur',
  notFit: '“{name}” past niet bij “{style}”: {why}.',
  fontMissing: 'Weggelaten omdat de lettertypen ze niet hebben: {chars}',
  lowContrast: 'Twee kleuren liggen dicht bij elkaar. De tekst is misschien slecht leesbaar.',
  fontRetry: 'Het lettertype is niet geladen.',

  exportSize: 'Formaat',
  customSize: 'Aangepast',
  width: 'Breedte',
  height: 'Hoogte',
  sizeRange: 'Breedte en hoogte moeten hele getallen van {min} tot {max} zijn.',
  withBackground: 'Achtergrond',
  square: 'Vierkant',
  downloadKit: 'Hele set downloaden',
  singleFile: 'Los bestand',
  downloadIcons: 'Alle site-iconen',
  copySvg: 'SVG kopiëren',
  working: 'Bezig…',
  savedSvg: 'SVG gedownload.',
  savedPng: 'PNG gedownload.',
  savedGif: 'GIF gedownload.',
  savedPdf: 'PDF gedownload.',
  savedIco: 'favicon.ico gedownload.',
  savedIcons: 'Website-iconen gedownload. In README.txt staat hoe je ze toevoegt.',
  copied: 'SVG gekopieerd. Je kunt hem plakken in Figma en vergelijkbare programma’s.',
  copyFailed: 'De browser blokkeerde het kopiëren. Download in plaats daarvan het bestand.',
  saveFailed: 'Niet opgeslagen. Probeer het opnieuw of gebruik “SVG kopiëren”.',
  packing: 'Inpakken {step}/{total}…',
  savedKit: 'Hele set gedownload. In README.txt staat uitleg over elk bestand.',
  // README.txt in de hele set
  kit: {
    fileName: 'README.txt',
    title: 'Logobestanden van {name}',
    style: 'Stijl: {style}',
    font: 'Lettertype: {font} ({license}, gratis voor commercieel gebruik)',
    icons: 'Iconen: Lucide (ISC-licentie, gratis voor commercieel gebruik)',
    colors: 'Kleuren',
    logoFolder:
      'map logo: SVG- en PDF-bestanden zijn vectorbestanden en blijven op elk formaat scherp. Gebruik ze voor ontwerp en drukwerk. PNG-bestanden zijn 2048 pixels aan de lange kant.',
    withBackground: 'het origineel, met achtergrond',
    onLight: 'transparant, voor lichte achtergronden',
    onDark: 'transparant, voor donkere achtergronden',
    // komt achter onLight of onDark
    adjusted: ' (tekstkleur aangepast)',
    oneColor: 'één kleur, voor stempels, gravures en watermerken',
    socialFolder:
      'map social: profielfoto (avatar-800), vierkante afbeelding en linkvoorbeeld (1200x630).',
    iconFolder:
      'map icon: iconen voor je website en app. app-icon-1024 heeft rechte hoeken, omdat appwinkels ze zelf afronden.',
    siteRoot: 'Zet deze bestanden in de hoofdmap van je website:',
    siteHead: 'Voeg deze regels toe aan <head>:',
    trademark:
      'Controleer voordat je het logo gebruikt of de naam en het ontwerp niet botsen met het merk van iemand anders.',
  },

  toasts: {
    favoriteRemoved: 'Niet meer bewaard.',
    favoriteUpdated: 'Bewaard logo bijgewerkt.',
    changesKept: 'Je wijzigingen blijven op de logowand staan. Tik op het hartje om ze te bewaren.',
  },

  notAffiliated: 'Logoly is niet verbonden aan Pornhub, YouTube, iQIYI, Youku of Picas.',
  source: 'Broncode',
  notFoundTitle: 'Pagina niet gevonden',
  backHome: 'Naar de homepage',
  crashTitle: 'Er ging iets mis',
  crashText:
    'De pagina vernieuwen helpt meestal. Blijft het gebeuren, laat het ons dan weten op GitHub.',

  language: 'Taal',
  chooseLanguage: 'Taal kiezen',
  searchLanguages: 'Taal zoeken',
  noLanguage: 'Geen taal gevonden.',
  close: 'Sluiten',

  stats: {
    title: 'Bezoekersstatistieken',
    text: 'Mogen we Google Analytics en Microsoft Clarity gebruiken om te zien hoe de site wordt gebruikt? Ze plaatsen cookies en leggen geopende pagina’s, klikken en scrollen vast, maar niet je namen of logo’s. Als je weigert, blijft alles werken.',
    agree: 'Akkoord',
    decline: 'Weigeren',
    choice: 'Cookiekeuzes',
  },

  // De pagina van elke stijl. {style} is de naam van een stijl, zoals Pixel
  makeTitle: 'Logo maken: {style}',
  makeDescription:
    'Typ een naam en zie die meteen in de stijl “{style}”. Pas lettertype, kleuren en indeling aan en download SVG, PDF of PNG. Gratis, ook voor commercieel gebruik.',
  pornhubDescription:
    'Zet je eigen woorden in een logo in PornHub-stijl, naast of onder elkaar. Pas kleuren en lettertype aan en download PNG, SVG of PDF voor een meme, stream of dia. Gratis, en niet verbonden aan Pornhub.',
  makeOne: 'Logo maken',

  // Links onderaan de pagina
  pages: {
    about: 'Over Logoly',
    contact: 'Contact',
    privacy: 'Privacy',
    terms: 'Voorwaarden',
    licenses: 'Licenties van lettertypen en iconen',
  },
  updated: 'Laatst bijgewerkt: {date}',
  // Alleen op vertaalde pagina’s
  translated:
    'Dit is een vertaling. Wijkt die af van de [Engelse versie]({english}), dan geldt de Engelse versie.',

  // Naam van elke stijl, dan de opties: [naam van de optie, { waarde: naam }]
  styles: {
    pornhub: {
      name: 'PornHub-stijl',
      opts: {
        lay: ['Indeling', { h: 'Naast elkaar', v: 'Onder elkaar' }],
        side: ['Plaats van het blok', { last: 'Tweede helft', first: 'Eerste helft' }],
      },
    },
    youtube: {
      name: 'YouTube-stijl',
      opts: {
        lay: ['Indeling', { h: 'Naast elkaar', v: 'Onder elkaar' }],
        side: ['Plaats van het blok', { last: 'Tweede helft', first: 'Eerste helft' }],
      },
    },
    iqiyi: {
      name: 'iQIYI-stijl',
      opts: {
        gap: [
          'Opening in het kader',
          { side: 'Links en rechts', corner: 'Twee hoeken', none: 'Gesloten' },
        ],
      },
    },
    youku: {
      name: 'Youku-stijl',
      opts: {
        lay: ['Indeling', { h: 'Naast elkaar', v: 'Onder elkaar' }],
      },
    },
    picas: {
      name: 'Picas-stijl',
      opts: {
        slant: ['Rechtop of cursief', { it: 'Cursief', up: 'Rechtop' }],
      },
    },
    play: {
      name: 'Driekleurige afspeelknop',
      opts: {
        cut: ['Vorm', { v: 'Verticale sneden', h: 'Horizontale sneden', step: 'Drie pijlen' }],
        lay: ['Indeling', { h: 'Naast elkaar', v: 'Onder elkaar' }],
        txt: ['Naam', { yes: 'Tonen', no: 'Alleen afspeelknop' }],
      },
    },
    heart: {
      name: 'Letterhart',
      opts: {
        kind: ['Letters', { tile: 'Op tegels', bare: 'Zonder tegels' }],
        n: ['Aantal', { 5: 'Minder', 7: 'Meer' }],
        txt: ['Naam', { no: 'Alleen hart', yes: 'Tonen' }],
      },
    },
    block: {
      name: 'Kleurblok',
      opts: {
        side: ['Plaats van het blok', { last: 'Tweede helft', first: 'Eerste helft' }],
        r: ['Vorm van het blok', { round: 'Afgerond', square: 'Recht', pill: 'Pil' }],
      },
    },
    word: { name: 'Woordmerk' },
    icon: {
      name: 'Icoon + tekst',
      opts: {
        lay: ['Indeling', { h: 'Naast elkaar', v: 'Onder elkaar' }],
        base: ['Icoonstijl', { none: 'Lijn', color: 'Gekleurde lijn', fill: 'Op een tegel' }],
      },
    },
    badge: {
      name: 'Initialen',
      opts: {
        shape: [
          'Vorm',
          { round: 'Afgerond', circle: 'Cirkel', square: 'Vierkant', drop: 'Druppel' },
        ],
        n: ['Letters', { 1: 'Eén', 2: 'Twee' }],
      },
    },
    accent: {
      name: 'Kleuraccent',
      opts: {
        kind: [
          'Accent',
          {
            dot: 'Punt aan het eind',
            under: 'Onderstreept',
            letter: 'Eén gekleurde letter',
            top: 'Punt bovenaan',
          },
        ],
      },
    },
    frame: {
      name: 'Kader',
      opts: {
        kind: ['Kader', { line: 'Eén regel', two: 'Twee regels', pill: 'Gedeelde pil' }],
        sw: ['Lijndikte', { thin: 'Dun', bold: 'Dik' }],
      },
    },
    code: {
      name: 'Codesymbolen',
      opts: {
        kind: [
          'Symbool',
          { tag: 'Tag </>', bracket: 'Haakjes', path: 'Pad ~/', prompt: 'Terminal' },
        ],
      },
    },
    swap: {
      name: 'Letter als vorm',
      opts: {
        kind: [
          'Vorm',
          {
            solid: 'Volle cirkel',
            half: 'Tweekleurige cirkel',
            target: 'Ring met punt',
            moon: 'Maansikkel',
          },
        ],
      },
    },
    tiles: {
      name: 'Lettertegels',
      opts: {
        shape: ['Tegel', { square: 'Vierkant', round: 'Afgerond', circle: 'Cirkel' }],
        col: ['Kleur', { one: 'Eén kleur', alt: 'Afwisselend' }],
      },
    },
    weight: {
      name: 'Vet en licht',
      opts: { order: ['Volgorde', { bold: 'Eerst vet', thin: 'Eerst licht' }] },
    },
    split: {
      name: 'Tweekleurig',
      opts: { dir: ['Richting', { v: 'Links / rechts', h: 'Boven / onder', d: 'Diagonaal' }] },
    },
    slice: {
      name: 'Doorgesneden',
      opts: { kind: ['Snede', { shift: 'Verschoven', gap: 'Smalle spleet', diag: 'Diagonaal' }] },
    },
    overlap: {
      name: 'Overlappende kleuren',
      opts: { ov: ['Overlap', { '.13': 'Minder', '.22': 'Meer' }] },
    },
    pixel: {
      name: 'Pixel',
      opts: { cur: ['Cursor', { none: 'Geen', under: 'Liggend streepje', block: 'Blok' }] },
    },
    stack: {
      name: 'Letterraster',
      opts: {
        base: ['Achtergrondvlak', { none: 'Uit', fill: 'Aan' }],
        col: ['Kleur', { one: 'Eén kleur', alt: 'Afwisselend per rij' }],
      },
    },
    combo: {
      name: 'Initialen + naam',
      opts: {
        shape: [
          'Vorm van het vlak',
          { round: 'Afgerond', circle: 'Cirkel', square: 'Vierkant', drop: 'Druppel' },
        ],
        n: ['Letters in het vlak', { 1: 'Eén', 2: 'Twee' }],
      },
    },
    pattern: {
      name: 'Naampatroon',
      opts: {
        kind: ['Patroon', { sq: 'Vierkanten', dot: 'Stippen', arc: 'Kwartcirkels' }],
        v: ['Variant', { 1: 'Nr. 1', 2: 'Nr. 2', 3: 'Nr. 3', 4: 'Nr. 4' }],
        txt: ['Naam', { yes: 'Tonen', no: 'Alleen patroon' }],
      },
    },
    stripe: {
      name: 'Gestreept',
      opts: {
        dir: ['Richting', { h: 'Horizontaal', d: 'Diagonaal' }],
        n: ['Dichtheid', { 7: 'Fijn', 5: 'Grof' }],
      },
    },
    hop: {
      name: 'Springende letters',
      opts: { kind: ['Beweging', { updown: 'Op en neer', arch: 'Boog', tilt: 'Gekanteld' }] },
    },
    shadow: {
      name: 'Harde schaduw',
      opts: { kind: ['Schaduw', { box: 'Vak', text: 'Tekst', pill: 'Pil' }] },
    },
    ring: {
      name: 'Tekst in een cirkel',
      opts: {
        mid: ['Midden', { icon: 'Icoon', letter: 'Initiaal', none: 'Leeg' }],
        dot: ['Scheidingspunten', { yes: 'Aan', no: 'Uit' }],
      },
    },
    crop: {
      name: 'Afgesneden rand',
      opts: { kind: ['Rand', { bottom: 'Onder', top: 'Boven', side: 'Zijkanten' }] },
    },
    tag: {
      name: 'Label',
      opts: {
        shape: ['Vorm', { bubble: 'Tekstballon', arrow: 'Pijl', ticket: 'Ticket', flag: 'Vlag' }],
      },
    },
    sub: {
      name: 'Naam + slogan',
      opts: {
        kind: [
          'Indeling',
          { below: 'Klein eronder', line: 'Dunne lijn ertussen', side: 'Naast elkaar' },
        ],
      },
    },
    skew: {
      name: 'Schuine band',
      opts: {
        kind: ['Stijl', { band: 'Eén band', two: 'Tweekleurig', line: 'Cursief en onderstreept' }],
      },
    },
  },

  // Icooncategorieën
  fields: {
    food: 'Eten en drinken',
    tech: 'Technologie',
    design: 'Design',
    nature: 'Natuur',
    business: 'Zakelijk',
    education: 'Onderwijs',
    health: 'Gezondheid',
    media: 'Media',
    travel: 'Reizen',
  },

  // Waarom een stijl niet bij een naam past. Staat in notFit en in het stijlvenster, dus zonder hoofdletter en punt
  reasons: {
    unusable: 'de naam heeft geen bruikbare tekens',
    latinOnly: 'alleen voor Latijnse letters',
    noLight: 'traditionele en zeldzame karakters hebben geen lichte letterdikte',
    noPixel: 'deze tekens ontbreken in het pixellettertype',
    tooShort: 'de naam is te kort',
    needsOA: 'de naam heeft een O of een A nodig',
    upTo6: 'de naam mag hooguit 6 tekens hebben',
    from4To12: 'de naam moet 4 tot 12 tekens hebben, uit één schrift',
    atLeast3: 'de naam moet minstens 3 tekens hebben',
    needsTagline: 'hiervoor is een slogan nodig',
  },
};

export default nl;
