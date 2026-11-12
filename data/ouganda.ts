import {
  Car,
  ShieldCheck,
  SunMedium,
  Syringe,
  Users,
  Wallet,
  Mountain,
  Bird,
  Waves,
  MountainSnow,
  PawPrint,
  Ship,
  TreePine,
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

export const chooseReasons = [
  {
    title: "Gorilles de montagne face à face",
    icon: Mountain,
    iconBgColor: "bg-teal-600",
    iconHoverBgClass: "group-hover:bg-teal-600",
    iconColor: "text-teal-600",
    iconHoverColor: "group-hover:text-white",
    borderColor: "from-teal-600/0 via-teal-600 to-teal-600/0",
    text: "Le parc de Bwindi abrite environ la moitié des gorilles de montagne de la planète. Une heure passée à leurs côtés fait partie des grands moments d'une vie de voyageur.",
  },
  {
    title: "Une biodiversité exceptionnelle",
    icon: Bird,
    iconBgColor: "bg-amber-600",
    iconHoverBgClass: "group-hover:bg-amber-600",
    iconColor: "text-amber-600",
    iconHoverColor: "group-hover:text-white",
    borderColor: "from-amber-600/0 via-amber-600 to-amber-600/0",
    text: "Chimpanzés à Kibale, treize espèces de primates dans une seule forêt, plus de 1 000 espèces d'oiseaux recensées : un paradis pour les naturalistes et les photographes.",
  },
  {
    title: "Le Nil à la source",
    icon: Waves,
    iconBgColor: "bg-rose-600",
    iconHoverBgClass: "group-hover:bg-rose-600",
    iconColor: "text-rose-600",
    iconHoverColor: "group-hover:text-white",
    borderColor: "from-rose-600/0 via-rose-600 to-rose-600/0",
    text: "Le Nil naît du lac Victoria à Jinja, puis se fraie un passage spectaculaire à travers les gorges de Murchison Falls, où il se jette d'une quarantaine de mètres.",
  },
  {
    title: "Les monts Rwenzori",
    icon: MountainSnow,
    iconBgColor: "bg-emerald-600",
    iconHoverBgClass: "group-hover:bg-emerald-600",
    iconColor: "text-emerald-600",
    iconHoverColor: "group-hover:text-white",
    borderColor: "from-emerald-600/0 via-emerald-600 to-emerald-600/0",
    text: "Les « montagnes de la Lune » culminent à 5 109 mètres, avec des glaciers sous l'équateur. Des randonnées parmi les plus singulières d'Afrique.",
  },
];

export const sites = [
  {
    title: "Forêt impénétrable de Bwindi",
    slug: "foret-impenetrable-de-bwindi",
    badge: "Expérience ultime",
    location: "Sud-Ouest · Frontière RDC et Rwanda",
    image: "/assets/images/destination/ouganda/bwindi.jpg",
    text: "Classée au patrimoine mondial de l'UNESCO, la forêt de Bwindi abrite environ la moitié des gorilles de montagne de la planète. Les familles habituées à la présence humaine sont approchées à pied, avec un ranger, pour une heure d'observation encadrée : l'une des rencontres animalières les plus marquantes d'Afrique.",
    experiences:
      "Trek gorille, Expérience de gorille habitué, Randonnée en forêt, Observation d'oiseaux endémiques, Rencontres avec les communautés locales.",
  },
  {
    title: "Parc national de Murchison Falls",
    slug: "parc-national-murchison-falls",
    badge: "Le Nil",
    location: "Nord-Ouest · Vallée du Nil Victoria",
    image: "/assets/images/destination/ouganda/murchison-falls.webp",
    text: "Plus grand parc national d'Ouganda, Murchison Falls est traversé par le Nil, qui s'engouffre dans une gorge étroite avant de chuter d'une quarantaine de mètres. La savane environnante abrite girafes, éléphants, lions et buffles, et les rives du fleuve regorgent d'hippopotames et de crocodiles.",
    experiences:
      "Croisière jusqu'au pied des chutes, Safari en 4x4, Randonnée au sommet des chutes, Observation du bec-en-sabot, Birdwatching.",
  },
  {
    title: "Parc national Queen Elizabeth",
    slug: "parc-national-queen-elizabeth",
    badge: "Savane & lacs",
    location: "Ouest · Entre les lacs Édouard et George",
    image: "/assets/images/destination/ouganda/queen-elisabeth-park.jpg",
    text: "Savane, lacs, cratères et forêts : Queen Elizabeth réunit des écosystèmes très variés. Le canal de Kazinga concentre hippopotames, buffles et éléphants, tandis que le secteur d'Ishasha est célèbre pour ses lions qui grimpent aux arbres. Le parc compte aussi plus de 600 espèces d'oiseaux.",
    experiences:
      "Croisière sur le canal de Kazinga, Safari en 4x4, Lions arboricoles d'Ishasha, Trek des chimpanzés à Kyambura, Birdwatching.",
  },
  {
    title: "Parc national de Kibale",
    slug: "parc-national-kibale",
    badge: "Primates",
    location: "Ouest · Région des lacs de cratère",
    image: "/assets/images/destination/ouganda/kibale.jpeg",
    text: "Considérée comme l'une des meilleures forêts d'Afrique pour observer les chimpanzés, Kibale en abrite environ 1 500 et compte au total treize espèces de primates. Les marais voisins de Bigodi sont un excellent site d'ornithologie.",
    experiences:
      "Trek des chimpanzés, Expérience de chimpanzé habitué, Marche dans les marais de Bigodi, Observation des colobes, Randonnées en forêt.",
  },
  {
    title: "Jinja & la source du Nil",
    slug: "jinja-source-du-nil",
    badge: "Aventure",
    location: "Sud-Est · Rives du lac Victoria",
    image: "/assets/images/destination/ouganda/jinja-nil.jpg",
    text: "C'est à Jinja, au bord du lac Victoria, que le Nil prend sa source. La ville est aujourd'hui la capitale ougandaise des sports d'eau vive et des activités de plein air, avec une ambiance détendue et des paysages de fleuve.",
    experiences:
      "Rafting, Kayak, Croisière à la source du Nil, Balade à vélo, Détente au bord de l'eau.",
  },
  {
    title: "Lac Bunyonyi",
    slug: "lac-bunyonyi",
    badge: "Détente",
    location: "Sud-Ouest · Près de la frontière rwandaise",
    image: "/assets/images/destination/ouganda/lake-bunyonyi.jpg",
    text: "Entouré de collines en terrasses et parsemé d'îlots, le lac Bunyonyi est l'endroit idéal pour se reposer avant ou après un trek de gorilles. Ses panoramas verdoyants et ses villages en font une étape paisible, loin de l'agitation des parcs.",
    experiences:
      "Balade en pirogue, Randonnée, Photographie, Découverte des villages, Observation des oiseaux.",
  },
];

export const uniqueness = [
  {
    title: "Trek des gorilles à Bwindi",
    icon: Mountain,
    iconBgColor: "bg-orange-600",
    iconHoverBgColor: "group-hover:bg-orange-600",
    iconColor: "text-orange-600",
    iconHoverColor: "group-hover:text-white",
    borderColor: "from-orange-600/0 via-orange-600 to-orange-600/0",
    text: "Marchez dans la forêt avec un ranger jusqu'à une famille de gorilles habitués, puis passez une heure à quelques mètres d'eux. Un permis est obligatoire, à réserver très tôt.",
    tags: ["Bwindi", "Toute l'année"],
  },
  {
    title: "Trek des chimpanzés",
    icon: PawPrint,
    iconBgColor: "bg-indigo-600",
    iconHoverBgColor: "group-hover:bg-indigo-600",
    iconColor: "text-indigo-600",
    iconHoverColor: "group-hover:text-white",
    borderColor: "from-indigo-600/0 via-indigo-600 to-indigo-600/0",
    text: "À Kibale ou dans la gorge de Kyambura, suivez les cris et les traces de communautés de chimpanzés habitués à la présence humaine.",
    tags: ["Kibale - Kyambura", "Toute l'année"],
  },
  {
    title: "Croisière jusqu'au pied des chutes",
    icon: Ship,
    iconBgColor: "bg-amber-700",
    iconHoverBgColor: "group-hover:bg-amber-700",
    iconColor: "text-amber-700",
    iconHoverColor: "group-hover:text-white",
    borderColor: "from-amber-700/0 via-amber-700 to-amber-700/0",
    text: "Remontez le Nil entre hippopotames, crocodiles et éléphants jusqu'au pied des chutes Murchison, puis grimpez jusqu'à leur sommet.",
    tags: ["Murchison", "Toute l'année"],
  },
  {
    title: "Lions arboricoles d'Ishasha",
    icon: TreePine,
    iconBgColor: "bg-cyan-600",
    iconHoverBgColor: "group-hover:bg-cyan-600",
    iconColor: "text-cyan-600",
    iconHoverColor: "group-hover:text-white",
    borderColor: "from-cyan-600/0 via-cyan-600 to-cyan-600/0",
    text: "Dans le secteur sud de Queen Elizabeth, les lions se reposent volontiers dans les branches des figuiers : une scène que l'on voit très rarement ailleurs.",
    tags: ["Queen Elizabeth", "Saisons sèches"],
  },
];

export const circuits = [
  {
    title: "Gorilles & Chimpanzés",
    badge: "Best-seller",
    duration: "8 jours",
    image: "/assets/images/destination/ouganda/gorilla-chimps.jpg",
    region: "Kibale · Queen Elizabeth · Bwindi",
    text: "Le grand classique ougandais : trek des chimpanzés à Kibale, safari à Queen Elizabeth, puis rencontre avec les gorilles de montagne dans la forêt de Bwindi.",
    price: "3 890 €",
  },
  {
    title: "Gorilles Express",
    badge: "Court séjour",
    duration: "5 jours",
    image: "/assets/images/destination/ouganda/gorillas.jpeg",
    region: "Entebbe · Bwindi",
    text: "Un séjour compact entièrement tourné vers les gorilles de montagne, idéal en complément d'un autre voyage en Afrique de l'Est.",
    price: "2 790 €",
  },
  {
    title: "Grand Tour Ouganda",
    badge: "Complet",
    duration: "12 jours",
    image: "/assets/images/destination/ouganda/grand-tour-ouganda.jpg",
    region: "Murchison Falls · Kibale · Queen Elizabeth · Bwindi",
    text: "Du Nil aux gorilles : savanes du nord, forêts de chimpanzés puis brumes du sud-ouest, pour découvrir toutes les facettes du pays.",
    price: "5 290 €",
  },
  {
    title: "Ouganda & Rwanda",
    badge: "Combiné",
    duration: "10 jours",
    image: "/assets/images/destination/ouganda/ouganda-rwanda.jpg",
    region: "Queen Elizabeth · Bwindi · Parc des Volcans",
    text: "Safari à Queen Elizabeth et gorilles à Bwindi, puis passage au Rwanda pour prolonger le voyage dans le parc des Volcans.",
    price: "4 590 €",
  },
];

export const entryConditions = [
  {
    icon: Users,
    title: "Passeport & visa",
    text: textWithLink(
      "Visa obligatoire pour la plupart des ressortissants UE, à demander en ligne (e-visa) sur ",
      {
        href: "https://visas.immigration.go.ug",
        label: "visas.immigration.go.ug",
      },
      " avant le départ. Visa touristique à entrée unique à 50 $ environ ; le visa touristique Afrique de l'Est (Ouganda, Rwanda, Kenya) existe à 100 $ environ. Passeport valable 6 mois, pages vierges disponibles. Tarifs et règles à confirmer avant le départ.",
    ),
    iconBg: "bg-blue-500/15",
    iconColor: "text-blue-400",
    iconRing: "ring-blue-500/30",
  },
  {
    icon: Syringe,
    title: "Santé & vaccinations",
    text: "Certificat de vaccination contre la fièvre jaune exigé à l'entrée, à vérifier avant le départ. Vaccins conseillés : hépatite A/B, typhoïde, tétanos, méningite. Antipaludéens recommandés dans tout le pays, y compris à Kampala et dans les parcs. Trek des primates interdit en cas de symptômes grippaux ou de maladie contagieuse.",
    iconBg: "bg-emerald-500/15",
    iconColor: "text-emerald-400",
    iconRing: "ring-emerald-500/30",
  },
  {
    icon: ShieldCheck,
    title: "Assurance voyage",
    text: "Assurance multirisques avec rapatriement médical recommandée. Vérifiez qu'elle couvre le trek des gorilles et des chimpanzés (forêt, terrain accidenté), les safaris et les trajets en avion léger. Les établissements médicaux de qualité sont concentrés à Kampala : en cas d'incident en brousse, l'évacuation peut être longue.",
    iconBg: "bg-purple-500/15",
    iconColor: "text-purple-400",
    iconRing: "ring-purple-500/30",
  },
  {
    icon: Wallet,
    title: "Monnaie & budget",
    text: "Shilling ougandais (UGX) ; dollars US acceptés dans la plupart des lodges (billets récents et en bon état). Permis gorille : 800 $ / personne (600 $ en avril, mai et novembre), réglé via l'opérateur ; trek chimpanzés à Kibale : environ 250 $. Tarifs de l'UWA à confirmer avant réservation.",
    iconBg: "bg-amber-500/15",
    iconColor: "text-amber-400",
    iconRing: "ring-amber-500/30",
  },
  {
    icon: Car,
    title: "Déplacements & transferts",
    text: "Conduite à gauche. Les distances sont longues et les routes parfois lentes : comptez 5 à 6 h de Kampala vers Murchison Falls et Queen Elizabeth, 5 à 6 h vers Kibale, 8 à 10 h vers Bwindi. Des vols intérieurs en avion léger depuis Entebbe existent vers certaines régions. Véhicule 4x4 avec chauffeur-guide recommandé.",
    iconBg: "bg-rose-500/15",
    iconColor: "text-rose-400",
    iconRing: "ring-rose-500/30",
  },
  {
    icon: SunMedium,
    title: "Meilleure période",
    text: "Treks de primates possibles toute l'année. Meilleures conditions : juin-septembre et décembre-février (saisons sèches). Mars-mai et octobre-novembre sont plus humides, avec des sentiers plus boueux mais une nature très verte. Permis gorille à réserver plusieurs mois à l'avance en haute saison.",
    iconBg: "bg-orange-500/15",
    iconColor: "text-orange-400",
    iconRing: "ring-orange-500/30",
  },
];

export const accommodations = [
  {
    title: "Kampala Serena Hotel",
    subtitle: "Kampala Serena Hotel - Kampala",
    location: "Kampala · Centre-ville",
    category: "Hôtel urbain de référence",
    rating: 0, // TODO: renseigner la vraie note
    reviewCount: 0, // TODO: renseigner le vrai nombre d'avis
    image: "/assets/images/destination/ouganda/kampala-serena.jpg",
    gallery: [
      "/assets/images/destination/ouganda/kampala-serena.jpg",
      "/assets/images/destination/ouganda/kampala.jpg",
    ],
    text: "Adresse confortable à Kampala, idéale pour récupérer après un vol international ou conclure un itinéraire ougandais. Jardins calmes, piscine et table soignée au cœur de la capitale.",
    awards: ["Hôtel de référence", "Étape Kampala"],
    priceRange: "€€€",
    features: ["Piscine", "Restaurant", "Jardins"],
  },
  {
    title: "Sanctuary Gorilla Forest Camp",
    subtitle: "Sanctuary Gorilla Forest Camp - Bwindi",
    location: "Bwindi · Secteur de Buhoma",
    category: "Camp de forêt luxe",
    rating: 0, // TODO
    reviewCount: 0, // TODO
    image:
      "/assets/images/destination/ouganda/sanctuary-gorilla-forest-camp.jpg",
    gallery: [
      "/assets/images/destination/ouganda/sanctuary-gorilla-forest-camp.jpg",
      "/assets/images/destination/ouganda/bwindi.jpg",
    ],
    text: "Tentes de luxe nichées dans la forêt, à proximité du point de départ des treks gorilles de Buhoma. Une base immersive pour vivre l'ambiance unique de la forêt impénétrable de Bwindi.",
    awards: ["Forêt de Bwindi", "Trek gorille"],
    priceRange: "€€€€",
    features: ["Gorilles", "Forêt", "Spa"],
  },
  {
    title: "Clouds Mountain Gorilla Lodge",
    subtitle: "Clouds Mountain Gorilla Lodge - Nkuringo",
    location: "Bwindi · Secteur de Nkuringo",
    category: "Lodge panoramique de montagne",
    rating: 0, // TODO
    reviewCount: 0, // TODO
    image:
      "/assets/images/destination/ouganda/clouds-mountain-gorilla-lodge.jpg",
    gallery: [
      "/assets/images/destination/ouganda/clouds-mountain-gorilla-lodge.jpg",
      "/assets/images/destination/ouganda/gorilles-chimpanzes.jpg",
    ],
    text: "Perché sur une crête, ce lodge offre des vues spectaculaires sur la forêt de Bwindi et sur les volcans Virunga, à proximité de l'un des secteurs de trek les plus sauvages du parc.",
    awards: ["Vue volcans", "Trek gorille"],
    priceRange: "€€€€",
    features: ["Vues panoramiques", "Gorilles", "Randonnée"],
  },
  {
    title: "Kyaninga Lodge",
    subtitle: "Kyaninga Lodge - Fort Portal",
    location: "Région de Kibale · Lac de cratère Kyaninga",
    category: "Lodge de charme sur lac de cratère",
    rating: 0, // TODO
    reviewCount: 0, // TODO
    image: "/assets/images/destination/ouganda/kyaninga-lodge.jpg",
    gallery: [
      "/assets/images/destination/ouganda/kyaninga-lodge.jpg",
      "/assets/images/destination/ouganda/kibale.jpg",
    ],
    text: "Installé au bord d'un lac de cratère près de Fort Portal, ce lodge sert de base idéale pour le trek des chimpanzés à Kibale, avec vues sur les monts Rwenzori par temps clair.",
    awards: ["Lac de cratère", "Chimpanzés"],
    priceRange: "€€€",
    features: ["Chimpanzés", "Lac", "Vues Rwenzori"],
  },
  {
    title: "Mweya Safari Lodge",
    subtitle: "Mweya Safari Lodge - Queen Elizabeth",
    location: "Queen Elizabeth · Péninsule de Mweya",
    category: "Lodge safari historique",
    rating: 0, // TODO
    reviewCount: 0, // TODO
    image: "/assets/images/destination/ouganda/mweya-safari-lodge.jpg",
    gallery: [
      "/assets/images/destination/ouganda/mweya-safari-lodge.jpg",
      "/assets/images/destination/ouganda/queen-elizabeth.jpg",
    ],
    text: "Perché sur une péninsule entre le lac Édouard et le canal de Kazinga, Mweya est une base idéale pour les croisières et safaris du parc Queen Elizabeth, avec une vue spectaculaire sur le canal.",
    awards: ["Vue sur le canal", "Safari"],
    priceRange: "€€€",
    features: ["Canal de Kazinga", "Safari 4x4", "Piscine"],
  },
  {
    title: "Paraa Safari Lodge",
    subtitle: "Paraa Safari Lodge - Murchison Falls",
    location: "Murchison Falls · Rive du Nil",
    category: "Lodge sur le Nil",
    rating: 0, // TODO
    reviewCount: 0, // TODO
    image: "/assets/images/destination/ouganda/paraa-safari-lodge.jpg",
    gallery: [
      "/assets/images/destination/ouganda/paraa-safari-lodge.jpg",
      "/assets/images/destination/ouganda/murchison-falls.jpg",
    ],
    text: "Situé au bord du Nil, au cœur du parc de Murchison Falls, ce lodge est proche des départs de croisières vers les chutes et des principales pistes de safari.",
    awards: ["Vue sur le Nil", "Croisières"],
    priceRange: "€€€",
    features: ["Croisière sur le Nil", "Safari 4x4", "Piscine"],
  },
];

export const seasons = [
  {
    period: "Décembre - Février",
    title: "Première saison sèche",
    text: "Les pistes sèchent et les treks deviennent plus confortables. Les safaris en savane profitent de journées dégagées. Les fêtes de fin d'année remplissent vite les lodges et les permis.",
    tags: ["Trek gorille", "Safari", "Randonnée"],
  },
  {
    period: "Mars - Mai",
    title: "Grandes pluies",
    text: "Les forêts sont luxuriantes, mais les sentiers sont boueux et les routes parfois difficiles. Les treks restent possibles, plus exigeants, avec des tarifs d'hébergement plus bas.",
    tags: ["Nature luxuriante", "Tarifs réduits"],
  },
  {
    period: "Juin - Septembre",
    title: "Grande saison sèche",
    text: "La meilleure période pour visiter l'Ouganda : sentiers plus secs pour les treks de gorilles et de chimpanzés, et faune rassemblée autour des points d'eau lors des safaris en savane.",
    tags: ["Trek gorille", "Safari en savane", "Chimpanzés"],
    featured: true,
  },
  {
    period: "Octobre - Novembre",
    title: "Petites pluies",
    text: "Les averses sont plus courtes que celles du printemps, avec des paysages verdoyants et une fréquentation plus basse. Une période idéale pour les voyageurs flexibles et les photographes.",
    tags: ["Photographie", "Observation des oiseaux"],
  },
];

export const seasonStats = [
  { value: "28°C", label: "Première saison sèche" },
  { value: "26°C", label: "Grandes pluies" },
  { value: "Juin-Sept.", label: "Grande saison sèche" },
  { value: "Toute l'année", label: "Trek gorille" },
  { value: "EAT", label: "GMT+3" },
];

export const faqs = [
  {
    question: "Quelle est la meilleure période pour voir les gorilles ?",
    answer:
      "Les gorilles se rencontrent toute l'année. Les deux saisons sèches, de juin à septembre et de décembre à février, offrent des sentiers moins glissants et des conditions plus confortables. Pendant les pluies, les treks restent possibles mais plus exigeants.",
  },
  {
    question: "Faut-il réserver un permis pour les gorilles ?",
    answer:
      "Oui. Le nombre de permis est strictement limité chaque jour. Nous recommandons de les réserver plusieurs mois à l'avance, surtout pour la haute saison. Leur tarif évolue : nous confirmons le montant en vigueur lors de l'établissement de votre devis.",
  },
  {
    question: "Comment se rendre en Ouganda depuis l'Europe ?",
    answer:
      "L'aéroport international est celui d'Entebbe, près de Kampala. Selon les compagnies, les vols se font en direct ou avec une escale en Europe, au Moyen-Orient ou en Afrique de l'Est. Les distances sur place peuvent être longues : certains trajets se font en véhicule, d'autres en petits avions.",
  },
  {
    question: "Quel est l'âge minimum pour un trek de gorilles ?",
    answer:
      "L'âge minimum est de 15 ans pour le trek des gorilles. Une bonne condition physique est recommandée : les marches durent de 1 à plusieurs heures sur des sentiers parfois raides et glissants. Des porteurs peuvent être engagés sur place.",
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
