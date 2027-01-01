import type { Messages } from '../messages';

/** Français */
const fr: Messages = {
  homeTitle: 'Logoly, générateur de logos : style PornHub et plus',
  homeDescription:
    'Saisissez un nom et obtenez des logos terminés, du style PornHub au texte minimaliste. Changez la police, les couleurs et la disposition, puis téléchargez le SVG, le PDF ou le PNG. Gratuit et open source.',

  home: 'Accueil',
  menu: 'Menu',
  allStyles: 'Tous les styles',
  favorites: 'Favoris',
  save: 'Favori',

  pageTitle: 'Saisissez un nom, voyez votre logo',
  faqTitle: 'Questions fréquentes',
  faq: [
    [
      'Puis-je utiliser les logos à des fins commerciales ?',
      'Oui. Les polices sont open source (licence OFL, Apache ou UFL) et les icônes viennent de Lucide (licence ISC). Toutes ces licences autorisent l’usage commercial. Avant d’utiliser un logo, vérifiez que le nom et le dessin n’entrent pas en conflit avec la marque de quelqu’un d’autre.',
    ],
    [
      'Mon nom est-il envoyé à un serveur ?',
      'Non. Les logos sont dessinés dans votre navigateur et vos favoris restent sur cet appareil. Les polices supplémentaires sont téléchargées depuis Google quand vous les affichez, sans votre nom. Google Analytics et Microsoft Clarity mesurent l’utilisation du site, sans rien de ce que vous saisissez.',
    ],
    [
      'Dois-je installer des polices pour utiliser le SVG ou le PDF ?',
      'Non. Le texte est déjà converti en tracés, il a donc le même aspect partout.',
    ],
  ],

  name: 'Nom',
  namePlaceholder: 'Marque, boutique ou projet',
  sub: 'Slogan, facultatif',
  subPlaceholder: 'Par exemple café et pain',
  field: 'Secteur, facultatif, pour les icônes',
  anyField: 'Tous',
  again: 'Autres logos',
  more: 'Afficher plus',
  filterLabel: 'Filtrer par style',
  all: 'Tous',
  moreStyles: 'Plus de styles',
  searchStyles: 'Rechercher un style',
  noStyle: 'Aucun style trouvé.',
  styleGroups: {
    brand: 'Styles de marques',
    text: 'Texte seul',
    shape: 'Blocs et cadres',
    mark: 'Icônes et motifs',
    hidden: 'Masqués pour le moment',
  },
  missingNote: 'Caractères retirés, car absents des polices : {chars}.',
  noFavorites: 'Aucun favori pour le moment. Appuyez sur le cœur d’un logo qui vous plaît.',
  noMatch: 'Ce style ne convient pas à ce nom. Essayez-en un autre.',
  noUsableName:
    'Ce nom ne contient aucun caractère utilisable. Essayez avec des lettres ou des chiffres.',
  loadingFonts: 'Chargement des polices',
  loadedSize: ', {size} Mo déjà reçus',
  fontFailed: 'La police ne s’est pas chargée. Actualisez la page pour réessayer.',
  openCard: 'Modifier : {style}',

  editor: 'Modifier le logo',
  previous: 'Précédent',
  next: 'Suivant',
  undo: 'Annuler',
  reset: 'Réinit.',
  back: 'Retour',
  subShort: 'Slogan',
  font: 'Police',
  searchFonts: 'Rechercher une police',
  fontCategory: 'Catégorie de police',
  allFonts: 'Toutes',
  recommendedFonts: 'Recommandées',
  fontCategories: {
    sans: 'Sans empattement',
    serif: 'Avec empattement',
    display: 'Fantaisie',
    hand: 'Manuscrite',
    mono: 'Chasse fixe',
  },
  fontCount: {
    one: '{count} police',
    many: '{count} de polices',
    other: '{count} polices',
  },
  noFont:
    'Aucune police trouvée. Essayez un autre nom de police. Il se peut aussi qu’il manque à la police un caractère de votre nom.',
  loadingLibrary: 'Chargement d’autres polices…',
  libraryFailed: 'Les autres polices ne se sont pas chargées.',
  retry: 'Réessayer',
  italicFonts: 'Italique',
  slant: 'Romain ou italique',
  slants: { upright: 'Romain', italic: 'Italique' },
  weight: 'Graisse',
  weights: {
    100: 'Fin',
    200: 'Extra-léger',
    300: 'Léger',
    400: 'Normal',
    500: 'Moyen',
    600: 'Demi-gras',
    700: 'Gras',
    800: 'Extra-gras',
    900: 'Noir',
  },
  palette: 'Couleurs',
  paletteItem: 'Palette {number}',
  colors: {
    bg: 'Fond',
    fg: 'Texte',
    ac: 'Accent',
    on: 'Texte sur accent',
    c1: 'Couleur 1',
    c2: 'Couleur 2',
    c3: 'Couleur 3',
  },
  swapColors: 'Inverser le fond et le texte',
  colorCode: '{color}, code couleur',
  badColor: 'Écrivez le code ainsi : #FF9900 ou #F90',
  lines: 'Nom sur',
  lineCounts: { 1: 'Une ligne', 2: 'Deux lignes' },
  icon: 'Icône',
  iconCategory: 'Catégorie d’icône',
  allIcons: 'Toutes les icônes',
  splitAt: 'Couper après le caractère',
  letterCase: 'Casse',
  cases: {
    as: 'Comme saisi',
    lower: 'minuscules',
    upper: 'MAJUSCULES',
    title: 'Initiales Majuscules',
  },
  tracking: 'Espacement des lettres',
  size: 'Taille du texte',
  flip: 'Retourner le texte',
  flips: { none: 'Aucun', h: 'Horizontal', v: 'Vertical', r: '180°' },
  markLetters: 'Lettres dans la petite icône',
  markCounts: { 1: 'Une', 2: 'Deux' },
  mockNav: 'Barre de navigation',
  mockTab: 'Onglet du navigateur',
  mockApp: 'Icône d’application',
  mockMono: 'Une couleur',
  notFit: '« {name} » ne convient pas au style « {style} » : {why}.',
  fontMissing: 'Caractères retirés, car absents des polices : {chars}',
  lowContrast: 'Deux couleurs sont très proches, le texte risque d’être difficile à lire.',
  fontRetry: 'La police ne s’est pas chargée.',

  exportSize: 'Taille',
  customSize: 'Personnalisée',
  width: 'Largeur',
  height: 'Hauteur',
  sizeRange: 'La largeur et la hauteur doivent être des nombres entiers de {min} à {max}.',
  withBackground: 'Avec fond',
  square: 'Carré',
  downloadKit: 'Télécharger le pack',
  singleFile: 'Fichier seul',
  downloadIcons: 'Toutes les icônes',
  copySvg: 'Copier le SVG',
  working: 'En cours…',
  savedSvg: 'SVG téléchargé.',
  savedPng: 'PNG téléchargé.',
  savedGif: 'GIF téléchargé.',
  savedPdf: 'PDF téléchargé.',
  savedIco: 'favicon.ico téléchargé.',
  savedIcons: 'Icônes du site téléchargées. Le fichier README.txt explique comment les ajouter.',
  copied: 'SVG copié. Vous pouvez le coller dans Figma et d’autres outils du même type.',
  copyFailed: 'Le navigateur a bloqué la copie. Téléchargez plutôt le fichier.',
  saveFailed: 'Échec du téléchargement. Réessayez ou utilisez « Copier le SVG ».',
  packing: 'Préparation {step}/{total}…',
  savedKit: 'Pack complet téléchargé. Le fichier README.txt décrit chaque fichier.',
  // README.txt in the full set
  kit: {
    fileName: 'README.txt',
    title: 'Fichiers du logo {name}',
    style: 'Style : {style}',
    font: 'Police : {font} ({license}, usage commercial gratuit)',
    icons: 'Icônes : Lucide (licence ISC, usage commercial gratuit)',
    colors: 'Couleurs',
    logoFolder:
      'Dossier logo : les fichiers SVG et PDF sont vectoriels et restent nets à toutes les tailles, utilisez-les donc pour la création graphique et l’impression. Les fichiers PNG font 2048 pixels sur leur grand côté.',
    withBackground: 'l’original, avec son fond',
    onLight: 'transparent, pour les fonds clairs',
    onDark: 'transparent, pour les fonds sombres',
    // added after onLight or onDark
    adjusted: ' (couleur du texte adaptée)',
    oneColor: 'une seule couleur, pour les tampons, les gravures et les filigranes',
    socialFolder:
      'Dossier social : avatar (avatar-800), image carrée et aperçu de lien (1200x630).',
    iconFolder:
      'Dossier icon : icônes de site web et d’application. app-icon-1024 a des angles droits, car les boutiques d’applications les arrondissent.',
    siteRoot: 'Placez ces fichiers à la racine de votre site web :',
    siteHead: 'Ajoutez ces lignes dans <head> :',
    trademark:
      'Avant d’utiliser le logo, vérifiez que le nom et le dessin n’entrent pas en conflit avec la marque de quelqu’un d’autre.',
  },

  toasts: {
    favoriteRemoved: 'Retiré des favoris.',
    favoriteUpdated: 'Favori mis à jour.',
    changesKept: 'Vos modifications restent affichées ici. Appuyez sur le cœur pour les conserver.',
  },

  notAffiliated: 'Logoly n’est pas affilié à Pornhub, YouTube, iQIYI, Youku ou Picas.',
  source: 'Code source',
  notFoundTitle: 'Page introuvable',
  backHome: 'Aller à l’accueil',
  crashTitle: 'Une erreur s’est produite',
  crashText:
    'Actualiser la page suffit en général. Si le problème persiste, dites-le-nous sur GitHub.',

  language: 'Langue',
  chooseLanguage: 'Choisir la langue',
  searchLanguages: 'Rechercher une langue',
  noLanguage: 'Aucune langue trouvée.',
  close: 'Fermer',

  stats: {
    title: 'Statistiques de visite',
    text: 'Pouvons-nous utiliser Google Analytics et Microsoft Clarity pour voir comment le site est utilisé ? Ils déposent des cookies et enregistrent les pages ouvertes, les clics et le défilement, mais pas vos noms ni vos logos. Si vous refusez, tout fonctionne quand même.',
    agree: 'Accepter',
    decline: 'Refuser',
    choice: 'Choix des cookies',
  },

  // The page of each style. {style} is a style name, such as Pixel
  makeTitle: 'Créateur de logo : {style}',
  makeDescription:
    'Saisissez un nom et découvrez-le aussitôt dans le style « {style} ». Changez la police, les couleurs et la disposition, puis téléchargez le SVG, le PDF ou le PNG. Gratuit, même pour un usage commercial.',
  pornhubDescription:
    'Mettez vos propres mots dans un logo de style PornHub, côte à côte ou superposés. Changez les couleurs et la police, puis téléchargez le PNG, le SVG ou le PDF pour un mème, un stream ou une diapo. Gratuit, sans lien avec Pornhub.',
  makeOne: 'Créer le mien',

  // Links in the footer
  pages: {
    about: 'À propos',
    contact: 'Contact',
    privacy: 'Confidentialité',
    terms: 'Conditions d’utilisation',
    licenses: 'Licences des polices et des icônes',
  },
  updated: 'Dernière mise à jour : {date}',
  // Shown on translated pages only. Keep [text]({english})
  translated:
    'Cette page est une traduction. En cas de différence avec la [version anglaise]({english}), la version anglaise fait foi.',

  // Name of each style, then its options: [option name, { value: name }]
  styles: {
    pornhub: {
      name: 'Style PornHub',
      opts: {
        lay: ['Disposition', { h: 'Côte à côte', v: 'Empilée' }],
        side: ['Position du bloc', { last: 'Seconde moitié', first: 'Première moitié' }],
      },
    },
    youtube: {
      name: 'Style YouTube',
      opts: {
        lay: ['Disposition', { h: 'Côte à côte', v: 'Empilée' }],
        side: ['Position du bloc', { last: 'Seconde moitié', first: 'Première moitié' }],
      },
    },
    iqiyi: {
      name: 'Style iQIYI',
      opts: {
        gap: [
          'Ouverture du cadre',
          { side: 'À gauche et à droite', corner: 'Deux coins', none: 'Fermé' },
        ],
      },
    },
    youku: {
      name: 'Style Youku',
      opts: {
        lay: ['Disposition', { h: 'Côte à côte', v: 'Empilée' }],
      },
    },
    picas: {
      name: 'Style Picas',
      opts: {
        slant: ['Romain ou italique', { it: 'Italique', up: 'Romain' }],
      },
    },
    play: {
      name: 'Bouton lecture tricolore',
      opts: {
        cut: ['Forme', { v: 'Coupes verticales', h: 'Coupes horizontales', step: 'Trois flèches' }],
        lay: ['Disposition', { h: 'Côte à côte', v: 'Empilée' }],
        txt: ['Nom', { yes: 'Affiché', no: 'Bouton seul' }],
      },
    },
    heart: {
      name: 'Cœur de lettres',
      opts: {
        kind: ['Lettres', { tile: 'Sur des carreaux', bare: 'Sans carreaux' }],
        n: ['Nombre', { 5: 'Moins', 7: 'Plus' }],
        txt: ['Nom', { no: 'Cœur seul', yes: 'Affiché' }],
      },
    },
    block: {
      name: 'Bloc de couleur',
      opts: {
        side: ['Position du bloc', { last: 'Seconde moitié', first: 'Première moitié' }],
        r: ['Forme du bloc', { round: 'Arrondi', square: 'Carré', pill: 'Pilule' }],
      },
    },
    word: { name: 'Texte seul' },
    icon: {
      name: 'Icône + texte',
      opts: {
        lay: ['Disposition', { h: 'Côte à côte', v: 'Empilée' }],
        base: ['Style de l’icône', { none: 'Trait', color: 'Trait coloré', fill: 'Sur un bloc' }],
      },
    },
    badge: {
      name: 'Badge à initiales',
      opts: {
        shape: ['Forme', { round: 'Arrondi', circle: 'Cercle', square: 'Carré', drop: 'Goutte' }],
        n: ['Lettres', { 1: 'Une', 2: 'Deux' }],
      },
    },
    accent: {
      name: 'Touche de couleur',
      opts: {
        kind: [
          'Touche',
          {
            dot: 'Point final',
            under: 'Soulignement',
            letter: 'Une lettre colorée',
            top: 'Point en haut',
          },
        ],
      },
    },
    frame: {
      name: 'Encadré',
      opts: {
        kind: ['Cadre', { line: 'Une ligne', two: 'Deux lignes', pill: 'Pilule divisée' }],
        sw: ['Trait', { thin: 'Fin', bold: 'Épais' }],
      },
    },
    code: {
      name: 'Symboles de code',
      opts: {
        kind: [
          'Symbole',
          { tag: 'Balise </>', bracket: 'Crochets', path: 'Chemin ~/', prompt: 'Terminal' },
        ],
      },
    },
    swap: {
      name: 'Lettre remplacée',
      opts: {
        kind: [
          'Forme',
          {
            solid: 'Cercle plein',
            half: 'Cercle bicolore',
            target: 'Anneau et point',
            moon: 'Croissant',
          },
        ],
      },
    },
    tiles: {
      name: 'Lettres en tuiles',
      opts: {
        shape: ['Tuile', { square: 'Carrée', round: 'Arrondie', circle: 'Ronde' }],
        col: ['Couleur', { one: 'Une couleur', alt: 'En alternance' }],
      },
    },
    weight: {
      name: 'Gras et léger',
      opts: { order: ['Ordre', { bold: 'Gras d’abord', thin: 'Léger d’abord' }] },
    },
    split: {
      name: 'Lettres bicolores',
      opts: { dir: ['Sens', { v: 'Gauche / droite', h: 'Haut / bas', d: 'Diagonale' }] },
    },
    slice: {
      name: 'Lettres tranchées',
      opts: { kind: ['Coupe', { shift: 'Décalée', gap: 'Fente fine', diag: 'Diagonale' }] },
    },
    overlap: {
      name: 'Couleurs superposées',
      opts: { ov: ['Superposition', { '.13': 'Légère', '.22': 'Forte' }] },
    },
    pixel: {
      name: 'Pixel',
      opts: { cur: ['Curseur', { none: 'Aucun', under: 'Tiret bas', block: 'Bloc' }] },
    },
    stack: {
      name: 'Grille de lettres',
      opts: {
        base: ['Bloc de fond', { none: 'Sans', fill: 'Avec' }],
        col: ['Couleur', { one: 'Une couleur', alt: 'Lignes alternées' }],
      },
    },
    combo: {
      name: 'Badge + nom',
      opts: {
        shape: [
          'Forme du badge',
          { round: 'Arrondi', circle: 'Cercle', square: 'Carré', drop: 'Goutte' },
        ],
        n: ['Lettres du badge', { 1: 'Une', 2: 'Deux' }],
      },
    },
    pattern: {
      name: 'Motif du nom',
      opts: {
        kind: ['Motif', { sq: 'Carrés', dot: 'Points', arc: 'Quarts de cercle' }],
        v: ['Variante', { 1: 'N° 1', 2: 'N° 2', 3: 'N° 3', 4: 'N° 4' }],
        txt: ['Nom', { yes: 'Affiché', no: 'Motif seul' }],
      },
    },
    stripe: {
      name: 'Rayures',
      opts: {
        dir: ['Sens', { h: 'Horizontal', d: 'Diagonal' }],
        n: ['Rayures', { 7: 'Fines', 5: 'Larges' }],
      },
    },
    hop: {
      name: 'Lettres sautillantes',
      opts: {
        kind: ['Mouvement', { updown: 'De haut en bas', arch: 'En arc', tilt: 'Incliné' }],
      },
    },
    shadow: {
      name: 'Ombre nette',
      opts: { kind: ['Ombre', { box: 'Cadre', text: 'Texte', pill: 'Pilule' }] },
    },
    ring: {
      name: 'Texte en cercle',
      opts: {
        mid: ['Centre', { icon: 'Icône', letter: 'Initiale', none: 'Vide' }],
        dot: ['Points de séparation', { yes: 'Avec', no: 'Sans' }],
      },
    },
    crop: {
      name: 'Bord rogné',
      opts: { kind: ['Bord', { bottom: 'Bas', top: 'Haut', side: 'Côtés' }] },
    },
    tag: {
      name: 'Étiquette',
      opts: {
        shape: ['Forme', { bubble: 'Bulle', arrow: 'Flèche', ticket: 'Ticket', flag: 'Drapeau' }],
      },
    },
    sub: {
      name: 'Nom + slogan',
      opts: {
        kind: [
          'Disposition',
          {
            below: 'Petit texte dessous',
            line: 'Filet entre les deux',
            side: 'Côte à côte',
          },
        ],
      },
    },
    skew: {
      name: 'Bande inclinée',
      opts: {
        kind: ['Style', { band: 'Une bande', two: 'Bicolore', line: 'Italique souligné' }],
      },
    },
  },

  // Icon categories
  fields: {
    food: 'Restauration',
    tech: 'Technologie',
    design: 'Design',
    nature: 'Nature',
    business: 'Affaires',
    education: 'Éducation',
    health: 'Santé',
    media: 'Médias',
    travel: 'Voyage',
  },

  // Why a style can’t be used with a name. Shown inside notFit and in the style window, so no capital and no period
  reasons: {
    unusable: 'le nom ne contient aucun caractère utilisable',
    latinOnly: 'lettres latines uniquement',
    noLight: 'les caractères traditionnels et rares n’existent pas en graisse légère',
    noPixel: 'ces caractères manquent dans la police pixel',
    tooShort: 'le nom est trop court',
    needsOA: 'le nom doit contenir un O ou un A',
    upTo6: 'le nom peut compter jusqu’à 6 caractères',
    from4To12: 'le nom doit compter de 4 à 12 caractères, sans mélanger les systèmes d’écriture',
    atLeast3: 'le nom doit compter au moins 3 caractères',
    needsTagline: 'ajoutez un slogan pour l’afficher',
  },
};

export default fr;
