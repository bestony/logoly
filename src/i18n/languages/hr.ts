import type { Messages } from '../messages';

/** Hrvatski */
const hr: Messages = {
  homeTitle: 'Logoly, generator logotipa: stil PornHub i drugi',
  homeDescription:
    'Upišite naziv i pogledajte gotove logotipe, od stila PornHub do minimalističkog natpisa. Promijenite font, boje i raspored, a zatim preuzmite SVG, PDF ili PNG. Besplatno i otvorenog koda.',

  home: 'Početna',
  menu: 'Izbornik',
  allStyles: 'Svi stilovi',
  favorites: 'Spremljeno',
  save: 'Spremi',

  pageTitle: 'Upišite naziv i pogledajte svoj logotip',
  faqTitle: 'Česta pitanja',
  faq: [
    [
      'Mogu li logotipe koristiti u komercijalne svrhe?',
      'Da. Fontovi imaju otvorenu licencu (OFL, Apache ili UFL), a ikone dolaze iz projekta Lucide (licenca ISC). I jedno i drugo dopušta komercijalnu upotrebu. Prije upotrebe logotipa provjerite da naziv i dizajn nisu u sukobu s tuđim žigom.',
    ],
    [
      'Šalje li se moj naziv na poslužitelj?',
      'Ne. Logotipi se crtaju u vašem pregledniku, a spremljeni ostaju na ovom uređaju. Dodatni fontovi preuzimaju se s Googlea kad ih pogledate, bez vašeg naziva. Google Analytics i Microsoft Clarity mjere kako se web-mjesto koristi, bez ičega što upišete.',
    ],
    [
      'Moram li instalirati fontove za SVG ili PDF?',
      'Ne. Tekst je već pretvoren u krivulje pa svugdje izgleda jednako.',
    ],
  ],

  name: 'Naziv',
  namePlaceholder: 'Marka, trgovina ili projekt',
  sub: 'Slogan, neobavezno',
  subPlaceholder: 'Na primjer kava i kruh',
  field: 'Djelatnost za odabir ikone, neobavezno',
  anyField: 'Bilo koja',
  again: 'Novi primjeri',
  more: 'Prikaži još',
  filterLabel: 'Filtriraj po stilu',
  all: 'Sve',
  moreStyles: 'Više stilova',
  searchStyles: 'Pretraži stilove',
  noStyle: 'Stil nije pronađen.',
  styleGroups: {
    brand: 'Stilovi brendova',
    text: 'Samo tekst',
    shape: 'Blokovi i okviri',
    mark: 'Ikone i uzorci',
    hidden: 'Trenutačno skriveno',
  },
  missingNote: 'Izostavljeni znakovi kojih nema u fontovima: {chars}.',
  noFavorites: 'Još ništa nije spremljeno. Pritisnite srce na logotipu koji vam se sviđa.',
  noMatch: 'Ovaj stil ne odgovara nazivu. Isprobajte neki drugi.',
  noUsableName: 'U nazivu nema upotrebljivih znakova. Pokušajte sa slovima ili brojkama.',
  loadingFonts: 'Učitavanje fontova',
  loadedSize: ', dosad {size} MB',
  fontFailed: 'Font se nije učitao. Osvježite stranicu i pokušajte ponovno.',
  openCard: 'Prilagodi: {style}',

  editor: 'Prilagodba logotipa',
  previous: 'Prethodni',
  next: 'Sljedeći',
  undo: 'Poništi',
  reset: 'Resetiraj',
  back: 'Natrag',
  subShort: 'Slogan',
  font: 'Font',
  searchFonts: 'Pretraži fontove',
  fontCategory: 'Vrsta fonta',
  allFonts: 'Sve',
  recommendedFonts: 'Preporučeno',
  fontCategories: {
    sans: 'Bez serifa',
    serif: 'Sa serifima',
    display: 'Ukrasni',
    hand: 'Rukopisni',
    mono: 'Neproporcionalni',
  },
  fontCount: {
    one: '{count} font',
    few: '{count} fonta',
    other: '{count} fontova',
  },
  noFont:
    'Nema pronađenih fontova. Pokušajte s drugačijim pretraživanjem. Možda fontu nedostaje znak iz vašeg naziva.',
  loadingLibrary: 'Učitavanje dodatnih fontova…',
  libraryFailed: 'Dodatni fontovi nisu se učitali.',
  retry: 'Pokušaj ponovno',
  italicFonts: 'Kurziv',
  slant: 'Uspravno ili kurziv',
  slants: { upright: 'Uspravno', italic: 'Kurziv' },
  weight: 'Debljina',
  weights: {
    100: 'Tanko',
    200: 'Vrlo svijetlo',
    300: 'Svijetlo',
    400: 'Obično',
    500: 'Srednje',
    600: 'Polumasno',
    700: 'Masno',
    800: 'Vrlo masno',
    900: 'Crno',
  },
  palette: 'Boje',
  paletteItem: 'Paleta {number}',
  colors: {
    bg: 'Pozadina',
    fg: 'Tekst',
    ac: 'Naglasak',
    on: 'Tekst na naglasku',
    c1: 'Boja 1',
    c2: 'Boja 2',
    c3: 'Boja 3',
  },
  swapColors: 'Zamijeni pozadinu i tekst',
  colorCode: '{color}, kod boje',
  badColor: 'Upišite kod ovako: #FF9900 ili #F90',
  lines: 'Raspored naziva',
  lineCounts: { 1: 'Jedan redak', 2: 'Dva retka' },
  icon: 'Ikona',
  iconCategory: 'Vrsta ikona',
  allIcons: 'Sve ikone',
  splitAt: 'Podijeli nakon znaka',
  letterCase: 'Velika i mala slova',
  cases: {
    as: 'Kako je upisano',
    lower: 'mala slova',
    upper: 'VELIKA SLOVA',
    title: 'Velika Početna Slova',
  },
  tracking: 'Razmak između slova',
  size: 'Veličina slova',
  flip: 'Okreni tekst',
  flips: { none: 'Ne', h: 'Vodoravno', v: 'Okomito', r: '180°' },
  markLetters: 'Slova u maloj ikoni',
  markCounts: { 1: 'Jedno', 2: 'Dva' },
  mockNav: 'Navigacijska traka',
  mockTab: 'Kartica preglednika',
  mockApp: 'Ikona aplikacije',
  mockMono: 'Jednobojno',
  notFit: 'Naziv „{name}” ne odgovara stilu „{style}”: {why}.',
  fontMissing: 'Izostavljeni znakovi kojih nema u fontovima: {chars}',
  lowContrast: 'Dvije su boje vrlo slične pa bi tekst mogao biti teško čitljiv.',
  fontRetry: 'Font se nije učitao.',

  exportSize: 'Veličina',
  customSize: 'Prilagođeno',
  width: 'Širina',
  height: 'Visina',
  sizeRange: 'Širina i visina moraju biti cijeli brojevi od {min} do {max}.',
  withBackground: 'S pozadinom',
  square: 'Kvadrat',
  downloadKit: 'Preuzmi komplet',
  singleFile: 'Jedna datoteka',
  downloadIcons: 'Sve ikone za web',
  copySvg: 'Kopiraj SVG',
  working: 'Obrada…',
  savedSvg: 'SVG je preuzet.',
  savedPng: 'PNG je preuzet.',
  savedGif: 'GIF je preuzet.',
  savedPdf: 'PDF je preuzet.',
  savedIco: 'Datoteka favicon.ico je preuzeta.',
  savedIcons: 'Ikone za web su preuzete. Kako ih dodati, piše u datoteci README.txt.',
  copied: 'SVG je kopiran. Možete ga zalijepiti u Figmu i slične alate.',
  copyFailed: 'Preglednik je blokirao kopiranje. Umjesto toga preuzmite datoteku.',
  saveFailed: 'Spremanje nije uspjelo. Pokušajte ponovno ili upotrijebite „Kopiraj SVG”.',
  packing: 'Pakiranje {step}/{total}…',
  savedKit: 'Cijeli je komplet preuzet. Pojedine datoteke opisuje README.txt.',
  // README.txt in the full set
  kit: {
    fileName: 'README.txt',
    title: '{name}: datoteke logotipa',
    style: 'Stil: {style}',
    font: 'Font: {font} ({license}, besplatno i za komercijalnu upotrebu)',
    icons: 'Ikone: Lucide (licenca ISC, besplatno i za komercijalnu upotrebu)',
    colors: 'Boje',
    logoFolder:
      'Mapa logo: datoteke SVG i PDF vektorske su i ostaju oštre u svakoj veličini, zato ih koristite za dizajn i tisak. Datoteke PNG na duljoj stranici imaju 2048 piksela.',
    withBackground: 'original s pozadinom',
    onLight: 'prozirno, za svijetle pozadine',
    onDark: 'prozirno, za tamne pozadine',
    adjusted: ' (s prilagođenom bojom teksta)',
    oneColor: 'jednobojno, za pečate, graviranje i vodene žigove',
    socialFolder:
      'Mapa social: profilna slika (avatar-800), kvadratna slika i pretpregled poveznice (1200x630).',
    iconFolder:
      'Mapa icon: ikone za web i aplikacije. app-icon-1024 ima oštre kutove jer ih trgovine aplikacija same zaobljuju.',
    siteRoot: 'Ove datoteke stavite u korijensku mapu web-mjesta:',
    siteHead: 'U <head> dodajte ove retke:',
    trademark: 'Prije upotrebe logotipa provjerite da naziv i dizajn nisu u sukobu s tuđim žigom.',
  },

  toasts: {
    favoriteRemoved: 'Uklonjeno iz spremljenih.',
    favoriteUpdated: 'Spremljeni logotip je ažuriran.',
    changesKept: 'Izmjene ostaju u pregledu. Za trajno spremanje pritisnite srce.',
  },

  notAffiliated: 'Logoly nije povezan s markama Pornhub, YouTube, iQIYI, Youku i Picas.',
  source: 'Izvorni kod',
  notFoundTitle: 'Stranica nije pronađena',
  backHome: 'Na početnu stranicu',
  crashTitle: 'Nešto je pošlo po zlu',
  crashText: 'Obično pomaže osvježiti stranicu. Ako se problem ponavlja, javite nam se na GitHubu.',

  language: 'Jezik',
  chooseLanguage: 'Odaberite jezik',
  searchLanguages: 'Pretraži jezike',
  noLanguage: 'Jezik nije pronađen.',
  close: 'Zatvori',

  stats: {
    title: 'Statistika posjeta',
    text: 'Smijemo li pomoću alata Google Analytics i Microsoft Clarity vidjeti kako se web-mjesto koristi? Postavljaju kolačiće i bilježe otvorene stranice, klikove i pomicanje, ali ne i vaše nazive ni logotipe. Ako odbijete, sve i dalje radi.',
    agree: 'Prihvaćam',
    decline: 'Odbijam',
    choice: 'Odabir kolačića',
  },

  makeTitle: 'Izrada logotipa: {style}',
  makeDescription:
    'Upišite naziv i odmah ga pogledajte u izvedbi „{style}”. Promijenite font, boje i raspored, a zatim preuzmite SVG, PDF ili PNG. Besplatno, i za komercijalnu upotrebu.',
  pornhubDescription:
    'Stavite vlastite riječi u logotip u stilu PornHub, jednu do druge ili jednu ispod druge. Promijenite boje i font te preuzmite PNG, SVG ili PDF za meme, stream ili slajd. Besplatno i bez veze s Pornhubom.',
  makeOne: 'Izradi logotip',

  pages: {
    about: 'O projektu',
    contact: 'Kontakt',
    privacy: 'Privatnost',
    terms: 'Uvjeti korištenja',
    licenses: 'Licence fontova i ikona',
  },
  updated: 'Zadnje ažuriranje: {date}',
  translated:
    'Ovo je prijevod. Ako se razlikuje od [engleske verzije]({english}), vrijedi engleska verzija.',

  styles: {
    pornhub: {
      name: 'Stil PornHub',
      opts: {
        lay: ['Raspored', { h: 'Vodoravno', v: 'Okomito' }],
        side: ['Položaj bloka', { last: 'Druga polovica', first: 'Prva polovica' }],
      },
    },
    youtube: {
      name: 'Stil YouTube',
      opts: {
        lay: ['Raspored', { h: 'Vodoravno', v: 'Okomito' }],
        side: ['Položaj bloka', { last: 'Druga polovica', first: 'Prva polovica' }],
      },
    },
    iqiyi: {
      name: 'Stil iQIYI',
      opts: {
        gap: ['Otvor okvira', { side: 'Lijevo i desno', corner: 'Dva kuta', none: 'Zatvoren' }],
      },
    },
    youku: {
      name: 'Stil Youku',
      opts: {
        lay: ['Raspored', { h: 'Vodoravno', v: 'Okomito' }],
      },
    },
    picas: {
      name: 'Stil Picas',
      opts: {
        slant: ['Uspravno ili kurziv', { it: 'Kurziv', up: 'Uspravno' }],
      },
    },
    play: {
      name: 'Trobojni gumb za reprodukciju',
      opts: {
        cut: ['Oblik', { v: 'Okomiti rezovi', h: 'Vodoravni rezovi', step: 'Tri strelice' }],
        lay: ['Raspored', { h: 'Vodoravno', v: 'Okomito' }],
        txt: ['Naziv', { yes: 'Prikaži', no: 'Samo gumb' }],
      },
    },
    heart: {
      name: 'Srce od slova',
      opts: {
        kind: ['Slova', { tile: 'Na pločicama', bare: 'Bez pločica' }],
        n: ['Broj slova', { 5: 'Manje', 7: 'Više' }],
        txt: ['Naziv', { no: 'Samo srce', yes: 'Prikaži' }],
      },
    },
    block: {
      name: 'Blok u boji',
      opts: {
        side: ['Položaj bloka', { last: 'Druga polovica', first: 'Prva polovica' }],
        r: ['Oblik bloka', { round: 'Zaobljen', square: 'Pravokutan', pill: 'Kapsula' }],
      },
    },
    word: { name: 'Tekstualni logotip' },
    icon: {
      name: 'Ikona + tekst',
      opts: {
        lay: ['Raspored', { h: 'Vodoravno', v: 'Okomito' }],
        base: ['Stil ikone', { none: 'Obris', color: 'Obris u boji', fill: 'Na pločici' }],
      },
    },
    badge: {
      name: 'Inicijal u znački',
      opts: {
        shape: ['Oblik', { round: 'Zaobljen', circle: 'Krug', square: 'Kvadrat', drop: 'Kap' }],
        n: ['Slova', { 1: 'Jedno', 2: 'Dva' }],
      },
    },
    accent: {
      name: 'Naglasak u boji',
      opts: {
        kind: [
          'Naglasak',
          {
            dot: 'Točka na kraju',
            under: 'Podcrtano',
            letter: 'Jedno slovo u boji',
            top: 'Točka gore',
          },
        ],
      },
    },
    frame: {
      name: 'U okviru',
      opts: {
        kind: ['Okvir', { line: 'Jedan redak', two: 'Dva retka', pill: 'Podijeljena kapsula' }],
        sw: ['Crta', { thin: 'Tanka', bold: 'Debela' }],
      },
    },
    code: {
      name: 'Znakovi koda',
      opts: {
        kind: [
          'Znak',
          { tag: 'Oznaka </>', bracket: 'Zagrade', path: 'Putanja ~/', prompt: 'Terminal' },
        ],
      },
    },
    swap: {
      name: 'Oblik umjesto slova',
      opts: {
        kind: [
          'Oblik',
          {
            solid: 'Puni krug',
            half: 'Dvobojni krug',
            target: 'Prsten s točkom',
            moon: 'Polumjesec',
          },
        ],
      },
    },
    tiles: {
      name: 'Pločice sa slovima',
      opts: {
        shape: ['Pločica', { square: 'Kvadratna', round: 'Zaobljena', circle: 'Okrugla' }],
        col: ['Boja', { one: 'Jedna boja', alt: 'Izmjenične boje' }],
      },
    },
    weight: {
      name: 'Masno i tanko',
      opts: { order: ['Redoslijed', { bold: 'Prvo masno', thin: 'Prvo tanko' }] },
    },
    split: {
      name: 'Dvobojni rez',
      opts: { dir: ['Smjer', { v: 'Lijevo / desno', h: 'Gore / dolje', d: 'Dijagonalno' }] },
    },
    slice: {
      name: 'Razrezana slova',
      opts: { kind: ['Rez', { shift: 'Pomaknut', gap: 'Tanki razmak', diag: 'Dijagonalan' }] },
    },
    overlap: {
      name: 'Preklapanje boja',
      opts: { ov: ['Preklapanje', { '.13': 'Manje', '.22': 'Više' }] },
    },
    pixel: {
      name: 'Pikseli',
      opts: { cur: ['Pokazivač', { none: 'Bez', under: 'Podvlaka', block: 'Blok' }] },
    },
    stack: {
      name: 'Mreža slova',
      opts: {
        base: ['Blok u pozadini', { none: 'Isključeno', fill: 'Uključeno' }],
        col: ['Boja', { one: 'Jedna boja', alt: 'Izmjenični retci' }],
      },
    },
    combo: {
      name: 'Značka + naziv',
      opts: {
        shape: [
          'Oblik značke',
          { round: 'Zaobljen', circle: 'Krug', square: 'Kvadrat', drop: 'Kap' },
        ],
        n: ['Slova u znački', { 1: 'Jedno', 2: 'Dva' }],
      },
    },
    pattern: {
      name: 'Uzorak iz naziva',
      opts: {
        kind: ['Uzorak', { sq: 'Kvadrati', dot: 'Točke', arc: 'Četvrtine kruga' }],
        v: ['Varijanta', { 1: 'Br. 1', 2: 'Br. 2', 3: 'Br. 3', 4: 'Br. 4' }],
        txt: ['Naziv', { yes: 'Prikaži', no: 'Samo uzorak' }],
      },
    },
    stripe: {
      name: 'Prugasta slova',
      opts: {
        dir: ['Smjer', { h: 'Vodoravno', d: 'Dijagonalno' }],
        n: ['Gustoća', { 7: 'Tanke pruge', 5: 'Široke pruge' }],
      },
    },
    hop: {
      name: 'Skakutava slova',
      opts: { kind: ['Kretanje', { updown: 'Gore-dolje', arch: 'Luk', tilt: 'Nagib' }] },
    },
    shadow: {
      name: 'Oštra sjena',
      opts: { kind: ['Sjena', { box: 'Okvir', text: 'Tekst', pill: 'Kapsula' }] },
    },
    ring: {
      name: 'Tekst u krugu',
      opts: {
        mid: ['Sredina', { icon: 'Ikona', letter: 'Inicijal', none: 'Prazno' }],
        dot: ['Točke za odvajanje', { yes: 'Uključeno', no: 'Isključeno' }],
      },
    },
    crop: {
      name: 'Odrezani rub',
      opts: { kind: ['Rub', { bottom: 'Dolje', top: 'Gore', side: 'Sa strane' }] },
    },
    tag: {
      name: 'Oblikovana oznaka',
      opts: {
        shape: [
          'Oblik',
          { bubble: 'Oblačić', arrow: 'Strelica', ticket: 'Ulaznica', flag: 'Zastava' },
        ],
      },
    },
    sub: {
      name: 'Naziv + slogan',
      opts: {
        kind: [
          'Raspored',
          { below: 'Mali tekst ispod', line: 'Tanka crta između', side: 'Jedno do drugog' },
        ],
      },
    },
    skew: {
      name: 'Kosa traka',
      opts: {
        kind: ['Stil', { band: 'Jedna traka', two: 'Dvobojno', line: 'Kurziv s podcrtavanjem' }],
      },
    },
  },

  fields: {
    food: 'Hrana i piće',
    tech: 'Tehnologija',
    design: 'Dizajn',
    nature: 'Priroda',
    business: 'Poslovanje',
    education: 'Obrazovanje',
    health: 'Zdravlje',
    media: 'Mediji',
    travel: 'Putovanja',
  },

  reasons: {
    unusable: 'u nazivu nema upotrebljivih znakova',
    latinOnly: 'samo za latinicu',
    noLight: 'tradicionalni i rijetki kineski znakovi nemaju tanku verziju',
    noPixel: 'u pikselnom fontu nema tih znakova',
    tooShort: 'naziv je prekratak',
    needsOA: 'u nazivu mora biti slovo O ili A',
    upTo6: 'naziv može imati najviše 6 znakova',
    from4To12: 'naziv mora imati od 4 do 12 znakova, bez miješanja različitih pisama',
    atLeast3: 'naziv mora imati najmanje 3 znaka',
    needsTagline: 'prikazuje se kad dodate slogan',
  },
};

export default hr;
