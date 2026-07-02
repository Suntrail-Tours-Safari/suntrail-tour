// Data for the home page and other sections of the website

import heroSavanna from "@/public/assets/images/destination/15.webp";
import heroLeopard from "@/public/assets/images/banner/leopard.webp";
import heroCamp from "@/public/assets/images/banner/hero-01.webp";
import shield from "@/public/assets/images/feature/01.svg";
import hour from "@/public/assets/images/feature/02.svg";
import guide from "@/public/assets/images/feature/03.svg";
import happyClient from "@/public/assets/images/counter/11.svg";
import circuit from "@/public/assets/images/counter/12.svg";
import destinationIcon from "@/public/assets/images/counter/13.svg";
import annee from "@/public/assets/images/counter/14.svg";
import {
  Binoculars,
  Building2,
  Car,
  Map,
  PhoneCall,
  Plane,
} from "lucide-react";

// Home page data
export const homeSlides = [
  {
    img: heroSavanna,
    eyebrow: "Voyages privés d'exception",
    title: "L'Afrique,\ndans sa plus belle expression",
    sub: "Des itinéraires confidentiels imaginés par nos experts, du Kalahari aux îles de l'océan Indien.",
  },
  {
    img: heroLeopard,
    eyebrow: "Safari authentique",
    title: "À la rencontre\ndes grands félins",
    sub: "Lodges intimes, pisteurs d'élite, instants suspendus avec la faune sauvage.",
  },
  {
    img: heroCamp,
    eyebrow: "Lodges & camps signature",
    title: "Le luxe\nau cœur du sauvage",
    sub: "Tentes d'exception, dîners aux lanternes, ciels constellés à perte de regard.",
  },
];

// Inspiration/ themes
export const inspiration = [
  {
    title: "Safari",
    img: heroCamp,
    link: "",
  },
  {
    title: "Partir à deux",
    img: heroCamp,
    link: "",
  },
  {
    title: "En famille",
    img: heroCamp,
    link: "",
  },
  {
    title: "Lune de miel",
    img: heroCamp,
    link: "",
  },
  {
    title: "Safari photo/ornitho",
    img: heroCamp,
    link: "",
  },
  {
    title: "Voyage de luxe",
    img: heroCamp,
    link: "",
  },
];

// Features
export const features = [
  {
    title: "Assistance 24h/24",
    desc: "À vos côtés à tout moment, où que vous soyez, avec un accompagnement discret et réactif.",
    icon: hour,
  },
  {
    title: "Sécurité absolue",
    desc: "Encadrement professionnel et suivi permanent pour garantir votre tranquillité tout au long du voyage.",
    icon: shield,
  },
  {
    title: "Guides locaux certifiés",
    desc: "Des experts locaux, offrant une connaissance approfondie, riches et parfaitement encadrées.",
    icon: guide,
  },
];

// Destinations/ packages
export const packageDestinations = [
  {
    title: "Botswana",
    img: heroCamp,
    icon: "users",
    location: "Botswana",
    reviews: 120,
    days: 10,
    price: 5000,
    link: "",
  },
  {
    title: "Zambia",
    img: heroCamp,
    icon: "users",
    location: "Zambia",
    reviews: 95,
    days: 7,
    price: 3500,
    link: "",
  },
  {
    title: "Kenya",
    img: heroCamp,
    icon: "users",
    location: "Kenya",
    reviews: 85,
    days: 8,
    price: 4000,
    link: "",
  },
];

// Pourquoi nous choisir
export const whyChooseUs = [
  {
    icon: "users",
    title: "Voyages sur mesure, sans compromis",
    desc: "Chaque itinéraire est conçu exclusivement pour vous—selon vos envies, votre rythme et votre vision du voyage.",
  },
  {
    icon: "shield",
    title: "Une expertise locale incomparable",
    desc: "Basés en Namibie, nous connaissons chaque destination en profondeur et vous ouvrons les portes d’expériences uniques.",
  },
];

// FAQ
export const faq = [
  {
    id: 1,
    question: "Comment se déroule la réservation d'un voyage sur mesure ?",
    answer:
      "Après votre demande de devis, un conseiller Suntrail vous contacte dans les 24h. Ensemble, nous concevons un itinéraire personnalisé selon vos dates, votre budget et vos envies. Une fois validé, nous gérons toute la logistique : vols intérieurs, lodges, guides, transferts et permis.",
  },
  {
    id: 2,
    question:
      "Quelle est la meilleure période pour visiter la Namibie et le Botswana ?",
    answer:
      "La saison sèche (mai à octobre) est idéale pour les safaris — la végétation est clairsemée et les animaux se regroupent autour des points d'eau. Pour le Botswana, juillet–octobre est la haute saison, avec des concentrations spectaculaires dans le delta de l'Okavango.",
  },
  {
    id: 3,
    question: "Faut-il un visa pour le Rwanda ou le Zimbabwe ?",
    answer:
      "Le Rwanda propose le visa en ligne (e-visa) accessible à tous les nationalités. Le Zimbabwe délivre un visa à l'arrivée pour la plupart des voyageurs. Notre équipe vous guide sur les formalités propres à chaque destination lors de la préparation de votre voyage.",
  },
  {
    id: 4,
    question:
      "Les voyages Suntrail sont-ils adaptés aux familles avec enfants ?",
    answer:
      "Absolument. Nous concevons des voyages familiaux adaptés à tous les âges, avec des activités sécurisées et enrichissantes. La Namibie et le Zimbabwe offrent d'excellentes options pour les familles, avec des lodges qui accueillent les enfants dès 6 ans pour les safaris en véhicule.",
  },
];

