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
    title: "Parc national des Volcans",
    slug: "parc-national-des-volcans",
    badge: "Expérience ultime",
    location: "Nord-Ouest · Massif des Virunga",
    image: "/assets/images/destination/rwanda/volcanoes-national-park.jpg",
    text: "Le parc national des Volcans est le site de trek gorille le plus accessible et le mieux géré au monde. Huit familles de gorilles habituées à la présence humaine peuvent être visitées quotidiennement, offrant l'une des expériences animalières les plus marquantes d'Afrique.",
    experiences:
      "Trek gorille, Observation des gorilles dorés, Randonnée au mont Bisoke, Découverte des volcans.",
  },
  {
    title: "Parc national de l'Akagera",
    slug: "parc-national-akagera",
    badge: "Big Five",
    location: "Est du Rwanda",
    image: "/assets/images/destination/rwanda/akagera.jpg",
    text: "Grâce à un remarquable programme de restauration mené avec African Parks, l'Akagera est redevenu un véritable parc Big Five où lions, rhinocéros, éléphants, léopards et buffles évoluent dans un environnement préservé.",
    experiences:
      "Safari en 4x4, Safari en bateau sur le lac Ihema, Observation des rhinocéros, Birdwatching.",
  },
  {
    title: "Forêt de Nyungwe",
    slug: "foret-de-nyungwe",
    badge: "Primates",
    location: "Sud-Ouest du Rwanda",
    image: "/assets/images/destination/rwanda/nyungwe.jpg",
    text: "L'une des plus anciennes forêts tropicales d'Afrique, Nyungwe abrite treize espèces de primates, des centaines d'espèces d'oiseaux et le célèbre canopy walk suspendu au-dessus de la canopée.",
    experiences:
      "Trek des chimpanzés, Canopy walk, Observation des colobes, Randonnées en forêt.",
  },
  {
    title: "Lac Kivu",
    slug: "lac-kivu",
    badge: "Détente",
    location: "Ouest · Frontière RDC",
    image: "/assets/images/destination/rwanda/lake-kivu.jpg",
    text: "Entouré de collines verdoyantes, le lac Kivu est l'endroit idéal pour se détendre après un trek gorille. Ses plages, ses villages de pêcheurs et ses panoramas volcaniques en font une étape incontournable.",
    experiences:
      "Kayak, Croisière au coucher du soleil, Randonnée, Découverte des villages, Baignade.",
  },
  {
    title: "Kigali",
    slug: "kigali",
    badge: "Capitale moderne",
    location: "Centre du Rwanda",
    image: "/assets/images/destination/rwanda/kigali.jpg",
    text: "Réputée comme l'une des villes les plus propres et les plus sûres d'Afrique, Kigali séduit par ses collines verdoyantes, ses restaurants, ses musées et son mémorial du Génocide, incontournable pour comprendre l'histoire du pays.",
    experiences:
      "Visite du Kigali Genocide Memorial, Gastronomie, Marchés locaux, Galeries d'art, Cafés.",
  },
  {
    title: "Lac Burera & Ruhondo",
    slug: "lacs-burera-et-ruhondo",
    badge: "Paysages volcaniques",
    location: "Nord · Région des Virunga",
    image: "/assets/images/destination/rwanda/lake-burera.jpg",
    text: "Au pied des volcans des Virunga, les lacs Burera et Ruhondo offrent des paysages spectaculaires entre collines verdoyantes, îlots et villages ruraux. Un véritable havre de paix encore préservé du tourisme de masse.",
    experiences:
      "Balade en bateau, Randonnée, Photographie, Découverte des villages, Observation des oiseaux.",
  },
];

