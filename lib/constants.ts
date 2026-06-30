export interface InspirationFeatureItem {
  tag: string;
  title: string;
  text: string;
}

export interface InspirationCircuitItem {
  image: string;
  alt: string;
  meta: string[];
  title: string;
  location: string;
  description: string;
  price: string;
  href: string;
}

export interface InspirationTipItem {
  title: string;
  text: string;
}

export interface InspirationIntro {
  eyebrow: string;
  title: string;
  paragraphs: string[];
  quote: string;
  quoteAuthor: string;
}

export interface InspirationFeatureSection {
  eyebrow: string;
  title: string;
  description?: string;
  items: InspirationFeatureItem[];
}

export interface InspirationCircuitsSection {
  eyebrow: string;
  title: string;
  items: InspirationCircuitItem[];
}

export interface InspirationTipsSection {
  eyebrow: string;
  title: string;
  items: InspirationTipItem[];
}

export interface Inspiration {
  id: string;
  slug: string;
  span?: 1 | 2 | 3 | 4;
  eyebrow: string;
  title: string;
  heroImage: string;
  heroAlt: string;
  heroText: string;
  inpirationText: string;
  intro: InspirationIntro;
  principles: InspirationFeatureSection;
  birding?: InspirationFeatureSection;
  circuits: InspirationCircuitsSection;
  tips: InspirationTipsSection;
}

