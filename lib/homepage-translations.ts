import englishMessages from "@/messages/en.json";
import frenchMessages from "@/messages/fr.json";
import { inspirationSlugs, type SiteLocale } from "@/lib/inspiration-slugs";

type HomepageKey = keyof typeof englishMessages.Homepage;

const translations: Array<[string, HomepageKey]> = [
  ["Voyages privés d’exception à travers les destinations les plus emblématiques d’Afrique australe.", "heroDescription"],
  ["Nous sommes une équipe d’experts locaux, de guides confirmés et de conseillers dédiés, unis pour créer des voyages fluides, authentiques et inoubliables. Chaque itinéraire reflète notre parfaite connaissance du terrain, notre exigence du détail et notre profond respect pour la nature.", "teamDescription"],
  ["Après votre demande de devis, un conseiller Suntrail vous contacte dans les 24h. Ensemble, nous concevons un itinéraire personnalisé selon vos dates, votre budget et vos envies. Une fois validé, nous gérons toute la logistique : vols intérieurs, lodges, guides, transferts et permis.", "bookingAnswer"],
  ["La saison sèche (mai à octobre) est idéale pour les safaris — la végétation est clairsemée et les animaux se regroupent autour des points d'eau. Pour le Botswana, juillet–octobre est la haute saison, avec des concentrations spectaculaires dans le delta de l'Okavango.", "bestSeasonAnswer"],
  ["Oui. Depuis le 1er avril 2025, les voyageurs français, belges, suisses et canadiens doivent obtenir un visa pour entrer en Namibie. La demande se fait en ligne sur le portail officiel ", "namibiaVisaAnswerPrefix"],
  [", de préférence au moins deux semaines avant le départ : le traitement prend en général 5 à 7 jours ouvrables. Le coût est d'environ 1 600 N$ par personne, soit près de 82 €. Votre conseiller Suntrail vous accompagne pas à pas dans la démarche.", "namibiaVisaAnswerSuffix"],
  ["Le Rwanda propose le visa en ligne (e-visa) accessible à tous les nationalités. Le Zimbabwe délivre un visa à l'arrivée pour la plupart des voyageurs. Notre équipe vous guide sur les formalités propres à chaque destination lors de la préparation de votre voyage.", "otherVisasAnswer"],
  ["Absolument. Nous concevons des voyages familiaux adaptés à tous les âges, avec des activités sécurisées et enrichissantes. La Namibie et le Zimbabwe offrent d'excellentes options pour les familles, avec des lodges qui accueillent les enfants dès 6 ans pour les safaris en véhicule.", "familyTravelAnswer"],
  ["L'Afrique, dans sa plus belle expression", "africaAtItsBest"],
  ["Les artisans", "journeyMakersLine1"],
  ["de votre voyage", "journeyMakersLine2"],
  ["Voyages sur mesure, sans compromis", "tailorMadeNoCompromise"],
  ["Chaque itinéraire est conçu exclusivement pour vous—selon vos envies, votre rythme et votre vision du voyage.", "tailorMadeDescription"],
  ["Basés en Namibie, nous connaissons chaque destination en profondeur et vous ouvrons les portes d’expériences uniques.", "localExpertiseDescription"],
  ["L’excellence au cœur", "excellenceLine1"],
  ["de chaque voyage", "excellenceLine2"],
  ["Des itinéraires conçus spécialement pour vous faire vivre des moments forts et inoubliables.", "itineraryDescription"],
  ["À vos côtés à tout moment, où que vous soyez, avec un accompagnement discret et réactif.", "supportDescription"],
  ["Encadrement professionnel et suivi permanent pour garantir votre tranquillité tout au long du voyage.", "safetyDescription"],
  ["Des experts locaux, offrant une connaissance approfondie, riches et parfaitement encadrées.", "guidesDescription"],
  ["Quelle est la meilleure période pour visiter la Namibie et le Botswana ?", "bestSeasonQuestion"],
  ["Comment se déroule la réservation d'un voyage sur mesure ?", "bookingQuestion"],
  ["Faut-il un visa pour le Rwanda ou le Zimbabwe ?", "otherVisasQuestion"],
  ["Les voyages Suntrail sont-ils adaptés aux familles avec enfants ?", "familyTravelQuestion"],
  ["Faut-il un visa pour la Namibie ?", "namibiaVisaQuestion"],
  ["Nos plus belles destinations", "bestDestinations"],
  ["Nos destinations d’exception", "exceptionalDestinations"],
  ["Nos Voyages sur mesure", "ourTailorMadeTrips"],
  ["Voyages sur mesure", "tailorMadeTrips"],
  ["Pourquoi choisir Suntrail", "whyChooseSuntrail"],
  ["Ce que disent nos clients", "clientReviews"],
  ["Qui sommes-nous ?", "whoWeAre"],
  ["Lancez votre prochaine aventure", "startAdventure"],
  ["Bienvenue chez Suntrail", "welcome"],
  ["L'art du voyage sur mesure!", "customTravelTagline"],
  ["Découvrez nos destinations", "discoverDestinations"],
  ["Explorez notre destination", "exploreDestinations"],
  ["Toutes nos destinations", "allDestinations"],
  ["Osez l'Afrique authentique!", "authenticAfrica"],
  ["Découvrir plus", "discoverMore"],
  ["Découvrir davantage", "discoverFurther"],
  ["Demander un devis", "requestQuoteButton"],
  ["Demande de devis", "requestQuote"],
  ["Contactez nous", "contactUs"],
  ["Nous contacter", "footerContact"],
  ["Assistance 24h/24", "roundTheClockSupport"],
  ["Sécurité absolue", "completeSafety"],
  ["Guides locaux certifiés", "certifiedLocalGuides"],
  ["Note Google", "googleRating"],
  ["Basé sur 5 avis", "basedOnReviews"],
  ["Témoignages", "testimonials"],
  ["Questions fréquentes", "faq"],
  ["Destinations Couvertes", "destinationsCovered"],
  ["Voyageurs heureux", "happyTravellers"],
  ["Circuits proposés", "toursOffered"],
  ["Années d'expérience", "yearsExperience"],
  ["Parc national des Volcans", "volcanoesNationalPark"],
  ["Parc national d'Etosha", "etoshaNationalPark"],
  ["Delta de l'Okavango", "okavangoDelta"],
  ["Parc du Chobe", "chobeNationalPark"],
  ["Parc de Gorongosa", "gorongosaNationalPark"],
  ["Parc d'Akagera", "akageraNationalPark"],
  ["Parc de Kafue", "kafueNationalPark"],
  ["Parc de Hwange", "hwangeNationalPark"],
  ["Côte des Squelettes", "skeletonCoast"],
  ["Fish River Canyon", "fishRiverCanyon"],
  ["Makgadikgadi Pans", "makgadikgadiPans"],
  ["Désert du Kalahari", "kalahariDesert"],
  ["Désert du Namib", "namibDesert"],
  ["Île de Bazaruto", "bazarutoIsland"],
  ["Île de Mozambique", "mozambiqueIsland"],
  ["Chutes Victoria", "victoriaFalls"],
  ["Lower Zambezi", "lowerZambezi"],
  ["South Luangwa", "southLuangwa"],
  ["Great Zimbabwe", "greatZimbabwe"],
  ["Matobo Hills", "matoboHills"],
  ["Parc d'Etosha", "etosha"],
  ["Parc des Volcans", "volcanoesPark"],
  ["Parc National de Maputo", "maputoNationalPark"],
  ["Parc National de Hwange", "hwangeNationalPark"],
  ["Parc National de Kafue", "kafueNationalPark"],
  ["Lune de miel", "honeymoon"],
  ["Voyage de noces", "honeymoon"],
  ["Voyage de luxe", "luxuryTravel"],
  ["Voyages de luxe", "luxuryTravel"],
  ["En famille", "familyTravel"],
  ["Partir à deux", "couplesGetaway"],
  ["Escapade à deux", "couplesGetaway"],
  ["Safari photo/ornitho", "birdingSafari"],
  ["Circuits en autotour", "selfDriveTours"],
  ["Circuits guidés", "guidedTours"],
  ["Tous les circuits", "allTours"],
  ["DÃ©tails du circuit", "tourDetails"],
  ["DÃ©tails du blog", "blogDetails"],
  ["S'inscrire", "signUp"],
  ["Se connecter", "signIn"],
  ["Notre agence", "ourAgency"],
  ["Notre Agence", "ourAgency"],
  ["Notre équipe", "ourTeam"],
  ["Engagements", "commitments"],
  ["Inspirations", "inspirations"],
  ["Destinations", "destinations"],
  ["Circuits", "circuits"],
  ["Contact", "contact"],
  ["À propos", "aboutUs"],
  ["Accueil", "home"],
  ["Autotour", "autotour"],
  ["Reserver", "reserve"],
  ["Réserver", "reserve"],
  ["À partir de", "startingAt"],
  ["5 of 1 review", "fiveOfOneReview"],
  ["5 of 2 review", "fiveOfTwoReviews"],
  ["5 (2 review)", "fiveOfTwoReviews"],
  ["Based on 5 reviews", "basedOnReviews"],
  ["Explore hidden beaches", "exampleTourTitle"],
  ["From $1,499", "fromPriceExample"],
  ["Book Now", "bookNow"],
  ["Honeymoon Luxury", "honeymoonLuxury"],
  ["Egypt", "exampleDestination"],
  ["7 Days", "sevenDays"],
  ["Namibie", "namibia"],
  ["Botswana", "botswana"],
  ["Mozambique", "mozambique"],
  ["Rwanda", "rwanda"],
  ["Zambie", "zambia"],
  ["Zimbabwe", "zimbabwe"],
  ["Rwanda", "rwanda"],
  ["Namibia", "namibia"],
  ["Botsana", "botswana"],
  ["Chutte victoria", "chutesVictoria"],
  ["Gorilles & Volcans", "gorillasAndVolcanoes"],
  ["Sesriem", "sesriem"],
  ["Swakopmund", "swakopmund"],
  ["Kigali", "kigali"],
  ["Tofo Beach", "tofoBeach"],
  ["Suntrail Tours &amp; Safaris CC. Tous droits réservés. NTB TSO00410", "copyrightNotice"],
  ["Nature et conservation sur la côte sauvage avec guide privé", "wildCoastNatureConservation"],
  ["Classique du nord vers le sud", "classicNorthToSouth"],
  ["Namibie – Botswana – Chutes Victoria", "namibiaBotswanaVictoriaFalls"],
  ["Classique en 14 jours", "classic14Days"],
];

