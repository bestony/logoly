import type { Messages } from '../messages';

/** Bahasa Indonesia */
const id: Messages = {
  homeTitle: 'Logoly, generator logo: gaya PornHub dan lainnya',
  homeDescription:
    'Ketik nama dan lihat logo yang sudah jadi, dari gaya PornHub sampai tulisan minimalis. Ubah font, warna, dan tata letak, lalu unduh SVG, PDF, atau PNG. Gratis dan open source.',

  home: 'Beranda',
  menu: 'Menu',
  allStyles: 'Semua gaya',
  favorites: 'Tersimpan',
  save: 'Simpan',

  pageTitle: 'Ketik nama, lihat logo Anda',
  faqTitle: 'Pertanyaan umum',
  faq: [
    [
      'Apakah logonya boleh dipakai secara komersial?',
      'Boleh. Semua font bersifat open source (lisensi OFL, Apache, atau UFL) dan ikonnya berasal dari Lucide (lisensi ISC). Keduanya boleh dipakai secara komersial. Sebelum memakai logo, pastikan nama dan desainnya tidak berbenturan dengan merek dagang orang lain.',
    ],
    [
      'Apakah nama saya dikirim ke server?',
      'Tidak. Logo digambar di browser Anda, dan logo yang disimpan tetap ada di perangkat ini. Font tambahan diunduh dari Google saat Anda melihatnya, tanpa menyertakan nama Anda. Google Analytics dan Microsoft Clarity mengukur penggunaan situs, tanpa menyertakan apa pun yang Anda ketik.',
    ],
    [
      'Apakah saya perlu memasang font untuk memakai SVG atau PDF?',
      'Tidak. Teksnya sudah diubah menjadi kurva, jadi tampilannya sama di mana pun.',
    ],
  ],

  name: 'Nama',
  namePlaceholder: 'Merek, toko, atau proyek',
  sub: 'Slogan, opsional',
  subPlaceholder: 'Misalnya kopi dan roti',
  field: 'Bidang usaha, opsional, untuk ikon',
  anyField: 'Semua',
  again: 'Logo lain',
  more: 'Tampilkan lagi',
  filterLabel: 'Filter menurut gaya',
  all: 'Semua',
  moreStyles: 'Gaya lainnya',
  searchStyles: 'Cari gaya',
  noStyle: 'Gaya tidak ditemukan.',
  styleGroups: {
    brand: 'Gaya merek',
    text: 'Hanya teks',
    shape: 'Blok dan bingkai',
    mark: 'Ikon dan pola',
    hidden: 'Disembunyikan saat ini',
  },
  missingNote: 'Dihilangkan karena tidak ada di font: {chars}.',
  noFavorites: 'Belum ada yang disimpan. Tekan ikon hati pada logo yang Anda suka.',
  noMatch: 'Gaya ini tidak cocok untuk nama tersebut. Coba gaya lain.',
  noUsableName: 'Nama ini tidak berisi karakter yang bisa dipakai. Coba huruf atau angka.',
  loadingFonts: 'Memuat font',
  loadedSize: ', sudah {size} MB',
  fontFailed: 'Font gagal dimuat. Muat ulang halaman untuk mencoba lagi.',
  openCard: 'Sesuaikan: {style}',

  editor: 'Sesuaikan logo',
  previous: 'Sebelumnya',
  next: 'Berikutnya',
  undo: 'Urungkan',
  reset: 'Reset',
  back: 'Kembali',
  subShort: 'Slogan',
  font: 'Font',
  searchFonts: 'Cari font',
  fontCategory: 'Kategori font',
  allFonts: 'Semua',
  recommendedFonts: 'Rekomendasi',
  fontCategories: {
    sans: 'Sans serif',
    serif: 'Serif',
    display: 'Dekoratif',
    hand: 'Tulisan tangan',
    mono: 'Monospace',
  },
  fontCount: { other: '{count} font' },
  noFont:
    'Font tidak ditemukan. Coba nama font lain, atau mungkin font itu tidak punya karakter yang ada di nama Anda.',
  loadingLibrary: 'Memuat font lainnya…',
  libraryFailed: 'Font lainnya gagal dimuat.',
  retry: 'Coba lagi',
  italicFonts: 'Miring',
  slant: 'Tegak atau miring',
  slants: { upright: 'Tegak', italic: 'Miring' },
  weight: 'Ketebalan',
  weights: {
    100: 'Tipis',
    200: 'Ekstra ringan',
    300: 'Ringan',
    400: 'Reguler',
    500: 'Medium',
    600: 'Semi tebal',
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
  swapColors: 'Tukar warna latar dan teks',
  colorCode: '{color}, kode warna',
  badColor: 'Tulis kodenya seperti #FF9900 atau #F90',
  lines: 'Nama dalam',
  lineCounts: { 1: 'Satu baris', 2: 'Dua baris' },
  icon: 'Ikon',
  iconCategory: 'Kategori ikon',
  allIcons: 'Semua ikon',
  splitAt: 'Pisahkan setelah karakter ke-',
  letterCase: 'Huruf besar/kecil',
  cases: {
    as: 'Sesuai ketikan',
    lower: 'huruf kecil',
    upper: 'HURUF BESAR',
    title: 'Awal Kata Besar',
  },
  tracking: 'Jarak huruf',
  size: 'Ukuran teks',
  flip: 'Balik teks',
  flips: { none: 'Tidak', h: 'Horizontal', v: 'Vertikal', r: '180°' },
  markLetters: 'Jumlah huruf di ikon kecil',
  markCounts: { 1: 'Satu', 2: 'Dua' },
  mockNav: 'Bilah navigasi',
  mockTab: 'Tab browser',
  mockApp: 'Ikon aplikasi',
  mockMono: 'Satu warna',
  notFit: '“{name}” tidak cocok untuk “{style}”: {why}.',
  fontMissing: 'Dihilangkan karena tidak ada di font: {chars}',
  lowContrast: 'Ada dua warna yang sangat mirip, jadi teks mungkin sulit dibaca.',
  fontRetry: 'Font gagal dimuat.',

  exportSize: 'Ukuran',
  customSize: 'Khusus',
  width: 'Lebar',
  height: 'Tinggi',
  sizeRange: 'Lebar dan tinggi harus bilangan bulat dari {min} sampai {max}.',
  withBackground: 'Latar belakang',
  square: 'Persegi',
  downloadKit: 'Unduh paket lengkap',
  singleFile: 'Satu file',
  downloadIcons: 'Semua ikon situs',
  copySvg: 'Salin SVG',
  working: 'Memproses…',
  savedSvg: 'SVG diunduh.',
  savedPng: 'PNG diunduh.',
  savedGif: 'GIF diunduh.',
  savedPdf: 'PDF diunduh.',
  savedIco: 'favicon.ico diunduh.',
  savedIcons: 'Ikon situs web diunduh. Cara memasangnya ada di README.txt.',
  copied: 'SVG disalin. Anda bisa menempelkannya di Figma dan alat serupa.',
  copyFailed: 'Browser memblokir penyalinan. Unduh filenya saja.',
  saveFailed: 'Gagal disimpan. Coba lagi, atau gunakan “Salin SVG”.',
  packing: 'Mengemas {step}/{total}…',
  savedKit: 'Paket lengkap diunduh. README.txt menjelaskan setiap file.',
  // README.txt di dalam paket lengkap
  kit: {
    fileName: 'README.txt',
    title: 'File logo {name}',
    style: 'Gaya: {style}',
    font: 'Font: {font} ({license}, gratis untuk penggunaan komersial)',
    icons: 'Ikon: Lucide (lisensi ISC, gratis untuk penggunaan komersial)',
    colors: 'Warna',
    logoFolder:
      'folder logo: file SVG dan PDF berformat vektor dan tetap tajam di ukuran apa pun, jadi gunakan untuk desain dan cetak. Sisi panjang file PNG berukuran 2048 piksel.',
    withBackground: 'versi asli, dengan latar belakang',
    onLight: 'transparan, untuk latar terang',
    onDark: 'transparan, untuk latar gelap',
    // ditambahkan setelah onLight atau onDark
    adjusted: ' (warna teks disesuaikan)',
    oneColor: 'satu warna, untuk stempel, ukiran, dan watermark',
    socialFolder:
      'folder social: foto profil (avatar-800), gambar persegi, dan pratinjau tautan (1200x630).',
    iconFolder:
      'folder icon: ikon situs web dan aplikasi. Sudut app-icon-1024 tidak membulat karena toko aplikasi akan membulatkannya.',
    siteRoot: 'Letakkan file berikut di folder utama situs web Anda:',
    siteHead: 'Tambahkan baris berikut ke <head>:',
    trademark:
      'Sebelum memakai logo, pastikan nama dan desainnya tidak berbenturan dengan merek dagang orang lain.',
  },

  toasts: {
    favoriteRemoved: 'Dihapus dari daftar tersimpan.',
    favoriteUpdated: 'Logo tersimpan diperbarui.',
    changesKept: 'Perubahan Anda tetap ada di dinding logo. Tekan ikon hati untuk menyimpannya.',
  },

  notAffiliated: 'Logoly tidak berafiliasi dengan Pornhub, YouTube, iQIYI, Youku, atau Picas.',
  source: 'Kode sumber',
  notFoundTitle: 'Halaman tidak ditemukan',
  backHome: 'Ke beranda',
  crashTitle: 'Terjadi kesalahan',
  crashText:
    'Biasanya cukup dengan memuat ulang halaman. Kalau terus terjadi, beri tahu kami di GitHub.',

  language: 'Bahasa',
  chooseLanguage: 'Pilih bahasa',
  searchLanguages: 'Cari bahasa',
  noLanguage: 'Bahasa tidak ditemukan.',
  close: 'Tutup',

  stats: {
    title: 'Statistik kunjungan',
    text: 'Bolehkah kami menggunakan Google Analytics dan Microsoft Clarity untuk melihat cara situs ini digunakan? Keduanya memasang cookie dan merekam halaman yang Anda buka, klik, dan guliran, tetapi bukan nama atau logo Anda. Jika Anda menolak, semuanya tetap berfungsi.',
    agree: 'Setuju',
    decline: 'Tolak',
    choice: 'Pilihan cookie',
  },

  // Halaman setiap gaya. {style} adalah nama gaya, misalnya Piksel
  makeTitle: 'Pembuat logo: {style}',
  makeDescription:
    'Ketik nama dan langsung lihat hasilnya dalam gaya “{style}”. Ubah font, warna, dan tata letak, lalu unduh SVG, PDF, atau PNG. Gratis, juga untuk penggunaan komersial.',
  pornhubDescription:
    'Pasang kata-kata Anda sendiri di logo bergaya PornHub, berdampingan atau bersusun. Ubah warna dan font, lalu unduh PNG, SVG, atau PDF untuk meme, siaran langsung, atau slide. Gratis dan tidak terkait dengan Pornhub.',
  makeOne: 'Buat logo',

  // Tautan di bagian bawah halaman
  pages: {
    about: 'Tentang',
    contact: 'Kontak',
    privacy: 'Privasi',
    terms: 'Ketentuan',
    licenses: 'Lisensi font dan ikon',
  },
  updated: 'Terakhir diperbarui: {date}',
  // Hanya tampil di halaman terjemahan
  translated:
    'Ini adalah terjemahan. Jika berbeda dari [versi bahasa Inggris]({english}), versi bahasa Inggris yang berlaku.',

  // Nama setiap gaya, lalu pilihannya: [nama pilihan, { nilai: nama }]
  styles: {
    pornhub: {
      name: 'Gaya PornHub',
      opts: {
        lay: ['Tata letak', { h: 'Berdampingan', v: 'Bertumpuk' }],
        side: ['Posisi blok', { last: 'Paruh kedua', first: 'Paruh pertama' }],
      },
    },
    youtube: {
      name: 'Gaya YouTube',
      opts: {
        lay: ['Tata letak', { h: 'Berdampingan', v: 'Bertumpuk' }],
        side: ['Posisi blok', { last: 'Paruh kedua', first: 'Paruh pertama' }],
      },
    },
    iqiyi: {
      name: 'Gaya iQIYI',
      opts: {
        gap: ['Celah bingkai', { side: 'Kiri dan kanan', corner: 'Dua sudut', none: 'Tertutup' }],
      },
    },
    youku: {
      name: 'Gaya Youku',
      opts: {
        lay: ['Tata letak', { h: 'Berdampingan', v: 'Bertumpuk' }],
      },
    },
    picas: {
      name: 'Gaya Picas',
      opts: {
        slant: ['Tegak atau miring', { it: 'Miring', up: 'Tegak' }],
      },
    },
    play: {
      name: 'Tombol putar tiga warna',
      opts: {
        cut: ['Bentuk', { v: 'Potongan vertikal', h: 'Potongan horizontal', step: 'Tiga panah' }],
        lay: ['Tata letak', { h: 'Berdampingan', v: 'Bertumpuk' }],
        txt: ['Nama', { yes: 'Tampilkan', no: 'Tombol putar saja' }],
      },
    },
    heart: {
      name: 'Hati dari huruf',
      opts: {
        kind: ['Huruf', { tile: 'Di atas ubin', bare: 'Tanpa ubin' }],
        n: ['Jumlah huruf', { 5: 'Lebih sedikit', 7: 'Lebih banyak' }],
        txt: ['Nama', { no: 'Hati saja', yes: 'Tampilkan' }],
      },
    },
    block: {
      name: 'Blok warna',
      opts: {
        side: ['Posisi blok', { last: 'Paruh kedua', first: 'Paruh pertama' }],
        r: ['Bentuk blok', { round: 'Membulat', square: 'Siku', pill: 'Kapsul' }],
      },
    },
    word: { name: 'Logo teks' },
    icon: {
      name: 'Ikon + teks',
      opts: {
        lay: ['Tata letak', { h: 'Berdampingan', v: 'Bertumpuk' }],
        base: ['Gaya ikon', { none: 'Garis', color: 'Garis berwarna', fill: 'Di atas kotak' }],
      },
    },
    badge: {
      name: 'Lencana inisial',
      opts: {
        shape: [
          'Bentuk',
          { round: 'Membulat', circle: 'Lingkaran', square: 'Persegi', drop: 'Tetesan' },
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
            dot: 'Titik di akhir',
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
        kind: ['Bingkai', { line: 'Satu baris', two: 'Dua baris', pill: 'Kapsul terbagi' }],
        sw: ['Garis', { thin: 'Tipis', bold: 'Tebal' }],
      },
    },
    code: {
      name: 'Simbol kode',
      opts: {
        kind: [
          'Simbol',
          { tag: 'Tag </>', bracket: 'Kurung', path: 'Path ~/', prompt: 'Terminal' },
        ],
      },
    },
    swap: {
      name: 'Huruf jadi bentuk',
      opts: {
        kind: [
          'Bentuk',
          {
            solid: 'Lingkaran penuh',
            half: 'Lingkaran dua warna',
            target: 'Cincin dan titik',
            moon: 'Bulan sabit',
          },
        ],
      },
    },
    tiles: {
      name: 'Kotak huruf',
      opts: {
        shape: ['Kotak', { square: 'Persegi', round: 'Membulat', circle: 'Lingkaran' }],
        col: ['Warna', { one: 'Satu warna', alt: 'Selang-seling' }],
      },
    },
    weight: {
      name: 'Tebal dan ringan',
      opts: { order: ['Urutan', { bold: 'Tebal dulu', thin: 'Ringan dulu' }] },
    },
    split: {
      name: 'Belah dua warna',
      opts: { dir: ['Arah', { v: 'Kiri / kanan', h: 'Atas / bawah', d: 'Diagonal' }] },
    },
    slice: {
      name: 'Terpotong',
      opts: { kind: ['Potongan', { shift: 'Bergeser', gap: 'Celah tipis', diag: 'Diagonal' }] },
    },
    overlap: {
      name: 'Warna tumpang tindih',
      opts: { ov: ['Tumpang tindih', { '.13': 'Sedikit', '.22': 'Banyak' }] },
    },
    pixel: {
      name: 'Piksel',
      opts: { cur: ['Kursor', { none: 'Tanpa', under: 'Garis bawah', block: 'Blok' }] },
    },
    stack: {
      name: 'Susunan huruf',
      opts: {
        base: ['Blok latar', { none: 'Nonaktif', fill: 'Aktif' }],
        col: ['Warna', { one: 'Satu warna', alt: 'Selang-seling per baris' }],
      },
    },
    combo: {
      name: 'Lencana + nama',
      opts: {
        shape: [
          'Bentuk lencana',
          { round: 'Membulat', circle: 'Lingkaran', square: 'Persegi', drop: 'Tetesan' },
        ],
        n: ['Huruf di lencana', { 1: 'Satu', 2: 'Dua' }],
      },
    },
    pattern: {
      name: 'Pola nama',
      opts: {
        kind: ['Pola', { sq: 'Persegi', dot: 'Titik', arc: 'Seperempat lingkaran' }],
        v: ['Variasi', { 1: 'No. 1', 2: 'No. 2', 3: 'No. 3', 4: 'No. 4' }],
        txt: ['Nama', { yes: 'Tampilkan', no: 'Pola saja' }],
      },
    },
    stripe: {
      name: 'Bergaris',
      opts: {
        dir: ['Arah', { h: 'Horizontal', d: 'Diagonal' }],
        n: ['Kerapatan', { 7: 'Rapat', 5: 'Renggang' }],
      },
    },
    hop: {
      name: 'Huruf melompat',
      opts: { kind: ['Gerakan', { updown: 'Naik turun', arch: 'Melengkung', tilt: 'Miring' }] },
    },
    shadow: {
      name: 'Bayangan tegas',
      opts: { kind: ['Bayangan', { box: 'Kotak', text: 'Teks', pill: 'Kapsul' }] },
    },
    ring: {
      name: 'Teks melingkar',
      opts: {
        mid: ['Tengah', { icon: 'Ikon', letter: 'Inisial', none: 'Kosong' }],
        dot: ['Titik pemisah', { yes: 'Aktif', no: 'Nonaktif' }],
      },
    },
    crop: {
      name: 'Tepi terpotong',
      opts: { kind: ['Tepi', { bottom: 'Bawah', top: 'Atas', side: 'Samping' }] },
    },
    tag: {
      name: 'Label berbentuk',
      opts: {
        shape: [
          'Bentuk',
          { bubble: 'Balon ucapan', arrow: 'Panah', ticket: 'Tiket', flag: 'Bendera' },
        ],
      },
    },
    sub: {
      name: 'Nama + slogan',
      opts: {
        kind: [
          'Tata letak',
          {
            below: 'Teks kecil di bawah',
            line: 'Garis tipis di antaranya',
            side: 'Berdampingan',
          },
        ],
      },
    },
    skew: {
      name: 'Pita miring',
      opts: {
        kind: ['Gaya', { band: 'Satu pita', two: 'Dua warna', line: 'Miring bergaris bawah' }],
      },
    },
  },

  // Kategori ikon
  fields: {
    food: 'Makanan dan minuman',
    tech: 'Teknologi',
    design: 'Desain',
    nature: 'Alam',
    business: 'Bisnis',
    education: 'Pendidikan',
    health: 'Kesehatan',
    media: 'Media',
    travel: 'Perjalanan',
  },

  // Alasan sebuah gaya tidak bisa dipakai. Tampil di dalam notFit dan di jendela gaya, jadi tanpa huruf besar dan titik
  reasons: {
    unusable: 'nama tidak berisi karakter yang bisa dipakai',
    latinOnly: 'hanya untuk huruf Latin',
    noLight: 'karakter tradisional dan langka tidak punya ketebalan ringan',
    noPixel: 'font piksel tidak punya karakter ini',
    tooShort: 'nama terlalu pendek',
    needsOA: 'nama harus mengandung huruf O atau A',
    upTo6: 'nama maksimal 6 karakter',
    from4To12: 'nama harus terdiri dari 4 sampai 12 karakter, tanpa mencampur sistem tulisan',
    atLeast3: 'nama minimal 3 karakter',
    needsTagline: 'tambahkan slogan untuk melihatnya',
  },
};

export default id;
