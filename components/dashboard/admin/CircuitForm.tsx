"use client";

import { useMemo, useState, type ReactNode } from "react";
import { ArrowDown, ArrowUp, Copy, Plus, Trash2 } from "lucide-react";
import {
  CIRCUIT_CATEGORIES,
  CIRCUIT_FORMATS,
  CIRCUIT_TYPES,
  type Circuit,
  type TripFacts,
} from "@/types/circuits";
import {
  PENSION_OPTIONS,
  countDays,
  draftToCircuit,
  emptyDay,
  emptyDetail,
  slugify,
  validateDraft,
  type CircuitDraft,
  type DayDraft,
  type DetailDraft,
  type FormErrors,
} from "@/lib/circuit-admin";

type Props = {
  initial: CircuitDraft;
  /** The circuit being edited, if any. Keeps fields the form can't edit (image gallery). */
  base?: Circuit;
  /** Slugs of every other circuit, to catch duplicates. */
  otherSlugs: string[];
  onSaveDraft: (circuit: Circuit) => void;
  /** Called only when the circuit passes validation. */
  onExport: (circuit: Circuit) => void;
  onCancel: () => void;
};

const inputBase =
  "w-full rounded-md border bg-white px-3 py-2 text-sm text-[var(--ink)] placeholder:text-[var(--ink)]/35 focus:outline-none focus:ring-2";
const inputCls = (error?: string) =>
  `${inputBase} ${
    error
      ? "border-red-600 focus:ring-red-600/20"
      : "border-[var(--sand)] focus:border-[var(--teal-deep)] focus:ring-[var(--teal-deep)]/20"
  }`;

const TRIP_FACT_FIELDS: {
  key: keyof TripFacts;
  label: string;
  placeholder: string;
}[] = [
  {
    key: "transport",
    label: "Transport",
    placeholder: "Véhicule 4x4 (auto-tour, sans guide)",
  },
  {
    key: "accommodation",
    label: "Hébergement",
    placeholder: "Lodges 3-4 étoiles",
  },
  { key: "departureFrom", label: "Départ de", placeholder: "Windhoek" },
  {
    key: "bestSeason",
    label: "Meilleure saison",
    placeholder: "Mai à octobre (saison sèche)",
  },
  {
    key: "tourType",
    label: "Type de circuit",
    placeholder: "Autotour, Découverte",
  },
  {
    key: "meals",
    label: "Repas",
    placeholder: "Demi-pension selon les étapes",
  },
  {
    key: "language",
    label: "Langue",
    placeholder: "Guide francophone à l'arrivée",
  },
  {
    key: "groupSize",
    label: "Taille du groupe",
    placeholder: "2 personnes (voyage privatif)",
  },
];

const SECTIONS = [
  { id: "general", label: "Présentation" },
  { id: "tarif", label: "Tarif et réservation" },
  { id: "medias", label: "Images et documents" },
  { id: "contenu", label: "Points forts et inclusions" },
  { id: "itineraire", label: "Itinéraire jour par jour" },
  { id: "hebergements", label: "Hébergements" },
  { id: "infos", label: "Informations pratiques" },
];

function Field({
  label,
  hint,
  error,
  className = "",
  children,
}: {
  label: string;
  hint?: string;
  error?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1 block text-sm font-medium text-[var(--ink)]">
        {label}
      </span>
      {children}
      {error ? (
        <span className="mt-1 block text-xs text-red-700">{error}</span>
      ) : hint ? (
        <span className="mt-1 block text-xs text-[var(--ink)]/55">{hint}</span>
      ) : null}
    </label>
  );
}

function Section({
  id,
  title,
  intro,
  children,
}: {
  id: string;
  title: string;
  intro?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className="scroll-mt-24 border-t border-[var(--sand)] pt-8 first:border-t-0 first:pt-0"
    >
      <h2 className="text-lg font-semibold text-[var(--ink)]">{title}</h2>
      {intro && (
        <p className="mt-1 max-w-xl text-sm text-[var(--ink)]/60">{intro}</p>
      )}
      <div className="mt-5 space-y-5">{children}</div>
    </section>
  );
}