export const uniqueness = [
  {
    title: "Trek gorille — Parc des Volcans",
    icon: Footprints,
    iconBgColor: "bg-orange-600",
    iconHoverBgColor: "group-hover:bg-orange-600",
    iconColor: "text-orange-600",
    iconHoverColor: "group-hover:text-white",
    borderColor: "from-orange-600/0 via-orange-600 to-orange-600/0",
    text: "Une heure en compagnie d'une famille de gorilles dans son habitat naturel. Une rencontre exceptionnelle qui contribue directement à la protection de cette espèce emblématique.",
    tags: ["Parc des Volcans", "Toute l'année"],
  },
  {
    title: "Canopy walk suspendu à Nyungwe",
    icon: SunMedium,
    iconBgColor: "bg-indigo-600",
    iconHoverBgColor: "group-hover:bg-indigo-600",
    iconColor: "text-indigo-600",
    iconHoverColor: "group-hover:text-white",
    borderColor: "from-indigo-600/0 via-indigo-600 to-indigo-600/0",
    text: "Traversez une passerelle suspendue à près de 70 mètres au-dessus de la forêt tropicale et profitez d'un point de vue unique sur la canopée, au milieu des cris des colobes et des oiseaux des montagnes.",
    tags: ["Nyungwe", "Toute l'année"],
  },
  {
    title: "Safari Big Five à l'Akagera",
    icon: Leaf,
    iconBgColor: "bg-amber-700",
    iconHoverBgColor: "group-hover:bg-amber-700",
    iconColor: "text-amber-700",
    iconHoverColor: "group-hover:text-white",
    borderColor: "from-amber-700/0 via-amber-700 to-amber-700/0",
    text: "Découvrez les cinq grands mammifères d'Afrique dans un parc devenu une référence mondiale en matière de conservation et de réintroduction de la faune.",
    tags: ["Akagera", "Toute l'année"],
  },
  {
    title: "Coucher de soleil face au Nyiragongo",
    icon: Star,
    iconBgColor: "bg-cyan-600",
    iconHoverBgColor: "group-hover:bg-cyan-600",
    iconColor: "text-cyan-600",
    iconHoverColor: "group-hover:text-white",
    borderColor: "from-cyan-600/0 via-cyan-600 to-cyan-600/0",
    text: "Depuis les rives du lac Kivu, admirez le soleil disparaître derrière les montagnes tandis que le volcan Nyiragongo se dessine à l'horizon. Un spectacle inoubliable.",
    tags: ["Lac Kivu", "Toute l'année"],
  },
];

export const chooseReasons = [
  {
    title: "Gorilles de montagne face à face",
    icon: Footprints,
    iconBgColor: "bg-teal-600",
    iconHoverBgClass: "group-hover:bg-teal-600",
    iconColor: "text-teal-600",
    iconHoverColor: "group-hover:text-white",
    borderColor: "from-teal-600/0 via-teal-600 to-teal-600/0",
    text: "Environ la moitié des gorilles de montagne restants vit dans le massif des Virunga, à cheval sur le Rwanda, l'Ouganda et la RDC. Le parc des Volcans offre les conditions les meilleures pour les observer — bien encadré, très sûr, et d'une intensité émotionnelle inégalée.",
  },
  {
    title: "L'Akagera : le retour des grands prédateurs",
    icon: Leaf,
    iconBgColor: "bg-amber-600",
    iconHoverBgClass: "group-hover:bg-amber-600",
    iconColor: "text-amber-600",
    iconHoverColor: "group-hover:text-white",
    borderColor: "from-amber-600/0 via-amber-600 to-amber-600/0",
    text: "Grâce à un partenariat entre le Rwanda et African Parks, l'Akagera a retrouvé ses lions (2015) et ses rhinocéros noirs (2017) — un exemple de restauration écologique parmi les plus réussis du continent.",
  },
  {
    title: "Kigali, une porte d'entrée africaine unique",
    icon: Users,
    iconBgColor: "bg-rose-600",
    iconHoverBgClass: "group-hover:bg-rose-600",
    iconColor: "text-rose-600",
    iconHoverColor: "group-hover:text-white",
    borderColor: "from-rose-600/0 via-rose-600 to-rose-600/0",
    text: "Propre, sûre, bien connectée et dotée d'une scène gastronomique et culturelle en plein essor, Kigali est une étape à part entière — pas seulement un transit avant les gorilles.",
  },
  {
    title: "Le lac Kivu, l'autre Rwanda",
    icon: SunMedium,
    iconBgColor: "bg-emerald-600",
    iconHoverBgClass: "group-hover:bg-emerald-600",
    iconColor: "text-emerald-600",
    iconHoverColor: "group-hover:text-white",
    borderColor: "from-emerald-600/0 via-emerald-600 to-emerald-600/0",
    text: "À l'ouest, le lac Kivu offre un contrepoint lacustre et montagnard au safari — villages de pêcheurs, collines en terrasses, routes panoramiques et lodges avec vue directe sur le volcan Nyiragongo en RDC.",
  },
];

