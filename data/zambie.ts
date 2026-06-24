import {
  Binoculars,
  Car,
  Footprints,
  Leaf,
  Mountain,
  Plane,
  ShieldCheck,
  ShipWheel,
  Star,
  SunMedium,
  Syringe,
  Users,
  Wallet,
  Waves,
} from "lucide-react";

export const info = [
  { label: "Superficie", value: "581 730 kmÂ²" },
  { label: "Population", value: "â‰ˆ 2,7 millions" },
  { label: "Animal emblÃ©matique", value: "Ã‰lÃ©phant d'Afrique" },
  { label: "Territoire protÃ©gÃ©", value: "â‰ˆ 38 %" },
];

export const sites = [
  {
    title: "Chutes Victoria (côté zambien)",
    slug: "chutes-victoria",
    badge: "Spectacle naturel",
    location: "Livingstone · Frontière Zimbabwe",
    image: "/assets/images/destination/zambia/victoria-falls.jpg",
    text: "Mosi-oa-Tunya, « la fumée qui tonne », est l'un des sites naturels les plus spectaculaires du monde. Le côté zambien, plus calme que son voisin zimbabwéen, offre des points de vue rapprochés sur les chutes et un accès direct au Zambèze pour les activités nautiques.",
    experiences:
      "Visite des chutes, Rafting, Croisière au coucher du soleil, Swing, Balades dans les gorges",
  },
  {
    title: "South Luangwa",
    slug: "south-luangwa",
    badge: "Berceau du safari à pied",
    location: "Est de la Zambie · Vallée de la Luangwa",
    image: "/assets/images/destination/zambia/south-luangwa.jpg",
    text: "Surnommée « la vallée aux léopards », South Luangwa est le parc national où le safari à pied a été inventé. Une densité exceptionnelle de léopards, de fortes populations d'éléphants et de buffles, ainsi que des guides parmi les plus expérimentés d'Afrique.",
    experiences:
      "Safari à pied avec guide armé, Safari de nuit, Observation des léopards, Safaris en mokoro saisonniers",
  },
  {
    title: "Bas-Zambèze",
    slug: "bas-zambeze",
    badge: "Safari fluvial",
    location: "Sud-Est · Face au parc de Mana Pools",
    image: "/assets/images/destination/zambia/lower-zambezi.jpg",
    text: "Le parc national du Bas-Zambèze borde le fleuve face à Mana Pools, au Zimbabwe. C'est le territoire du safari en canoë, où l'on pagaie silencieusement entre les hippopotames et les troupeaux d'éléphants qui viennent boire au bord de l'eau.",
    experiences:
      "Safari en canoë, Pêche au tigre, Safari à pied, Safari en bateau au coucher du soleil",
  },
  {
    title: "Parc national de Kafue",
    slug: "parc-national-de-kafue",
    badge: "Étendues sauvages",
    location: "Centre-Ouest de la Zambie",
    image: "/assets/images/destination/zambia/kafue.jpg",
    text: "Avec ses 22 400 km², Kafue est l'un des plus grands parcs nationaux d'Afrique — et l'un des moins visités. Les plaines inondées de Busanga comptent parmi les meilleurs sites d'observation des prédateurs du continent.",
    experiences:
      "Safari en 4x4 sur les plaines de Busanga, Safari en bateau, Observation des lycaons et des lions, Safari à pied",
  },
  {
    title: "Parc national de Kasanka",
    slug: "kasanka",
    badge: "Migration spectaculaire",
    location: "Centre-Nord de la Zambie",
    image: "/assets/images/destination/zambia/kasanka.jpg",
    text: "Chaque année entre octobre et décembre, Kasanka accueille la plus grande migration de mammifères au monde : près de dix millions de chauves-souris frugivores envahissent les forêts du parc dans un spectacle unique.",
    experiences:
      "Observation de la migration des chauves-souris, Safari à pied, Observation des sitatungas, Photographie animalière",
  },
  {
    title: "Parc national de Liuwa Plain",
    slug: "liuwa-plain",
    badge: "Afrique sauvage",
    location: "Ouest de la Zambie",
    image: "/assets/images/destination/zambia/liuwa-plains.jpg",
    text: "Liuwa Plain est l'une des dernières grandes étendues sauvages d'Afrique. Le parc est célèbre pour sa migration annuelle de gnous, ses vastes plaines inondables et ses couchers de soleil spectaculaires.",
    experiences:
      "Observation de la migration des gnous, Safari en 4x4, Observation des hyènes et guépards, Photographie de paysages",
  },
];

