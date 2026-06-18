import {
  Binoculars,
  Camera,
  Car,
  Footprints,
  Heart,
  Leaf,
  Plane,
  Sailboat,
  ShieldCheck,
  Ship,
  Star,
  SunMedium,
  Syringe,
  Tent,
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
    slug: "delta-okavango",
    title: "Delta de l'Okavango",
    badge: "Incontournable",
    location: "Nord-Ouest Botswana · Site UNESCO",
    image: "/assets/images/destination/botswana/okavango.png",
    text: "Véritable joyau du Botswana, le delta de l'Okavango est l'un des écosystèmes les plus extraordinaires d'Afrique. Cet immense labyrinthe de canaux, d'îles et de lagunes attire une faune spectaculaire et offre des safaris uniques en 4x4, en bateau ou en mokoro, la pirogue traditionnelle.",
    experiences:
      "Safari en mokoro, safari à pied, croisière au coucher du soleil, observation des oiseaux.",
  },
  {
    slug: "parc-national-chobe",
    title: "Parc national de Chobe",
    badge: "Safari",
    location: "Nord Botswana · Rivière Chobe",
    image: "/assets/images/destination/botswana/chobe.jpg",
    text: "Situé au nord du pays, Chobe est célèbre pour abriter l'une des plus grandes concentrations d'éléphants d'Afrique — plus de 50 000 individus. Le long de la rivière, les safaris en bateau permettent d'observer une faune abondante dans un cadre spectaculaire.",
    experiences:
      "Safari en bateau, safari 4x4, coucher de soleil sur la rivière, observation des éléphants.",
  },
  {
    title: "Réserve de Moremi",
    badge: "Prédateurs",
    location: "Okavango · Concession privée",
    image: "/assets/images/destination/botswana/reserve moremi.png",
    slug: "reserve-moremi",
    text: "Nichée entre terre ferme et zones inondées, la réserve de Moremi offre une diversité de paysages exceptionnelle et des safaris parmi les plus riches du pays. C'est l'un des meilleurs endroits au monde pour observer lions, léopards et lycaons dans leur habitat naturel.",
    experiences:
      "Safari 4x4, observation des grands prédateurs, photographie animalière.",
  },
  {
    title: "Makgadikgadi Pans",
    badge: "Désert de sel",
    location: "Centre-Est Botswana",
    image: "/assets/images/destination/botswana/makgadikgadi.png",
    slug: "makgadikgadi-pans",
    text: "Ces immenses étendues salines, vestiges d'un ancien lac préhistorique, offrent des paysages surréalistes et une atmosphère hors du temps. Pendant la saison sèche, l'expérience y est presque lunaire. En saison des pluies, les pans attirent zèbres et flamants roses.",
    experiences:
      "Nuit sous les étoiles, rencontre avec les suricates, quad sur les pans, migration des zèbres.",
  },
  {
    title: "Désert du Kalahari",
    badge: "Culturel",
    location: "Centre & Sud Botswana",
    image: "/assets/images/destination/botswana/desert_kalahari.png",
    slug: "desert-kalahari",
    text: "Le Kalahari dévoile une autre facette du Botswana : plus aride, plus silencieuse, plus spirituelle. C'est une terre de contrastes où vivent les San (Bushmen), gardiens d'un savoir ancestral fascinant, hérité de milliers d'années de vie en harmonie avec la nature.",
    experiences:
      "Découverte culturelle avec les San, safari dans le désert, observation des étoiles.",
  },
  {
    title: "Okavango Panhandle",
    badge: "Oiseaux",
    location: "Nord-Ouest · Rivière Okavango",
    image: "/assets/images/destination/botswana/panhandle.png",
    slug: "okavango-panhandle",
    text: "La zone du Panhandle, où la rivière Okavango coule encore droite avant de se disperser dans le delta, est un paradis pour les pêcheurs et les ornithologues. Les bateaux locaux naviguent sur des eaux paisibles bordées de papyrus, au milieu d'une faune aviaire exceptionnelle.",
    experiences:
      "Pêche au tigre, observation des oiseaux, navigation tranquille, hérons, aigrettes et martins-pêcheurs.",
  },
];

