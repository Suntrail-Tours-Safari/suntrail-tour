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
  { label: "Superficie", value: "581 730 km²" },
  { label: "Population", value: "≈ 2,7 millions" },
  { label: "Animal emblématique", value: "Éléphant d'Afrique" },
  { label: "Territoire protégé", value: "≈ 38 %" },
];

export const sites = [
  {
    title: "Sossusvlei & Désert du Namib",
    slug: "sossusvlei-desert-namib",
    badge: "Incontournable",
    location: "Centre-Ouest Namibie · Parc Namib-Naukluft",
    image: "/assets/images/destination/namibia/sossusvlei.jpg",
    text: "Les dunes orange et rouge de Sossusvlei sont l'emblème de la Namibie. Certaines atteignent 300 mètres de hauteur et font partie du plus ancien désert du monde. Le lever du soleil sur Dune 45 ou Big Daddy est un spectacle gravé à jamais dans la mémoire des voyageurs.",
    experiences:
      "Escalade des dunes, Dead Vlei, survol en avion léger, photographie aux premières lueurs.",
  },
  {
    title: "Parc national d'Etosha",
    slug: "parc-national-etosha",
    badge: "Safari",
    location: "Nord Namibie",
    image: "/assets/images/destination/namibia/etosha.jpg",
    text: "L'un des parcs les plus fascinants d'Afrique australe. Au cœur de l'immense pan salin d'Etosha, lions, éléphants, rhinocéros noirs et léopards se rassemblent autour des points d'eau permanents. Les safaris y sont d'une efficacité redoutable, surtout en saison sèche.",
    experiences:
      "Safari 4x4, observation nocturne aux points d'eau éclairés, rencontre avec le rhinocéros noir.",
  },
  {
    title: "Fish River Canyon",
    slug: "fish-river-canyon",
    badge: "Grand Canyon",
    location: "Sud Namibie · 550 km de long",
    image: "/assets/images/destination/namibia/Fish-River-Canyon.jpg",
    text: "Deuxième plus grand canyon du monde après le Grand Canyon américain, le Fish River Canyon est une merveille géologique taillée sur des millions d'années. Long de 550 km et profond de 550 m, il offre des panoramas vertigineux et une randonnée mythique de 5 jours pour les aventuriers.",
    experiences:
      "Panoramas au lever du soleil, randonnée multi-jours (mai-sept.), thermes d'Ai-Ais.",
  },
  {
    title: "Côte des Squelettes",
    slug: "cote-des-squelettes",
    badge: "Désert côtier",
    location: "Nord-Ouest · Atlantique",
    image: "/assets/images/destination/namibia/skeleton-coast.jpg",
    text: "L'une des côtes les plus sauvages et mystérieuses du monde. Épaves de bateaux, squelettes de baleines, lions de mer et oryx dans un paysage de brume, de sable et d'océan — la Côte des Squelettes est une expérience à part, accessible uniquement en avion ou en expédition guidée.",
    experiences:
      "Survol en avion charter, lions du désert, phoques à fourrure du Cap, épaves historiques.",
  },
  {
    title: "Damaraland",
    slug: "damaraland",
    badge: "Rhinocéros noirs",
    location: "Nord-Ouest Namibie",
    image: "/assets/images/destination/namibia/Damaraland.jpg",
    text: "Paysage de montagnes déchiquetées, de savane sèche et de gravures rupestres vieilles de 6 000 ans, le Damaraland abrite la plus grande population libre de rhinocéros noirs au monde. Éléphants du désert, lions du désert et léopards complètent ce tableau d'une beauté austère et envoûtante.",
    experiences:
      "Suivi à pied des rhinos noirs, gravures de Twyfelfontein (UNESCO), éléphants du désert.",
  },
  {
    title: "Swakopmund",
    slug: "swakopmund",
    badge: "Aventure & Détente",
    location: "Côte atlantique ",
    image: "/assets/images/destination/namibia/swakop.jpg",
    text: "Ville côtière aux charmes germaniques, Swakopmund est la capitale des sports d'aventure namibiens. Entre sandboarding sur les dunes, quad dans le désert, excursions en kayak avec les phoques et dîner au bord de l'Atlantique, c'est une étape idéale pour recharger les énergies en plein autotour.",
    experiences:
      "Sandboarding, quad dans le Namib, kayak avec phoques, architecture coloniale, gastronomie.",
  },
];