export const circuits = [
  {
    title: "Gorilles & Volcans",
    badge: "Best-seller",
    duration: "5 jours",
    image: "/assets/images/destination/rwanda/gorilles-volcans.jpg",
    region: "Kigali · Parc des Volcans · Lac Kivu",
    text: "Le circuit incontournable du Rwanda : découverte de Kigali, deux treks gorille dans le parc des Volcans, puis détente sur les rives du lac Kivu.",
    price: "4 490 €",
  },
  {
    title: "Primates du Rwanda",
    badge: "Primates",
    duration: "8 jours",
    image: "/assets/images/destination/rwanda/primates-rwanda.jpg",
    region: "Volcans · Nyungwe · Lac Kivu",
    text: "Un itinéraire consacré aux primates : gorilles de montagne, chimpanzés, canopy walk et observation des gorilles dorés.",
    price: "6 290 €",
  },
  {
    title: "Grand Tour Rwanda",
    badge: "Complet",
    duration: "10 jours",
    image: "/assets/images/destination/rwanda/grand-tour-rwanda.jpg",
    region: "Kigali · Volcans · Nyungwe · Akagera · Lac Kivu",
    text: "Le voyage le plus complet pour découvrir toutes les facettes du Rwanda : gorilles, chimpanzés, safari Big Five, forêts tropicales et paysages lacustres.",
    price: "7 890 €",
  },
  {
    title: "Rwanda & Ouganda",
    badge: "Combiné",
    duration: "12 jours",
    image: "/assets/images/destination/rwanda/rwanda-ouganda.jpg",
    region: "Volcans · Bwindi · Queen Elizabeth",
    text: "Un itinéraire exceptionnel reliant les gorilles des Virunga aux gorilles de Bwindi, complété par un safari dans le parc national Queen Elizabeth.",
    price: "8 490 €",
  },
];

export const entryConditions = [
  {
    icon: Users,
    title: "Passeport & visa",
    text: textWithLink(
      "Visa à l'arrivée ou en ligne sur ",
      { href: "https://irembo.gov.rw", label: "irembo.gov.rw" },
      " (e-visa recommandé) pour les ressortissants UE. Séjour jusqu'à 30 jours, renouvelable. Passeport valable 6 mois, deux pages vierges. Formalités parmi les plus simples d'Afrique.",
    ),
    iconBg: "bg-blue-500/15",
    iconColor: "text-blue-400",
    iconRing: "ring-blue-500/30",
  },
  {
    icon: Syringe,
    title: "Santé & vaccinations",
    text: "Fièvre jaune obligatoire depuis un pays endémique. Vaccins conseillés : hépatite A/B, typhoïde, tétanos, méningite. Antipaludéens recommandés pour l'Akagera ; risque faible à Kigali et dans les Volcans (altitude). Trek gorille interdit en cas de symptômes grippaux.",
    iconBg: "bg-emerald-500/15",
    iconColor: "text-emerald-400",
    iconRing: "ring-emerald-500/30",
  },
  {
    icon: ShieldCheck,
    title: "Assurance voyage",
    text: "Assurance multirisques avec rapatriement médical recommandée. Couvrez le trek gorille (forêt d'altitude, terrain accidenté), le canopy walk à Nyungwe et les safaris à l'Akagera. Kigali dispose d'hôpitaux bien équipés ; les risques sont liés aux activités outdoor, non à la sécurité.",
    iconBg: "bg-purple-500/15",
    iconColor: "text-purple-400",
    iconRing: "ring-purple-500/30",
  },
  {
    icon: Wallet,
    title: "Monnaie & budget",
    text: "Franc rwandais (RWF) ; USD et euro acceptés dans la plupart des lodges. Permis gorille : 1 500 $ / personne, réglé séparément en USD via le RDB. Hors permis, budget : 300 € à 1 000 €+ / jour pour les lodges des Volcans.",
    iconBg: "bg-amber-500/15",
    iconColor: "text-amber-400",
    iconRing: "ring-amber-500/30",
  },
  {
    icon: Car,
    title: "Déplacements & transferts",
    text: "Conduite à droite, permis européen accepté. Routes parmi les mieux entretenues d'Afrique de l'Est : 2h30 Kigali → Volcans, 4-5h → Nyungwe, 2h30 → Akagera. Transferts hélicoptère disponibles pour les lodges haut de gamme. 4x4 recommandé mais non indispensable.",
    iconBg: "bg-rose-500/15",
    iconColor: "text-rose-400",
    iconRing: "ring-rose-500/30",
  },
  {
    icon: SunMedium,
    title: "Meilleure période",
    text: "Trek gorille possible toute l'année. Meilleures conditions : juin-septembre (grande saison sèche) et décembre-février (petite saison sèche). Saison des pluies (mars-mai) plus physique mais forêt spectaculaire. Permis gorille à réserver plusieurs mois à l'avance en haute saison.",
    iconBg: "bg-orange-500/15",
    iconColor: "text-orange-400",
    iconRing: "ring-orange-500/30",
  },
];

