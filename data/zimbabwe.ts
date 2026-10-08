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

export const info = [
  { label: "Superficie", value: "581 730 kmÂ²" },
  { label: "Population", value: "â‰ˆ 2,7 millions" },
  { label: "Animal emblÃ©matique", value: "Ã‰lÃ©phant d'Afrique" },
  { label: "Territoire protÃ©gÃ©", value: "â‰ˆ 38 %" },
];

export const sites = [
  {
    title: "Chutes Victoria (côté zimbabwéen)",
    slug: "chutes-victoria-zimbabwe",
    badge: "Chutes emblématiques",
    location: "Victoria Falls Town · Frontière Zambie",
    image: "/assets/images/destination/zimbabwe/victoria-falls.jpg",
    text: "Le côté zimbabwéen des chutes Victoria permet une vue panoramique sur l'ensemble du rideau d'eau — plus de 1,7 km de largeur. Le village de Victoria Falls Town offre toutes les facilités et un accès direct aux activités : rafting, vol en hélicoptère et découverte du pont historique.",
    experiences:
      "Visite des chutes, Vol en hélicoptère, Rafting dans les gorges, Bungee jump, Croisière au coucher du soleil, Promenade sur le pont colonial.",
  },
  {
    title: "Hwange National Park",
    slug: "hwange-national-park",
    badge: "Éléphants & Big Five",
    location: "Nord-Ouest · Désert du Kalahari",
    image: "/assets/images/destination/zimbabwe/hwange.jpg",
    text: "Hwange est le plus grand parc national du Zimbabwe et l'une des destinations phares pour observer les éléphants. Les points d'eau artificiels permanents attirent une concentration exceptionnelle de faune pendant la saison sèche, notamment des lions, des lycaons et des buffles.",
    experiences:
      "Safari en 4x4, Safari à pied, Affût aux points d'eau, Safari de nuit, Observation des lycaons.",
  },
  {
    title: "Mana Pools",
    slug: "mana-pools",
    badge: "Safari à pied libre",
    location: "Nord · Rive du Zambèze · Frontière Zambie",
    image: "/assets/images/destination/zimbabwe/mana-pools.jpg",
    text: "Classé au patrimoine mondial de l'UNESCO, Mana Pools est le territoire du safari à pied libre — une rareté absolue en Afrique. Les visiteurs peuvent se déplacer sans guide obligatoire parmi les troupeaux d'éléphants et de buffles qui fréquentent les plaines alluviales du Zambèze.",
    experiences:
      "Safari à pied libre, Safari en canoë, Photographie animalière, Observation depuis les arbres de mana.",
  },
  {
    title: "Matobo Hills",
    slug: "matobo-hills",
    badge: "Léopards & Rhinocéros",
    location: "Sud · Bulawayo · UNESCO",
    image: "/assets/images/destination/zimbabwe/matobo-hills.jpg",
    text: "Les Matobo Hills sont un paysage millénaire de kopjes granitiques, abritant la plus forte densité de léopards du Zimbabwe ainsi qu'un remarquable programme de réintroduction des rhinocéros. Le site conserve également des milliers de peintures rupestres San et la tombe de Cecil Rhodes.",
    experiences:
      "Rhino tracking à pied, Observation des léopards, Découverte des peintures rupestres, Randonnée guidée dans les kopjes.",
  },
  {
    title: "Lake Kariba",
    slug: "lake-kariba",
    badge: "Croisières & Nature",
    location: "Nord-Ouest · Frontière Zambie",
    image: "/assets/images/destination/zimbabwe/lake-kariba.jpg",
    text: "Lac artificiel parmi les plus grands au monde, le lac Kariba est une destination emblématique pour les safaris en bateau et les croisières au coucher du soleil. Ses rives sauvages attirent éléphants, hippopotames, crocodiles et une multitude d'oiseaux aquatiques, tandis que les célèbres houseboats offrent une expérience unique au cœur de la nature.",
    experiences:
      "Croisière au coucher du soleil, Safari en bateau, Pêche au poisson-tigre, Observation des hippopotames et crocodiles, Séjour en houseboat.",
  },
  {
    title: "Gonarezhou National Park",
    slug: "gonarezhou-national-park",
    badge: "Nature sauvage",
    location: "Sud-Est · Great Limpopo Transfrontier Park",
    image: "/assets/images/destination/zimbabwe/gonarezhou.jpg",
    text: "Moins fréquenté que Hwange ou Mana Pools, Gonarezhou est l'un des derniers grands espaces sauvages d'Afrique australe. Réputé pour les impressionnantes falaises rouges de Chilojo Cliffs, ses vastes paysages et ses importantes populations d'éléphants, il offre une expérience de safari authentique, loin des foules.",
    experiences:
      "Safari en 4x4, Observation des éléphants, Découverte des Chilojo Cliffs, Observation des oiseaux, Photographie de paysages.",
  },
];