export const uniqueness = [
  {
    title: "Lever du soleil sur Dune 45",
    icon: SunMedium,
    iconBgColor: "bg-orange-600",
    iconHoverBgColor: "group-hover:bg-orange-600",
    iconColor: "text-orange-600",
    iconHoverColor: "group-hover:text-white",
    borderColor: "from-orange-600/0 via-orange-600 to-orange-600/0",
    text: "Gravir Dune 45 avant l'aube offre l'un des plus beaux levers de soleil d'Afrique, entre silence du désert, ombres mouvantes et dunes flamboyantes.",
    tags: ["Sossusvlei", "Toute l'année", "Lever du soleil"],
  },
  {
    title: "Safari de nuit à Etosha",
    icon: Star,
    iconBgColor: "bg-indigo-600",
    iconHoverBgColor: "group-hover:bg-indigo-600",
    iconColor: "text-indigo-600",
    iconHoverColor: "group-hover:text-white",
    borderColor: "from-indigo-600/0 via-indigo-600 to-indigo-600/0",
    text: "Aux points d'eau éclairés d'Etosha, la nuit révèle lions, rhinocéros noirs, éléphants et zèbres dans une ambiance rare et saisissante.",
    tags: ["Etosha", "Toute l'année", "Nuit"],
  },
  {
    title: "Autotour en 4x4 dans le Namib",
    icon: Car,
    iconBgColor: "bg-amber-700",
    iconHoverBgColor: "group-hover:bg-amber-700",
    iconColor: "text-amber-700",
    iconHoverColor: "group-hover:text-white",
    borderColor: "from-amber-700/0 via-amber-700 to-amber-700/0",
    text: "La Namibie se découvre idéalement en 4x4, de lodge en lodge, entre déserts, plaines rouges, montagnes et canyons, à votre propre rythme.",
    tags: ["Tout le pays", "Mai-Octobre recommandé"],
  },
  {
    title: "Survol du Namib en avion léger",
    icon: Plane,
    iconBgColor: "bg-cyan-600",
    iconHoverBgColor: "group-hover:bg-cyan-600",
    iconColor: "text-cyan-600",
    iconHoverColor: "group-hover:text-white",
    borderColor: "from-cyan-600/0 via-cyan-600 to-cyan-600/0",
    text: "Un survol depuis Swakopmund ou Sossusvlei révèle les dunes, épaves et pans salins du Namib sous une perspective spectaculaire.",
    tags: ["Namib", "Côte des Squelettes", "Toute l'année"],
  },
  {
    title: "Nuit d'observation des étoiles",
    icon: Star,
    iconBgColor: "bg-violet-600",
    iconHoverBgColor: "group-hover:bg-violet-600",
    iconColor: "text-violet-600",
    iconHoverColor: "group-hover:text-white",
    borderColor: "from-violet-600/0 via-violet-600 to-violet-600/0",
    text: "Dans le NamibRand, la Voie Lactée se dévoile à l'œil nu, avec des soirées d'astronomie guidées loin de toute pollution lumineuse.",
    tags: ["NamibRand", "Damaraland", "Toute l'année"],
  },
  {
    title: "Suivi à pied des rhinocéros noirs",
    icon: Footprints,
    iconBgColor: "bg-emerald-600",
    iconHoverBgColor: "group-hover:bg-emerald-600",
    iconColor: "text-emerald-600",
    iconHoverColor: "group-hover:text-white",
    borderColor: "from-emerald-600/0 via-emerald-600 to-emerald-600/0",
    text: "Au Damaraland, des pisteurs San ou Himba suivent à pied les rhinocéros noirs, pour une rencontre rare au cœur des conservancies communautaires.",
    tags: ["Damaraland", "Palmwag", "Toute l'année"],
  },
];