// STATS
export const stats = [
  {
    id: 1,
    icon: happyClient,
    value: 120,
    suffix: "K+",
    label: "Voyageurs heureux",
  },
  { id: 2, icon: circuit, value: 250, suffix: "+", label: "Circuits proposés" },
  {
    id: 3,
    icon: destinationIcon,
    value: 50,
    suffix: "+",
    label: "Destinations couvertes",
  },
  { id: 4, icon: annee, value: 10, suffix: "+", label: "Années d'expérience" },
];

// Pourquoi nous faire confiance
export const confiance = [
  {
    id: 1,
    desc: "Agence locale basée à Windhoek depuis plus de 10 ans",
  },
  {
    id: 2,
    desc: "Devis 100 % gratuit et sans engagement",
  },
  {
    id: 3,
    desc: "Réponse garantie sous 24 heures",
  },
  {
    id: 4,
    desc: "Experts de 6 destinations en Afrique australe",
  },
  {
    id: 5,
    desc: "Note 5/5 sur l'ensemble de nos avis clients",
  },
  {
    id: 6,
    desc: "Paiements sécurisés, itinéraires sur mesure",
  },
];

{
  /************ About Data **************/
}
{
  /* Ways to operate Data */
}

export const operationWays = [
  {
    id: 1,
    title: "Gestion environnementale",
    text: "Nous opérons un bureau sans papier, utilisons des ampoules LED, encourageons le covoiturage et sélectionnons des véhicules économes en carburant. Chaque décision opérationnelle est évaluée selon son impact environnemental.",
  },
  {
    id: 2,
    title: "Autonomisation des communautés",
    text: "Nous privilégions les lodges locaux, faisons appel à des guides communautaires et organisons des visites qui génèrent des revenus directs pour les familles hôtes. Les bénéfices du tourisme restent là où ils doivent être — auprès des populations locales.",
  },
  {
    id: 3,
    title: "Opérations responsables",
    text: "Chaque partenaire avec lequel nous travaillons — des lodges aux opérateurs d'activités — est évalué selon nos critères de durabilité. Nous intégrons des clauses éthiques dans tous nos contrats et effectuons des révisions régulières.",
  },
];

{
  /* Ways to operate Data */
}
export const feuilleDeRoute = [
  {
    id: 1,
    tag: "Maintenant – T3 2026",
    title: "Certification Partenaire Travelife",
    desc: "Finalisation de l’ensemble de la documentation relative au statut de Partenaire Travelife, y compris la signature des guides, les accords avec les partenaires d’hébergement et la publication de cette section sur notre site web.",
  },
  {
    id: 2,
    tag: "T4 2026",
    title: "Référentiel GES & Système de Suivi",
    desc: "Début de la mesure formelle des émissions de gaz à effet de serre liées aux activités de bureau et aux déplacements du personnel. Mise en œuvre du cadre de suivi et d'évaluation Travelife après la haute saison.",
  },
  {
    id: 3,
    tag: "2027",
    title: "Énergie Solaire & Fondation RSE",
    desc: "Installation de panneaux solaires pour les besoins énergétiques du bureau. Lancement d'une fondation RSE formelle permettant aux clients et partenaires de contribuer directement aux initiatives de conservation et de développement communautaire.",
  },
  {
    id: 4,
    tag: "En continu",
    title: "Engagement des Parties Prenantes & Formation",
    desc: "Formation environnementale trimestrielle pour tous les employés. Revues annuelles de durabilité pour les partenaires d'hébergement et d'activités. Participation aux forums régionaux de durabilité du tourisme dès le T3 2026.",
  },
];

{
  /************ Notre Agence Data **************/
}
{
  /* 1. Services */
}
export const services = [
  {
    icon: Car,
    title: "Autotours & location 4x4",
    text: "Véhicules équipés, itinéraires détaillés, hébergements présélectionnés et assistance 24h/24.",
  },
  {
    icon: Binoculars,
    title: "Safaris guidés",
    text: "Petits groupes, départs garantis ou safaris privatisés avec guide francophone dédié.",
  },
  {
    icon: Building2,
    title: "Excursions & Incentives DMC",
    text: "Organisation d’incentives, séminaires, team building et événements corporatifs.",
  },
  {
    icon: Plane,
    title: "Accueil aéroport & transferts",
    text: "Prise en charge à Windhoek, transferts inter-lodges, vols domestiques et logistique complète.",
  },
  {
    icon: Map,
    title: "Conseils & personnalisation",
    text: "Conditions de piste, saisons animales, recommandations à jour et expertise locale directe.",
  },
  {
    icon: PhoneCall,
    title: "Assistance 24h/24 et 7j/7",
    text: "Un numéro d’urgence local disponible pendant tout votre voyage.",
  },
];

