import type { Messages } from '../messages';

/** Bahasa Melayu */
const ms: Messages = {
  homeTitle: 'Logoly, penjana logo: gaya PornHub dan lain-lain',
  homeDescription:
    'Taip nama dan lihat logo yang sudah siap, daripada gaya PornHub hingga tulisan minimalis. Ubah fon, warna dan susun atur, kemudian muat turun SVG, PDF atau PNG. Percuma dan bersumber terbuka.',

  home: 'Laman utama',
  menu: 'Menu',
  allStyles: 'Semua gaya',
  favorites: 'Disimpan',
  save: 'Simpan',

  pageTitle: 'Taip nama, lihat logo anda',
  faqTitle: 'Soalan lazim',
  faq: [
    [
      'Bolehkah saya gunakan logo ini secara komersial?',
      'Boleh. Semua fon bersumber terbuka (lesen OFL, Apache atau UFL) dan ikon pula daripada Lucide (lesen ISC). Kedua-duanya membenarkan penggunaan komersial. Sebelum menggunakan logo, pastikan nama dan reka bentuknya tidak bercanggah dengan tanda dagangan orang lain.',
    ],
    [
      'Adakah nama saya dihantar ke pelayan?',
      'Tidak. Logo dilukis dalam pelayar anda, dan logo yang disimpan kekal pada peranti ini. Fon tambahan dimuat turun daripada Google apabila anda melihatnya, tanpa menyertakan nama anda. Google Analytics dan Microsoft Clarity mengukur cara laman ini digunakan, tanpa menyertakan apa-apa yang anda taip.',
    ],
    [
      'Perlukah saya memasang fon untuk menggunakan SVG atau PDF?',
      'Tidak. Teksnya sudah ditukar kepada bentuk vektor, jadi rupanya sama di mana-mana.',
    ],
  ],

  name: 'Nama',
  namePlaceholder: 'Jenama, kedai atau projek',
  sub: 'Slogan, pilihan',
  subPlaceholder: 'Contohnya kopi dan roti',
  field: 'Industri, pilihan, untuk ikon',
  anyField: 'Semua',
  again: 'Logo lain',
  more: 'Tunjukkan lagi',
  filterLabel: 'Tapis mengikut gaya',
  all: 'Semua',
  moreStyles: 'Lebih banyak gaya',
  searchStyles: 'Cari gaya',
  noStyle: 'Gaya tidak ditemui.',
  styleGroups: {
    brand: 'Gaya jenama',
    text: 'Teks sahaja',
    shape: 'Blok dan bingkai',
    mark: 'Ikon dan corak',
    hidden: 'Disembunyikan buat masa ini',
  },
  missingNote: 'Ditinggalkan kerana tiada dalam fon: {chars}.',
  noFavorites: 'Belum ada logo yang disimpan. Tekan ikon hati pada logo yang anda suka.',
  noMatch: 'Gaya ini tidak sesuai dengan nama tersebut. Cuba gaya lain.',
  noUsableName: 'Nama ini tiada aksara yang boleh digunakan. Cuba huruf atau nombor.',
  loadingFonts: 'Memuatkan fon',
  loadedSize: ', {size} MB setakat ini',
  fontFailed: 'Fon gagal dimuatkan. Muat semula halaman untuk cuba lagi.',
  openCard: 'Laraskan: {style}',

  editor: 'Laraskan logo',
  previous: 'Sebelumnya',
  next: 'Seterusnya',
  undo: 'Buat asal',
  reset: 'Set semula',
  back: 'Kembali',
  subShort: 'Slogan',
  font: 'Fon',
  searchFonts: 'Cari fon',
  fontCategory: 'Kategori fon',
  allFonts: 'Semua',
  recommendedFonts: 'Disyorkan',
  fontCategories: {
    sans: 'Sans serif',
    serif: 'Serif',
    display: 'Hiasan',
    hand: 'Tulisan tangan',
    mono: 'Monospace',
  },
  fontCount: { other: '{count} fon' },
  noFont:
    'Tiada fon ditemui. Cuba nama fon lain, atau mungkin fon itu tiada aksara yang ada dalam nama anda.',
  loadingLibrary: 'Memuatkan lebih banyak fon…',
  libraryFailed: 'Fon lain gagal dimuatkan.',
  retry: 'Cuba lagi',
  italicFonts: 'Italik',
  slant: 'Tegak atau italik',
  slants: { upright: 'Tegak', italic: 'Italik' },
  weight: 'Ketebalan',
  weights: {
    100: 'Nipis',
    200: 'Ekstra ringan',
    300: 'Ringan',
    400: 'Biasa',
    500: 'Sederhana',
    600: 'Separa tebal',
    700: 'Tebal',
    800: 'Ekstra tebal',
    900: 'Paling tebal',
  },
  palette: 'Warna',
  paletteItem: 'Palet {number}',
  colors: {
    bg: 'Latar belakang',
    fg: 'Teks',
    ac: 'Aksen',
    on: 'Teks di atas aksen',
    c1: 'Warna 1',
    c2: 'Warna 2',
    c3: 'Warna 3',
  },
  swapColors: 'Tukar ganti warna latar dan teks',
  colorCode: '{color}, kod warna',
  badColor: 'Tulis kod seperti #FF9900 atau #F90',
  lines: 'Nama dalam',
  lineCounts: { 1: 'Satu baris', 2: 'Dua baris' },
  icon: 'Ikon',
  iconCategory: 'Kategori ikon',
  allIcons: 'Semua ikon',
  splitAt: 'Pisahkan selepas aksara ke-',
  letterCase: 'Huruf besar/kecil',
  cases: {
    as: 'Seperti ditaip',
    lower: 'huruf kecil',
    upper: 'HURUF BESAR',
    title: 'Huruf Besar Setiap Kata',
  },
  tracking: 'Jarak huruf',
  size: 'Saiz teks',
  flip: 'Terbalikkan teks',
  flips: { none: 'Tidak', h: 'Mendatar', v: 'Menegak', r: '180°' },
  markLetters: 'Bilangan huruf dalam ikon kecil',
  markCounts: { 1: 'Satu', 2: 'Dua' },
  mockNav: 'Bar navigasi',
  mockTab: 'Tab pelayar',
  mockApp: 'Ikon aplikasi',
  mockMono: 'Satu warna',
  notFit: '“{name}” tidak sesuai dengan “{style}”: {why}.',
  fontMissing: 'Ditinggalkan kerana tiada dalam fon: {chars}',
  lowContrast: 'Dua warna terlalu hampir sama, jadi teks mungkin sukar dibaca.',
  fontRetry: 'Fon gagal dimuatkan.',

  exportSize: 'Saiz',
  customSize: 'Tersuai',
  width: 'Lebar',
  height: 'Tinggi',
  sizeRange: 'Lebar dan tinggi mesti nombor bulat dari {min} hingga {max}.',
  withBackground: 'Latar belakang',
  square: 'Segi empat sama',
  downloadKit: 'Muat turun set penuh',
  singleFile: 'Satu fail',
  downloadIcons: 'Semua ikon laman',
  copySvg: 'Salin SVG',
  working: 'Memproses…',
  savedSvg: 'SVG telah dimuat turun.',
  savedPng: 'PNG telah dimuat turun.',
  savedGif: 'GIF telah dimuat turun.',
  savedPdf: 'PDF telah dimuat turun.',
  savedIco: 'favicon.ico telah dimuat turun.',
  savedIcons: 'Ikon laman web telah dimuat turun. Cara memasangnya ada dalam README.txt.',
  copied: 'SVG telah disalin. Anda boleh menampalnya dalam Figma dan alat lain yang serupa.',
  copyFailed: 'Pelayar menyekat penyalinan. Muat turun fail sebagai ganti.',
  saveFailed: 'Gagal disimpan. Cuba lagi, atau gunakan “Salin SVG”.',
  packing: 'Membungkus {step}/{total}…',
  savedKit: 'Set penuh telah dimuat turun. README.txt menerangkan setiap fail.',
  // README.txt dalam set penuh
  kit: {
    fileName: 'README.txt',
    title: 'Fail logo {name}',
    style: 'Gaya: {style}',
    font: 'Fon: {font} ({license}, percuma untuk kegunaan komersial)',
    icons: 'Ikon: Lucide (lesen ISC, percuma untuk kegunaan komersial)',
    colors: 'Warna',
    logoFolder:
      'folder logo: fail SVG dan PDF ialah fail vektor dan kekal tajam pada apa-apa saiz, jadi gunakannya untuk reka bentuk dan cetakan. Sisi panjang fail PNG ialah 2048 piksel.',
    withBackground: 'versi asal, dengan latar belakang',
    onLight: 'lut sinar, untuk latar cerah',
    onDark: 'lut sinar, untuk latar gelap',
    // ditambah selepas onLight atau onDark
    adjusted: ' (warna teks dilaraskan)',
    oneColor: 'satu warna, untuk cop, ukiran dan tera air',
    socialFolder:
      'folder social: gambar profil (avatar-800), imej segi empat sama dan pratonton pautan (1200x630).',
    iconFolder:
      'folder icon: ikon laman web dan aplikasi. Bucu app-icon-1024 tidak dibulatkan kerana gedung aplikasi akan membulatkannya.',
    siteRoot: 'Letakkan fail berikut dalam folder utama laman web anda:',
    siteHead: 'Tambahkan baris berikut pada <head>:',
    trademark:
      'Sebelum menggunakan logo, pastikan nama dan reka bentuknya tidak bercanggah dengan tanda dagangan orang lain.',
  },

  toasts: {
    favoriteRemoved: 'Dibuang daripada senarai disimpan.',
    favoriteUpdated: 'Logo yang disimpan telah dikemas kini.',
    changesKept: 'Perubahan anda kekal di dinding logo. Tekan ikon hati untuk menyimpannya.',
  },

  notAffiliated: 'Logoly tiada kaitan dengan Pornhub, YouTube, iQIYI, Youku atau Picas.',
  source: 'Kod sumber',
  notFoundTitle: 'Halaman tidak ditemui',
  backHome: 'Ke laman utama',
  crashTitle: 'Ada masalah berlaku',
  crashText:
    'Biasanya masalah ini selesai selepas halaman dimuat semula. Jika masih berlaku, beritahu kami di GitHub.',

  language: 'Bahasa',
  chooseLanguage: 'Pilih bahasa',
  searchLanguages: 'Cari bahasa',
  noLanguage: 'Bahasa tidak ditemui.',
  close: 'Tutup',

  stats: {
    title: 'Statistik lawatan',
    text: 'Bolehkah kami menggunakan Google Analytics dan Microsoft Clarity untuk melihat cara laman ini digunakan? Kedua-duanya menetapkan kuki dan merekodkan halaman yang anda buka, klik dan tatalan, tetapi bukan nama atau logo anda. Jika anda menolak, semuanya tetap berfungsi.',
    agree: 'Setuju',
    decline: 'Tolak',
    choice: 'Pilihan kuki',
  },

  // Halaman setiap gaya. {style} ialah nama gaya, contohnya Piksel
  makeTitle: 'Pembuat logo: {style}',
  makeDescription:
    'Taip nama dan terus lihat hasilnya dalam gaya “{style}”. Ubah fon, warna dan susun atur, kemudian muat turun SVG, PDF atau PNG. Percuma, termasuk untuk kegunaan komersial.',
  pornhubDescription:
    'Letakkan perkataan anda sendiri dalam logo gaya PornHub, sebelah-menyebelah atau bertindan. Ubah warna dan fon, kemudian muat turun PNG, SVG atau PDF untuk meme, siaran langsung atau slaid. Percuma dan tiada kaitan dengan Pornhub.',
  makeOne: 'Buat logo',

  // Pautan di bahagian bawah halaman
  pages: {
    about: 'Perihal',
    contact: 'Hubungi kami',
    privacy: 'Privasi',
    terms: 'Terma',
    licenses: 'Lesen fon dan ikon',
  },
  updated: 'Terakhir dikemas kini: {date}',
  // Hanya dipaparkan pada halaman terjemahan
  translated:
    'Ini ialah terjemahan. Jika terdapat perbezaan dengan [versi bahasa Inggeris]({english}), versi bahasa Inggeris terpakai.',

  // Nama setiap gaya, kemudian pilihannya: [nama pilihan, { nilai: nama }]
  styles: {
    pornhub: {
      name: 'Gaya PornHub',
      opts: {
        lay: ['Susun atur', { h: 'Sebelah-menyebelah', v: 'Bertindan' }],
        side: ['Kedudukan blok', { last: 'Separuh kedua', first: 'Separuh pertama' }],
      },
    },
    youtube: {
      name: 'Gaya YouTube',
      opts: {
        lay: ['Susun atur', { h: 'Sebelah-menyebelah', v: 'Bertindan' }],
        side: ['Kedudukan blok', { last: 'Separuh kedua', first: 'Separuh pertama' }],
      },
    },
    iqiyi: {
      name: 'Gaya iQIYI',
      opts: {
        gap: [
          'Bukaan bingkai',
          { side: 'Kiri dan kanan', corner: 'Dua penjuru', none: 'Tertutup' },
        ],
      },
    },
    youku: {
      name: 'Gaya Youku',
      opts: {
        lay: ['Susun atur', { h: 'Sebelah-menyebelah', v: 'Bertindan' }],
      },
    },
    picas: {
      name: 'Gaya Picas',
      opts: {
        slant: ['Tegak atau italik', { it: 'Italik', up: 'Tegak' }],
      },
    },
    play: {
      name: 'Butang main tiga warna',
      opts: {
        cut: ['Bentuk', { v: 'Potongan menegak', h: 'Potongan mendatar', step: 'Tiga anak panah' }],
        lay: ['Susun atur', { h: 'Sebelah-menyebelah', v: 'Bertindan' }],
        txt: ['Nama', { yes: 'Tunjukkan', no: 'Butang main sahaja' }],
      },
    },
    heart: {
      name: 'Hati daripada huruf',
      opts: {
        kind: ['Huruf', { tile: 'Atas jubin', bare: 'Tanpa jubin' }],
        n: ['Bilangan huruf', { 5: 'Kurang', 7: 'Lebih banyak' }],
        txt: ['Nama', { no: 'Hati sahaja', yes: 'Tunjukkan' }],
      },
    },
    block: {
      name: 'Blok warna',
      opts: {
        side: ['Kedudukan blok', { last: 'Separuh kedua', first: 'Separuh pertama' }],
        r: ['Bentuk blok', { round: 'Bucu bulat', square: 'Bucu tajam', pill: 'Kapsul' }],
      },
    },
    word: { name: 'Logo teks' },
    icon: {
      name: 'Ikon + teks',
      opts: {
        lay: ['Susun atur', { h: 'Sebelah-menyebelah', v: 'Bertindan' }],
        base: ['Gaya ikon', { none: 'Garisan', color: 'Garisan berwarna', fill: 'Atas petak' }],
      },
    },
    badge: {
      name: 'Lencana huruf awal',
      opts: {
        shape: [
          'Bentuk',
          { round: 'Bucu bulat', circle: 'Bulatan', square: 'Segi empat', drop: 'Titisan' },
        ],
        n: ['Huruf', { 1: 'Satu', 2: 'Dua' }],
      },
    },
    accent: {
      name: 'Aksen warna',
      opts: {
        kind: [
          'Aksen',
          {
            dot: 'Titik di hujung',
            under: 'Garis bawah',
            letter: 'Satu huruf berwarna',
            top: 'Titik di atas',
          },
        ],
      },
    },
    frame: {
      name: 'Bingkai',
      opts: {
        kind: ['Bingkai', { line: 'Satu baris', two: 'Dua baris', pill: 'Kapsul terbahagi' }],
        sw: ['Garisan', { thin: 'Nipis', bold: 'Tebal' }],
      },
    },
    code: {
      name: 'Simbol kod',
      opts: {
        kind: [
          'Simbol',
          { tag: 'Tag </>', bracket: 'Kurungan', path: 'Laluan ~/', prompt: 'Terminal' },
        ],
      },
    },
    swap: {
      name: 'Huruf jadi bentuk',
      opts: {
        kind: [
          'Bentuk',
          {
            solid: 'Bulatan penuh',
            half: 'Bulatan dua warna',
            target: 'Gelang dan titik',
            moon: 'Bulan sabit',
          },
        ],
      },
    },
    tiles: {
      name: 'Petak huruf',
      opts: {
        shape: ['Petak', { square: 'Segi empat', round: 'Bucu bulat', circle: 'Bulatan' }],
        col: ['Warna', { one: 'Satu warna', alt: 'Berselang-seli' }],
      },
    },
    weight: {
      name: 'Tebal dan ringan',
      opts: { order: ['Urutan', { bold: 'Tebal dahulu', thin: 'Ringan dahulu' }] },
    },
    split: {
      name: 'Belahan dua warna',
      opts: { dir: ['Arah', { v: 'Kiri / kanan', h: 'Atas / bawah', d: 'Pepenjuru' }] },
    },
    slice: {
      name: 'Dihiris',
      opts: { kind: ['Hirisan', { shift: 'Teranjak', gap: 'Celah nipis', diag: 'Pepenjuru' }] },
    },
    overlap: {
      name: 'Warna bertindih',
      opts: { ov: ['Pertindihan', { '.13': 'Kurang', '.22': 'Lebih' }] },
    },
    pixel: {
      name: 'Piksel',
      opts: { cur: ['Kursor', { none: 'Tiada', under: 'Garis bawah', block: 'Blok' }] },
    },
    stack: {
      name: 'Grid huruf',
      opts: {
        base: ['Blok latar', { none: 'Mati', fill: 'Hidup' }],
        col: ['Warna', { one: 'Satu warna', alt: 'Baris berselang-seli' }],
      },
    },
    combo: {
      name: 'Lencana + nama',
      opts: {
        shape: [
          'Bentuk lencana',
          { round: 'Bucu bulat', circle: 'Bulatan', square: 'Segi empat', drop: 'Titisan' },
        ],
        n: ['Huruf pada lencana', { 1: 'Satu', 2: 'Dua' }],
      },
    },
    pattern: {
      name: 'Corak nama',
      opts: {
        kind: ['Corak', { sq: 'Segi empat', dot: 'Titik', arc: 'Suku bulatan' }],
        v: ['Variasi', { 1: 'No. 1', 2: 'No. 2', 3: 'No. 3', 4: 'No. 4' }],
        txt: ['Nama', { yes: 'Tunjukkan', no: 'Corak sahaja' }],
      },
    },
    stripe: {
      name: 'Berjalur',
      opts: {
        dir: ['Arah', { h: 'Mendatar', d: 'Pepenjuru' }],
        n: ['Kepadatan', { 7: 'Halus', 5: 'Kasar' }],
      },
    },
    hop: {
      name: 'Huruf melompat',
      opts: { kind: ['Gerakan', { updown: 'Naik turun', arch: 'Melengkung', tilt: 'Senget' }] },
    },
    shadow: {
      name: 'Bayang tegas',
      opts: { kind: ['Bayang', { box: 'Kotak', text: 'Teks', pill: 'Kapsul' }] },
    },
    ring: {
      name: 'Teks melingkar',
      opts: {
        mid: ['Tengah', { icon: 'Ikon', letter: 'Huruf awal', none: 'Kosong' }],
        dot: ['Titik pemisah', { yes: 'Hidup', no: 'Mati' }],
      },
    },
    crop: {
      name: 'Tepi terpotong',
      opts: { kind: ['Tepi', { bottom: 'Bawah', top: 'Atas', side: 'Sisi' }] },
    },
    tag: {
      name: 'Label berbentuk',
      opts: {
        shape: [
          'Bentuk',
          { bubble: 'Belon dialog', arrow: 'Anak panah', ticket: 'Tiket', flag: 'Bendera' },
        ],
      },
    },
    sub: {
      name: 'Nama + slogan',
      opts: {
        kind: [
          'Susun atur',
          {
            below: 'Teks kecil di bawah',
            line: 'Garisan nipis di antara',
            side: 'Sebelah-menyebelah',
          },
        ],
      },
    },
    skew: {
      name: 'Jalur condong',
      opts: {
        kind: ['Gaya', { band: 'Satu jalur', two: 'Dua warna', line: 'Italik bergaris bawah' }],
      },
    },
  },

  // Kategori ikon
  fields: {
    food: 'Makanan dan minuman',
    tech: 'Teknologi',
    design: 'Reka bentuk',
    nature: 'Alam semula jadi',
    business: 'Perniagaan',
    education: 'Pendidikan',
    health: 'Kesihatan',
    media: 'Media',
    travel: 'Pelancongan',
  },

  // Sebab gaya tidak boleh digunakan. Dipaparkan dalam notFit dan dalam tetingkap gaya, jadi tanpa huruf besar dan noktah
  reasons: {
    unusable: 'nama tiada aksara yang boleh digunakan',
    latinOnly: 'untuk huruf Latin sahaja',
    noLight: 'aksara tradisional dan aksara jarang tiada ketebalan ringan',
    noPixel: 'fon piksel tiada aksara ini',
    tooShort: 'nama terlalu pendek',
    needsOA: 'nama perlu ada huruf O atau A',
    upTo6: 'nama boleh ada paling banyak 6 aksara',
    from4To12: 'nama perlu ada 4 hingga 12 aksara, tanpa mencampurkan sistem tulisan',
    atLeast3: 'nama perlu ada sekurang-kurangnya 3 aksara',
    needsTagline: 'tambahkan slogan untuk melihatnya',
  },
};

export default ms;