export const uniqueness = [
  {
    title: "Safari en mokoro dans l'Okavango",
    icon: Sailboat,
    iconBgColor: "bg-teal-600",
    iconHoverBgColor: "group-hover:bg-teal-600",
    iconColor: "text-teal-600",
    iconHoverColor: "group-hover:text-white",
    borderColor: "from-teal-600/0 via-teal-600 to-teal-600/0",
    text: "Glissez silencieusement sur les eaux du delta a bord d'une pirogue traditionnelle guidee par un poler local. Une immersion douce et intime au coeur de la nature, au plus pres des hippopotames, des crocodiles et des oiseaux rares.",
    tags: ["Okavango", "Toute l'annee", "Tous niveaux"],
  },
  {
    title: "Safari en bateau sur la riviere Chobe",
    icon: Ship,
    iconBgColor: "bg-cyan-600",
    iconHoverBgColor: "group-hover:bg-cyan-600",
    iconColor: "text-cyan-600",
    iconHoverColor: "group-hover:text-white",
    borderColor: "from-cyan-600/0 via-cyan-600 to-cyan-600/0",
    text: "Une experience emblematique pour observer elephants, hippopotames et crocodiles au plus pres, dans une lumiere magnifique de fin de journee. Les troupeaux d'elephants traversant la riviere au coucher du soleil sont un spectacle inoubliable.",
    tags: ["Chobe", "Saison seche recommandee"],
  },
  {
    title: "Safari a pied avec guide expert",
    icon: Footprints,
    iconBgColor: "bg-amber-700",
    iconHoverBgColor: "group-hover:bg-amber-700",
    iconColor: "text-amber-700",
    iconHoverColor: "group-hover:text-white",
    borderColor: "from-amber-700/0 via-amber-700 to-amber-700/0",
    text: "Explorez la brousse autrement, a un rythme lent et sensoriel. Un guide naturaliste expert vous conduit a travers le bush pour decouvrir les traces, les plantes medicinales et les subtilites d'un ecosysteme que les vehicules ne peuvent pas reveler.",
    tags: ["Moremi", "Okavango", "Kalahari"],
  },
  {
    title: "Nuits en camps exclusifs",
    icon: Tent,
    iconBgColor: "bg-orange-600",
    iconHoverBgColor: "group-hover:bg-orange-600",
    iconColor: "text-orange-600",
    iconHoverColor: "group-hover:text-white",
    borderColor: "from-orange-600/0 via-orange-600 to-orange-600/0",
    text: "Dormez dans des lodges raffines ou des camps de charme au coeur de la nature, ou luxe discret et immersion totale se rencontrent parfaitement. Certains camps accueillent moins de 12 personnes pour une exclusivite absolue.",
    tags: ["Okavango", "Chobe", "Kalahari"],
  },
  {
    title: "Observation des etoiles",
    icon: Star,
    iconBgColor: "bg-indigo-500",
    iconHoverBgColor: "group-hover:bg-indigo-500",
    iconColor: "text-indigo-500",
    iconHoverColor: "group-hover:text-white",
    borderColor: "from-indigo-500/0 via-indigo-500 to-indigo-500/0",
    text: "Grace a l'absence quasi totale de pollution lumineuse, le Botswana offre certains des plus beaux ciels etoiles d'Afrique. A Makgadikgadi ou en plein coeur du Kalahari, les nuits etoilees sont une experience contemplative rare et bouleversante.",
    tags: ["Makgadikgadi", "Kalahari", "Toute l'annee"],
  },
  {
    title: "Safari en avion-charter (fly-in)",
    icon: Plane,
    iconBgColor: "bg-emerald-600",
    iconHoverBgColor: "group-hover:bg-emerald-600",
    iconColor: "text-emerald-600",
    iconHoverColor: "group-hover:text-white",
    borderColor: "from-emerald-600/0 via-emerald-600 to-emerald-600/0",
    text: "Le Botswana est la destination fly-in par excellence. De petits avions relient les camps recules au-dessus des marais et du delta, offrant des vues aeriennes spectaculaires sur les troupeaux d'elephants et les meandres de l'Okavango.",
    tags: ["Okavango", "Chobe", "Savuti"],
  },
];

