import type { Messages } from '../messages';

/** Slovenščina */
const sl: Messages = {
  homeTitle: 'Logoly, generator logotipov: slog PornHub in drugi',
  homeDescription:
    'Vnesite ime in videli boste končane logotipe, od sloga PornHub do minimalističnega napisa. Spremenite pisavo, barve in postavitev, nato pa prenesite SVG, PDF ali PNG. Brezplačno in z odprto kodo.',

  home: 'Domov',
  menu: 'Meni',
  allStyles: 'Vsi slogi',
  favorites: 'Shranjeno',
  save: 'Shrani',

  pageTitle: 'Vnesite ime in si oglejte svoj logotip',
  faqTitle: 'Pogosta vprašanja',
  faq: [
    [
      'Ali lahko logotipe uporabljam v komercialne namene?',
      'Da. Pisave imajo odprto licenco (OFL, Apache ali UFL), ikone pa so iz projekta Lucide (licenca ISC). Oboje dovoljuje komercialno uporabo. Preden logotip uporabite, preverite, da ime in podoba nista v nasprotju s tujo blagovno znamko.',
    ],
    [
      'Ali se moje ime pošlje na strežnik?',
      'Ne. Logotipi se narišejo v vašem brskalniku, shranjeni pa ostanejo v tej napravi. Dodatne pisave se prenesejo z Googla, ko si jih ogledate, vendar brez vašega imena. Google Analytics in Microsoft Clarity merita, kako se spletno mesto uporablja, brez vsega, kar vpišete.',
    ],
    [
      'Ali moram za SVG ali PDF namestiti pisave?',
      'Ne. Besedilo je že pretvorjeno v krivulje, zato je povsod videti enako.',
    ],
  ],

  name: 'Ime',
  namePlaceholder: 'Znamka, trgovina ali projekt',
  sub: 'Slogan, neobvezno',
  subPlaceholder: 'Na primer kava in kruh',
  field: 'Panoga za izbiro ikone, neobvezno',
  anyField: 'Katera koli',
  again: 'Novi predlogi',
  more: 'Pokaži več',
  filterLabel: 'Filtriraj po slogu',
  all: 'Vse',
  hiddenNote: {
    one: '{count} slog je trenutno skrit: {list}.',
    two: '{count} sloga sta trenutno skrita: {list}.',
    few: '{count} slogi so trenutno skriti: {list}.',
    other: '{count} slogov je trenutno skritih: {list}.',
  },
  hiddenItem: '{name} ({why})',
  separator: ', ',
  missingNote: 'Izpuščeni znaki, ki jih v pisavah ni: {chars}.',
  noFavorites: 'Shranjenih logotipov še ni. Pri logotipu, ki vam je všeč, pritisnite srček.',
  noMatch: 'Ta slog ni primeren za to ime. Poskusite z drugim.',
  noUsableName: 'V imenu ni uporabnih znakov. Poskusite s črkami ali številkami.',
  loadingFonts: 'Nalaganje pisav',
  loadedSize: ', doslej {size} MB',
  fontFailed: 'Pisava se ni naložila. Osvežite stran in poskusite znova.',
  openCard: 'Prilagodi: {style}',

  editor: 'Prilagoditev logotipa',
  previous: 'Prejšnji',
  next: 'Naslednji',
  undo: 'Razveljavi',
  reset: 'Ponastavi',
  back: 'Nazaj',
  subShort: 'Slogan',
  font: 'Pisava',
  searchFonts: 'Išči pisavo',
  fontCategory: 'Vrsta pisave',
  allFonts: 'Vse',
  recommendedFonts: 'Priporočene',
  fontCategories: {
    sans: 'Brez serifov',
    serif: 'S serifi',
    display: 'Okrasne',
    hand: 'Rokopisne',
    mono: 'Enakoširinske',
  },
  fontCount: {
    one: '{count} pisava',
    two: '{count} pisavi',
    few: '{count} pisave',
    other: '{count} pisav',
  },
  noFont:
    'Ni najdenih pisav. Poskusite z drugačnim iskanjem. Morda pisavi manjka znak iz vašega imena.',
  loadingLibrary: 'Nalaganje dodatnih pisav…',
  libraryFailed: 'Dodatne pisave se niso naložile.',
  retry: 'Poskusi znova',
  italicFonts: 'Ležeče',
  slant: 'Pokončno ali ležeče',
  slants: { upright: 'Pokončno', italic: 'Ležeče' },
  weight: 'Debelina',
  weights: {
    100: 'Tanka',
    200: 'Zelo svetla',
    300: 'Svetla',
    400: 'Običajna',
    500: 'Srednja',
    600: 'Polkrepka',
    700: 'Krepka',
    800: 'Zelo krepka',
    900: 'Črna',
  },
  palette: 'Barve',
  paletteItem: 'Paleta {number}',
  colors: {
    bg: 'Ozadje',
    fg: 'Besedilo',
    ac: 'Poudarek',
    on: 'Besedilo na poudarku',
    c1: 'Barva 1',
    c2: 'Barva 2',
    c3: 'Barva 3',
  },
  swapColors: 'Zamenjaj ozadje in besedilo',
  colorCode: '{color}, koda barve',
  badColor: 'Kodo zapišite takole: #FF9900 ali #F90',
  lines: 'Postavitev imena',
  lineCounts: { 1: 'Ena vrstica', 2: 'Dve vrstici' },
  icon: 'Ikona',
  iconCategory: 'Vrsta ikon',
  allIcons: 'Vse ikone',
  splitAt: 'Razdeli za znakom',
  letterCase: 'Velike in male črke',
  cases: {
    as: 'Kot je vpisano',
    lower: 'male črke',
    upper: 'VELIKE ČRKE',
    title: 'Velike Začetnice',
  },
  tracking: 'Razmik med črkami',
  size: 'Velikost pisave',
  flip: 'Obrni besedilo',
  flips: { none: 'Ne', h: 'Vodoravno', v: 'Navpično', r: '180°' },
  markLetters: 'Črke v mali ikoni',
  markCounts: { 1: 'Ena', 2: 'Dve' },
  mockNav: 'Navigacijska vrstica',
  mockTab: 'Zavihek brskalnika',
  mockApp: 'Ikona aplikacije',
  mockMono: 'Enobarvno',
  notFit: 'Ime »{name}« ni primerno za slog »{style}«: {why}.',
  fontMissing: 'Izpuščeni znaki, ki jih v pisavah ni: {chars}',
  lowContrast: 'Dve barvi sta si zelo podobni, zato bo besedilo morda težko berljivo.',
  fontRetry: 'Pisava se ni naložila.',

  exportSize: 'Velikost',
  customSize: 'Po meri',
  width: 'Širina',
  height: 'Višina',
  sizeRange: 'Širina in višina morata biti celi števili od {min} do {max}.',
  withBackground: 'Z ozadjem',
  square: 'Kvadrat',
  downloadKit: 'Prenesi cel komplet',
  singleFile: 'Ena datoteka',
  downloadIcons: 'Vse ikone za splet',
  copySvg: 'Kopiraj SVG',
  working: 'Obdelava…',
  savedSvg: 'SVG je prenesen.',
  savedPng: 'PNG je prenesen.',
  savedGif: 'GIF je prenesen.',
  savedPdf: 'PDF je prenesen.',
  savedIco: 'Datoteka favicon.ico je prenesena.',
  savedIcons: 'Ikone za spletno mesto so prenesene. Navodila za dodajanje so v README.txt.',
  copied: 'SVG je kopiran. Prilepite ga lahko v Figmo in podobna orodja.',
  copyFailed: 'Brskalnik je preprečil kopiranje. Namesto tega prenesite datoteko.',
  saveFailed: 'Shranjevanje ni uspelo. Poskusite znova ali uporabite »Kopiraj SVG«.',
  packing: 'Pakiranje {step}/{total}…',
  savedKit: 'Cel komplet je prenesen. Posamezne datoteke opisuje README.txt.',
  // README.txt in the full set
  kit: {
    fileName: 'README.txt',
    title: '{name}: datoteke logotipa',
    style: 'Slog: {style}',
    font: 'Pisava: {font} ({license}, brezplačno tudi za komercialno uporabo)',
    icons: 'Ikone: Lucide (licenca ISC, brezplačno tudi za komercialno uporabo)',
    colors: 'Barve',
    logoFolder:
      'Mapa logo: datoteke SVG in PDF so vektorske in ostanejo ostre v vsaki velikosti, zato jih uporabite za oblikovanje in tisk. Datoteke PNG imajo daljšo stranico dolgo 2048 slikovnih pik.',
    withBackground: 'izvirnik z ozadjem',
    onLight: 'prosojno, za svetla ozadja',
    onDark: 'prosojno, za temna ozadja',
    adjusted: ' (s prilagojeno barvo besedila)',
    oneColor: 'enobarvno, za žige, graviranje in vodne žige',
    socialFolder:
      'Mapa social: profilna slika (avatar-800), kvadratna slika in predogled povezave (1200x630).',
    iconFolder:
      'Mapa icon: ikone za spletno mesto in aplikacije. app-icon-1024 ima ostre vogale, ker jih trgovine z aplikacijami zaoblijo same.',
    siteRoot: 'Te datoteke dodajte v korensko mapo spletnega mesta:',
    siteHead: 'V <head> dodajte te vrstice:',
    trademark:
      'Preden logotip uporabite, preverite, da ime in podoba nista v nasprotju s tujo blagovno znamko.',
  },

  toasts: {
    favoriteRemoved: 'Odstranjeno iz shranjenih.',
    favoriteUpdated: 'Shranjeni logotip je posodobljen.',
    changesKept: 'Spremembe ostanejo v pregledu. Za trajno shranjevanje pritisnite srček.',
  },

  notAffiliated: 'Logoly ni povezan z znamkami Pornhub, YouTube, iQIYI, Youku in Picas.',
  source: 'Izvorna koda',
  notFoundTitle: 'Strani ni mogoče najti',
  backHome: 'Na domačo stran',
  crashTitle: 'Nekaj je šlo narobe',
  crashText:
    'Običajno pomaga, če stran osvežite. Če se težava ponavlja, nam to sporočite na GitHubu.',

  language: 'Jezik',
  chooseLanguage: 'Izberite jezik',
  searchLanguages: 'Iskanje jezikov',
  noLanguage: 'Jezika ni bilo mogoče najti.',
  close: 'Zapri',

  stats: {
    title: 'Statistika obiskov',
    text: 'Ali smemo z Google Analytics in Microsoft Clarity ugotavljati, kako se uporablja spletno mesto? Nastavita piškotke ter beležita odprte strani, klike in pomikanje, ne pa vaših imen in logotipov. Če zavrnete, vse še vedno deluje.',
    agree: 'Strinjam se',
    decline: 'Zavrni',
    choice: 'Izbira piškotkov',
  },

  makeTitle: 'Izdelava logotipa: {style}',
  makeDescription:
    'Vnesite ime in takoj ga boste videli v izvedbi »{style}«. Spremenite pisavo, barve in postavitev, nato pa prenesite SVG, PDF ali PNG. Brezplačno, tudi za komercialno uporabo.',
  pornhubDescription:
    'Postavite svoje besede v logotip v slogu PornHub, eno ob drugi ali eno pod drugo. Spremenite barve in pisavo ter prenesite PNG, SVG ali PDF za mem, prenos v živo ali predstavitev. Brezplačno in brez povezave s Pornhubom.',
  makeOne: 'Ustvari logotip',

  pages: {
    about: 'O projektu',
    contact: 'Kontakt',
    privacy: 'Zasebnost',
    terms: 'Pogoji uporabe',
    licenses: 'Licence pisav in ikon',
  },
  updated: 'Zadnja posodobitev: {date}',
  translated:
    'To je prevod. Če se razlikuje od [angleške različice]({english}), velja angleška različica.',

  styles: {
    pornhub: {
      name: 'Slog PornHub',
      opts: {
        lay: ['Postavitev', { h: 'Vodoravno', v: 'Navpično' }],
        side: ['Položaj bloka', { last: 'Druga polovica', first: 'Prva polovica' }],
      },
    },
    youtube: {
      name: 'Slog YouTube',
      opts: {
        lay: ['Postavitev', { h: 'Vodoravno', v: 'Navpično' }],
        side: ['Položaj bloka', { last: 'Druga polovica', first: 'Prva polovica' }],
      },
    },
    iqiyi: {
      name: 'Slog iQIYI',
      opts: {
        gap: ['Odprtina okvirja', { side: 'Levo in desno', corner: 'Dva vogala', none: 'Zaprt' }],
      },
    },
    youku: {
      name: 'Slog Youku',
      opts: {
        lay: ['Postavitev', { h: 'Vodoravno', v: 'Navpično' }],
      },
    },
    picas: {
      name: 'Slog Picas',
      opts: {
        slant: ['Pokončno ali ležeče', { it: 'Ležeče', up: 'Pokončno' }],
      },
    },
    play: {
      name: 'Tribarvni gumb za predvajanje',
      opts: {
        cut: ['Oblika', { v: 'Navpični rezi', h: 'Vodoravni rezi', step: 'Tri puščice' }],
        lay: ['Postavitev', { h: 'Vodoravno', v: 'Navpično' }],
        txt: ['Ime', { yes: 'Pokaži', no: 'Samo gumb' }],
      },
    },
    heart: {
      name: 'Srce iz črk',
      opts: {
        kind: ['Črke', { tile: 'Na ploščicah', bare: 'Brez ploščic' }],
        n: ['Število črk', { 5: 'Manj', 7: 'Več' }],
        txt: ['Ime', { no: 'Samo srce', yes: 'Pokaži' }],
      },
    },
    block: {
      name: 'Barvni blok',
      opts: {
        side: ['Položaj bloka', { last: 'Druga polovica', first: 'Prva polovica' }],
        r: ['Oblika bloka', { round: 'Zaobljen', square: 'Oglat', pill: 'Kapsula' }],
      },
    },
    word: { name: 'Besedni logotip' },
    icon: {
      name: 'Ikona + besedilo',
      opts: {
        lay: ['Postavitev', { h: 'Vodoravno', v: 'Navpično' }],
        base: ['Slog ikone', { none: 'Obris', color: 'Barvni obris', fill: 'Na ploščici' }],
      },
    },
    badge: {
      name: 'Začetnica v znački',
      opts: {
        shape: [
          'Oblika',
          { round: 'Zaobljena', circle: 'Krog', square: 'Kvadrat', drop: 'Kaplja' },
        ],
        n: ['Črke', { 1: 'Ena', 2: 'Dve' }],
      },
    },
    accent: {
      name: 'Barvni poudarek',
      opts: {
        kind: [
          'Poudarek',
          {
            dot: 'Pika na koncu',
            under: 'Podčrtano',
            letter: 'Ena barvna črka',
            top: 'Pika zgoraj',
          },
        ],
      },
    },
    frame: {
      name: 'V okvirju',
      opts: {
        kind: ['Okvir', { line: 'Ena vrstica', two: 'Dve vrstici', pill: 'Deljena kapsula' }],
        sw: ['Črta', { thin: 'Tanka', bold: 'Debela' }],
      },
    },
    code: {
      name: 'Znaki kode',
      opts: {
        kind: [
          'Znak',
          { tag: 'Oznaka </>', bracket: 'Oklepaji', path: 'Pot ~/', prompt: 'Terminal' },
        ],
      },
    },
    swap: {
      name: 'Lik namesto črke',
      opts: {
        kind: [
          'Lik',
          {
            solid: 'Poln krog',
            half: 'Dvobarvni krog',
            target: 'Obroč s piko',
            moon: 'Lunin krajec',
          },
        ],
      },
    },
    tiles: {
      name: 'Ploščice s črkami',
      opts: {
        shape: ['Ploščica', { square: 'Oglata', round: 'Zaobljena', circle: 'Okrogla' }],
        col: ['Barva', { one: 'Ena barva', alt: 'Izmenične barve' }],
      },
    },
    weight: {
      name: 'Krepko in tanko',
      opts: { order: ['Vrstni red', { bold: 'Najprej krepko', thin: 'Najprej tanko' }] },
    },
    split: {
      name: 'Dvobarvni rez',
      opts: { dir: ['Smer', { v: 'Levo / desno', h: 'Zgoraj / spodaj', d: 'Poševno' }] },
    },
    slice: {
      name: 'Razrezane črke',
      opts: { kind: ['Rez', { shift: 'Zamaknjen', gap: 'Tanka vrzel', diag: 'Poševen' }] },
    },
    overlap: {
      name: 'Prekrivanje barv',
      opts: { ov: ['Prekrivanje', { '.13': 'Manj', '.22': 'Več' }] },
    },
    pixel: {
      name: 'Piksli',
      opts: { cur: ['Kazalec', { none: 'Brez', under: 'Podčrtaj', block: 'Blok' }] },
    },
    stack: {
      name: 'Mreža črk',
      opts: {
        base: ['Blok v ozadju', { none: 'Izklopljeno', fill: 'Vklopljeno' }],
        col: ['Barva', { one: 'Ena barva', alt: 'Izmenične vrstice' }],
      },
    },
    combo: {
      name: 'Značka + ime',
      opts: {
        shape: [
          'Oblika značke',
          { round: 'Zaobljena', circle: 'Krog', square: 'Kvadrat', drop: 'Kaplja' },
        ],
        n: ['Črke v znački', { 1: 'Ena', 2: 'Dve' }],
      },
    },
    pattern: {
      name: 'Vzorec iz imena',
      opts: {
        kind: ['Vzorec', { sq: 'Kvadrati', dot: 'Pike', arc: 'Četrtine kroga' }],
        v: ['Različica', { 1: 'Št. 1', 2: 'Št. 2', 3: 'Št. 3', 4: 'Št. 4' }],
        txt: ['Ime', { yes: 'Pokaži', no: 'Samo vzorec' }],
      },
    },
    stripe: {
      name: 'Črtaste črke',
      opts: {
        dir: ['Smer', { h: 'Vodoravno', d: 'Poševno' }],
        n: ['Gostota', { 7: 'Drobne črte', 5: 'Široke črte' }],
      },
    },
    hop: {
      name: 'Skakajoče črke',
      opts: { kind: ['Gibanje', { updown: 'Gor in dol', arch: 'Lok', tilt: 'Nagib' }] },
    },
    shadow: {
      name: 'Ostra senca',
      opts: { kind: ['Senca', { box: 'Okvir', text: 'Besedilo', pill: 'Kapsula' }] },
    },
    ring: {
      name: 'Besedilo v krogu',
      opts: {
        mid: ['Sredina', { icon: 'Ikona', letter: 'Začetnica', none: 'Prazna' }],
        dot: ['Ločilne pike', { yes: 'Vklopljeno', no: 'Izklopljeno' }],
      },
    },
    crop: {
      name: 'Odrezan rob',
      opts: { kind: ['Rob', { bottom: 'Spodaj', top: 'Zgoraj', side: 'Ob straneh' }] },
    },
    tag: {
      name: 'Oblikovana oznaka',
      opts: {
        shape: [
          'Oblika',
          { bubble: 'Oblaček', arrow: 'Puščica', ticket: 'Vstopnica', flag: 'Zastava' },
        ],
      },
    },
    sub: {
      name: 'Ime + slogan',
      opts: {
        kind: [
          'Postavitev',
          { below: 'Malo besedilo spodaj', line: 'Tanka črta vmes', side: 'Drug ob drugem' },
        ],
      },
    },
    skew: {
      name: 'Poševni trak',
      opts: {
        kind: ['Slog', { band: 'En trak', two: 'Dvobarvno', line: 'Ležeče in podčrtano' }],
      },
    },
  },

  fields: {
    food: 'Hrana in pijača',
    tech: 'Tehnologija',
    design: 'Oblikovanje',
    nature: 'Narava',
    business: 'Posel',
    education: 'Izobraževanje',
    health: 'Zdravje',
    media: 'Mediji',
    travel: 'Potovanja',
  },

  reasons: {
    unusable: 'v imenu ni uporabnih znakov',
    latinOnly: 'samo za latinico',
    noLight: 'tradicionalne in redke kitajske pismenke nimajo tanke različice',
    noPixel: 'v pikselski pisavi teh znakov ni',
    tooShort: 'ime je prekratko',
    needsOA: 'v imenu mora biti črka O ali A',
    upTo6: 'ime ima lahko največ 6 znakov',
    from4To12: 'ime mora imeti od 4 do 12 znakov, brez mešanja različnih abeced',
    atLeast3: 'ime mora imeti vsaj 3 znake',
    needsTagline: 'prikaže se, ko dodate slogan',
  },
};

export default sl;
