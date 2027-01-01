import type { Messages } from '../messages';

/** Polski */
const pl: Messages = {
  homeTitle: 'Logoly, generator logo: styl PornHub i inne',
  homeDescription:
    'Wpisz nazwę i zobacz gotowe logo, od stylu PornHub po minimalistyczny napis. Zmień font, kolory i układ, a potem pobierz SVG, PDF lub PNG. Bezpłatnie i z otwartym kodem.',

  home: 'Strona główna',
  menu: 'Menu',
  allStyles: 'Wszystkie style',
  favorites: 'Zapisane',
  save: 'Zapisz',

  pageTitle: 'Wpisz nazwę i zobacz swoje logo',
  faqTitle: 'Pytania',
  faq: [
    [
      'Czy mogę używać logo komercyjnie?',
      'Tak. Fonty mają otwarte licencje (OFL, Apache lub UFL), a ikony pochodzą z Lucide (licencja ISC). Jedne i drugie można wykorzystywać komercyjnie. Zanim użyjesz logo, sprawdź, czy nazwa i projekt graficzny nie kolidują z cudzym znakiem towarowym.',
    ],
    [
      'Czy moja nazwa jest wysyłana na serwer?',
      'Nie. Logo powstaje w Twojej przeglądarce, a zapisane logo zostają na tym urządzeniu. Dodatkowe fonty są pobierane z serwerów Google, gdy je wyświetlasz, bez przesyłania nazwy. Google Analytics i Microsoft Clarity mierzą, jak używana jest strona, ale nie dostają niczego, co wpisujesz.',
    ],
    [
      'Czy muszę instalować fonty, żeby użyć pliku SVG lub PDF?',
      'Nie. Tekst jest już zamieniony na krzywe, więc wszędzie wygląda tak samo.',
    ],
  ],

  name: 'Nazwa',
  namePlaceholder: 'Marka, sklep lub projekt',
  sub: 'Slogan, opcjonalnie',
  subPlaceholder: 'Na przykład kawa i pieczywo',
  field: 'Branża, opcjonalnie, do doboru ikon',
  anyField: 'Dowolna',
  again: 'Pokaż inne',
  more: 'Pokaż więcej',
  filterLabel: 'Filtruj według stylu',
  all: 'Wszystkie',
  hiddenNote: {
    one: '{count} styl jest na razie ukryty: {list}.',
    few: '{count} style są na razie ukryte: {list}.',
    many: '{count} stylów jest na razie ukrytych: {list}.',
    other: '{count} stylu jest na razie ukryte: {list}.',
  },
  hiddenItem: '{name} ({why})',
  separator: ', ',
  missingNote: 'Pominięte znaki, których nie ma w fontach: {chars}.',
  noFavorites:
    'Nie masz jeszcze zapisanych logo. Naciśnij serduszko przy tym, które Ci się podoba.',
  noMatch: 'Ten styl nie pasuje do nazwy. Wypróbuj inny.',
  noUsableName: 'W tej nazwie nie ma znaków, których można użyć. Wpisz litery lub cyfry.',
  loadingFonts: 'Wczytywanie fontów',
  loadedSize: ', pobrano {size} MB',
  fontFailed: 'Nie udało się wczytać fontu. Odśwież stronę, aby spróbować ponownie.',
  openCard: 'Dostosuj: {style}',

  editor: 'Dostosuj logo',
  previous: 'Poprzednie',
  next: 'Następne',
  undo: 'Cofnij',
  reset: 'Zresetuj',
  back: 'Wstecz',
  subShort: 'Slogan',
  font: 'Font',
  searchFonts: 'Szukaj fontów',
  fontCategory: 'Kategoria fontów',
  allFonts: 'Wszystkie',
  recommendedFonts: 'Polecane',
  fontCategories: {
    sans: 'Bezszeryfowe',
    serif: 'Szeryfowe',
    display: 'Ozdobne',
    hand: 'Odręczne',
    mono: 'O stałej szerokości',
  },
  fontCount: {
    one: '{count} font',
    few: '{count} fonty',
    many: '{count} fontów',
    other: '{count} fontu',
  },
  noFont:
    'Nie znaleziono fontów. Wpisz inną nazwę. Możliwe też, że w foncie brakuje znaku z Twojej nazwy.',
  loadingLibrary: 'Wczytywanie kolejnych fontów…',
  libraryFailed: 'Nie udało się wczytać kolejnych fontów.',
  retry: 'Spróbuj ponownie',
  italicFonts: 'Kursywa',
  slant: 'Prosta lub kursywa',
  slants: { upright: 'Prosta', italic: 'Kursywa' },
  weight: 'Grubość',
  weights: {
    100: 'Cienka',
    200: 'Ekstralekka',
    300: 'Lekka',
    400: 'Zwykła',
    500: 'Średnia',
    600: 'Półgruba',
    700: 'Gruba',
    800: 'Ekstragruba',
    900: 'Czarna',
  },
  palette: 'Kolory',
  paletteItem: 'Paleta {number}',
  colors: {
    bg: 'Tło',
    fg: 'Tekst',
    ac: 'Akcent',
    on: 'Tekst na akcencie',
    c1: 'Kolor 1',
    c2: 'Kolor 2',
    c3: 'Kolor 3',
  },
  swapColors: 'Zamień kolory tła i tekstu',
  colorCode: '{color}, kod koloru',
  badColor: 'Wpisz kod tak: #FF9900 albo #F90',
  lines: 'Podział nazwy',
  lineCounts: { 1: 'Jeden wiersz', 2: 'Dwa wiersze' },
  icon: 'Ikona',
  iconCategory: 'Kategoria ikon',
  allIcons: 'Wszystkie ikony',
  splitAt: 'Podziel po znaku',
  letterCase: 'Wielkość liter',
  cases: {
    as: 'Jak wpisano',
    lower: 'małe litery',
    upper: 'WIELKIE LITERY',
    title: 'Od Wielkiej Litery',
  },
  tracking: 'Odstępy między literami',
  size: 'Rozmiar tekstu',
  flip: 'Odwróć tekst',
  flips: { none: 'Nie', h: 'W poziomie', v: 'W pionie', r: '180°' },
  markLetters: 'Litery w małej ikonie',
  markCounts: { 1: 'Jedna', 2: 'Dwie' },
  mockNav: 'Pasek nawigacji',
  mockTab: 'Karta przeglądarki',
  mockApp: 'Ikona aplikacji',
  mockMono: 'Jeden kolor',
  notFit: 'Nazwa „{name}” nie pasuje do stylu „{style}”: {why}.',
  fontMissing: 'Pominięte znaki, których nie ma w fontach: {chars}',
  lowContrast: 'Dwa kolory są bardzo podobne, więc tekst może być słabo czytelny.',
  fontRetry: 'Nie udało się wczytać fontu.',

  exportSize: 'Rozmiar',
  customSize: 'Własny',
  width: 'Szerokość',
  height: 'Wysokość',
  sizeRange: 'Szerokość i wysokość muszą być liczbami całkowitymi od {min} do {max}.',
  withBackground: 'Tło',
  square: 'Kwadrat',
  downloadKit: 'Pobierz komplet',
  singleFile: 'Jeden plik',
  downloadIcons: 'Wszystkie ikony',
  copySvg: 'Kopiuj SVG',
  working: 'Przetwarzanie…',
  savedSvg: 'Pobrano plik SVG.',
  savedPng: 'Pobrano plik PNG.',
  savedGif: 'Pobrano plik GIF.',
  savedPdf: 'Pobrano plik PDF.',
  savedIco: 'Pobrano plik favicon.ico.',
  savedIcons: 'Pobrano ikony strony. W README.txt jest opis, jak je dodać.',
  copied: 'Skopiowano SVG. Możesz go wkleić do Figmy i podobnych narzędzi.',
  copyFailed: 'Przeglądarka zablokowała kopiowanie. Pobierz plik.',
  saveFailed: 'Nie zapisano pliku. Spróbuj ponownie albo użyj przycisku „Kopiuj SVG”.',
  packing: 'Pakowanie {step}/{total}…',
  savedKit: 'Pobrano komplet. Opis plików znajdziesz w README.txt.',
  // README.txt in the full set
  kit: {
    fileName: 'README.txt',
    title: '{name}: pliki logo',
    style: 'Styl: {style}',
    font: 'Font: {font} ({license}, bezpłatny także do użytku komercyjnego)',
    icons: 'Ikony: Lucide (licencja ISC, bezpłatne także do użytku komercyjnego)',
    colors: 'Kolory',
    logoFolder:
      'Folder logo: pliki SVG i PDF są wektorowe i zachowują ostrość w każdym rozmiarze, więc używaj ich do projektów i druku. Dłuższy bok plików PNG ma 2048 pikseli.',
    withBackground: 'oryginał z tłem',
    onLight: 'przezroczyste tło, na jasne powierzchnie',
    onDark: 'przezroczyste tło, na ciemne powierzchnie',
    // added after onLight or onDark
    adjusted: ' (z dopasowanym kolorem tekstu)',
    oneColor: 'jeden kolor, do pieczątek, grawerowania i znaków wodnych',
    socialFolder:
      'Folder social: awatar (avatar-800), kwadratowa grafika i podgląd linku (1200x630).',
    iconFolder:
      'Folder icon: ikony strony i aplikacji. Plik app-icon-1024 ma proste rogi, bo sklepy z aplikacjami same je zaokrąglają.',
    siteRoot: 'Umieść te pliki w katalogu głównym swojej strony:',
    siteHead: 'Dodaj te wiersze do sekcji <head>:',
    trademark:
      'Zanim użyjesz logo, sprawdź, czy nazwa i projekt graficzny nie kolidują z cudzym znakiem towarowym.',
  },

  toasts: {
    favoriteRemoved: 'Usunięto z zapisanych.',
    favoriteUpdated: 'Zaktualizowano zapisane logo.',
    changesKept: 'Zmiany są widoczne na karcie. Naciśnij serduszko, aby je zachować.',
  },

  notAffiliated: 'Logoly nie jest powiązane z markami Pornhub, YouTube, iQIYI, Youku i Picas.',
  source: 'Kod źródłowy',
  notFoundTitle: 'Nie znaleziono strony',
  backHome: 'Przejdź na stronę główną',
  crashTitle: 'Coś poszło nie tak',
  crashText:
    'Zwykle pomaga odświeżenie strony. Jeśli problem się powtarza, daj nam znać na GitHubie.',

  language: 'Język',
  chooseLanguage: 'Wybierz język',
  searchLanguages: 'Szukaj języka',
  noLanguage: 'Nie znaleziono języka.',
  close: 'Zamknij',

  stats: {
    title: 'Statystyki odwiedzin',
    text: 'Czy możemy używać Google Analytics i Microsoft Clarity, aby zobaczyć, jak używany jest serwis? Zapisują pliki cookie i rejestrują otwierane strony, kliknięcia i przewijanie, ale nie Twoje nazwy ani logo. Jeśli odmówisz, wszystko nadal będzie działać.',
    agree: 'Zgadzam się',
    decline: 'Odmawiam',
    choice: 'Wybór plików cookie',
  },

  // The page of each style. {style} is a style name, such as Pixel
  makeTitle: 'Kreator logo: {style}',
  makeDescription:
    'Wpisz nazwę i od razu zobacz ją w wersji „{style}”. Zmień font, kolory i układ, a potem pobierz SVG, PDF lub PNG. Bezpłatnie, także do użytku komercyjnego.',
  pornhubDescription:
    'Umieść własne słowa w logo w stylu PornHub, obok siebie lub jedno pod drugim. Zmień kolory i font, a potem pobierz PNG, SVG lub PDF do mema, transmisji albo slajdu. Bezpłatnie i bez związku z Pornhubem.',
  makeOne: 'Stwórz logo',

  // Links in the footer
  pages: {
    about: 'O Logoly',
    contact: 'Kontakt',
    privacy: 'Prywatność',
    terms: 'Regulamin',
    licenses: 'Licencje fontów i ikon',
  },
  updated: 'Ostatnia aktualizacja: {date}',
  // Shown on translated pages only. Keep [text]({english})
  translated:
    'To jest tłumaczenie. Jeśli różni się od [wersji angielskiej]({english}), obowiązuje wersja angielska.',

  // Name of each style, then its options: [option name, { value: name }]
  styles: {
    pornhub: {
      name: 'Styl PornHub',
      opts: {
        lay: ['Układ', { h: 'Obok siebie', v: 'Jedno pod drugim' }],
        side: ['Położenie bloku', { last: 'Druga połowa', first: 'Pierwsza połowa' }],
      },
    },
    youtube: {
      name: 'Styl YouTube',
      opts: {
        lay: ['Układ', { h: 'Obok siebie', v: 'Jedno pod drugim' }],
        side: ['Położenie bloku', { last: 'Druga połowa', first: 'Pierwsza połowa' }],
      },
    },
    iqiyi: {
      name: 'Styl iQIYI',
      opts: {
        gap: [
          'Otwarcie ramki',
          { side: 'Z lewej i prawej', corner: 'Dwa rogi', none: 'Zamknięta' },
        ],
      },
    },
    youku: {
      name: 'Styl Youku',
      opts: {
        lay: ['Układ', { h: 'Obok siebie', v: 'Jedno pod drugim' }],
      },
    },
    picas: {
      name: 'Styl Picas',
      opts: {
        slant: ['Prosta lub kursywa', { it: 'Kursywa', up: 'Prosta' }],
      },
    },
    play: {
      name: 'Trójkolorowy przycisk odtwarzania',
      opts: {
        cut: ['Kształt', { v: 'Cięcia pionowe', h: 'Cięcia poziome', step: 'Trzy strzałki' }],
        lay: ['Układ', { h: 'Obok siebie', v: 'Jedno pod drugim' }],
        txt: ['Nazwa', { yes: 'Widoczna', no: 'Tylko przycisk' }],
      },
    },
    heart: {
      name: 'Serce z liter',
      opts: {
        kind: ['Litery', { tile: 'Na kafelkach', bare: 'Bez kafelków' }],
        n: ['Liczba liter', { 5: 'Mniej', 7: 'Więcej' }],
        txt: ['Nazwa', { no: 'Tylko serce', yes: 'Widoczna' }],
      },
    },
    block: {
      name: 'Kolorowy blok',
      opts: {
        side: ['Położenie bloku', { last: 'Druga połowa', first: 'Pierwsza połowa' }],
        r: ['Kształt bloku', { round: 'Zaokrąglony', square: 'Prostokątny', pill: 'Kapsuła' }],
      },
    },
    word: { name: 'Logotyp' },
    icon: {
      name: 'Ikona + tekst',
      opts: {
        lay: ['Układ', { h: 'Obok siebie', v: 'Jedno pod drugim' }],
        base: ['Styl ikony', { none: 'Linia', color: 'Kolorowa linia', fill: 'Na kafelku' }],
      },
    },
    badge: {
      name: 'Emblemat z inicjałem',
      opts: {
        shape: [
          'Kształt',
          { round: 'Zaokrąglony', circle: 'Koło', square: 'Kwadrat', drop: 'Kropla' },
        ],
        n: ['Litery', { 1: 'Jedna', 2: 'Dwie' }],
      },
    },
    accent: {
      name: 'Kolorowy akcent',
      opts: {
        kind: [
          'Akcent',
          {
            dot: 'Kropka na końcu',
            under: 'Podkreślenie',
            letter: 'Jedna kolorowa litera',
            top: 'Kropka u góry',
          },
        ],
      },
    },
    frame: {
      name: 'W ramce',
      opts: {
        kind: ['Ramka', { line: 'Jeden wiersz', two: 'Dwa wiersze', pill: 'Dzielona kapsuła' }],
        sw: ['Linia', { thin: 'Cienka', bold: 'Gruba' }],
      },
    },
    code: {
      name: 'Symbole kodu',
      opts: {
        kind: [
          'Symbol',
          { tag: 'Tag </>', bracket: 'Nawiasy', path: 'Ścieżka ~/', prompt: 'Terminal' },
        ],
      },
    },
    swap: {
      name: 'Litera jako kształt',
      opts: {
        kind: [
          'Kształt',
          {
            solid: 'Pełne koło',
            half: 'Dwukolorowe koło',
            target: 'Pierścień z kropką',
            moon: 'Półksiężyc',
          },
        ],
      },
    },
    tiles: {
      name: 'Kafelki z literami',
      opts: {
        shape: ['Kafelek', { square: 'Kwadratowy', round: 'Zaokrąglony', circle: 'Okrągły' }],
        col: ['Kolor', { one: 'Jeden kolor', alt: 'Na przemian' }],
      },
    },
    weight: {
      name: 'Grube i cienkie',
      opts: { order: ['Kolejność', { bold: 'Najpierw grube', thin: 'Najpierw cienkie' }] },
    },
    split: {
      name: 'Dwukolorowy podział',
      opts: { dir: ['Kierunek', { v: 'Lewo / prawo', h: 'Góra / dół', d: 'Ukośnie' }] },
    },
    slice: {
      name: 'Pocięte litery',
      opts: { kind: ['Cięcie', { shift: 'Przesunięte', gap: 'Wąska szczelina', diag: 'Ukośne' }] },
    },
    overlap: {
      name: 'Nakładane kolory',
      opts: { ov: ['Nakładanie', { '.13': 'Mniejsze', '.22': 'Większe' }] },
    },
    pixel: {
      name: 'Piksele',
      opts: { cur: ['Kursor', { none: 'Brak', under: 'Podkreślnik', block: 'Blok' }] },
    },
    stack: {
      name: 'Siatka liter',
      opts: {
        base: ['Blok w tle', { none: 'Nie', fill: 'Tak' }],
        col: ['Kolor', { one: 'Jeden kolor', alt: 'Co drugi wiersz' }],
      },
    },
    combo: {
      name: 'Emblemat + nazwa',
      opts: {
        shape: [
          'Kształt emblematu',
          { round: 'Zaokrąglony', circle: 'Koło', square: 'Kwadrat', drop: 'Kropla' },
        ],
        n: ['Litery w emblemacie', { 1: 'Jedna', 2: 'Dwie' }],
      },
    },
    pattern: {
      name: 'Wzór z nazwy',
      opts: {
        kind: ['Wzór', { sq: 'Kwadraty', dot: 'Kropki', arc: 'Ćwiartki koła' }],
        v: ['Wariant', { 1: 'Nr 1', 2: 'Nr 2', 3: 'Nr 3', 4: 'Nr 4' }],
        txt: ['Nazwa', { yes: 'Widoczna', no: 'Tylko wzór' }],
      },
    },
    stripe: {
      name: 'Litery w paski',
      opts: {
        dir: ['Kierunek', { h: 'Poziomo', d: 'Ukośnie' }],
        n: ['Gęstość', { 7: 'Gęste', 5: 'Rzadkie' }],
      },
    },
    hop: {
      name: 'Skaczące litery',
      opts: { kind: ['Ruch', { updown: 'W górę i w dół', arch: 'Łuk', tilt: 'Przechył' }] },
    },
    shadow: {
      name: 'Twardy cień',
      opts: { kind: ['Cień', { box: 'Prostokąt', text: 'Tekst', pill: 'Kapsuła' }] },
    },
    ring: {
      name: 'Tekst w okręgu',
      opts: {
        mid: ['Środek', { icon: 'Ikona', letter: 'Inicjał', none: 'Pusty' }],
        dot: ['Kropki rozdzielające', { yes: 'Tak', no: 'Nie' }],
      },
    },
    crop: {
      name: 'Ucięta krawędź',
      opts: { kind: ['Krawędź', { bottom: 'Dolna', top: 'Górna', side: 'Boczne' }] },
    },
    tag: {
      name: 'Etykieta z kształtem',
      opts: {
        shape: ['Kształt', { bubble: 'Dymek', arrow: 'Strzałka', ticket: 'Bilet', flag: 'Flaga' }],
      },
    },
    sub: {
      name: 'Nazwa + slogan',
      opts: {
        kind: [
          'Układ',
          { below: 'Mały tekst poniżej', line: 'Rozdzielone linią', side: 'Obok siebie' },
        ],
      },
    },
    skew: {
      name: 'Ukośny pas',
      opts: {
        kind: ['Styl', { band: 'Jeden pas', two: 'Dwa kolory', line: 'Kursywa z podkreśleniem' }],
      },
    },
  },

  // Icon categories
  fields: {
    food: 'Jedzenie i napoje',
    tech: 'Technologia',
    design: 'Design',
    nature: 'Natura',
    business: 'Biznes',
    education: 'Edukacja',
    health: 'Zdrowie',
    media: 'Media',
    travel: 'Podróże',
  },

  // Why a style can’t be used with a name. Shown inside hiddenItem and notFit, so no capital and no period
  reasons: {
    unusable: 'w nazwie nie ma znaków, których można użyć',
    latinOnly: 'tylko litery łacińskie',
    noLight: 'tradycyjne i rzadkie znaki chińskie nie mają lekkiej odmiany',
    noPixel: 'w foncie pikselowym nie ma tych znaków',
    tooShort: 'nazwa jest za krótka',
    needsOA: 'w nazwie musi być litera O lub A',
    upTo6: 'nazwa może mieć najwyżej 6 znaków',
    from4To12: 'nazwa musi mieć od 4 do 12 znaków, bez mieszania alfabetów',
    atLeast3: 'nazwa musi mieć co najmniej 3 znaki',
    needsTagline: 'dodaj slogan, aby zobaczyć ten styl',
  },
};

export default pl;
