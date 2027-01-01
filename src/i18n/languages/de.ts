import type { Messages } from '../messages';

/** Deutsch */
const de: Messages = {
  homeTitle: 'Logoly Logo-Generator: PornHub-Stil und mehr',
  homeDescription:
    'Gib einen Namen ein und sieh fertige Logos, vom PornHub-Stil bis zum schlichten Schriftzug. Passe Schrift, Farben und Anordnung an und lade SVG, PDF oder PNG herunter. Kostenlos und Open Source.',

  home: 'Startseite',
  menu: 'Menü',
  allStyles: 'Alle Stile',
  favorites: 'Gemerkt',
  save: 'Merken',

  pageTitle: 'Name eingeben, Logo sehen',
  faqTitle: 'Häufige Fragen',
  faq: [
    [
      'Darf ich die Logos kommerziell nutzen?',
      'Ja. Die Schriften sind Open Source (OFL-, Apache- oder UFL-Lizenz) und die Icons stammen von Lucide (ISC-Lizenz). Beides darfst du kommerziell nutzen. Prüfe vor der Verwendung, ob Name und Gestaltung mit einer fremden Marke kollidieren.',
    ],
    [
      'Wird mein Name an einen Server gesendet?',
      'Nein. Die Logos entstehen in deinem Browser, und gemerkte Logos bleiben auf diesem Gerät. Weitere Schriften werden von Google geladen, wenn du sie ansiehst, ohne deinen Namen zu übertragen. Google Analytics und Microsoft Clarity messen, wie die Website genutzt wird, ohne deine Eingaben zu erfassen.',
    ],
    [
      'Muss ich Schriften installieren, um die SVG- oder PDF-Datei zu nutzen?',
      'Nein. Der Text ist bereits in Pfade umgewandelt und sieht deshalb überall gleich aus.',
    ],
  ],

  name: 'Name',
  namePlaceholder: 'Marke, Laden oder Projekt',
  sub: 'Slogan, optional',
  subPlaceholder: 'Zum Beispiel Kaffee und Brot',
  field: 'Branche, optional, für Icons',
  anyField: 'Alle',
  again: 'Neue Logos',
  more: 'Mehr anzeigen',
  filterLabel: 'Nach Stil filtern',
  all: 'Alle',
  moreStyles: 'Weitere Stile',
  searchStyles: 'Stile suchen',
  noStyle: 'Kein Stil gefunden.',
  styleGroups: {
    brand: 'Markenstile',
    text: 'Nur Text',
    shape: 'Blöcke und Rahmen',
    mark: 'Icons und Muster',
    hidden: 'Gerade ausgeblendet',
  },
  missingNote: 'Weggelassen, weil sie in den Schriften fehlen: {chars}.',
  noFavorites: 'Noch nichts gemerkt. Tippe bei einem Logo, das dir gefällt, auf das Herz.',
  noMatch: 'Dieser Stil passt nicht zum Namen. Probiere einen anderen.',
  noUsableName:
    'Dieser Name enthält keine verwendbaren Zeichen. Probiere es mit Buchstaben oder Zahlen.',
  loadingFonts: 'Schriften werden geladen',
  loadedSize: ', bisher {size} MB',
  fontFailed:
    'Die Schrift wurde nicht geladen. Lade die Seite neu, um es noch einmal zu versuchen.',
  openCard: 'Anpassen: {style}',

  editor: 'Logo anpassen',
  previous: 'Vorheriges',
  next: 'Nächstes',
  undo: 'Rückgängig',
  reset: 'Reset',
  back: 'Zurück',
  subShort: 'Slogan',
  font: 'Schrift',
  searchFonts: 'Schriften suchen',
  fontCategory: 'Schriftkategorie',
  allFonts: 'Alle',
  recommendedFonts: 'Empfohlen',
  fontCategories: {
    sans: 'Serifenlos',
    serif: 'Mit Serifen',
    display: 'Zierschrift',
    hand: 'Handschrift',
    mono: 'Monospace',
  },
  fontCount: { one: '{count} Schrift', other: '{count} Schriften' },
  noFont:
    'Keine Schriften gefunden. Suche nach einem anderen Namen. Vielleicht fehlt der Schrift auch ein Zeichen aus deinem Namen.',
  loadingLibrary: 'Weitere Schriften werden geladen…',
  libraryFailed: 'Weitere Schriften wurden nicht geladen.',
  retry: 'Noch einmal versuchen',
  italicFonts: 'Kursiv',
  slant: 'Aufrecht oder kursiv',
  slants: { upright: 'Aufrecht', italic: 'Kursiv' },
  weight: 'Schriftstärke',
  weights: {
    100: 'Dünn',
    200: 'Extraleicht',
    300: 'Leicht',
    400: 'Normal',
    500: 'Mittel',
    600: 'Halbfett',
    700: 'Fett',
    800: 'Extrafett',
    900: 'Ultrafett',
  },
  palette: 'Farben',
  paletteItem: 'Farbpalette {number}',
  colors: {
    bg: 'Hintergrund',
    fg: 'Text',
    ac: 'Akzent',
    on: 'Text auf Akzent',
    c1: 'Farbe 1',
    c2: 'Farbe 2',
    c3: 'Farbe 3',
  },
  swapColors: 'Hintergrund und Text tauschen',
  colorCode: '{color}, Farbcode',
  badColor: 'Den Code so schreiben: #FF9900 oder #F90',
  lines: 'Zeilen',
  lineCounts: { 1: 'Eine Zeile', 2: 'Zwei Zeilen' },
  icon: 'Icon',
  iconCategory: 'Icon-Kategorie',
  allIcons: 'Alle Icons',
  splitAt: 'Trennen nach Zeichen',
  letterCase: 'Groß- und Kleinschreibung',
  cases: {
    as: 'Wie eingegeben',
    lower: 'kleinbuchstaben',
    upper: 'GROSSBUCHSTABEN',
    title: 'Große Anfangsbuchstaben',
  },
  tracking: 'Buchstabenabstand',
  size: 'Schriftgröße',
  flip: 'Text spiegeln',
  flips: { none: 'Nein', h: 'Horizontal', v: 'Vertikal', r: '180°' },
  markLetters: 'Buchstaben im kleinen Icon',
  markCounts: { 1: 'Einer', 2: 'Zwei' },
  mockNav: 'Navigationsleiste',
  mockTab: 'Browser-Tab',
  mockApp: 'App-Icon',
  mockMono: 'Einfarbig',
  notFit: '„{name}“ passt nicht zu „{style}“: {why}.',
  fontMissing: 'Weggelassen, weil sie in den Schriften fehlen: {chars}',
  lowContrast: 'Zwei Farben sind sich sehr ähnlich. Der Text könnte schwer lesbar sein.',
  fontRetry: 'Die Schrift wurde nicht geladen.',

  exportSize: 'Größe',
  customSize: 'Eigene',
  width: 'Breite',
  height: 'Höhe',
  sizeRange: 'Breite und Höhe müssen ganze Zahlen von {min} bis {max} sein.',
  withBackground: 'Hintergrund',
  square: 'Quadratisch',
  downloadKit: 'Paket herunterladen',
  singleFile: 'Einzelne Datei',
  downloadIcons: 'Alle Website-Icons',
  copySvg: 'SVG kopieren',
  working: 'Einen Moment…',
  savedSvg: 'SVG heruntergeladen.',
  savedPng: 'PNG heruntergeladen.',
  savedGif: 'GIF heruntergeladen.',
  savedPdf: 'PDF heruntergeladen.',
  savedIco: 'favicon.ico heruntergeladen.',
  savedIcons: 'Website-Icons heruntergeladen. In README.txt steht, wie du sie einbaust.',
  copied: 'SVG kopiert. Du kannst es in Figma und ähnliche Programme einfügen.',
  copyFailed: 'Der Browser hat das Kopieren blockiert. Lade stattdessen die Datei herunter.',
  saveFailed: 'Nicht gespeichert. Versuche es noch einmal oder nutze „SVG kopieren“.',
  packing: 'Wird gepackt: {step}/{total}…',
  savedKit: 'Paket heruntergeladen. In README.txt wird jede Datei erklärt.',
  // README.txt im Paket
  kit: {
    fileName: 'README.txt',
    title: 'Logo-Dateien für {name}',
    style: 'Stil: {style}',
    font: 'Schrift: {font} ({license}, kommerzielle Nutzung kostenlos)',
    icons: 'Icons: Lucide (ISC-Lizenz, kommerzielle Nutzung kostenlos)',
    colors: 'Farben',
    logoFolder:
      'Ordner logo: SVG- und PDF-Dateien sind Vektordateien und bleiben in jeder Größe scharf. Nimm sie für Gestaltung und Druck. PNG-Dateien sind an der langen Seite 2048 Pixel groß.',
    withBackground: 'das Original mit Hintergrund',
    onLight: 'transparent, für helle Hintergründe',
    onDark: 'transparent, für dunkle Hintergründe',
    // wird an onLight oder onDark angehängt
    adjusted: ' (Textfarbe angepasst)',
    oneColor: 'einfarbig, für Stempel, Gravuren und Wasserzeichen',
    socialFolder:
      'Ordner social: Profilbild (avatar-800), quadratisches Bild und Linkvorschau (1200x630).',
    iconFolder:
      'Ordner icon: Icons für Website und App. app-icon-1024 hat keine runden Ecken, weil App-Stores sie selbst abrunden.',
    siteRoot: 'Lege diese Dateien in das Hauptverzeichnis deiner Website:',
    siteHead: 'Füge diese Zeilen in <head> ein:',
    trademark:
      'Prüfe vor der Verwendung des Logos, ob Name und Gestaltung mit einer fremden Marke kollidieren.',
  },

  toasts: {
    favoriteRemoved: 'Nicht mehr gemerkt.',
    favoriteUpdated: 'Gemerktes Logo aktualisiert.',
    changesKept:
      'Deine Änderungen bleiben auf der Logowand. Tippe auf das Herz, um sie dauerhaft zu behalten.',
  },

  notAffiliated: 'Logoly steht in keiner Verbindung zu Pornhub, YouTube, iQIYI, Youku oder Picas.',
  source: 'Quellcode',
  notFoundTitle: 'Seite nicht gefunden',
  backHome: 'Zur Startseite',
  crashTitle: 'Etwas ist schiefgelaufen',
  crashText:
    'Meistens hilft es, die Seite neu zu laden. Wenn es immer wieder passiert, sag uns bitte auf GitHub Bescheid.',

  language: 'Sprache',
  chooseLanguage: 'Sprache wählen',
  searchLanguages: 'Sprache suchen',
  noLanguage: 'Keine Sprache gefunden.',
  close: 'Schließen',

  stats: {
    title: 'Besucherstatistik',
    text: 'Dürfen wir mit Google Analytics und Microsoft Clarity sehen, wie die Website genutzt wird? Beide setzen Cookies und erfassen geöffnete Seiten, Klicks und Scrollen, aber nicht deine Namen und Logos. Wenn du ablehnst, funktioniert trotzdem alles.',
    agree: 'Zustimmen',
    decline: 'Ablehnen',
    choice: 'Cookie-Auswahl',
  },

  // Die Seite jedes Stils. {style} ist der Name eines Stils, zum Beispiel Pixel
  makeTitle: 'Logo-Generator: {style}',
  makeDescription:
    'Gib einen Namen ein und sieh ihn sofort im Stil „{style}“. Passe Schrift, Farben und Anordnung an und lade SVG, PDF oder PNG herunter. Kostenlos, auch für kommerzielle Nutzung.',
  pornhubDescription:
    'Setze deine eigenen Worte in ein Logo im PornHub-Stil, nebeneinander oder untereinander. Ändere Farben und Schrift und lade PNG, SVG oder PDF für Memes, Streams oder Folien herunter. Kostenlos, ohne Verbindung zu Pornhub.',
  makeOne: 'Logo erstellen',

  // Links in der Fußzeile
  pages: {
    about: 'Über Logoly',
    contact: 'Kontakt',
    privacy: 'Datenschutz',
    terms: 'Nutzungsbedingungen',
    licenses: 'Schrift- und Icon-Lizenzen',
  },
  updated: 'Zuletzt aktualisiert: {date}',
  // Nur auf übersetzten Seiten
  translated:
    'Dies ist eine Übersetzung. Bei Abweichungen von der [englischen Fassung]({english}) gilt die englische Fassung.',

  // Name jedes Stils, dann seine Optionen: [Name der Option, { Wert: Name }]
  styles: {
    pornhub: {
      name: 'PornHub-Stil',
      opts: {
        lay: ['Anordnung', { h: 'Nebeneinander', v: 'Übereinander' }],
        side: ['Position des Blocks', { last: 'Zweite Hälfte', first: 'Erste Hälfte' }],
      },
    },
    youtube: {
      name: 'YouTube-Stil',
      opts: {
        lay: ['Anordnung', { h: 'Nebeneinander', v: 'Übereinander' }],
        side: ['Position des Blocks', { last: 'Zweite Hälfte', first: 'Erste Hälfte' }],
      },
    },
    iqiyi: {
      name: 'iQIYI-Stil',
      opts: {
        gap: [
          'Öffnung im Rahmen',
          { side: 'Links und rechts', corner: 'Zwei Ecken', none: 'Geschlossen' },
        ],
      },
    },
    youku: {
      name: 'Youku-Stil',
      opts: {
        lay: ['Anordnung', { h: 'Nebeneinander', v: 'Übereinander' }],
      },
    },
    picas: {
      name: 'Picas-Stil',
      opts: {
        slant: ['Aufrecht oder kursiv', { it: 'Kursiv', up: 'Aufrecht' }],
      },
    },
    play: {
      name: 'Dreifarbige Play-Taste',
      opts: {
        cut: ['Form', { v: 'Senkrechte Schnitte', h: 'Waagerechte Schnitte', step: 'Drei Pfeile' }],
        lay: ['Anordnung', { h: 'Nebeneinander', v: 'Übereinander' }],
        txt: ['Name', { yes: 'Anzeigen', no: 'Nur Play-Taste' }],
      },
    },
    heart: {
      name: 'Buchstabenherz',
      opts: {
        kind: ['Buchstaben', { tile: 'Auf Kacheln', bare: 'Ohne Kacheln' }],
        n: ['Anzahl', { 5: 'Weniger', 7: 'Mehr' }],
        txt: ['Name', { no: 'Nur Herz', yes: 'Anzeigen' }],
      },
    },
    block: {
      name: 'Farbblock',
      opts: {
        side: ['Position des Blocks', { last: 'Zweite Hälfte', first: 'Erste Hälfte' }],
        r: ['Form des Blocks', { round: 'Abgerundet', square: 'Eckig', pill: 'Pille' }],
      },
    },
    word: { name: 'Schriftzug' },
    icon: {
      name: 'Icon + Text',
      opts: {
        lay: ['Anordnung', { h: 'Nebeneinander', v: 'Übereinander' }],
        base: ['Icon-Stil', { none: 'Linie', color: 'Farbige Linie', fill: 'Auf Kachel' }],
      },
    },
    badge: {
      name: 'Initialen',
      opts: {
        shape: [
          'Form',
          { round: 'Abgerundet', circle: 'Kreis', square: 'Quadrat', drop: 'Tropfen' },
        ],
        n: ['Buchstaben', { 1: 'Einer', 2: 'Zwei' }],
      },
    },
    accent: {
      name: 'Farbakzent',
      opts: {
        kind: [
          'Akzent',
          {
            dot: 'Punkt am Ende',
            under: 'Unterstrichen',
            letter: 'Ein farbiger Buchstabe',
            top: 'Punkt oben',
          },
        ],
      },
    },
    frame: {
      name: 'Rahmen',
      opts: {
        kind: ['Rahmen', { line: 'Eine Zeile', two: 'Zwei Zeilen', pill: 'Geteilte Pille' }],
        sw: ['Linienstärke', { thin: 'Dünn', bold: 'Dick' }],
      },
    },
    code: {
      name: 'Code-Zeichen',
      opts: {
        kind: [
          'Zeichen',
          { tag: 'Tag </>', bracket: 'Klammern', path: 'Pfad ~/', prompt: 'Terminal' },
        ],
      },
    },
    swap: {
      name: 'Buchstabe als Form',
      opts: {
        kind: [
          'Form',
          {
            solid: 'Voller Kreis',
            half: 'Zweifarbiger Kreis',
            target: 'Ring mit Punkt',
            moon: 'Mondsichel',
          },
        ],
      },
    },
    tiles: {
      name: 'Buchstabenkacheln',
      opts: {
        shape: ['Kachel', { square: 'Quadrat', round: 'Abgerundet', circle: 'Kreis' }],
        col: ['Farbe', { one: 'Einfarbig', alt: 'Abwechselnd' }],
      },
    },
    weight: {
      name: 'Fett und leicht',
      opts: { order: ['Reihenfolge', { bold: 'Fett zuerst', thin: 'Leicht zuerst' }] },
    },
    split: {
      name: 'Zweifarbig geteilt',
      opts: { dir: ['Richtung', { v: 'Links / rechts', h: 'Oben / unten', d: 'Diagonal' }] },
    },
    slice: {
      name: 'Zerschnitten',
      opts: { kind: ['Schnitt', { shift: 'Versetzt', gap: 'Schmaler Spalt', diag: 'Diagonal' }] },
    },
    overlap: {
      name: 'Überlappende Farben',
      opts: { ov: ['Überlappung', { '.13': 'Weniger', '.22': 'Mehr' }] },
    },
    pixel: {
      name: 'Pixel',
      opts: { cur: ['Cursor', { none: 'Ohne', under: 'Unterstrich', block: 'Block' }] },
    },
    stack: {
      name: 'Buchstabenraster',
      opts: {
        base: ['Hintergrundfläche', { none: 'Aus', fill: 'An' }],
        col: ['Farbe', { one: 'Einfarbig', alt: 'Zeilen im Wechsel' }],
      },
    },
    combo: {
      name: 'Initialen + Name',
      opts: {
        shape: [
          'Form der Fläche',
          { round: 'Abgerundet', circle: 'Kreis', square: 'Quadrat', drop: 'Tropfen' },
        ],
        n: ['Buchstaben', { 1: 'Einer', 2: 'Zwei' }],
      },
    },
    pattern: {
      name: 'Namensmuster',
      opts: {
        kind: ['Muster', { sq: 'Quadrate', dot: 'Punkte', arc: 'Viertelkreise' }],
        v: ['Variante', { 1: 'Nr. 1', 2: 'Nr. 2', 3: 'Nr. 3', 4: 'Nr. 4' }],
        txt: ['Name', { yes: 'Anzeigen', no: 'Nur Muster' }],
      },
    },
    stripe: {
      name: 'Gestreift',
      opts: {
        dir: ['Richtung', { h: 'Waagerecht', d: 'Diagonal' }],
        n: ['Dichte', { 7: 'Fein', 5: 'Grob' }],
      },
    },
    hop: {
      name: 'Hüpfende Buchstaben',
      opts: { kind: ['Bewegung', { updown: 'Auf und ab', arch: 'Bogen', tilt: 'Gekippt' }] },
    },
    shadow: {
      name: 'Harter Schatten',
      opts: { kind: ['Schatten', { box: 'Kasten', text: 'Text', pill: 'Pille' }] },
    },
    ring: {
      name: 'Textkreis',
      opts: {
        mid: ['Mitte', { icon: 'Icon', letter: 'Initiale', none: 'Leer' }],
        dot: ['Trennpunkte', { yes: 'An', no: 'Aus' }],
      },
    },
    crop: {
      name: 'Angeschnitten',
      opts: { kind: ['Kante', { bottom: 'Unten', top: 'Oben', side: 'Seiten' }] },
    },
    tag: {
      name: 'Etikett',
      opts: {
        shape: [
          'Form',
          { bubble: 'Sprechblase', arrow: 'Pfeil', ticket: 'Ticket', flag: 'Flagge' },
        ],
      },
    },
    sub: {
      name: 'Name + Slogan',
      opts: {
        kind: [
          'Anordnung',
          { below: 'Klein darunter', line: 'Feine Linie dazwischen', side: 'Nebeneinander' },
        ],
      },
    },
    skew: {
      name: 'Schräges Band',
      opts: {
        kind: ['Stil', { band: 'Ein Band', two: 'Zweifarbig', line: 'Kursiv und unterstrichen' }],
      },
    },
  },

  // Icon-Kategorien
  fields: {
    food: 'Essen und Trinken',
    tech: 'Technik',
    design: 'Design',
    nature: 'Natur',
    business: 'Business',
    education: 'Bildung',
    health: 'Gesundheit',
    media: 'Medien',
    travel: 'Reisen',
  },

  // Warum ein Stil nicht zum Namen passt. Steht in notFit und im Stilfenster, also ohne Punkt
  reasons: {
    unusable: 'der Name enthält keine verwendbaren Zeichen',
    latinOnly: 'nur für lateinische Buchstaben',
    noLight: 'traditionelle und seltene Schriftzeichen gibt es nicht in leichter Schriftstärke',
    noPixel: 'diese Zeichen fehlen in der Pixelschrift',
    tooShort: 'der Name ist zu kurz',
    needsOA: 'der Name braucht ein O oder ein A',
    upTo6: 'der Name darf höchstens 6 Zeichen haben',
    from4To12: 'der Name braucht 4 bis 12 Zeichen aus einem einzigen Schriftsystem',
    atLeast3: 'der Name braucht mindestens 3 Zeichen',
    needsTagline: 'dafür fehlt noch ein Slogan',
  },
};

export default de;