export const chooseReasons = [
  {
    title: "Paysages d'une beauté extrême",
    icon: Camera,
    iconBgColor: "bg-teal-600",
    iconHoverBgClass: "group-hover:bg-teal-600",
    iconColor: "text-teal-600",
    iconHoverColor: "group-hover:text-white",
    borderColor: "from-teal-600/0 via-teal-600 to-teal-600/0",
    text: "De Sossusvlei au Fish River Canyon, la Namibie dévoile chaque jour des paysages géologiques spectaculaires et très variés.",
  },
  {
    title: "Liberté de l'autotour",
    icon: Car,
    iconBgColor: "bg-amber-600",
    iconHoverBgClass: "group-hover:bg-amber-600",
    iconColor: "text-amber-600",
    iconHoverColor: "group-hover:text-white",
    borderColor: "from-amber-600/0 via-amber-600 to-amber-600/0",
    text: "Routes bien entretenues, beaux hébergements et faible densité font de la Namibie une destination idéale pour voyager en autotour.",
  },
  {
    title: "Le plus beau ciel étoilé d'Afrique",
    icon: Star,
    iconBgColor: "bg-rose-600",
    iconHoverBgClass: "group-hover:bg-rose-600",
    iconColor: "text-rose-600",
    iconHoverColor: "group-hover:text-white",
    borderColor: "from-rose-600/0 via-rose-600 to-rose-600/0",
    text: "Sans pollution lumineuse, les déserts namibiens offrent des ciels étoilés exceptionnels, notamment dans la réserve NamibRand.",
  },
  {
    title: "Pionnier de la conservation",
    icon: Leaf,
    iconBgColor: "bg-emerald-600",
    iconHoverBgClass: "group-hover:bg-emerald-600",
    iconColor: "text-emerald-600",
    iconHoverColor: "group-hover:text-white",
    borderColor: "from-emerald-600/0 via-emerald-600 to-emerald-600/0",
    text: "La Namibie est un modèle de conservation, avec des conservancies gérées par les communautés locales et une faune sauvage mieux protégée.",
  },
];

export const circuits = [
  {
    title: "Autotour Namibie Classique",
    badge: "Best-seller",
    duration: "12 jours",
    image: "/assets/images/destination/namibia/tour-namibie.jpg",
    region: "Namibie entière",
    text: "Windhoek · Sossusvlei · Swakopmund · Damaraland · Etosha — le grand classique de la Namibie en autotour pour une première découverte inoubliable du pays.",
    price: "2 490 €",
  },
  {
    title: "Safari Guidé Privé",
    badge: "Exclusif",
    duration: "10 jours",
    image: "/assets/images/destination/namibia/tour-guide.jpg",
    region: "Namibie",
    text: "Un guide naturaliste francophone ou anglophone, un véhicule privé et un programme sur mesure. L'expérience namibienne la plus complète et la plus intime, des dunes d'Etosha à la Côte des Squelettes.",
    price: "3 290 €",
  },
  {
    title: "Grand Tour Namibie",
    badge: "Complet",
    duration: "16 jours",
    image: "/assets/images/destination/namibia/grand-tour.jpg",
    region: "Namibie",
    text: "Sossusvlei · Damaraland · Côte des Squelettes · Etosha · Fish River Canyon — un tour complet de la Namibie pour vivre chaque facette de ce pays d'exception, du désert au canyon.",
    price: "4 190 €",
  },
  {
    title: "Namibie & Botswana",
    badge: "Combiné",
    duration: "18 jours",
    image: "/assets/images/destination/namibia/namibie-botswana.jpg",
    region: "Namibie · Botswana",
    text: "Le meilleur des deux destinations phares de l'Afrique australe — Etosha et Sossusvlei côté Namibie, Okavango et Chobe côté Botswana. Un voyage d'une richesse incomparable entre désert et zones humides.",
    price: "5 490 €",
  },
];