export const chooseReasons = [
  {
    title: "Safaris exclusifs et intimistes",
    icon: Binoculars,
    iconBgColor: "bg-teal-600",
    iconHoverBgClass: "group-hover:bg-teal-600",
    iconColor: "text-teal-600",
    iconHoverColor: "group-hover:text-white",
    borderColor: "from-teal-600/0 via-teal-600 to-teal-600/0",
    text: "Ici, les safaris se vivent dans des concessions privees ou des reserves d'exception, loin des foules. Le Botswana privilegie la qualite sur la quantite: moins de visiteurs, plus d'emotion, davantage de rencontres authentiques avec la faune sauvage.",
  },
  {
    title: "Photographe ou passionne de nature",
    icon: Camera,
    iconBgColor: "bg-amber-600",
    iconHoverBgClass: "group-hover:bg-amber-600",
    iconColor: "text-amber-600",
    iconHoverColor: "group-hover:text-white",
    borderColor: "from-amber-600/0 via-amber-600 to-amber-600/0",
    text: "Delta de l'Okavango au lever du soleil, meute de lycaons dans Moremi, grands troupeaux d'elephants sur la riviere Chobe, zebres en migration a Makgadikgadi: chaque instant est une image inoubliable.",
  },
  {
    title: "Un safari romantique d'exception",
    icon: Heart,
    iconBgColor: "bg-rose-600",
    iconHoverBgClass: "group-hover:bg-rose-600",
    iconColor: "text-rose-600",
    iconHoverColor: "group-hover:text-white",
    borderColor: "from-rose-600/0 via-rose-600 to-rose-600/0",
    text: "Diner prive sous les etoiles, lodge de charme au coeur du delta, coucher de soleil sur la riviere Chobe: le Botswana est l'une des destinations les plus romantiques d'Afrique pour les couples en quete de raffinement et d'emotion.",
  },
  {
    title: "Conservation exemplaire",
    icon: Leaf,
    iconBgColor: "bg-emerald-600",
    iconHoverBgClass: "group-hover:bg-emerald-600",
    iconColor: "text-emerald-600",
    iconHoverColor: "group-hover:text-white",
    borderColor: "from-emerald-600/0 via-emerald-600 to-emerald-600/0",
    text: "Pionnier en matiere de tourisme responsable, le Botswana a mise sur le tourisme a faible impact. Chaque safari contribue directement a la protection de l'un des derniers grands ecosystemes intacts d'Afrique australe.",
  },
];

export const circuits = [
  {
    title: "Safari Okavango & Chobe",
    badge: "Best-seller",
    duration: "10 jours",
    image: "/assets/images/destination/botswana/chobe_circuit.jpg",
    region: "Nord Botswana",
    text: "De l'Okavango à Chobe en passant par Moremi — le grand classique du Botswana pour une immersion totale dans les deux plus beaux écosystèmes du pays.",
    price: "3 990 €",
  },
  {
    title: "Okavango Delta Exclusif",
    badge: "Luxe",
    duration: "7 jours",
    image: "/assets/images/destination/botswana/delta_circuit.jpg",
    region: "Okavango",
    text: "Une semaine dans les plus beaux camps du delta — mokoro, safari à pied et 4x4 dans des concessions privées. L'expérience Okavango dans toute son intimité.",
    price: "4 890 €",
  },
  {
    title: "Grand Tour Botswana",
    badge: "Complet",
    duration: "14 jours",
    image: "/assets/images/destination/botswana/tour_botswana.jpg",
    region: "Botswana",
    text: "Okavango, Moremi, Chobe, Makgadikgadi et Kalahari — un tour complet du Botswana pour vivre chaque facette de ce pays d'exception, de l'eau au désert.",
    price: "5 990 €",
  },
  {
    title: "Botswana & Chutes Victoria",
    badge: "Combiné",
    duration: "12 jours",
    image: "/assets/images/destination/botswana/victoria_circuit.jpg",
    region: "Botswana · Zimbabwe",
    text: "Le meilleur du Botswana — Okavango et Chobe — combiné avec le spectacle incomparable des Chutes Victoria au Zimbabwe. Un voyage inoubliable entre eau et wilderness.",
    price: "4 490 €",
  },
];

