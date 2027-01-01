import type { Messages } from '../messages';

/** Español */
const es: Messages = {
  homeTitle: 'Logoly, generador de logos: estilo PornHub y más',
  homeDescription:
    'Escribe un nombre y obtén logos terminados, del estilo PornHub al texto minimalista. Cambia la fuente, los colores y la disposición, y descarga SVG, PDF o PNG. Gratis y de código abierto.',

  home: 'Inicio',
  menu: 'Menú',
  allStyles: 'Todos los estilos',
  favorites: 'Guardados',
  save: 'Guardar',

  pageTitle: 'Escribe un nombre y mira tu logo',
  faqTitle: 'Preguntas frecuentes',
  faq: [
    [
      '¿Puedo usar los logos con fines comerciales?',
      'Sí. Las fuentes son de código abierto (licencia OFL, Apache o UFL) y los iconos son de Lucide (licencia ISC); todas estas licencias permiten el uso comercial. Antes de usar un logo, verifica que el nombre y el diseño no entren en conflicto con la marca de otra persona o empresa.',
    ],
    [
      '¿Se envía mi nombre a un servidor?',
      'No. Los logos se dibujan en tu navegador y los que guardas se quedan en este dispositivo. Las fuentes adicionales se descargan de Google cuando las ves, sin enviar tu nombre. Google Analytics y Microsoft Clarity miden cómo se usa el sitio, sin incluir nada de lo que escribes.',
    ],
    [
      '¿Tengo que instalar fuentes para usar el SVG o el PDF?',
      'No. El texto ya está convertido en trazados, así que se ve igual en todas partes.',
    ],
  ],

  name: 'Nombre',
  namePlaceholder: 'Marca, tienda o proyecto',
  sub: 'Eslogan, opcional',
  subPlaceholder: 'Por ejemplo, café y pan',
  field: 'Sector, opcional, para los iconos',
  anyField: 'Cualquiera',
  again: 'Generar otros',
  more: 'Mostrar más',
  filterLabel: 'Filtrar por estilo',
  all: 'Todos',
  moreStyles: 'Más estilos',
  searchStyles: 'Buscar estilo',
  noStyle: 'No se encontró ningún estilo.',
  styleGroups: {
    brand: 'Estilos de marcas',
    text: 'Solo texto',
    shape: 'Bloques y marcos',
    mark: 'Iconos y patrones',
    hidden: 'Ocultos por ahora',
  },
  missingNote: 'Se omitieron porque las fuentes no los incluyen: {chars}.',
  noFavorites: 'Todavía no hay nada guardado. Toca el corazón de un logo que te guste.',
  noMatch: 'Este estilo no va bien con el nombre. Prueba otro.',
  noUsableName: 'Este nombre no tiene caracteres utilizables. Prueba con letras o números.',
  loadingFonts: 'Cargando fuentes',
  loadedSize: ', {size} MB hasta ahora',
  fontFailed: 'No se pudo cargar la fuente. Actualiza la página para intentarlo de nuevo.',
  openCard: 'Ajustar: {style}',

  editor: 'Ajustar logo',
  previous: 'Anterior',
  next: 'Siguiente',
  undo: 'Deshacer',
  reset: 'Restaurar',
  back: 'Volver',
  subShort: 'Eslogan',
  font: 'Fuente',
  searchFonts: 'Buscar fuentes',
  fontCategory: 'Categoría de fuentes',
  allFonts: 'Todas',
  recommendedFonts: 'Recomendadas',
  fontCategories: {
    sans: 'Sin serifa',
    serif: 'Con serifa',
    display: 'Decorativas',
    hand: 'Manuscritas',
    mono: 'Monoespaciadas',
  },
  fontCount: {
    one: '{count} fuente',
    many: '{count} de fuentes',
    other: '{count} fuentes',
  },
  noFont:
    'No se encontraron fuentes. Prueba otro nombre; también puede que a la fuente le falte algún carácter de tu texto.',
  loadingLibrary: 'Cargando más fuentes…',
  libraryFailed: 'No se pudieron cargar más fuentes.',
  retry: 'Reintentar',
  italicFonts: 'Cursivas',
  slant: 'Normal o cursiva',
  slants: { upright: 'Normal', italic: 'Cursiva' },
  weight: 'Grosor',
  weights: {
    100: 'Fina',
    200: 'Extraligera',
    300: 'Ligera',
    400: 'Regular',
    500: 'Media',
    600: 'Seminegrita',
    700: 'Negrita',
    800: 'Extranegrita',
    900: 'Negra',
  },
  palette: 'Colores',
  paletteItem: 'Paleta {number}',
  colors: {
    bg: 'Fondo',
    fg: 'Texto',
    ac: 'Acento',
    on: 'Texto sobre acento',
    c1: 'Color 1',
    c2: 'Color 2',
    c3: 'Color 3',
  },
  swapColors: 'Intercambiar fondo y texto',
  colorCode: '{color}, código de color',
  badColor: 'Escribe el código así: #FF9900 o #F90',
  lines: 'Nombre en',
  lineCounts: { 1: 'Una línea', 2: 'Dos líneas' },
  icon: 'Icono',
  iconCategory: 'Categoría de iconos',
  allIcons: 'Todos los iconos',
  splitAt: 'Dividir después del carácter',
  letterCase: 'Mayúsculas y minúsculas',
  cases: {
    as: 'Como está escrito',
    lower: 'minúsculas',
    upper: 'MAYÚSCULAS',
    title: 'Iniciales Mayúsculas',
  },
  tracking: 'Espacio entre letras',
  size: 'Tamaño del texto',
  flip: 'Voltear el texto',
  flips: { none: 'No', h: 'Horizontal', v: 'Vertical', r: '180°' },
  markLetters: 'Letras en el icono pequeño',
  markCounts: { 1: 'Una', 2: 'Dos' },
  mockNav: 'Barra de navegación',
  mockTab: 'Pestaña del navegador',
  mockApp: 'Icono de app',
  mockMono: 'Un color',
  notFit: '“{name}” no funciona con “{style}”: {why}.',
  fontMissing: 'Se omitieron porque las fuentes no los incluyen: {chars}',
  lowContrast: 'Hay dos colores muy parecidos, así que el texto puede ser difícil de leer.',
  fontRetry: 'No se pudo cargar la fuente.',

  exportSize: 'Tamaño',
  customSize: 'Personalizado',
  width: 'Ancho',
  height: 'Alto',
  sizeRange: 'El ancho y el alto deben ser números enteros de {min} a {max}.',
  withBackground: 'Fondo',
  square: 'Cuadrado',
  downloadKit: 'Descargar kit',
  singleFile: 'Un solo archivo',
  downloadIcons: 'Todos los iconos',
  copySvg: 'Copiar SVG',
  working: 'Procesando…',
  savedSvg: 'SVG descargado.',
  savedPng: 'PNG descargado.',
  savedGif: 'GIF descargado.',
  savedPdf: 'PDF descargado.',
  savedIco: 'favicon.ico descargado.',
  savedIcons: 'Iconos web descargados. README.txt explica cómo añadirlos.',
  copied: 'SVG copiado. Puedes pegarlo en Figma y herramientas similares.',
  copyFailed: 'El navegador bloqueó la copia. Descarga el archivo.',
  saveFailed: 'No se guardó. Inténtalo de nuevo o usa “Copiar SVG”.',
  packing: 'Empaquetando {step}/{total}…',
  savedKit: 'Kit completo descargado. README.txt explica cada archivo.',
  // README.txt del kit completo
  kit: {
    fileName: 'README.txt',
    title: 'Archivos del logo de {name}',
    style: 'Estilo: {style}',
    font: 'Fuente: {font} ({license}, uso comercial gratuito)',
    icons: 'Iconos: Lucide (licencia ISC, uso comercial gratuito)',
    colors: 'Colores',
    logoFolder:
      'Carpeta logo: los archivos SVG y PDF son vectoriales y se ven nítidos a cualquier tamaño, así que úsalos para diseño e impresión. Los PNG miden 2048 píxeles en el lado más largo.',
    withBackground: 'el original, con su fondo',
    onLight: 'transparente, para fondos claros',
    onDark: 'transparente, para fondos oscuros',
    adjusted: ' (color del texto ajustado)',
    oneColor: 'un solo color, para sellos, grabados y marcas de agua',
    socialFolder:
      'Carpeta social: avatar (avatar-800), imagen cuadrada y vista previa de enlaces (1200x630).',
    iconFolder:
      'Carpeta icon: iconos para sitios web y apps. app-icon-1024 tiene las esquinas rectas porque las tiendas de apps las redondean.',
    siteRoot: 'Pon estos archivos en la raíz de tu sitio web:',
    siteHead: 'Añade estas líneas a <head>:',
    trademark:
      'Antes de usar el logo, verifica que el nombre y el diseño no entren en conflicto con la marca de otra persona o empresa.',
  },

  toasts: {
    favoriteRemoved: 'Quitado de guardados.',
    favoriteUpdated: 'Logo guardado actualizado.',
    changesKept: 'Tus cambios siguen en el mural. Toca el corazón para guardarlos.',
  },

  notAffiliated: 'Logoly no está afiliado a Pornhub, YouTube, iQIYI, Youku ni Picas.',
  source: 'Código fuente',
  notFoundTitle: 'Página no encontrada',
  backHome: 'Ir a la página de inicio',
  crashTitle: 'Algo salió mal',
  crashText: 'Suele bastar con actualizar la página. Si sigue ocurriendo, avísanos en GitHub.',

  language: 'Idioma',
  chooseLanguage: 'Elegir idioma',
  searchLanguages: 'Buscar idioma',
  noLanguage: 'No se encontró ningún idioma.',
  close: 'Cerrar',

  stats: {
    title: 'Estadísticas de visitas',
    text: '¿Podemos usar Google Analytics y Microsoft Clarity para ver cómo se usa el sitio? Instalan cookies y registran las páginas que abres, los clics y los desplazamientos, pero no tus nombres ni tus logos. Si lo rechazas, todo sigue funcionando.',
    agree: 'Aceptar',
    decline: 'Rechazar',
    choice: 'Opciones de cookies',
  },

  makeTitle: 'Creador de logos: {style}',
  makeDescription:
    'Escribe un nombre y míralo al instante con el estilo “{style}”. Cambia la fuente, los colores y la disposición, y descarga SVG, PDF o PNG. Gratis, también para uso comercial.',
  pornhubDescription:
    'Pon tus propias palabras en un logo con estilo PornHub, en línea o apilado. Cambia los colores y la fuente, y descarga PNG, SVG o PDF para un meme, un directo o una diapositiva. Gratis y sin relación con Pornhub.',
  makeOne: 'Crear uno',

  pages: {
    about: 'Acerca de',
    contact: 'Contacto',
    privacy: 'Privacidad',
    terms: 'Términos',
    licenses: 'Licencias de fuentes e iconos',
  },
  updated: 'Última actualización: {date}',
  translated:
    'Esta es una traducción. Si difiere de la [versión en inglés]({english}), se aplica la versión en inglés.',

  styles: {
    pornhub: {
      name: 'Estilo PornHub',
      opts: {
        lay: ['Disposición', { h: 'Lado a lado', v: 'Apilada' }],
        side: ['Posición del bloque', { last: 'Segunda mitad', first: 'Primera mitad' }],
      },
    },
    youtube: {
      name: 'Estilo YouTube',
      opts: {
        lay: ['Disposición', { h: 'Lado a lado', v: 'Apilada' }],
        side: ['Posición del bloque', { last: 'Segunda mitad', first: 'Primera mitad' }],
      },
    },
    iqiyi: {
      name: 'Estilo iQIYI',
      opts: {
        gap: [
          'Abertura del marco',
          { side: 'Izquierda y derecha', corner: 'Dos esquinas', none: 'Cerrado' },
        ],
      },
    },
    youku: {
      name: 'Estilo Youku',
      opts: {
        lay: ['Disposición', { h: 'Lado a lado', v: 'Apilada' }],
      },
    },
    picas: {
      name: 'Estilo Picas',
      opts: {
        slant: ['Normal o cursiva', { it: 'Cursiva', up: 'Normal' }],
      },
    },
    play: {
      name: 'Botón de reproducir tricolor',
      opts: {
        cut: ['Forma', { v: 'Cortes verticales', h: 'Cortes horizontales', step: 'Tres flechas' }],
        lay: ['Disposición', { h: 'Lado a lado', v: 'Apilada' }],
        txt: ['Nombre', { yes: 'Mostrar', no: 'Solo el botón' }],
      },
    },
    heart: {
      name: 'Corazón de letras',
      opts: {
        kind: ['Letras', { tile: 'Sobre fichas', bare: 'Sin fichas' }],
        n: ['Cantidad', { 5: 'Menos', 7: 'Más' }],
        txt: ['Nombre', { no: 'Solo el corazón', yes: 'Mostrar' }],
      },
    },
    block: {
      name: 'Bloque de color',
      opts: {
        side: ['Posición del bloque', { last: 'Segunda mitad', first: 'Primera mitad' }],
        r: ['Forma del bloque', { round: 'Redondeado', square: 'Recto', pill: 'Cápsula' }],
      },
    },
    word: { name: 'Solo texto' },
    icon: {
      name: 'Icono + texto',
      opts: {
        lay: ['Disposición', { h: 'Lado a lado', v: 'Apilada' }],
        base: [
          'Estilo del icono',
          { none: 'De línea', color: 'De línea en color', fill: 'Con fondo' },
        ],
      },
    },
    badge: {
      name: 'Insignia con inicial',
      opts: {
        shape: [
          'Forma',
          { round: 'Redondeada', circle: 'Círculo', square: 'Cuadrado', drop: 'Gota' },
        ],
        n: ['Letras', { 1: 'Una', 2: 'Dos' }],
      },
    },
    accent: {
      name: 'Detalle de color',
      opts: {
        kind: [
          'Detalle',
          {
            dot: 'Punto final',
            under: 'Subrayado',
            letter: 'Una letra en color',
            top: 'Punto arriba',
          },
        ],
      },
    },
    frame: {
      name: 'Con marco',
      opts: {
        kind: ['Marco', { line: 'Una línea', two: 'Dos líneas', pill: 'Cápsula dividida' }],
        sw: ['Trazo', { thin: 'Fino', bold: 'Grueso' }],
      },
    },
    code: {
      name: 'Símbolos de código',
      opts: {
        kind: [
          'Símbolo',
          { tag: 'Etiqueta </>', bracket: 'Corchetes', path: 'Ruta ~/', prompt: 'Terminal' },
        ],
      },
    },
    swap: {
      name: 'Letra como forma',
      opts: {
        kind: [
          'Forma',
          {
            solid: 'Círculo relleno',
            half: 'Círculo bicolor',
            target: 'Anillo y punto',
            moon: 'Media luna',
          },
        ],
      },
    },
    tiles: {
      name: 'Letras en fichas',
      opts: {
        shape: ['Ficha', { square: 'Cuadrada', round: 'Redondeada', circle: 'Circular' }],
        col: ['Color', { one: 'Un color', alt: 'Alterno' }],
      },
    },
    weight: {
      name: 'Negrita y ligera',
      opts: { order: ['Orden', { bold: 'Negrita primero', thin: 'Ligera primero' }] },
    },
    split: {
      name: 'Corte bicolor',
      opts: {
        dir: ['Dirección', { v: 'Izquierda / derecha', h: 'Arriba / abajo', d: 'Diagonal' }],
      },
    },
    slice: {
      name: 'Letras cortadas',
      opts: { kind: ['Corte', { shift: 'Desplazado', gap: 'Ranura fina', diag: 'Diagonal' }] },
    },
    overlap: {
      name: 'Colores superpuestos',
      opts: { ov: ['Superposición', { '.13': 'Menos', '.22': 'Más' }] },
    },
    pixel: {
      name: 'Píxel',
      opts: { cur: ['Cursor', { none: 'Ninguno', under: 'Guion bajo', block: 'Bloque' }] },
    },
    stack: {
      name: 'Cuadrícula de letras',
      opts: {
        base: ['Bloque de fondo', { none: 'No', fill: 'Sí' }],
        col: ['Color', { one: 'Un color', alt: 'Filas alternas' }],
      },
    },
    combo: {
      name: 'Insignia + nombre',
      opts: {
        shape: [
          'Forma de la insignia',
          { round: 'Redondeada', circle: 'Círculo', square: 'Cuadrado', drop: 'Gota' },
        ],
        n: ['Letras de la insignia', { 1: 'Una', 2: 'Dos' }],
      },
    },
    pattern: {
      name: 'Patrón del nombre',
      opts: {
        kind: ['Patrón', { sq: 'Cuadrados', dot: 'Puntos', arc: 'Cuartos de círculo' }],
        v: ['Variación', { 1: 'N.º 1', 2: 'N.º 2', 3: 'N.º 3', 4: 'N.º 4' }],
        txt: ['Nombre', { yes: 'Mostrar', no: 'Solo el patrón' }],
      },
    },
    stripe: {
      name: 'A rayas',
      opts: {
        dir: ['Dirección', { h: 'Horizontal', d: 'Diagonal' }],
        n: ['Rayas', { 7: 'Finas', 5: 'Gruesas' }],
      },
    },
    hop: {
      name: 'Letras saltarinas',
      opts: {
        kind: ['Movimiento', { updown: 'Arriba y abajo', arch: 'Arco', tilt: 'Inclinado' }],
      },
    },
    shadow: {
      name: 'Sombra dura',
      opts: { kind: ['Sombra', { box: 'Recuadro', text: 'Texto', pill: 'Cápsula' }] },
    },
    ring: {
      name: 'Texto en círculo',
      opts: {
        mid: ['Centro', { icon: 'Icono', letter: 'Inicial', none: 'Vacío' }],
        dot: ['Puntos separadores', { yes: 'Sí', no: 'No' }],
      },
    },
    crop: {
      name: 'Borde recortado',
      opts: { kind: ['Borde', { bottom: 'Inferior', top: 'Superior', side: 'Lados' }] },
    },
    tag: {
      name: 'Etiqueta con forma',
      opts: {
        shape: [
          'Forma',
          { bubble: 'Globo de texto', arrow: 'Flecha', ticket: 'Ticket', flag: 'Bandera' },
        ],
      },
    },
    sub: {
      name: 'Nombre + eslogan',
      opts: {
        kind: [
          'Disposición',
          { below: 'Texto pequeño debajo', line: 'Línea fina en medio', side: 'Lado a lado' },
        ],
      },
    },
    skew: {
      name: 'Banda inclinada',
      opts: {
        kind: ['Estilo', { band: 'Una banda', two: 'Bicolor', line: 'Cursiva con subrayado' }],
      },
    },
  },

  fields: {
    food: 'Comida y bebida',
    tech: 'Tecnología',
    design: 'Diseño',
    nature: 'Naturaleza',
    business: 'Negocios',
    education: 'Educación',
    health: 'Salud',
    media: 'Medios',
    travel: 'Viajes',
  },

  reasons: {
    unusable: 'el nombre no tiene caracteres utilizables',
    latinOnly: 'solo admite letras latinas',
    noLight: 'los caracteres tradicionales y poco comunes no tienen versión ligera',
    noPixel: 'a la fuente de píxeles le faltan estos caracteres',
    tooShort: 'el nombre es demasiado corto',
    needsOA: 'el nombre necesita una O o una A',
    upTo6: 'el nombre puede tener 6 caracteres como máximo',
    from4To12: 'el nombre debe tener entre 4 y 12 caracteres, sin mezclar sistemas de escritura',
    atLeast3: 'el nombre necesita al menos 3 caracteres',
    needsTagline: 'añade un eslogan para verlo',
  },
};

export default es;