export const entryConditions = [
  {
    icon: Users,
    title: "Passeport & visa",
    text: "Les ressortissants de l'UE séjournent jusqu'à 90 jours sans visa. Passeport valable 6 mois après l'entrée, avec deux pages vierges ; arrivée principale via Windhoek-Hosea Kutako ou les postes-frontières avec l'Afrique du Sud et le Botswana.",
    iconBg: "bg-blue-500/15",
    iconColor: "text-blue-400",
    iconRing: "ring-blue-500/30",
  },
  {
    icon: Syringe,
    title: "Santé & vaccinations",
    text: "Aucun vaccin obligatoire depuis l'Europe, sauf fièvre jaune après transit en zone endémique. Vaccins usuels conseillés et avis médical recommandé pour le paludisme dans le Caprivi, le Kavango, le nord et Etosha en saison humide.",
    iconBg: "bg-emerald-500/15",
    iconColor: "text-emerald-400",
    iconRing: "ring-emerald-500/30",
  },
  {
    icon: ShieldCheck,
    title: "Assurance voyage",
    text: "Une assurance multirisques avec rapatriement médical est vivement recommandée. Vérifiez la couverture des activités outdoor, des safaris en 4x4 et des vols charter, surtout en zones reculées.",
    iconBg: "bg-purple-500/15",
    iconColor: "text-purple-400",
    iconRing: "ring-purple-500/30",
  },
  {
    icon: Wallet,
    title: "Monnaie & budget",
    text: "Le Dollar namibien (NAD) est indexé sur le Rand sud-africain. Cartes acceptées dans les villes et lodges, mais prévoyez du cash ; comptez environ 150 € à 600 €+ par jour selon le niveau de confort.",
    iconBg: "bg-amber-500/15",
    iconColor: "text-amber-400",
    iconRing: "ring-amber-500/30",
  },
  {
    icon: Car,
    title: "Déplacements & transferts",
    text: "Conduite à gauche et permis européen accepté. Les grands axes sont bons, l'autotour est facile, mais un 4x4 est conseillé pour les pistes et lodges isolés ; les vols charter desservent les zones les plus reculées.",
    iconBg: "bg-rose-500/15",
    iconColor: "text-rose-400",
    iconRing: "ring-rose-500/30",
  },
  {
    icon: SunMedium,
    title: "Meilleure période",
    text: "Mai à octobre offre les meilleures conditions pour Etosha, Sossusvlei et le Fish River Canyon. Novembre à avril apporte chaleur, paysages verts, naissances animales et belles lumières, idéales pour les oiseaux et la photo.",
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
    period: "Novembre - Janvier",
    title: "Début de saison verte",
    text: "Les premières pluies transforment le nord en paysage verdoyant. Lumière photographique somptueuse, naissances animales, moins de touristes. La chaleur est intense dans le désert (35-40°C) mais les côtes restent tempérées. Excellente période pour les oiseaux migrateurs.",
    tags: ["Oiseaux", "Photographie", "Prix réduits"],
  },
  {
    period: "Février - Avril",
    title: "Saison des pluies",
    text: "Saison humide, chaleur intense dans le désert. Les chutes de pluie sont brèves et surtout localisées au nord. Le paysage est verdoyant et les bébés animaux abondants. Etosha est accessible mais les dunes sont plus sombres sous les ciels couverts.",
    tags: ["Faune juvénile", "Verdure", "Tarifs bas"],
  },
  {
    period: "Mai - Juillet",
    title: "Début de saison sèche",
    text: "Températures douces et agréables, idéales pour l'autotour et la randonnée. Les dunes de Sossusvlei sont d'un rouge éclatant sous les ciels bleus. Etosha commence à s'animer aux points d'eau. Période idéale pour le Fish River Canyon (accessible mai-septembre).",
    tags: ["Autotour", "Canyon", "Dunes rouges"],
  },
  {
    period: "Août - Octobre",
    title: "Meilleure saison safari",
    text: "La haute saison namibienne. La végétation est clairsemée, les animaux concentrés aux points d'eau — spectacle garanti à Etosha. Les dunes de Sossusvlei sont dans leur plus éclatante beauté. Chaleur intense en octobre mais les safaris sont incomparables. Réservez très en avance.",
    tags: ["Safari", "Etosha", "Dunes au maximum"],
    featured: true,
  },
];

