import {
  CIRCUIT_CATEGORIES,
  type Circuit,
  type CircuitCategorie,
  type CircuitFormat,
  type CircuitType,
  type ItineraryDay,
  type ItineraryDetail,
  type PriceDetails,
  type TripFacts,
} from "@/types/circuits";

/* -------------------------------------------------------------------------- */
/*  Draft types: everything is a string so inputs stay simple to bind.         */
/* -------------------------------------------------------------------------- */

export interface DayDraft {
  key: string;
  day: string;
  location: string;
  desc: string;
  /** one per line */
  activities: string;
  distance: string;
  accommodation: string;
  /** one path per line */
  images: string;
}

export interface DetailDraft {
  key: string;
  day: string;
  dates: string;
  site: string;
  hotel: string;
  room: string;
  pension: string;
}

export interface CircuitDraft {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  desc: string;
  categorie: CircuitCategorie;
  category: CircuitFormat;
  type: CircuitType;
  duration: string;
  price: string;
  priceEUR: string;
  priceNAD: string;
  priceIsEstimate: boolean;
  priceNote: string;
  referenceCurrency: string;
  reference: string;
  image: string;
  map: string;
  donwnloadLink: string;
  people: string;
  vehicle: string;
  /** comma separated */
  countries: string;
  departureFrom: string;
  returnTo: string;
  /** one per line */
  highlights: string;
  inclus: string;
  exclusions: string;
  itinerary: DayDraft[];
  details: DetailDraft[];
  tripFacts: TripFacts;
}

export type FormErrors = Record<string, string>;

/* -------------------------------------------------------------------------- */
/*  Small helpers                                                              */
/* -------------------------------------------------------------------------- */

let counter = 0;
const uid = () => `k${Date.now().toString(36)}${(counter++).toString(36)}`;

export const toLines = (s: string): string[] =>
  s
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);

const fromLines = (a: string[] | undefined): string => (a ?? []).join("\n");

export function slugify(input: string): string {
  return input
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/&/g, " et ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const parseDay = (s: string): number | string => {
  const t = s.trim();
  return /^\d+$/.test(t) ? Number(t) : t;
};

/** How many calendar days an itinerary covers, counting ranges like "2-3" as 2. */
export function countDays(days: Pick<DayDraft, "day">[]): number {
  return days.reduce((sum, d) => {
    const m = d.day.trim().match(/^(\d+)\s*[-–&]\s*(\d+)$/);
    if (m) return sum + Math.max(1, Number(m[2]) - Number(m[1]) + 1);
    return sum + (d.day.trim() ? 1 : 0);
  }, 0);
}

export const PENSION_OPTIONS = [
  "BB",
  "DBB",
  "FB",
  "FI",
  "LDBB",
  "Tout compris",
  "Pension complète",
  "-",
];

export const DEFAULT_TRIP_FACTS: TripFacts = {
  transport: "",
  accommodation: "",
  departureFrom: "Windhoek",
  bestSeason: "Mai à octobre (saison sèche)",
  tourType: "",
  meals: "",
  language: "Guide francophone à l'arrivée",
  groupSize: "2 personnes (voyage privatif)",
};

export const emptyDay = (day = ""): DayDraft => ({
  key: uid(),
  day,
  location: "",
  desc: "",
  activities: "",
  distance: "",
  accommodation: "",
  images: "",
});

export const emptyDetail = (day = ""): DetailDraft => ({
  key: uid(),
  day,
  dates: "",
  site: "",
  hotel: "",
  room: "",
  pension: "",
});

export function emptyDraft(id: number): CircuitDraft {
  return {
    id,
    slug: "",
    title: "",
    excerpt: "",
    desc: "",
    categorie: CIRCUIT_CATEGORIES[0],
    category: "Autotour",
    type: "classique",
    duration: "",
    price: "Sur devis",
    priceEUR: "",
    priceNAD: "",
    priceIsEstimate: false,
    priceNote: "",
    referenceCurrency: "N$",
    reference: "",
    image: "",
    map: "",
    donwnloadLink: "#",
    people: "2",
    vehicle: "",
    countries: "",
    departureFrom: "",
    returnTo: "",
    highlights: "",
    inclus: "",
    exclusions: "",
    itinerary: [emptyDay("1")],
    details: [emptyDetail("1")],
    tripFacts: { ...DEFAULT_TRIP_FACTS },
  };
}

/* -------------------------------------------------------------------------- */
/*  Circuit <-> draft                                                          */
/* -------------------------------------------------------------------------- */