export const accommodations = [
  {
    title: "&Beyond Sossusvlei Desert Lodge",
    subtitle: "&Beyond Sossusvlei Desert Lodge",
    location: "NamibRand · Désert du Namib",
    category: "Lodge de luxe exclusif",
    rating: 4.9,
    reviewCount: 286,
    image: "/assets/images/destination/namibia/andbeyond-sossusvlei-camp.jpg",
    gallery: [
      "/assets/images/destination/namibia/heroImg1.jpg",
      "/assets/images/destination/namibia/heroImg2.jpg",
    ],
    text: "Dans la réserve NamibRand, ce lodge d'exception offre 10 suites ouvertes sur le désert, avec safaris aux dunes, excursions à Sossusvlei et observation des étoiles.",
    awards: ["Lodge de luxe exclusif", "Ciel étoilé"],
    priceRange: "€€€€",
    features: ["Suites panoramiques", "Astronomie", "Excursions Sossusvlei"],
  },
  {
    title: "Onguma Bush Camp",
    subtitle: "Onguma Bush Camp — Etosha Est",
    location: "Etosha Est · Onguma Game Reserve",
    category: "Camp de brousse exclusif",
    rating: 4.7,
    reviewCount: 341,
    image: "/assets/images/destination/namibia/etosha-camp.jpg",
    gallery: [
      "/assets/images/destination/namibia/heroImg2.jpg",
      "/assets/images/destination/namibia/heroImg1.jpg",
    ],
    text: "À la porte est d'Etosha, ce camp sur la réserve privée Onguma propose des safaris intimistes, une piscine face à la plaine et un point d'eau privé.",
    awards: ["Etosha Est", "Point d'eau privé"],
    priceRange: "€€€",
    features: ["Piscine", "Safari privé", "Observation nocturne"],
  },
  {
    title: "Hoanib Skeleton Coast Camp",
    subtitle: "Hoanib Skeleton Coast Camp",
    location: "Côte des Squelettes · Palmwag",
    category: "Camp ultra-exclusif fly-in",
    rating: 4.9,
    reviewCount: 164,
    image: "/assets/images/destination/namibia/skeleton-coast-camp.jpg",
    gallery: [
      "/assets/images/destination/namibia/heroImg1.jpg",
      "/assets/images/destination/namibia/heroImg2.jpg",
    ],
    text: "Accessible en avion charter, ce camp isolé entre désert et Côte des Squelettes permet d'observer rhinocéros noirs, lions côtiers et éléphants du désert.",
    awards: ["Fly-in", "Isolement total"],
    priceRange: "€€€€",
    features: ["Avion charter", "Faune du désert", "Côte des Squelettes"],
  },
  {
    title: "Okonjima Plains Camp",
    subtitle: "Okonjima Plains Camp — AfriCat",
    location: "Otjozondjupa · Fondation AfriCat",
    category: "Camp de conservation",
    rating: 4.8,
    reviewCount: 298,
    image: "/assets/images/destination/namibia/okonjima-bush-camp.jpg",
    gallery: [
      "/assets/images/destination/namibia/heroImg2.jpg",
      "/assets/images/destination/namibia/heroImg1.jpg",
    ],
    text: "Camp emblématique de la Fondation AfriCat, Okonjima propose des safaris privés pour observer guépards et léopards, avec une forte dimension conservation.",
    awards: ["Conservation", "Grands félins"],
    priceRange: "€€€",
    features: ["AfriCat", "Guépards", "Léopards"],
  },
  {
    title: "Desert Homestead & Horse Trails",
    subtitle: "Desert Homestead & Horse Trails",
    location: "Namib · Vallée de la Tsauchab",
    category: "Lodge de charme",
    rating: 4.6,
    reviewCount: 214,
    image: "/assets/images/destination/namibia/homestead-camp.jpg",
    gallery: [
      "/assets/images/destination/namibia/heroImg1.jpg",
      "/assets/images/destination/namibia/heroImg2.jpg",
    ],
    text: "Face au désert du Namib, ce lodge discret est idéal pour les randonneurs et cavaliers, avec des sorties à cheval au lever du soleil près de Sossusvlei.",
    awards: ["Cheval", "Lodge de charme"],
    priceRange: "€€",
    features: ["Trails à cheval", "Randonnée", "Sossusvlei"],
  },
  {
    title: "Damaraland Camp",
    subtitle: "Damaraland Camp — Wilderness Safaris",
    location: "Damaraland · Torra Conservancy",
    category: "Camp éco-communautaire",
    rating: 4.8,
    reviewCount: 187,
    image: "/assets/images/destination/namibia/damaraland-camp.jpg",
    gallery: [
      "/assets/images/destination/namibia/heroImg2.jpg",
      "/assets/images/destination/namibia/heroImg1.jpg",
    ],
    text: "Pionnier du tourisme responsable, Damaraland Camp donne accès aux rhinocéros noirs et éléphants du désert dans les paysages ocres de la conservancy Torra.",
    awards: ["Éco-communautaire", "Torra Conservancy"],
    priceRange: "€€€€",
    features: ["Rhinos noirs", "Éléphants du désert", "Communauté locale"],
  },
];

