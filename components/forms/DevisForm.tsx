"use client";

import { useEffect, useState } from "react";
import { Controller, useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  ArrowUpRight,
  Clock3,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Send,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { devisFormSchema } from "@/lib/validation/devis";
import posthog from "posthog-js";

type FormData = z.infer<typeof devisFormSchema>;

const fieldLabelClassName =
  "mb-2 block text-[12px] font-semibold uppercase leading-none tracking-[0.05em] text-[#1B2420]";
const fieldControlClassName =
  "h-auto w-full rounded-lg border-[1.5px] border-[#DED8CB] bg-[#FBF9F4] px-4 py-[11px] text-sm font-normal leading-6 text-[#1B2420] shadow-none outline-none transition placeholder:text-[#5F665E] focus:border-[#BA6827] focus:bg-white focus:ring-3 focus:ring-[#BA6827]/10";
const selectClassName = `${fieldControlClassName} cursor-pointer appearance-none bg-[url("data:image/svg+xml,%3Csvg_width='12'_height='8'_viewBox='0_0_12_8'_xmlns='http://www.w3.org/2000/svg'%3E%3Cpath_d='M1_1l5_5_5-5'_stroke='%23BA6827'_stroke-width='1.5'_fill='none'_stroke-linecap='round'/%3E%3C/svg%3E")] bg-[length:12px_8px] bg-[right_14px_center] bg-no-repeat pr-10`;

const destinationsList = [
  { value: "Namibie", label: "Namibie", flag: "NA" },
  { value: "Botswana", label: "Botswana", flag: "BW" },
  { value: "Rwanda", label: "Rwanda", flag: "RW" },
  { value: "Zimbabwe", label: "Zimbabwe", flag: "ZW" },
  { value: "Zambie", label: "Zambie", flag: "ZM" },
  { value: "Mozambique", label: "Mozambique", flag: "MZ" },
];

const paysOptions = [
  "France",
  "Belgique",
  "Suisse",
  "Luxembourg",
  "Canada",
  "Etats-Unis",
  "Royaume-Uni",
  "Allemagne",
  "Pays-Bas",
  "Italie",
  "Espagne",
  "Portugal",
  "Maroc",
  "Afrique du Sud",
  "Autre",
];

const langueOptions = [
  "Francais",
  "Anglais",
  "Allemand",
  "Espagnol",
  "Portugais",
  "Autre",
];

const typeVoyageOptions = [
  "Safari faune sauvage",
  "Observation des oiseaux (Birdwatching)",
  "Voyage de luxe",
  "Escapade en couple",
  "Voyage en famille",
  "Voyage de noces / Lune de miel",
  "Court sejour",
  "Autotour (Location 4x4)",
  "Circuit guide",
  "Circuit combine multi-pays",
  "Autre / Sur mesure",
];

const hebergementOptions = [
  "Lodge de luxe",
  "Lodge standard",
  "Camping en tente (autonome)",
  "Camping avec equipement fourni",
  "Combine lodge & camping",
  "Sans preference",
];

const transportOptions = [
  "Location 4x4 (autotour autonome)",
  "Vehicule + chauffeur-guide",
  "Circuit guide en groupe",
  "Combine (vols interieurs + route)",
  "Sans preference",
];

const sourceOptions = [
  "Amis / Famille",
  "Deja voyage avec nous",
  "Guide de voyage (Lonely Planet, Routard...)",
  "Google",
  "Reseaux sociaux (Facebook, Instagram...)",
  "Blog de voyage",
  "Salon du voyage",
  "Autre",
];

const budgetOptions = [
  "1 500 - 2 000 EUR par personne",
  "2 000 - 2 500 EUR par personne",
  "2 500 - 3 000 EUR par personne",
  "3 000 - 3 500 EUR par personne",
  "3 500 - 4 000 EUR par personne",
  "4 000 - 4 500 EUR par personne",
  "4 500 - 5 000 EUR par personne",
  "Plus de 5 000 EUR par personne",
];

function RequiredMark() {
  return <span className="ml-0.5 text-[#BA6827]">*</span>;
}

function FormSection({
  title,
  children,
  isLast = false,
}: {
  title: string;
  children: React.ReactNode;
  isLast?: boolean;
}) {
  return (
    <section
      className={
        isLast ? "mb-0 pb-0" : "mb-9 border-b border-[#DED8CB] pb-[30px]"
      }
    >
      <h4 className="mb-[22px] border-l-[3px] border-[#BA6827] pl-3.5 text-lg font-semibold leading-tight text-[#1B2420]">
        {title}
      </h4>
      {children}
    </section>
  );
}

export default function DevisForm() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const form = useForm<FormData>({
    resolver: zodResolver(devisFormSchema),
    defaultValues: {
      prenom: "",
      nom: "",
      email: "",
      telephone: "",
      pays: "",
      langue: "",
      destinations: [],
      typeVoyage: "",
      dateArrivee: "",
      dateRetour: "",
      nbAdultes: "",
      nbEnfants: "0",
      agesEnfants: [],
      budget: "",
      hebergement: "",
      transport: "",
      source: "",
      message: "",
      consent: false as unknown as true,
    },
  });

  const {
    control,
    handleSubmit,
    register,
    setValue,
    watch,
    formState: { errors },
  } = form;

  const agesArray = useFieldArray({
    control,
    name: "agesEnfants",
  });

  const selectedDestinations = watch("destinations");
  const nbEnfantsWatch = watch("nbEnfants");
  const today = new Date().toISOString().split("T")[0];

  useEffect(() => {
    const count =
      nbEnfantsWatch === "0" || !nbEnfantsWatch
        ? 0
        : nbEnfantsWatch === "4+"
          ? 4
          : parseInt(nbEnfantsWatch, 10);
    const currentLength = agesArray.fields.length;

    if (count > currentLength) {
      for (let i = currentLength; i < count; i++) {
        agesArray.append({ age: "" });
      }
    } else if (count < currentLength) {
      for (let i = currentLength - 1; i >= count; i--) {
        agesArray.remove(i);
      }
    }
  }, [nbEnfantsWatch, agesArray]);

  const handleDestinationToggle = (value: string, checked: boolean) => {
    const current = watch("destinations");

    if (checked) {
      if (!current.includes(value)) {
        setValue("destinations", [...current, value], { shouldValidate: true });
      }
      return;
    }

    setValue(
      "destinations",
      current.filter((destination) => destination !== value),
      { shouldValidate: true },
    );
  };

  const onSubmit = async (data: FormData) => {
    setStatus("idle");

    try {
      const res = await fetch("/api/devis", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        throw new Error("Request failed");
      }

      posthog.capture("quote_request_submitted", {
        destinations: data.destinations,
        type_of_trip: data.typeVoyage || undefined,
        adults: data.nbAdultes,
        children: data.nbEnfants,
        budget_range: data.budget,
        accommodation: data.hebergement || undefined,
        transport: data.transport || undefined,
        acquisition_source: data.source || undefined,
      });
      setStatus("success");
      form.reset();
      agesArray.replace([]);
    } catch (error) {
      console.error("Erreur lors de l'envoi du devis :", error);
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="rounded-[10px] bg-[#FBF9F4] px-6 py-16 text-center md:px-9">
        <span className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#BA6827]/10 text-[#BA6827]">
          <Send className="h-7 w-7" />
        </span>
        <h3 className="mb-3 text-3xl font-semibold text-[#1B2420]">
          Demande envoyee
        </h3>
        <p className="mx-auto max-w-md text-sm leading-7 text-[#5F665E]">
          Merci pour votre demande de devis. Notre equipe l&apos;examine et vous
          recontactera dans les 24 heures avec une proposition personnalisee.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-8 text-[13px] font-semibold uppercase tracking-[0.05em] text-[#BA6827] underline underline-offset-4 hover:text-[#a45a22]"
        >
          Envoyer une nouvelle demande
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-[10px] bg-[#FBF9F4] px-6 py-10 md:px-9">
      <div className="mb-10">
        <div className="sub-title">Agence locale · Windhoek · Namibie</div>
        <h3 className="mb-0 text-3xl font-semibold leading-tight text-[#1B2420] md:text-4xl">
          Demandez votre devis personnalise
        </h3>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-[#5F665E]">
          Remplissez le formulaire ci-dessous pour recevoir une proposition de
          voyage sur mesure adaptee a vos envies et votre budget. Notre equipe
          d&apos;experts vous repondra dans{" "}
          <span className="text-[#BA6827]">les 24 heures</span> avec une
          proposition personnalisee.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <FormSection title="1. Vos informations personnelles">
          <FieldGroup className="grid grid-cols-1 gap-x-4 gap-y-5 md:grid-cols-2">
            <Field data-invalid={!!errors.prenom}>
              <FieldLabel htmlFor="prenom" className={fieldLabelClassName}>
                Prenom <RequiredMark />
              </FieldLabel>
              <Input
                id="prenom"
                autoComplete="given-name"
                placeholder="Votre prenom"
                className={fieldControlClassName}
                {...register("prenom")}
              />
              <FieldError errors={[errors.prenom]} />
            </Field>

            <Field data-invalid={!!errors.nom}>
              <FieldLabel htmlFor="nom" className={fieldLabelClassName}>
                Nom <RequiredMark />
              </FieldLabel>
              <Input
                id="nom"
                autoComplete="family-name"
                placeholder="Votre nom de famille"
                className={fieldControlClassName}
                {...register("nom")}
              />
              <FieldError errors={[errors.nom]} />
            </Field>

            <Field data-invalid={!!errors.email}>
              <FieldLabel htmlFor="email" className={fieldLabelClassName}>
                Adresse e-mail <RequiredMark />
              </FieldLabel>
              <Input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="votre@email.com"
                className={fieldControlClassName}
                {...register("email")}
              />
              <FieldError errors={[errors.email]} />
            </Field>

            <Field data-invalid={!!errors.telephone}>
              <FieldLabel htmlFor="telephone" className={fieldLabelClassName}>
                Telephone / WhatsApp
              </FieldLabel>
              <Input
                id="telephone"
                type="tel"
                autoComplete="tel"
                placeholder="+33 6 00 00 00 00"
                className={fieldControlClassName}
                {...register("telephone")}
              />
              <FieldError errors={[errors.telephone]} />
            </Field>

            <Field data-invalid={!!errors.pays}>
              <FieldLabel htmlFor="pays" className={fieldLabelClassName}>
                Pays d&apos;origine
              </FieldLabel>
              <select
                id="pays"
                className={selectClassName}
                {...register("pays")}
              >
                <option value="">Selectionnez votre pays</option>
                {paysOptions.map((pays) => (
                  <option key={pays} value={pays}>
                    {pays}
                  </option>
                ))}
              </select>
              <FieldError errors={[errors.pays]} />
            </Field>

            <Field>
              <FieldLabel htmlFor="langue" className={fieldLabelClassName}>
                Langue preferee
              </FieldLabel>
              <select
                id="langue"
                className={selectClassName}
                {...register("langue")}
              >
                <option value="">Choisissez une langue</option>
                {langueOptions.map((langue) => (
                  <option key={langue} value={langue}>
                    {langue}
                  </option>
                ))}
              </select>
            </Field>
          </FieldGroup>
        </FormSection>

        <FormSection title="2. Details du voyage">
          <FieldGroup className="grid gap-y-5">
            <Field data-invalid={!!errors.destinations}>
              <FieldLabel className={fieldLabelClassName}>
                Destination(s) souhaitee(s) <RequiredMark />
              </FieldLabel>
              <div className="grid grid-cols-2 gap-2.5 md:grid-cols-3">
                {destinationsList.map((destination) => {
                  const isChecked = selectedDestinations.includes(
                    destination.value,
                  );

                  return (
                    <label key={destination.value} className="relative block">
                      <input
                        type="checkbox"
                        value={destination.value}
                        checked={isChecked}
                        onChange={(event) =>
                          handleDestinationToggle(
                            destination.value,
                            event.target.checked,
                          )
                        }
                        className="sr-only"
                      />
                      <span
                        className={`flex cursor-pointer flex-col items-center gap-1.5 rounded-lg border-[1.5px] px-2 py-[13px] text-center text-xs font-normal leading-tight transition ${
                          isChecked
                            ? "border-[#BA6827] bg-[#BA6827]/10 text-[#BA6827]"
                            : "border-[#DED8CB] bg-[#FBF9F4] text-[#5F665E] hover:border-[#BA6827]"
                        }`}
                      >
                        <span className="text-lg leading-none text-[#BA6827]">
                          {destination.flag}
                        </span>
                        {destination.label}
                      </span>
                    </label>
                  );
                })}
              </div>
              <FieldError errors={[errors.destinations]} />
            </Field>

            <Field>
              <FieldLabel htmlFor="typeVoyage" className={fieldLabelClassName}>
                Type de voyage
              </FieldLabel>
              <select
                id="typeVoyage"
                className={selectClassName}
                {...register("typeVoyage")}
              >
                <option value="">Choisissez une formule</option>
                {typeVoyageOptions.map((typeVoyage) => (
                  <option key={typeVoyage} value={typeVoyage}>
                    {typeVoyage}
                  </option>
                ))}
              </select>
            </Field>

            <div className="grid grid-cols-1 gap-x-4 gap-y-5 md:grid-cols-2">
              <Field data-invalid={!!errors.dateArrivee}>
                <FieldLabel
                  htmlFor="dateArrivee"
                  className={fieldLabelClassName}
                >
                  Date d&apos;arrivee <RequiredMark />
                </FieldLabel>
                <Input
                  id="dateArrivee"
                  type="date"
                  min={today}
                  className={fieldControlClassName}
                  {...register("dateArrivee")}
                  onChange={(event) => {
                    register("dateArrivee").onChange(event);
                    setValue("dateRetour", "");
                  }}
                />
                <FieldError errors={[errors.dateArrivee]} />
              </Field>

              <Field data-invalid={!!errors.dateRetour}>
                <FieldLabel
                  htmlFor="dateRetour"
                  className={fieldLabelClassName}
                >
                  Date de retour <RequiredMark />
                </FieldLabel>
                <Input
                  id="dateRetour"
                  type="date"
                  min={watch("dateArrivee") || today}
                  className={fieldControlClassName}
                  {...register("dateRetour")}
                />
                <FieldError errors={[errors.dateRetour]} />
              </Field>
            </div>

            <div className="grid grid-cols-1 gap-x-4 gap-y-5 md:grid-cols-2">
              <Field data-invalid={!!errors.nbAdultes}>
                <FieldLabel htmlFor="nbAdultes" className={fieldLabelClassName}>
                  Nombre d&apos;adultes <RequiredMark />
                </FieldLabel>
                <select
                  id="nbAdultes"
                  className={selectClassName}
                  {...register("nbAdultes")}
                >
                  <option value="">Selectionnez</option>
                  {["1", "2", "3", "4", "5", "6", "7+"].map((count) => (
                    <option key={count} value={count}>
                      {count}
                    </option>
                  ))}
                </select>
                <FieldError errors={[errors.nbAdultes]} />
              </Field>

              <Field>
                <FieldLabel htmlFor="nbEnfants" className={fieldLabelClassName}>
                  Nombre d&apos;enfants
                </FieldLabel>
                <select
                  id="nbEnfants"
                  className={selectClassName}
                  {...register("nbEnfants")}
                >
                  <option value="0">Aucun enfant</option>
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                  <option value="4+">4 ou plus</option>
                </select>
              </Field>
            </div>

            {agesArray.fields.length > 0 ? (
              <Field>
                <FieldLabel className={fieldLabelClassName}>
                  Age(s) des enfants
                </FieldLabel>
                <FieldDescription className="mb-0 text-xs text-[#5F665E]">
                  Indiquez l&apos;age au moment du voyage (0-17 ans).
                </FieldDescription>
                <div className="mt-2.5 flex flex-wrap gap-2.5">
                  {agesArray.fields.map((age, index) => (
                    <Field key={age.id} className="min-w-[85px] gap-1">
                      <FieldLabel className="mb-0 text-[11px] font-semibold uppercase tracking-[0.05em] text-[#5F665E]">
                        Enfant {index + 1}
                      </FieldLabel>
                      <Controller
                        name={`agesEnfants.${index}.age`}
                        control={control}
                        render={({ field }) => (
                          <select
                            className="h-auto w-full rounded-lg border-[1.5px] border-[#DED8CB] bg-[#FBF9F4] px-2.5 py-2 text-[13px] outline-none focus:border-[#BA6827] focus:ring-3 focus:ring-[#BA6827]/10"
                            value={field.value}
                            onChange={field.onChange}
                          >
                            <option value="">Age</option>
                            <option value="moins-1">Moins de 1 an</option>
                            {Array.from({ length: 17 }, (_, i) => i + 1).map(
                              (childAge) => (
                                <option
                                  key={childAge}
                                  value={childAge.toString()}
                                >
                                  {childAge} an{childAge > 1 ? "s" : ""}
                                </option>
                              ),
                            )}
                          </select>
                        )}
                      />
                    </Field>
                  ))}
                </div>
              </Field>
            ) : null}

            <Field data-invalid={!!errors.budget}>
              <FieldLabel htmlFor="budget" className={fieldLabelClassName}>
                Budget par personne <RequiredMark />
              </FieldLabel>
              <select
                id="budget"
                className={selectClassName}
                {...register("budget")}
              >
                <option value="">Choisissez une tranche de budget</option>
                {budgetOptions.map((budget) => (
                  <option key={budget} value={budget}>
                    {budget}
                  </option>
                ))}
              </select>
              <FieldError errors={[errors.budget]} />
            </Field>
          </FieldGroup>
        </FormSection>

        <FormSection title="3. Preferences & message" isLast>
          <FieldGroup className="grid grid-cols-1 gap-x-4 gap-y-5 md:grid-cols-2">
            <Field>
              <FieldLabel htmlFor="hebergement" className={fieldLabelClassName}>
                Type d&apos;hebergement
              </FieldLabel>
              <select
                id="hebergement"
                className={selectClassName}
                {...register("hebergement")}
              >
                <option value="">Selectionnez</option>
                {hebergementOptions.map((hebergement) => (
                  <option key={hebergement} value={hebergement}>
                    {hebergement}
                  </option>
                ))}
              </select>
            </Field>

            <Field>
              <FieldLabel htmlFor="transport" className={fieldLabelClassName}>
                Mode de transport
              </FieldLabel>
              <select
                id="transport"
                className={selectClassName}
                {...register("transport")}
              >
                <option value="">Selectionnez</option>
                {transportOptions.map((transport) => (
                  <option key={transport} value={transport}>
                    {transport}
                  </option>
                ))}
              </select>
            </Field>

            <Field className="md:col-span-2">
              <FieldLabel htmlFor="source" className={fieldLabelClassName}>
                Comment avez-vous entendu parler de nous ?
              </FieldLabel>
              <select
                id="source"
                className={selectClassName}
                {...register("source")}
              >
                <option value="">Choisissez une reponse</option>
                {sourceOptions.map((source) => (
                  <option key={source} value={source}>
                    {source}
                  </option>
                ))}
              </select>
            </Field>

            <Field className="md:col-span-2">
              <FieldLabel htmlFor="message" className={fieldLabelClassName}>
                Decrivez votre voyage ideal
              </FieldLabel>
              <Textarea
                id="message"
                placeholder="Vos envies, contraintes particulieres, experiences passees en Afrique, interets specifiques (photographie animaliere, randonnee, gastronomie locale)..."
                className={`${fieldControlClassName} min-h-[150px] resize-y`}
                {...register("message")}
              />
            </Field>
          </FieldGroup>
        </FormSection>

        <Field
          data-invalid={!!errors.consent}
          className="flex-row items-start gap-3 pt-5"
        >
          <input
            id="consent"
            type="checkbox"
            className="mt-0.5 h-[18px] w-[18px] min-w-[18px] rounded border-[1.5px] border-[#BA6827] bg-white accent-[#BA6827]"
            {...register("consent")}
          />
          <div>
            <FieldLabel
              htmlFor="consent"
              className="mb-0 block text-[13px] font-normal leading-6 text-[#5F665E]"
            >
              J&apos;accepte que Suntrail Tours &amp; Safaris utilise les
              informations soumises pour me contacter au sujet de ma demande.
              Consultez notre{" "}
              <a
                href="/confidentialite"
                className="text-[#BA6827] underline underline-offset-2"
              >
                politique de confidentialite
              </a>
              .
            </FieldLabel>
            <FieldError errors={[errors.consent]} />
          </div>
        </Field>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#DED8CB] pt-6">
          <p className="mb-0 flex items-center gap-1.5 text-[13px] text-[#5F665E]">
            <Clock3 className="h-4 w-4 text-[#BA6827]" />
            Reponse sous 24 h &bull; 7 jours sur 7
          </p>

          <div className="flex flex-col items-end gap-2">
            <Button
              type="submit"
              disabled={form.formState.isSubmitting}
              className="rts-btn btn-primary with-arrow h-auto rounded-none px-6 py-4 text-sm font-semibold uppercase tracking-normal disabled:cursor-not-allowed disabled:opacity-70"
            >
              {form.formState.isSubmitting ? (
                <>
                  Envoi en cours...
                  <Loader2 className="ml-2 h-4 w-4 animate-spin" />
                </>
              ) : (
                <>
                  Envoyer mon message
                  <ArrowUpRight className="ml-2 h-4 w-4" />
                </>
              )}
            </Button>

            {status === "error" && (
              <p className="flex items-center gap-1.5 text-[13px] font-medium text-red-700">
                <AlertCircle className="h-4 w-4" />
                Une erreur est survenue. Veuillez reessayer ou nous contacter
                directement.
              </p>
            )}
          </div>
        </div>
      </form>
    </div>
  );
}