export function circuitToDraft(c: Circuit): CircuitDraft {
  return {
    id: c.id,
    slug: c.slug,
    title: c.title,
    excerpt: c.excerpt,
    desc: c.desc,
    categorie: c.categorie,
    category: c.category,
    type: c.type,
    duration: c.duration,
    price: c.price,
    priceEUR: c.priceDetails?.totalPerPersonEUR?.toString() ?? "",
    priceNAD: c.priceDetails?.totalPerPersonNAD?.toString() ?? "",
    priceIsEstimate: c.priceDetails?.isEstimate ?? false,
    priceNote: c.priceDetails?.note ?? "",
    referenceCurrency: c.referenceCurrency ?? "",
    reference: c.reference ?? "",
    image: c.image,
    map: c.map,
    donwnloadLink: c.donwnloadLink,
    people: String(c.people),
    vehicle: c.vehicle,
    countries: (c.countries ?? []).join(", "),
    departureFrom: c.departureFrom ?? "",
    returnTo: c.returnTo ?? "",
    highlights: fromLines(c.highlights),
    inclus: fromLines(c.inclus),
    exclusions: fromLines(c.exclusions),
    itinerary: c.itinerary.map((d) => ({
      key: uid(),
      day: String(d.day),
      location: d.location,
      desc: d.desc,
      activities: fromLines(d.activities),
      distance: d.distance ?? "",
      accommodation: d.accommodation ?? "",
      images: fromLines(d.images),
    })),
    details: c.itineraryDetails.map((d) => ({
      key: uid(),
      day: d.day,
      dates: d.dates ?? "",
      site: d.site,
      hotel: d.hotel,
      room: d.room ?? "",
      pension: d.pension,
    })),
    tripFacts: { ...c.tripFacts },
  };
}

/**
 * Builds a clean Circuit from the form. Optional fields that are empty are left
 * out entirely. `base` (the circuit being edited) lets us keep what the form
 * can't edit: the `images` gallery (imported files) and extra price fields.
 */
export function draftToCircuit(d: CircuitDraft, base?: Circuit): Circuit {
  const itinerary: ItineraryDay[] = d.itinerary.map((x) => {
    const out: ItineraryDay = {
      day: parseDay(x.day),
      location: x.location.trim(),
      desc: x.desc.trim(),
      activities: toLines(x.activities),
    };
    if (x.distance.trim()) out.distance = x.distance.trim();
    if (x.accommodation.trim()) out.accommodation = x.accommodation.trim();
    const imgs = toLines(x.images);
    if (imgs.length) out.images = imgs;
    return out;
  });

  const itineraryDetails: ItineraryDetail[] = d.details.map((x) => ({
    day: x.day.trim(),
    ...(x.dates.trim() ? { dates: x.dates.trim() } : {}),
    site: x.site.trim(),
    hotel: x.hotel.trim(),
    ...(x.room.trim() ? { room: x.room.trim() } : {}),
    pension: x.pension.trim(),
  }));

  const tripFacts = Object.fromEntries(
    Object.entries(d.tripFacts).map(([k, v]) => [k, v.trim()]),
  ) as unknown as TripFacts;

  // Optional price block
  const eur = Number(d.priceEUR);
  const nad = Number(d.priceNAD);
  const priceDetails: PriceDetails = { ...(base?.priceDetails ?? {}) };
  if (d.priceEUR.trim() && !Number.isNaN(eur))
    priceDetails.totalPerPersonEUR = eur;
  else delete priceDetails.totalPerPersonEUR;
  if (d.priceNAD.trim() && !Number.isNaN(nad))
    priceDetails.totalPerPersonNAD = nad;
  else delete priceDetails.totalPerPersonNAD;
  if (d.priceIsEstimate) priceDetails.isEstimate = true;
  else delete priceDetails.isEstimate;
  if (d.priceNote.trim()) priceDetails.note = d.priceNote.trim();
  else delete priceDetails.note;

  const countries = d.countries
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  // Keys are written in the same order as data/circuits.ts, so exported blocks
  // look like the circuits already in the file and diffs stay small.
  const circuit: Circuit = {
    id: d.id,
    slug: d.slug.trim(),
    title: d.title.trim(),
    desc: d.desc.trim(),
    excerpt: d.excerpt.trim(),
    highlights: toLines(d.highlights),
    categorie: d.categorie,
    duration: `${Number.parseInt(d.duration, 10) || 0}` as `${number}`,
    price: d.price.trim(),
    image: d.image.trim(),
    inclus: toLines(d.inclus),
    exclusions: toLines(d.exclusions),
    itinerary,
    itineraryDetails,
    map: d.map.trim(),
    category: d.category,
    type: d.type,
    people: Number.parseInt(d.people, 10) || 0,
    vehicle: d.vehicle.trim(),
    ...(d.referenceCurrency.trim()
      ? { referenceCurrency: d.referenceCurrency.trim() }
      : {}),
    ...(d.reference.trim() ? { reference: d.reference.trim() } : {}),
    ...(countries.length ? { countries } : {}),
    ...(d.departureFrom.trim()
      ? { departureFrom: d.departureFrom.trim() }
      : {}),
    ...(d.returnTo.trim() ? { returnTo: d.returnTo.trim() } : {}),
    ...(Object.keys(priceDetails).length ? { priceDetails } : {}),
    tripFacts,
    donwnloadLink: d.donwnloadLink.trim(),
    ...(base?.images ? { images: base.images } : {}),
  };

  return circuit;
}

