export type Service = {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  image: string;
  results: string[];
  audience: string[];
  detail: string;
};

export type BusinessUnit = {
  slug: string;
  name: string;
  shortName: string;
  image: string;
  summary: string;
};

export const businessUnits: BusinessUnit[] = [
  {
    slug: "consulting-training",
    name: "Consulting & Training",
    shortName: "Consulting",
    image: "/images/seminars/IMG_20260422_082845.jpg",
    summary: "Accompagnement stratégique, leadership, gouvernance et montée en compétences pour les organisations ambitieuses.",
  },
  {
    slug: "sav-voyages",
    name: "SAV Voyages",
    shortName: "SAV",
    image: "/images/seminars/Strategix Photo de famille (1).jpg",
    summary: "Solutions opérationnelles et qualité d’accueil pour les voyageurs, agences et services à forte exigence client.",
  },
  {
    slug: "creances",
    name: "Créances",
    shortName: "Créances",
    image: "/images/seminars/IMG_20260422_084149.jpg",
    summary: "Pilotage des créances, optimisation des risques et accompagnement de la performance financière et juridique.",
  },
  {
    slug: "rp-rse-communication",
    name: "RP/RSE & Communication Institutionnelle",
    shortName: "RP/RSE",
    image: "/images/seminars/IMG_20260422_095032.jpg",
    summary: "Stratégie de réputation, relations institutionnelles, responsabilité sociale et communication de confiance.",
  },
  {
    slug: "high-tech-illico",
    name: "High-Tech & Illico",
    shortName: "High-Tech",
    image: "/images/seminars/IMG_20260422_082916.jpg",
    summary: "Transformation numérique, innovation, usage de l’IA et accompagnement des équipes à forte dynamique technique.",
  },
];

export const services: Service[] = [
  {
    slug: "audit-strategique",
    title: "Audit Stratégique & Feuille de Route",
    shortTitle: "Audit stratégique",
    description: "Diagnostic complet de votre organisation : analyse de la politique générale, audit organisationnel et élaboration d'une feuille de route stratégique sur 3 à 5 ans.",
    image: "/images/seminars/Strategix Photo de famille (1).jpg",
    results: ["Cartographie des forces et faiblesses", "Feuille de route stratégique sur 3 à 5 ans", "Priorités d'exécution clairement définies"],
    audience: ["Entrepreneurs", "Créateurs de projets"],
    detail: "Nous faisons émerger une lecture claire de votre positionnement, de vos ressources et de vos leviers de croissance. Chaque audit se termine par des décisions priorisées et un plan d'action mesurable.",
  },
  {
    slug: "ingenierie-financiere",
    title: "Ingénierie Financière & Modélisation",
    shortTitle: "Ingénierie financière",
    description: "Modélisation financière avancée, gestion des risques, stratégie fiscale et douanière, et structuration de vos opérations commerciales et d'investissement.",
    image: "/images/seminars/IMG_20260422_082845.jpg",
    results: ["Modèles financiers prévisionnels fiables", "Plan de financement structuré", "Risques financiers mieux maîtrisés"],
    audience: ["Startups en croissance", "Équipes en levée"],
    detail: "Nous transformons vos hypothèses en scénarios lisibles pour arbitrer vos investissements, sécuriser vos opérations et présenter une trajectoire crédible à vos partenaires.",
  },
  {
    slug: "formations-seminaires",
    title: "Formations Intensives & Séminaires",
    shortTitle: "Formations & séminaires",
    description: "Programmes inter et intra-entreprises couvrant le management stratégique, le leadership, la communication, les RH, les risques juridiques et la maîtrise de l'IA.",
    image: "/images/seminars/IMG_20260422_082916.jpg",
    results: ["Compétences managériales renforcées", "Cas pratiques adaptés à votre activité", "Réseau professionnel africain élargi"],
    audience: ["Dirigeants", "Équipes opérationnelles"],
    detail: "Nos formats combinent apports concrets, mises en situation et échanges entre pairs pour ancrer de nouvelles pratiques dans le quotidien de vos équipes.",
  },
  {
    slug: "coaching-personnalise",
    title: "Coaching Personnalisé 1-on-1",
    shortTitle: "Coaching 1-on-1",
    description: "Accompagnement individuel des cadres et dirigeants : leadership, prise de décision stratégique, gestion du stress et techniques de négociation.",
    image: "/images/seminars/IMG_20260422_083812.jpg",
    results: ["Plan de développement personnalisé", "Décisions stratégiques plus sereines", "Leadership et productivité décuplés"],
    audience: ["Fondateurs", "Équipes de direction"],
    detail: "Un espace confidentiel et exigeant pour clarifier vos enjeux, renforcer votre posture et convertir vos objectifs professionnels en progrès visibles.",
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}

export function getBusinessUnit(slug: string) {
  return businessUnits.find((unit) => unit.slug === slug);
}