export const uniqueness = [
  {
    title: "Safari à pied libre à Mana Pools",
    icon: Footprints,
    iconBgColor: "bg-orange-600",
    iconHoverBgColor: "group-hover:bg-orange-600",
    iconColor: "text-orange-600",
    iconHoverColor: "group-hover:text-white",
    borderColor: "from-orange-600/0 via-orange-600 to-orange-600/0",
    text: "L'un des rares endroits au monde où vous pouvez marcher seul parmi les éléphants. Une expérience d'une intensité rare sur les rives du Zambèze.",
    tags: ["Mana Pools", "Saison sèche"],
  },
  {
    title: "Rhino tracking à Matobo",
    icon: ShieldCheck,
    iconBgColor: "bg-indigo-600",
    iconHoverBgColor: "group-hover:bg-indigo-600",
    iconColor: "text-indigo-600",
    iconHoverColor: "group-hover:text-white",
    borderColor: "from-indigo-600/0 via-indigo-600 to-indigo-600/0",
    text: "Suivez les rhinocéros blancs à pied dans les kopjes granitiques, accompagné d'un guide spécialisé. Une rencontre à moins de 20 mètres est parfois possible.",
    tags: ["Matobo Hills", "Toute l'année"],
  },
  {
    title: "Affût aux points d'eau de Hwange",
    icon: Camera,
    iconBgColor: "bg-amber-700",
    iconHoverBgColor: "group-hover:bg-amber-700",
    iconColor: "text-amber-700",
    iconHoverColor: "group-hover:text-white",
    borderColor: "from-amber-700/0 via-amber-700 to-amber-700/0",
    text: "Les hides souterrains permettent d'observer des troupeaux d'éléphants à quelques mètres seulement, notamment au crépuscule et durant la nuit.",
    tags: ["Hwange", "Juillet à octobre"],
  },
  {
    title: "Activités extrêmes aux chutes Victoria",
    icon: Plane,
    iconBgColor: "bg-cyan-600",
    iconHoverBgColor: "group-hover:bg-cyan-600",
    iconColor: "text-cyan-600",
    iconHoverColor: "group-hover:text-white",
    borderColor: "from-cyan-600/0 via-cyan-600 to-cyan-600/0",
    text: "Bungee jump depuis le pont colonial, rafting de classe V dans les gorges du Zambèze ou baignade dans le Devil's Pool au bord du précipice.",
    tags: ["Victoria Falls", "Toute l'année"],
  },
];

