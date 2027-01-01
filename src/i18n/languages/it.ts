import type { Messages } from '../messages';

/** Italiano */
const it: Messages = {
  homeTitle: 'Logoly, generatore di loghi: stile PornHub e altri',
  homeDescription:
    'Scrivi un nome e ottieni loghi finiti, dallo stile PornHub alla scritta minimalista. Cambia font, colori e disposizione, poi scarica SVG, PDF o PNG. Gratuito e open source.',

  home: 'Home',
  menu: 'Menu',
  allStyles: 'Tutti gli stili',
  favorites: 'Salvati',
  save: 'Salva',

  pageTitle: 'Scrivi un nome, guarda il tuo logo',
  faqTitle: 'Domande frequenti',
  faq: [
    [
      'Posso usare i loghi per scopi commerciali?',
      'Sì. I font sono open source (licenza OFL, Apache o UFL) e le icone sono di Lucide (licenza ISC): tutte queste licenze consentono l’uso commerciale. Prima di usare un logo, verifica che il nome e il design non siano in conflitto con il marchio di qualcun altro.',
    ],
    [
      'Il mio nome viene inviato a un server?',
      'No. I loghi vengono disegnati nel tuo browser e quelli salvati restano su questo dispositivo. I font aggiuntivi vengono scaricati da Google quando li visualizzi, senza inviare il tuo nome. Google Analytics e Microsoft Clarity misurano come viene usato il sito, senza includere nulla di ciò che scrivi.',
    ],
    [
      'Devo installare dei font per usare l’SVG o il PDF?',
      'No. Il testo è già convertito in tracciati, quindi ha lo stesso aspetto ovunque.',
    ],
  ],

  name: 'Nome',
  namePlaceholder: 'Marchio, negozio o progetto',
  sub: 'Slogan, facoltativo',
  subPlaceholder: 'Ad esempio caffè e pane',
  field: 'Settore, facoltativo, per le icone',
  anyField: 'Qualsiasi',
  again: 'Rigenera',
  more: 'Mostra altri',
  filterLabel: 'Filtra per stile',
  all: 'Tutti',
  moreStyles: 'Altri stili',
  searchStyles: 'Cerca uno stile',
  noStyle: 'Nessuno stile trovato.',
  styleGroups: {
    brand: 'Stili di marchi',
    text: 'Solo testo',
    shape: 'Blocchi e cornici',
    mark: 'Icone e motivi',
    hidden: 'Nascosti per ora',
  },
  missingNote: 'Omessi perché non presenti nei font: {chars}.',
  noFavorites: 'Non hai ancora salvato nulla. Tocca il cuore su un logo che ti piace.',
  noMatch: 'Questo stile non è adatto al nome. Provane un altro.',
  noUsableName: 'Questo nome non contiene caratteri utilizzabili. Prova con lettere o numeri.',
  loadingFonts: 'Caricamento dei font',
  loadedSize: ', {size} MB finora',
  fontFailed: 'Il font non è stato caricato. Ricarica la pagina per riprovare.',
  openCard: 'Modifica: {style}',

  editor: 'Modifica logo',
  previous: 'Precedente',
  next: 'Successivo',
  undo: 'Annulla',
  reset: 'Reimposta',
  back: 'Indietro',
  subShort: 'Slogan',
  font: 'Font',
  searchFonts: 'Cerca font',
  fontCategory: 'Categoria di font',
  allFonts: 'Tutti',
  recommendedFonts: 'Consigliati',
  fontCategories: {
    sans: 'Senza grazie',
    serif: 'Con grazie',
    display: 'Decorativi',
    hand: 'Scrittura a mano',
    mono: 'Monospazio',
  },
  fontCount: { one: '{count} font', many: '{count} di font', other: '{count} font' },
  noFont:
    'Nessun font trovato. Prova un altro nome; è anche possibile che al font manchi un carattere del tuo testo.',
  loadingLibrary: 'Caricamento di altri font…',
  libraryFailed: 'Impossibile caricare altri font.',
  retry: 'Riprova',
  italicFonts: 'Corsivi',
  slant: 'Tondo o corsivo',
  slants: { upright: 'Tondo', italic: 'Corsivo' },
  weight: 'Spessore',
  weights: {
    100: 'Sottile',
    200: 'Extra leggero',
    300: 'Leggero',
    400: 'Normale',
    500: 'Medio',
    600: 'Semigrassetto',
    700: 'Grassetto',
    800: 'Extra grassetto',
    900: 'Nero',
  },
  palette: 'Colori',
  paletteItem: 'Palette {number}',
  colors: {
    bg: 'Sfondo',
    fg: 'Testo',
    ac: 'Accento',
    on: 'Testo su accento',
    c1: 'Colore 1',
    c2: 'Colore 2',
    c3: 'Colore 3',
  },
  swapColors: 'Inverti sfondo e testo',
  colorCode: '{color}, codice colore',
  badColor: 'Scrivi il codice così: #FF9900 o #F90',
  lines: 'Nome su',
  lineCounts: { 1: 'Una riga', 2: 'Due righe' },
  icon: 'Icona',
  iconCategory: 'Categoria di icone',
  allIcons: 'Tutte le icone',
  splitAt: 'Dividi dopo il carattere',
  letterCase: 'Maiuscole e minuscole',
  cases: {
    as: 'Come scritto',
    lower: 'minuscole',
    upper: 'MAIUSCOLE',
    title: 'Iniziali Maiuscole',
  },
  tracking: 'Spaziatura lettere',
  size: 'Dimensione del testo',
  flip: 'Capovolgi il testo',
  flips: { none: 'No', h: 'Orizzontale', v: 'Verticale', r: '180°' },
  markLetters: 'Lettere nell’icona piccola',
  markCounts: { 1: 'Una', 2: 'Due' },
  mockNav: 'Barra di navigazione',
  mockTab: 'Scheda del browser',
  mockApp: 'Icona dell’app',
  mockMono: 'Un colore',
  notFit: '“{name}” non funziona con “{style}”: {why}.',
  fontMissing: 'Omessi perché non presenti nei font: {chars}',
  lowContrast:
    'Due colori sono molto simili, quindi il testo potrebbe essere difficile da leggere.',
  fontRetry: 'Il font non è stato caricato.',

  exportSize: 'Dimensioni',
  customSize: 'Personalizzate',
  width: 'Larghezza',
  height: 'Altezza',
  sizeRange: 'Larghezza e altezza devono essere numeri interi da {min} a {max}.',
  withBackground: 'Sfondo',
  square: 'Quadrato',
  downloadKit: 'Scarica kit completo',
  singleFile: 'File singolo',
  downloadIcons: 'Tutte le icone web',
  copySvg: 'Copia SVG',
  working: 'Elaborazione…',
  savedSvg: 'SVG scaricato.',
  savedPng: 'PNG scaricato.',
  savedGif: 'GIF scaricato.',
  savedPdf: 'PDF scaricato.',
  savedIco: 'favicon.ico scaricato.',
  savedIcons: 'Icone del sito scaricate. README.txt spiega come aggiungerle.',
  copied: 'SVG copiato. Puoi incollarlo in Figma e in strumenti simili.',
  copyFailed: 'Il browser ha bloccato la copia. Scarica il file.',
  saveFailed: 'Non salvato. Riprova oppure usa “Copia SVG”.',
  packing: 'Creazione del kit {step}/{total}…',
  savedKit: 'Kit completo scaricato. README.txt descrive ogni file.',
  // README.txt nel kit completo
  kit: {
    fileName: 'README.txt',
    title: 'File del logo di {name}',
    style: 'Stile: {style}',
    font: 'Font: {font} ({license}, uso commerciale gratuito)',
    icons: 'Icone: Lucide (licenza ISC, uso commerciale gratuito)',
    colors: 'Colori',
    logoFolder:
      'Cartella logo: i file SVG e PDF sono vettoriali e restano nitidi a qualsiasi dimensione, quindi usali per la grafica e la stampa. I file PNG misurano 2048 pixel sul lato lungo.',
    withBackground: 'l’originale, con il suo sfondo',
    onLight: 'trasparente, per sfondi chiari',
    onDark: 'trasparente, per sfondi scuri',
    adjusted: ' (colore del testo adattato)',
    oneColor: 'un solo colore, per timbri, incisioni e filigrane',
    socialFolder:
      'Cartella social: avatar (avatar-800), immagine quadrata e anteprima dei link (1200x630).',
    iconFolder:
      'Cartella icon: icone per siti web e app. app-icon-1024 ha gli angoli retti perché sono gli app store ad arrotondarli.',
    siteRoot: 'Metti questi file nella cartella principale del tuo sito web:',
    siteHead: 'Aggiungi queste righe a <head>:',
    trademark:
      'Prima di usare il logo, verifica che il nome e il design non siano in conflitto con il marchio di qualcun altro.',
  },

  toasts: {
    favoriteRemoved: 'Rimosso dai salvati.',
    favoriteUpdated: 'Logo salvato aggiornato.',
    changesKept: 'Le modifiche restano nella bacheca. Tocca il cuore per salvarle.',
  },

  notAffiliated: 'Logoly non è affiliato a Pornhub, YouTube, iQIYI, Youku o Picas.',
  source: 'Codice sorgente',
  notFoundTitle: 'Pagina non trovata',
  backHome: 'Vai alla pagina iniziale',
  crashTitle: 'Qualcosa è andato storto',
  crashText:
    'Di solito basta ricaricare la pagina. Se continua a succedere, segnalacelo su GitHub.',

  language: 'Lingua',
  chooseLanguage: 'Scegli la lingua',
  searchLanguages: 'Cerca una lingua',
  noLanguage: 'Nessuna lingua trovata.',
  close: 'Chiudi',

  stats: {
    title: 'Statistiche di visita',
    text: 'Possiamo usare Google Analytics e Microsoft Clarity per capire come viene usato il sito? Impostano dei cookie e registrano le pagine aperte, i clic e gli scorrimenti, ma non i tuoi nomi e i tuoi loghi. Se rifiuti, tutto continua a funzionare.',
    agree: 'Accetta',
    decline: 'Rifiuta',
    choice: 'Scelte sui cookie',
  },

  makeTitle: 'Generatore di loghi: {style}',
  makeDescription:
    'Scrivi un nome e guardalo subito nello stile “{style}”. Cambia font, colori e disposizione, poi scarica SVG, PDF o PNG. Gratuito, anche per uso commerciale.',
  pornhubDescription:
    'Metti le tue parole in un logo in stile PornHub, affiancate o una sopra l’altra. Cambia colori e font, poi scarica PNG, SVG o PDF per un meme, una diretta o una slide. Gratuito e non affiliato a Pornhub.',
  makeOne: 'Creane uno',

  pages: {
    about: 'Informazioni',
    contact: 'Contatti',
    privacy: 'Privacy',
    terms: 'Termini',
    licenses: 'Licenze di font e icone',
  },
  updated: 'Ultimo aggiornamento: {date}',
  translated:
    'Questa è una traduzione. In caso di differenze rispetto alla [versione inglese]({english}), si applica la versione inglese.',

  styles: {
    pornhub: {
      name: 'Stile PornHub',
      opts: {
        lay: ['Disposizione', { h: 'Affiancata', v: 'Impilata' }],
        side: ['Posizione del blocco', { last: 'Seconda metà', first: 'Prima metà' }],
      },
    },
    youtube: {
      name: 'Stile YouTube',
      opts: {
        lay: ['Disposizione', { h: 'Affiancata', v: 'Impilata' }],
        side: ['Posizione del blocco', { last: 'Seconda metà', first: 'Prima metà' }],
      },
    },
    iqiyi: {
      name: 'Stile iQIYI',
      opts: {
        gap: [
          'Apertura della cornice',
          { side: 'A sinistra e a destra', corner: 'Due angoli', none: 'Chiusa' },
        ],
      },
    },
    youku: {
      name: 'Stile Youku',
      opts: {
        lay: ['Disposizione', { h: 'Affiancata', v: 'Impilata' }],
      },
    },
    picas: {
      name: 'Stile Picas',
      opts: {
        slant: ['Tondo o corsivo', { it: 'Corsivo', up: 'Tondo' }],
      },
    },
    play: {
      name: 'Tasto play a tre colori',
      opts: {
        cut: ['Forma', { v: 'Tagli verticali', h: 'Tagli orizzontali', step: 'Tre frecce' }],
        lay: ['Disposizione', { h: 'Affiancata', v: 'Impilata' }],
        txt: ['Nome', { yes: 'Mostra', no: 'Solo il tasto' }],
      },
    },
    heart: {
      name: 'Cuore di lettere',
      opts: {
        kind: ['Lettere', { tile: 'Su tessere', bare: 'Senza tessere' }],
        n: ['Quantità', { 5: 'Meno', 7: 'Di più' }],
        txt: ['Nome', { no: 'Solo il cuore', yes: 'Mostra' }],
      },
    },
    block: {
      name: 'Blocco di colore',
      opts: {
        side: ['Posizione del blocco', { last: 'Seconda metà', first: 'Prima metà' }],
        r: ['Forma del blocco', { round: 'Arrotondato', square: 'Squadrato', pill: 'Capsula' }],
      },
    },
    word: { name: 'Solo testo' },
    icon: {
      name: 'Icona + testo',
      opts: {
        lay: ['Disposizione', { h: 'Affiancata', v: 'Impilata' }],
        base: [
          'Stile dell’icona',
          { none: 'A linee', color: 'A linee colorate', fill: 'Con sfondo' },
        ],
      },
    },
    badge: {
      name: 'Badge con iniziale',
      opts: {
        shape: [
          'Forma',
          { round: 'Arrotondata', circle: 'Cerchio', square: 'Quadrato', drop: 'Goccia' },
        ],
        n: ['Lettere', { 1: 'Una', 2: 'Due' }],
      },
    },
    accent: {
      name: 'Dettaglio colorato',
      opts: {
        kind: [
          'Dettaglio',
          {
            dot: 'Punto finale',
            under: 'Sottolineatura',
            letter: 'Una lettera colorata',
            top: 'Punto in alto',
          },
        ],
      },
    },
    frame: {
      name: 'In cornice',
      opts: {
        kind: ['Cornice', { line: 'Una riga', two: 'Due righe', pill: 'Capsula divisa' }],
        sw: ['Tratto', { thin: 'Sottile', bold: 'Spesso' }],
      },
    },
    code: {
      name: 'Simboli di codice',
      opts: {
        kind: [
          'Simbolo',
          {
            tag: 'Tag </>',
            bracket: 'Parentesi quadre',
            path: 'Percorso ~/',
            prompt: 'Terminale',
          },
        ],
      },
    },
    swap: {
      name: 'Lettera come forma',
      opts: {
        kind: [
          'Forma',
          {
            solid: 'Cerchio pieno',
            half: 'Cerchio bicolore',
            target: 'Anello e punto',
            moon: 'Mezzaluna',
          },
        ],
      },
    },
    tiles: {
      name: 'Lettere su tessere',
      opts: {
        shape: ['Tessera', { square: 'Quadrata', round: 'Arrotondata', circle: 'Circolare' }],
        col: ['Colore', { one: 'Un colore', alt: 'Alternato' }],
      },
    },
    weight: {
      name: 'Grassetto e leggero',
      opts: { order: ['Ordine', { bold: 'Prima il grassetto', thin: 'Prima il leggero' }] },
    },
    split: {
      name: 'Taglio bicolore',
      opts: {
        dir: ['Direzione', { v: 'Sinistra / destra', h: 'Sopra / sotto', d: 'Diagonale' }],
      },
    },
    slice: {
      name: 'Lettere tagliate',
      opts: {
        kind: ['Taglio', { shift: 'Sfalsato', gap: 'Fessura sottile', diag: 'Diagonale' }],
      },
    },
    overlap: {
      name: 'Colori sovrapposti',
      opts: { ov: ['Sovrapposizione', { '.13': 'Meno', '.22': 'Più' }] },
    },
    pixel: {
      name: 'Pixel',
      opts: { cur: ['Cursore', { none: 'Nessuno', under: 'Trattino basso', block: 'Blocco' }] },
    },
    stack: {
      name: 'Griglia di lettere',
      opts: {
        base: ['Blocco di sfondo', { none: 'No', fill: 'Sì' }],
        col: ['Colore', { one: 'Un colore', alt: 'Righe alternate' }],
      },
    },
    combo: {
      name: 'Badge + nome',
      opts: {
        shape: [
          'Forma del badge',
          { round: 'Arrotondata', circle: 'Cerchio', square: 'Quadrato', drop: 'Goccia' },
        ],
        n: ['Lettere nel badge', { 1: 'Una', 2: 'Due' }],
      },
    },
    pattern: {
      name: 'Motivo dal nome',
      opts: {
        kind: ['Motivo', { sq: 'Quadrati', dot: 'Punti', arc: 'Quarti di cerchio' }],
        v: ['Variante', { 1: 'N. 1', 2: 'N. 2', 3: 'N. 3', 4: 'N. 4' }],
        txt: ['Nome', { yes: 'Mostra', no: 'Solo il motivo' }],
      },
    },
    stripe: {
      name: 'A righe',
      opts: {
        dir: ['Direzione', { h: 'Orizzontale', d: 'Diagonale' }],
        n: ['Righe', { 7: 'Sottili', 5: 'Spesse' }],
      },
    },
    hop: {
      name: 'Lettere saltellanti',
      opts: {
        kind: ['Movimento', { updown: 'Su e giù', arch: 'Arco', tilt: 'Inclinato' }],
      },
    },
    shadow: {
      name: 'Ombra netta',
      opts: { kind: ['Ombra', { box: 'Riquadro', text: 'Testo', pill: 'Capsula' }] },
    },
    ring: {
      name: 'Testo in cerchio',
      opts: {
        mid: ['Centro', { icon: 'Icona', letter: 'Iniziale', none: 'Vuoto' }],
        dot: ['Punti separatori', { yes: 'Sì', no: 'No' }],
      },
    },
    crop: {
      name: 'Bordo ritagliato',
      opts: { kind: ['Bordo', { bottom: 'In basso', top: 'In alto', side: 'Ai lati' }] },
    },
    tag: {
      name: 'Etichetta sagomata',
      opts: {
        shape: [
          'Forma',
          { bubble: 'Fumetto', arrow: 'Freccia', ticket: 'Biglietto', flag: 'Bandiera' },
        ],
      },
    },
    sub: {
      name: 'Nome + slogan',
      opts: {
        kind: [
          'Disposizione',
          { below: 'Testo piccolo sotto', line: 'Linea sottile in mezzo', side: 'Affiancata' },
        ],
      },
    },
    skew: {
      name: 'Fascia obliqua',
      opts: {
        kind: [
          'Stile',
          { band: 'Una fascia', two: 'Bicolore', line: 'Corsivo con sottolineatura' },
        ],
      },
    },
  },

  fields: {
    food: 'Cibo e bevande',
    tech: 'Tecnologia',
    design: 'Design',
    nature: 'Natura',
    business: 'Affari',
    education: 'Istruzione',
    health: 'Salute',
    media: 'Media',
    travel: 'Viaggi',
  },

  reasons: {
    unusable: 'il nome non contiene caratteri utilizzabili',
    latinOnly: 'solo lettere latine',
    noLight: 'i caratteri tradizionali e rari non hanno una versione leggera',
    noPixel: 'al font pixel mancano questi caratteri',
    tooShort: 'il nome è troppo corto',
    needsOA: 'il nome deve contenere una O o una A',
    upTo6: 'il nome può avere al massimo 6 caratteri',
    from4To12: 'il nome deve avere da 4 a 12 caratteri, senza mescolare sistemi di scrittura',
    atLeast3: 'il nome deve avere almeno 3 caratteri',
    needsTagline: 'aggiungi uno slogan per vederlo',
  },
};

export default it;
