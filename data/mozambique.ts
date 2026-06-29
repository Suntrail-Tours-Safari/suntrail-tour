import {
  Camera,
  Car,
  Footprints,
  Leaf,
  Plane,
  ShieldCheck,
  Star,
  SunMedium,
  Syringe,
  Users,
  Wallet,
} from "lucide-react";

import React from "react";

// Usage: textWithLink("...before ", { href, label }, " ...after")
function textWithLink(
  before: string,
  link: { href: string; label: string },
  after: string = "",
) {
  return React.createElement(
    React.Fragment,
    null,
    before,
    React.createElement(
      "a",
      {
        href: link.href,
        target: "_blank",
        rel: "noopener noreferrer",
        className:
          "font-semibold text-[#BA6827] underline underline-offset-4 transition-colors hover:text-[#8f4d1c]",
      },
      link.label,
    ),
    after,
  );
}

export const info = [
  { label: "Superficie", value: "581 730 km²" },
  { label: "Population", value: "≈ 2,7 millions" },
  { label: "Animal emblématique", value: "Éléphant d'Afrique" },
  { label: "Territoire protégé", value: "≈ 38 %" },
];

export const sites = [
  {
    title: "Archipel de Bazaruto",
    slug: "archipel-de-bazaruto",
    badge: "Lagon & récifs",
    location: "Canal de Mozambique · Parc marin national",
    image: "/assets/images/destination/mozambique/bazaruto.jpg",
    text: "L'archipel de Bazaruto est un parc marin national protégé dans le canal de Mozambique. Ses cinq îles sont entourées de récifs coralliens, de bancs de sable immaculés et d'un lagon où vivent les derniers dugongs d'Afrique orientale. Le snorkeling, la plongée et la pêche sportive y sont d'une qualité exceptionnelle.",
    experiences:
      "Plongée sur les récifs, Snorkeling, Observation des dugongs, Pêche au gros, Croisière en dhow au coucher du soleil.",
  },
  {
    title: "Parc national de Gorongosa",
    slug: "parc-national-de-gorongosa",
    badge: "Renaissance écologique",
    location: "Centre · Vallée du Rift",
    image: "/assets/images/destination/mozambique/gorongosa.jpg",
    text: "Gorongosa est l'un des projets de restauration écologique les plus documentés au monde. Après les guerres civiles des années 1970 à 1990, le parc a retrouvé ses grandes populations animales grâce à un programme de conservation soutenu par la Fondation Carr. Les lions, buffles, hippopotames et éléphants sont de retour.",
    experiences:
      "Safari en 4x4, Safari à pied, Canoë sur la Pungwe, Visites communautaires, Séjours de recherche.",
  },
  {
    title: "Réserve de Niassa",
    slug: "reserve-de-niassa",
    badge: "Wilderness du Nord",
    location: "Nord · Frontière Tanzanie",
    image: "/assets/images/destination/mozambique/niassa.jpg",
    text: "La réserve du Niassa couvre plus de 42 000 km², soit presque la superficie de la Suisse. C'est l'une des dernières grandes réserves vierges d'Afrique, encore très peu fréquentée par le tourisme. Ses populations de lions, de lycaons et d'éléphants figurent parmi les plus importantes et les mieux préservées du continent.",
    experiences:
      "Safari en 4x4, Safari à pied, Observation des lycaons, Observation des lions, Séjour en camp mobile exclusif.",
  },
  {
    title: "Archipel des Quirimbas",
    slug: "archipel-des-quirimbas",
    badge: "Archipel corallien",
    location: "Nord · Ibo Island · Côte swahilie",
    image: "/assets/images/destination/mozambique/quirimbas.jpg",
    text: "L'archipel des Quirimbas est un ensemble d'îles coralliennes situées au nord du Mozambique, imprégnées de culture swahilie. Ibo Island, ancienne ville coloniale portugaise, est l'une des destinations les plus authentiques d'Afrique orientale. L'ensemble est classé réserve de biosphère par l'UNESCO.",
    experiences:
      "Plongée, Snorkeling, Visite d'Ibo Island, Kayak de mer, Navigation en dhow traditionnel, Pêche artisanale.",
  },
  {
    title: "Plage de Tofo",
    slug: "plage-de-tofo",
    badge: "Plages & Plongée",
    location: "Province d'Inhambane · Côte de l'océan Indien",
    image: "/assets/images/destination/mozambique/tofo-beach.jpg",
    text: "Réputée comme l'une des meilleures destinations de plongée d'Afrique, Tofo séduit par ses longues plages de sable blanc, ses eaux turquoise et sa vie marine exceptionnelle. Les plongeurs viennent du monde entier pour nager avec les requins-baleines, les raies manta géantes et les dauphins. Le village conserve une ambiance décontractée et authentique.",
    experiences:
      "Plongée sous-marine, Snorkeling, Observation des requins-baleines, Rencontre avec les raies manta, Balades sur la plage, Surf.",
  },
  {
    title: "Parc national de Maputo",
    slug: "parc-national-de-maputo",
    badge: "Safari côtier",
    location: "Sud · Près de Maputo",
    image: "/assets/images/destination/mozambique/maputo-national-park.jpg",
    text: "Le parc national de Maputo est une réserve unique où savanes, forêts, lacs, mangroves et plages sauvages se rejoignent. Il protège une importante population d'éléphants, de girafes, d'hippopotames et de nombreuses espèces d'oiseaux. Grâce à son accès relativement facile depuis Maputo, il constitue une excellente introduction à la faune mozambicaine.",
    experiences:
      "Safari en 4x4, Observation des éléphants, Découverte des lacs et lagunes, Observation des oiseaux, Plages sauvages, Photographie de paysages.",
  },
];