export const chooseReasons = [
  {
    title: "La plus grande population d'éléphants",
    icon: Camera,
    iconBgColor: "bg-teal-600",
    iconHoverBgClass: "group-hover:bg-teal-600",
    iconColor: "text-teal-600",
    iconHoverColor: "group-hover:text-white",
    borderColor: "from-teal-600/0 via-teal-600 to-teal-600/0",
    text: "Hwange National Park abrite plus de 40 000 éléphants, la plus grande concentration sauvage au monde, ainsi que les Big Five, les lions, les lycaons et les guépards.",
  },
  {
    title: "Mana Pools, safari sans limites",
    icon: Footprints,
    iconBgColor: "bg-amber-600",
    iconHoverBgClass: "group-hover:bg-amber-600",
    iconColor: "text-amber-600",
    iconHoverColor: "group-hover:text-white",
    borderColor: "from-amber-600/0 via-amber-600 to-amber-600/0",
    text: "Seul parc d'Afrique australe où les marcheurs peuvent se déplacer librement parmi la faune, Mana Pools offre une immersion totale sur les rives du Zambèze.",
  },
  {
    title: "Matobo : rochers, léopards et rhinocéros",
    icon: Star,
    iconBgColor: "bg-rose-600",
    iconHoverBgClass: "group-hover:bg-rose-600",
    iconColor: "text-rose-600",
    iconHoverColor: "group-hover:text-white",
    borderColor: "from-rose-600/0 via-rose-600 to-rose-600/0",
    text: "Les Matobo Hills combinent paysages granitiques spectaculaires, la plus forte densité de léopards du Zimbabwe et l'un des meilleurs programmes de conservation des rhinocéros d'Afrique.",
  },
  {
    title: "Victoria Falls côté zimbabwéen",
    icon: Leaf,
    iconBgColor: "bg-emerald-600",
    iconHoverBgClass: "group-hover:bg-emerald-600",
    iconColor: "text-emerald-600",
    iconHoverColor: "group-hover:text-white",
    borderColor: "from-emerald-600/0 via-emerald-600 to-emerald-600/0",
    text: "Le côté zimbabwéen offre les vues panoramiques les plus complètes sur les chutes Victoria, accessibles en quelques minutes à pied depuis Victoria Falls Town, avec toutes les activités associées.",
  },
];

export const circuits = [
  {
    title: "Hwange & Mana Pools",
    badge: "Best-seller",
    duration: "10 jours",
    image: "/assets/images/destination/botswana/chobe_circuit.jpg",
    region: "Nord et Nord-Ouest du Zimbabwe",
    text: "Le grand classique zimbabwéen : éléphants de Hwange puis safaris à pied libres sur les rives du Zambèze à Mana Pools.",
    price: "3 490 €",
  },
  {
    title: "Matobo & Chutes Victoria",
    badge: "Culture & Nature",
    duration: "7 jours",
    image: "/assets/images/destination/zambia/victoria-falls.jpg",
    region: "Sud du Zimbabwe",
    text: "Rhino tracking dans les kopjes de Matobo, puis une étape aux chutes Victoria pour les activités et le coucher de soleil sur le fleuve.",
    price: "2 890 €",
  },
  {
    title: "Grand Tour Zimbabwe",
    badge: "Complet",
    duration: "14 jours",
    image: "/assets/images/destination/zambia/victoria-falls-2.jpg",
    region: "Hwange · Mana Pools · Matobo · Victoria Falls",
    text: "Le Zimbabwe dans toute sa diversité : éléphants, safari à pied libre, rhino tracking, peintures rupestres et le grondement des chutes.",
    price: "5 190 €",
  },
  {
    title: "Zimbabwe & Botswana",
    badge: "Combiné",
    duration: "12 jours",
    image: "/assets/images/destination/botswana/okavango.png",
    region: "Zimbabwe · Chobe · Delta de l'Okavango",
    text: "Hwange et Mana Pools combinés avec le Chobe et l'Okavango — un combiné exceptionnel pour les amateurs de grande faune sauvage.",
    price: "5 690 €",
  },
];