export const uniqueness = [
  {
    title: "Safari à pied à South Luangwa",
    icon: Footprints,
    iconBgColor: "bg-orange-600",
    iconHoverBgColor: "group-hover:bg-orange-600",
    iconColor: "text-orange-600",
    iconHoverColor: "group-hover:text-white",
    borderColor: "from-orange-600/0 via-orange-600 to-orange-600/0",
    text: "Suivez un guide armé et un éclaireur à travers la brousse, à la recherche de traces, de léopards et des subtilités d'un écosystème que les véhicules ne révèlent pas.",
    tags: ["South Luangwa", "Mai à octobre"],
  },
  {
    title: "Safari en canoë sur le Bas-Zambèze",
    icon: Waves,
    iconBgColor: "bg-cyan-600",
    iconHoverBgColor: "group-hover:bg-cyan-600",
    iconColor: "text-cyan-600",
    iconHoverColor: "group-hover:text-white",
    borderColor: "from-cyan-600/0 via-cyan-600 to-cyan-600/0",
    text: "Glissez silencieusement entre les hippopotames et les éléphants venus boire, au plus près de la vie sauvage du fleuve.",
    tags: ["Bas-Zambèze", "Saison sèche"],
  },
  {
    title: "4x4 et bateau dans les plaines de Busanga",
    icon: Car,
    iconBgColor: "bg-amber-700",
    iconHoverBgColor: "group-hover:bg-amber-700",
    iconColor: "text-amber-700",
    iconHoverColor: "group-hover:text-white",
    borderColor: "from-amber-700/0 via-amber-700 to-amber-700/0",
    text: "Au nord du Kafue, ces plaines saisonnières attirent lions, lycaons et antilopes rares, dans un décor d'une beauté presque irréelle.",
    tags: ["Kafue", "Juillet à octobre"],
  },
  {
    title: "Activités aux chutes Victoria",
    icon: Mountain,
    iconBgColor: "bg-emerald-600",
    iconHoverBgColor: "group-hover:bg-emerald-600",
    iconColor: "text-emerald-600",
    iconHoverColor: "group-hover:text-white",
    borderColor: "from-emerald-600/0 via-emerald-600 to-emerald-600/0",
    text: "Rafting, gorges, vols en hélicoptère ou simple promenade au bord du précipice — le côté zambien offre une expérience plus intime des chutes.",
    tags: ["Livingstone", "Toute l'année"],
  },
];
export const chooseReasons = [
  {
    title: "Une brousse loin des foules",
    icon: Binoculars,
    iconBgColor: "bg-teal-600",
    iconHoverBgClass: "group-hover:bg-teal-600",
    iconColor: "text-teal-600",
    iconHoverColor: "group-hover:text-white",
    borderColor: "from-teal-600/0 via-teal-600 to-teal-600/0",
    text: "Moins de visiteurs, moins de véhicules, plus d'immersion. La Zambie privilégie un tourisme de petite échelle, où chaque safari se vit dans un calme rare en Afrique.",
  },
  {
    title: "Le berceau du safari à pied",
    icon: Footprints,
    iconBgColor: "bg-amber-600",
    iconHoverBgClass: "group-hover:bg-amber-600",
    iconColor: "text-amber-600",
    iconHoverColor: "group-hover:text-white",
    borderColor: "from-amber-600/0 via-amber-600 to-amber-600/0",
    text: "Inventé dans la vallée de la Luangwa il y a plus de soixante-dix ans, le safari à pied reste la signature du pays — guidé par certains des meilleurs naturalistes d'Afrique.",
  },
  {
    title: "Le Zambèze comme colonne vertébrale",
    icon: Waves,
    iconBgColor: "bg-rose-600",
    iconHoverBgClass: "group-hover:bg-rose-600",
    iconColor: "text-rose-600",
    iconHoverColor: "group-hover:text-white",
    borderColor: "from-rose-600/0 via-rose-600 to-rose-600/0",
    text: "Hippopotames, crocodiles, éléphants traversant à la nage, pirogues silencieuses au lever du jour : le fleuve Zambèze rythme l'expérience du Bas-Zambèze.",
  },
  {
    title: "Mosi-oa-Tunya, « la fumée qui tonne »",
    icon: Mountain,
    iconBgColor: "bg-emerald-600",
    iconHoverBgClass: "group-hover:bg-emerald-600",
    iconColor: "text-emerald-600",
    iconHoverColor: "group-hover:text-white",
    borderColor: "from-emerald-600/0 via-emerald-600 to-emerald-600/0",
    text: "Les chutes Victoria, partagées avec le Zimbabwe, comptent parmi les sites naturels les plus impressionnants du monde — à vivre côté zambien, plus intime et moins fréquenté.",
  },
];
export const circuits = [
  {
    title: "South Luangwa & Bas-Zambèze",
    badge: "Best-seller",
    duration: "10 jours",
    image: "/assets/images/destination/zambia/bas-zambeze.jpg",
    region: "Est et Sud-Est de la Zambie",
    text: "Le grand classique zambien : safaris à pied dans la vallée de la Luangwa, puis safaris en canoë et en bateau sur le Zambèze.",
    price: "3 690 €",
    ctaLabel: "Demander un devis",
    ctaHref: "https://suntrail-tour.vercel.app/demande-devis",
  },
  {
    title: "Zambèze Authentique",
    badge: "Fluvial",
    duration: "7 jours",
    image: "/assets/images/destination/zambia/zambeze-authentic.jpg",
    region: "Bas-Zambèze",
    text: "Une semaine entièrement dédiée au fleuve — canoë, pêche au tigre et safaris à pied dans un camp exclusif face à Mana Pools.",
    price: "4 190 €",
    ctaLabel: "Demander un devis",
    ctaHref: "https://suntrail-tour.vercel.app/demande-devis",
  },
  {
    title: "Grand Tour Zambie",
    badge: "Complet",
    duration: "14 jours",
    image: "/assets/images/destination/zambia/grand-tour-zambie.jpg",
    region: "South Luangwa · Kafue · Livingstone",
    text: "South Luangwa, les plaines de Busanga au Kafue et les chutes Victoria — pour vivre chaque facette du pays, de la brousse au fleuve.",
    price: "5 490 €",
    ctaLabel: "Demander un devis",
    ctaHref: "https://suntrail-tour.vercel.app/demande-devis",
  },
  {
    title: "Zambie & Chutes Victoria",
    badge: "Combiné",
    duration: "12 jours",
    image: "/assets/images/destination/zambia/victoria-falls-2.jpg",
    region: "Zambie · Zimbabwe",
    text: "South Luangwa et le Bas-Zambèze côté zambien, combinés avec une étape aux chutes Victoria pour un voyage complet entre brousse et fleuve.",
    price: "4 290 €",
    ctaLabel: "Demander un devis",
    ctaHref: "https://suntrail-tour.vercel.app/demande-devis",
  },
];
export const entryConditions = [
  {
    icon: Users,
    title: "Passeport & visa",
    text: "Les ressortissants de l'UE sÃ©journent jusqu'Ã  90 jours sans visa. Passeport valable 6 mois aprÃ¨s l'entrÃ©e, avec deux pages vierges ; arrivÃ©e principale via Windhoek-Hosea Kutako ou les postes-frontiÃ¨res avec l'Afrique du Sud et le Botswana.",
    iconBg: "bg-blue-500/15",
    iconColor: "text-blue-400",
    iconRing: "ring-blue-500/30",
  },
  {
    icon: Syringe,
    title: "SantÃ© & vaccinations",
    text: "Aucun vaccin obligatoire depuis l'Europe, sauf fiÃ¨vre jaune aprÃ¨s transit en zone endÃ©mique. Vaccins usuels conseillÃ©s et avis mÃ©dical recommandÃ© pour le paludisme dans le Caprivi, le Kavango, le nord et Etosha en saison humide.",
    iconBg: "bg-emerald-500/15",
    iconColor: "text-emerald-400",
    iconRing: "ring-emerald-500/30",
  },
  {
    icon: ShieldCheck,
    title: "Assurance voyage",
    text: "Une assurance multirisques avec rapatriement mÃ©dical est vivement recommandÃ©e. VÃ©rifiez la couverture des activitÃ©s outdoor, des safaris en 4x4 et des vols charter, surtout en zones reculÃ©es.",
    iconBg: "bg-purple-500/15",
    iconColor: "text-purple-400",
    iconRing: "ring-purple-500/30",
  },
  {
    icon: Wallet,
    title: "Monnaie & budget",
    text: "Le Dollar namibien (NAD) est indexÃ© sur le Rand sud-africain. Cartes acceptÃ©es dans les villes et lodges, mais prÃ©voyez du cash ; comptez environ 150 â‚¬ Ã  600 â‚¬+ par jour selon le niveau de confort.",
    iconBg: "bg-amber-500/15",
    iconColor: "text-amber-400",
    iconRing: "ring-amber-500/30",
  },
  {
    icon: Car,
    title: "DÃ©placements & transferts",
    text: "Conduite Ã  gauche et permis europÃ©en acceptÃ©. Les grands axes sont bons, l'autotour est facile, mais un 4x4 est conseillÃ© pour les pistes et lodges isolÃ©s ; les vols charter desservent les zones les plus reculÃ©es.",
    iconBg: "bg-rose-500/15",
    iconColor: "text-rose-400",
    iconRing: "ring-rose-500/30",
  },
  {
    icon: SunMedium,
    title: "Meilleure pÃ©riode",
    text: "Mai Ã  octobre offre les meilleures conditions pour Etosha, Sossusvlei et le Fish River Canyon. Novembre Ã  avril apporte chaleur, paysages verts, naissances animales et belles lumiÃ¨res, idÃ©ales pour les oiseaux et la photo.",
    iconBg: "bg-orange-500/15",
    iconColor: "text-orange-400",
    iconRing: "ring-orange-500/30",
  },
];