export const uniqueness = [
  {
    title: "Snorkeling avec les dugongs",
    icon: SunMedium,
    iconBgColor: "bg-orange-600",
    iconHoverBgColor: "group-hover:bg-orange-600",
    iconColor: "text-orange-600",
    iconHoverColor: "group-hover:text-white",
    borderColor: "from-orange-600/0 via-orange-600 to-orange-600/0",
    text: "Les eaux peu profondes du lagon de Bazaruto abritent l'une des dernières populations de dugongs d'Afrique orientale, offrant une rencontre rare et inoubliable.",
    tags: ["Bazaruto", "Toute l'année"],
  },
  {
    title: "Safari à Gorongosa, la renaissance",
    icon: Leaf,
    iconBgColor: "bg-indigo-600",
    iconHoverBgColor: "group-hover:bg-indigo-600",
    iconColor: "text-indigo-600",
    iconHoverColor: "group-hover:text-white",
    borderColor: "from-indigo-600/0 via-indigo-600 to-indigo-600/0",
    text: "Accompagnez les chercheurs sur le terrain, participez à un comptage de la faune ou suivez les déplacements des lions équipés de colliers GPS. Une immersion exceptionnelle dans la conservation.",
    tags: ["Gorongosa", "Saison sèche"],
  },
  {
    title: "Nuit à Ibo Island",
    icon: Star,
    iconBgColor: "bg-amber-700",
    iconHoverBgColor: "group-hover:bg-amber-700",
    iconColor: "text-amber-700",
    iconHoverColor: "group-hover:text-white",
    borderColor: "from-amber-700/0 via-amber-700 to-amber-700/0",
    text: "Dormez dans une villa coloniale restaurée face à l'océan. Entre fortifications historiques, culture swahilie et couchers de soleil sur les dhows, Ibo Island offre une atmosphère unique.",
    tags: ["Quirimbas", "Toute l'année"],
  },
  {
    title: "Camp mobile dans le Niassa",
    icon: Footprints,
    iconBgColor: "bg-cyan-600",
    iconHoverBgColor: "group-hover:bg-cyan-600",
    iconColor: "text-cyan-600",
    iconHoverColor: "group-hover:text-white",
    borderColor: "from-cyan-600/0 via-cyan-600 to-cyan-600/0",
    text: "Passez plusieurs nuits sous tente dans l'une des réserves les plus isolées d'Afrique, loin de toute fréquentation touristique.",
    tags: ["Niassa", "Mai à novembre"],
  },
];