export const entryConditions = [
  {
    icon: Users,
    title: "Passeport & visa",
    text: "Visa on arrival (30 $) à Victoria Falls et Harare pour les ressortissants UE. Passeport valable 6 mois, deux pages vierges. KAZA Univisa (50 $) pour un combiné Zambie — idéal pour les deux faces des chutes Victoria.",
    iconBg: "bg-blue-500/15",
    iconColor: "text-blue-400",
    iconRing: "ring-blue-500/30",
  },
  {
    icon: Syringe,
    title: "Santé & vaccinations",
    text: "Fièvre jaune exigée depuis un pays endémique. Vaccins conseillés : hépatite A, typhoïde, tétanos. Antipaludéens recommandés pour Hwange et Mana Pools ; risque moindre dans les Matobo Hills et à Victoria Falls en saison sèche.",
    iconBg: "bg-emerald-500/15",
    iconColor: "text-emerald-400",
    iconRing: "ring-emerald-500/30",
  },
  {
    icon: ShieldCheck,
    title: "Assurance voyage",
    text: "Assurance multirisques avec rapatriement médical indispensable. Couvrez le bungee à Victoria Falls, le rafting en gorges (classe IV-V), le safari à pied libre à Mana Pools et les vols charter internes. Évacuation aérienne possible depuis Mana Pools.",
    iconBg: "bg-purple-500/15",
    iconColor: "text-purple-400",
    iconRing: "ring-purple-500/30",
  },
  {
    icon: Wallet,
    title: "Monnaie & budget",
    text: "L'USD est la devise de facto depuis 2009. Cartes acceptées dans les lodges ; prévoyez du cash USD pour les parcs et zones reculées. Budget : 300 € à 850 €+ / jour selon les camps.",
    iconBg: "bg-amber-500/15",
    iconColor: "text-amber-400",
    iconRing: "ring-amber-500/30",
  },
  {
    icon: Car,
    title: "Déplacements & transferts",
    text: "Conduite à gauche, permis européen accepté. Victoria Falls dessert Hwange ; Harare dessert Mana Pools. Vols charter internes entre les parcs. 4x4 recommandé pour les concessions privées. Axes Victoria Falls–Bulawayo–Harare bien entretenus.",
    iconBg: "bg-rose-500/15",
    iconColor: "text-rose-400",
    iconRing: "ring-rose-500/30",
  },
  {
    icon: SunMedium,
    title: "Meilleure période",
    text: "Mai à octobre : végétation sèche, faune concentrée, pistes praticables. Juin-août : températures idéales (15-28°C). Mana Pools ferme de novembre à avril. Les chutes Victoria sont les plus impressionnantes de mars à mai, juste après les pluies.",
    iconBg: "bg-orange-500/15",
    iconColor: "text-orange-400",
    iconRing: "ring-orange-500/30",
  },
];

