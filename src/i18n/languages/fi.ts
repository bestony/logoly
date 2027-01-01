import type { Messages } from '../messages';

/** Suomi */
const fi: Messages = {
  homeTitle: 'Logoly-logogeneraattori: PornHub-tyyli ja paljon muuta',
  homeDescription:
    'Kirjoita nimi ja saat valmiita logoja PornHub-tyylistä pelkistettyyn tekstiin. Vaihda fontti, värit ja asettelu ja lataa sitten SVG, PDF tai PNG. Ilmainen ja avointa lähdekoodia.',

  home: 'Etusivu',
  menu: 'Valikko',
  allStyles: 'Kaikki tyylit',
  favorites: 'Tallennetut',
  save: 'Tallenna',

  pageTitle: 'Kirjoita nimi ja näe logosi',
  faqTitle: 'Kysymyksiä',
  faq: [
    [
      'Saanko käyttää logoja kaupallisesti?',
      'Kyllä. Fontit ovat avointa lähdekoodia (OFL-, Apache- tai UFL-lisenssi), ja kuvakkeet ovat Lucide-kokoelmasta (ISC-lisenssi). Molemmat sallivat kaupallisen käytön. Tarkista ennen logon käyttöä, että nimi ja ulkoasu eivät ole ristiriidassa kenenkään muun tavaramerkin kanssa.',
    ],
    [
      'Lähetetäänkö nimeni palvelimelle?',
      'Ei. Logot piirretään selaimessasi, ja tallennetut logot pysyvät tällä laitteella. Lisäfontit ladataan Googlelta, kun katsot niitä, eikä nimeäsi lähetetä mukana. Google Analytics ja Microsoft Clarity mittaavat sivuston käyttöä ilman mitään kirjoittamaasi.',
    ],
    [
      'Pitääkö minun asentaa fontteja SVG:n tai PDF:n käyttöä varten?',
      'Ei. Teksti on jo muunnettu ääriviivoiksi, joten se näyttää samalta kaikkialla.',
    ],
  ],

  name: 'Nimi',
  namePlaceholder: 'Brändi, kauppa tai projekti',
  sub: 'Slogan, valinnainen',
  subPlaceholder: 'Esimerkiksi kahvia ja leipää',
  field: 'Toimiala kuvakkeita varten, valinnainen',
  anyField: 'Kaikki',
  again: 'Näytä uudet',
  more: 'Näytä lisää',
  filterLabel: 'Suodata tyylin mukaan',
  all: 'Kaikki',
  moreStyles: 'Lisää tyylejä',
  searchStyles: 'Hae tyyliä',
  noStyle: 'Tyyliä ei löytynyt.',
  styleGroups: {
    brand: 'Bränditapaiset',
    text: 'Vain teksti',
    shape: 'Palkit ja kehykset',
    mark: 'Kuvakkeet ja kuviot',
    hidden: 'Nyt piilotettu',
  },
  missingNote: 'Jätetty pois, koska ne puuttuvat fonteista: {chars}.',
  noFavorites: 'Et ole vielä tallentanut mitään. Paina sydäntä logossa, josta pidät.',
  noMatch: 'Tämä tyyli ei sovi nimeen. Kokeile toista.',
  noUsableName: 'Nimessä ei ole käyttökelpoisia merkkejä. Kokeile kirjaimia tai numeroita.',
  loadingFonts: 'Ladataan fontteja',
  loadedSize: ', {size} Mt tähän mennessä',
  fontFailed: 'Fontin lataus epäonnistui. Yritä uudelleen päivittämällä sivu.',
  openCard: 'Muokkaa: {style}',

  editor: 'Muokkaa logoa',
  previous: 'Edellinen',
  next: 'Seuraava',
  undo: 'Kumoa',
  reset: 'Palauta',
  back: 'Takaisin',
  subShort: 'Slogan',
  font: 'Fontti',
  searchFonts: 'Hae fontteja',
  fontCategory: 'Fonttiluokka',
  allFonts: 'Kaikki',
  recommendedFonts: 'Suositellut',
  fontCategories: {
    sans: 'Päätteetön',
    serif: 'Päätteellinen',
    display: 'Koristeellinen',
    hand: 'Käsiala',
    mono: 'Tasalevyinen',
  },
  fontCount: { one: '{count} fontti', other: '{count} fonttia' },
  noFont:
    'Fontteja ei löytynyt. Kokeile toista hakusanaa. Fontista voi myös puuttua jokin nimesi merkki.',
  loadingLibrary: 'Ladataan lisää fontteja…',
  libraryFailed: 'Lisäfonttien lataus epäonnistui.',
  retry: 'Yritä uudelleen',
  italicFonts: 'Kursiivi',
  slant: 'Pysty tai kursiivi',
  slants: { upright: 'Pysty', italic: 'Kursiivi' },
  weight: 'Paksuus',
  weights: {
    100: 'Ohut',
    200: 'Erittäin kevyt',
    300: 'Kevyt',
    400: 'Normaali',
    500: 'Keskivahva',
    600: 'Puolilihava',
    700: 'Lihava',
    800: 'Erittäin lihava',
    900: 'Ultralihava',
  },
  palette: 'Värit',
  paletteItem: 'Paletti {number}',
  colors: {
    bg: 'Tausta',
    fg: 'Teksti',
    ac: 'Korostusväri',
    on: 'Teksti korostusvärillä',
    c1: 'Väri 1',
    c2: 'Väri 2',
    c3: 'Väri 3',
  },
  swapColors: 'Vaihda taustan ja tekstin värit keskenään',
  colorCode: '{color}, värikoodi',
  badColor: 'Kirjoita koodi näin: #FF9900 tai #F90',
  lines: 'Nimi',
  lineCounts: { 1: 'Yhdellä rivillä', 2: 'Kahdella rivillä' },
  icon: 'Kuvake',
  iconCategory: 'Kuvakeluokka',
  allIcons: 'Kaikki kuvakkeet',
  splitAt: 'Jaa merkin jälkeen',
  letterCase: 'Kirjainkoko',
  cases: {
    as: 'Kuten kirjoitettu',
    lower: 'pienet kirjaimet',
    upper: 'ISOT KIRJAIMET',
    title: 'Isot Alkukirjaimet',
  },
  tracking: 'Kirjainväli',
  size: 'Tekstin koko',
  flip: 'Käännä teksti',
  flips: { none: 'Ei', h: 'Vaakasuunnassa', v: 'Pystysuunnassa', r: '180°' },
  markLetters: 'Kirjaimia pienessä kuvakkeessa',
  markCounts: { 1: 'Yksi', 2: 'Kaksi' },
  mockNav: 'Navigointipalkki',
  mockTab: 'Selaimen välilehti',
  mockApp: 'Sovelluskuvake',
  mockMono: 'Yksi väri',
  notFit: '”{name}” ei sovi tyyliin ”{style}”: {why}.',
  fontMissing: 'Jätetty pois, koska ne puuttuvat fonteista: {chars}',
  lowContrast: 'Kaksi väriä on hyvin lähellä toisiaan, joten tekstiä voi olla vaikea lukea.',
  fontRetry: 'Fontin lataus epäonnistui.',

  exportSize: 'Koko',
  customSize: 'Mukautettu',
  width: 'Leveys',
  height: 'Korkeus',
  sizeRange: 'Leveyden ja korkeuden on oltava kokonaislukuja väliltä {min}–{max}.',
  withBackground: 'Taustan kanssa',
  square: 'Neliö',
  downloadKit: 'Lataa koko paketti',
  singleFile: 'Yksi tiedosto',
  downloadIcons: 'Kaikki kuvakkeet',
  copySvg: 'Kopioi SVG',
  working: 'Käsitellään…',
  savedSvg: 'SVG ladattu.',
  savedPng: 'PNG ladattu.',
  savedGif: 'GIF ladattu.',
  savedPdf: 'PDF ladattu.',
  savedIco: 'favicon.ico ladattu.',
  savedIcons: 'Sivustokuvakkeet ladattu. README.txt kertoo, miten ne lisätään.',
  copied: 'SVG kopioitu. Voit liittää sen Figmaan ja muihin vastaaviin työkaluihin.',
  copyFailed: 'Selain esti kopioinnin. Lataa sen sijaan tiedosto.',
  saveFailed: 'Tallennus epäonnistui. Yritä uudelleen tai valitse ”Kopioi SVG”.',
  packing: 'Pakataan {step}/{total}…',
  savedKit: 'Koko paketti ladattu. README.txt kertoo, mihin kukin tiedosto on tarkoitettu.',
  // Paketin README.txt
  kit: {
    fileName: 'README.txt',
    title: 'Logotiedostot: {name}',
    style: 'Tyyli: {style}',
    font: 'Fontti: {font} ({license}, vapaa kaupalliseen käyttöön)',
    icons: 'Kuvakkeet: Lucide (ISC-lisenssi, vapaa kaupalliseen käyttöön)',
    colors: 'Värit',
    logoFolder:
      'Kansio logo: SVG- ja PDF-tiedostot ovat vektorimuotoisia ja pysyvät terävinä kaikissa ko’oissa, joten käytä niitä suunnittelussa ja painotöissä. PNG-tiedostojen pitkä sivu on 2048 pikseliä.',
    withBackground: 'alkuperäinen taustan kanssa',
    onLight: 'läpinäkyvä, vaaleille taustoille',
    onDark: 'läpinäkyvä, tummille taustoille',
    // lisätään onLight- tai onDark-tekstin perään
    adjusted: ' (tekstin väri sovitettu)',
    oneColor: 'yksivärinen, leimasimiin, kaiverruksiin ja vesileimoihin',
    socialFolder:
      'Kansio social: profiilikuva (avatar-800), neliökuva ja linkin esikatselukuva (1200x630).',
    iconFolder:
      'Kansio icon: verkkosivuston ja sovelluksen kuvakkeet. app-icon-1024-kuvassa on terävät kulmat, koska sovelluskaupat pyöristävät ne itse.',
    siteRoot: 'Siirrä nämä tiedostot verkkosivustosi juurikansioon:',
    siteHead: 'Lisää nämä rivit <head>-osioon:',
    trademark:
      'Tarkista ennen logon käyttöä, että nimi ja ulkoasu eivät ole ristiriidassa kenenkään muun tavaramerkin kanssa.',
  },

  toasts: {
    favoriteRemoved: 'Poistettu tallennetuista.',
    favoriteUpdated: 'Tallennettu logo päivitetty.',
    changesKept: 'Muutoksesi pysyvät seinällä. Tallenna ne painamalla sydäntä.',
  },

  notAffiliated: 'Logoly ei liity seuraaviin: Pornhub, YouTube, iQIYI, Youku ja Picas.',
  source: 'Lähdekoodi',
  notFoundTitle: 'Sivua ei löytynyt',
  backHome: 'Siirry etusivulle',
  crashTitle: 'Jokin meni pieleen',
  crashText:
    'Sivun päivittäminen auttaa yleensä. Jos ongelma toistuu, kerro siitä meille GitHubissa.',

  language: 'Kieli',
  chooseLanguage: 'Valitse kieli',
  searchLanguages: 'Hae kieltä',
  noLanguage: 'Kieltä ei löytynyt.',
  close: 'Sulje',

  stats: {
    title: 'Kävijätilastot',
    text: 'Saammeko käyttää Google Analyticsia ja Microsoft Claritya nähdäksemme, miten sivustoa käytetään? Ne asettavat evästeitä ja tallentavat avatut sivut, napsautukset ja vieritykset, mutta eivät nimiäsi tai logojasi. Jos kieltäydyt, kaikki toimii silti.',
    agree: 'Hyväksy',
    decline: 'Kieltäydy',
    choice: 'Evästevalinnat',
  },

  // Kunkin tyylin oma sivu
  makeTitle: 'Logogeneraattori: {style}',
  makeDescription:
    'Kirjoita nimi ja näe se heti tyylillä ”{style}”. Vaihda fontti, värit ja asettelu ja lataa sitten SVG, PDF tai PNG. Ilmainen, myös kaupalliseen käyttöön.',
  pornhubDescription:
    'Laita omat sanasi PornHub-tyyliseen logoon, vierekkäin tai päällekkäin. Vaihda värit ja fontti ja lataa PNG, SVG tai PDF meemiin, striimiin tai diaan. Ilmainen, eikä sillä ole yhteyttä Pornhubiin.',
  makeOne: 'Tee logo',

  // Alatunnisteen linkit
  pages: {
    about: 'Tietoa',
    contact: 'Yhteystiedot',
    privacy: 'Tietosuoja',
    terms: 'Käyttöehdot',
    licenses: 'Fonttien ja kuvakkeiden lisenssit',
  },
  updated: 'Päivitetty viimeksi: {date}',
  translated:
    'Tämä on käännös. Jos se poikkeaa [englanninkielisestä versiosta]({english}), sovelletaan englanninkielistä versiota.',

  styles: {
    pornhub: {
      name: 'PornHub-tyyli',
      opts: {
        lay: ['Asettelu', { h: 'Vierekkäin', v: 'Allekkain' }],
        side: ['Lohkon paikka', { last: 'Loppuosa', first: 'Alkuosa' }],
      },
    },
    youtube: {
      name: 'YouTube-tyyli',
      opts: {
        lay: ['Asettelu', { h: 'Vierekkäin', v: 'Allekkain' }],
        side: ['Lohkon paikka', { last: 'Loppuosa', first: 'Alkuosa' }],
      },
    },
    iqiyi: {
      name: 'iQIYI-tyyli',
      opts: {
        gap: [
          'Kehyksen aukko',
          { side: 'Vasen ja oikea', corner: 'Kaksi kulmaa', none: 'Suljettu' },
        ],
      },
    },
    youku: {
      name: 'Youku-tyyli',
      opts: {
        lay: ['Asettelu', { h: 'Vierekkäin', v: 'Allekkain' }],
      },
    },
    picas: {
      name: 'Picas-tyyli',
      opts: {
        slant: ['Pysty tai kursiivi', { it: 'Kursiivi', up: 'Pysty' }],
      },
    },
    play: {
      name: 'Kolmivärinen toistopainike',
      opts: {
        cut: ['Muoto', { v: 'Pystyleikkaukset', h: 'Vaakaleikkaukset', step: 'Kolme nuolta' }],
        lay: ['Asettelu', { h: 'Vierekkäin', v: 'Allekkain' }],
        txt: ['Nimi', { yes: 'Näytä', no: 'Vain toistopainike' }],
      },
    },
    heart: {
      name: 'Kirjainsydän',
      opts: {
        kind: ['Kirjaimet', { tile: 'Laatoilla', bare: 'Ilman laattoja' }],
        n: ['Määrä', { 5: 'Vähemmän', 7: 'Enemmän' }],
        txt: ['Nimi', { no: 'Vain sydän', yes: 'Näytä' }],
      },
    },
    block: {
      name: 'Värilohko',
      opts: {
        side: ['Lohkon paikka', { last: 'Loppuosa', first: 'Alkuosa' }],
        r: ['Lohkon muoto', { round: 'Pyöristetty', square: 'Kulmikas', pill: 'Pilleri' }],
      },
    },
    word: { name: 'Tekstilogo' },
    icon: {
      name: 'Kuvake + teksti',
      opts: {
        lay: ['Asettelu', { h: 'Vierekkäin', v: 'Allekkain' }],
        base: ['Kuvakkeen tyyli', { none: 'Viiva', color: 'Värillinen viiva', fill: 'Laatalla' }],
      },
    },
    badge: {
      name: 'Nimikirjaintunnus',
      opts: {
        shape: [
          'Muoto',
          { round: 'Pyöristetty', circle: 'Ympyrä', square: 'Neliö', drop: 'Pisara' },
        ],
        n: ['Kirjaimia', { 1: 'Yksi', 2: 'Kaksi' }],
      },
    },
    accent: {
      name: 'Väritehoste',
      opts: {
        kind: [
          'Tehoste',
          {
            dot: 'Piste lopussa',
            under: 'Alleviivaus',
            letter: 'Yksi värillinen kirjain',
            top: 'Piste ylhäällä',
          },
        ],
      },
    },
    frame: {
      name: 'Kehys',
      opts: {
        kind: [
          'Kehys',
          { line: 'Yhdellä rivillä', two: 'Kahdella rivillä', pill: 'Jaettu pilleri' },
        ],
        sw: ['Viiva', { thin: 'Ohut', bold: 'Paksu' }],
      },
    },
    code: {
      name: 'Koodimerkit',
      opts: {
        kind: [
          'Merkki',
          { tag: 'Tagi </>', bracket: 'Hakasulkeet', path: 'Polku ~/', prompt: 'Pääte' },
        ],
      },
    },
    swap: {
      name: 'Kirjain kuviona',
      opts: {
        kind: [
          'Kuvio',
          {
            solid: 'Täysi ympyrä',
            half: 'Kaksivärinen ympyrä',
            target: 'Rengas ja piste',
            moon: 'Kuunsirppi',
          },
        ],
      },
    },
    tiles: {
      name: 'Kirjainlaatat',
      opts: {
        shape: ['Laatta', { square: 'Neliö', round: 'Pyöristetty', circle: 'Ympyrä' }],
        col: ['Väri', { one: 'Yksi väri', alt: 'Vuorotellen' }],
      },
    },
    weight: {
      name: 'Lihava ja kevyt',
      opts: { order: ['Järjestys', { bold: 'Lihava ensin', thin: 'Kevyt ensin' }] },
    },
    split: {
      name: 'Kaksivärinen jako',
      opts: {
        dir: ['Suunta', { v: 'Vasen / oikea', h: 'Ylä / ala', d: 'Vino' }],
      },
    },
    slice: {
      name: 'Leikatut kirjaimet',
      opts: { kind: ['Leikkaus', { shift: 'Siirretty', gap: 'Kapea rako', diag: 'Vino' }] },
    },
    overlap: {
      name: 'Limittyvät värit',
      opts: { ov: ['Limitys', { '.13': 'Vähemmän', '.22': 'Enemmän' }] },
    },
    pixel: {
      name: 'Pikseli',
      opts: { cur: ['Kohdistin', { none: 'Ei mitään', under: 'Alaviiva', block: 'Lohko' }] },
    },
    stack: {
      name: 'Kirjainruudukko',
      opts: {
        base: ['Taustalohko', { none: 'Pois', fill: 'Päällä' }],
        col: ['Väri', { one: 'Yksi väri', alt: 'Rivit vuorotellen' }],
      },
    },
    combo: {
      name: 'Tunnus + nimi',
      opts: {
        shape: [
          'Tunnuksen muoto',
          { round: 'Pyöristetty', circle: 'Ympyrä', square: 'Neliö', drop: 'Pisara' },
        ],
        n: ['Tunnuksen kirjaimet', { 1: 'Yksi', 2: 'Kaksi' }],
      },
    },
    pattern: {
      name: 'Nimikuvio',
      opts: {
        kind: ['Kuvio', { sq: 'Neliöt', dot: 'Pisteet', arc: 'Neljännesympyrät' }],
        v: ['Muunnelma', { 1: 'Nro 1', 2: 'Nro 2', 3: 'Nro 3', 4: 'Nro 4' }],
        txt: ['Nimi', { yes: 'Näytä', no: 'Vain kuvio' }],
      },
    },
    stripe: {
      name: 'Raidat',
      opts: {
        dir: ['Suunta', { h: 'Vaaka', d: 'Vino' }],
        n: ['Tiheys', { 7: 'Tiheä', 5: 'Harva' }],
      },
    },
    hop: {
      name: 'Pomppivat kirjaimet',
      opts: { kind: ['Liike', { updown: 'Ylös ja alas', arch: 'Kaari', tilt: 'Kallellaan' }] },
    },
    shadow: {
      name: 'Terävä varjo',
      opts: { kind: ['Varjo', { box: 'Laatikko', text: 'Teksti', pill: 'Pilleri' }] },
    },
    ring: {
      name: 'Teksti ympyrässä',
      opts: {
        mid: ['Keskellä', { icon: 'Kuvake', letter: 'Alkukirjain', none: 'Tyhjä' }],
        dot: ['Erotinpisteet', { yes: 'Päällä', no: 'Pois' }],
      },
    },
    crop: {
      name: 'Rajattu reuna',
      opts: { kind: ['Reuna', { bottom: 'Alareuna', top: 'Yläreuna', side: 'Sivut' }] },
    },
    tag: {
      name: 'Muotoiltu lappu',
      opts: {
        shape: [
          'Muoto',
          { bubble: 'Puhekupla', arrow: 'Nuoli', ticket: 'Pääsylippu', flag: 'Viiri' },
        ],
      },
    },
    sub: {
      name: 'Nimi + slogan',
      opts: {
        kind: [
          'Asettelu',
          { below: 'Pieni teksti alla', line: 'Ohut viiva välissä', side: 'Vierekkäin' },
        ],
      },
    },
    skew: {
      name: 'Vino nauha',
      opts: {
        kind: [
          'Tyyli',
          { band: 'Yksi nauha', two: 'Kaksivärinen', line: 'Kursiivi ja alleviivaus' },
        ],
      },
    },
  },

  // Kuvakeluokat
  fields: {
    food: 'Ruoka ja juoma',
    tech: 'Teknologia',
    design: 'Muotoilu',
    nature: 'Luonto',
    business: 'Liiketoiminta',
    education: 'Koulutus',
    health: 'Terveys',
    media: 'Media',
    travel: 'Matkailu',
  },

  reasons: {
    unusable: 'nimessä ei ole käyttökelpoisia merkkejä',
    latinOnly: 'vain latinalaisia kirjaimia',
    noLight: 'perinteisistä ja harvinaisista merkeistä ei ole kevyttä versiota',
    noPixel: 'pikselifontista puuttuu näitä merkkejä',
    tooShort: 'nimi on liian lyhyt',
    needsOA: 'nimessä pitää olla O tai A',
    upTo6: 'nimessä voi olla enintään 6 merkkiä',
    from4To12: 'nimessä pitää olla 4–12 merkkiä yhtä kirjoitusjärjestelmää',
    atLeast3: 'nimessä pitää olla vähintään 3 merkkiä',
    needsTagline: 'lisää slogan, niin näet tyylin',
  },
};

export default fi;
