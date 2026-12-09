/**
 * Lexique interactif + 4 Packs Thématiques enrichis :
 * - Contexte Thales accessible aux étudiants
 * - Cartes de choix illustrées avec explications claires
 * - Recommandations personnalisées de fin de partie (bonnes et mauvaises réponses)
 */

export const GLOSSARY = {
  PIMM: {
    title: 'PIMM© (Purchasing Integrated Maturity Model)',
    body: 'Modèle de maturité achats de Jean Potage en 5 niveaux (Initial → Optimisé) et 8 domaines. Règle clé : le niveau global dépend du maillon le plus faible.'
  },
  '3C': {
    title: 'Modèle 3C / 3Δ (Compétitivité · Confiance · Croissance)',
    body: 'Segmentation du panel en 3 clusters : Δ3 Compétitivité (coûts, ~5% gains), Δ2 Confiance (co-développement, ~12% coûts évités) et Δ1 Croissance (co-innovation, "ROI" 50–1000%).'
  },
  PRIME: {
    title: 'Modèle PRIME© (6 Couches SRM)',
    body: 'Grille relationnelle inspirée du modèle OSI : 1. Comptable, 2. Transactions, 3. Contrat, 4. Communication, 5. Politique, 6. Valeurs (RSE).'
  },
  IRMM: {
    title: 'IRMM (Integrated Risk Management Model)',
    body: 'Modèle risques de Jean Potage combinant risques Endogènes (défaut de maturité = risque CERTAIN), Exogènes (ITAR, finance, SRL/TRL, climat) et Cyber.'
  },
  Cm: {
    title: 'Coefficient de Maturité Cm = 1,5 − M/100',
    body: 'Plus la maturité PIMM (M %) est élevée, plus Cm baisse : sous 50 % le risque est amplifié (Cm > 1), au-dessus de 50 % il est atténué jusqu’à -40 %.'
  },
  TDHA: {
    title: 'TDHA (Transformation Digitale des Achats)',
    body: 'Connecter ERP + PLM + Plateforme S2C/P2P libère ~30 % de temps opérationnel. Sans cette connexion, 80 % de l’apport digital est perdu.'
  },
  '36MP': {
    title: 'Les 36 Mauvaises Pratiques (Médiation / Volot)',
    body: 'Pratiques abusives interdites (retards LME, avoirs d’office, modification de cahier des charges sans prix, rupture brutale) qui détruisent la confiance et le Label RFAR.'
  },
  Kerberos: {
    title: 'Effet Kerberos (Cerbère)',
    body: 'Barrières administratives lourdes (référencement 110 jours, assurances excessives, capture de PI) qui font fuir les startups innovantes hors des grands groupes.'
  },
  PI: {
    title: '"Background IP" vs "Foreground IP" (Bourget 2013)',
    body: 'Check-list PI en 11 points : séparer les connaissances antérieures de la startup ("Background IP") des résultats co-créés pendant le projet ("Foreground IP").'
  },
  SRL: {
    title: '"SRL" & "TRL" ("Readiness Levels")',
    body: '"TRL" (1–9) mesure la maturité d’une technologie ; "SRL" ("Supplier Readiness Level", créé par J. Potage) mesure la capacité industrielle réelle du fournisseur.'
  },
  Aircyber: {
    title: 'Aircyber & ISO 27036',
    body: 'Référentiel cyber de la filière aéro/défense (Bronze, Silver, Gold) qui réduit l’exposition cyber fournisseur : C / (Mf × Ms).'
  },
  RFAR: {
    title: 'Label RFAR & Programme GERIS',
    body: 'Label Relations Fournisseurs et Achats Responsables adossé à l’ISO 20400/26000 et au plan de progrès Thales GERIS (Couche 6 Valeurs de PRIME©).'
  },
  IAHybride: {
    title: 'Intelligence Hybride (Delphi IA 2026)',
    body: 'Alliance Humain + IA (Augmentation + Automation) encadrée par la qualité des données et la transparence algorithmique, sans « boîte noire ».'
  },
  DRF: {
    title: 'DRF (Direction des Ressources Fournisseurs)',
    body: 'Stade ultime de "Business Partner" selon Jean Potage : passer de "Cost Killer" à chef d’orchestre des ressources externes.'
  },
  B2P: {
    title: 'Les 3 vagues : "Buy to Produce" → "Buy to Sell" → "Buy to Innovate"',
    body: 'Évolution historique décrite par Jean Potage : 1970–80 approvisionner pour produire (Δ3), 1990–2000 acheter pour vendre & gérer les risques (Δ2), 2010+ acheter pour innover (Δ1).'
  },
  PACT: {
    title: 'Programmes PACT (1989) & COMPACT (1993) — Thomson-CSF / Thales',
    body: 'PACT (achats aval par segments) a généré ~5 % de gains/an ; COMPACT (achats amont sur 1 000+ projets) a généré ~12 % de coûts évités dès la conception.'
  }
};

export const THALES_ZONES = {
  hub: { id: 'hub', label: 'Siège Thales', icon: 'hq', x: 0.50, y: 0.48, color: '#F59E0B' },
  defense: { id: 'defense', label: 'Radar & Défense', icon: 'radar', x: 0.16, y: 0.23, color: '#38BDF8' },
  aero: { id: 'aero', label: 'Satellites & Aéro', icon: 'satellite', x: 0.84, y: 0.23, color: '#818CF8' },
  cyber: { id: 'cyber', label: 'Cyber Factory', icon: 'cyber', x: 0.50, y: 0.80, color: '#2DD4BF' },
  suppliers: { id: 'suppliers', label: 'Fournisseurs 3C', icon: 'factory', x: 0.16, y: 0.74, color: '#A855F7' },
  startups: { id: 'startups', label: 'Station F · R&D', icon: 'rocket', x: 0.84, y: 0.74, color: '#EC4899' }
};

export const CHARACTERS = [
  { id: 'cpo', name: 'Jean Potage', role: 'CPO', color: '#F59E0B', skin: '#F3C6A5', hair: '#CBD5E1', outfit: '#1E293B', accessory: 'glasses', home: { x: 0.50, y: 0.48 }, isCpo: true },
  { id: 'vigie', name: 'Claire', role: 'PIMM©', color: '#38BDF8', skin: '#F5CBA7', hair: '#3B2F2F', outfit: '#0284C7', accessory: 'tablet', home: { x: 0.50, y: 0.24 } },
  { id: 'perf', name: 'Marc', role: 'Finance', color: '#10B981', skin: '#E5B89B', hair: '#1F2937', outfit: '#059669', accessory: 'tie', home: { x: 0.31, y: 0.36 } },
  { id: 'risques', name: 'Sami', role: 'IRMM', color: '#EF4444', skin: '#D4A373', hair: '#111827', outfit: '#B91C1C', accessory: 'shield', home: { x: 0.69, y: 0.36 } },
  { id: 'categories', name: 'Nadia', role: 'PRIME©', color: '#A855F7', skin: '#E8B896', hair: '#2D1E1E', outfit: '#7C3AED', accessory: 'badge', home: { x: 0.31, y: 0.60 } },
  { id: 'esg', name: 'Léa', role: 'RSE', color: '#22C55E', skin: '#F7D1B5', hair: '#92400E', outfit: '#15803D', accessory: 'leaf', home: { x: 0.69, y: 0.60 } },
  { id: 'p2p', name: 'Tom', role: 'TDHA', color: '#06B6D4', skin: '#F1C2A0', hair: '#451A03', outfit: '#0891B2', accessory: 'headset', home: { x: 0.38, y: 0.70 } },
  { id: 'innovation', name: 'Inès', role: 'Innov Δ1', color: '#EC4899', skin: '#DDA982', hair: '#1E1B4B', outfit: '#BE185D', accessory: 'spark', home: { x: 0.62, y: 0.70 } }
];

export const VIRTUAL_CLASSMATES = [
  { id: 'bot-sofia', name: 'Sofia', portrait: 'sofia' },
  { id: 'bot-lucas', name: 'Lucas', portrait: 'lucas' },
  { id: 'bot-yasmine', name: 'Yasmine', portrait: 'yasmine' },
  { id: 'bot-hugo', name: 'Hugo', portrait: 'hugo' },
  { id: 'bot-chloe', name: 'Chloé', portrait: 'chloe' }
];

export const JEAN_POTAGE_MOTIVATIONS = {
  good: [
    'Attention tout le monde, {name} vient de sortir un coup de vrai "Business Partner" — je vais finir par lui laisser mon fauteuil de CPO ! +15 pts !',
    'Chapeau {name} ! Même le COMEX Thales a failli applaudir sans vérifier Excel. +15 pts bien mérités !',
    'Propre, net, souverain : {name} a clairement relu ses fiches PIMM© avant de s’asseoir à la table ! +15 pts !',
    'Magnifique arbitrage {name} ! À ce rythme-là, les fournisseurs vont nous envoyer des chocolats. +15 pts !',
    'Coup de maître {name} ! Si tous les acheteurs jouaient comme ça, j’aurais plus de temps pour le golf. +15 pts !'
  ],
  medium: [
    'Prudence suisse signée {name} : ni trop chaud, ni trop froid (+8 pts). Allez, ose un vrai coup de panache au prochain tour !',
    'Pas mal {name} (+8 pts) ! Tu ménages la chèvre du DAF et le chou du fournisseur… mais on peut viser plus haut !',
    'Correct {name} (+8 pts) ! Un compromis honorable — un peu comme mettre un parapluie avant de vérifier la météo.',
    'Bien tenté {name} (+8 pts) ! Tu sécurises les meubles, maintenant montre-nous ton côté stratège au tour suivant !'
  ],
  bad: [
    'Ouh là {name}, du "Cost Killing" pur jus en 2026 ? J’appelle le musée des Achats 1985 ! Allez, +2 pts d’archéologie, tu vas te rattraper !',
    'Audacieux {name}… dans le genre « je teste l’alarme incendie pour voir si elle marche » ! +2 pts d’expérience, revanche au prochain tour !',
    'Ne t’inquiète pas {name}, le DAF a adoré pendant 3 secondes avant que la supply chain ne sonne l’alerte ! +2 pts, survole les notions bleues ensuite !',
    'Merci {name} d’avoir testé le piège pour toute la classe ! Heureusement qu’on simule sans casser de vrai satellite (+2 pts de courage) !'
  ],
  check: [
    'Un "Check" très diplomatique de {name} ! Zéro euro dépensé, zéro vague… le DAF verse une petite larme d’émotion. (0 pt)',
    '{name} choisit le silence radio stratégique ("Check") ! Parfois observer la table est malin, mais n’attends pas trop pour marquer des points !',
    'Mode sous-marin activé pour {name} ("Check") ! Tu gardes ton budget au chaud pour frapper fort au tour suivant !'
  ]
};

/**
 * Grands portraits SVG illustrés pour chaque personnage de la table (Jean Potage + Joueur + 5 camarades)
 */