export const seasons = [
  {
    period: "Décembre - Février",
    title: "Petite saison sèche",
    text: "Les sentiers sont relativement secs, facilitant les treks gorilles et chimpanzés. Les paysages restent très verts et les conditions sont idéales pour explorer le pays.",
    tags: ["Trek gorille", "Safari", "Randonnée"],
  },
  {
    period: "Mars - Mai",
    title: "Grande saison des pluies",
    text: "Les forêts deviennent particulièrement luxuriantes et les paysages sont magnifiques. Les sentiers peuvent toutefois être boueux, rendant les treks plus exigeants.",
    tags: ["Nature luxuriante", "Tarifs réduits"],
  },
  {
    period: "Juin - Septembre",
    title: "Grande saison sèche",
    text: "La meilleure période pour visiter le Rwanda. Les treks gorilles sont plus accessibles, les pistes sont sèches et les safaris dans l'Akagera offrent d'excellentes observations.",
    tags: ["Trek gorille", "Safari Big Five", "Canopy walk"],
    featured: true,
  },
  {
    period: "Octobre - Novembre",
    title: "Petite saison des pluies",
    text: "Les pluies sont généralement courtes et alternent avec de belles éclaircies. C'est une période idéale pour les photographes et les amateurs d'ornithologie.",
    tags: ["Photographie", "Observation des oiseaux"],
  },
];

export const seasonStats = [
  { value: "26°C", label: "Petite saison sèche" },
  { value: "24°C", label: "Grande saison des pluies" },
  { value: "Juin-Sept.", label: "Grande saison sèche" },
  { value: "Toute l'année", label: "Trek gorille" },
  { value: "CAT", label: "GMT+2" },
];

export const faqs = [
  {
    question: "Le Rwanda est-il un pays sûr ?",
    answer:
      "Oui. Le Rwanda est considéré comme l'un des pays les plus sûrs, les plus propres et les mieux organisés d'Afrique. Les infrastructures touristiques sont excellentes et les déplacements s'effectuent dans de très bonnes conditions.",
  },
  {
    question: "Peut-on combiner le Rwanda avec d'autres pays ?",
    answer: `Oui, les circuits les plus populaires sont :

• Rwanda + Ouganda (gorilles des Virunga et de Bwindi)
• Rwanda + Tanzanie (gorilles et Serengeti)
• Rwanda + Kenya (gorilles et Masai Mara)
• Rwanda + RDC (Virunga et Nyiragongo)

Suntrail organise ces itinéraires combinés avec une logistique parfaitement coordonnée et des hébergements de qualité.`,
  },
  {
    question: "Le trek gorille est-il difficile ?",
    answer:
      "Le niveau de difficulté varie selon la localisation de la famille de gorilles. La randonnée peut durer entre 1 et 6 heures sur des sentiers parfois escarpés. Une bonne condition physique est recommandée, mais les guides adaptent le rythme à chaque groupe.",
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
