import type { StaticImageData } from "next/image";

/** Themes shown in the filter UI. Add a new one here and it becomes valid everywhere. */
export const CIRCUIT_CATEGORIES = [
  "Voyage de noces",
  "En famille",
  "Safari",
  "Escapade a deux",
  "Voyage de luxe",
  "Safari photo/ornitho",
] as const;
export type CircuitCategorie = (typeof CIRCUIT_CATEGORIES)[number];

/** How the trip is run (your `category` field). Not to be confused with `categorie` (theme). */
export const CIRCUIT_FORMATS = ["Autotour", "Circuit accompagné"] as const;
export type CircuitFormat = (typeof CIRCUIT_FORMATS)[number];

/** Your `type` field. Add a value here and it appears in the admin form. */
export const CIRCUIT_TYPES = [
  "luxe",
  "classique",
  "nature",
  "nature-conservation",
  "multi-pays",
] as const;
export type CircuitType = (typeof CIRCUIT_TYPES)[number];

export interface ItineraryDay {
  /** 1, or a range such as "2-3" when several nights are spent in the same place */
  day: number | string;
  location: string;
  desc: string;
  activities: string[];
  images?: string[];
  /** e.g. "257 km - 3h" */
  distance?: string;
  /** Used by the guided circuit, e.g. "Wolwedans - Petit-déjeuner, déjeuner et dîner" */
  accommodation?: string;
}

export interface ItineraryDetail {
  day: string;
  dates?: string;
  site: string;
  hotel: string;
  room?: string;
  /** BB, DBB, FB, FI, "Tout compris"... */
  pension: string;
}

export interface PriceDetails {
  totalPerPersonEUR?: number;
  totalPerPersonNAD?: number;
  /** "2 Adults" in some quotes, 2 in others */
  numberOfPeople?: number | string;
  /** ISO dates, e.g. "2026-09-05" */
  arrivalDate?: string;
  returnDate?: string;
  validUntil?: string;
  isEstimate?: boolean;
  note?: string;
}

export interface TripFacts {
  transport: string;
  accommodation: string;
  departureFrom: string;
  bestSeason: string;
  tourType: string;
  meals: string;
  language: string;
  groupSize: string;
}

export interface Circuit {
  id: number;
  slug: string;
  title: string;
  desc: string;
  excerpt: string;
  highlights: string[];

  categorie: CircuitCategorie;
  category: CircuitFormat;
  type: CircuitType;

  /** Number of days as a numeric string: "9", "13". A value like "15 days" is a type error on purpose. */
  duration: `${number}`;
  /** "7,040€" or "Sur devis" */
  price: string;
  priceDetails?: PriceDetails;
  referenceCurrency?: string;
  reference?: string;

  image: string;
  /** Circuit-level gallery; accepts imported images (StaticImageData) or URL strings */
  images?: (string | StaticImageData)[];

  inclus: string[];
  exclusions: string[];

  itinerary: ItineraryDay[];
  itineraryDetails: ItineraryDetail[];
  map: string;

  people: number;
  vehicle: string;
  tripFacts: TripFacts;

  /** Multi-country circuits */
  countries?: string[];
  /** Only set when the trip does not start and end in Windhoek */
  departureFrom?: string;
  returnTo?: string;

  /** Spelled as in your current data. Rename it here and in the data together if you want to fix the typo. */
  donwnloadLink: string;
}