export const chooseReasons = [
  {
    title: "Gorongosa, la renaissance d'un parc",
    icon: Leaf,
    iconBgColor: "bg-teal-600",
    iconHoverBgClass: "group-hover:bg-teal-600",
    iconColor: "text-teal-600",
    iconHoverColor: "group-hover:text-white",
    borderColor: "from-teal-600/0 via-teal-600 to-teal-600/0",
    text: "Gorongosa fut l'un des parcs les plus riches d'Afrique avant les guerres civiles. Son projet de restauration, soutenu par la fondation Carr, est aujourd'hui un modèle mondial — lions, éléphants et buffles y sont revenus.",
  },
  {
    title: "Safari + plage en un seul voyage",
    icon: Plane,
    iconBgColor: "bg-amber-600",
    iconHoverBgClass: "group-hover:bg-amber-600",
    iconColor: "text-amber-600",
    iconHoverColor: "group-hover:text-white",
    borderColor: "from-amber-600/0 via-amber-600 to-amber-600/0",
    text: "Rares sont les destinations où l'on peut combiner safari dans la brousse et farniente sur un récif corallien. Le Mozambique réunit les deux en quelques heures d'avion.",
  },
  {
    title: "L'archipel de Bazaruto, un lagon préservé",
    icon: SunMedium,
    iconBgColor: "bg-rose-600",
    iconHoverBgClass: "group-hover:bg-rose-600",
    iconColor: "text-rose-600",
    iconHoverColor: "group-hover:text-white",
    borderColor: "from-rose-600/0 via-rose-600 to-rose-600/0",
    text: "Parc marin national, Bazaruto abrite des dugongs — raretés absolues —, des raies mantas, des dauphins et une faune sous-marine parmi les plus riches du canal de Mozambique.",
  },
  {
    title: "Niassa : lions et vastes espaces vierges",
    icon: Footprints,
    iconBgColor: "bg-emerald-600",
    iconHoverBgClass: "group-hover:bg-emerald-600",
    iconColor: "text-emerald-600",
    iconHoverColor: "group-hover:text-white",
    borderColor: "from-emerald-600/0 via-emerald-600 to-emerald-600/0",
    text: "La réserve de Niassa, au nord, est l'une des plus grandes réserves naturelles d'Afrique — et l'une des moins connues. Ses lions, ses éléphants et ses lycaons vivent dans un espace où les visiteurs se comptent sur les doigts d'une main.",
  },
];

export const circuits = [
  {
    title: "Gorongosa & Bazaruto",
    badge: "Best-seller",
    duration: "10 jours",
    image: "/assets/images/destination/mozambique/gorongosa-bazaruto.jpg",
    region: "Centre et côte du Mozambique",
    text: "Le grand classique : safari dans le parc national de Gorongosa, puis détente et plongée dans les eaux cristallines de l'archipel de Bazaruto.",
    price: "3 290 €",
  },
  {
    title: "Îles du Nord — Quirimbas & Pemba",
    badge: "Côte & Culture",
    duration: "8 jours",
    image: "/assets/images/destination/mozambique/quirmbas-pemba.jpeg",
    region: "Nord du Mozambique",
    text: "Découvrez Pemba, Ibo Island et l'archipel des Quirimbas lors d'un voyage mêlant culture swahilie, récifs coralliens et patrimoine historique.",
    price: "3 890 €",
  },
  {
    title: "Grand Nord — Niassa & Quirimbas",
    badge: "Expédition",
    duration: "14 jours",
    image: "/assets/images/destination/mozambique/niassa-quirimbas.jpg",
    region: "Réserve de Niassa · Archipel des Quirimbas",
    text: "Une aventure exceptionnelle combinant safari en camp mobile dans la réserve du Niassa et séjour sur les îles coralliennes des Quirimbas.",
    price: "5 890 €",
  },
  {
    title: "Mozambique & Zimbabwe",
    badge: "Combiné",
    duration: "12 jours",
    image: "/assets/images/destination/mozambique/mozambique-zimbabwe.jpg",
    region: "Gorongosa · Bazaruto · Hwange",
    text: "Associez les safaris de Gorongosa et de Hwange à un séjour balnéaire sur les plages paradisiaques de Bazaruto.",
    price: "4 990 €",
  },
];