export const accommodations = [
  {
    title: "Somalisa Camp",
    subtitle: "Somalisa Camp — African Bush Camps",
    location: "Parc National de Hwange",
    category: "Camp sous les étoiles",
    rating: 4.8,
    reviewCount: 178,
    image: "/assets/images/destination/zimbabwe/somalisa-camp.jpg",
    gallery: [
      "/assets/images/destination/zimbabwe/heroImg1.jpg",
      "/assets/images/destination/zimbabwe/heroImg2.jpg",
    ],
    text: "Connu pour ses safaris nocturnes et ses nuits à la belle étoile, Somalisa est idéal pour une première immersion dans le parc national de Hwange. Son point d'eau attire régulièrement les éléphants jusque devant le lodge.",
    awards: ["Safaris de nuit", "Camp sous les étoiles"],
    priceRange: "€€€€",
    features: ["Safaris de nuit", "Piscine", "Observation des éléphants"],
  },
  {
    title: "Bayete Guesthouse",
    subtitle: "Bayete Guesthouse",
    location: "Victoria Falls",
    category: "Maison d'hôtes",
    rating: 4.6,
    reviewCount: 241,
    image: "/assets/images/destination/zimbabwe/bayete-guest-house.jpg",
    gallery: [
      "/assets/images/destination/zimbabwe/heroImg2.jpg",
      "/assets/images/destination/zimbabwe/heroImg1.jpg",
    ],
    text: "Située à quelques minutes des chutes Victoria, Bagete Guesthouse offre un excellent rapport qualité-prix dans un environnement calme, idéal avant ou après un safari.",
    awards: ["Excellent rapport qualité-prix", "Victoria Falls"],
    priceRange: "€€",
    features: ["Piscine", "Petit-déjeuner", "Proche des chutes"],
  },
  {
    title: "Rhino Safari Lodge",
    subtitle: "Rhino Safari Lodge",
    location: "Lac Kariba · Parc National de Matusadona",
    category: "Lodge safari",
    rating: 4.8,
    reviewCount: 194,
    image: "/assets/images/destination/zimbabwe/rhino-safari-camp.jpg",
    gallery: [
      "/assets/images/destination/zimbabwe/heroImg1.jpg",
      "/assets/images/destination/zimbabwe/heroImg2.jpg",
    ],
    text: "Situé sur les rives du lac Kariba, Rhino Safari Lodge combine safaris terrestres et croisières sur le lac, avec une vue exceptionnelle sur les couchers de soleil africains.",
    awards: ["Lac Kariba", "Safari & croisière"],
    priceRange: "€€€",
    features: ["Safari en bateau", "Piscine", "Observation des hippopotames"],
  },
  {
    title: "Kanga Camp",
    subtitle: "Kanga Camp — Mana Pools",
    location: "Parc National de Mana Pools",
    category: "Camp de safari de luxe",
    rating: 4.9,
    reviewCount: 165,
    image: "/assets/images/destination/zimbabwe/kanga-camp.jpg",
    gallery: [
      "/assets/images/destination/zimbabwe/heroImg2.jpg",
      "/assets/images/destination/zimbabwe/heroImg1.jpg",
    ],
    text: "Au cœur de Mana Pools, Kanga Camp est réputé pour ses safaris à pied et son point d'eau naturel qui attire éléphants, buffles et antilopes directement devant le camp.",
    awards: ["Safari à pied", "Mana Pools"],
    priceRange: "€€€€",
    features: ["Safari à pied", "Point d'eau", "Camp de luxe"],
  },
  {
    title: "Nyamatusi Camp",
    subtitle: "Nyamatusi Camp",
    location: "Parc National de Mana Pools",
    category: "Camp de luxe",
    rating: 4.9,
    reviewCount: 152,
    image: "/assets/images/destination/zimbabwe/nyamatusi-camp.jpg",
    gallery: [
      "/assets/images/destination/zimbabwe/heroImg1.jpg",
      "/assets/images/destination/zimbabwe/heroImg2.jpg",
    ],
    text: "Établi sur les rives du Zambèze, Nyamatusi Camp offre une expérience safari haut de gamme mêlant safaris à pied, en véhicule et en canoë dans l'un des plus beaux parcs d'Afrique.",
    awards: ["Lodge de luxe", "Rive du Zambèze"],
    priceRange: "€€€€",
    features: ["Suites avec piscine", "Safari en canoë", "Vue sur le fleuve"],
  },
  {
    title: "Changa Safari Camp",
    subtitle: "Changa Safari Camp",
    location: "Lac Kariba · Matusadona National Park",
    category: "Camp safari",
    rating: 4.8,
    reviewCount: 181,
    image: "/assets/images/destination/zimbabwe/changa-safari-camp.jpg",
    gallery: [
      "/assets/images/destination/zimbabwe/heroImg2.jpg",
      "/assets/images/destination/zimbabwe/heroImg1.jpg",
    ],
    text: "Installé sur les rives du lac Kariba, Changa Safari Camp propose une combinaison unique de safaris en bateau, safaris en 4x4 et activités de pêche dans un cadre intimiste.",
    awards: ["Lac Kariba", "Safari fluvial"],
    priceRange: "€€€",
    features: ["Safari en bateau", "Pêche", "Observation des oiseaux"],
  },
];

export const seasons = [
  {
    period: "Novembre - Janvier",
    title: "Début des pluies",
    text: "Les premières pluies verdissent le paysage et offrent une lumière spectaculaire pour la photographie. C'est également une excellente période pour observer les oiseaux migrateurs. La faune est plus dispersée, mais les paysages sont à leur apogée.",
    tags: ["Photographie", "Observation des oiseaux"],
  },
  {
    period: "Février - Avril",
    title: "Cœur des pluies",
    text: "Le cœur de la saison des pluies correspond à la basse saison touristique. Certains camps de Mana Pools ferment temporairement. Les chutes Victoria atteignent leur débit maximal, offrant un spectacle impressionnant, même si la brume peut parfois limiter la visibilité pour les photographies.",
    tags: ["Chutes Victoria à leur maximum", "Tarifs réduits"],
  },
  {
    period: "Mai - Juillet",
    title: "Saison fraîche",
    text: "Les camps de Mana Pools rouvrent progressivement. Les nuits sont fraîches tandis que les journées restent agréables. La végétation commence à se retirer et les animaux reviennent progressivement vers les points d'eau, annonçant le début de la haute saison des safaris.",
    tags: ["Réouverture des camps", "Conditions idéales pour les safaris"],
  },
  {
    period: "Août - Octobre",
    title: "Top safari",
    text: "La saison sèche constitue la meilleure période pour découvrir le Zimbabwe. La végétation clairsemée facilite l'observation des animaux, qui se rassemblent autour des points d'eau, tandis que les safaris à pied de Mana Pools offrent une expérience exceptionnelle. Octobre est souvent le mois le plus chaud, mais également l'un des plus spectaculaires pour les rencontres avec la faune.",
    tags: [
      "Safari à pied à Mana Pools",
      "Éléphants de Hwange",
      "Faune concentrée autour des points d'eau",
    ],
    featured: true,
  },
];