export const entryConditions = [
  {
    icon: Users,
    title: "Passeport & visa",
    text: "Les ressortissants de l'UE entrent au Botswana sans visa pour des séjours touristiques jusqu'à 90 jours. Le passeport doit être valide au minimum 6 mois après la date d'entrée et disposer d'au moins deux pages vierges.",
    iconBg: "bg-blue-500/15",
    iconColor: "text-blue-400",
    iconRing: "ring-blue-500/30",
  },
  {
    icon: Syringe,
    title: "Santé & vaccinations",
    text: "Aucune vaccination obligatoire depuis l'Europe, sauf fièvre jaune si vous arrivez d'un pays endémique. Un traitement antipaludéen est fortement conseillé pour l'Okavango, Chobe et le Caprivi.",
    iconBg: "bg-emerald-500/15",
    iconColor: "text-emerald-400",
    iconRing: "ring-emerald-500/30",
  },
  {
    icon: ShieldCheck,
    title: "Assurance voyage",
    text: "Une assurance multirisques incluant le rapatriement médical est fortement recommandée, surtout pour les safaris, mokoro, randonnées et vols charter vers les camps isolés.",
    iconBg: "bg-purple-500/15",
    iconColor: "text-purple-400",
    iconRing: "ring-purple-500/30",
  },
  {
    icon: Wallet,
    title: "Monnaie & budget",
    text: "La monnaie locale est le Pula botswanais. Les cartes Visa et Mastercard sont acceptées dans les lodges et villes. Le Botswana reste une destination haut de gamme.",
    iconBg: "bg-amber-500/15",
    iconColor: "text-amber-400",
    iconRing: "ring-amber-500/30",
  },
  {
    icon: Car,
    title: "Déplacements & transferts",
    text: "La conduite se fait à gauche. Un 4x4 est indispensable hors des villes. Plusieurs lodges de l'Okavango sont accessibles uniquement en avion charter depuis Maun.",
    iconBg: "bg-rose-500/15",
    iconColor: "text-rose-400",
    iconRing: "ring-rose-500/30",
  },
  {
    icon: SunMedium,
    title: "Meilleure période",
    text: "De mai à octobre, la saison sèche est idéale pour les safaris. De novembre à avril, la saison verte offre paysages luxuriants, oiseaux migrateurs et lumières exceptionnelles.",
    iconBg: "bg-orange-500/15",
    iconColor: "text-orange-400",
    iconRing: "ring-orange-500/30",
  },
];