export const entryConditions = [
  {
    icon: Users,
    title: "Passeport & visa",
    text: textWithLink(
      "Visa obligatoire pour les ressortissants UE : à l'arrivée (Maputo, Vilanculos) ou en ligne sur ",
      { href: "https://evisa.gov.mz", label: "evisa.gov.mz" },
      ". Passeport valable 6 mois, deux pages vierges. Conditions évolutives — nous vérifions avant chaque voyage.",
    ),
    iconBg: "bg-blue-500/15",
    iconColor: "text-blue-400",
    iconRing: "ring-blue-500/30",
  },
  {
    icon: Syringe,
    title: "Santé & vaccinations",
    text: "Fièvre jaune obligatoire depuis un pays endémique. Vaccins conseillés : hépatite A/B, typhoïde, tétanos, rage (zones reculées). Antipaludéens indispensables dans tout le pays, y compris à Bazaruto. Zone à haut risque — avis médical 4 à 6 semaines avant.",
    iconBg: "bg-emerald-500/15",
    iconColor: "text-emerald-400",
    iconRing: "ring-emerald-500/30",
  },
  {
    icon: ShieldCheck,
    title: "Assurance voyage",
    text: "Assurance multirisques avec rapatriement médical obligatoire. Infrastructures médicales limitées au nord — évacuation aérienne possible depuis Gorongosa ou le Niassa. Couvrez la plongée et le snorkeling à Bazaruto. Consultez les avis Quai d'Orsay pour Cabo Delgado.",
    iconBg: "bg-purple-500/15",
    iconColor: "text-purple-400",
    iconRing: "ring-purple-500/30",
  },
  {
    icon: Wallet,
    title: "Monnaie & budget",
    text: "Metical (MZN) local ; l'USD est accepté dans les lodges de Bazaruto et Quirimbas. Cartes admises dans les établissements haut de gamme ; prévoyez du cash pour les zones isolées. Budget : 250 € à 800 €+ / jour, fourchette haute pour les îles de Bazaruto.",
    iconBg: "bg-amber-500/15",
    iconColor: "text-amber-400",
    iconRing: "ring-amber-500/30",
  },
  {
    icon: Car,
    title: "Déplacements & transferts",
    text: "Conduite à droite, permis international recommandé. 4x4 indispensable pour Gorongosa et le Niassa. Les îles de Bazaruto et Quirimbas sont accessibles uniquement en avion ou bateau depuis Vilanculos ou Pemba. Logistique complexe — planification rigoureuse nécessaire.",
    iconBg: "bg-rose-500/15",
    iconColor: "text-rose-400",
    iconRing: "ring-rose-500/30",
  },
  {
    icon: SunMedium,
    title: "Meilleure période",
    text: "Juillet à octobre : idéal pour combiner safari à Gorongosa et plongée à Bazaruto. Évitez l'intérieur de décembre à mars (pluies, pistes impraticables). Côte nord (Quirimbas) : privilégiez mai à novembre. Bazaruto reste accessible de mai à décembre.",
    iconBg: "bg-orange-500/15",
    iconColor: "text-orange-400",
    iconRing: "ring-orange-500/30",
  },
];