export function getCharacterPortraitSvg(key) {
  const presets = {
    jp: { bg1: '#1e3a8a', bg2: '#0f172a', skin: '#f3c6a5', hair: '#e2e8f0', outfit: '#1e293b', accent: '#f59e0b', glasses: true, smile: 'smirk', style: 'dealer' },
    player: { bg1: '#0369a1', bg2: '#0c4a6e', skin: '#f1c29b', hair: '#1e293b', outfit: '#0284c7', accent: '#38bdf8', glasses: false, smile: 'happy', style: 'hero' },
    sofia: { bg1: '#7e22ce', bg2: '#3b0764', skin: '#f5cba7', hair: '#3b1d1d', outfit: '#9333ea', accent: '#e879f9', glasses: true, smile: 'happy', style: 'long' },
    lucas: { bg1: '#047857', bg2: '#064e3b', skin: '#e8be9e', hair: '#451a03', outfit: '#059669', accent: '#34d399', glasses: false, smile: 'smirk', style: 'cap' },
    yasmine: { bg1: '#be185d', bg2: '#500724', skin: '#d8a47f', hair: '#18181b', outfit: '#db2777', accent: '#f472b6', glasses: false, smile: 'happy', style: 'long' },
    hugo: { bg1: '#b45309', bg2: '#451a03', skin: '#f3c6a5', hair: '#78350f', outfit: '#d97706', accent: '#fbbf24', glasses: true, smile: 'smirk', style: 'short' },
    chloe: { bg1: '#0f766e', bg2: '#134e4a', skin: '#f7d5ba', hair: '#9a3412', outfit: '#0d9488', accent: '#2dd4bf', glasses: false, smile: 'happy', style: 'bob' }
  };
  const p = presets[key] || presets.player;
  const hairPath =
    p.style === 'long'
      ? `<path d="M22 44 C22 18, 78 18, 78 44 L80 74 L68 70 L68 42 C60 32, 40 32, 32 42 L32 70 L20 74 Z" fill="${p.hair}"/>`
      : p.style === 'bob'
      ? `<path d="M24 44 C24 18, 76 18, 76 44 L76 62 L66 58 L66 40 C58 32, 42 32, 34 40 L34 58 L24 62 Z" fill="${p.hair}"/>`
      : p.style === 'cap'
      ? `<path d="M26 36 C28 18, 72 18, 74 36 Z" fill="${p.accent}"/><rect x="24" y="33" width="56" height="6" rx="3" fill="${p.outfit}"/>`
      : `<path d="M27 40 C27 19, 73 19, 73 40 C66 31, 34 31, 27 40 Z" fill="${p.hair}"/>`;

  const glassesSvg = p.glasses
    ? `<rect x="33" y="42" width="14" height="9" rx="3" fill="none" stroke="${p.accent}" stroke-width="2.2"/>
       <rect x="53" y="42" width="14" height="9" rx="3" fill="none" stroke="${p.accent}" stroke-width="2.2"/>
       <line x1="47" y1="46" x2="53" y2="46" stroke="${p.accent}" stroke-width="2"/>`
    : '';

  const mouthSvg =
    p.smile === 'smirk'
      ? `<path d="M43 58 Q51 62 58 56" fill="none" stroke="#1e293b" stroke-width="2.4" stroke-linecap="round"/>`
      : `<path d="M42 56 Q50 64 58 56" fill="none" stroke="#1e293b" stroke-width="2.4" stroke-linecap="round"/>`;

  const tieSvg =
    p.style === 'dealer'
      ? `<polygon points="50,70 55,83 50,96 45,83" fill="${p.accent}"/>`
      : `<circle cx="50" cy="82" r="4" fill="${p.accent}"/>`;

  return `
    <svg viewBox="0 0 100 100" class="char-svg" aria-hidden="true">
      <defs>
        <radialGradient id="g-${key}" cx="50%" cy="35%" r="65%">
          <stop offset="0%" stop-color="${p.bg1}"/>
          <stop offset="100%" stop-color="${p.bg2}"/>
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="50" fill="url(#g-${key})"/>
      <path d="M16 100 C18 74, 34 68, 50 68 C66 68, 82 74, 84 100 Z" fill="${p.outfit}"/>
      <polygon points="42,68 50,78 58,68" fill="#f8fafc"/>
      ${tieSvg}
      ${hairPath}
      <circle cx="50" cy="46" r="20" fill="${p.skin}"/>
      ${p.style === 'dealer' ? `<path d="M30 40 C30 22, 70 22, 70 40 C62 32, 38 32, 30 40 Z" fill="${p.hair}"/>` : ''}
      <circle cx="40" cy="46" r="2.6" fill="#0f172a"/>
      <circle cx="60" cy="46" r="2.6" fill="#0f172a"/>
      ${glassesSvg}
      ${mouthSvg}
    </svg>
  `;
}

export const DIFFICULTY_PROFILES = {
  easy: {
    id: 'easy',
    label: '🟢 Facile',
    showTags: true,
    budgetDelta: 4,
    extraCost: 0,
    prefix: ''
  },
  medium: {
    id: 'medium',
    label: '🟠 Moyenne',
    showTags: false,
    budgetDelta: 0,
    extraCost: 0,
    prefix: 'Contrainte COMEX (TCO & délais) : '
  },
  hard: {
    id: 'hard',
    label: '🔴 Difficile',
    showTags: false,
    budgetDelta: -3,
    extraCost: 1,
    prefix: 'Arbitrage Expert (Règle éliminatoire PIMM & Coeff. Cm) : '
  }
};

export const PACKS = [
  {
    id: 'risques',
    icon: '🛡️',
    name: 'Risques & Souveraineté',
    color: '#EF4444',
    short: 'ITAR, radars Défense et cyber supply chain.'
  },
  {
    id: 'digital',
    icon: '⚙️',
    name: 'Performance & Digital (TDHA)',
    color: '#06B6D4',
    short: 'ERP+PLM+S2C, Data Lake et IA hybride.'
  },
  {
    id: 'srm',
    icon: '🤝',
    name: 'SRM PRIME© & RSE',
    color: '#A855F7',
    short: '36 mauvaises pratiques, Losange et Scope 3.'
  },
  {
    id: 'innovation',
    icon: '🚀',
    name: 'Co-Innovation & Startups',
    color: '#EC4899',
    short: 'Cyber@STATION F, PI 11 pts et Gates TRL/SRL.'
  },
  {
    id: 'histoire',
    icon: '🏛️',
    name: 'Histoire des Achats',
    color: '#F59E0B',
    short: 'Des Trente Glorieuses à Thomson-CSF, PACT/COMPACT & ThalPRICE.'
  }
];