export const accommodations = [
  {
    title: "Mombo Camp",
    subtitle: "Mombo Camp — Moremi",
    location: "Moremi · Concession privée",
    category: "Camp de luxe exclusif",
    rating: 4.9,
    reviewCount: 342,
    image: "/assets/images/destination/botswana/mombo_camp.jpg",
    gallery: [
      "/assets/images/accommodations/mombo-camp-1.jpg",
      "/assets/images/accommodations/mombo-camp-2.jpg",
      "/assets/images/accommodations/mombo-camp-3.jpg",
    ],
    text: "Régulièrement élu meilleur camp d'Afrique, Mombo est positionné à la pointe nord de la Chief's Island dans la réserve de Moremi. Renommé pour ses densités exceptionnelles de prédateurs — lion, léopard et lycaon — et pour la qualité inégalée de ses guides naturalistes.",
    awards: ["Meilleur camp d'Afrique", "Meilleur safari prédateurs"],
    priceRange: "€€€€",
    features: ["Piscine à débordement", "Spa", "Guides experts"],
  },
  {
    title: "Xigera Safari Lodge",
    subtitle: "Xigera Safari Lodge — Okavango",
    location: "Okavango · Delta central",
    category: "Lodge éco-luxe",
    rating: 4.8,
    reviewCount: 256,
    image: "/assets/images/destination/botswana/xigera_camp.webp",
    gallery: [
      "/assets/images/accommodations/xigera-lodge-1.jpg",
      "/assets/images/accommodations/xigera-lodge-2.jpg",
    ],
    text: "Récompensé pour son architecture spectaculaire et son engagement environnemental exemplaire, Xigera trône au cœur du delta. Ses 12 suites suspendues dans les arbres, reliées par des passerelles aériennes, offrent une connexion unique avec l'écosystème de l'Okavango.",
    awards: ["Architecture durable", "Éco-luxe certifié"],
    priceRange: "€€€€",
    features: ["Suites dans les arbres", "Art africain", "Galeries suspendues"],
  },
  {
    title: "Zarafa Camp",
    subtitle: "Zarafa Camp — Selinda",
    location: "Selinda · Réserve privée",
    category: "Camp ultra-exclusif",
    rating: 4.9,
    reviewCount: 189,
    image: "/assets/images/destination/botswana/zarafa_camp.jpg",
    gallery: [
      "/assets/images/accommodations/zarafa-camp-1.jpg",
      "/assets/images/accommodations/zarafa-camp-2.jpg",
    ],
    text: "Quatre tentes-suites luxueuses nichées sur les rives de la rivière Zibadianja, au cœur d'une concession privée de 130 000 hectares. Safari en 4x4, à pied, en bateau et en mokoro dans un environnement d'une richesse faunique exceptionnelle.",
    awards: ["Ultra-luxury", "Exclusivité totale"],
    priceRange: "€€€€",
    features: ["Tentes-suites", "Safari privé", "Concession privée"],
  },
  {
    title: "Jack's Camp",
    subtitle: "Jack's Camp — Makgadikgadi",
    location: "Makgadikgadi · Pans de sel",
    category: "Camp vintage iconic",
    rating: 4.7,
    reviewCount: 423,
    image: "/assets/images/destination/botswana/jack's_camp.webp",
    gallery: [
      "/assets/images/accommodations/jacks-camp-1.jpg",
      "/assets/images/accommodations/jacks-camp-2.jpg",
    ],
    text: "Légendaire camp vintage en toile tendue au bord des pans de Makgadikgadi, là où les explorateurs africains campaient il y a un siècle. Rencontres avec les suricates, nuit sur les pans, quad au lever du soleil et observation des étoiles dans un silence absolu.",
    awards: ["Design iconique", "Expérience unique"],
    priceRange: "€€€",
    features: ["Style vintage", "Suricates apprivoisés", "Observation étoiles"],
  },
  {
    title: "DumaTau Camp",
    subtitle: "DumaTau Camp — Chobe",
    location: "Linyanti · Corridor de Chobe",
    category: "Camp premium",
    rating: 4.8,
    reviewCount: 234,
    image: "/assets/images/destination/botswana/duma_camp.jpg",
    gallery: [
      "/assets/images/accommodations/dumatau-camp-1.jpg",
      "/assets/images/accommodations/dumatau-camp-2.jpg",
    ],
    text: "Positionné sur la rive de la rivière Linyanti, face au parc national de Chobe, DumaTau bénéficie d'une position stratégique pour observer les migrations d'éléphants. Safaris en bateau, à pied et en 4x4 dans l'une des zones les plus riches du nord Botswana.",
    awards: ["Meilleure observation", "Guide experts"],
    priceRange: "€€€€",
    features: ["Vue sur rivière", "Migration éléphants", "Multi-safaris"],
  },
];