export const inspirations: Inspiration[] = [
  {
    id: "escapade-a-deux",
    slug: "escapade-a-deux",
    span: 2,
    eyebrow: "Inspiration voyage",
    title: "Escapade à deux",
    heroImage: "/assets/images/destination/27.webp",
    heroAlt: "Escapade à deux en Afrique australe",
    inpirationText:
      "Un court séjour intense, loin du quotidien — formats de 5 à 8 jours pensés pour se retrouver sans la pression d'un grand circuit.",
    heroText:
      "Pas besoin d'un mariage ou d'un anniversaire pour s'offrir une parenthèse à deux — un court séjour intense, loin du quotidien, suffit parfois à tout changer.",
    intro: {
      eyebrow: "Le format court qui change tout",
      title: "Une vraie coupure, sans les contraintes d'un grand voyage",
      paragraphs: [
        "L'escapade à deux répond à un besoin différent du voyage de noces ou du grand safari : un format court, généralement 5 à 8 jours, pensé pour se retrouver sans la pression d'un itinéraire trop chargé. Une ou deux destinations suffisent, choisies pour leur accessibilité et leur intensité plutôt que pour leur exhaustivité.",
        "Nous recommandons souvent un format à deux temps : une étape spectaculaire pour le dépaysement total (chutes Victoria, Sossusvlei), suivie d'une étape plus intime pour le repos (camp de brousse isolé ou retraite côtière). L'objectif reste simple — un maximum d'émerveillement pour un minimum de fatigue logistique.",
      ],
      quote:
        "Une escapade à deux n'a pas besoin d'être un grand voyage. Cinq jours bien choisis, sans contrainte de temps, suffisent souvent à offrir plus de souvenirs qu'un mois de vacances classiques.",
      quoteAuthor: "Notre équipe Suntrail",
    },
    principles: {
      eyebrow: "Ce qui caractérise une bonne escapade",
      title: "4 principes pour un court séjour réussi",
      items: [
        {
          tag: "Format",
          title: "5 à 8 jours, pas plus",
          text: "Un format volontairement court qui évite la logistique lourde d'un grand circuit tout en offrant une vraie coupure avec le quotidien.",
        },
        {
          tag: "Simplicité",
          title: "Une ou deux destinations maximum",
          text: "Moins de trajets, plus de temps sur place — l'escapade privilégie la profondeur d'une étape à la multiplication des lieux visités.",
        },
        {
          tag: "Accessibilité",
          title: "Vols directs et trajets courts",
          text: "Nous sélectionnons des destinations facilement accessibles depuis l'Europe, pour maximiser le temps réellement passé sur place.",
        },
        {
          tag: "Intimité",
          title: "Hébergements pensés pour deux",
          text: "Suites avec vue, dîners privés sur demande, ambiance calme — l'escapade privilégie des lodges à taille humaine plutôt que les grandes structures.",
        },
      ],
    },
    circuits: {
      eyebrow: "Nos escapades à deux",
      title: "Des formats courts, pensés pour deux",
      items: [
        {
          image: "/assets/images/destination/27.webp",
          alt: "Chutes Victoria escapade",
          meta: ["5 jours", "Escapade", "Court séjour"],
          title: "Chutes Victoria en Tête-à-Tête",
          location: "Victoria Falls Town, Zimbabwe",
          description:
            "Un séjour court et spectaculaire face à l'une des merveilles naturelles du monde, avec dîner privé en option et activités à deux sur le Zambèze.",
          price: "1 890 € / pers.",
          href: "/demande-devis",
        },
        {
          image: "/assets/images/destination/29.webp",
          alt: "Sossusvlei escapade",
          meta: ["6 jours", "Escapade", "Désert"],
          title: "Sossusvlei — Désert & Étoiles",
          location: "Désert du Namib, Namibie",
          description:
            "Lever de soleil sur les dunes les plus hautes du monde, nuits sous l'un des ciels les plus purs de la planète et lodge intimiste en plein désert.",
          price: "2 190 € / pers.",
          href: "/demande-devis",
        },
      ],
    },
    tips: {
      eyebrow: "Bon à savoir",
      title: "Organiser une escapade courte",
      items: [
        {
          title: "Privilégiez les vols directs",
          text: "Pour un format court, choisissez des destinations accessibles sans correspondance longue — chaque heure de vol compte sur 5 jours.",
        },
        {
          title: "Une seule valise suffit",
          text: "Pas besoin de logistique lourde pour un court séjour — un bagage cabine bien pensé suffit généralement pour 5 à 8 jours.",
        },
        {
          title: "Réservez les options romantiques à l'avance",
          text: "Dîner privé, massage à deux, surclassement de chambre — ces options se confirment plus facilement en les demandant dès la réservation.",
        },
        {
          title: "Restez flexible sur les dates",
          text: "Les escapades courtes profitent souvent de tarifs avantageux en milieu de semaine ou en périodes creuses — une bonne option pour optimiser le budget.",
        },
      ],
    },
  },
  {
    id: "safari-en-famille",
    slug: "safari-en-famille",
    span: 2,
    eyebrow: "Inspiration voyage",
    title: "Safari en famille",
    heroImage: "/assets/images/destination/27.webp",
    heroAlt: "Safari en famille en Afrique australe",
    inpirationText:
      "Des itinéraires pensés pour les enfants de tous âges — lodges adaptés, activités pédagogiques et rythme familial.",
    heroText:
      "Faire découvrir l'Afrique à vos enfants n'est pas un pari — c'est une formule que nous avons affinée au fil des saisons : lodges adaptés, activités pédagogiques et un rythme qui respecte celui des plus jeunes.",
    intro: {
      eyebrow: "Pourquoi ça marche",
      title: "L'Afrique, le plus grand des livres d'images",
      paragraphs: [
        "Un enfant qui voit son premier éléphant en vrai ne l'oublie jamais. Le safari en famille n'est pas une version simplifiée du voyage adulte — c'est une manière différente de regarder la même Afrique, avec l'émerveillement en plus.",
        "Nous sélectionnons des lodges qui acceptent les enfants de tous âges, proposent des activités annexes (pistage, ateliers nature, piscines sécurisées) et des chambres familiales ou interconnectées. Le rythme du circuit est pensé pour limiter les longs trajets et privilégier les étapes confortables.",
      ],
      quote:
        "Le meilleur souvenir de voyage de nos enfants reste le matin où une famille d'éléphants a traversé devant le lodge pendant le petit-déjeuner. Ce sont ces instants que nous cherchons à provoquer.",
      quoteAuthor: "Notre équipe Suntrail",
    },
    principles: {
      eyebrow: "Ce qui change avec des enfants",
      title: "4 ajustements clés pour un safari réussi en famille",
      items: [
        {
          tag: "Logement",
          title: "Lodges « kids friendly »",
          text: "Chambres familiales, lits d'appoint, piscines sécurisées et personnel habitué aux enfants — nous présélectionnons uniquement des établissements adaptés.",
        },
        {
          tag: "Rythme",
          title: "Moins de trajets, plus de temps sur place",
          text: "Nous limitons les transferts longs et privilégions des séjours de 2 à 3 nuits minimum par étape pour laisser le temps de souffler.",
        },
        {
          tag: "Activités",
          title: "Pédagogie et découverte active",
          text: "Ateliers de pistage, visites de projets de conservation, observation guidée adaptée à l'âge — chaque étape devient une leçon vivante.",
        },
        {
          tag: "Sécurité",
          title: "Âge minimum et activités encadrées",
          text: "Les activités à risque (safari à pied, certaines marches) ont des âges minimums stricts. Nous filtrons les circuits en conséquence.",
        },
      ],
    },
    circuits: {
      eyebrow: "Nos circuits famille",
      title: "Des circuits pensés pour tous les âges",
      items: [
        {
          image: "/assets/images/destination/28.webp",
          alt: "Voyage en Famille Namibie",
          meta: ["13 jours", "Autotour", "Famille"],
          title: "Voyage en Famille — Namibie",
          location: "Windhoek · Damaraland · Etosha · Swakopmund",
          description:
            "Lodges confortables, safaris en 4x4 à Etosha, activités aquatiques à Swakopmund et rencontre avec les Himba — un autotour pensé pour les familles.",
          price: "2 890 € / pers.",
          href: "/demande-devis",
        },
        {
          image: "/assets/images/destination/30.webp",
          alt: "Botswana en famille",
          meta: ["9 jours", "Guidé", "Famille"],
          title: "Botswana en Douceur",
          location: "Chobe · Moremi · Delta de l'Okavango",
          description:
            "Safari en véhicule ouvert, balade en mokoro sur les eaux calmes du delta et camps spacieux avec piscine — le Botswana version familiale.",
          price: "3 690 € / pers.",
          href: "/demande-devis",
        },
      ],
    },
    tips: {
      eyebrow: "Bon à savoir",
      title: "Préparer un safari en famille",
      items: [
        {
          title: "Âge minimum pour les safaris à pied",
          text: "La plupart des parcs imposent un âge minimum (souvent 12-16 ans) pour les marches guidées — vérifiez bien avant de réserver une activité.",
        },
        {
          title: "Vaccinations & paludisme",
          text: "Certaines zones nécessitent une prophylaxie antipaludéenne adaptée à l'âge de l'enfant — à anticiper avec votre pédiatre 6 semaines avant le départ.",
        },
        {
          title: "Durée des trajets en safari",
          text: "Privilégiez des sorties courtes (2h max) pour les enfants en bas âge — la plupart des camps proposent des formules adaptées sur demande.",
        },
        {
          title: "Trousse de voyage",
          text: "Crème solaire forte protection, répulsif anti-moustique adapté, vêtements légers à manches longues et une bonne paire de jumelles pour chaque enfant.",
        },
      ],
    },
  },
  {
    id: "voyage-de-luxe",
    slug: "voyage-de-luxe",
    span: 1,
    eyebrow: "Inspiration voyage",
    title: "Voyage de luxe",
    heroImage: "/assets/images/destination/29.webp",
    heroAlt: "Voyage de luxe en Afrique australe",
    inpirationText:
      "Lodges primés, transferts en hélicoptère et service d'exception — l'Afrique australe dans son expression la plus raffinée.",
    heroText:
      "Villas privées avec piscine à débordement, vols en hélicoptère entre les camps, majordome personnel et cave à vin dans le désert — l'Afrique australe sait recevoir avec une élégance qui rivalise avec les plus grandes adresses du monde.",
    intro: {
      eyebrow: "L'excellence sans compromis",
      title: "Quand le confort devient une part de l'expérience",
      paragraphs: [
        "Le luxe en Afrique australe ne se mesure pas seulement au standing des chambres — il se vit dans la fluidité de chaque détail : transferts en hélicoptère pour éviter les longues routes, guides exclusifs dédiés à votre seul groupe, menus gastronomiques élaborés en pleine brousse, et un service d'une discrétion remarquable.",
        "Nous travaillons avec une sélection restreinte de lodges parmi les plus primés du continent — Singita, Wilderness, andBeyond — choisis pour leur architecture, leur emplacement exclusif et la qualité constante de leur personnel. Chaque détail de votre voyage est pensé pour effacer toute friction.",
      ],
      quote:
        "Le vrai luxe en Afrique n'est pas le marbre ou le champagne — c'est de ne jamais avoir à se soucier de rien, du transfert en hélicoptère au dîner improvisé sous les étoiles, pendant que le monde extérieur s'efface.",
      quoteAuthor: "Notre équipe Suntrail",
    },
    principles: {
      eyebrow: "Ce qui définit un voyage de luxe Suntrail",
      title: "4 standards que nous exigeons de nos partenaires",
      items: [
        {
          tag: "Exclusivité",
          title: "Camps de petite capacité",
          text: "Nous privilégions des lodges de 4 à 12 suites maximum, souvent avec piscine privée et vue imprenable, pour une intimité absolue.",
        },
        {
          tag: "Mobilité",
          title: "Transferts en hélicoptère",
          text: "Pour les circuits haut de gamme, les transferts en hélicoptère entre les camps offrent à la fois gain de temps et survol spectaculaire des paysages.",
        },
        {
          tag: "Gastronomie",
          title: "Cuisine de chef en pleine brousse",
          text: "Menus élaborés par des chefs formés, caves à vin sud-africaines soigneusement sélectionnées, dîners privés organisés sur demande.",
        },
        {
          tag: "Service",
          title: "Guides et majordomes dédiés",
          text: "Certains lodges proposent un guide privé exclusif à votre groupe pour toute la durée du séjour, ainsi qu'un service de majordome personnalisé.",
        },
      ],
    },
    circuits: {
      eyebrow: "Nos circuits de luxe",
      title: "L'Afrique australe dans son expression la plus raffinée",
      items: [
        {
          image: "/assets/images/destination/28.webp",
          alt: "Rwanda luxe Singita",
          meta: ["7 jours", "Luxe", "Rwanda"],
          title: "Rwanda — Gorilles & Grand Luxe",
          location: "Singita Kwitonda · Parc des Volcans",
          description:
            "Trek gorille suivi de nuits à Singita Kwitonda, l'un des lodges les plus primés d'Afrique, avec architecture en pierre volcanique et service d'exception.",
          price: "9 890 € / pers.",
          href: "/demande-devis",
        },
        {
          image: "/assets/images/destination/30.webp",
          alt: "Botswana hélicoptère luxe",
          meta: ["9 jours", "Luxe", "Transferts hélico"],
          title: "Botswana — Survol de l'Okavango",
          location: "Delta de l'Okavango · Concessions privées",
          description:
            "Transferts en hélicoptère entre des camps d'exception, safaris privatisés en concession exclusive et service de majordome — le Botswana sans aucun compromis.",
          price: "11 490 € / pers.",
          href: "/demande-devis",
        },
      ],
    },
    tips: {
      eyebrow: "Bon à savoir",
      title: "Organiser un voyage de luxe",
      items: [
        {
          title: "Réservez tôt",
          text: "Les suites les plus exclusives des lodges les plus primés se réservent souvent 9 à 12 mois à l'avance, en particulier en haute saison.",
        },
        {
          title: "Personnalisez chaque étape",
          text: "Indiquez-nous vos préférences précises — gastronomie, intimité, activités — pour que chaque lodge soit choisi en fonction de vos attentes exactes.",
        },
        {
          title: "Pensez aux vols privés",
          text: "Pour les circuits multi-destinations haut de gamme, le vol privé ou l'hélicoptère permet de gagner un temps précieux sur les longs trajets.",
        },
        {
          title: "Budget de référence",
          text: "Comptez généralement entre 800 € et plus de 1 500 € par jour et par personne pour une expérience de luxe complète, selon les destinations.",
        },
      ],
    },
  },
  {
    id: "voyage-de-noces",
    slug: "voyage-de-noces",
    span: 2,
    eyebrow: "Inspiration voyage",
    title: "Voyage de noces",
    heroImage: "/assets/images/destination/29.webp",
    heroAlt: "Voyage de noces safari Afrique australe",
    inpirationText:
      "Des camps intimes, des levers de soleil inoubliables et une Afrique partagée à deux — les plus beaux lodges romantiques du continent.",
    heroText:
      "Un lever de soleil sur le désert du Namib, un dîner à deux face au Zambèze, le silence d'un camp privé sans autre voyageur à l'horizon — l'Afrique australe est un théâtre rare pour commencer une vie à deux.",
    intro: {
      eyebrow: "Pourquoi l'Afrique pour une voyage de noces",
      title: "Une intimité que peu de destinations offrent",
      paragraphs: [
        "Les camps de brousse d'Afrique australe ont perfectionné l'art de l'intimité : villas privées avec piscine à débordement, dîners servis sous les étoiles, bains à remous donnant sur la savane. Beaucoup ne comptent que 6 à 12 tentes — l'opposé du tourisme de masse.",
        "Nous construisons chaque voyage de noces autour d'un déroulé narratif : une étape spectaculaire pour l'émerveillement (Sossusvlei, chutes Victoria), une étape intime pour se retrouver (camp privé au Zambèze ou à Bazaruto), et souvent une touche finale océanique pour clore le voyage en douceur.",
      ],
      quote:
        "Les meilleurs souvenirs de voyage de noces ne sont jamais les animaux vus, mais les instants partagés : un dîner improvisé sous l'arbre du camp, le silence du désert la nuit, la main tenue devant un troupeau d'éléphants.",
      quoteAuthor: "Notre équipe Suntrail",
    },
    principles: {
      eyebrow: "Ce qui définit une voyage de noces réussie",
      title: "4 ingrédients que nous intégrons systématiquement",
      items: [
        {
          tag: "Intimité",
          title: "Camps de petite taille",
          text: "Nous privilégions des hébergements de 6 à 14 tentes maximum, souvent avec des villas privées dotées de piscines individuelles.",
        },
        {
          tag: "Surprise",
          title: "Attentions romantiques",
          text: "Dîner privé sous les étoiles, décoration de chambre, bouteille de bulles à l'arrivée — nous coordonnons ces attentions avec chaque lodge.",
        },
        {
          tag: "Rythme",
          title: "Pas plus de 3 étapes",
          text: "Pour préserver l'intimité et éviter l'épuisement des transferts, nous limitons généralement le voyage à deux ou trois destinations maximum.",
        },
        {
          tag: "Contraste",
          title: "Brousse et océan",
          text: "Beaucoup de nos voyageurs combinent un safari intense avec une fin de séjour balnéaire — Bazaruto ou les Quirimbas sont des choix parfaits.",
        },
      ],
    },
    circuits: {
      eyebrow: "Nos circuits voyage de noces",
      title: "Des voyages pensés pour deux",
      items: [
        {
          image: "/assets/images/destination/27.webp",
          alt: "Namibie romantique",
          meta: ["10 jours", "Voyage de noces", "Lodge intime"],
          title: "Namibie — Désert & Étoiles",
          location: "Sossusvlei · Damaraland · Swakopmund",
          description:
            "Dunes de Sossusvlei au lever du soleil, nuits sous le ciel le plus pur d'Afrique et camps de charme isolés — une voyage de noces minérale et intime.",
          price: "3 990 € / pers.",
          href: "/demande-devis",
        },
        {
          image: "/assets/images/destination/29.webp",
          alt: "Zambie et Bazaruto voyage de noces",
          meta: ["12 jours", "Voyage de noces", "Safari & plage"],
          title: "Zambèze & Bazaruto",
          location: "Bas-Zambèze · Archipel de Bazaruto",
          description:
            "Safari en canoë sur le Zambèze dans un camp exclusif, puis villas sur pilotis face à l'océan Indien à Bazaruto — brousse et plage pour deux.",
          price: "5 490 € / pers.",
          href: "/demande-devis",
        },
      ],
    },
    tips: {
      eyebrow: "Bon à savoir",
      title: "Organiser sa voyage de noces",
      items: [
        {
          title: "Réservez tôt",
          text: "Les villas privées et suites voyage de noces des meilleurs camps se réservent souvent 9 à 12 mois à l'avance, surtout en haute saison.",
        },
        {
          title: "Mentionnez l'occasion",
          text: "Indiquez-nous qu'il s'agit d'une voyage de noces dès la demande de devis — de nombreux partenaires offrent des surclassements ou attentions spéciales.",
        },
        {
          title: "Pensez au contraste",
          text: "Alterner une étape spectaculaire et une étape calme évite la lassitude — nous structurons toujours le voyage autour de ce rythme.",
        },
        {
          title: "Budget réaliste",
          text: "Les camps les plus intimes ont un nombre de chambres limité, donc des tarifs plus élevés — comptez en moyenne 25 à 40% de plus qu'un safari classique.",
        },
      ],
    },
  },
  {
    id: "safari-photo-ornitho",
    slug: "safari-photo-ornitho",
    span: 1,
    eyebrow: "Inspiration voyage",
    title: "Safari photo/ornitho",
    heroImage: "/assets/images/destination/28.webp",
    heroAlt: "Safari photo et ornithologie en Afrique australe",
    inpirationText:
      "Des safaris conçus pour les photographes et ornithologues : lumières d'or, hides spécialisés, guides naturalistes experts.",
    heroText:
      "La lumière dorée de l'aube sur les dunes, un léopard dans un arbre à contre-jour, un rollier à longs brins d'Etosha en plein vol — un safari photo ou ornithologique se prépare différemment, du choix du véhicule au timing des sorties.",
    intro: {
      eyebrow: "Le regard du photographe et de l'ornithologue",
      title:
        "Un safari pensé pour la lumière et le détail, pas seulement pour la grande faune",
      paragraphs: [
        "Un safari photo n'est pas un safari classique avec un meilleur appareil. C'est un voyage structuré autour des golden hours, des hides spécialisés, des véhicules ouverts à 360° et de guides formés à anticiper la lumière autant que le comportement animal — qu'il s'agisse d'un léopard ou d'un calao.",
        "L'Afrique australe compte parmi les meilleures destinations ornithologiques au monde : plus de 900 espèces recensées entre la Namibie, le Botswana et la Zambie, des endémiques rares aux grands rapaces. Nous travaillons avec des guides naturalistes doublement formés — photo et identification ornithologique — et des hides spécialisés au ras de l'eau pour les deux pratiques.",
      ],
      quote:
        "La différence entre une bonne photo et une photo exceptionnelle tient souvent à 10 minutes d'attente supplémentaire et à un guide qui sait où se placer — que la cible soit un lion ou un martin-pêcheur pie.",
      quoteAuthor: "Notre équipe Suntrail",
    },
    principles: {
      eyebrow: "Ce qui distingue ce type de safari",
      title: "4 éléments que nous intégrons pour photographes et ornithologues",
      items: [
        {
          tag: "Véhicule",
          title: "Privatisation ou groupes réduits",
          text: "Véhicule entièrement privatisé ou limité à 4 passagers maximum, avec sièges individuels pivotants pour un angle optimal sur la faune comme sur l'avifaune.",
        },
        {
          tag: "Horaires",
          title: "Sorties calées sur la lumière et l'activité",
          text: "Départs avant le lever du soleil — moment de pointe pour l'activité aviaire comme pour la lumière — avec un rythme structuré autour de ces fenêtres.",
        },
        {
          tag: "Infrastructure",
          title: "Hides dédiés faune et avifaune",
          text: "Certains camps (Hwange, Okavango, Etosha) disposent de hides au ras de l'eau, parfaits aussi bien pour les grands mammifères que pour les limicoles et rapaces.",
        },
        {
          tag: "Guidage",
          title: "Guides naturalistes doublement formés",
          text: "Nos guides spécialisés identifient les chants, anticipent les parades nuptiales et connaissent les sites de nidification — un niveau d'expertise rare.",
        },
      ],
    },
    birding: {
      eyebrow: "Pour les passionnés d'avifaune",
      title: "Les meilleurs spots ornithologiques d'Afrique australe",
      description:
        "Quatre destinations qui concentrent la plus grande diversité d'espèces et les meilleures conditions d'observation.",
      items: [
        {
          tag: "Botswana",
          title: "Delta de l'Okavango",
          text: "Plus de 400 espèces recensées — pygargues vocifères, jacanas à poitrine dorée et une concentration exceptionnelle d'oiseaux d'eau dans les canaux du delta.",
        },
        {
          tag: "Namibie",
          title: "Etosha & Caprivi",
          text: "Du désert aux zones humides, la Namibie offre un contraste rare : outardes du désert à Etosha, martin-pêcheurs et hérons dans les plaines du Caprivi.",
        },
        {
          tag: "Zambie",
          title: "South Luangwa & Bas-Zambèze",
          text: "Plus de 400 espèces le long du fleuve — guêpiers carmins nichant en colonies sur les berges, un spectacle saisonnier unique au monde.",
        },
        {
          tag: "Rwanda",
          title: "Forêt de Nyungwe",
          text: "Plus de 300 espèces en forêt de montagne, dont plusieurs endémiques du rift Albertin — un terrain de jeu rare pour les ornithologues de forêt.",
        },
      ],
    },
    circuits: {
      eyebrow: "Nos circuits photo & ornitho",
      title: "Conçus pour l'œil exigeant",
      items: [
        {
          image: "/assets/images/destination/30.webp",
          alt: "Hwange affût photo",
          meta: ["9 jours", "Photo", "Véhicule privé"],
          title: "Hwange — Affûts & Éléphants",
          location: "Concessions privées de Hwange",
          description:
            "Nuits en hide photographique au bord des points d'eau, véhicule privatisé et concession exclusive — pensé pour la photo animalière intensive.",
          price: "4 990 € / pers.",
          href: "/demande-devis",
        },
        {
          image: "/assets/images/destination/29.webp",
          alt: "Okavango ornithologie",
          meta: ["8 jours", "Ornitho", "Guide spécialisé"],
          title: "Okavango — Circuit Ornithologique",
          location: "Delta de l'Okavango, Botswana",
          description:
            "Navigation en mokoro silencieux à travers les canaux du delta, guide ornithologue dédié et plus de 400 espèces potentiellement observables.",
          price: "4 690 € / pers.",
          href: "/demande-devis",
        },
      ],
    },
    tips: {
      eyebrow: "Bon à savoir",
      title: "Préparer son matériel",
      items: [
        {
          title: "Téléobjectif indispensable",
          text: "Un 100-400mm minimum est recommandé pour la faune ; un 600mm ou plus pour les portraits rapprochés de prédateurs ou d'oiseaux en vol.",
        },
        {
          title: "Jumelles haute qualité pour l'ornitho",
          text: "Un binoculaire 8x42 ou 10x42 de bonne qualité optique fait une différence majeure pour l'identification rapide des espèces à distance.",
        },
        {
          title: "Protection contre la poussière",
          text: "Sacs étanches, housses anti-poussière et lingettes de nettoyage sont indispensables — les pistes africaines sont exigeantes pour le matériel.",
        },
        {
          title: "Carnet d'observation ou application",
          text: "Une checklist régionale ou une application d'identification (eBird, Merlin) enrichit considérablement l'expérience de terrain.",
        },
      ],
    },
  },
  {
    id: "safari",
    slug: "safari",
    span: 4,
    eyebrow: "Inspiration voyage",
    title: "Safari",
    heroImage: "/assets/images/destination/30.webp",
    heroAlt: "Safari classique en Afrique australe",
    inpirationText:
      "Le grand voyage africain dans sa forme la plus pure — véhicule ouvert, savane à perte de vue et les Big Five dans leur habitat naturel.",
    heroText:
      "Le grand voyage africain dans sa forme la plus pure — véhicule ouvert, brousse à perte de vue, et la promesse de croiser les Big Five dans leur habitat naturel. C'est le safari qui a donné son nom à tous les autres.",
    intro: {
      eyebrow: "L'essence du voyage africain",
      title: "Le safari classique, toujours aussi puissant",
      paragraphs: [
        "Il y a une raison pour laquelle le mot « safari » reste synonyme d'Afrique australe : l'expérience du véhicule ouvert traversant la savane, du guide qui repère une trace fraîche, du silence suspendu devant un troupeau d'éléphants — rien n'a changé depuis des décennies, et c'est précisément ce qui en fait la force.",
        "Nous construisons nos circuits safari autour des parcs les plus emblématiques d'Afrique australe — Etosha, Chobe, Hwange, South Luangwa — en alternant sorties matinales et nocturnes, et en intégrant systématiquement un guide expérimenté capable de lire le terrain et d'anticiper les comportements animaliers.",
      ],
      quote:
        "Le safari classique n'a pas besoin d'être réinventé. Un bon véhicule, un guide qui connaît son terrain par cœur et le temps de s'arrêter quand la scène le mérite — c'est tout ce qu'il faut.",
      quoteAuthor: "Notre équipe Suntrail",
    },
    principles: {
      eyebrow: "Ce qui définit un bon safari",
      title: "4 fondamentaux que nous appliquons systématiquement",
      items: [
        {
          tag: "Guidage",
          title: "Guides expérimentés et passionnés",
          text: "Chaque circuit safari Suntrail est accompagné par un guide formé sur le terrain, capable de lire les traces et d'anticiper les déplacements de la faune.",
        },
        {
          tag: "Rythme",
          title: "Sorties matin et soir",
          text: "Les meilleures observations ont lieu aux heures fraîches — nos circuits respectent ce rythme naturel plutôt que de le sacrifier au confort.",
        },
        {
          tag: "Diversité",
          title: "Plusieurs écosystèmes en un voyage",
          text: "Savane, zones humides, forêt sèche — nos circuits combinent souvent plusieurs parcs pour varier les paysages et les espèces observées.",
        },
        {
          tag: "Big Five",
          title: "Des parcs à forte probabilité d'observation",
          text: "Nous sélectionnons des destinations reconnues pour leur densité de faune — lion, léopard, éléphant, buffle et rhinocéros, selon les parcs.",
        },
      ],
    },
    circuits: {
      eyebrow: "Nos circuits safari",
      title: "Le grand voyage africain, sans détour",
      items: [
        {
          image: "/assets/images/destination/27.webp",
          alt: "Namibie Essentielle safari",
          meta: ["10 jours", "Safari classique", "Guidé"],
          title: "Namibie Essentielle",
          location: "Etosha · Sossusvlei · Swakopmund",
          description:
            "Le grand classique namibien : faune dense d'Etosha autour des points d'eau, dunes spectaculaires de Sossusvlei et détente côtière à Swakopmund.",
          price: "2 990 € / pers.",
          href: "/demande-devis",
        },
        {
          image: "/assets/images/destination/28.webp",
          alt: "Zimbabwe et Zambie safari",
          meta: ["12 jours", "Safari classique", "Guidé"],
          title: "Zimbabwe & Zambie — Les Deux Rives",
          location: "Hwange · South Luangwa · Chutes Victoria",
          description:
            "Éléphants de Hwange, safari à pied en Zambie et chutes Victoria des deux côtés — le grand safari combiné des amateurs de faune.",
          price: "4 890 € / pers.",
          href: "/demande-devis",
        },
      ],
    },
    tips: {
      eyebrow: "Bon à savoir",
      title: "Préparer son safari",
      items: [
        {
          title: "Couleurs neutres recommandées",
          text: "Kaki, beige, vert olive — évitez le blanc, le noir et les couleurs vives qui peuvent perturber la faune ou attirer les insectes.",
        },
        {
          title: "Levez-vous tôt",
          text: "Les meilleures observations ont lieu tôt le matin et en fin de journée — les départs en safari se font souvent avant le lever du soleil.",
        },
        {
          title: "Jumelles personnelles recommandées",
          text: "Un bon binoculaire (8x42) transforme l'observation — nous conseillons d'en avoir un par personne plutôt que de partager.",
        },
        {
          title: "Patience et silence",
          text: "Les meilleures rencontres se méritent — un guide qui sait attendre en silence fait souvent toute la différence sur une sortie.",
        },
      ],
    },
  },
];
