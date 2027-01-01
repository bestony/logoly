import type { Messages } from '../messages';

/** Português (Portugal) */
const ptPt: Messages = {
  homeTitle: 'Logoly, gerador de logótipos: estilo PornHub e mais',
  homeDescription:
    'Escreva um nome e veja logótipos prontos, do estilo PornHub ao texto minimalista. Altere o tipo de letra, as cores e a disposição e transfira em SVG, PDF ou PNG. Gratuito e de código aberto.',

  home: 'Início',
  menu: 'Menu',
  allStyles: 'Todos os estilos',
  favorites: 'Guardados',
  save: 'Guardar',

  pageTitle: 'Escreva um nome, veja o seu logótipo',
  faqTitle: 'Perguntas frequentes',
  faq: [
    [
      'Posso usar os logótipos para fins comerciais?',
      'Sim. Os tipos de letra são de código aberto (licença OFL, Apache ou UFL) e os ícones são do Lucide (licença ISC); todas estas licenças permitem a utilização comercial. Antes de usar um logótipo, verifique se o nome e o design não entram em conflito com a marca de outra pessoa ou empresa.',
    ],
    [
      'O meu nome é enviado para algum servidor?',
      'Não. Os logótipos são desenhados no seu navegador e os que guardar ficam neste dispositivo. Os tipos de letra adicionais são transferidos da Google quando os visualiza, sem enviar o seu nome. O Google Analytics e o Microsoft Clarity medem a forma como o site é utilizado, sem incluir nada do que escreve.',
    ],
    [
      'Preciso de instalar tipos de letra para usar o SVG ou o PDF?',
      'Não. O texto já está convertido em curvas, por isso tem o mesmo aspeto em todo o lado.',
    ],
  ],

  name: 'Nome',
  namePlaceholder: 'Marca, loja ou projeto',
  sub: 'Slogan, opcional',
  subPlaceholder: 'Por exemplo, café e pão',
  field: 'Setor, opcional, para os ícones',
  anyField: 'Todos',
  again: 'Gerar outros',
  more: 'Mostrar mais',
  filterLabel: 'Filtrar por estilo',
  all: 'Todos',
  moreStyles: 'Mais estilos',
  searchStyles: 'Pesquisar estilo',
  noStyle: 'Nenhum estilo encontrado.',
  styleGroups: {
    brand: 'Estilos de marcas',
    text: 'Só texto',
    shape: 'Blocos e molduras',
    mark: 'Ícones e padrões',
    hidden: 'Ocultos por agora',
  },
  missingNote: 'Ficaram de fora porque não existem nos tipos de letra: {chars}.',
  noFavorites: 'Ainda não há nada guardado. Toque no coração de um logótipo de que goste.',
  noMatch: 'Este estilo não se adequa ao nome. Experimente outro.',
  noUsableName: 'Este nome não tem caracteres utilizáveis. Experimente letras ou números.',
  loadingFonts: 'A carregar tipos de letra',
  loadedSize: ', {size} MB até agora',
  fontFailed: 'Não foi possível carregar o tipo de letra. Atualize a página para tentar novamente.',
  openCard: 'Ajustar: {style}',

  editor: 'Ajustar logótipo',
  previous: 'Anterior',
  next: 'Seguinte',
  undo: 'Anular',
  reset: 'Repor',
  back: 'Voltar',
  subShort: 'Slogan',
  font: 'Tipo de letra',
  searchFonts: 'Procurar tipos de letra',
  fontCategory: 'Categoria de tipos de letra',
  allFonts: 'Todos',
  recommendedFonts: 'Recomendados',
  fontCategories: {
    sans: 'Sem serifa',
    serif: 'Com serifa',
    display: 'Decorativos',
    hand: 'Manuscritos',
    mono: 'Monoespaçados',
  },
  fontCount: {
    one: '{count} tipo de letra',
    many: '{count} de tipos de letra',
    other: '{count} tipos de letra',
  },
  noFont:
    'Nenhum tipo de letra encontrado. Experimente outro nome; também pode faltar ao tipo de letra algum carácter do seu texto.',
  loadingLibrary: 'A carregar mais tipos de letra…',
  libraryFailed: 'Não foi possível carregar mais tipos de letra.',
  retry: 'Tentar novamente',
  italicFonts: 'Itálicos',
  slant: 'Normal ou itálico',
  slants: { upright: 'Normal', italic: 'Itálico' },
  weight: 'Espessura',
  weights: {
    100: 'Fino',
    200: 'Extraleve',
    300: 'Leve',
    400: 'Regular',
    500: 'Médio',
    600: 'Seminegrito',
    700: 'Negrito',
    800: 'Extranegrito',
    900: 'Preto',
  },
  palette: 'Cores',
  paletteItem: 'Paleta {number}',
  colors: {
    bg: 'Fundo',
    fg: 'Texto',
    ac: 'Destaque',
    on: 'Texto no destaque',
    c1: 'Cor 1',
    c2: 'Cor 2',
    c3: 'Cor 3',
  },
  swapColors: 'Trocar fundo e texto',
  colorCode: '{color}, código da cor',
  badColor: 'Escreva o código assim: #FF9900 ou #F90',
  lines: 'Nome em',
  lineCounts: { 1: 'Uma linha', 2: 'Duas linhas' },
  icon: 'Ícone',
  iconCategory: 'Categoria de ícones',
  allIcons: 'Todos os ícones',
  splitAt: 'Dividir após o carácter',
  letterCase: 'Maiúsculas e minúsculas',
  cases: {
    as: 'Como foi escrito',
    lower: 'minúsculas',
    upper: 'MAIÚSCULAS',
    title: 'Iniciais Maiúsculas',
  },
  tracking: 'Espaço entre letras',
  size: 'Tamanho do texto',
  flip: 'Virar o texto',
  flips: { none: 'Não', h: 'Horizontal', v: 'Vertical', r: '180°' },
  markLetters: 'Letras no ícone pequeno',
  markCounts: { 1: 'Uma', 2: 'Duas' },
  mockNav: 'Barra de navegação',
  mockTab: 'Separador do navegador',
  mockApp: 'Ícone de aplicação',
  mockMono: 'Uma cor',
  notFit: '“{name}” não funciona com “{style}”: {why}.',
  fontMissing: 'Ficaram de fora porque não existem nos tipos de letra: {chars}',
  lowContrast: 'Há duas cores muito parecidas, por isso o texto pode ser difícil de ler.',
  fontRetry: 'Não foi possível carregar o tipo de letra.',

  exportSize: 'Tamanho',
  customSize: 'Personalizado',
  width: 'Largura',
  height: 'Altura',
  sizeRange: 'A largura e a altura têm de ser números inteiros de {min} a {max}.',
  withBackground: 'Fundo',
  square: 'Quadrado',
  downloadKit: 'Transferir kit',
  singleFile: 'Um só ficheiro',
  downloadIcons: 'Todos os ícones',
  copySvg: 'Copiar SVG',
  working: 'A processar…',
  savedSvg: 'SVG transferido.',
  savedPng: 'PNG transferido.',
  savedGif: 'GIF transferido.',
  savedPdf: 'PDF transferido.',
  savedIco: 'favicon.ico transferido.',
  savedIcons: 'Ícones do site transferidos. O README.txt explica como os adicionar.',
  copied: 'SVG copiado. Pode colá-lo no Figma e em ferramentas semelhantes.',
  copyFailed: 'O navegador bloqueou a cópia. Transfira antes o ficheiro.',
  saveFailed: 'Não foi guardado. Tente novamente ou use “Copiar SVG”.',
  packing: 'A preparar o kit {step}/{total}…',
  savedKit: 'Kit completo transferido. O README.txt explica cada ficheiro.',
  // README.txt do kit completo
  kit: {
    fileName: 'README.txt',
    title: 'Ficheiros do logótipo de {name}',
    style: 'Estilo: {style}',
    font: 'Tipo de letra: {font} ({license}, utilização comercial gratuita)',
    icons: 'Ícones: Lucide (licença ISC, utilização comercial gratuita)',
    colors: 'Cores',
    logoFolder:
      'Pasta logo: os ficheiros SVG e PDF são vetoriais e mantêm-se nítidos em qualquer tamanho, por isso use-os para design e impressão. Os ficheiros PNG têm 2048 píxeis no lado maior.',
    withBackground: 'o original, com o respetivo fundo',
    onLight: 'transparente, para fundos claros',
    onDark: 'transparente, para fundos escuros',
    adjusted: ' (cor do texto ajustada)',
    oneColor: 'uma só cor, para carimbos, gravações e marcas de água',
    socialFolder:
      'Pasta social: avatar (avatar-800), imagem quadrada e pré-visualização de ligações (1200x630).',
    iconFolder:
      'Pasta icon: ícones para sites e aplicações. O app-icon-1024 tem cantos retos porque as lojas de aplicações os arredondam.',
    siteRoot: 'Coloque estes ficheiros na raiz do seu site:',
    siteHead: 'Adicione estas linhas ao <head>:',
    trademark:
      'Antes de usar o logótipo, verifique se o nome e o design não entram em conflito com a marca de outra pessoa ou empresa.',
  },

  toasts: {
    favoriteRemoved: 'Removido dos guardados.',
    favoriteUpdated: 'Logótipo guardado atualizado.',
    changesKept: 'As suas alterações continuam no mural. Toque no coração para as guardar.',
  },

  notAffiliated: 'O Logoly não está afiliado ao Pornhub, YouTube, iQIYI, Youku ou Picas.',
  source: 'Código-fonte',
  notFoundTitle: 'Página não encontrada',
  backHome: 'Ir para a página inicial',
  crashTitle: 'Algo correu mal',
  crashText: 'Atualizar a página costuma resolver. Se continuar a acontecer, avise-nos no GitHub.',

  language: 'Idioma',
  chooseLanguage: 'Escolher idioma',
  searchLanguages: 'Pesquisar idioma',
  noLanguage: 'Nenhum idioma encontrado.',
  close: 'Fechar',

  stats: {
    title: 'Estatísticas de visitas',
    text: 'Podemos usar o Google Analytics e o Microsoft Clarity para ver como o site é utilizado? Definem cookies e registam as páginas que abre, os cliques e os deslocamentos, mas não os seus nomes nem os seus logótipos. Se recusar, tudo continua a funcionar.',
    agree: 'Aceitar',
    decline: 'Recusar',
    choice: 'Opções de cookies',
  },

  makeTitle: 'Criador de logótipos: {style}',
  makeDescription:
    'Escreva um nome e veja de imediato como fica no estilo “{style}”. Altere o tipo de letra, as cores e a disposição e transfira em SVG, PDF ou PNG. Gratuito, também para utilização comercial.',
  pornhubDescription:
    'Coloque as suas próprias palavras num logótipo ao estilo PornHub, lado a lado ou empilhado. Altere as cores e o tipo de letra e transfira em PNG, SVG ou PDF para um meme, um direto ou um diapositivo. Gratuito e sem ligação ao Pornhub.',
  makeOne: 'Criar um',

  pages: {
    about: 'Acerca',
    contact: 'Contacto',
    privacy: 'Privacidade',
    terms: 'Termos',
    licenses: 'Licenças de tipos de letra e ícones',
  },
  updated: 'Última atualização: {date}',
  translated:
    'Esta é uma tradução. Em caso de divergência com a [versão em inglês]({english}), aplica-se a versão em inglês.',

  styles: {
    pornhub: {
      name: 'Estilo PornHub',
      opts: {
        lay: ['Disposição', { h: 'Lado a lado', v: 'Empilhada' }],
        side: ['Posição do bloco', { last: 'Segunda metade', first: 'Primeira metade' }],
      },
    },
    youtube: {
      name: 'Estilo YouTube',
      opts: {
        lay: ['Disposição', { h: 'Lado a lado', v: 'Empilhada' }],
        side: ['Posição do bloco', { last: 'Segunda metade', first: 'Primeira metade' }],
      },
    },
    iqiyi: {
      name: 'Estilo iQIYI',
      opts: {
        gap: [
          'Abertura da moldura',
          { side: 'Esquerda e direita', corner: 'Dois cantos', none: 'Fechada' },
        ],
      },
    },
    youku: {
      name: 'Estilo Youku',
      opts: {
        lay: ['Disposição', { h: 'Lado a lado', v: 'Empilhada' }],
      },
    },
    picas: {
      name: 'Estilo Picas',
      opts: {
        slant: ['Normal ou itálico', { it: 'Itálico', up: 'Normal' }],
      },
    },
    play: {
      name: 'Botão de reprodução a três cores',
      opts: {
        cut: ['Forma', { v: 'Cortes verticais', h: 'Cortes horizontais', step: 'Três setas' }],
        lay: ['Disposição', { h: 'Lado a lado', v: 'Empilhada' }],
        txt: ['Nome', { yes: 'Mostrar', no: 'Só o botão' }],
      },
    },
    heart: {
      name: 'Coração de letras',
      opts: {
        kind: ['Letras', { tile: 'Em blocos', bare: 'Sem blocos' }],
        n: ['Quantidade', { 5: 'Menos', 7: 'Mais' }],
        txt: ['Nome', { no: 'Só o coração', yes: 'Mostrar' }],
      },
    },
    block: {
      name: 'Bloco de cor',
      opts: {
        side: ['Posição do bloco', { last: 'Segunda metade', first: 'Primeira metade' }],
        r: ['Forma do bloco', { round: 'Arredondado', square: 'Reto', pill: 'Cápsula' }],
      },
    },
    word: { name: 'Só texto' },
    icon: {
      name: 'Ícone + texto',
      opts: {
        lay: ['Disposição', { h: 'Lado a lado', v: 'Empilhada' }],
        base: [
          'Estilo do ícone',
          { none: 'De linha', color: 'De linha a cores', fill: 'Com fundo' },
        ],
      },
    },
    badge: {
      name: 'Emblema com inicial',
      opts: {
        shape: [
          'Forma',
          { round: 'Arredondada', circle: 'Círculo', square: 'Quadrado', drop: 'Gota' },
        ],
        n: ['Letras', { 1: 'Uma', 2: 'Duas' }],
      },
    },
    accent: {
      name: 'Pormenor a cores',
      opts: {
        kind: [
          'Pormenor',
          {
            dot: 'Ponto final',
            under: 'Sublinhado',
            letter: 'Uma letra a cores',
            top: 'Ponto no topo',
          },
        ],
      },
    },
    frame: {
      name: 'Com moldura',
      opts: {
        kind: ['Moldura', { line: 'Uma linha', two: 'Duas linhas', pill: 'Cápsula dividida' }],
        sw: ['Traço', { thin: 'Fino', bold: 'Grosso' }],
      },
    },
    code: {
      name: 'Símbolos de código',
      opts: {
        kind: [
          'Símbolo',
          {
            tag: 'Etiqueta </>',
            bracket: 'Parênteses retos',
            path: 'Caminho ~/',
            prompt: 'Terminal',
          },
        ],
      },
    },
    swap: {
      name: 'Letra como forma',
      opts: {
        kind: [
          'Forma',
          {
            solid: 'Círculo cheio',
            half: 'Círculo bicolor',
            target: 'Anel e ponto',
            moon: 'Meia-lua',
          },
        ],
      },
    },
    tiles: {
      name: 'Letras em peças',
      opts: {
        shape: ['Peça', { square: 'Quadrada', round: 'Arredondada', circle: 'Circular' }],
        col: ['Cor', { one: 'Uma cor', alt: 'Alternada' }],
      },
    },
    weight: {
      name: 'Negrito e leve',
      opts: { order: ['Ordem', { bold: 'Negrito primeiro', thin: 'Leve primeiro' }] },
    },
    split: {
      name: 'Corte bicolor',
      opts: {
        dir: ['Direção', { v: 'Esquerda / direita', h: 'Em cima / em baixo', d: 'Diagonal' }],
      },
    },
    slice: {
      name: 'Letras fatiadas',
      opts: { kind: ['Corte', { shift: 'Desviado', gap: 'Fenda fina', diag: 'Diagonal' }] },
    },
    overlap: {
      name: 'Cores sobrepostas',
      opts: { ov: ['Sobreposição', { '.13': 'Menos', '.22': 'Mais' }] },
    },
    pixel: {
      name: 'Píxel',
      opts: { cur: ['Cursor', { none: 'Nenhum', under: 'Traço inferior', block: 'Bloco' }] },
    },
    stack: {
      name: 'Grelha de letras',
      opts: {
        base: ['Bloco de fundo', { none: 'Não', fill: 'Sim' }],
        col: ['Cor', { one: 'Uma cor', alt: 'Linhas alternadas' }],
      },
    },
    combo: {
      name: 'Emblema + nome',
      opts: {
        shape: [
          'Forma do emblema',
          { round: 'Arredondada', circle: 'Círculo', square: 'Quadrado', drop: 'Gota' },
        ],
        n: ['Letras do emblema', { 1: 'Uma', 2: 'Duas' }],
      },
    },
    pattern: {
      name: 'Padrão do nome',
      opts: {
        kind: ['Padrão', { sq: 'Quadrados', dot: 'Pontos', arc: 'Quartos de círculo' }],
        v: ['Variação', { 1: 'N.º 1', 2: 'N.º 2', 3: 'N.º 3', 4: 'N.º 4' }],
        txt: ['Nome', { yes: 'Mostrar', no: 'Só o padrão' }],
      },
    },
    stripe: {
      name: 'Às riscas',
      opts: {
        dir: ['Direção', { h: 'Horizontal', d: 'Diagonal' }],
        n: ['Riscas', { 7: 'Finas', 5: 'Grossas' }],
      },
    },
    hop: {
      name: 'Letras saltitantes',
      opts: {
        kind: ['Movimento', { updown: 'Sobe e desce', arch: 'Arco', tilt: 'Inclinado' }],
      },
    },
    shadow: {
      name: 'Sombra dura',
      opts: { kind: ['Sombra', { box: 'Caixa', text: 'Texto', pill: 'Cápsula' }] },
    },
    ring: {
      name: 'Texto em círculo',
      opts: {
        mid: ['Centro', { icon: 'Ícone', letter: 'Inicial', none: 'Vazio' }],
        dot: ['Pontos separadores', { yes: 'Sim', no: 'Não' }],
      },
    },
    crop: {
      name: 'Margem cortada',
      opts: { kind: ['Margem', { bottom: 'Inferior', top: 'Superior', side: 'Laterais' }] },
    },
    tag: {
      name: 'Etiqueta com forma',
      opts: {
        shape: ['Forma', { bubble: 'Balão', arrow: 'Seta', ticket: 'Bilhete', flag: 'Bandeira' }],
      },
    },
    sub: {
      name: 'Nome + slogan',
      opts: {
        kind: [
          'Disposição',
          { below: 'Texto pequeno por baixo', line: 'Linha fina no meio', side: 'Lado a lado' },
        ],
      },
    },
    skew: {
      name: 'Faixa inclinada',
      opts: {
        kind: ['Estilo', { band: 'Uma faixa', two: 'Bicolor', line: 'Itálico com sublinhado' }],
      },
    },
  },

  fields: {
    food: 'Comida e bebida',
    tech: 'Tecnologia',
    design: 'Design',
    nature: 'Natureza',
    business: 'Negócios',
    education: 'Educação',
    health: 'Saúde',
    media: 'Média',
    travel: 'Viagens',
  },

  reasons: {
    unusable: 'o nome não tem caracteres utilizáveis',
    latinOnly: 'só aceita letras latinas',
    noLight: 'os caracteres tradicionais e raros não têm versão leve',
    noPixel: 'faltam estes caracteres ao tipo de letra de píxeis',
    tooShort: 'o nome é demasiado curto',
    needsOA: 'o nome precisa de um O ou de um A',
    upTo6: 'o nome pode ter, no máximo, 6 caracteres',
    from4To12: 'o nome precisa de ter entre 4 e 12 caracteres, sem misturar sistemas de escrita',
    atLeast3: 'o nome precisa de, pelo menos, 3 caracteres',
    needsTagline: 'adicione um slogan para o ver',
  },
};

export default ptPt;