const sortedTranslations = [...translations].sort(
  ([sourceA], [sourceB]) => sourceB.length - sourceA.length,
);
const translationKeys = new Map(sortedTranslations);
const englishPathRewrites = [
  ["/engagements/notre-equipe", "/our-team"],
  ["/engagements/notre-agence", "/our-agency"],
  ["/engagements/a-propos", "/about"],
  ["/demande-devis", "/request-a-quote"],
  ["/circuits", "/tours"],
] as const;
const escapeRegExp = (value: string) =>
  value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const sourcePattern = new RegExp(
  sortedTranslations.map(([source]) => escapeRegExp(source)).join("|"),
  "g",
);

export function translateHomepageMarkup(markup: string, locale: string) {
  const messages =
    locale === "en"
      ? englishMessages.Homepage
      : locale === "fr"
        ? frenchMessages.Homepage
        : null;

  if (!messages) return markup;

  const translatedMarkup = markup.replace(
    sourcePattern,
    (source) => messages[translationKeys.get(source)!],
  );

  if (locale !== "fr" && locale !== "en") return translatedMarkup;

  const withEnglishPaths =
    locale === "en"
      ? englishPathRewrites.reduce(
          (result, [frenchPath, englishPath]) =>
            result.replace(
              new RegExp(`href="${escapeRegExp(frenchPath)}(?=/|\")`, "g"),
              `href="${englishPath}`,
            ),
          translatedMarkup,
        )
      : translatedMarkup;

  return Object.entries(inspirationSlugs).reduce((result, [id, slugs]) => {
    const localizedSlug = slugs[locale as SiteLocale];
    return result
      .replaceAll(`/inspirations/${slugs.fr}`, `/inspirations/${localizedSlug}`)
      .replaceAll(`/inspirations/${id}`, `/inspirations/${localizedSlug}`);
  }, withEnglishPaths);
}