export const seasonStats = [
  { value: "33°C", label: "Début des pluies" },
  { value: "27°C", label: "Cœur des pluies" },
  { value: "26°C", label: "Saison fraîche" },
  { value: "Août-Oct.", label: "Top safari" },
  { value: "Toute l'année", label: "Victoria Falls" },
];

export const faqs = [
  {
    question: "Peut-on vraiment marcher librement à Mana Pools ?",
    answer:
      "Oui. Mana Pools est l'un des rares parcs d'Afrique où il est possible de marcher librement parmi la faune. Bien qu'un guide ne soit pas toujours obligatoire, il est fortement recommandé afin de profiter pleinement de cette expérience en toute sécurité. Les camps proposent également des safaris guidés à pied pour découvrir le parc avec des pisteurs expérimentés.",
  },
  {
    question: "Le Zimbabwe est-il adapté aux familles avec enfants ?",
    answer:
      "Oui, mais selon les régions. Victoria Falls et les Matobo Hills conviennent parfaitement aux familles avec enfants de tous âges. Hwange propose plusieurs lodges accueillant les jeunes voyageurs pour des safaris en véhicule. En revanche, Mana Pools est davantage adapté aux adultes et aux adolescents en raison de ses safaris à pied. Suntrail sélectionne les hébergements et les activités les mieux adaptés à chaque famille.",
  },
  {
    question: "Peut-on combiner le Zimbabwe avec d'autres pays ?",
    answer: `Absolument — le Zimbabwe se combine parfaitement avec plusieurs destinations d'Afrique australe. Les itinéraires les plus populaires sont :

• Zimbabwe + Zambie (les deux côtés des chutes Victoria et safari sur le Zambèze) — via le visa KAZA Univisa
• Zimbabwe + Botswana (Hwange + Chobe + Delta de l'Okavango)
• Zimbabwe + Mozambique (safari suivi d'un séjour balnéaire sur l'océan Indien)
• Zimbabwe + Afrique du Sud (Kruger + Hwange dans un grand circuit safari)

Suntrail conçoit ces voyages combinés avec une logistique fluide, des hébergements soigneusement sélectionnés et un accompagnement personnalisé du début à la fin du séjour.`,
  },
];

export const suntrailReasons = [
  {
    title: "Expertise locale de la Namibie",
    text: "BasÃ©e Ã  Windhoek, notre Ã©quipe connaÃ®t les lodges, les pistes et les saisons. Nos conseils viennent du terrain et d'un rÃ©seau local de confiance.",
  },
  {
    title: "ItinÃ©raires 100% sur mesure",
    text: "Chaque itinÃ©raire est conÃ§u selon vos envies, votre rythme et votre budget, de l'autotour au safari guidÃ©, en famille ou en voyage de noces.",
  },
  {
    title: "SÃ©lection rigoureuse des lodges",
    text: "Nous sÃ©lectionnons chaque lodge selon des critÃ¨res prÃ©cis : guides, emplacement, intÃ©gration environnementale, cuisine et authenticitÃ© de l'expÃ©rience.",
  },
  {
    title: "Approche responsable du safari",
    text: "Nous privilÃ©gions les partenaires engagÃ©s dans la conservation et les communautÃ©s locales, pour un voyage qui soutient directement la faune et les conservancies.",
  },
  {
    title: "Accompagnement francophone",
    text: "Notre Ã©quipe vous accompagne en franÃ§ais, du devis au retour, avec des partenaires locaux habituÃ©s Ã  accueillir les voyageurs francophones.",
  },
  {
    title: "SÃ©rÃ©nitÃ© avant, pendant, aprÃ¨s",
    text: "Pendant le voyage, notre assistance reste disponible pour gÃ©rer les imprÃ©vus et vous laisser profiter pleinement de la Namibie.",
  },
];