{
  /* 2. Why us */
}
export const whyUs = [
  {
    title: "Expertise locale",
    desc: "Basés en Namibie, nous connaissons chaque destination en profondeur et vous ouvrons les portes d’expériences uniques.",
  },
  {
    title: "Expertise locale",
    desc: "Basés en Namibie, nous connaissons chaque destination en profondeur et vous ouvrons les portes d’expériences uniques.",
  },
  {
    title: "Expertise locale",
    desc: "Basés en Namibie, nous connaissons chaque destination en profondeur et vous ouvrons les portes d’expériences uniques.",
  },
  {
    title: "Expertise locale",
    desc: "Basés en Namibie, nous connaissons chaque destination en profondeur et vous ouvrons les portes d’expériences uniques.",
  },
  {
    title: "Expertise locale",
    desc: "Basés en Namibie, nous connaissons chaque destination en profondeur et vous ouvrons les portes d’expériences uniques.",
  },
  {
    title: "Expertise locale",
    desc: "Basés en Namibie, nous connaissons chaque destination en profondeur et vous ouvrons les portes d’expériences uniques.",
  },
];

/* 3. Partenaires & accréditations Logo */
export const partners = [
  {
    id: 1,
    name: "Namibia Tourism Board",
    logo: "/assets/images/partners/NTB-Logo.avif",
    desc: "Immatriculation officielle",
  },
  {
    id: 2,
    name: "Travelife",
    logo: "/assets/images/partners/travelife.jpg",
    desc: "Durabilité",
  },
  {
    id: 3,
    name: "Le Petit Futé",
    logo: "/assets/images/partners/petit-fute.avif",
    desc: "Guide de voyage",
  },
  {
    id: 4,
    name: "TripAdvisor",
    logo: "/assets/images/partners/tripadvisor.png",
    desc: "Avis voyageurs",
  },
  {
    id: 5,
    name: "Google Reviews",
    logo: "/assets/images/partners/google-review.png",
    desc: "Avis voyageurs",
  },
];

{
  /************ Notre Equipe Data **************/
}
{
  /* 1. Guides */
}
export const guides = [
  {
    id: 1,
    title: "Guides Namibie",
    text: "Formés en Namibie avec des licences FGASA ou équivalentes, nos guides namibiens maîtrisent la faune d'Etosha, la botanique du désert et la lecture des pistes du Damaraland.",
    locations: ["Namibie", "Botswana", "Zambie", "Zimbabwe"],
  },
  {
    id: 2,
    title: "Guides Botswana & Zimbabwe",
    text: "Experts du delta de l'Okavango et des walking safaris, nos guides de cette région cumulent souvent 10 à 20 ans d'expérience de terrain avec les meilleures agences du pays.",
    locations: ["Namibie", "Botswana", "Zambie", "Zimbabwe"],
  },
  {
    id: 3,
    title: "Guides Zambie",
    text: "Formés dans la tradition du safari à pied de South Luangwa — les meilleurs guides walking safari d'Afrique, capables de vous mener dans la brousse avec une sécurité absolue.",
    locations: ["Namibie", "Botswana", "Zambie", "Zimbabwe"],
  },
  {
    id: 4,
    title: "Guides Rwanda",
    text: "Spécialisés dans le comportement des primates et formés aux protocoles de trek gorille, nos guides rwandais transforment l'heure face aux gorilles en expérience naturaliste complète.",
    locations: ["Namibie", "Botswana", "Zambie", "Zimbabwe"],
  },
];

{
  /* 1. Valeurs */
}
export const valeurs = [
  {
    id: 1,
    icon: "",
    title: "Connaissance directe",
    text: "Nous ne décrivons que ce que nous connaissons. Chaque camp, chaque piste, chaque guide que nous recommandons a été évalué personnellement par notre équipe.",
  },
  {
    id: 2,
    icon: "",
    title: "Relation humaine",
    text: "Chaque voyageur a un interlocuteur dédié. Pas de chatbot, pas de formulaire sans suite — une personne qui connaît votre dossier et répond directement.",
  },
  {
    id: 3,
    icon: "",
    title: "Responsabilité",
    text: "Nos choix opérationnels et nos partenariats sont évalués selon un référentiel de durabilité formalisé. Ce que nous défendons, nous le mettons en pratique.",
  },
  {
    id: 4,
    icon: "",
    title: "Excellence",
    text: "Nous travaillons dans l'ombre pour que votre voyage se déroule sans accroc. Les meilleurs voyages sont ceux où le voyageur n'a rien à gérer.",
  },
];