export const accommodations = [
  {
    title: "Mfuwe Lodge",
    subtitle: "Mfuwe Lodge",
    location: "South Luangwa Â· Bushcamp Company",
    category: "Camp emblÃ©matique",
    rating: 4.7,
    reviewCount: 286,
    image: "/assets/images/destination/zambia/mfuwe.jpg",
    gallery: [
      "/assets/images/destination/namibia/heroImg1.jpg",
      "/assets/images/destination/namibia/heroImg2.jpg",
    ],
    text: "Mondialement connu pour le passage des Ã©lÃ©phants Ã  travers le lobby pendant la saison des mangues, Mfuwe Lodge est une porte d'entrÃ©e confortable et bien situÃ©e sur South Luangwa.",
    awards: ["Camp emblÃ©matique", "Bushcamp Company"],
    priceRange: "â‚¬â‚¬â‚¬",
    features: ["Passage des Ã©lÃ©phants", "IdÃ©al premier safari"],
  },
  {
    title: "Chinzombo",
    subtitle: "Chinzombo",
    location: "South Luangwa Â· Rive de la Luangwa",
    category: "Lodge Ã©co-luxe",
    rating: 4.8,
    reviewCount: 198,
    image: "/assets/images/destination/zambia/camp-chinzombo.jpg",
    gallery: [
      "/assets/images/destination/namibia/heroImg2.jpg",
      "/assets/images/destination/namibia/heroImg1.jpg",
    ],
    text: "Six villas contemporaines en bordure du fleuve Luangwa, Ã  l'entrÃ©e du parc â€” un camp pensÃ© pour le confort sans jamais perdre le contact avec la brousse environnante.",
    awards: ["Lodge Ã©co-luxe", "Rive de la Luangwa"],
    priceRange: "â‚¬â‚¬â‚¬â‚¬",
    features: ["Architecture contemporaine", "AccÃ¨s rapide au parc"],
  },
  {
    title: "Chiawa Camp",
    subtitle: "Chiawa Camp",
    location: "Bas-ZambÃ¨ze Â· RÃ©serve face Ã  Mana Pools",
    category: "Camp pionnier",
    rating: 4.9,
    reviewCount: 231,
    image: "/assets/images/destination/zambia/chiawa-camp.jpg",
    gallery: [
      "/assets/images/destination/namibia/heroImg1.jpg",
      "/assets/images/destination/namibia/heroImg2.jpg",
    ],
    text: "Premier camp privÃ© Ã©tabli dans le Bas-ZambÃ¨ze, Chiawa reste une rÃ©fÃ©rence pour le safari en canoÃ« et en bateau, avec une qualitÃ© de guidage plusieurs fois rÃ©compensÃ©e.",
    awards: ["Camp pionnier", "Bas-ZambÃ¨ze"],
    priceRange: "â‚¬â‚¬â‚¬â‚¬",
    features: ["Multi-rÃ©compensÃ©", "Safari en canoÃ«"],
  },
  {
    title: "Shumba Camp",
    subtitle: "Shumba Camp",
    location: "Kafue Â· Plaines de Busanga",
    category: "Camp de saison",
    rating: 4.8,
    reviewCount: 164,
    image: "/assets/images/destination/zambia/shumba-camp.jpg",
    gallery: [
      "/assets/images/destination/namibia/heroImg2.jpg",
      "/assets/images/destination/namibia/heroImg1.jpg",
    ],
    text: "PosÃ© en lisiÃ¨re des plaines inondÃ©es de Busanga, Shumba n'ouvre que pendant la saison sÃ¨che â€” une fenÃªtre courte pour l'un des meilleurs spectacles de prÃ©dateurs d'Afrique.",
    awards: ["Camp de saison", "Kafue"],
    priceRange: "â‚¬â‚¬â‚¬â‚¬",
    features: ["Plaines de Busanga", "Ouverture saisonniÃ¨re"],
  },
  {
    title: "Tongabezi Lodge",
    subtitle: "Tongabezi Lodge",
    location: "Livingstone Â· Rive du ZambÃ¨ze",
    category: "Lodge de charme",
    rating: 4.7,
    reviewCount: 312,
    image: "/assets/images/destination/zambia/tongabezi-camp.jpg",
    gallery: [
      "/assets/images/destination/namibia/heroImg1.jpg",
      "/assets/images/destination/namibia/heroImg2.jpg",
    ],
    text: "Sur les rives du ZambÃ¨ze, en amont des chutes Victoria, Tongabezi combine charme boutique et proximitÃ© immÃ©diate avec Mosi-oa-Tunya â€” une Ã©tape idÃ©ale en fin de circuit.",
    awards: ["Lodge de charme", "Livingstone"],
    priceRange: "â‚¬â‚¬â‚¬",
    features: ["Proche des chutes", "Cadre romantique"],
  },
];
export const seasons = [
  {
    period: "Novembre — Janvier",
    title: "Début des pluies",
    text: "Novembre est souvent le mois le plus chaud de l'année, juste avant l'arrivée des premières pluies. Les orages de fin de journée offrent une lumière spectaculaire. Certains camps de brousse commencent à fermer en décembre.",
    tags: ["Ciels d'orage", "Avant-saison verte"],
  },
  {
    period: "Février — Avril",
    title: "Cœur des pluies",
    text: "Cœur de la saison des pluies : les rivières sont en crue, la végétation atteint son maximum et de nombreux camps du Bas-Zambèze et de South Luangwa ferment temporairement. Excellente période pour la photographie d'orage et les tarifs les plus bas.",
    tags: ["Camps fermés", "Tarifs les plus bas"],
  },
  {
    period: "Mai — Juillet",
    title: "Saison fraîche et sèche",
    text: "Réouverture progressive des camps de brousse. Les nuits peuvent descendre sous les 10°C à l'aube — prévoyez des couches chaudes pour les départs en safari. La végétation commence à se retirer, annonçant la meilleure période à venir.",
    tags: ["Réouverture des camps", "Débuts des safaris à pied"],
  },
  {
    period: "Août — Octobre",
    title: "Top safari",
    text: "La meilleure période pour les safaris à pied et en canoë : la végétation est clairsemée, la faune se concentre autour des points d'eau et le Zambèze est au plus bas. Octobre, le mois le plus chaud, offre une visibilité exceptionnelle malgré la chaleur. Réservez plusieurs mois à l'avance.",
    tags: [
      "Safaris à pied",
      "Safaris en canoë",
      "Faune concentrée",
      "Chaleur croissante",
    ],
    featured: true,
  },
];
export const seasonStats = [
  { value: "35 - 45Â°C", label: "Ã‰tÃ© dÃ©sert (nov.-mars)" },
  { value: "5 - 25Â°C", label: "Hiver (mai-sept.)" },
  { value: "AoÃ»t-Oct.", label: "Safari optimal Etosha" },
  { value: "10 - 16 jours", label: "DurÃ©e idÃ©ale du sÃ©jour" },
  { value: "Toute l'annÃ©e", label: "Excellente destination" },
];