export const accommodations = [
  {
    title: "Southern Sun Maputo",
    subtitle: "Southern Sun Maputo - front de mer",
    location: "Maputo · Baie de Maputo",
    category: "Hotel urbain premium",
    rating: 4.9,
    reviewCount: 286,
    image: "/assets/images/destination/mozambique/southern-sun-maputo.jpg",
    gallery: [
      "/assets/images/destination/mozambique/southern-sun-maputo.jpg",
      "/assets/images/destination/mozambique/maputo-national-park.jpg",
    ],
    text: "Adresse confortable face a l'ocean Indien, ideale pour commencer ou terminer un voyage au Mozambique. Chambres spacieuses, piscine, acces direct au bord de mer et liaison pratique avec l'aeroport de Maputo.",
    awards: ["Front de mer", "Etape Maputo"],
    priceRange: "€€€",
    features: ["Piscine", "Vue ocean", "Acces aeroport"],
  },
  {
    title: "Baia Sonambula",
    subtitle: "Baia Sonambula - Tofo",
    location: "Tofo · Province d'Inhambane",
    category: "Maison d'hotes de charme",
    rating: 4.7,
    reviewCount: 341,
    image: "/assets/images/destination/mozambique/baia-sonambula.jpg",
    gallery: [
      "/assets/images/destination/mozambique/baia-sonambula.jpg",
      "/assets/images/destination/mozambique/tofo-beach.jpg",
    ],
    text: "Petite adresse intimiste a Tofo, parfaite pour profiter de la plage, des sorties en mer et de l'ambiance de village. Une option douce pour les voyageurs qui cherchent confort, simplicite et proximite avec l'ocean.",
    awards: ["Charme local", "Plage de Tofo"],
    priceRange: "€€",
    features: ["Plage", "Snorkeling", "Ambiance intime"],
  },
  {
    title: "Mozambeat Motel",
    subtitle: "Mozambeat Motel - Tofo",
    location: "Tofo · Province d'Inhambane",
    category: "Boutique lodge decontracte",
    rating: 4.9,
    reviewCount: 164,
    image: "/assets/images/destination/mozambique/mozambeat-motel.jpg",
    gallery: [
      "/assets/images/destination/mozambique/mozambeat-motel.jpg",
      "/assets/images/destination/mozambique/tofo-beach.jpg",
    ],
    text: "Un lodge vivant et accessible, proche de Tofo, avec piscine, espaces conviviaux et atmosphere tropicale. Bon choix pour une etape balneaire plus informelle apres un safari.",
    awards: ["Esprit Tofo", "Budget souple"],
    priceRange: "€€",
    features: ["Piscine", "Plage proche", "Restaurant"],
  },
  {
    title: "Anantara Bazaruto Island Resort",
    subtitle: "Anantara Bazaruto Island Resort",
    location: "Bazaruto · Archipel de Bazaruto",
    category: "Resort insulaire luxe",
    rating: 4.8,
    reviewCount: 298,
    image: "/assets/images/destination/mozambique/anantara-island-resort.avif",
    gallery: [
      "/assets/images/destination/mozambique/anantara-island-resort.avif",
      "/assets/images/destination/mozambique/bazaruto.jpg",
    ],
    text: "Une adresse iconique de l'archipel de Bazaruto, entre villas, plages claires, plongee, snorkeling et sorties en bateau dans le parc marin. Parfait pour une extension haut de gamme apres Gorongosa ou le Zimbabwe.",
    awards: ["Archipel de Bazaruto", "Parc marin"],
    priceRange: "€€€€",
    features: ["Villas", "Plongee", "Spa"],
  },
  {
    title: "Vilanculos Beach Lodge",
    subtitle: "Vilanculos Beach Lodge",
    location: "Vilanculos · Porte de Bazaruto",
    category: "Lodge balneaire",
    rating: 4.6,
    reviewCount: 214,
    image: "/assets/images/destination/mozambique/vilanculos-beach-lodge.jpg",
    gallery: [
      "/assets/images/destination/mozambique/vilanculos-beach-lodge.jpg",
      "/assets/images/destination/mozambique/bazaruto.jpg",
    ],
    text: "Lodge en bord de plage a Vilanculos, avec acces facile aux excursions vers Bazaruto. Une base pratique pour combiner repos, sorties en dhow, snorkeling et decouverte du lagon.",
    awards: ["Base Vilanculos", "Excursions Bazaruto"],
    priceRange: "€€€",
    features: ["Plage", "Dhow", "Snorkeling"],
  },
  {
    title: "Bahia Mar Boutique Hotel",
    subtitle: "Bahia Mar Boutique Hotel",
    location: "Vilanculos · Baie de Vilanculos",
    category: "Boutique hotel ocean",
    rating: 4.8,
    reviewCount: 187,
    image: "/assets/images/destination/mozambique/bahia-mar-boutique-hotel.jpg",
    gallery: [
      "/assets/images/destination/mozambique/bahia-mar-boutique-hotel.jpg",
      "/assets/images/destination/mozambique/bazaruto.jpg",
    ],
    text: "Boutique hotel elegant sur les hauteurs de Vilanculos, avec vue sur la baie, centre bien-etre et acces aux activites nautiques. Une option confortable pour finir un circuit en douceur.",
    awards: ["Vue sur la baie", "Bien-etre"],
    priceRange: "€€€",
    features: ["Vue mer", "Spa", "Activites nautiques"],
  },
];
export const seasons = [
  {
    period: "Novembre - Janvier",
    title: "Début de la saison des pluies",
    text: "Les premières pluies apportent une végétation luxuriante et des paysages éclatants. Les températures sont élevées et les eaux de l'océan Indien sont particulièrement agréables pour la baignade.",
    tags: ["Paysages verdoyants", "Plages tropicales"],
  },
  {
    period: "Février - Avril",
    title: "Saison des pluies",
    text: "Cette période correspond à la basse saison. Certaines routes peuvent être plus difficiles d'accès, mais les plages restent magnifiques et les établissements proposent souvent des tarifs très attractifs.",
    tags: ["Séjours à prix réduits", "Nature luxuriante"],
  },
  {
    period: "Mai - Juillet",
    title: "Saison fraîche et sèche",
    text: "Les températures deviennent plus douces et les conditions sont idéales aussi bien pour les safaris que pour les activités nautiques.",
    tags: ["Safaris confortables", "Plongée et snorkeling"],
  },
  {
    period: "Août - Octobre",
    title: "Haute saison",
    text: "La meilleure période pour découvrir le Mozambique. Les conditions sont parfaites pour les safaris à Gorongosa ou au Niassa, ainsi que pour la plongée, le snorkeling et les croisières dans les archipels de Bazaruto et des Quirimbas.",
    tags: ["Plongée exceptionnelle", "Safaris", "Croisières en dhow"],
    featured: true,
  },
];

