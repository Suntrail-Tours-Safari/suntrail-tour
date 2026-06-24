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
    title: "Sossusvlei & DÃ©sert du Namib",
    slug: "sossusvlei-desert-namib",
    badge: "Incontournable",
    location: "Centre-Ouest Namibie Â· Parc Namib-Naukluft",
    image: "/assets/images/destination/namibia/sossusvlei.jpg",
    text: "Les dunes orange et rouge de Sossusvlei sont l'emblÃ¨me de la Namibie. Certaines atteignent 300 mÃ¨tres de hauteur et font partie du plus ancien dÃ©sert du monde. Le lever du soleil sur Dune 45 ou Big Daddy est un spectacle gravÃ© Ã  jamais dans la mÃ©moire des voyageurs.",
    experiences:
      "Escalade des dunes, Dead Vlei, survol en avion lÃ©ger, photographie aux premiÃ¨res lueurs.",
  },
  {
    title: "Parc national d'Etosha",
    slug: "parc-national-etosha",
    badge: "Safari",
    location: "Nord Namibie",
    image: "/assets/images/destination/namibia/etosha.jpg",
    text: "L'un des parcs les plus fascinants d'Afrique australe. Au cÅ“ur de l'immense pan salin d'Etosha, lions, Ã©lÃ©phants, rhinocÃ©ros noirs et lÃ©opards se rassemblent autour des points d'eau permanents. Les safaris y sont d'une efficacitÃ© redoutable, surtout en saison sÃ¨che.",
    experiences:
      "Safari 4x4, observation nocturne aux points d'eau Ã©clairÃ©s, rencontre avec le rhinocÃ©ros noir.",
  },
  {
    title: "Fish River Canyon",
    slug: "fish-river-canyon",
    badge: "Grand Canyon",
    location: "Sud Namibie Â· 550 km de long",
    image: "/assets/images/destination/namibia/Fish-River-Canyon.jpg",
    text: "DeuxiÃ¨me plus grand canyon du monde aprÃ¨s le Grand Canyon amÃ©ricain, le Fish River Canyon est une merveille gÃ©ologique taillÃ©e sur des millions d'annÃ©es. Long de 550 km et profond de 550 m, il offre des panoramas vertigineux et une randonnÃ©e mythique de 5 jours pour les aventuriers.",
    experiences:
      "Panoramas au lever du soleil, randonnÃ©e multi-jours (mai-sept.), thermes d'Ai-Ais.",
  },
  {
    title: "CÃ´te des Squelettes",
    slug: "cote-des-squelettes",
    badge: "DÃ©sert cÃ´tier",
    location: "Nord-Ouest Â· Atlantique",
    image: "/assets/images/destination/namibia/skeleton-coast.jpg",
    text: "L'une des cÃ´tes les plus sauvages et mystÃ©rieuses du monde. Ã‰paves de bateaux, squelettes de baleines, lions de mer et oryx dans un paysage de brume, de sable et d'ocÃ©an â€” la CÃ´te des Squelettes est une expÃ©rience Ã  part, accessible uniquement en avion ou en expÃ©dition guidÃ©e.",
    experiences:
      "Survol en avion charter, lions du dÃ©sert, phoques Ã  fourrure du Cap, Ã©paves historiques.",
  },
  {
    title: "Damaraland",
    slug: "damaraland",
    badge: "RhinocÃ©ros noirs",
    location: "Nord-Ouest Namibie",
    image: "/assets/images/destination/namibia/Damaraland.jpg",
    text: "Paysage de montagnes dÃ©chiquetÃ©es, de savane sÃ¨che et de gravures rupestres vieilles de 6 000 ans, le Damaraland abrite la plus grande population libre de rhinocÃ©ros noirs au monde. Ã‰lÃ©phants du dÃ©sert, lions du dÃ©sert et lÃ©opards complÃ¨tent ce tableau d'une beautÃ© austÃ¨re et envoÃ»tante.",
    experiences:
      "Suivi Ã  pied des rhinos noirs, gravures de Twyfelfontein (UNESCO), Ã©lÃ©phants du dÃ©sert.",
  },
  {
    title: "Swakopmund",
    slug: "swakopmund",
    badge: "Aventure & DÃ©tente",
    location: "CÃ´te atlantique ",
    image: "/assets/images/destination/namibia/swakop.jpg",
    text: "Ville cÃ´tiÃ¨re aux charmes germaniques, Swakopmund est la capitale des sports d'aventure namibiens. Entre sandboarding sur les dunes, quad dans le dÃ©sert, excursions en kayak avec les phoques et dÃ®ner au bord de l'Atlantique, c'est une Ã©tape idÃ©ale pour recharger les Ã©nergies en plein autotour.",
    experiences:
      "Sandboarding, quad dans le Namib, kayak avec phoques, architecture coloniale, gastronomie.",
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
    image: "/assets/images/destination/namibia/tour-namibie.jpg",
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
    image: "/assets/images/destination/namibia/tour-guide.jpg",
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
    image: "/assets/images/destination/namibia/grand-tour.jpg",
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
    image: "/assets/images/destination/namibia/heroImg1.jpg",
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
    image: "/assets/images/destination/namibia/heroImg1.jpg",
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
    image: "/assets/images/destination/namibia/heroImg2.jpg",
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
    image: "/assets/images/destination/namibia/heroImg1.jpg",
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
    image: "/assets/images/destination/namibia/heroImg2.jpg",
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
    image: "/assets/images/destination/namibia/heroImg1.jpg",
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
    period: "Novembre - Janvier",
    title: "DÃ©but de saison verte",
    text: "Les premiÃ¨res pluies transforment le nord en paysage verdoyant. LumiÃ¨re photographique somptueuse, naissances animales, moins de touristes. La chaleur est intense dans le dÃ©sert (35-40Â°C) mais les cÃ´tes restent tempÃ©rÃ©es. Excellente pÃ©riode pour les oiseaux migrateurs.",
    tags: ["Oiseaux", "Photographie", "Prix rÃ©duits"],
  },
  {
    period: "FÃ©vrier - Avril",
    title: "Saison des pluies",
    text: "Saison humide, chaleur intense dans le dÃ©sert. Les chutes de pluie sont brÃ¨ves et surtout localisÃ©es au nord. Le paysage est verdoyant et les bÃ©bÃ©s animaux abondants. Etosha est accessible mais les dunes sont plus sombres sous les ciels couverts.",
    tags: ["Faune juvÃ©nile", "Verdure", "Tarifs bas"],
  },
  {
    period: "Mai - Juillet",
    title: "DÃ©but de saison sÃ¨che",
    text: "TempÃ©ratures douces et agrÃ©ables, idÃ©ales pour l'autotour et la randonnÃ©e. Les dunes de Sossusvlei sont d'un rouge Ã©clatant sous les ciels bleus. Etosha commence Ã  s'animer aux points d'eau. PÃ©riode idÃ©ale pour le Fish River Canyon (accessible mai-septembre).",
    tags: ["Autotour", "Canyon", "Dunes rouges"],
  },
  {
    period: "AoÃ»t - Octobre",
    title: "Meilleure saison safari",
    text: "La haute saison namibienne. La vÃ©gÃ©tation est clairsemÃ©e, les animaux concentrÃ©s aux points d'eau â€” spectacle garanti Ã  Etosha. Les dunes de Sossusvlei sont dans leur plus Ã©clatante beautÃ©. Chaleur intense en octobre mais les safaris sont incomparables. RÃ©servez trÃ¨s en avance.",
    tags: ["Safari", "Etosha", "Dunes au maximum"],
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
    question: "Autotour ou safari guidÃ© â€” comment choisir ?",
    answer:
      "La Namibie est l'une des rares destinations africaines oÃ¹ les deux formules fonctionnent remarquablement bien. L'autotour convient parfaitement aux voyageurs autonomes qui souhaitent rouler Ã  leur rythme â€” les routes sont bien entretenues et les lodges facilement accessibles. Le safari guidÃ© privÃ© est idÃ©al si vous souhaitez approfondir votre comprÃ©hension de la faune et de la flore, bÃ©nÃ©ficier d'une interprÃ©tation naturaliste experte, ou si vous ne souhaitez pas gÃ©rer la logistique de conduite sur pistes. Chez Suntrail, nous concevons les deux formules et pouvons les combiner dans un mÃªme itinÃ©raire.",
  },
  {
    question: "La Namibie est-elle une destination adaptÃ©e aux familles ?",
    answer:
      "Oui â€” la Namibie est l'une des meilleures destinations africaines pour les familles. Le parc d'Etosha se visite en vÃ©hicule (sans limite d'Ã¢ge), les routes sont sÃ»res et les lodges gÃ©nÃ©ralement accueillants pour les enfants. Les activitÃ©s comme le sandboarding Ã  Swakopmund, la baignade avec les phoques en kayak et les excursions aux dunes sont idÃ©ales pour les enfants. La Namibie est Ã©galement une destination plus sÃ©curisÃ©e (moins de risques de paludisme) que certains parcs d'Afrique de l'Est. Chez Suntrail, nous sÃ©lectionnons les Ã©tapes et les lodges adaptÃ©s Ã  chaque profil de famille.",
  },

  {
    question:
      "Peut-on combiner la Namibie avec d'autres pays d'Afrique australe ?",
    answer: `Absolument â€” la Namibie s'associe parfaitement Ã  plusieurs destinations voisines. Les circuits multi-pays les plus populaires sont : :

â€¢ Namibie + Botswana (Etosha + Okavango + Chobe) â€” le classique de l'Afrique australe
â€¢ Namibie + Zimbabwe (Namib + Chutes Victoria)
â€¢ Namibie + Botswana + Zimbabwe (le grand tour d'Afrique australe)
â€¢ Namibie + Afrique du Sud (Windhoek + Cape Town + Kruger)

Suntrail conÃ§oit ces circuits combinÃ©s avec la mÃªme exigence que les itinÃ©raires mono-pays â€” logistique fluide, hÃ©bergements cohÃ©rents, accompagnement de bout en bout.`,
  },
  {
    question: "La Namibie est-elle un pays sÃ»r pour les voyageurs ?",
    answer:
      "Oui. La Namibie est l'un des pays les plus stables et les plus sÃ»rs d'Afrique subsaharienne. La criminalitÃ© envers les touristes est trÃ¨s faible, particuliÃ¨rement dans les zones de safari et les lodges. Les prÃ©cautions principales concernent la conduite sur piste (crevaisons, dÃ©serts sans station-service), la chaleur extrÃªme en Ã©tÃ© et la faune sauvage dans les rÃ©serves. Nos voyageurs reÃ§oivent un briefing complet avant chaque Ã©tape. Le Quai d'Orsay classe la Namibie en zone verte pour la plupart des rÃ©gions touristiques.",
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