export const seasonStats = [
  { value: "35 - 45°C", label: "Été désert (nov.-mars)" },
  { value: "5 - 25°C", label: "Hiver (mai-sept.)" },
  { value: "Août-Oct.", label: "Safari optimal Etosha" },
  { value: "10 - 16 jours", label: "Durée idéale du séjour" },
  { value: "Toute l'année", label: "Excellente destination" },
];

export const faqs = [
  {
    question: "Autotour ou safari guidé — comment choisir ?",
    answer:
      "La Namibie est l'une des rares destinations africaines où les deux formules fonctionnent remarquablement bien. L'autotour convient parfaitement aux voyageurs autonomes qui souhaitent rouler à leur rythme — les routes sont bien entretenues et les lodges facilement accessibles. Le safari guidé privé est idéal si vous souhaitez approfondir votre compréhension de la faune et de la flore, bénéficier d'une interprétation naturaliste experte, ou si vous ne souhaitez pas gérer la logistique de conduite sur pistes. Chez Suntrail, nous concevons les deux formules et pouvons les combiner dans un même itinéraire.",
  },
  {
    question: "La Namibie est-elle une destination adaptée aux familles ?",
    answer:
      "Oui — la Namibie est l'une des meilleures destinations africaines pour les familles. Le parc d'Etosha se visite en véhicule (sans limite d'âge), les routes sont sûres et les lodges généralement accueillants pour les enfants. Les activités comme le sandboarding à Swakopmund, la baignade avec les phoques en kayak et les excursions aux dunes sont idéales pour les enfants. La Namibie est également une destination plus sécurisée (moins de risques de paludisme) que certains parcs d'Afrique de l'Est. Chez Suntrail, nous sélectionnons les étapes et les lodges adaptés à chaque profil de famille.",
  },

  {
    question:
      "Peut-on combiner la Namibie avec d'autres pays d'Afrique australe ?",
    answer: `Absolument — la Namibie s'associe parfaitement à plusieurs destinations voisines. Les circuits multi-pays les plus populaires sont : :

• Namibie + Botswana (Etosha + Okavango + Chobe) — le classique de l'Afrique australe
• Namibie + Zimbabwe (Namib + Chutes Victoria)
• Namibie + Botswana + Zimbabwe (le grand tour d'Afrique australe)
• Namibie + Afrique du Sud (Windhoek + Cape Town + Kruger)

Suntrail conçoit ces circuits combinés avec la même exigence que les itinéraires mono-pays — logistique fluide, hébergements cohérents, accompagnement de bout en bout.`,
  },
  {
    question: "La Namibie est-elle un pays sûr pour les voyageurs ?",
    answer:
      "Oui. La Namibie est l'un des pays les plus stables et les plus sûrs d'Afrique subsaharienne. La criminalité envers les touristes est très faible, particulièrement dans les zones de safari et les lodges. Les précautions principales concernent la conduite sur piste (crevaisons, déserts sans station-service), la chaleur extrême en été et la faune sauvage dans les réserves. Nos voyageurs reçoivent un briefing complet avant chaque étape. Le Quai d'Orsay classe la Namibie en zone verte pour la plupart des régions touristiques.",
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