export const seasons = [
  {
    period: "Novembre - Janvier",
    title: "Saison verte",
    text: "Paysages verdoyants, naissances dans les troupeaux, lumiere photographique magnifique. Moins de visiteurs, tarifs plus attractifs. C'est la periode ideale pour les passionnes d'oiseaux: plus de 500 especes recensees dans le delta.",
    tags: ["Oiseaux", "Photographie", "Prix reduits"],
  },
  {
    period: "Fevrier - Avril",
    title: "Saison des pluies",
    text: "Saison humide, chaleur plus intense. Les Makgadikgadi Pans se remplissent d'eau, attirant flamants roses et zebres en migration. Bebes animaux abondants. Certaines pistes peuvent etre difficiles d'acces dans le nord.",
    tags: ["Migration zebres", "Flamants", "Faune juvenile"],
  },
  {
    period: "Mai - Juillet",
    title: "Debut de saison seche",
    text: "Temperatures douces et agreables. Les eaux de l'Okavango commencent a monter avec l'inondation annuelle venue d'Angola. Excellent pour les safaris en 4x4 et les premieres activites de mokoro. Animaux de plus en plus visibles.",
    tags: ["Safari", "Mokoro", "Autotour"],
  },
  {
    period: "Aout - Octobre",
    title: "Meilleure saison safari",
    text: "La saison la plus prisee. Les eaux de l'Okavango sont au maximum entre juillet et septembre, les animaux se concentrent aux points d'eau, la vegetation est clairsemee. Spectacle garanti: elephants, lions, guepards, lycaons. Reservez tres en avance.",
    tags: ["Safari", "Mokoro", "Delta au maximum"],
    featured: true,
  },
];

export const seasonStats = [
  { value: "28 - 38°C", label: "Ete (nov. - mars)" },
  { value: "8 - 26°C", label: "Hiver (mai - sept.)" },
  { value: "Juil. - Sept.", label: "Delta au maximum" },
  { value: "7 - 14 jours", label: "Duree ideale du sejour" },
  { value: "Toute l'annee", label: "Excellente destination" },
];

