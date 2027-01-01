import type { Messages } from '../messages';

/** Português (Brasil) */
const ptBr: Messages = {
  homeTitle: 'Logoly, gerador de logos: estilo PornHub e mais',
  homeDescription:
    'Digite um nome e veja logos prontos, do estilo PornHub ao texto minimalista. Mude a fonte, as cores e o layout e baixe em SVG, PDF ou PNG. Grátis e de código aberto.',

  home: 'Início',
  menu: 'Menu',
  allStyles: 'Todos os estilos',
  favorites: 'Salvos',
  save: 'Salvar',

  pageTitle: 'Digite um nome, veja seu logo',
  faqTitle: 'Perguntas frequentes',
  faq: [
    [
      'Posso usar os logos comercialmente?',
      'Sim. As fontes são de código aberto (licença OFL, Apache ou UFL) e os ícones são do Lucide (licença ISC); todas essas licenças permitem uso comercial. Antes de usar um logo, verifique se o nome e o design não entram em conflito com a marca de outra pessoa ou empresa.',
    ],
    [
      'Meu nome é enviado para algum servidor?',
      'Não. Os logos são desenhados no seu navegador, e os que você salva ficam neste dispositivo. Fontes adicionais são baixadas do Google quando você as visualiza, sem enviar o seu nome. O Google Analytics e o Microsoft Clarity medem como o site é usado, sem incluir nada do que você digita.',
    ],
    [
      'Preciso instalar fontes para usar o SVG ou o PDF?',
      'Não. O texto já está convertido em curvas, então ele fica igual em qualquer lugar.',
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
  searchStyles: 'Buscar estilo',
  noStyle: 'Nenhum estilo encontrado.',
  styleGroups: {
    brand: 'Estilos de marcas',
    text: 'Só texto',
    shape: 'Blocos e molduras',
    mark: 'Ícones e padrões',
    hidden: 'Ocultos por enquanto',
  },
  missingNote: 'Ficaram de fora porque não existem nas fontes: {chars}.',
  noFavorites: 'Nada salvo ainda. Toque no coração de um logo de que você goste.',
  noMatch: 'Este estilo não combina com o nome. Tente outro.',
  noUsableName: 'Este nome não tem caracteres utilizáveis. Tente letras ou números.',
  loadingFonts: 'Carregando fontes',
  loadedSize: ', {size} MB até agora',
  fontFailed: 'Não foi possível carregar a fonte. Atualize a página para tentar de novo.',
  openCard: 'Ajustar: {style}',

  editor: 'Ajustar logo',
  previous: 'Anterior',
  next: 'Próximo',
  undo: 'Desfazer',
  reset: 'Restaurar',
  back: 'Voltar',
  subShort: 'Slogan',
  font: 'Fonte',
  searchFonts: 'Buscar fontes',
  fontCategory: 'Categoria de fontes',
  allFonts: 'Todas',
  recommendedFonts: 'Recomendadas',
  fontCategories: {
    sans: 'Sem serifa',
    serif: 'Com serifa',
    display: 'Decorativas',
    hand: 'Manuscritas',
    mono: 'Monoespaçadas',
  },
  fontCount: { one: '{count} fonte', many: '{count} de fontes', other: '{count} fontes' },
  noFont:
    'Nenhuma fonte encontrada. Tente outro nome; também pode faltar na fonte algum caractere do seu texto.',
  loadingLibrary: 'Carregando mais fontes…',
  libraryFailed: 'Não foi possível carregar mais fontes.',
  retry: 'Tentar de novo',
  italicFonts: 'Itálicas',
  slant: 'Normal ou itálico',
  slants: { upright: 'Normal', italic: 'Itálico' },
  weight: 'Peso',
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
  splitAt: 'Dividir após o caractere',
  letterCase: 'Maiúsculas e minúsculas',
  cases: {
    as: 'Como digitado',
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
  mockTab: 'Aba do navegador',
  mockApp: 'Ícone de app',
  mockMono: 'Uma cor',
  notFit: '“{name}” não funciona com “{style}”: {why}.',
  fontMissing: 'Ficaram de fora porque não existem nas fontes: {chars}',
  lowContrast: 'Duas cores são muito parecidas, então o texto pode ficar difícil de ler.',
  fontRetry: 'Não foi possível carregar a fonte.',

  exportSize: 'Tamanho',
  customSize: 'Personalizado',
  width: 'Largura',
  height: 'Altura',
  sizeRange: 'A largura e a altura devem ser números inteiros de {min} a {max}.',
  withBackground: 'Fundo',
  square: 'Quadrado',
  downloadKit: 'Baixar kit completo',
  singleFile: 'Arquivo único',
  downloadIcons: 'Todos os ícones',
  copySvg: 'Copiar SVG',
  working: 'Processando…',
  savedSvg: 'SVG baixado.',
  savedPng: 'PNG baixado.',
  savedGif: 'GIF baixado.',
  savedPdf: 'PDF baixado.',
  savedIco: 'favicon.ico baixado.',
  savedIcons: 'Ícones do site baixados. O README.txt explica como adicioná-los.',
  copied: 'SVG copiado. Você pode colar no Figma e em ferramentas parecidas.',
  copyFailed: 'O navegador bloqueou a cópia. Baixe o arquivo.',
  saveFailed: 'Não foi salvo. Tente de novo ou use “Copiar SVG”.',
  packing: 'Preparando o kit {step}/{total}…',
  savedKit: 'Kit completo baixado. O README.txt explica cada arquivo.',
  // README.txt do kit completo
  kit: {
    fileName: 'README.txt',
    title: 'Arquivos do logo de {name}',
    style: 'Estilo: {style}',
    font: 'Fonte: {font} ({license}, uso comercial gratuito)',
    icons: 'Ícones: Lucide (licença ISC, uso comercial gratuito)',
    colors: 'Cores',
    logoFolder:
      'Pasta logo: os arquivos SVG e PDF são vetoriais e ficam nítidos em qualquer tamanho, então use-os para design e impressão. Os arquivos PNG têm 2048 pixels no lado maior.',
    withBackground: 'o original, com fundo',
    onLight: 'transparente, para fundos claros',
    onDark: 'transparente, para fundos escuros',
    adjusted: ' (cor do texto ajustada)',
    oneColor: 'uma só cor, para carimbos, gravações e marcas-d’água',
    socialFolder:
      'Pasta social: avatar (avatar-800), imagem quadrada e prévia de links (1200x630).',
    iconFolder:
      'Pasta icon: ícones para sites e apps. O app-icon-1024 tem cantos retos porque as lojas de apps já os arredondam.',
    siteRoot: 'Coloque estes arquivos na raiz do seu site:',
    siteHead: 'Adicione estas linhas ao <head>:',
    trademark:
      'Antes de usar o logo, verifique se o nome e o design não entram em conflito com a marca de outra pessoa ou empresa.',
  },

  toasts: {
    favoriteRemoved: 'Removido dos salvos.',
    favoriteUpdated: 'Logo salvo atualizado.',
    changesKept: 'Suas alterações continuam no mural. Toque no coração para salvar.',
  },

  notAffiliated: 'O Logoly não é afiliado ao Pornhub, YouTube, iQIYI, Youku ou Picas.',
  source: 'Código-fonte',
  notFoundTitle: 'Página não encontrada',
  backHome: 'Ir para a página inicial',
  crashTitle: 'Algo deu errado',
  crashText:
    'Atualizar a página costuma resolver. Se continuar acontecendo, conte para nós no GitHub.',

  language: 'Idioma',
  chooseLanguage: 'Escolher idioma',
  searchLanguages: 'Pesquisar idioma',
  noLanguage: 'Nenhum idioma encontrado.',
  close: 'Fechar',

  stats: {
    title: 'Estatísticas de visitas',
    text: 'Podemos usar o Google Analytics e o Microsoft Clarity para ver como o site é usado? Eles definem cookies e registram as páginas que você abre, os cliques e a rolagem, mas não seus nomes nem seus logotipos. Se você recusar, tudo continua funcionando.',
    agree: 'Aceitar',
    decline: 'Recusar',
    choice: 'Opções de cookies',
  },

  makeTitle: 'Criador de logos: {style}',
  makeDescription:
    'Digite um nome e veja na hora como ele fica no estilo “{style}”. Mude a fonte, as cores e o layout e baixe em SVG, PDF ou PNG. Grátis, inclusive para uso comercial.',
  pornhubDescription:
    'Coloque suas próprias palavras em um logo no estilo PornHub, lado a lado ou empilhado. Mude as cores e a fonte e baixe em PNG, SVG ou PDF para um meme, uma live ou um slide. Grátis e sem relação com o Pornhub.',
  makeOne: 'Criar um',

  pages: {
    about: 'Sobre',
    contact: 'Contato',
    privacy: 'Privacidade',
    terms: 'Termos',
    licenses: 'Licenças de fontes e ícones',
  },
  updated: 'Última atualização: {date}',
  translated:
    'Esta é uma tradução. Se houver diferenças em relação à [versão em inglês]({english}), vale a versão em inglês.',

  styles: {
    pornhub: {
      name: 'Estilo PornHub',
      opts: {
        lay: ['Layout', { h: 'Lado a lado', v: 'Empilhado' }],
        side: ['Posição do bloco', { last: 'Segunda metade', first: 'Primeira metade' }],
      },
    },
    youtube: {
      name: 'Estilo YouTube',
      opts: {
        lay: ['Layout', { h: 'Lado a lado', v: 'Empilhado' }],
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
        lay: ['Layout', { h: 'Lado a lado', v: 'Empilhado' }],
      },
    },
    picas: {
      name: 'Estilo Picas',
      opts: {
        slant: ['Normal ou itálico', { it: 'Itálico', up: 'Normal' }],
      },
    },
    play: {
      name: 'Botão de play em três cores',
      opts: {
        cut: ['Forma', { v: 'Cortes verticais', h: 'Cortes horizontais', step: 'Três setas' }],
        lay: ['Layout', { h: 'Lado a lado', v: 'Empilhado' }],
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
        r: ['Formato do bloco', { round: 'Arredondado', square: 'Reto', pill: 'Cápsula' }],
      },
    },
    word: { name: 'Só texto' },
    icon: {
      name: 'Ícone + texto',
      opts: {
        lay: ['Layout', { h: 'Lado a lado', v: 'Empilhado' }],
        base: [
          'Estilo do ícone',
          { none: 'De linha', color: 'De linha colorida', fill: 'Com fundo' },
        ],
      },
    },
    badge: {
      name: 'Selo com inicial',
      opts: {
        shape: [
          'Formato',
          { round: 'Arredondado', circle: 'Círculo', square: 'Quadrado', drop: 'Gota' },
        ],
        n: ['Letras', { 1: 'Uma', 2: 'Duas' }],
      },
    },
    accent: {
      name: 'Detalhe colorido',
      opts: {
        kind: [
          'Detalhe',
          {
            dot: 'Ponto final',
            under: 'Sublinhado',
            letter: 'Uma letra colorida',
            top: 'Ponto no alto',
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
          { tag: 'Tag </>', bracket: 'Colchetes', path: 'Caminho ~/', prompt: 'Terminal' },
        ],
      },
    },
    swap: {
      name: 'Letra vira forma',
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
        dir: ['Direção', { v: 'Esquerda / direita', h: 'Em cima / embaixo', d: 'Diagonal' }],
      },
    },
    slice: {
      name: 'Letras fatiadas',
      opts: { kind: ['Corte', { shift: 'Deslocado', gap: 'Fresta fina', diag: 'Diagonal' }] },
    },
    overlap: {
      name: 'Cores sobrepostas',
      opts: { ov: ['Sobreposição', { '.13': 'Menos', '.22': 'Mais' }] },
    },
    pixel: {
      name: 'Pixel',
      opts: { cur: ['Cursor', { none: 'Nenhum', under: 'Sublinhado', block: 'Bloco' }] },
    },
    stack: {
      name: 'Grade de letras',
      opts: {
        base: ['Bloco de fundo', { none: 'Não', fill: 'Sim' }],
        col: ['Cor', { one: 'Uma cor', alt: 'Linhas alternadas' }],
      },
    },
    combo: {
      name: 'Selo + nome',
      opts: {
        shape: [
          'Formato do selo',
          { round: 'Arredondado', circle: 'Círculo', square: 'Quadrado', drop: 'Gota' },
        ],
        n: ['Letras do selo', { 1: 'Uma', 2: 'Duas' }],
      },
    },
    pattern: {
      name: 'Padrão do nome',
      opts: {
        kind: ['Padrão', { sq: 'Quadrados', dot: 'Pontos', arc: 'Quartos de círculo' }],
        v: ['Variação', { 1: 'Nº 1', 2: 'Nº 2', 3: 'Nº 3', 4: 'Nº 4' }],
        txt: ['Nome', { yes: 'Mostrar', no: 'Só o padrão' }],
      },
    },
    stripe: {
      name: 'Listrado',
      opts: {
        dir: ['Direção', { h: 'Horizontal', d: 'Diagonal' }],
        n: ['Listras', { 7: 'Finas', 5: 'Grossas' }],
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
      name: 'Borda cortada',
      opts: { kind: ['Borda', { bottom: 'Inferior', top: 'Superior', side: 'Laterais' }] },
    },
    tag: {
      name: 'Etiqueta com forma',
      opts: {
        shape: [
          'Formato',
          { bubble: 'Balão', arrow: 'Seta', ticket: 'Ingresso', flag: 'Bandeira' },
        ],
      },
    },
    sub: {
      name: 'Nome + slogan',
      opts: {
        kind: [
          'Layout',
          { below: 'Texto pequeno abaixo', line: 'Linha fina no meio', side: 'Lado a lado' },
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
    media: 'Mídia',
    travel: 'Viagem',
  },

  reasons: {
    unusable: 'o nome não tem caracteres utilizáveis',
    latinOnly: 'só aceita letras latinas',
    noLight: 'caracteres tradicionais e raros não têm versão leve',
    noPixel: 'faltam esses caracteres na fonte de pixel',
    tooShort: 'o nome é curto demais',
    needsOA: 'o nome precisa ter um O ou um A',
    upTo6: 'o nome pode ter no máximo 6 caracteres',
    from4To12: 'o nome precisa ter de 4 a 12 caracteres, sem misturar sistemas de escrita',
    atLeast3: 'o nome precisa ter pelo menos 3 caracteres',
    needsTagline: 'adicione um slogan para ver',
  },
};

export default ptBr;