export const faqs = [
  {
    question: "Pourquoi certains camps ferment-ils une partie de l'année ?",
    answer:
      "De nombreux camps de brousse en Zambie — notamment dans le Bas-Zambèze et les plaines de Busanga au Kafue — sont conçus pour la saison sèche et ferment pendant les pluies les plus fortes (généralement de décembre à mars), lorsque les pistes deviennent impraticables. C'est une particularité du pays à intégrer dans la planification de votre voyage.",
  },
  {
    question: "La Zambie est-elle adaptée aux familles ?",
    answer:
      "Sous certaines conditions. Le safari à pied, signature du pays, est généralement réservé aux adolescents et adultes pour des raisons de sécurité. Certains camps acceptent les enfants plus jeunes pour des safaris en véhicule. Suntrail sélectionne les camps adaptés à chaque profil de famille.",
  },
  {
    question: "Peut-on combiner la Zambie avec d'autres pays ?",
    answer: `Oui, c'est même très répandu :

Zambie + Zimbabwe (Chutes Victoria) — via le visa KAZA Univisa
Zambie + Botswana (Lower Zambezi + Chobe via Kazungula)
Zambie + Malawi (Luangwa + Lac Malawi)
Zambie + Namibie (combiné Afrique australe complet)`,
  },
  {
    question: "La Zambie est-elle un pays sûr pour les voyageurs ?",
    answer:
      "Oui, la Zambie est un pays politiquement stable, réputé pour l'accueil de sa population. Comme partout en safari, les consignes des guides doivent être strictement respectées, en particulier lors des safaris à pied et en canoë. Nos voyageurs sont briefés avant chaque étape.",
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