export const PACK_SCENARIOS = {
  risques: [
    {
      id: 'r1',
      pack: 'risques',
      zone: 'defense',
      title: 'Puce FPGA bloquée sur nos radars',
      context:
        'Thales est un leader mondial des radars militaires et civils. Ses systèmes embarquent des puces spécialisées (FPGA) dont la moitié de la valeur vient de fournisseurs externes soumis à des règles d’exportation strictes (ITAR).',
      question:
        'Un seul fournisseur hors-UE fabrique cette puce critique et son [[SRL|SRL]] chute. Quelle carte jouez-vous face à ce risque [[IRMM|IRMM]] ?',
      choices: [
        {
          icon: '🛡️',
          title: '"Dual-Sourcing" européen (Δ2)',
          explain: 'Qualifier un 2e fournisseur européen hors-ITAR pour sécuriser les livraisons, malgré un surcoût de départ.',
          cost: 6,
          tag: 'Souveraineté',
          quality: 'good',
          mood: 'happy',
          moves: [
            { agent: 'risques', target: 'defense', bubble: 'ITAR sécurisé !' },
            { agent: 'innovation', target: 'startups', bubble: 'ETI UE qualifiée !' }
          ],
          effects: { maturity: 9, netValue: -0.2, resilience: 16, srm: 6, comex: 7 },
          debrief: 'Très bon arbitrage ! Le surcoût court terme évite un arrêt radar et fait baisser votre [[Cm|coefficient Cm]].',
          recommendation: 'Maîtrisé : vous savez prioriser la souveraineté et le dual-sourcing face à un risque critique ITAR / SRL.'
        },
        {
          icon: '📦',
          title: 'Stock tampon de 6 mois',
          explain: 'Acheter d’avance 6 mois de puces pour gagner du temps tout en lançant un plan d’amélioration fournisseur.',
          cost: 3,
          tag: 'Hybride',
          quality: 'medium',
          mood: 'neutral',
          moves: [
            { agent: 'risques', target: 'defense', bubble: 'Stock 6 mois OK' },
            { agent: 'categories', target: 'suppliers', bubble: 'Plan progrès lancé' }
          ],
          effects: { maturity: 4, netValue: 0.1, resilience: 8, srm: 3, comex: 4 },
          debrief: 'Cela achète du temps, mais la dépendance mono-source reste active si une crise géopolitique dure.',
          recommendation: 'À approfondir : le stock tampon est un répit utile, mais un risque Farmer ≥ 8 (Chap. 7 IRMM) exige un vrai dual-sourcing.'
        },
        {
          icon: '💸',
          title: 'Garder le mono-source (prix bas)',
          explain: 'Ne rien changer pour préserver le prix d’achat le plus bas et parier qu’il n’y aura pas de blocage.',
          cost: 0,
          tag: 'Exposé',
          quality: 'bad',
          mood: 'alert',
          moves: [
            { agent: 'risques', target: 'defense', bubble: 'RUPTURE RADAR !' },
            { agent: 'perf', target: 'defense', bubble: 'Pénalités client !' }
          ],
          effects: { maturity: -5, netValue: 0.3, resilience: -16, srm: -5, comex: -10 },
          debrief: 'Un risque [[IRMM|IRMM]] critique ne se pilote jamais uniquement par le prix facial.',
          recommendation: 'Point à revoir (Chap. 7 IRMM) : ne jamais arbitrer un composant critique mono-source uniquement sur le prix.'
        }
      ]
    },
    {
      id: 'r2',
      pack: 'risques',
      zone: 'cyber',
      title: 'Rançongiciel chez un sous-traitant',
      context:
        'Pour concevoir ses avions et systèmes sécurisés, Thales partage des plans 3D confidentiels via un outil numérique (PLM) avec des centaines de sous-traitants d’ingénierie.',
      question:
        'Un partenaire connecté à nos plans 3D a une très faible maturité cyber. Quelle carte jouez-vous pour réduire notre exposition [[Aircyber|Aircyber / ISO 27036]] ?',
      choices: [
        {
          icon: '🔒',
          title: 'Audit Aircyber Silver + ISO 27036',
          explain: 'Co-financer sa mise à niveau cybersécurité (label Aircyber) et sécuriser l’échange de données PLM.',
          cost: 5,
          tag: 'Résilient',
          quality: 'good',
          mood: 'happy',
          moves: [
            { agent: 'risques', target: 'cyber', bubble: 'Aircyber Silver !' },
            { agent: 'p2p', target: 'cyber', bubble: 'PLM sécurisé !' }
          ],
          effects: { maturity: 8, netValue: 0.2, resilience: 15, srm: 5, comex: 7 },
          debrief: 'Exact ! Élever la maturité cyber fournisseur divise l’exposition C / (Mf × Ms) par deux.',
          recommendation: 'Maîtrisé : vous appliquez la formule cyber Proto n°12 en élevant la maturité cyber fournisseur (Aircyber).'
        },
        {
          icon: '🚧',
          title: 'Couper son accès PLM 90 jours',
          explain: 'Bloquer immédiatement sa connexion aux plans numériques par précaution, même si le projet prend du retard.',
          cost: 1,
          tag: 'Défensif',
          quality: 'medium',
          mood: 'neutral',
          moves: [
            { agent: 'p2p', target: 'cyber', bubble: 'Accès coupé' },
            { agent: 'categories', target: 'cyber', bubble: 'Retard projet...' }
          ],
          effects: { maturity: 2, netValue: -0.2, resilience: 6, srm: -4, comex: 1 },
          debrief: 'Le SI est protégé à court terme, mais la co-ingénierie et les délais de livraison souffrent.',
          recommendation: 'À améliorer : le cloisonnement brutal protège le SI mais pénalise le SRM Δ2 ; combinez-le avec un plan Aircyber.'
        },
        {
          icon: '📄',
          title: 'Simple déclaration sur l’honneur',
          explain: 'Faire signer un papier au fournisseur sans vérifier sa sécurité informatique pour éviter tout coût.',
          cost: 0,
          tag: 'Critique',
          quality: 'bad',
          mood: 'alert',
          moves: [
            { agent: 'risques', target: 'cyber', bubble: 'CYBERATTAQUE !' },
            { agent: 'p2p', target: 'hub', bubble: 'Fuite PLM !' }
          ],
          effects: { maturity: -6, netValue: -0.7, resilience: -18, srm: -6, comex: -12 },
          debrief: 'Piège cyber ! Sans audit [[Aircyber|Aircyber]], un seul fournisseur fragile expose toute la chaîne Thales.',
          recommendation: 'Point à revoir (Proto n°12 & ISO 27036) : une déclaration sur l’honneur ne protège pas contre les 10 menaces cyber.'
        }
      ]
    },
    {
      id: 'r3',
      pack: 'risques',
      zone: 'aero',
      title: 'Sous-traitant Satellites en difficulté',
      context:
        'Thales Alenia Space fabrique des satellites d’observation et de télécommunications en s’appuyant sur des PME spécialisées en optique de haute précision.',
      question:
        'Une PME optique clé frôle la faillite alors que 3 M€ de factures attendent. Quelle carte respecte l’[[IRMM|IRMM]] et les [[36MP|36 mauvaises pratiques]] ?',
      choices: [
        {
          icon: '🤝',
          title: 'Payer sous 5 j + préparer un "Backup"',
          explain: 'Débloquer immédiatement les factures conformes (LME) pour sauver sa trésorerie tout en qualifiant un fournisseur de secours ("Backup").',
          cost: 4,
          tag: 'Responsable',
          quality: 'good',
          mood: 'happy',
          moves: [
            { agent: 'p2p', target: 'suppliers', bubble: 'Paiement LME express !' },
            { agent: 'risques', target: 'aero', bubble: 'Continuité assurée !' }
          ],
          effects: { maturity: 8, netValue: 0.1, resilience: 14, srm: 10, comex: 6 },
          debrief: 'Bravo ! Vous protégez la continuité satellite, les outillages Thales et le [[RFAR|Label RFAR]].',
          recommendation: 'Maîtrisé : vous gérez la défaillance fournisseur avec responsabilité (délais LME + continuité industrielle).'
        },
        {
          icon: '🚚',
          title: 'Transfert brutal vers un autre site',
          explain: 'Reprendre les outillages en urgence et déplacer toute la fabrication ailleurs, au prix d’un gros surcoût.',
          cost: 6,
          tag: 'Coûteux',
          quality: 'medium',
          mood: 'neutral',
          moves: [
            { agent: 'categories', target: 'aero', bubble: 'Transfert d’urgence' },
            { agent: 'perf', target: 'hub', bubble: 'Surcoût élevé' }
          ],
          effects: { maturity: 3, netValue: -0.5, resilience: 6, srm: -3, comex: 1 },
          debrief: 'Le transfert brutal coûte cher et risque des défauts qualité sans qualification progressive.',
          recommendation: 'À affiner : privilégiez un transfert progressif encadré plutôt qu’une rupture brutale coûteuse.'
        },
        {
          icon: '⛔',
          title: 'Bloquer les paiements en attendant',
          explain: 'Geler les factures dues par crainte de perdre de l’argent si la PME ferme.',
          cost: 0,
          tag: 'Risqué',
          quality: 'bad',
          mood: 'alert',
          moves: [
            { agent: 'esg', target: 'suppliers', bubble: 'Infraction LME !' },
            { agent: 'risques', target: 'aero', bubble: 'FAILLITE PME !' }
          ],
          effects: { maturity: -5, netValue: -0.4, resilience: -15, srm: -12, comex: -9 },
          debrief: 'Bloquer les règlements précipite la faillite et viole les [[36MP|36 mauvaises pratiques]].',
          recommendation: 'Point à revoir (Loi LME & 36 MP) : geler des factures conformes aggrave le risque de rupture et est illégal.'
        }
      ]
    },
    {
      id: 'r4',
      pack: 'risques',
      zone: 'cyber',
      title: 'Ransomware chez un sous-traitant électronique critique',
      context: 'Un fournisseur clé de cartes électroniques pour radars souverains subit une cyberattaque paralysant ses lignes (directive NIS2 & [[IRMM|IRMM Chap. 7]]).',
      question: 'Comment réagissez-vous immédiatement pour protéger le programme Thales ?',
      source: 'IRMM Chap. 7 · Risques Cyber & Supply Chain Souveraine',
      choices: [
        {
          id: 'r4a',
          title: 'Activer la cellule crise Cyber + Plan de continuité (PCA)',
          explain: 'Isoler les flux EDI, mobiliser la Cyber Factory Thales et activer un stock tampon qualifié.',
          cost: 3,
          tag: 'Résilience',
          quality: 'good',
          mood: 'happy',
          moves: [{ agent: 'risques', target: 'cyber', bubble: 'PCA activé !' }],
          effects: { maturity: 5, netValue: 0.4, resilience: 14, srm: 7, comex: 8 },
          debrief: 'Excellente réaction [[IRMM|IRMM]] : confinement cyber, solidarité opérationnelle et continuité de livraison.',
          recommendation: 'Point fort : maîtrise des risques exogènes cyber et activation rapide d’un Plan de Continuité d’Activité.'
        },
        {
          id: 'r4b',
          title: 'Attendre le rapport officiel du fournisseur avant d’agir',
          explain: 'Demander un point écrit sous 10 jours sans prévenir le programme radar.',
          cost: 0,
          tag: 'Passif',
          quality: 'medium',
          mood: 'neutral',
          moves: [{ agent: 'risques', target: 'defense', bubble: 'Retard critique' }],
          effects: { maturity: 0, netValue: -0.2, resilience: -4, srm: -2, comex: -3 },
          debrief: 'En cyber-crise, attendre 10 jours laisse le risque se propager sur toute la chaîne.',
          recommendation: 'À améliorer : en risque critique IRMM, l’alerte précoce interne est indispensable dès la première heure.'
        },
        {
          id: 'r4c',
          title: 'Résilier le contrat sur-le-champ pour faute lourde',
          explain: 'Rompre immédiatement sans source qualifiée de remplacement et exiger des pénalités maximales.',
          cost: 0,
          tag: 'Piège',
          quality: 'bad',
          mood: 'alert',
          moves: [{ agent: 'risques', target: 'suppliers', bubble: 'Rupture totale !' }],
          effects: { maturity: -5, netValue: -0.5, resilience: -15, srm: -12, comex: -8 },
          debrief: 'Sanctionner sans plan B bloque définitivement la livraison du radar souverain.',
          recommendation: 'Point à revoir : ne jamais rompre un fournisseur critique en crise sans alternative qualifiée.'
        }
      ]
    },
    {
      id: 'r5',
      pack: 'risques',
      zone: 'defense',
      title: 'Embargo soudain sur les terres rares & gallium',
      context: 'Un choc géopolitique restreint brutalement l’exportation de gallium indispensable aux capteurs optroniques ([[3C|3C]] Capacité & Conformité).',
      question: 'Quelle stratégie Achats sécurise la souveraineté à moyen terme ?',
      source: 'PIMM© · Risques Géopolitiques & Souveraineté Matières',
      choices: [
        {
          id: 'r5a',
          title: 'Sécuriser un "Dual-Sourcing" européen + éco-conception',
          explain: 'Allier contrats long terme hors zone à risque, recyclage de composants et co-design R&D.',
          cost: 4,
          tag: 'Souverain',
          quality: 'good',
          mood: 'happy',
          moves: [{ agent: 'categories', target: 'defense', bubble: 'Souveraineté OK' }],
          effects: { maturity: 6, netValue: 0.6, resilience: 15, srm: 6, comex: 9 },
          debrief: 'Arbitrage digne d’un CPO [[PIMM|PIMM©]] : réduction de dépendance géopolitique et sécurisation durable.',
          recommendation: 'Point fort : vision stratégique de souveraineté mêlant diversification géographique et R&D.'
        },
        {
          id: 'r5b',
          title: 'Constituer un stock de sécurité massif sur le marché spot',
          explain: 'Acheter 18 mois de matière en urgence à prix fort pour gagner du temps.',
          cost: 6,
          tag: 'Tampon',
          quality: 'medium',
          mood: 'neutral',
          moves: [{ agent: 'perf', target: 'hub', bubble: 'BFR alourdi' }],
          effects: { maturity: 1, netValue: -0.3, resilience: 5, srm: 0, comex: 1 },
          debrief: 'Le stock tampon protège à court terme mais alourdit fortement le BFR sans traiter la cause racine.',
          recommendation: 'À améliorer : complétez le stock de sécurité par une diversification structurelle de la base fournisseurs.'
        },
        {
          id: 'r5c',
          title: 'Maintenir le mono-sourcing en espérant une levée rapide',
          explain: 'Ne rien changer au panel pour préserver le prix historique le plus bas.',
          cost: 0,
          tag: 'Aveugle',
          quality: 'bad',
          mood: 'alert',
          moves: [{ agent: 'risques', target: 'defense', bubble: 'Arrêt ligne !' }],
          effects: { maturity: -5, netValue: -0.6, resilience: -16, srm: -5, comex: -9 },
          debrief: 'Le déni face à un risque géopolitique avéré conduit droit à l’arrêt de production.',
          recommendation: 'Point à revoir : en industrie Défense/Aéro, le prix le plus bas ne compense jamais une rupture souveraine.'
        }
      ]
    }
  ],

  digital: [
    {
      id: 'd1',
      pack: 'digital',
      zone: 'cyber',
      title: 'Dilemme TDHA : +30 % de temps libéré',
      context:
        'Chez Thales, environ 800 acheteurs gèrent plus de 5 milliards d’euros d’achats par an. Aujourd’hui, 64 % de leur temps part dans des tâches administratives (commandes, factures).',
      question:
        'La connexion ERP + PLM + S2C ([[TDHA|TDHA]]) libère 30 % du temps des acheteurs. Quelle carte jouez-vous devant le COMEX ?',
      choices: [
        {
          icon: '📈',
          title: 'Réallouer vers Δ2, Δ1 & "Data Lake"',
          explain: 'Garder les acheteurs et utiliser les 30 % de temps gagné pour le SRM collaboratif, l’innovation et le "Data Lake".',
          cost: 5,
          tag: 'Optimum TDHA',
          quality: 'good',
          mood: 'happy',
          moves: [
            { agent: 'p2p', target: 'cyber', bubble: 'Data Lake lancé !' },
            { agent: 'vigie', target: 'hub', bubble: 'PIMM +10 % !' }
          ],
          effects: { maturity: 10, netValue: 1.0, resilience: 6, srm: 7, comex: 7 },
          debrief: 'C’est l’Option 2 du Business Case [[TDHA|TDHA]] : 1,5× plus rentable que de couper des effectifs !',
          recommendation: 'Maîtrisé : vous avez compris le Business Case TDHA (réallouer la bande passante vers Δ2/Δ1 crée 1,5× plus de valeur).'
        },
        {
          icon: '✂️',
          title: 'Supprimer 30 % des effectifs',
          explain: 'Réduire immédiatement la taille de l’équipe achats pour économiser sur les salaires sans changer le métier.',
          cost: 2,
          tag: 'Court terme',
          quality: 'medium',
          mood: 'neutral',
          moves: [
            { agent: 'perf', target: 'hub', bubble: 'Coût fonction -30 %' },
            { agent: 'vigie', target: 'hub', bubble: 'Maturité bloquée' }
          ],
          effects: { maturity: -2, netValue: 0.7, resilience: -4, srm: -3, comex: 7 },
          debrief: 'Gain rapide sur le budget, mais vous bloquez la montée en maturité [[PIMM|PIMM©]] vers Δ2 et Δ1.',
          recommendation: 'À revoir (M6 TDHA) : couper les effectifs prive la fonction Achats des ressources pour capter les 12 % de gains Δ2.'
        },
        {
          icon: '🛒',
          title: '"Marketplaces" "Open Bar" sans PLM',
          explain: 'Laisser les salariés commander librement sur des "Marketplaces" B2B sans connecter les outils d’ingénierie.',
          cost: 1,
          tag: 'Open Bar',
          quality: 'bad',
          mood: 'alert',
          moves: [
            { agent: 'p2p', target: 'cyber', bubble: 'Effet Open Bar !' },
            { agent: 'perf', target: 'cyber', bubble: 'Hors-contrat !' }
          ],
          effects: { maturity: -5, netValue: -0.4, resilience: -5, srm: -2, comex: -6 },
          debrief: 'Sans lien ERP + PLM + S2C, 80 % du bénéfice [[TDHA|TDHA]] disparaît et les achats dérivent.',
          recommendation: 'Point à revoir (EHA n°13) : sans interconnexion ERP+PLM+S2C ni tour de contrôle, les marketplaces créent l’effet Open Bar.'
        }
      ]
    },
    {
      id: 'd2',
      pack: 'digital',
      zone: 'hub',
      title: 'Déployer l’IA dans les Achats Thales',
      context:
        'Thales dispose désormais d’une grande base de données achats (Data Lake) regroupant historique fournisseurs, budgets et risques. L’IA peut analyser les offres et automatiser les factures.',
      question:
        'Comment déployer l’IA sur les 7 étapes d’achat pour atteindre le stade [[DRF|DRF]] ?',
      choices: [
        {
          icon: '🧠',
          title: 'IA Hybride + Transparence',
          explain: 'Automatiser les tâches répétitives, aider les négociateurs avec des outils explicables et former les équipes.',
          cost: 5,
          tag: 'IA Hybride',
          quality: 'good',
          mood: 'happy',
          moves: [
            { agent: 'p2p', target: 'hub', bubble: 'IA Hybride active !' },
            { agent: 'vigie', target: 'hub', bubble: 'Cap DRF validé !' }
          ],
          effects: { maturity: 10, netValue: 0.9, resilience: 8, srm: 8, comex: 9 },
          debrief: 'Parfait ! L’[[IAHybride|Intelligence Hybride]] automatise le répétitif et augmente l’acheteur sans biais cachés.',
          recommendation: 'Maîtrisé : vous appliquez les conclusions Delphi IA 2026 (IA hybride + qualité des données + transparence).'
        },
        {
          icon: '🤖',
          title: '100 % IA « boîte noire » sans humain',
          explain: 'Laisser des algorithmes choisir seuls les fournisseurs pour aller plus vite sans expliquer leurs critères.',
          cost: 3,
          tag: 'Boîte noire',
          quality: 'bad',
          mood: 'alert',
          moves: [
            { agent: 'p2p', target: 'hub', bubble: 'Biais IA détecté !' },
            { agent: 'categories', target: 'suppliers', bubble: 'Rejet fournisseurs !' }
          ],
          effects: { maturity: -4, netValue: 0.3, resilience: -8, srm: -10, comex: -6 },
          debrief: 'Piège du Hype Gartner ! Sans transparence algorithmique ni formation, la confiance s’effondre.',
          recommendation: 'Point à revoir (Delphi IA 2026) : la transparence algorithmique et l’humain restent indispensables en achats stratégiques.'
        },
        {
          icon: '📊',
          title: 'Rester sur Excel et les outils actuels',
          explain: 'Refuser l’IA par prudence et continuer à consolider les données manuellement dans des tableurs.',
          cost: 0,
          tag: 'Statu quo',
          quality: 'medium',
          mood: 'neutral',
          moves: [
            { agent: 'vigie', target: 'hub', bubble: 'Retard digital...' }
          ],
          effects: { maturity: -3, netValue: -0.3, resilience: -3, srm: 0, comex: -5 },
          debrief: 'Le maintien d’Excel freine la maturité [[PIMM|PIMM©]] (KPA SIA & E-Outils) et coûte des gains manqués.',
          recommendation: 'À améliorer : rester sur Excel maintient la fonction au niveau 1 PIMM et génère des gains manqués récurrents.'
        }
      ]
    },
    {
      id: 'd3',
      pack: 'digital',
      zone: 'hub',
      title: 'Maillon faible dans la matrice PIMM©',
      context:
        'Chez Thales, un achat technique implique à la fois les acheteurs et les ingénieurs (« prescripteurs ») qui définissent les spécifications des produits.',
      question:
        'Vos outils achats sont au niveau 4, mais les prescripteurs restent au niveau 2. Selon la règle [[PIMM|PIMM©]], quelle carte jouez-vous ?',
      choices: [
        {
          icon: '🎓',
          title: 'Former les prescripteurs (binômes)',
          explain: 'Créer des binômes ingénieur/acheteur et former les prescripteurs aux achats collaboratifs.',
          cost: 4,
          tag: 'Alignement',
          quality: 'good',
          mood: 'happy',
          moves: [
            { agent: 'vigie', target: 'hub', bubble: 'Niveau global +1 !' },
            { agent: 'categories', target: 'defense', bubble: 'Binômes R&D/Achats !' }
          ],
          effects: { maturity: 9, netValue: 0.6, resilience: 6, srm: 8, comex: 7 },
          debrief: 'Bien vu ! La règle éliminatoire [[PIMM|PIMM©]] impose de faire progresser le maillon le plus faible.',
          recommendation: 'Maîtrisé : vous avez appliqué la règle éliminatoire PIMM© (Maturité globale = min des 8 KPA).'
        },
        {
          icon: '💻',
          title: 'Acheter un nouvel outil digital',
          explain: 'Investir dans un logiciel dernier cri pour pousser encore plus haut les équipes achats.',
          cost: 5,
          tag: 'Sur-outillage',
          quality: 'medium',
          mood: 'neutral',
          moves: [
            { agent: 'p2p', target: 'cyber', bubble: 'Outil peu utilisé...' }
          ],
          effects: { maturity: 1, netValue: -0.3, resilience: 0, srm: -2, comex: -3 },
          debrief: 'Digitaliser seul ne monte pas la maturité : 70 % des échecs viennent du pilotage et des hommes.',
          recommendation: 'À revoir (M5 PIMM & M6) : investir dans les outils sans aligner les prescripteurs ne fait pas monter le niveau PIMM.'
        },
        {
          icon: '🧱',
          title: 'Travailler en silo sans eux',
          explain: 'Laisser les prescripteurs de côté et piloter uniquement les contrats en fin de course.',
          cost: 0,
          tag: 'Silo',
          quality: 'bad',
          mood: 'alert',
          moves: [
            { agent: 'vigie', target: 'hub', bubble: 'Profil isolé !' }
          ],
          effects: { maturity: -4, netValue: -0.2, resilience: -4, srm: -7, comex: -6 },
          debrief: 'Vous tombez dans le profil « Assertive » (achats isolés), ce qui provoque le by-pass interne.',
          recommendation: 'Point à revoir (M5 & M7) : une fonction Achats isolée perd 30 % de potentiel d’économies amont.'
        }
      ]
    },
    {
      id: 'd4',
      pack: 'digital',
      zone: 'cyber',
      title: 'Déploiement de l’IA Générative aux Achats (Delphi 2026)',
      context: 'D’après l’étude [[TDHA|Delphi IA 2026]], 72 % des CPO veulent intégrer l’IA générative dans l’analyse des appels d’offres, mais craignent les fuites de données.',
      question: 'Comment déployez-vous l’IA générative dans la Direction des Achats Thales ?',
      source: 'Étude Delphi IA dans les Achats 2026 · Jean Potage',
      choices: [
        {
          id: 'd4a',
          title: 'Instance souveraine + cas d’usage ciblés + formation acheteurs',
          explain: 'Déployer une IA interne sécurisée sur l’analyse contrat/RFI avec gouvernance humaine ("Human-in-the-loop").',
          cost: 3,
          tag: 'IA Maîtrisée',
          quality: 'good',
          mood: 'happy',
          moves: [{ agent: 'p2p', target: 'cyber', bubble: 'IA souveraine !' }],
          effects: { maturity: 6, netValue: 0.7, resilience: 8, srm: 4, comex: 8 },
          debrief: 'Parfait alignement avec Delphi IA 2026 : valeur métier concrète, souveraineté des données et montée en compétence.',
          recommendation: 'Point fort : déploiement pragmatique et sécurisé de l’IA générative au service de l’acheteur augmenté.'
        },
        {
          id: 'd4b',
          title: 'Autoriser librement les IA grand public pour gagner du temps',
          explain: 'Laisser chaque acheteur copier-coller les cahiers des charges sur des outils publics gratuits.',
          cost: 0,
          tag: 'Fuite IP',
          quality: 'bad',
          mood: 'alert',
          moves: [{ agent: 'risques', target: 'cyber', bubble: 'FUITE DONNÉES !' }],
          effects: { maturity: -6, netValue: -0.4, resilience: -14, srm: -4, comex: -10 },
          debrief: 'Danger critique ! Copier des specs Défense sur une IA publique expose la propriété intellectuelle de Thales.',
          recommendation: 'Point à revoir : la confidentialité et la souveraineté priment toujours lors de l’usage d’IA générative.'
        },
        {
          id: 'd4c',
          title: 'Interdire totalement toute IA pendant 3 ans par précaution',
          explain: 'Geler toute expérimentation en attendant que le marché se stabilise.',
          cost: 0,
          tag: 'Immobilisme',
          quality: 'medium',
          mood: 'neutral',
          moves: [{ agent: 'p2p', target: 'hub', bubble: 'Retard digital' }],
          effects: { maturity: -1, netValue: -0.1, resilience: 1, srm: 0, comex: -2 },
          debrief: 'Zéro risque cyber immédiat, mais la Direction des Achats prend un retard de productivité évitable.',
          recommendation: 'À améliorer : encadrez l’IA via un bac à sable souverain plutôt que de la bloquer totalement.'
        }
      ]
    },
    {
      id: 'd5',
      pack: 'digital',
      zone: 'hub',
      title: 'Demande de hausse tarifaire de +14 % (Inflation & TCO)',
      context: 'Un fournisseur stratégique de rang 1 réclame +14 % de hausse immédiate en invoquant l’énergie et les composants ([[3Delta|3Δ]] & TCO).',
      question: 'Quelle approche de négociation crée le plus de valeur nette ?',
      source: 'Perf Achats 3C/3Δ · Décomposition de coûts & TCO',
      choices: [
        {
          id: 'd5a',
          title: 'Ouvrir les coûts ("Open Book") + formule d’indexation symétrique',
          explain: 'Décomposer la structure de coûts réelle, indexer la seule part matière et négocier des gains de productivité.',
          cost: 2,
          tag: 'TCO Expert',
          quality: 'good',
          mood: 'happy',
          moves: [{ agent: 'perf', target: 'suppliers', bubble: 'Open Book OK' }],
          effects: { maturity: 5, netValue: 0.9, resilience: 6, srm: 7, comex: 8 },
          debrief: 'Méthode exemplaire : la décomposition de coûts et l’indexation symétrique protègent la marge dans les deux sens.',
          recommendation: 'Point fort : maîtrise de la négociation analytique ("Should-Cost" / "Open Book") et du TCO.'
        },
        {
          id: 'd5b',
          title: 'Couper la poire en deux à +7 % sans analyse détaillée',
          explain: 'Accepter une hausse forfaitaire moyenne pour clore la discussion rapidement.',
          cost: 0,
          tag: 'Compromis',
          quality: 'medium',
          mood: 'neutral',
          moves: [{ agent: 'perf', target: 'hub', bubble: 'Marge érodée' }],
          effects: { maturity: 1, netValue: 0.1, resilience: 1, srm: 2, comex: 0 },
          debrief: 'Un compromis sans modèle de coût laisse sur la table des leviers d’optimisation durables.',
          recommendation: 'À améliorer : appuyez vos négociations inflation sur un "Should-Cost" chiffré plutôt qu’un partage forfaitaire.'
        },
        {
          id: 'd5c',
          title: 'Refuser tout dialogue et imposer -3 % par ultimatum',
          explain: 'Appliquer du "Cost Killing" pur en menaçant de déréférencement immédiat.',
          cost: 0,
          tag: 'Cost Killing',
          quality: 'bad',
          mood: 'alert',
          moves: [{ agent: 'categories', target: 'suppliers', bubble: 'Conflit ouvert !' }],
          effects: { maturity: -4, netValue: -0.3, resilience: -10, srm: -13, comex: -6 },
          debrief: 'L’ultimatum aveugle dégrade la qualité, provoque des retards cachés et détruit la relation [[PRIME|PRIME©]].',
          recommendation: 'Point à revoir (36 MP) : le "Cost Killing" brutal se paie toujours plus cher en non-qualité et retards.'
        }
      ]
    }
  ],

  srm: [
    {
      id: 's1',
      pack: 'srm',
      zone: 'suppliers',
      title: 'Pression -8 % du DAF & 36 Mauvaises Pratiques',
      context:
        'Thales travaille avec plus de 15 000 fournisseurs dans le monde, dont de nombreuses PME françaises spécialisées. La Direction Financière (DAF) pousse souvent pour des économies rapides.',
      question:
        'Le DAF veut -8 % immédiats sur nos PME, mais 3 infractions aux [[36MP|36 mauvaises pratiques]] sont déjà signalées. Quelle carte jouez-vous ?',
      choices: [
        {
          icon: '⚖️',
          title: 'Zéro 36 MP + Segmentation 3C',
          explain: 'Interdire les pratiques abusives et segmenter les fournisseurs en Δ3 (prix), Δ2 (progrès) et Δ1 (innovation).',
          cost: 4,
          tag: 'Cap 3C',
          quality: 'good',
          mood: 'happy',
          moves: [
            { agent: 'categories', target: 'suppliers', bubble: 'Pyramide 3C active !' },
            { agent: 'esg', target: 'suppliers', bubble: 'LME & RFAR sauvés !' }
          ],
          effects: { maturity: 9, netValue: 0.5, resilience: 7, srm: 14, comex: 5 },
          debrief: 'Excellent ! La segmentation [[3C|3C]] remplace le cost killing par des gains durables (12 % en Δ2).',
          recommendation: 'Maîtrisé : vous remplacez le cost killing uniforme par la pyramide 3C et le respect des 36 mauvaises pratiques.'
        },
        {
          icon: '📉',
          title: 'Corriger la LME mais garder -5 %',
          explain: 'Respecter les délais de paiement légaux mais continuer à demander -5 % de remise à tout le monde.',
          cost: 1,
          tag: 'Prudent',
          quality: 'medium',
          mood: 'neutral',
          moves: [
            { agent: 'perf', target: 'suppliers', bubble: 'Négo -5 % uniforme' }
          ],
          effects: { maturity: 2, netValue: 0.4, resilience: -1, srm: 1, comex: 5 },
          debrief: 'Vous évitez la sanction légale, mais restez bloqué en mode Compétitivité (Δ3).',
          recommendation: 'À approfondir (M5 & M8) : différenciez votre posture selon 3C pour débloquer les gains Δ2 Confiance.'
        },
        {
          icon: '🔨',
          title: 'Imposer -8 % et avoirs d’office',
          explain: 'Forcer des remises unilatérales pour satisfaire immédiatement l’objectif financier court terme.',
          cost: 0,
          tag: 'Cost Killer',
          quality: 'bad',
          mood: 'alert',
          moves: [
            { agent: 'perf', target: 'suppliers', bubble: 'Quick savings !' },
            { agent: 'esg', target: 'hub', bubble: 'ALERTE 36 MP !' }
          ],
          effects: { maturity: -6, netValue: 0.5, resilience: -10, srm: -16, comex: 2 },
          debrief: 'Cercle vicieux du Cost Killer : vos PME réduisent leur R&D et Thales perd son [[RFAR|Label RFAR]].',
          recommendation: 'Point à revoir (M3 & M10) : le « Cost Killer » détruit la capacité d’innovation et expose Thales juridiquement.'
        }
      ]
    },
    {
      id: 's2',
      pack: 'srm',
      zone: 'hub',
      title: 'Bruit sur la ligne SRM (PRIME©)',
      context:
        'Dans un grand groupe industriel comme Thales, des centaines d’ingénieurs, qualiticiens et acheteurs parlent chaque jour aux fournisseurs, parfois avec des messages contradictoires.',
      question:
        'L’évaluation croisée [[PRIME|PRIME©]] montre un écart de 1,6 pt entre Thales et ses fournisseurs sur la Communication. Quelle carte jouez-vous ?',
      choices: [
        {
          icon: '💎',
          title: 'Modèle « Losange » (SKAM + RACI)',
          explain: 'Organiser les rôles entre ingénieurs et acheteurs (RACI), nommer des responsables comptes clés et parler d’une seule voix.',
          cost: 4,
          tag: 'Losange SRM',
          quality: 'good',
          mood: 'happy',
          moves: [
            { agent: 'categories', target: 'hub', bubble: 'SKAM & RACI OK !' },
            { agent: 'cpo', target: 'suppliers', bubble: 'DirCom Fournisseurs !' }
          ],
          effects: { maturity: 9, netValue: 0.6, resilience: 6, srm: 14, comex: 8 },
          debrief: 'Superbe ! Le modèle « Losange » supprime le bruit [[PRIME|PRIME©]] et aligne toutes les interfaces.',
          recommendation: 'Maîtrisé : vous structurez le SRM en « Losange » (SKAM + RACI) pour éliminer le bruit sur la ligne.'
        },
        {
          icon: '🚫',
          title: 'Interdire aux ingénieurs de parler',
          explain: 'Imposer que 100 % des échanges passent uniquement par les acheteurs pour garder le contrôle.',
          cost: 0,
          tag: 'Contrôle',
          quality: 'bad',
          mood: 'alert',
          moves: [
            { agent: 'categories', target: 'hub', bubble: 'Note autoritaire' },
            { agent: 'vigie', target: 'hub', bubble: 'Tensions internes !' }
          ],
          effects: { maturity: -4, netValue: 0.0, resilience: -3, srm: -9, comex: -7 },
          debrief: 'Le monopole « Papillon » ne fonctionne plus dans un groupe technologique N-à-N comme Thales.',
          recommendation: 'Point à revoir (M7 & M8 PRIME) : les Achats doivent être chef d’orchestre, pas un goulot d’étranglement.'
        },
        {
          icon: '🏃',
          title: 'Laisser les ingénieurs gérer seuls',
          explain: 'Se retirer des échanges stratégiques et ne traiter que la paperasse administrative des commandes.',
          cost: 0,
          tag: 'Retrait',
          quality: 'bad',
          mood: 'neutral',
          moves: [
            { agent: 'perf', target: 'hub', bubble: 'Valeur perdue...' }
          ],
          effects: { maturity: -5, netValue: -0.5, resilience: -4, srm: -3, comex: -7 },
          debrief: 'Les Achats se déclassent en simple centre administratif au lieu de devenir [[DRF|DRF]].',
          recommendation: 'Point à revoir (M5) : abandonner les fournisseurs clés Δ2/Δ1 mène au scénario de déclassement.'
        }
      ]
    },
    {
      id: 's3',
      pack: 'srm',
      zone: 'aero',
      title: 'Décarbonation Scope 3 sur nos Satellites',
      context:
        'Plus de 80 % de l’empreinte carbone d’un industriel comme Thales provient de sa chaîne de fournisseurs (Scope 3), notamment la mécanique et les métaux utilisés dans l’aérospatiale.',
      question:
        'La Couche 6 (Valeurs / RSE) de [[PRIME|PRIME©]] alerte sur un dérapage Scope 3. Quelle carte arbitre le mieux Coût vs Carbone ?',
      choices: [
        {
          icon: '🌱',
          title: '25 % Carbone + Consolidation Panel',
          explain: 'Regrouper les commandes chez moins de fournisseurs pour financer de l’aluminium bas-carbone à budget maîtrisé.',
          cost: 4,
          tag: 'Durable',
          quality: 'good',
          mood: 'happy',
          moves: [
            { agent: 'esg', target: 'aero', bubble: 'Scope 3 -7 % !' },
            { agent: 'categories', target: 'aero', bubble: 'Panel optimisé !' }
          ],
          effects: { maturity: 8, netValue: 0.5, resilience: 6, srm: 13, comex: 8 },
          debrief: 'Excellent ! La massification finance l’aluminium bas-carbone et renforce [[RFAR|GERIS / RFAR]].',
          recommendation: 'Maîtrisé : vous financez la décarbonation Scope 3 par la consolidation panel sans sacrifier le TCO.'
        },
        {
          icon: '📋',
          title: 'Collecter EcoVadis sans changer les RAO',
          explain: 'Demander aux fournisseurs leur note RSE, mais continuer à attribuer les contrats uniquement au moins cher.',
          cost: 2,
          tag: 'Progressif',
          quality: 'medium',
          mood: 'neutral',
          moves: [
            { agent: 'esg', target: 'aero', bubble: 'EcoVadis collecté' }
          ],
          effects: { maturity: 3, netValue: 0.2, resilience: 2, srm: 4, comex: 3 },
          debrief: 'Utile pour la donnée, mais insuffisant pour tenir la trajectoire CSRD.',
          recommendation: 'À renforcer : mesurer EcoVadis ne suffit pas, il faut pondérer le carbone dans les critères d’attribution.'
        },
        {
          icon: '🏭',
          title: 'Ignorer le carbone pour le prix facial',
          explain: 'Reporter les objectifs climatiques pour éviter toute hausse de prix matière à court terme.',
          cost: 0,
          tag: 'Risque CSRD',
          quality: 'bad',
          mood: 'alert',
          moves: [
            { agent: 'esg', target: 'aero', bubble: 'ÉCART CSRD !' }
          ],
          effects: { maturity: -4, netValue: 0.2, resilience: -5, srm: -14, comex: -9 },
          debrief: 'Négliger la Couche 6 [[PRIME|PRIME©]] expose Thales au risque d’E-réputation (« Name and Shame »).',
          recommendation: 'Point à revoir (Couche 6 PRIME & Chap. 7) : le risque RSE est un risque exogène majeur pour la réputation.'
        }
      ]
    },
    {
      id: 's4',
      pack: 'srm',
      zone: 'suppliers',
      title: 'Dépendance économique d’une PME stratégique (45 % de CA)',
      context: 'Une PME française d’usinage de précision réalise 45 % de son chiffre d’affaires avec Thales et alerte sur sa trésorerie (Charte [[RFAR|RFAR]]).',
      question: 'Comment sécurisez-vous la relation dans le respect des achats responsables ?',
      source: 'Label RFAR · Médiation des Entreprises & 36 Mauvaises Pratiques',
      choices: [
        {
          id: 's4a',
          title: 'Visibilité pluriannuelle + accompagnement diversification + paiement strict',
          explain: 'Garantir les délais LME, donner un plan de charge à 24 mois et aider la PME à se diversifier.',
          cost: 2,
          tag: 'RFAR Exemplaire',
          quality: 'good',
          mood: 'happy',
          moves: [{ agent: 'esg', target: 'suppliers', bubble: 'PME sécurisée !' }],
          effects: { maturity: 5, netValue: 0.4, resilience: 11, srm: 13, comex: 7 },
          debrief: 'Parfait respect de la charte [[RFAR|RFAR]] : vous protégez un savoir-faire critique tout en réduisant le risque de dépendance.',
          recommendation: 'Point fort : gestion exemplaire de la dépendance économique PME selon le référentiel RFAR.'
        },
        {
          id: 's4b',
          title: 'Maintenir les volumes actuels sans rien formaliser',
          explain: 'Continuer les commandes au fil de l’eau sans aborder le sujet de la dépendance.',
          cost: 0,
          tag: 'Statu quo',
          quality: 'medium',
          mood: 'neutral',
          moves: [{ agent: 'categories', target: 'suppliers', bubble: 'Risque latent' }],
          effects: { maturity: 0, netValue: 0.0, resilience: -2, srm: 1, comex: 0 },
          debrief: 'Le statu quo laisse peser un risque juridique de rupture brutale et fragilise la PME.',
          recommendation: 'À améliorer : formalisez un plan de charge et un suivi de dépendance dès 25–30 % de CA.'
        },
        {
          id: 's4c',
          title: 'Profiter de sa dépendance pour imposer -12 % de remise',
          explain: 'Utiliser le poids de Thales comme levier pour comprimer la marge de la PME.',
          cost: 0,
          tag: 'Abus',
          quality: 'bad',
          mood: 'alert',
          moves: [{ agent: 'esg', target: 'suppliers', bubble: 'Abus RFAR !' }],
          effects: { maturity: -5, netValue: -0.3, resilience: -12, srm: -15, comex: -9 },
          debrief: 'Violation directe des [[36MP|36 mauvaises pratiques]] : risque de faillite fournisseur et sanction réputationnelle.',
          recommendation: 'Point à revoir (RFAR & 36 MP) : abuser d’une dépendance économique détruit la filière industrielle.'
        }
      ]
    },
    {
      id: 's5',
      pack: 'srm',
      zone: 'aero',
      title: 'Décarbonation Scope 3 sur un contrat aéronautique de 10 ans',
      context: 'Les achats représentent plus de 75 % de l’empreinte carbone Scope 3 du programme. Le client exige une trajectoire Net Zero vérifiable ([[PRIME|PRIME©]]).',
      question: 'Quel levier Achats enclenche une vraie baisse des émissions ?',
      source: 'SRM PRIME© Couche 6 · Achats Responsables & Scope 3',
      choices: [
        {
          id: 's5a',
          title: 'Co-construire une feuille de route carbone + bonus/malus contrat',
          explain: 'Intégrer des jalons Scope 3 mesurés (ACV), matériaux bas-carbone et partage des gains sur 10 ans.',
          cost: 3,
          tag: 'Scope 3 Actif',
          quality: 'good',
          mood: 'happy',
          moves: [{ agent: 'esg', target: 'aero', bubble: 'Scope 3 -30 %' }],
          effects: { maturity: 6, netValue: 0.6, resilience: 8, srm: 12, comex: 9 },
          debrief: 'Approche [[PRIME|PRIME©]] mature : le carbone devient un critère d’ingénierie et de performance partagée.',
          recommendation: 'Point fort : intégration opérationnelle et contractuelle de la décarbonation Scope 3.'
        },
        {
          id: 's5b',
          title: 'Demander une charte RSE signée sans indicateur chiffré',
          explain: 'Ajouter une annexe déclarative au contrat sans audit ni mesure annuelle.',
          cost: 0,
          tag: 'Déclaratif',
          quality: 'medium',
          mood: 'neutral',
          moves: [{ agent: 'esg', target: 'hub', bubble: 'Peu mesurable' }],
          effects: { maturity: 1, netValue: 0.0, resilience: 1, srm: 2, comex: -1 },
          debrief: 'Une charte sans KPI ni suivi produit rarement une baisse mesurable du Scope 3.',
          recommendation: 'À améliorer : transformez les engagements RSE en jalons chiffrés et suivis en revue SRM.'
        },
        {
          id: 's5c',
          title: 'Acheter des crédits compensation carbone à bas prix en fin d’année',
          explain: 'Ne rien changer à la supply chain et compenser uniquement sur papier.',
          cost: 2,
          tag: 'Greenwashing',
          quality: 'bad',
          mood: 'alert',
          moves: [{ agent: 'esg', target: 'aero', bubble: 'Risque CSRD !' }],
          effects: { maturity: -4, netValue: -0.2, resilience: -4, srm: -10, comex: -8 },
          debrief: 'La compensation sans réduction réelle expose Thales aux critiques de greenwashing et aux écarts CSRD.',
          recommendation: 'Point à revoir : priorité absolue à la réduction réelle des émissions amont avant toute compensation.'
        }
      ]
    }
  ],

  innovation: [
    {
      id: 'i1',
      pack: 'innovation',
      zone: 'startups',
      title: '9 Startups bloquées à Cyber@STATION F',
      context:
        'Thales anime un accélérateur cybersécurité à STATION F (Paris) pour repérer de jeunes startups agiles. Mais un grand groupe a des règles d’achat très lourdes conçues pour de grosses usines.',
      question:
        'Nos 110 jours de référencement font fuir 9 startups IA/Cyber ([[Kerberos|Effet Kerberos]]). Quelle carte jouez-vous ?',
      choices: [
        {
          icon: '⚡',
          title: '"Fast-Track" 25 j + "POC" 3–6 mois',
          explain: 'Créer un parcours d’entrée simplifié ("Fast-Track" 25 j) avec des tests courts ("POC") visant un vrai déploiement industriel.',
          cost: 4,
          tag: 'Agile Δ1',
          quality: 'good',
          mood: 'happy',
          moves: [
            { agent: 'innovation', target: 'startups', bubble: '9 startups signées !' },
            { agent: 'p2p', target: 'startups', bubble: 'Fast-Track 25 j !' }
          ],
          effects: { maturity: 9, netValue: 0.8, resilience: 5, srm: 12, comex: 8 },
          debrief: 'Bravo ! Vous brisez l’[[Kerberos|effet Kerberos]] tout en évitant les POC vitrines sans débouché.',
          recommendation: 'Maîtrisé : vous adaptez les processus achats (Fast-Track + POC 3–6 mois) pour capter l’innovation startup.'
        },
        {
          icon: '🧪',
          title: 'POC « de veille » sans suite',
          explain: 'Tester les startups pour observer leur technologie mais sans jamais préparer leur passage en production.',
          cost: 2,
          tag: 'Vitrine',
          quality: 'medium',
          mood: 'neutral',
          moves: [
            { agent: 'innovation', target: 'startups', bubble: 'POC sans débouché...' }
          ],
          effects: { maturity: 2, netValue: 0.1, resilience: 1, srm: 2, comex: 2 },
          debrief: 'Les startups s’épuisent dans la « vallée de la mort » sans perspective d’industrialisation.',
          recommendation: 'À améliorer (M12 Bpifrance) : un POC startup doit toujours viser un passage à l’échelle industriel.'
        },
        {
          icon: '🐌',
          title: 'Garder les 110 jours standards',
          explain: 'Appliquer exactement les mêmes dossiers administratifs qu’aux multinationales pour ne faire aucune exception.',
          cost: 0,
          tag: 'Kerberos',
          quality: 'bad',
          mood: 'alert',
          moves: [
            { agent: 'p2p', target: 'startups', bubble: '110 jours requis !' },
            { agent: 'innovation', target: 'hub', bubble: 'Startups perdues !' }
          ],
          effects: { maturity: -5, netValue: -0.3, resilience: -4, srm: -11, comex: -6 },
          debrief: 'Les startups signent chez vos concurrents : c’est le dilemme de l’innovateur de Christensen.',
          recommendation: 'Point à revoir (M10 & M11) : l’effet Kerberos fait perdre l’accès aux technologies disruptives.'
        }
      ]
    },
    {
      id: 'i2',
      pack: 'innovation',
      zone: 'startups',
      title: 'Bataille sur la Propriété Intellectuelle',
      context:
        'Pour innover vite en cryptographie quantique, Thales co-développe des algorithmes avec des PME deeptech dont toute la valeur repose sur leurs brevets existants.',
      question:
        'Une PME refuse notre contrat qui exige l’exclusivité sur ses anciens brevets. Comment appliquer le [[PI|Guide Bourget 2013]] ?',
      choices: [
        {
          icon: '📜',
          title: 'Check-list PI 11 pts (Équilibrée)',
          explain: 'Laisser ses anciens brevets (Background IP) à la PME et partager équitablement ce qui est co-créé (Foreground IP).',
          cost: 3,
          tag: 'Équilibré',
          quality: 'good',
          mood: 'happy',
          moves: [
            { agent: 'innovation', target: 'startups', bubble: 'PI 11 pts validée !' },
            { agent: 'categories', target: 'startups', bubble: 'Contrat Δ1 signé !' }
          ],
          effects: { maturity: 9, netValue: 0.7, resilience: 6, srm: 12, comex: 7 },
          debrief: 'Parfait ! Séparer [[PI|Background IP et Foreground IP]] protège Thales tout en laissant la PME se développer.',
          recommendation: 'Maîtrisé : vous appliquez la check-list PI en 11 points (Bourget 2013) pour bâtir des contrats Δ1 équilibrés.'
        },
        {
          icon: '🔐',
          title: 'Exiger l’exclusivité totale',
          explain: 'Imposer que tous les brevets passés et futurs reviennent uniquement à Thales pour bloquer la concurrence.',
          cost: 0,
          tag: 'Léonin',
          quality: 'bad',
          mood: 'alert',
          moves: [
            { agent: 'innovation', target: 'startups', bubble: 'Accord rompu !' }
          ],
          effects: { maturity: -4, netValue: -0.3, resilience: -3, srm: -10, comex: -4 },
          debrief: 'L’exclusivité abusive sur le Background IP est l’une des 4 mauvaises pratiques en Δ1 !',
          recommendation: 'Point à revoir (M12 Bourget 2013) : exiger la PI antérieure bloque toute co-innovation avec les PME.'
        },
        {
          icon: '🗣️',
          title: 'Accord oral sans clause PI',
          explain: 'Démarrer le projet vite sur la base de la confiance sans rien écrire sur les brevets.',
          cost: 0,
          tag: 'Flou',
          quality: 'bad',
          mood: 'alert',
          moves: [
            { agent: 'risques', target: 'startups', bubble: 'Litige PI futur !' }
          ],
          effects: { maturity: -3, netValue: -0.2, resilience: -9, srm: -4, comex: -5 },
          debrief: 'Un contrat flou crée un risque juridique majeur au moment du passage en série.',
          recommendation: 'Point à revoir (M12) : la PI doit toujours être clarifiée par écrit dès l’amont (Background vs Foreground).'
        }
      ]
    },
    {
      id: 'i3',
      pack: 'innovation',
      zone: 'aero',
      title: 'Technologie prometteuse mais non industrielle',
      context:
        'Dans l’aérospatiale, une invention de laboratoire doit fonctionner dans le vide spatial et être fabriquée en série sans aucun défaut pendant 15 ans.',
      question:
        'Un capteur quantique a un [[SRL|TRL 6]] prometteur mais la startup n’a jamais produit en série (SRL faible). Quelle carte jouez-vous ?',
      choices: [
        {
          icon: '🚦',
          title: '2 Gates Achats (Go Innov + TRL/SRL)',
          explain: 'Valider deux jalons obligatoires avant production pour aligner maturité technologique (TRL) et capacité industrielle (SRL).',
          cost: 4,
          tag: 'Maîtrisé',
          quality: 'good',
          mood: 'happy',
          moves: [
            { agent: 'risques', target: 'aero', bubble: 'Gates TRL/SRL OK !' },
            { agent: 'innovation', target: 'aero', bubble: 'Scale-up sécurisé !' }
          ],
          effects: { maturity: 9, netValue: 0.9, resilience: 10, srm: 9, comex: 8 },
          debrief: 'Règle d’or M12 : aligner [[SRL|TRL et SRL]] sur le planning projet sécurise le ROI de co-innovation !',
          recommendation: 'Maîtrisé : vous savez sécuriser l’innovation de rupture grâce aux 2 Gates Achats (TRL & SRL).'
        },
        {
          icon: '⏩',
          title: 'Lancer la production série directe',
          explain: 'Commander tout de suite les pièces de série sans vérifier si l’usine de la startup tient la cadence.',
          cost: 2,
          tag: 'Précipité',
          quality: 'bad',
          mood: 'alert',
          moves: [
            { agent: 'risques', target: 'aero', bubble: 'Retard industriel !' }
          ],
          effects: { maturity: -3, netValue: -0.5, resilience: -12, srm: -4, comex: -7 },
          debrief: 'Un TRL élevé avec un SRL faible conduit droit au retard industriel et aux défauts qualité.',
          recommendation: 'Point à revoir (M12 Pratique #10) : vérifiez toujours le SRL (capacité industrielle) avant de passer en série.'
        },
        {
          icon: '🛑',
          title: 'Abandonner cette technologie',
          explain: 'Refuser la startup par peur du risque industriel et rester sur les anciens capteurs.',
          cost: 0,
          tag: 'Frileux',
          quality: 'medium',
          mood: 'neutral',
          moves: [
            { agent: 'innovation', target: 'hub', bubble: 'Opportunité manquée' }
          ],
          effects: { maturity: -2, netValue: -0.2, resilience: 2, srm: -3, comex: -3 },
          debrief: 'En Δ1 Croissance, le rôle des Achats n’est pas de refuser le risque, mais de le cadrer par des Gates.',
          recommendation: 'À améliorer : en SRM Δ1, encadrez le risque par des Gates TRL/SRL au lieu de renoncer à innover.'
        }
      ]
    },
    {
      id: 'i4',
      pack: 'innovation',
      zone: 'startups',
      title: 'Blocage Propriété Intellectuelle (PI) avec une startup IA',
      context: 'Une startup deeptech refuse de céder 100 % de sa PI de fond ("Background IP") pour un pilote de maintenance prédictive (Cours [[M1M13|Co-Innovation M8]]).',
      question: 'Comment débloquez-vous le contrat sans perdre l’exclusivité stratégique ?',
      source: 'Modules M1–M13 Co-Innovation SRM · Gouvernance PI',
      choices: [
        {
          id: 'i4a',
          title: 'Distinguer Background IP (startup) et Foreground IP (licence sectorielle)',
          explain: 'Laisser la technologie socle à la startup et sécuriser une exclusivité d’usage Défense/Aéro pour Thales.',
          cost: 2,
          tag: 'Win-Win PI',
          quality: 'good',
          mood: 'happy',
          moves: [{ agent: 'innovation', target: 'startups', bubble: 'Accord PI signé !' }],
          effects: { maturity: 6, netValue: 0.8, resilience: 7, srm: 12, comex: 8 },
          debrief: 'Coup de maître en co-innovation : vous protégez l’avantage concurrentiel Thales tout en laissant la startup grandir.',
          recommendation: 'Point fort : maîtrise fine du partage Background IP / Foreground IP en co-développement.'
        },
        {
          id: 'i4b',
          title: 'Reporter le pilote de 6 mois le temps de renégocier chaque clause',
          explain: 'Envoyer le dossier dans un cycle juridique standard sans arbitrage business.',
          cost: 0,
          tag: 'Lenteur',
          quality: 'medium',
          mood: 'neutral',
          moves: [{ agent: 'innovation', target: 'hub', bubble: 'Startup essoufflée' }],
          effects: { maturity: 0, netValue: -0.1, resilience: -1, srm: -3, comex: -2 },
          debrief: 'Six mois de délai juridique peuvent tuer la trésorerie d’une startup ou la pousser vers un concurrent.',
          recommendation: 'À améliorer : utilisez des contrats cadres agiles dédiés aux POC/pilotes avec arbitrage rapide.'
        },
        {
          id: 'i4c',
          title: 'Exiger la cession intégrale de toute la PI ou arrêter',
          explain: 'Appliquer la clause standard des grands équipementiers sans aucune souplesse.',
          cost: 0,
          tag: 'Tue-l’innov',
          quality: 'bad',
          mood: 'alert',
          moves: [{ agent: 'innovation', target: 'startups', bubble: 'Startup partie !' }],
          effects: { maturity: -4, netValue: -0.4, resilience: -5, srm: -12, comex: -6 },
          debrief: 'Exiger la Background IP d’une startup revient à lui demander son actif vital : elle signe chez le concurrent.',
          recommendation: 'Point à revoir (M8 Co-Innovation) : adaptez les clauses PI à la maturité et au modèle économique des startups.'
        }
      ]
    },
    {
      id: 'i5',
      pack: 'innovation',
      zone: 'startups',
      title: 'Franchir la « Vallée de la Mort » industrielle (TRL 5 → TRL 8)',
      context: 'Un prototype de capteur quantique issu d’une deeptech est brillant en labo ([[SRL|TRL 5]]), mais échoue à passer en série industrielle (SRL 3).',
      question: 'Quel rôle jouent les Achats pour réussir le passage à l’échelle ?',
      source: 'Modules M1–M13 Co-Innovation · Passage TRL/SRL',
      choices: [
        {
          id: 'i5a',
          title: 'Monter un consortium tripartite (Thales + Startup + ETI industrielle)',
          explain: 'Associer un partenaire industriel qualifié (SRL 8) pour fabriquer la série pendant que la startup innove.',
          cost: 4,
          tag: 'Scale-Up',
          quality: 'good',
          mood: 'happy',
          moves: [{ agent: 'innovation', target: 'aero', bubble: 'TRL 8 atteint !' }],
          effects: { maturity: 6, netValue: 0.9, resilience: 11, srm: 10, comex: 9 },
          debrief: 'Architecture d’écosystème remarquable : vous combinez agilité startup et robustesse industrielle ETI.',
          recommendation: 'Point fort : capacité à orchestrer des alliances industrielles pour franchir la vallée de la mort TRL/SRL.'
        },
        {
          id: 'i5b',
          title: 'Financer un second POC de 12 mois sans partenaire industriel',
          explain: 'Prolonger la phase laboratoire en espérant que la startup s’industrialise seule.',
          cost: 3,
          tag: 'POC infini',
          quality: 'medium',
          mood: 'neutral',
          moves: [{ agent: 'innovation', target: 'startups', bubble: 'Syndrome du POC' }],
          effects: { maturity: 1, netValue: -0.2, resilience: 0, srm: 2, comex: -1 },
          debrief: 'Attention au « syndrome du POC éternel » : sans soutien industriel, le SRL reste bloqué.',
          recommendation: 'À améliorer : préparez l’industrialisation (SRL) dès le passage TRL 5.'
        },
        {
          id: 'i5c',
          title: 'Confier directement 100 % de la série à la startup avec pénalités',
          explain: 'Signer un contrat série classique avec des pénalités de retard dissuasives.',
          cost: 1,
          tag: 'Crash SRL',
          quality: 'bad',
          mood: 'alert',
          moves: [{ agent: 'risques', target: 'startups', bubble: 'Défaut série !' }],
          effects: { maturity: -5, netValue: -0.5, resilience: -13, srm: -10, comex: -8 },
          debrief: 'Une startup SRL 3 ne peut absorber une cadence série Défense : échec garanti pour tout le programme.',
          recommendation: 'Point à revoir (TRL/SRL) : vérifiez toujours la maturité industrielle (SRL) avant tout engagement série.'
        }
      ]
    }
  ],

  histoire: [
    {
      id: 'h1',
      pack: 'histoire',
      zone: 'hub',
      title: '1970 → 2020 : Les 3 vagues de l’Histoire des Achats',
      context:
        'Depuis les années 1970, la fonction Achats dans l’industrie (et chez Thales) est passée d’un simple service d’approvisionnement d’usine à un levier stratégique de compétitivité puis d’innovation.',
      question:
        'Selon l’historiogramme de Jean Potage ([[B2P|3 vagues]]), dans quel ordre historique la fonction Achats a-t-elle évolué ?',
      choices: [
        {
          icon: '🏛️',
          title: '"Buy to Produce" → "Buy to Sell" → "Buy to Innovate"',
          explain: '1970–80 : produire (Appro/Δ3) → 1990–2000 : vendre & gérer les risques (Achats/Δ2) → 2010+ : co-innover (SRM/Δ1).',
          cost: 2,
          tag: 'Histoire PSM',
          quality: 'good',
          mood: 'happy',
          moves: [{ agent: 'vigie', target: 'hub', bubble: '3 vagues maîtrisées !' }],
          effects: { maturity: 8, netValue: 0.4, resilience: 5, srm: 7, comex: 6 },
          debrief: 'Exact ! Chaque vague économique a ajouté une couche de valeur sans effacer la précédente : [[B2P|B2P → B2S → B2I]].',
          recommendation: 'Maîtrisé : vous situez parfaitement les 3 vagues historiques des Achats (1970 → 2020+).'
        },
        {
          icon: '⏳',
          title: 'D’abord "Buy to Sell", puis "Buy to Produce"',
          explain: 'Les entreprises auraient commencé par le marketing et les partenariats avant d’apprendre à approvisionner leurs usines.',
          cost: 1,
          tag: 'Inversé',
          quality: 'medium',
          mood: 'neutral',
          moves: [{ agent: 'vigie', target: 'hub', bubble: 'Chronologie inversée' }],
          effects: { maturity: 1, netValue: 0.0, resilience: 0, srm: 1, comex: 1 },
          debrief: 'Presque ! Historiquement, la pénurie d’après-guerre et les Trente Glorieuses ont d’abord imposé "Buy to Produce" (approvisionner).',
          recommendation: 'À revoir (M5 & M6) : retenez l’ordre chronologique B2P (1970) → B2S (1990) → B2I (2010).'
        },
        {
          icon: '📉',
          title: 'La mission n’a jamais changé : baisser les prix',
          explain: 'Depuis 1970, les Achats serviraient uniquement à presser les tarifs fournisseurs sans jamais participer à la R&D.',
          cost: 0,
          tag: 'Fixiste',
          quality: 'bad',
          mood: 'alert',
          moves: [{ agent: 'perf', target: 'hub', bubble: 'Vision 1970 !' }],
          effects: { maturity: -4, netValue: -0.2, resilience: -4, srm: -6, comex: -5 },
          debrief: 'Erreur historique ! Réduire les Achats au prix reste bloqué dans les années 1980 et mène au scénario "Cost Killer".',
          recommendation: 'Point à revoir (M3 & M5) : les Achats ont évolué d’Approvisionnement (Δ3) vers Confiance (Δ2) et Co-Innovation (Δ1).'
        }
      ]
    },
    {
      id: 'h2',
      pack: 'histoire',
      zone: 'defense',
      title: '1989–2000 : Thomson-CSF, PACT & COMPACT',
      context:
        'Avant de devenir Thales en 2000, le groupe s’appelait Thomson-CSF (17 milliards de francs d’achats, 15 000 fournisseurs). Deux programmes historiques y ont été mesurés sur 10 ans : PACT (aval) et COMPACT (amont).',
      question:
        'Pourquoi le programme amont [[PACT|COMPACT]] (12 % de coûts évités) a-t-il surperformé [[PACT|PACT]] (5 % de gains aval) ?',
      choices: [
        {
          icon: '📐',
          title: '20 à 30 % du coût se joue dès la conception & "Make-Team-Buy"',
          explain: 'Intervenir tôt avec les ingénieurs sur les spécifications et le choix Faire / Coopérer / Acheter évite des coûts irréversibles.',
          cost: 3,
          tag: 'Leçon Thales',
          quality: 'good',
          mood: 'happy',
          moves: [{ agent: 'categories', target: 'defense', bubble: 'COMPACT +12 % !' }],
          effects: { maturity: 9, netValue: 0.8, resilience: 6, srm: 8, comex: 7 },
          debrief: 'Exact ! Une fois le cahier des charges figé, la négociation aval (PACT) ne capte que 5 %, contre 12 % à 30 % en amont ([[PACT|COMPACT]]).',
          recommendation: 'Maîtrisé : vous avez retenu la loi historique Thales (sensibilité à l’amont PACT 5 % vs COMPACT 12 %).'
        },
        {
          icon: '🤝',
          title: 'Grâce à la seule massification des commandes de bureau',
          explain: 'Regrouper les achats de fournitures administratives expliquerait l’essentiel des 12 % de coûts évités sur les projets.',
          cost: 1,
          tag: 'Partiel',
          quality: 'medium',
          mood: 'neutral',
          moves: [{ agent: 'perf', target: 'hub', bubble: 'Effet partiel' }],
          effects: { maturity: 2, netValue: 0.2, resilience: 1, srm: 2, comex: 2 },
          debrief: 'La massification (CET-P) aide surtout en aval (PACT ~5 %), mais le saut à 12 % vient bien des Ingénieurs Achats Amont (COMPACT).',
          recommendation: 'À nuancer (École de Paris 2002) : distinguez la massification aval (PACT) de l’ingénierie achats amont (COMPACT).'
        },
        {
          icon: '🔨',
          title: 'En imposant des baisses de prix rétroactives après signature',
          explain: 'Renégocier par la force des contrats déjà signés aurait permis d’économiser 12 % chaque année.',
          cost: 0,
          tag: 'Abusif',
          quality: 'bad',
          mood: 'alert',
          moves: [{ agent: 'esg', target: 'suppliers', bubble: 'Illégal !' }],
          effects: { maturity: -5, netValue: -0.3, resilience: -6, srm: -10, comex: -6 },
          debrief: 'Non seulement c’est faux historiquement, mais c’est une infraction aux [[36MP|36 mauvaises pratiques]] !',
          recommendation: 'Point à revoir (École de Paris 2002 & M3) : COMPACT crée de la valeur par la conception amont, jamais par la contrainte rétroactive.'
        }
      ]
    },
    {
      id: 'h3',
      pack: 'histoire',
      zone: 'hub',
      title: '1998–2005 : L’épopée ThomPRICE & ThalPRICE',
      context:
        'De 2000 à 2005, Thales a audité toutes ses 30 Business Units dans le monde (800 acheteurs) avec le modèle ThalPRICE (ancêtre de PIMM©) : il a fallu 4 ans pour amener 100 % des BU au niveau 2.',
      question:
        'Quelle leçon historique majeure de [[PIMM|ThalPRICE / PIMM©]] guide encore les CPO aujourd’hui ?',
      choices: [
        {
          icon: '🧭',
          title: 'Il faut ~2 ans par palier et des audits neutres contre la régression',
          explain: 'La montée en maturité est progressive (courbe logarithmique) et une BU qui s’arrête régresse rapidement sans suivi.',
          cost: 3,
          tag: 'Maturité',
          quality: 'good',
          mood: 'happy',
          moves: [{ agent: 'vigie', target: 'hub', bubble: 'Cap 2 ans/palier !' }],
          effects: { maturity: 9, netValue: 0.5, resilience: 7, srm: 7, comex: 8 },
          debrief: 'Parfait ! L’expérience Thales (2000–2005) prouve qu’il faut ~18 à 36 mois par niveau et des évaluateurs dédiés.',
          recommendation: 'Maîtrisé : vous connaissez les constantes de temps et le risque de régression issus du REX ThalPRICE.'
        },
        {
          icon: '📋',
          title: 'L’auto-évaluation annuelle suffit sans auditeur externe',
          explain: 'Demander aux équipes de se noter elles-mêmes chaque année donne toujours un diagnostic parfaitement objectif.',
          cost: 1,
          tag: 'Biaisé',
          quality: 'medium',
          mood: 'neutral',
          moves: [{ agent: 'vigie', target: 'hub', bubble: 'Biais d’auto-éval !' }],
          effects: { maturity: 1, netValue: 0.0, resilience: -1, srm: 1, comex: 1 },
          debrief: 'Attention aux biais d’auto-évaluation ! Thales a déployé des évaluateurs neutres et dédiés pendant 5 ans.',
          recommendation: 'À retenir (M5 PIMM) : des évaluateurs neutres évitent de surestimer sa maturité.'
        },
        {
          icon: '🚀',
          title: 'Acheter un ERP fait passer du niveau 1 au niveau 5 en 3 mois',
          explain: 'Un outil informatique moderne remplace l’apprentissage organisationnel et la formation des équipes.',
          cost: 0,
          tag: 'Illusion',
          quality: 'bad',
          mood: 'alert',
          moves: [{ agent: 'p2p', target: 'cyber', bubble: 'Mythe digital !' }],
          effects: { maturity: -5, netValue: -0.4, resilience: -5, srm: -4, comex: -6 },
          debrief: 'Mythe classique ! Comme le rappelle Jean Potage : « Digitaliser les achats n’améliore pas de facto la maturité achats. »',
          recommendation: 'Point à revoir (M5 & M6) : la maturité se construit sur ~2 ans par palier en alignant Pratiques, Moyens et Hommes.'
        }
      ]
    },
    {
      id: 'h4',
      pack: 'histoire',
      zone: 'hub',
      title: '1983 : La révolution de la Matrice de Kraljic',
      context: 'En 1983, Peter Kraljic publie dans la Harvard Business Review l’article fondateur « Purchasing Must Become Supply Management ».',
      question: 'Quel principe clé de la matrice de Kraljic a fait entrer les Achats au COMEX ?',
      source: 'Histoire des Achats · Peter Kraljic (HBR, 1983) & PIMM©',
      choices: [
        {
          id: 'h4a',
          title: 'Segmenter les achats selon Impact Financier × Risque Marché',
          explain: 'Adapter la stratégie par catégorie : partenariat sur les stratégiques, mise en concurrence sur les leviers.',
          cost: 0,
          tag: 'Fondateur',
          quality: 'good',
          mood: 'happy',
          moves: [{ agent: 'categories', target: 'hub', bubble: 'Kraljic 1983 !' }],
          effects: { maturity: 6, netValue: 0.6, resilience: 9, srm: 8, comex: 8 },
          debrief: 'Exact ! Kraljic (1983) a mis fin à l’approche unique pour instaurer le pilotage différencié par catégorie.',
          recommendation: 'Point fort : excellente culture historique de la segmentation stratégique de Kraljic.'
        },
        {
          id: 'h4b',
          title: 'Tout mettre systématiquement en enchère inversée annuelle',
          explain: 'Appliquer la même pression prix aux composants critiques comme aux fournitures de bureau.',
          cost: 0,
          tag: 'Contresens',
          quality: 'bad',
          mood: 'alert',
          moves: [{ agent: 'categories', target: 'suppliers', bubble: 'Erreur Kraljic !' }],
          effects: { maturity: -5, netValue: -0.3, resilience: -10, srm: -11, comex: -6 },
          debrief: 'C’est l’exact opposé de Kraljic ! Les achats stratégiques exigent du partenariat, pas des enchères aveugles.',
          recommendation: 'Point à revoir (Kraljic 1983) : réservez la pression prix pure aux catégories Leviers, jamais aux Stratégiques.'
        },
        {
          id: 'h4c',
          title: 'Classer les fournisseurs uniquement par ordre alphabétique de dépense',
          explain: 'Suivre le Pareto 80/20 des dépenses sans regarder la criticité ni la rareté marché.',
          cost: 0,
          tag: 'Incomplet',
          quality: 'medium',
          mood: 'neutral',
          moves: [{ agent: 'perf', target: 'hub', bubble: 'Risque oublié' }],
          effects: { maturity: 1, netValue: 0.1, resilience: -2, srm: 0, comex: 0 },
          debrief: 'Le Pareto seul oublie les articles « Goulets d’étranglement » : faible montant, mais capables d’arrêter une usine.',
          recommendation: 'À améliorer : croisez toujours le poids financier avec la complexité / risque du marché fournisseur.'
        }
      ]
    },
    {
      id: 'h5',
      pack: 'histoire',
      zone: 'aero',
      title: '1970 → 2024 : Du « Just-in-Time » au « Just-in-Case »',
      context: 'Après 40 ans de modèle « zéro stock » hérité du Toyotisme, les crises 2020–2024 (COVID, semi-conducteurs, fret) ont rebattu les cartes mondiales.',
      question: 'Quelle leçon historique majeure en ont tiré les CPO de l’industrie ?',
      source: 'Histoire Supply Chain · Du Toyotisme à la Résilience Souveraine',
      choices: [
        {
          id: 'h5a',
          title: 'Arbitrer efficience et résilience : stocks tampons, "Nearshoring" & visibilité Rang 2',
          explain: 'Remplacer l’optimisation court terme pure par une supply chain cartographiée et souveraine.',
          cost: 2,
          tag: 'Résilient',
          quality: 'good',
          mood: 'happy',
          moves: [{ agent: 'risques', target: 'aero', bubble: 'Just-in-Case !' }],
          effects: { maturity: 6, netValue: 0.5, resilience: 14, srm: 7, comex: 9 },
          debrief: 'Exact ! L’histoire récente prouve qu’une supply chain ultra-tendue sans visibilité Rang 2 casse au premier choc.',
          recommendation: 'Point fort : vision moderne de l’équilibre entre compétitivité et résilience industrielle.'
        },
        {
          id: 'h5b',
          title: 'Revenir au 100 % « zéro stock » dès que les prix du fret baissent',
          explain: 'Effacer les enseignements des pénuries pour gratter 1 % de BFR à court terme.',
          cost: 0,
          tag: 'Amnésie',
          quality: 'bad',
          mood: 'alert',
          moves: [{ agent: 'risques', target: 'suppliers', bubble: 'Fragilité ++' }],
          effects: { maturity: -5, netValue: -0.3, resilience: -14, srm: -5, comex: -7 },
          debrief: 'Oublier la leçon des pénuries réexpose immédiatement les programmes critiques au prochain choc mondial.',
          recommendation: 'Point à revoir : ne sacrifiez jamais la résilience critique sur l’autel du zéro stock intégral.'
        },
        {
          id: 'h5c',
          title: 'Doubler tous les stocks partout, même sur les achats banals',
          explain: 'Sur-stocker uniformément sans distinguer les pièces critiques des consommables.',
          cost: 5,
          tag: 'Surcoût',
          quality: 'medium',
          mood: 'neutral',
          moves: [{ agent: 'perf', target: 'hub', bubble: 'Cash bloqué' }],
          effects: { maturity: 0, netValue: -0.4, resilience: 4, srm: 0, comex: -2 },
          debrief: 'Le « Just-in-Case » intelligent est sélectif : on sécurise les goulets critiques, pas les ramettes de papier.',
          recommendation: 'À améliorer : ciblez vos stocks de sécurité uniquement sur les composants critiques et goulets.'
        }
      ]
    }
  ]
};