function IconButton({
  label,
  onClick,
  disabled,
  children,
}: {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={label}
      className="rounded-md p-1.5 text-[var(--ink)]/60 transition hover:bg-[var(--sand)]/50 hover:text-[var(--ink)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--teal-deep)] disabled:cursor-not-allowed disabled:opacity-30"
    >
      {children}
    </button>
  );
}

function move<T>(list: T[], from: number, to: number): T[] {
  if (to < 0 || to >= list.length) return list;
  const copy = [...list];
  const [item] = copy.splice(from, 1);
  copy.splice(to, 0, item);
  return copy;
}

export default function CircuitForm({
  initial,
  base,
  otherSlugs,
  onSaveDraft,
  onExport,
  onCancel,
}: Props) {
  const [draft, setDraft] = useState<CircuitDraft>(initial);
  const [slugEdited, setSlugEdited] = useState(Boolean(initial.slug));
  const [errors, setErrors] = useState<FormErrors>({});
  const [showErrors, setShowErrors] = useState(false);
  const [savedAt, setSavedAt] = useState<string | null>(null);

  const isEditing = Boolean(base);

  function set<K extends keyof CircuitDraft>(key: K, value: CircuitDraft[K]) {
    setDraft((d) => ({ ...d, [key]: value }));
    setSavedAt(null);
  }

  function setTitle(title: string) {
    setDraft((d) => ({
      ...d,
      title,
      slug: slugEdited ? d.slug : slugify(title),
    }));
    setSavedAt(null);
  }

  function setDay(i: number, patch: Partial<DayDraft>) {
    setDraft((d) => ({
      ...d,
      itinerary: d.itinerary.map((x, j) => (j === i ? { ...x, ...patch } : x)),
    }));
    setSavedAt(null);
  }
  function setDetail(i: number, patch: Partial<DetailDraft>) {
    setDraft((d) => ({
      ...d,
      details: d.details.map((x, j) => (j === i ? { ...x, ...patch } : x)),
    }));
    setSavedAt(null);
  }

  const daysCovered = useMemo(
    () => countDays(draft.itinerary),
    [draft.itinerary],
  );
  const durationNumber = Number.parseInt(draft.duration, 10);
  const durationMismatch =
    Number.isFinite(durationNumber) &&
    daysCovered > 0 &&
    daysCovered !== durationNumber;

  const liveErrors = useMemo(
    () => validateDraft(draft, otherSlugs),
    [draft, otherSlugs],
  );
  const shown = showErrors ? liveErrors : errors;
  const errorCount = Object.keys(liveErrors).length;

  function handleSaveDraft() {
    onSaveDraft(draftToCircuit(draft, base));
    setSavedAt(
      new Date().toLocaleTimeString("fr-FR", {
        hour: "2-digit",
        minute: "2-digit",
      }),
    );
  }

  function handleExport() {
    const found = validateDraft(draft, otherSlugs);
    setErrors(found);
    setShowErrors(true);
    if (Object.keys(found).length > 0) {
      const firstKey = Object.keys(found)[0];
      const el = document.querySelector<HTMLElement>(
        `[data-field="${firstKey}"]`,
      );
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    const circuit = draftToCircuit(draft, base);
    onSaveDraft(circuit);
    onExport(circuit);
  }

  return (
    <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[13rem_1fr]">
      <nav aria-label="Sections du formulaire" className="hidden lg:block">
        <ul className="sticky top-24 space-y-1 border-l border-[var(--sand)]">
          {SECTIONS.map((s) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                className="-ml-px block border-l-2 border-transparent py-1.5 pl-4 text-sm text-[var(--ink)]/65 transition hover:border-[var(--gold)] hover:text-[var(--ink)]"
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <form
        className="space-y-10 pb-28"
        onSubmit={(e) => {
          e.preventDefault();
          handleExport();
        }}
        noValidate
      >
        <header>
          <h1 className="text-2xl font-semibold text-[var(--ink)]">
            {isEditing ? `Modifier « ${base?.title} »` : "Nouveau circuit"}
          </h1>
          <p className="mt-1 text-sm text-[var(--ink)]/60">
            Circuit n° {draft.id}. Enregistrez un brouillon à tout moment : il
            reste dans ce navigateur jusqu'à ce que vous colliez le code dans{" "}
            <code className="rounded bg-[var(--sand)]/50 px-1">
              data/circuits.ts
            </code>
            .
          </p>
        </header>

        {/* ---------------------------------------------------------------- */}
        <Section id="general" title="Présentation">
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Titre" error={shown.title} className="sm:col-span-2">
              <input
                data-field="title"
                className={inputCls(shown.title)}
                value={draft.title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Classique du nord vers le sud"
              />
            </Field>
            <Field
              label="Slug (adresse de la page)"
              error={shown.slug}
              hint={
                draft.slug
                  ? `/circuits/${draft.slug}`
                  : "Généré à partir du titre."
              }
              className="sm:col-span-2"
            >
              <input
                data-field="slug"
                className={inputCls(shown.slug)}
                value={draft.slug}
                onChange={(e) => {
                  setSlugEdited(true);
                  set("slug", e.target.value);
                }}
              />
            </Field>
            <Field label="Thème" hint="Sert au filtre de la page circuits.">
              <select
                className={inputCls()}
                value={draft.categorie}
                onChange={(e) =>
                  set("categorie", e.target.value as CircuitDraft["categorie"])
                }
              >
                {CIRCUIT_CATEGORIES.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </Field>
            <Field label="Formule">
              <select
                className={inputCls()}
                value={draft.category}
                onChange={(e) =>
                  set("category", e.target.value as CircuitDraft["category"])
                }
              >
                {CIRCUIT_FORMATS.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </Field>
            <Field label="Gamme">
              <select
                className={inputCls()}
                value={draft.type}
                onChange={(e) =>
                  set("type", e.target.value as CircuitDraft["type"])
                }
              >
                {CIRCUIT_TYPES.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </Field>
            <Field
              label="Durée (jours)"
              error={shown.duration}
              hint={
                durationMismatch ? undefined : "Nombre de jours, sans texte."
              }
            >
              <input
                data-field="duration"
                inputMode="numeric"
                className={inputCls(shown.duration)}
                value={draft.duration}
                onChange={(e) => set("duration", e.target.value)}
                placeholder="13"
              />
              {durationMismatch && (
                <span className="mt-1 block text-xs text-amber-800">
                  L'itinéraire couvre {daysCovered} jours, la durée indique{" "}
                  {durationNumber}.
                </span>
              )}
            </Field>
            <Field
              label="Résumé court"
              error={shown.excerpt}
              hint="Une phrase, affichée sur la carte du circuit."
              className="sm:col-span-2"
            >
              <input
                data-field="excerpt"
                className={inputCls(shown.excerpt)}
                value={draft.excerpt}
                onChange={(e) => set("excerpt", e.target.value)}
              />
            </Field>
            <Field
              label="Description"
              error={shown.desc}
              className="sm:col-span-2"
            >
              <textarea
                data-field="desc"
                rows={4}
                className={inputCls(shown.desc)}
                value={draft.desc}
                onChange={(e) => set("desc", e.target.value)}
              />
            </Field>
            <Field
              label="Véhicule"
              error={shown.vehicle}
              className="sm:col-span-2"
            >
              <input
                data-field="vehicle"
                className={inputCls(shown.vehicle)}
                value={draft.vehicle}
                onChange={(e) => set("vehicle", e.target.value)}
                placeholder="Toyota Fortuner 4x4 RT/AC (ou similaire)"
              />
            </Field>
            <Field
              label="Pays traversés"
              hint="Séparés par des virgules. Laissez vide pour la Namibie seule."
            >
              <input
                className={inputCls()}
                value={draft.countries}
                onChange={(e) => set("countries", e.target.value)}
                placeholder="Namibie, Botswana, Zimbabwe"
              />
            </Field>
            <Field label="Voyageurs" error={shown.people}>
              <input
                data-field="people"
                inputMode="numeric"
                className={inputCls(shown.people)}
                value={draft.people}
                onChange={(e) => set("people", e.target.value)}
              />
            </Field>
            <Field
              label="Départ"
              hint="À remplir seulement si le circuit ne commence pas à Windhoek."
            >
              <input
                className={inputCls()}
                value={draft.departureFrom}
                onChange={(e) => set("departureFrom", e.target.value)}
              />
            </Field>
            <Field
              label="Retour"
              hint="À remplir seulement si le circuit ne finit pas à Windhoek."
            >
              <input
                className={inputCls()}
                value={draft.returnTo}
                onChange={(e) => set("returnTo", e.target.value)}
                placeholder="Aéroport des chutes Victoria, Zimbabwe"
              />
            </Field>
          </div>
        </Section>

        {/* ---------------------------------------------------------------- */}
        <Section id="tarif" title="Tarif et réservation">
          <div className="grid gap-5 sm:grid-cols-2">
            <Field
              label="Prix affiché"
              error={shown.price}
              hint="Tel qu'il apparaît sur le site."
              className="sm:col-span-2"
            >
              <input
                data-field="price"
                className={inputCls(shown.price)}
                value={draft.price}
                onChange={(e) => set("price", e.target.value)}
                placeholder="7,040€ ou Sur devis"
              />
            </Field>
            <Field label="Prix par personne (EUR)" hint="Optionnel.">
              <input
                inputMode="decimal"
                className={inputCls()}
                value={draft.priceEUR}
                onChange={(e) => set("priceEUR", e.target.value)}
              />
            </Field>
            <Field label="Prix par personne (N$)" hint="Optionnel.">
              <input
                inputMode="decimal"
                className={inputCls()}
                value={draft.priceNAD}
                onChange={(e) => set("priceNAD", e.target.value)}
              />
            </Field>
            <label className="flex items-center gap-2 text-sm text-[var(--ink)] sm:col-span-2">
              <input
                type="checkbox"
                className="h-4 w-4 accent-[var(--teal-deep)]"
                checked={draft.priceIsEstimate}
                onChange={(e) => set("priceIsEstimate", e.target.checked)}
              />
              Le prix est une estimation
            </label>
            <Field
              label="Note sur le prix"
              hint="Optionnel."
              className="sm:col-span-2"
            >
              <input
                className={inputCls()}
                value={draft.priceNote}
                onChange={(e) => set("priceNote", e.target.value)}
              />
            </Field>
            <Field label="Devise de référence">
              <input
                className={inputCls()}
                value={draft.referenceCurrency}
                onChange={(e) => set("referenceCurrency", e.target.value)}
              />
            </Field>
            <Field label="Référence du devis" hint="Optionnel, ex. 260429.">
              <input
                className={inputCls()}
                value={draft.reference}
                onChange={(e) => set("reference", e.target.value)}
              />
            </Field>
          </div>
        </Section>

        {/* ---------------------------------------------------------------- */}
        <Section
          id="medias"
          title="Images et documents"
          intro="Chemins à partir du dossier public. L'upload des fichiers se fait dans le projet, pas ici."
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <Field
              label="Image principale"
              error={shown.image}
              className="sm:col-span-2"
            >
              <input
                data-field="image"
                className={inputCls(shown.image)}
                value={draft.image}
                onChange={(e) => set("image", e.target.value)}
                placeholder="/assets/images/destination/namibia/grand-tour.jpg"
              />
            </Field>
            <Field
              label="Carte du circuit"
              hint="Laissez vide s'il n'y en a pas."
            >
              <input
                className={inputCls()}
                value={draft.map}
                onChange={(e) => set("map", e.target.value)}
              />
            </Field>
            <Field
              label="PDF du circuit"
              error={shown.donwnloadLink}
              hint="Utilisez # tant qu'il n'existe pas."
            >
              <input
                data-field="donwnloadLink"
                className={inputCls(shown.donwnloadLink)}
                value={draft.donwnloadLink}
                onChange={(e) => set("donwnloadLink", e.target.value)}
              />
            </Field>
          </div>
        </Section>

        {/* ---------------------------------------------------------------- */}
        <Section
          id="contenu"
          title="Points forts et inclusions"
          intro="Une ligne par élément."
        >
          <Field label="Points forts" error={shown.highlights}>
            <textarea
              data-field="highlights"
              rows={5}
              className={inputCls(shown.highlights)}
              value={draft.highlights}
              onChange={(e) => set("highlights", e.target.value)}
            />
          </Field>
          <div className="grid gap-5 md:grid-cols-2">
            <Field label="Inclus" error={shown.inclus}>
              <textarea
                data-field="inclus"
                rows={8}
                className={inputCls(shown.inclus)}
                value={draft.inclus}
                onChange={(e) => set("inclus", e.target.value)}
              />
            </Field>
            <Field label="Non inclus">
              <textarea
                rows={8}
                className={inputCls()}
                value={draft.exclusions}
                onChange={(e) => set("exclusions", e.target.value)}
              />
            </Field>
          </div>
        </Section>

        {/* ---------------------------------------------------------------- */}
        <Section
          id="itineraire"
          title="Itinéraire jour par jour"
          intro="Le nom du lieu place l'étape sur la carte animée : utilisez le nom d'une ville connue (Etosha, Sesriem, Rundu…). Pour plusieurs nuits au même endroit, écrivez 2-3."
        >
          {shown.itinerary && (
            <p className="text-sm text-red-700">{shown.itinerary}</p>
          )}
          <ol className="relative space-y-6 border-l-2 border-[var(--gold)]/60 pl-6">
            {draft.itinerary.map((d, i) => (
              <li key={d.key} className="relative">
                <span className="absolute -left-[2.2rem] top-3 flex h-6 min-w-6 items-center justify-center rounded-full bg-[var(--gold)] px-1.5 text-[11px] font-semibold text-[var(--ink)]">
                  {d.day.trim() || "?"}
                </span>
                <div className="rounded-lg border border-[var(--sand)] bg-[var(--paper)] p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-sm font-medium text-[var(--ink)]">
                      {d.location.trim() || "Nouvelle étape"}
                    </span>
                    <div className="flex">
                      <IconButton
                        label="Monter l'étape"
                        disabled={i === 0}
                        onClick={() =>
                          set("itinerary", move(draft.itinerary, i, i - 1))
                        }
                      >
                        <ArrowUp className="h-4 w-4" />
                      </IconButton>
                      <IconButton
                        label="Descendre l'étape"
                        disabled={i === draft.itinerary.length - 1}
                        onClick={() =>
                          set("itinerary", move(draft.itinerary, i, i + 1))
                        }
                      >
                        <ArrowDown className="h-4 w-4" />
                      </IconButton>
                      <IconButton
                        label="Dupliquer l'étape"
                        onClick={() => {
                          const copy = { ...d, key: emptyDay().key };
                          const next = [...draft.itinerary];
                          next.splice(i + 1, 0, copy);
                          set("itinerary", next);
                        }}
                      >
                        <Copy className="h-4 w-4" />
                      </IconButton>
                      <IconButton
                        label="Supprimer l'étape"
                        onClick={() =>
                          set(
                            "itinerary",
                            draft.itinerary.filter((_, j) => j !== i),
                          )
                        }
                      >
                        <Trash2 className="h-4 w-4" />
                      </IconButton>
                    </div>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-[7rem_1fr]">
                    <Field label="Jour" error={shown[`itinerary.${i}.day`]}>
                      <input
                        data-field={`itinerary.${i}.day`}
                        className={inputCls(shown[`itinerary.${i}.day`])}
                        value={d.day}
                        onChange={(e) => setDay(i, { day: e.target.value })}
                        placeholder="2-3"
                      />
                    </Field>
                    <Field
                      label="Lieu"
                      error={shown[`itinerary.${i}.location`]}
                    >
                      <input
                        data-field={`itinerary.${i}.location`}
                        className={inputCls(shown[`itinerary.${i}.location`])}
                        value={d.location}
                        onChange={(e) =>
                          setDay(i, { location: e.target.value })
                        }
                        placeholder="Etosha"
                      />
                    </Field>
                    <Field
                      label="Description"
                      error={shown[`itinerary.${i}.desc`]}
                      className="sm:col-span-2"
                    >
                      <textarea
                        data-field={`itinerary.${i}.desc`}
                        rows={3}
                        className={inputCls(shown[`itinerary.${i}.desc`])}
                        value={d.desc}
                        onChange={(e) => setDay(i, { desc: e.target.value })}
                      />
                    </Field>
                    <Field
                      label="Activités"
                      hint="Une par ligne."
                      className="sm:col-span-2"
                    >
                      <textarea
                        rows={3}
                        className={inputCls()}
                        value={d.activities}
                        onChange={(e) =>
                          setDay(i, { activities: e.target.value })
                        }
                      />
                    </Field>
                    <Field label="Distance" hint="Optionnel, ex. 257 km - 3h.">
                      <input
                        className={inputCls()}
                        value={d.distance}
                        onChange={(e) =>
                          setDay(i, { distance: e.target.value })
                        }
                      />
                    </Field>
                    <Field
                      label="Hébergement et repas"
                      hint="Optionnel, pour les circuits accompagnés."
                    >
                      <input
                        className={inputCls()}
                        value={d.accommodation}
                        onChange={(e) =>
                          setDay(i, { accommodation: e.target.value })
                        }
                      />
                    </Field>
                    <Field
                      label="Images de l'étape"
                      hint="Un chemin par ligne, 4 maximum recommandés."
                      className="sm:col-span-2"
                    >
                      <textarea
                        rows={3}
                        className={inputCls()}
                        value={d.images}
                        onChange={(e) => setDay(i, { images: e.target.value })}
                      />
                    </Field>
                  </div>
                </div>
              </li>
            ))}
          </ol>
          <button
            type="button"
            onClick={() => {
              const lastNumber =
                Number.parseInt(
                  draft.itinerary.at(-1)?.day.split(/[-–]/).pop() ?? "0",
                  10,
                ) || 0;
              set("itinerary", [
                ...draft.itinerary,
                emptyDay(String(lastNumber + 1)),
              ]);
            }}
            className="inline-flex items-center gap-2 rounded-md border border-dashed border-[var(--teal-deep)]/60 px-3 py-2 text-sm text-[var(--teal-deep)] transition hover:bg-[var(--teal-deep)]/5"
          >
            <Plus className="h-4 w-4" />
            Ajouter une étape
          </button>
        </Section>

        {/* ---------------------------------------------------------------- */}
        <Section
          id="hebergements"
          title="Hébergements"
          intro="Une ligne par séjour. Pour le jour de retour, mettez - dans l'hébergement et la formule."
        >
          <div className="space-y-3">
            {draft.details.map((d, i) => (
              <div
                key={d.key}
                className="rounded-lg border border-[var(--sand)] p-4"
              >
                <div className="grid gap-3 sm:grid-cols-6">
                  <Field label="Jours" error={shown[`details.${i}.day`]}>
                    <input
                      data-field={`details.${i}.day`}
                      className={inputCls(shown[`details.${i}.day`])}
                      value={d.day}
                      onChange={(e) => setDetail(i, { day: e.target.value })}
                      placeholder="3 & 4"
                    />
                  </Field>
                  <Field label="Dates" className="sm:col-span-2">
                    <input
                      className={inputCls()}
                      value={d.dates}
                      onChange={(e) => setDetail(i, { dates: e.target.value })}
                      placeholder="3 & 4 août"
                    />
                  </Field>
                  <Field
                    label="Lieu"
                    error={shown[`details.${i}.site`]}
                    className="sm:col-span-3"
                  >
                    <input
                      data-field={`details.${i}.site`}
                      className={inputCls(shown[`details.${i}.site`])}
                      value={d.site}
                      onChange={(e) => setDetail(i, { site: e.target.value })}
                    />
                  </Field>
                  <Field
                    label="Hébergement"
                    error={shown[`details.${i}.hotel`]}
                    className="sm:col-span-3"
                  >
                    <input
                      data-field={`details.${i}.hotel`}
                      className={inputCls(shown[`details.${i}.hotel`])}
                      value={d.hotel}
                      onChange={(e) => setDetail(i, { hotel: e.target.value })}
                    />
                  </Field>
                  <Field label="Chambre" className="sm:col-span-2">
                    <input
                      className={inputCls()}
                      value={d.room}
                      onChange={(e) => setDetail(i, { room: e.target.value })}
                    />
                  </Field>
                  <Field label="Formule" error={shown[`details.${i}.pension`]}>
                    <input
                      data-field={`details.${i}.pension`}
                      list="pension-options"
                      className={inputCls(shown[`details.${i}.pension`])}
                      value={d.pension}
                      onChange={(e) =>
                        setDetail(i, { pension: e.target.value })
                      }
                    />
                  </Field>
                </div>
                <div className="mt-2 flex justify-end">
                  <IconButton
                    label="Supprimer la ligne"
                    onClick={() =>
                      set(
                        "details",
                        draft.details.filter((_, j) => j !== i),
                      )
                    }
                  >
                    <Trash2 className="h-4 w-4" />
                  </IconButton>
                </div>
              </div>
            ))}
          </div>
          <datalist id="pension-options">
            {PENSION_OPTIONS.map((p) => (
              <option key={p} value={p} />
            ))}
          </datalist>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => set("details", [...draft.details, emptyDetail()])}
              className="inline-flex items-center gap-2 rounded-md border border-dashed border-[var(--teal-deep)]/60 px-3 py-2 text-sm text-[var(--teal-deep)] transition hover:bg-[var(--teal-deep)]/5"
            >
              <Plus className="h-4 w-4" />
              Ajouter un hébergement
            </button>
            <button
              type="button"
              onClick={() =>
                set(
                  "details",
                  draft.itinerary.map((it) => {
                    const existing = draft.details.find(
                      (x) => x.day === it.day,
                    );
                    return (
                      existing ?? { ...emptyDetail(it.day), site: it.location }
                    );
                  }),
                )
              }
              className="rounded-md px-3 py-2 text-sm text-[var(--ink)]/70 underline-offset-4 hover:underline"
            >
              Reprendre les jours et lieux de l'itinéraire
            </button>
          </div>
        </Section>

        {/* ---------------------------------------------------------------- */}
        <Section
          id="infos"
          title="Informations pratiques"
          intro="Affichées dans la liste d'infos de la page du circuit."
        >
          <div className="grid gap-5 sm:grid-cols-2">
            {TRIP_FACT_FIELDS.map(({ key, label, placeholder }) => (
              <Field key={key} label={label} error={shown[`tripFacts.${key}`]}>
                <input
                  data-field={`tripFacts.${key}`}
                  className={inputCls(shown[`tripFacts.${key}`])}
                  value={draft.tripFacts[key]}
                  placeholder={placeholder}
                  onChange={(e) =>
                    set("tripFacts", {
                      ...draft.tripFacts,
                      [key]: e.target.value,
                    })
                  }
                />
              </Field>
            ))}
          </div>
        </Section>

        {/* ---------------------------------------------------------------- */}
        <div className="fixed inset-x-0 bottom-0 z-20 border-t border-[var(--sand)] bg-[var(--paper)]/95 backdrop-blur">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
            <p className="text-sm text-[var(--ink)]/65" aria-live="polite">
              {savedAt
                ? `Brouillon enregistré à ${savedAt}.`
                : showErrors && errorCount > 0
                  ? `${errorCount} champ${errorCount > 1 ? "s" : ""} à corriger avant d'obtenir le code.`
                  : "Les modifications ne sont pas encore enregistrées."}
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={onCancel}
                className="rounded-md px-4 py-2 text-sm text-[var(--ink)]/70 hover:bg-[var(--sand)]/50"
              >
                Retour à la liste
              </button>
              <button
                type="button"
                onClick={handleSaveDraft}
                className="rounded-md border border-[var(--teal-deep)] px-4 py-2 text-sm font-medium text-[var(--teal-deep)] hover:bg-[var(--teal-deep)]/5"
              >
                Enregistrer le brouillon
              </button>
              <button
                type="submit"
                className="rounded-md bg-[var(--teal-deep)] px-4 py-2 text-sm font-medium text-white hover:opacity-90"
              >
                Obtenir le code
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