export const seasonStats = [
  { value: "32°C", label: "Début des pluies" },
  { value: "29°C", label: "Saison des pluies" },
  { value: "27°C", label: "Saison fraîche" },
  { value: "Août-Oct.", label: "Haute saison" },
  { value: "Très chaud", label: "Océan indien" },
];

export const faqs = [
  {
    question: "Comment se rendre au Mozambique depuis l'Europe ?",
    answer:
      "Les principaux aéroports internationaux sont Maputo, Vilankulo et Pemba. Les vols comportent généralement une escale à Johannesburg, Addis-Abeba, Nairobi ou Doha avant de rejoindre les différentes régions du pays.",
  },
  {
    question: "Le Mozambique est-il adapté aux familles ?",
    answer:
      "Oui. Les archipels de Bazaruto et des Quirimbas sont particulièrement adaptés aux familles souhaitant profiter des plages, des activités nautiques et de la découverte de la vie marine. Les safaris à Gorongosa peuvent également être organisés pour les familles avec enfants selon leur âge.",
  },
  {
    question: "Peut-on combiner le Mozambique avec d'autres pays ?",
    answer: `Absolument. Les circuits combinés les plus populaires sont :

• Mozambique + Zimbabwe (safari et plages)
• Mozambique + Afrique du Sud (Kruger et océan Indien)
• Mozambique + Botswana (Okavango, Chobe et côte tropicale)
• Mozambique + Zambie (Gorongosa et vallée du Zambèze)

Suntrail conçoit ces itinéraires afin d'assurer une logistique fluide, des hébergements harmonieux et une expérience de voyage cohérente.`,
  },
  {
    question: "Le Mozambique est-il un pays sûr pour les voyageurs ?",
    answer:
      "Oui, dans les principales régions touristiques. Certaines zones du nord du pays nécessitent toutefois une vigilance particulière. Suntrail sélectionne exclusivement des itinéraires adaptés aux conditions de sécurité du moment et informe systématiquement ses voyageurs avant leur départ.",
  },
];

export const suntrailReasons = [
  {
    title: "Expertise locale de la Namibie",
    text: "Basée à Windhoek, notre équipe connaît les lodges, les pistes et les saisons. Nos conseils viennent du terrain et d'un réseau local de confiance.",
  },
  {
    title: "Itinéraires 100% sur mesure",
    text: "Chaque itinéraire est conçu selon vos envies, votre rythme et votre budget, de l'autotour au safari guidé, en famille ou en voyage de noces.",
  },
  {
    title: "Sélection rigoureuse des lodges",
    text: "Nous sélectionnons chaque lodge selon des critères précis : guides, emplacement, intégration environnementale, cuisine et authenticité de l'expérience.",
  },
  {
    title: "Approche responsable du safari",
    text: "Nous privilégions les partenaires engagés dans la conservation et les communautés locales, pour un voyage qui soutient directement la faune et les conservancies.",
  },
  {
    title: "Accompagnement francophone",
    text: "Notre équipe vous accompagne en français, du devis au retour, avec des partenaires locaux habitués à accueillir les voyageurs francophones.",
  },
  {
    title: "Sérénité avant, pendant, après",
    text: "Pendant le voyage, notre assistance reste disponible pour gérer les imprévus et vous laisser profiter pleinement de la Namibie.",
  },
];