export const faqs = [
  // {
  //   question: "Quelle est la meilleure période pour un safari au Botswana ?",
  //   answer:
  //     "La saison sèche (mai à octobre) est la meilleure période pour les safaris en termes d'observation animalière. Les animaux se concentrent autour des points d'eau, la végétation est clairsemée et la faune est facilement visible. Pour le delta de l'Okavango spécifiquement, la période juillet à septembre correspond aux eaux hautes (crue annuelle venue d'Angola) — c'est le moment idéal pour le mokoro et les safaris en bateau. La saison verte (novembre à avril) offre ses propres merveilles : paysages luxuriants, naissances animales, oiseaux migrateurs et lumière magnifique pour la photographie.",
  // },
  // {
  //   question: "Faut-il un visa pour entrer au Botswana ?",
  //   answer:
  //     "Non. Les ressortissants français, belges, suisses et de la plupart des pays de l'Union Européenne bénéficient d'une exemption de visa pour des séjours touristiques jusqu'à 90 jours au Botswana. Il suffit de présenter un passeport valide 6 mois au-delà de la date de retour et un billet de retour ou de continuation. Un tampon d'entrée est apposé à l'arrivée.",
  // },
  {
    question:
      "Pourquoi le Botswana est-il considéré comme une destination haut de gamme ",
    answer:
      "Le Botswana a fait le choix stratégique d'un tourisme à faible impact et haut volume de valeur. La politique nationale limite délibérément le nombre de visiteurs dans les réserves pour préserver la qualité des écosystèmes et l'expérience des voyageurs. Conséquence : les lodges sont moins nombreux, plus exclusifs, et les tarifs sont plus élevés qu'en Afrique de l'Est par exemple. Mais en contrepartie, vous bénéficiez d'une faune abondante, d'espaces immenses sans foule, et de guides parmi les meilleurs du continent. C'est la qualité de l'expérience qui justifie l'investissement, et nos clients le confirment unanimement.",
  },
  {
    question: "Comment rejoindre l'Okavango depuis l'Europe ?",
    answer:
      "La porte d'entrée principale pour le delta de l'Okavango est l'aéroport de Maun (MUB), relié à Johannesburg (JNB) par plusieurs compagnies dont South African Airways et Airlink. Depuis Paris, le trajet total dure environ 14 à 16 heures avec une escale à Johannesburg (9h de vol Paris–JNB, puis 1h30 JNB–Maun). Pour Chobe, l'aéroport de Kasane (BBK) est l'alternative, également accessible via Johannesburg. La plupart des camps de l'Okavango sont ensuite accessibles en avion charter depuis Maun — Suntrail organise tous vos transferts.",
  },
  {
    question: "Le Botswana est-il une destination adaptée aux familles ?",
    answer:
      "Oui, sous certaines conditions. Certains camps exclusifs au Botswana accueillent les enfants dès 6 ans pour les safaris en véhicule. D'autres, pour des raisons de sécurité (safaris à pied, zones de prédateurs), sont réservés aux adultes. Les familles ont tout intérêt à combiner le Botswana avec un séjour aux Chutes Victoria côté Zimbabwe, idéal pour les enfants. Chez Suntrail, nous sélectionnons soigneusement les camps adaptés à chaque profil de famille et adaptons chaque itinéraire au rythme et aux besoins des enfants.",
  },
  {
    question:
      "Peut-on combiner le Botswana avec d'autres pays d'Afrique australe ?",
    answer: `Absolument — c'est même l'une des combinaisons les plus populaires d'Afrique australe. Les circuits multi-pays les plus demandés sont :

• Botswana + Zimbabwe (Chutes Victoria) — le classique absolu
• Botswana + Namibie (Okavango + Etosha + Namib)
• Botswana + Zambie + Zimbabwe (triangle des Chutes Victoria)
• Botswana + Afrique du Sud (Kruger + Okavango)

Suntrail conçoit ces circuits combinés avec la même exigence que les itinéraires mono-pays : logistique fluide, hébergements cohérents et accompagnement de bout en bout.`,
  },
  {
    question: "Le Botswana est-il un pays sûr pour les voyageurs ?",
    answer:
      "Oui. Le Botswana est l'un des pays les plus stables politiquement et les plus sûrs d'Afrique subsaharienne. La criminalité envers les touristes est très faible. Les précautions principales concernent la nature sauvage elle-même : dans les réserves, les consignes de sécurité des guides doivent être rigoureusement respectées (ne pas sortir du camp la nuit, ne pas descendre du véhicule sans autorisation). Nos voyageurs sont systématiquement briefés avant chaque étape.",
  },
];

export const suntrailReasons = [
  {
    title: "Expertise locale de l'Afrique australe",
    text: "Notre equipe connait chaque camp, chaque concession, chaque saison du Botswana. Nos recommandations viennent du terrain et d'un reseau de partenaires locaux de confiance, pas d'un catalogue ou d'un algorithme.",
  },
  {
    title: "Itineraires 100% sur mesure",
    text: "Chaque voyage est concu autour de vos envies, votre rythme et votre budget. Safari romantique a deux, aventure en famille, photographie animaliere ou immersion culturelle, nous adaptons chaque detail a vos attentes.",
  },
  {
    title: "Selection rigoureuse des lodges",
    text: "Nous visitons et selectionnons personnellement chaque lodge et camp de notre catalogue selon des criteres stricts: qualite des guides, localisation, integration environnementale, cuisine et authenticite de l'experience proposee.",
  },
  {
    title: "Approche responsable du safari",
    text: "Nous travaillons exclusivement avec des partenaires engages dans la conservation et le developpement des communautes locales. Voyager au Botswana avec Suntrail, c'est contribuer directement a la protection de la faune sauvage.",
  },
  {
    title: "Accompagnement francophone",
    text: "De la demande de devis a votre retour, notre equipe vous accompagne en francais a chaque etape. Nos partenaires locaux sont egalement selectionnes pour leur capacite a accueillir des voyageurs francophones.",
  },
  {
    title: "Serenite avant, pendant, apres",
    text: "Assistance disponible pendant tout votre sejour. Vols perturbes, changements de derniere minute, imprevus climatiques, notre equipe est la pour gerer a votre place et vous permettre de vous concentrer sur l'essentiel: profiter.",
  },
];
