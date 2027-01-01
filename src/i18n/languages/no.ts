import type { Messages } from '../messages';

/** Norsk bokmål */
const no: Messages = {
  homeTitle: 'Logoly logogenerator: PornHub-stil og mer',
  homeDescription:
    'Skriv inn et navn og få ferdige logoer, fra PornHub-stil til enkel tekst. Endre skrifttype, farger og layout, og last deretter ned SVG, PDF eller PNG. Gratis og åpen kildekode.',

  home: 'Hjem',
  menu: 'Meny',
  allStyles: 'Alle stiler',
  favorites: 'Lagrede',
  save: 'Lagre',

  pageTitle: 'Skriv inn et navn og se logoen din',
  faqTitle: 'Spørsmål',
  faq: [
    [
      'Kan jeg bruke logoene kommersielt?',
      'Ja. Skrifttypene har åpen kildekode (OFL-, Apache- eller UFL-lisens), og ikonene kommer fra Lucide (ISC-lisens). Begge deler kan brukes kommersielt. Før du bruker en logo, må du sjekke at navnet og designet ikke er i konflikt med andres varemerker.',
    ],
    [
      'Blir navnet mitt sendt til en server?',
      'Nei. Logoene tegnes i nettleseren din, og de du lagrer, blir på denne enheten. Ekstra skrifttyper lastes ned fra Google når du ser på dem, uten at navnet ditt følger med. Google Analytics og Microsoft Clarity måler hvordan nettstedet brukes, uten noe av det du skriver inn.',
    ],
    [
      'Må jeg installere skrifttyper for å bruke SVG- eller PDF-filen?',
      'Nei. Teksten er allerede gjort om til kurver, så den ser lik ut overalt.',
    ],
  ],

  name: 'Navn',
  namePlaceholder: 'Merkevare, butikk eller prosjekt',
  sub: 'Slagord, valgfritt',
  subPlaceholder: 'For eksempel kaffe og brød',
  field: 'Bransje, valgfritt, for ikoner',
  anyField: 'Alle',
  again: 'Nye forslag',
  more: 'Vis flere',
  filterLabel: 'Filtrer etter stil',
  all: 'Alle',
  moreStyles: 'Flere stiler',
  searchStyles: 'Søk etter stil',
  noStyle: 'Fant ikke stilen.',
  styleGroups: {
    brand: 'Merkestiler',
    text: 'Bare tekst',
    shape: 'Blokker og rammer',
    mark: 'Ikoner og mønstre',
    hidden: 'Skjult akkurat nå',
  },
  missingNote: 'Utelatt fordi skrifttypene ikke har dem: {chars}.',
  noFavorites: 'Du har ikke lagret noe ennå. Trykk på hjertet på en logo du liker.',
  noMatch: 'Denne stilen passer ikke til navnet. Prøv en annen.',
  noUsableName: 'Navnet har ingen tegn som kan brukes. Prøv med bokstaver eller tall.',
  loadingFonts: 'Laster inn skrifttyper',
  loadedSize: ', {size} MB så langt',
  fontFailed: 'Skrifttypen ble ikke lastet inn. Last inn siden på nytt for å prøve igjen.',
  openCard: 'Tilpass: {style}',

  editor: 'Tilpass logoen',
  previous: 'Forrige',
  next: 'Neste',
  undo: 'Angre',
  reset: 'Nullstill',
  back: 'Tilbake',
  subShort: 'Slagord',
  font: 'Skrifttype',
  searchFonts: 'Søk etter skrifttyper',
  fontCategory: 'Skrifttypekategori',
  allFonts: 'Alle',
  recommendedFonts: 'Anbefalte',
  fontCategories: {
    sans: 'Uten seriffer',
    serif: 'Med seriffer',
    display: 'Display',
    hand: 'Håndskrift',
    mono: 'Fast bredde',
  },
  fontCount: { one: '{count} skrifttype', other: '{count} skrifttyper' },
  noFont:
    'Fant ingen skrifttyper. Prøv et annet søk. Skrifttypen kan også mangle et tegn i navnet ditt.',
  loadingLibrary: 'Laster inn flere skrifttyper…',
  libraryFailed: 'Flere skrifttyper kunne ikke lastes inn.',
  retry: 'Prøv igjen',
  italicFonts: 'Kursiv',
  slant: 'Rett eller kursiv',
  slants: { upright: 'Rett', italic: 'Kursiv' },
  weight: 'Vekt',
  weights: {
    100: 'Tynn',
    200: 'Ekstra lett',
    300: 'Lett',
    400: 'Normal',
    500: 'Medium',
    600: 'Halvfet',
    700: 'Fet',
    800: 'Ekstra fet',
    900: 'Ultrafet',
  },
  palette: 'Farger',
  paletteItem: 'Palett {number}',
  colors: {
    bg: 'Bakgrunn',
    fg: 'Tekst',
    ac: 'Aksentfarge',
    on: 'Tekst på aksentfarge',
    c1: 'Farge 1',
    c2: 'Farge 2',
    c3: 'Farge 3',
  },
  swapColors: 'Bytt om bakgrunn og tekst',
  colorCode: '{color}, fargekode',
  badColor: 'Skriv koden slik: #FF9900 eller #F90',
  lines: 'Navnet står på',
  lineCounts: { 1: 'Én linje', 2: 'To linjer' },
  icon: 'Ikon',
  iconCategory: 'Ikonkategori',
  allIcons: 'Alle ikoner',
  splitAt: 'Del etter tegn nr.',
  letterCase: 'Store og små bokstaver',
  cases: {
    as: 'Som skrevet',
    lower: 'små bokstaver',
    upper: 'STORE BOKSTAVER',
    title: 'Stor Forbokstav',
  },
  tracking: 'Bokstavavstand',
  size: 'Skriftstørrelse',
  flip: 'Snu teksten',
  flips: { none: 'Nei', h: 'Vannrett', v: 'Loddrett', r: '180°' },
  markLetters: 'Bokstaver i det lille ikonet',
  markCounts: { 1: 'Én', 2: 'To' },
  mockNav: 'Navigasjonslinje',
  mockTab: 'Nettleserfane',
  mockApp: 'Appikon',
  mockMono: 'Én farge',
  notFit: '«{name}» passer ikke til «{style}»: {why}.',
  fontMissing: 'Utelatt fordi skrifttypene ikke har dem: {chars}',
  lowContrast: 'To av fargene er svært like, så teksten kan være vanskelig å lese.',
  fontRetry: 'Skrifttypen ble ikke lastet inn.',

  exportSize: 'Størrelse',
  customSize: 'Egendefinert',
  width: 'Bredde',
  height: 'Høyde',
  sizeRange: 'Bredde og høyde må være hele tall fra {min} til {max}.',
  withBackground: 'Med bakgrunn',
  square: 'Kvadratisk',
  downloadKit: 'Last ned hele pakken',
  singleFile: 'Enkeltfil',
  downloadIcons: 'Alle ikoner',
  copySvg: 'Kopier SVG',
  working: 'Arbeider…',
  savedSvg: 'SVG er lastet ned.',
  savedPng: 'PNG er lastet ned.',
  savedGif: 'GIF er lastet ned.',
  savedPdf: 'PDF er lastet ned.',
  savedIco: 'favicon.ico er lastet ned.',
  savedIcons: 'Nettstedsikonene er lastet ned. README.txt viser hvordan du legger dem til.',
  copied: 'SVG er kopiert. Du kan lime den inn i Figma og lignende verktøy.',
  copyFailed: 'Nettleseren blokkerte kopieringen. Last ned filen i stedet.',
  saveFailed: 'Filen ble ikke lagret. Prøv igjen, eller bruk «Kopier SVG».',
  packing: 'Pakker {step}/{total}…',
  savedKit: 'Hele pakken er lastet ned. README.txt forklarer hver fil.',
  // README.txt i pakken
  kit: {
    fileName: 'README.txt',
    title: 'Logofiler: {name}',
    style: 'Stil: {style}',
    font: 'Skrifttype: {font} ({license}, gratis til kommersiell bruk)',
    icons: 'Ikoner: Lucide (ISC-lisens, gratis til kommersiell bruk)',
    colors: 'Farger',
    logoFolder:
      'Mappen logo: SVG- og PDF-filene er vektorfiler og er skarpe i alle størrelser, så bruk dem til design og trykk. PNG-filene er 2048 piksler på den lengste siden.',
    withBackground: 'originalen med bakgrunn',
    onLight: 'gjennomsiktig, for lyse bakgrunner',
    onDark: 'gjennomsiktig, for mørke bakgrunner',
    // legges til etter onLight eller onDark
    adjusted: ' (tekstfargen er tilpasset)',
    oneColor: 'én farge, til stempler, gravering og vannmerker',
    socialFolder:
      'Mappen social: profilbilde (avatar-800), kvadratisk bilde og lenkebilde (1200x630).',
    iconFolder:
      'Mappen icon: ikoner til nettsteder og apper. app-icon-1024 har skarpe hjørner fordi appbutikkene runder dem av selv.',
    siteRoot: 'Legg disse filene i rotmappen på nettstedet ditt:',
    siteHead: 'Legg til disse linjene i <head>:',
    trademark:
      'Før du bruker logoen, må du sjekke at navnet og designet ikke er i konflikt med andres varemerker.',
  },

  toasts: {
    favoriteRemoved: 'Fjernet fra lagrede.',
    favoriteUpdated: 'Den lagrede logoen er oppdatert.',
    changesKept: 'Endringene dine blir på veggen. Trykk på hjertet for å lagre dem.',
  },

  notAffiliated: 'Logoly har ingen tilknytning til Pornhub, YouTube, iQIYI, Youku eller Picas.',
  source: 'Kildekode',
  notFoundTitle: 'Fant ikke siden',
  backHome: 'Gå til forsiden',
  crashTitle: 'Noe gikk galt',
  crashText:
    'Det hjelper som regel å laste inn siden på nytt. Hvis det fortsetter, si gjerne fra på GitHub.',

  language: 'Språk',
  chooseLanguage: 'Velg språk',
  searchLanguages: 'Søk etter språk',
  noLanguage: 'Fant ikke språket.',
  close: 'Lukk',

  stats: {
    title: 'Besøksstatistikk',
    text: 'Kan vi bruke Google Analytics og Microsoft Clarity for å se hvordan nettstedet brukes? De setter informasjonskapsler og registrerer åpnede sider, klikk og rulling, men ikke navnene eller logoene dine. Hvis du avslår, fungerer alt likevel.',
    agree: 'Godta',
    decline: 'Avslå',
    choice: 'Valg om informasjonskapsler',
  },

  // Siden for hver stil
  makeTitle: 'Logogenerator: {style}',
  makeDescription:
    'Skriv inn et navn og se det i stilen «{style}» med en gang. Endre skrifttype, farger og layout, og last deretter ned SVG, PDF eller PNG. Gratis, også til kommersiell bruk.',
  pornhubDescription:
    'Sett dine egne ord inn i en logo i PornHub-stil, side om side eller over hverandre. Endre farger og skrifttype, og last ned PNG, SVG eller PDF til et meme, en strøm eller et lysbilde. Gratis og uten tilknytning til Pornhub.',
  makeOne: 'Lag en logo',

  // Lenker i bunnteksten
  pages: {
    about: 'Om',
    contact: 'Kontakt',
    privacy: 'Personvern',
    terms: 'Vilkår',
    licenses: 'Lisenser for skrifttyper og ikoner',
  },
  updated: 'Sist oppdatert: {date}',
  translated:
    'Dette er en oversettelse. Hvis den avviker fra den [engelske versjonen]({english}), gjelder den engelske versjonen.',

  styles: {
    pornhub: {
      name: 'PornHub-stil',
      opts: {
        lay: ['Layout', { h: 'Side om side', v: 'Under hverandre' }],
        side: ['Plassering av blokken', { last: 'Siste halvdel', first: 'Første halvdel' }],
      },
    },
    youtube: {
      name: 'YouTube-stil',
      opts: {
        lay: ['Layout', { h: 'Side om side', v: 'Under hverandre' }],
        side: ['Plassering av blokken', { last: 'Siste halvdel', first: 'Første halvdel' }],
      },
    },
    iqiyi: {
      name: 'iQIYI-stil',
      opts: {
        gap: [
          'Åpning i rammen',
          { side: 'Venstre og høyre', corner: 'To hjørner', none: 'Lukket' },
        ],
      },
    },
    youku: {
      name: 'Youku-stil',
      opts: {
        lay: ['Layout', { h: 'Side om side', v: 'Under hverandre' }],
      },
    },
    picas: {
      name: 'Picas-stil',
      opts: {
        slant: ['Rett eller kursiv', { it: 'Kursiv', up: 'Rett' }],
      },
    },
    play: {
      name: 'Trefarget avspillingsknapp',
      opts: {
        cut: ['Form', { v: 'Loddrette snitt', h: 'Vannrette snitt', step: 'Tre piler' }],
        lay: ['Layout', { h: 'Side om side', v: 'Under hverandre' }],
        txt: ['Navn', { yes: 'Vis', no: 'Bare avspillingsknapp' }],
      },
    },
    heart: {
      name: 'Bokstavhjerte',
      opts: {
        kind: ['Bokstaver', { tile: 'På fliser', bare: 'Uten fliser' }],
        n: ['Antall', { 5: 'Færre', 7: 'Flere' }],
        txt: ['Navn', { no: 'Bare hjerte', yes: 'Vis' }],
      },
    },
    block: {
      name: 'Fargeblokk',
      opts: {
        side: ['Plassering av blokken', { last: 'Siste halvdel', first: 'Første halvdel' }],
        r: ['Form på blokken', { round: 'Avrundet', square: 'Kantet', pill: 'Pille' }],
      },
    },
    word: { name: 'Ordmerke' },
    icon: {
      name: 'Ikon + tekst',
      opts: {
        lay: ['Layout', { h: 'Side om side', v: 'Under hverandre' }],
        base: ['Ikonstil', { none: 'Strek', color: 'Farget strek', fill: 'På flis' }],
      },
    },
    badge: {
      name: 'Initialemblem',
      opts: {
        shape: ['Form', { round: 'Avrundet', circle: 'Sirkel', square: 'Kvadrat', drop: 'Dråpe' }],
        n: ['Bokstaver', { 1: 'Én', 2: 'To' }],
      },
    },
    accent: {
      name: 'Farget detalj',
      opts: {
        kind: [
          'Detalj',
          {
            dot: 'Prikk til slutt',
            under: 'Understreking',
            letter: 'Én farget bokstav',
            top: 'Prikk øverst',
          },
        ],
      },
    },
    frame: {
      name: 'Ramme',
      opts: {
        kind: ['Ramme', { line: 'Én linje', two: 'To linjer', pill: 'Delt pille' }],
        sw: ['Strek', { thin: 'Tynn', bold: 'Tykk' }],
      },
    },
    code: {
      name: 'Kodetegn',
      opts: {
        kind: [
          'Tegn',
          { tag: 'Tagg </>', bracket: 'Hakeparenteser', path: 'Bane ~/', prompt: 'Terminal' },
        ],
      },
    },
    swap: {
      name: 'Bokstav som form',
      opts: {
        kind: [
          'Form',
          {
            solid: 'Fylt sirkel',
            half: 'Tofarget sirkel',
            target: 'Ring og prikk',
            moon: 'Halvmåne',
          },
        ],
      },
    },
    tiles: {
      name: 'Bokstavfliser',
      opts: {
        shape: ['Flis', { square: 'Kvadrat', round: 'Avrundet', circle: 'Sirkel' }],
        col: ['Farge', { one: 'Én farge', alt: 'Vekslende' }],
      },
    },
    weight: {
      name: 'Fet og lett',
      opts: { order: ['Rekkefølge', { bold: 'Fet først', thin: 'Lett først' }] },
    },
    split: {
      name: 'Tofarget snitt',
      opts: {
        dir: ['Retning', { v: 'Venstre / høyre', h: 'Topp / bunn', d: 'Diagonalt' }],
      },
    },
    slice: {
      name: 'Kuttede bokstaver',
      opts: { kind: ['Kutt', { shift: 'Forskjøvet', gap: 'Smal glipe', diag: 'Diagonalt' }] },
    },
    overlap: {
      name: 'Overlappende farger',
      opts: { ov: ['Overlapp', { '.13': 'Mindre', '.22': 'Mer' }] },
    },
    pixel: {
      name: 'Piksel',
      opts: { cur: ['Markør', { none: 'Ingen', under: 'Understrek', block: 'Blokk' }] },
    },
    stack: {
      name: 'Bokstavrutenett',
      opts: {
        base: ['Bakgrunnsblokk', { none: 'Av', fill: 'På' }],
        col: ['Farge', { one: 'Én farge', alt: 'Vekslende rader' }],
      },
    },
    combo: {
      name: 'Emblem + navn',
      opts: {
        shape: [
          'Form på emblemet',
          { round: 'Avrundet', circle: 'Sirkel', square: 'Kvadrat', drop: 'Dråpe' },
        ],
        n: ['Bokstaver i emblemet', { 1: 'Én', 2: 'To' }],
      },
    },
    pattern: {
      name: 'Navnemønster',
      opts: {
        kind: ['Mønster', { sq: 'Kvadrater', dot: 'Prikker', arc: 'Kvartsirkler' }],
        v: ['Variant', { 1: 'Nr. 1', 2: 'Nr. 2', 3: 'Nr. 3', 4: 'Nr. 4' }],
        txt: ['Navn', { yes: 'Vis', no: 'Bare mønster' }],
      },
    },
    stripe: {
      name: 'Striper',
      opts: {
        dir: ['Retning', { h: 'Vannrett', d: 'Diagonalt' }],
        n: ['Tetthet', { 7: 'Fin', 5: 'Grov' }],
      },
    },
    hop: {
      name: 'Hoppende bokstaver',
      opts: { kind: ['Bevegelse', { updown: 'Opp og ned', arch: 'Bue', tilt: 'På skrå' }] },
    },
    shadow: {
      name: 'Hard skygge',
      opts: { kind: ['Skygge', { box: 'Boks', text: 'Tekst', pill: 'Pille' }] },
    },
    ring: {
      name: 'Tekst i sirkel',
      opts: {
        mid: ['Midten', { icon: 'Ikon', letter: 'Initial', none: 'Tom' }],
        dot: ['Skilleprikker', { yes: 'På', no: 'Av' }],
      },
    },
    crop: {
      name: 'Beskåret kant',
      opts: { kind: ['Kant', { bottom: 'Bunn', top: 'Topp', side: 'Sider' }] },
    },
    tag: {
      name: 'Formet etikett',
      opts: {
        shape: ['Form', { bubble: 'Snakkeboble', arrow: 'Pil', ticket: 'Billett', flag: 'Flagg' }],
      },
    },
    sub: {
      name: 'Navn + slagord',
      opts: {
        kind: [
          'Layout',
          { below: 'Liten tekst under', line: 'Tynn linje imellom', side: 'Side om side' },
        ],
      },
    },
    skew: {
      name: 'Skrått bånd',
      opts: {
        kind: ['Stil', { band: 'Ett bånd', two: 'Tofarget', line: 'Kursiv med understreking' }],
      },
    },
  },

  // Ikonkategorier
  fields: {
    food: 'Mat og drikke',
    tech: 'Teknologi',
    design: 'Design',
    nature: 'Natur',
    business: 'Næringsliv',
    education: 'Utdanning',
    health: 'Helse',
    media: 'Medier',
    travel: 'Reise',
  },

  reasons: {
    unusable: 'navnet har ingen tegn som kan brukes',
    latinOnly: 'bare latinske bokstaver',
    noLight: 'tradisjonelle og sjeldne tegn finnes ikke i lett vekt',
    noPixel: 'pikselskriften mangler disse tegnene',
    tooShort: 'navnet er for kort',
    needsOA: 'navnet må inneholde en O eller en A',
    upTo6: 'navnet kan ha høyst 6 tegn',
    from4To12: 'navnet må ha 4 til 12 tegn og kan ikke blande skriftsystemer',
    atLeast3: 'navnet må ha minst 3 tegn',
    needsTagline: 'legg til et slagord for å se den',
  },
};

export default no;
