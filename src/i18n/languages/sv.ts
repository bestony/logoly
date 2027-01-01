import type { Messages } from '../messages';

/** Svenska */
const sv: Messages = {
  homeTitle: 'Logoly logotypgenerator: PornHub-stil och mer',
  homeDescription:
    'Skriv ett namn och få färdiga logotyper, från PornHub-stil till enkel text. Ändra typsnitt, färger och layout och ladda sedan ner SVG, PDF eller PNG. Gratis och öppen källkod.',

  home: 'Startsida',
  menu: 'Meny',
  allStyles: 'Alla stilar',
  favorites: 'Sparade',
  save: 'Spara',

  pageTitle: 'Skriv ett namn och se din logotyp',
  faqTitle: 'Frågor',
  faq: [
    [
      'Får jag använda logotyperna kommersiellt?',
      'Ja. Typsnitten har öppen källkod (OFL-, Apache- eller UFL-licens) och ikonerna kommer från Lucide (ISC-licens). Båda får användas kommersiellt. Innan du använder en logotyp ska du kontrollera att namnet och designen inte krockar med någon annans varumärke.',
    ],
    [
      'Skickas mitt namn till en server?',
      'Nej. Logotyperna ritas i din webbläsare och de du sparar stannar på den här enheten. Extra typsnitt laddas ner från Google när du visar dem, utan att ditt namn följer med. Google Analytics och Microsoft Clarity mäter hur webbplatsen används, utan något av det du skriver.',
    ],
    [
      'Måste jag installera typsnitt för att använda SVG- eller PDF-filen?',
      'Nej. Texten är redan omvandlad till kurvor, så den ser likadan ut överallt.',
    ],
  ],

  name: 'Namn',
  namePlaceholder: 'Varumärke, butik eller projekt',
  sub: 'Slogan, valfritt',
  subPlaceholder: 'Till exempel kaffe och bröd',
  field: 'Bransch, valfritt, för ikoner',
  anyField: 'Alla',
  again: 'Nya förslag',
  more: 'Visa fler',
  filterLabel: 'Filtrera efter stil',
  all: 'Alla',
  moreStyles: 'Fler stilar',
  searchStyles: 'Sök stil',
  noStyle: 'Ingen stil hittades.',
  styleGroups: {
    brand: 'Varumärkesstilar',
    text: 'Bara text',
    shape: 'Block och ramar',
    mark: 'Ikoner och mönster',
    hidden: 'Dolda just nu',
  },
  missingNote: 'Borttagna eftersom de saknas i typsnitten: {chars}.',
  noFavorites: 'Du har inte sparat något än. Tryck på hjärtat på en logotyp du gillar.',
  noMatch: 'Den här stilen passar inte namnet. Prova en annan.',
  noUsableName: 'Namnet har inga tecken som går att använda. Prova med bokstäver eller siffror.',
  loadingFonts: 'Läser in typsnitt',
  loadedSize: ', {size} MB hittills',
  fontFailed: 'Typsnittet kunde inte läsas in. Ladda om sidan för att försöka igen.',
  openCard: 'Anpassa: {style}',

  editor: 'Anpassa logotypen',
  previous: 'Föregående',
  next: 'Nästa',
  undo: 'Ångra',
  reset: 'Återställ',
  back: 'Tillbaka',
  subShort: 'Slogan',
  font: 'Typsnitt',
  searchFonts: 'Sök typsnitt',
  fontCategory: 'Typsnittskategori',
  allFonts: 'Alla',
  recommendedFonts: 'Rekommenderade',
  fontCategories: {
    sans: 'Sanserif',
    serif: 'Serif',
    display: 'Display',
    hand: 'Handskrift',
    mono: 'Fast bredd',
  },
  fontCount: { one: '{count} typsnitt', other: '{count} typsnitt' },
  noFont:
    'Inga typsnitt hittades. Prova en annan sökning. Typsnittet kan också sakna något tecken i ditt namn.',
  loadingLibrary: 'Läser in fler typsnitt…',
  libraryFailed: 'Det gick inte att läsa in fler typsnitt.',
  retry: 'Försök igen',
  italicFonts: 'Kursiv',
  slant: 'Rak eller kursiv',
  slants: { upright: 'Rak', italic: 'Kursiv' },
  weight: 'Vikt',
  weights: {
    100: 'Tunn',
    200: 'Extra lätt',
    300: 'Lätt',
    400: 'Normal',
    500: 'Medium',
    600: 'Halvfet',
    700: 'Fet',
    800: 'Extra fet',
    900: 'Ultrafet',
  },
  palette: 'Färger',
  paletteItem: 'Palett {number}',
  colors: {
    bg: 'Bakgrund',
    fg: 'Text',
    ac: 'Accentfärg',
    on: 'Text på accentfärg',
    c1: 'Färg 1',
    c2: 'Färg 2',
    c3: 'Färg 3',
  },
  swapColors: 'Byt plats på bakgrund och text',
  colorCode: '{color}, färgkod',
  badColor: 'Skriv koden så här: #FF9900 eller #F90',
  lines: 'Namnet på',
  lineCounts: { 1: 'En rad', 2: 'Två rader' },
  icon: 'Ikon',
  iconCategory: 'Ikonkategori',
  allIcons: 'Alla ikoner',
  splitAt: 'Dela efter tecken nr',
  letterCase: 'Stora och små bokstäver',
  cases: {
    as: 'Som du skrev',
    lower: 'små bokstäver',
    upper: 'STORA BOKSTÄVER',
    title: 'Stor Begynnelsebokstav',
  },
  tracking: 'Teckenavstånd',
  size: 'Teckenstorlek',
  flip: 'Vänd texten',
  flips: { none: 'Nej', h: 'Vågrätt', v: 'Lodrätt', r: '180°' },
  markLetters: 'Bokstäver i den lilla ikonen',
  markCounts: { 1: 'En', 2: 'Två' },
  mockNav: 'Navigeringsfält',
  mockTab: 'Webbläsarflik',
  mockApp: 'Appikon',
  mockMono: 'En färg',
  notFit: '”{name}” passar inte med ”{style}”: {why}.',
  fontMissing: 'Borttagna eftersom de saknas i typsnitten: {chars}',
  lowContrast: 'Två av färgerna är väldigt lika, så texten kan bli svår att läsa.',
  fontRetry: 'Typsnittet kunde inte läsas in.',

  exportSize: 'Storlek',
  customSize: 'Anpassad',
  width: 'Bredd',
  height: 'Höjd',
  sizeRange: 'Bredd och höjd måste vara heltal från {min} till {max}.',
  withBackground: 'Med bakgrund',
  square: 'Kvadratisk',
  downloadKit: 'Ladda ner paketet',
  singleFile: 'Enskild fil',
  downloadIcons: 'Alla webbikoner',
  copySvg: 'Kopiera SVG',
  working: 'Arbetar…',
  savedSvg: 'SVG har laddats ner.',
  savedPng: 'PNG har laddats ner.',
  savedGif: 'GIF har laddats ner.',
  savedPdf: 'PDF har laddats ner.',
  savedIco: 'favicon.ico har laddats ner.',
  savedIcons: 'Webbplatsikonerna har laddats ner. README.txt visar hur du lägger till dem.',
  copied: 'SVG har kopierats. Du kan klistra in den i Figma och liknande verktyg.',
  copyFailed: 'Webbläsaren blockerade kopieringen. Ladda ner filen i stället.',
  saveFailed: 'Filen sparades inte. Försök igen eller använd ”Kopiera SVG”.',
  packing: 'Packar {step}/{total}…',
  savedKit: 'Hela paketet har laddats ner. README.txt förklarar varje fil.',
  // README.txt i paketet
  kit: {
    fileName: 'README.txt',
    title: 'Logotypfiler: {name}',
    style: 'Stil: {style}',
    font: 'Typsnitt: {font} ({license}, gratis för kommersiell användning)',
    icons: 'Ikoner: Lucide (ISC-licens, gratis för kommersiell användning)',
    colors: 'Färger',
    logoFolder:
      'Mappen logo: SVG- och PDF-filerna är vektorfiler och är skarpa i alla storlekar, så använd dem för design och tryck. PNG-filerna är 2048 pixlar på långsidan.',
    withBackground: 'originalet med bakgrund',
    onLight: 'transparent, för ljusa bakgrunder',
    onDark: 'transparent, för mörka bakgrunder',
    // läggs till efter onLight eller onDark
    adjusted: ' (textfärgen är anpassad)',
    oneColor: 'en färg, för stämplar, gravyr och vattenstämplar',
    socialFolder:
      'Mappen social: profilbild (avatar-800), kvadratisk bild och länkbild (1200x630).',
    iconFolder:
      'Mappen icon: ikoner för webbplatser och appar. app-icon-1024 har raka hörn eftersom appbutikerna rundar dem själva.',
    siteRoot: 'Lägg de här filerna i rotmappen på din webbplats:',
    siteHead: 'Lägg till de här raderna i <head>:',
    trademark:
      'Innan du använder logotypen ska du kontrollera att namnet och designen inte krockar med någon annans varumärke.',
  },

  toasts: {
    favoriteRemoved: 'Borttagen från sparade.',
    favoriteUpdated: 'Den sparade logotypen har uppdaterats.',
    changesKept: 'Dina ändringar finns kvar på väggen. Tryck på hjärtat för att spara dem.',
  },

  notAffiliated: 'Logoly har ingen koppling till Pornhub, YouTube, iQIYI, Youku eller Picas.',
  source: 'Källkod',
  notFoundTitle: 'Sidan hittades inte',
  backHome: 'Gå till startsidan',
  crashTitle: 'Något gick fel',
  crashText:
    'Det brukar hjälpa att ladda om sidan. Om felet återkommer får du gärna berätta det för oss på GitHub.',

  language: 'Språk',
  chooseLanguage: 'Välj språk',
  searchLanguages: 'Sök språk',
  noLanguage: 'Inget språk hittades.',
  close: 'Stäng',

  stats: {
    title: 'Besöksstatistik',
    text: 'Får vi använda Google Analytics och Microsoft Clarity för att se hur webbplatsen används? De sätter cookies och registrerar öppnade sidor, klick och rullning, men inte dina namn eller logotyper. Om du nekar fungerar allt ändå.',
    agree: 'Godkänn',
    decline: 'Neka',
    choice: 'Cookieval',
  },

  // Sidan för varje stil
  makeTitle: 'Logotypgenerator: {style}',
  makeDescription:
    'Skriv ett namn och se det direkt i stilen ”{style}”. Ändra typsnitt, färger och layout och ladda sedan ner SVG, PDF eller PNG. Gratis, även för kommersiell användning.',
  pornhubDescription:
    'Sätt dina egna ord i en logotyp i PornHub-stil, sida vid sida eller staplat. Ändra färger och typsnitt och ladda ner PNG, SVG eller PDF till ett meme, en stream eller en bild i en presentation. Gratis och utan koppling till Pornhub.',
  makeOne: 'Skapa en logotyp',

  // Länkar i sidfoten
  pages: {
    about: 'Om',
    contact: 'Kontakt',
    privacy: 'Integritet',
    terms: 'Villkor',
    licenses: 'Licenser för typsnitt och ikoner',
  },
  updated: 'Senast uppdaterad: {date}',
  translated:
    'Det här är en översättning. Om den skiljer sig från den [engelska versionen]({english}) gäller den engelska versionen.',

  styles: {
    pornhub: {
      name: 'PornHub-stil',
      opts: {
        lay: ['Layout', { h: 'Sida vid sida', v: 'Under varandra' }],
        side: ['Blockets placering', { last: 'Andra halvan', first: 'Första halvan' }],
      },
    },
    youtube: {
      name: 'YouTube-stil',
      opts: {
        lay: ['Layout', { h: 'Sida vid sida', v: 'Under varandra' }],
        side: ['Blockets placering', { last: 'Andra halvan', first: 'Första halvan' }],
      },
    },
    iqiyi: {
      name: 'iQIYI-stil',
      opts: {
        gap: ['Öppning i ramen', { side: 'Vänster och höger', corner: 'Två hörn', none: 'Stängd' }],
      },
    },
    youku: {
      name: 'Youku-stil',
      opts: {
        lay: ['Layout', { h: 'Sida vid sida', v: 'Under varandra' }],
      },
    },
    picas: {
      name: 'Picas-stil',
      opts: {
        slant: ['Rak eller kursiv', { it: 'Kursiv', up: 'Rak' }],
      },
    },
    play: {
      name: 'Trefärgad uppspelningsknapp',
      opts: {
        cut: ['Form', { v: 'Lodräta snitt', h: 'Vågräta snitt', step: 'Tre pilar' }],
        lay: ['Layout', { h: 'Sida vid sida', v: 'Under varandra' }],
        txt: ['Namn', { yes: 'Visa', no: 'Bara uppspelningsknapp' }],
      },
    },
    heart: {
      name: 'Bokstavshjärta',
      opts: {
        kind: ['Bokstäver', { tile: 'På brickor', bare: 'Utan brickor' }],
        n: ['Antal', { 5: 'Färre', 7: 'Fler' }],
        txt: ['Namn', { no: 'Bara hjärta', yes: 'Visa' }],
      },
    },
    block: {
      name: 'Färgblock',
      opts: {
        side: ['Blockets placering', { last: 'Andra halvan', first: 'Första halvan' }],
        r: ['Blockets form', { round: 'Rundad', square: 'Kantig', pill: 'Piller' }],
      },
    },
    word: { name: 'Ordbild' },
    icon: {
      name: 'Ikon + text',
      opts: {
        lay: ['Layout', { h: 'Sida vid sida', v: 'Under varandra' }],
        base: ['Ikonstil', { none: 'Linje', color: 'Färgad linje', fill: 'På bricka' }],
      },
    },
    badge: {
      name: 'Initialemblem',
      opts: {
        shape: ['Form', { round: 'Rundad', circle: 'Cirkel', square: 'Kvadrat', drop: 'Droppe' }],
        n: ['Bokstäver', { 1: 'En', 2: 'Två' }],
      },
    },
    accent: {
      name: 'Färgad detalj',
      opts: {
        kind: [
          'Detalj',
          {
            dot: 'Punkt på slutet',
            under: 'Understrykning',
            letter: 'En färgad bokstav',
            top: 'Punkt upptill',
          },
        ],
      },
    },
    frame: {
      name: 'Ram',
      opts: {
        kind: ['Ram', { line: 'En rad', two: 'Två rader', pill: 'Delat piller' }],
        sw: ['Linje', { thin: 'Tunn', bold: 'Tjock' }],
      },
    },
    code: {
      name: 'Kodtecken',
      opts: {
        kind: [
          'Tecken',
          { tag: 'Tagg </>', bracket: 'Hakparenteser', path: 'Sökväg ~/', prompt: 'Terminal' },
        ],
      },
    },
    swap: {
      name: 'Bokstav som form',
      opts: {
        kind: [
          'Form',
          {
            solid: 'Fylld cirkel',
            half: 'Tvåfärgad cirkel',
            target: 'Ring och punkt',
            moon: 'Månskära',
          },
        ],
      },
    },
    tiles: {
      name: 'Bokstavsbrickor',
      opts: {
        shape: ['Bricka', { square: 'Kvadrat', round: 'Rundad', circle: 'Cirkel' }],
        col: ['Färg', { one: 'En färg', alt: 'Växlande' }],
      },
    },
    weight: {
      name: 'Fet och lätt',
      opts: { order: ['Ordning', { bold: 'Fet först', thin: 'Lätt först' }] },
    },
    split: {
      name: 'Tvåfärgat snitt',
      opts: {
        dir: ['Riktning', { v: 'Vänster / höger', h: 'Upptill / nedtill', d: 'Diagonalt' }],
      },
    },
    slice: {
      name: 'Skurna bokstäver',
      opts: { kind: ['Snitt', { shift: 'Förskjutet', gap: 'Smal springa', diag: 'Diagonalt' }] },
    },
    overlap: {
      name: 'Överlappande färger',
      opts: { ov: ['Överlapp', { '.13': 'Mindre', '.22': 'Mer' }] },
    },
    pixel: {
      name: 'Pixel',
      opts: { cur: ['Markör', { none: 'Ingen', under: 'Understreck', block: 'Block' }] },
    },
    stack: {
      name: 'Bokstavsrutnät',
      opts: {
        base: ['Bakgrundsblock', { none: 'Av', fill: 'På' }],
        col: ['Färg', { one: 'En färg', alt: 'Växlande rader' }],
      },
    },
    combo: {
      name: 'Emblem + namn',
      opts: {
        shape: [
          'Emblemets form',
          { round: 'Rundad', circle: 'Cirkel', square: 'Kvadrat', drop: 'Droppe' },
        ],
        n: ['Bokstäver i emblemet', { 1: 'En', 2: 'Två' }],
      },
    },
    pattern: {
      name: 'Namnmönster',
      opts: {
        kind: ['Mönster', { sq: 'Kvadrater', dot: 'Prickar', arc: 'Kvartscirklar' }],
        v: ['Variant', { 1: 'Nr 1', 2: 'Nr 2', 3: 'Nr 3', 4: 'Nr 4' }],
        txt: ['Namn', { yes: 'Visa', no: 'Bara mönster' }],
      },
    },
    stripe: {
      name: 'Ränder',
      opts: {
        dir: ['Riktning', { h: 'Vågrätt', d: 'Diagonalt' }],
        n: ['Täthet', { 7: 'Fin', 5: 'Grov' }],
      },
    },
    hop: {
      name: 'Hoppande bokstäver',
      opts: { kind: ['Rörelse', { updown: 'Upp och ner', arch: 'Båge', tilt: 'På sned' }] },
    },
    shadow: {
      name: 'Hård skugga',
      opts: { kind: ['Skugga', { box: 'Ruta', text: 'Text', pill: 'Piller' }] },
    },
    ring: {
      name: 'Text i cirkel',
      opts: {
        mid: ['Mitten', { icon: 'Ikon', letter: 'Initial', none: 'Tom' }],
        dot: ['Avskiljande punkter', { yes: 'På', no: 'Av' }],
      },
    },
    crop: {
      name: 'Beskuren kant',
      opts: { kind: ['Kant', { bottom: 'Nedtill', top: 'Upptill', side: 'Sidorna' }] },
    },
    tag: {
      name: 'Formad etikett',
      opts: {
        shape: ['Form', { bubble: 'Pratbubbla', arrow: 'Pil', ticket: 'Biljett', flag: 'Flagga' }],
      },
    },
    sub: {
      name: 'Namn + slogan',
      opts: {
        kind: [
          'Layout',
          { below: 'Liten text under', line: 'Tunn linje emellan', side: 'Sida vid sida' },
        ],
      },
    },
    skew: {
      name: 'Snett band',
      opts: {
        kind: ['Stil', { band: 'Ett band', two: 'Tvåfärgat', line: 'Kursiv med understrykning' }],
      },
    },
  },

  // Ikonkategorier
  fields: {
    food: 'Mat och dryck',
    tech: 'Teknik',
    design: 'Design',
    nature: 'Natur',
    business: 'Företag',
    education: 'Utbildning',
    health: 'Hälsa',
    media: 'Media',
    travel: 'Resor',
  },

  reasons: {
    unusable: 'namnet har inga tecken som går att använda',
    latinOnly: 'endast latinska bokstäver',
    noLight: 'traditionella och ovanliga tecken saknar lätt vikt',
    noPixel: 'pixeltypsnittet saknar de här tecknen',
    tooShort: 'namnet är för kort',
    needsOA: 'namnet måste innehålla ett O eller ett A',
    upTo6: 'namnet får ha högst 6 tecken',
    from4To12: 'namnet måste ha 4 till 12 tecken och får inte blanda skriftsystem',
    atLeast3: 'namnet måste ha minst 3 tecken',
    needsTagline: 'lägg till en slogan för att se den',
  },
};

export default sv;