/* -------------------------------------------------------------------------- */
/*  Validation                                                                 */
/* -------------------------------------------------------------------------- */

const REQUIRED = "Ce champ est obligatoire.";

export function validateDraft(
  d: CircuitDraft,
  otherSlugs: string[],
): FormErrors {
  const e: FormErrors = {};
  const need = (key: string, value: string, msg = REQUIRED) => {
    if (!value.trim()) e[key] = msg;
  };

  need("title", d.title);
  if (!d.slug.trim()) e.slug = REQUIRED;
  else if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(d.slug.trim()))
    e.slug =
      "Utilisez uniquement des minuscules, des chiffres et des tirets (ex. nature-12-jours).";
  else if (otherSlugs.includes(d.slug.trim()))
    e.slug = "Ce slug est déjà utilisé par un autre circuit.";

  need("excerpt", d.excerpt);
  need("desc", d.desc);

  if (!/^\d+$/.test(d.duration.trim()) || Number(d.duration) < 1)
    e.duration = "Indiquez un nombre de jours, par exemple 13.";
  need(
    "price",
    d.price,
    "Indiquez un prix, par exemple « 7,040€ » ou « Sur devis ».",
  );
  need("image", d.image);
  need("vehicle", d.vehicle);
  if (!/^\d+$/.test(d.people.trim()) || Number(d.people) < 1)
    e.people = "Indiquez un nombre de voyageurs.";
  need(
    "donwnloadLink",
    d.donwnloadLink,
    "Indiquez un chemin, ou # s'il n'y a pas encore de PDF.",
  );

  if (toLines(d.highlights).length === 0)
    e.highlights = "Ajoutez au moins un point fort.";
  if (toLines(d.inclus).length === 0)
    e.inclus = "Ajoutez au moins un élément inclus.";

  if (d.itinerary.length === 0)
    e.itinerary = "Ajoutez au moins une étape à l'itinéraire.";
  d.itinerary.forEach((x, i) => {
    need(`itinerary.${i}.day`, x.day);
    need(`itinerary.${i}.location`, x.location);
    need(`itinerary.${i}.desc`, x.desc);
  });

  d.details.forEach((x, i) => {
    need(`details.${i}.day`, x.day);
    need(`details.${i}.site`, x.site);
    need(
      `details.${i}.hotel`,
      x.hotel,
      "Indiquez l'hébergement, ou - pour le jour de retour.",
    );
    need(
      `details.${i}.pension`,
      x.pension,
      "Indiquez la formule, ou - s'il n'y en a pas.",
    );
  });

  (Object.keys(d.tripFacts) as (keyof TripFacts)[]).forEach((k) =>
    need(`tripFacts.${k}`, d.tripFacts[k]),
  );

  return e;
}

/* -------------------------------------------------------------------------- */
/*  Export                                                                     */
/* -------------------------------------------------------------------------- */

/** Formats one circuit as a TypeScript object literal, ready to paste into circuitsData. */
export function toTypeScript(c: Circuit): string {
  const { images, ...rest } = c;
  const json = JSON.stringify(rest, null, 2).replace(
    /^(\s*)"([A-Za-z_$][\w$]*)":/gm,
    "$1$2:",
  );
  const body = json
    .split("\n")
    .map((l) => `  ${l}`)
    .join("\n");
  const note = images
    ? "  // Le champ `images` (imports d'images) n'est pas exportable : recopiez-le à la main.\n"
    : "";
  return `${note}${body},`;
}

/* -------------------------------------------------------------------------- */
/*  Local persistence (swap for an API call when you have a backend)           */
/* -------------------------------------------------------------------------- */

const STORAGE_KEY = "suntrail-admin-circuits-v1";

export function loadLocal(): Record<number, Circuit> {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Record<number, Circuit>) : {};
  } catch {
    return {};
  }
}

export function saveLocal(all: Record<number, Circuit>): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
  } catch {
    /* storage full or blocked: the export button still works */
  }
}
