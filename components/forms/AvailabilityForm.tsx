"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Calendar,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
  User,
  Users,
  CheckCircle2,
} from "lucide-react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import * as z from "zod";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";

const formSchema = z.object({
  startDate: z.string().min(1, "Choisissez une date de départ."),
  flexibility: z.enum(["fixed", "flex-3", "flex-month"]),
  adults: z.coerce
    .number({ message: "Indiquez un nombre d'adultes." })
    .int()
    .min(1, "Au moins 1 adulte est requis."),
  children: z.coerce
    .number({ message: "Indiquez un nombre valide." })
    .int()
    .min(0)
    .default(0),
  fullName: z.string().min(2, "Indiquez votre nom complet."),
  email: z.string().email("Entrez une adresse email valide."),
  phone: z.string().optional(),
  notes: z.string().optional(),
  consent: z.literal(true, {
    message: "Vous devez accepter d'être contacté(e) pour continuer.",
  }),
});

type FormValues = z.infer<typeof formSchema>;

export type AvailabilityFormCircuit = {
  name: string;
  slug: string;
};

export type AvailabilityFormProps = {
  /** The circuit this form is attached to (e.g. one of your Namibia circuit data objects) */
  circuit: AvailabilityFormCircuit;
  /** Where to POST the request. Defaults to /api/disponibilite */
  endpoint?: string;
};

export function AvailabilityForm({
  circuit,
  endpoint = "/api/disponibilite",
}: AvailabilityFormProps) {
  const [submitted, setSubmitted] = React.useState<{ fullName: string } | null>(
    null,
  );

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      startDate: "",
      flexibility: "fixed",
      adults: 2,
      children: 0,
      fullName: "",
      email: "",
      phone: "",
      notes: "",
      consent: undefined as unknown as true,
    },
  });

  const today = new Date().toISOString().split("T")[0];

  async function onSubmit(data: FormValues) {
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          circuitName: circuit.name,
          circuitSlug: circuit.slug,
          ...data,
        }),
      });
      if (!res.ok) throw new Error("Request failed");
      setSubmitted({ fullName: data.fullName });
    } catch {
      toast("Une erreur est survenue", {
        description: "Réessayez ou contactez-nous directement.",
        position: "bottom-right",
      });
    }
  }

  if (submitted) {
    return (
      <Card className="w-full sm:max-w-lg">
        <CardContent className="px-6 py-10 text-center sm:px-10">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#F7F3EA]">
            <CheckCircle2 className="size-7 text-[#BA6827]" />
          </div>
          <h3 className="mt-5 text-2xl font-bold text-[#1B2420]">
            Demande envoyée
          </h3>
          <p className="mx-auto mt-2 max-w-sm leading-7 text-[#5F6A66]">
            Merci
            {submitted.fullName ? `, ${submitted.fullName.split(" ")[0]}` : ""}.
            Notre équipe vérifie la disponibilité de{" "}
            <span className="font-semibold text-[#1B2420]">{circuit.name}</span>{" "}
            et revient vers vous sous 24h ouvrées.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full border-0 bg-transparent shadow-none">
      <CardHeader className="border-b border-[#1B2420]/10 px-0 pb-6">
        <CardTitle className="font-[Archivo] text-2xl font-semibold tracking-tight text-[#1B2420] sm:text-3xl">
          {circuit.name}
        </CardTitle>
        <CardDescription className="mt-2 max-w-3xl text-sm leading-6 text-[#5F6A66] sm:text-base">
          Réponse sous 24h ouvrées. Aucun paiement n'est demandé à cette étape.
        </CardDescription>
      </CardHeader>

      <CardContent className="px-0 pt-6">
        <form id="availability-form" onSubmit={form.handleSubmit(onSubmit)}>
          <FieldSet className="grid gap-5 lg:grid-cols-2">
            {/* Contact details */}
            <FieldGroup className="grid gap-5 rounded-xl border border-[#1B2420]/10 bg-white p-5 sm:grid-cols-2 sm:p-6 lg:col-span-2">
              <Controller
                name="fullName"
                control={form.control}
                render={({ field, fieldState }) => {
                  const errorId = "availability-fullName-error";
                  return (
                    <Field
                      className="sm:col-span-2"
                      data-invalid={fieldState.invalid}
                    >
                      <FieldLabel
                        className="!flex items-center gap-2 text-2xl"
                        htmlFor="availability-fullName"
                      >
                        <User className="size-8 text-[#BA6827]" />
                        Nom complet
                      </FieldLabel>
                      <FieldContent>
                        <Input
                          {...field}
                          id="availability-fullName"
                          type="text"
                          required
                          autoComplete="name"
                          placeholder="Marie Dupont"
                          aria-invalid={fieldState.invalid}
                          aria-describedby={
                            fieldState.invalid ? errorId : undefined
                          }
                          className="h-12 w-full rounded-lg border-[#1B2420]/15 bg-[#FBF9F4] px-4 text-[#1B2420] shadow-none transition availability-placeholder placeholder:font-normal placeholder:text-[#5F6A66]/50 focus-visible:border-[#BA6827] focus-visible:ring-2 focus-visible:ring-[#BA6827]/20"
                        />
                        {fieldState.invalid && (
                          <FieldError
                            id={errorId}
                            errors={[fieldState.error]}
                          />
                        )}
                      </FieldContent>
                    </Field>
                  );
                }}
              />

              <Controller
                name="email"
                control={form.control}
                render={({ field, fieldState }) => {
                  const errorId = "availability-email-error";
                  return (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel
                        className="!flex items-center gap-2 text-2xl"
                        htmlFor="availability-email"
                      >
                        <Mail className="size-8 text-[#BA6827]" />
                        Email
                      </FieldLabel>
                      <FieldContent>
                        <Input
                          {...field}
                          id="availability-email"
                          type="email"
                          required
                          autoComplete="email"
                          placeholder="marie@exemple.com"
                          aria-invalid={fieldState.invalid}
                          aria-describedby={
                            fieldState.invalid ? errorId : undefined
                          }
                          className="h-12 w-full rounded-lg border-[#1B2420]/15 bg-[#FBF9F4] px-4 text-[#1B2420] shadow-none transition availability-placeholder placeholder:font-normal placeholder:text-[#5F6A66]/50 focus-visible:border-[#BA6827] focus-visible:ring-2 focus-visible:ring-[#BA6827]/20"
                        />
                        {fieldState.invalid && (
                          <FieldError
                            id={errorId}
                            errors={[fieldState.error]}
                          />
                        )}
                      </FieldContent>
                    </Field>
                  );
                }}
              />

              <Controller
                name="phone"
                control={form.control}
                render={({ field }) => (
                  <Field>
                    <FieldLabel
                      className="!flex items-center gap-2 text-2xl"
                      htmlFor="availability-phone"
                    >
                      <Phone className="size-8 text-[#BA6827]" />
                      Téléphone{" "}
                      <span className="font-normal text-[#5F6A66]">
                        (optionnel)
                      </span>
                    </FieldLabel>
                    <FieldContent>
                      <Input
                        {...field}
                        id="availability-phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="+264 81 234 5678"
                        className="h-12 w-full rounded-lg border-[#1B2420]/15 bg-[#FBF9F4] px-4 text-[#1B2420] shadow-none transition availability-placeholder placeholder:font-normal placeholder:text-[#5F6A66]/50 focus-visible:border-[#BA6827] focus-visible:ring-2 focus-visible:ring-[#BA6827]/20"
                      />
                    </FieldContent>
                  </Field>
                )}
              />
            </FieldGroup>

            {/* Start Date */}
            <FieldGroup className="rounded-xl border border-[#1B2420]/10 bg-[#FBF9F4] p-5 sm:p-6">
              <Controller
                name="startDate"
                control={form.control}
                render={({ field, fieldState }) => {
                  const errorId = "availability-startDate-error";
                  return (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel
                        className="!flex items-center gap-2 text-2xl"
                        htmlFor="availability-startDate"
                      >
                        <Calendar className="size-8 text-[#BA6827]" />
                        Date de départ souhaitée
                      </FieldLabel>
                      <FieldContent>
                        <Input
                          {...field}
                          id="availability-startDate"
                          type="date"
                          required
                          min={today}
                          aria-invalid={fieldState.invalid}
                          aria-describedby={
                            fieldState.invalid ? errorId : undefined
                          }
                          className="h-12 w-full rounded-lg border-[#1B2420]/15 bg-white px-4 !text-xl text-[#1B2420] shadow-none transition focus-visible:border-[#BA6827] focus-visible:ring-2 focus-visible:ring-[#BA6827]/20"
                        />
                        {fieldState.invalid && (
                          <FieldError
                            id={errorId}
                            errors={[fieldState.error]}
                          />
                        )}
                      </FieldContent>
                    </Field>
                  );
                }}
              />
            </FieldGroup>

            {/* Travellers */}
            <FieldGroup className="rounded-xl border border-[#1B2420]/10 bg-[#FBF9F4] p-5 sm:p-6">
              <FieldLegend variant="label" className="!flex items-center gap-2">
                <Users className="size-4 text-[#BA6827]" />
                Voyageurs
              </FieldLegend>
              <div className="grid grid-cols-2 gap-4">
                <Controller
                  name="adults"
                  control={form.control}
                  render={({ field, fieldState }) => {
                    const errorId = "availability-adults-error";
                    return (
                      <Field data-invalid={fieldState.invalid}>
                        <FieldLabel
                          className="!flex items-center gap-2"
                          htmlFor="availability-adults"
                        >
                          Adultes
                        </FieldLabel>
                        <FieldContent>
                          <Input
                            id="availability-adults"
                            type="number"
                            required
                            min={1}
                            value={field.value as number}
                            onChange={(e) =>
                              field.onChange(e.target.valueAsNumber)
                            }
                            onBlur={field.onBlur}
                            aria-invalid={fieldState.invalid}
                            aria-describedby={
                              fieldState.invalid ? errorId : undefined
                            }
                            className="h-12 w-full rounded-lg border-[#1B2420]/15 bg-white px-4 text-[#1B2420] shadow-none transition focus-visible:border-[#BA6827] focus-visible:ring-2 focus-visible:ring-[#BA6827]/20"
                          />
                          {fieldState.invalid && (
                            <FieldError
                              id={errorId}
                              errors={[fieldState.error]}
                            />
                          )}
                        </FieldContent>
                      </Field>
                    );
                  }}
                />
                <Controller
                  name="children"
                  control={form.control}
                  render={({ field, fieldState }) => {
                    const errorId = "availability-children-error";
                    return (
                      <Field data-invalid={fieldState.invalid}>
                        <FieldLabel
                          className="!flex items-center gap-2"
                          htmlFor="availability-children"
                        >
                          Enfants (- 12 ans)
                        </FieldLabel>
                        <FieldContent>
                          <Input
                            id="availability-children"
                            type="number"
                            min={0}
                            value={field.value as number}
                            onChange={(e) =>
                              field.onChange(e.target.valueAsNumber)
                            }
                            onBlur={field.onBlur}
                            aria-invalid={fieldState.invalid}
                            aria-describedby={
                              fieldState.invalid ? errorId : undefined
                            }
                            className="h-12 w-full rounded-lg border-[#1B2420]/15 bg-white px-4 text-[#1B2420] shadow-none transition focus-visible:border-[#BA6827] focus-visible:ring-2 focus-visible:ring-[#BA6827]/20"
                          />
                          {fieldState.invalid && (
                            <FieldError
                              id={errorId}
                              errors={[fieldState.error]}
                            />
                          )}
                        </FieldContent>
                      </Field>
                    );
                  }}
                />
              </div>
            </FieldGroup>

            {/* Extra Notes */}
            <FieldGroup className="rounded-xl border border-[#1B2420]/10 bg-[#FBF9F4] p-5 sm:p-6 lg:col-span-2">
              <Controller
                name="notes"
                control={form.control}
                render={({ field }) => (
                  <Field className="w-full gap-3">
                    <div className="space-y-1">
                      <FieldLabel
                        htmlFor="availability-notes"
                        className="text-2xl font-semibold text-[#1B2420]"
                      >
                        Demandes particulières
                        <span className="ml-1 font-normal text-[#5F6A66]">
                          (optionnel)
                        </span>
                      </FieldLabel>
                      <FieldDescription className="text-sm leading-6 text-[#5F6A66]">
                        Partagez les informations qui nous aideront à mieux
                        préparer votre voyage.
                      </FieldDescription>
                    </div>
                    <FieldContent>
                      <Textarea
                        {...field}
                        id="availability-notes"
                        rows={6}
                        placeholder="Régime alimentaire, mobilité réduite, occasion spéciale..."
                        className="min-h-36 w-full resize-y rounded-lg border-[#1B2420]/15 bg-white px-4 py-3 text-base leading-6 text-[#1B2420] shadow-sm transition availability-placeholder placeholder:font-normal placeholder:text-[#5F6A66]/55 hover:border-[#1B2420]/25 focus-visible:border-[#BA6827] focus-visible:ring-2 focus-visible:ring-[#BA6827]/20"
                      />
                    </FieldContent>
                  </Field>
                )}
              />
            </FieldGroup>

            {/* Consent */}
            <FieldGroup className="rounded-xl border border-[#BA6827]/20 bg-[#BA6827]/5 p-4 lg:col-span-2">
              <Controller
                name="consent"
                control={form.control}
                render={({ field, fieldState }) => {
                  const errorId = "availability-consent-error";
                  return (
                    <Field
                      orientation="horizontal"
                      data-invalid={fieldState.invalid}
                    >
                      <FieldContent>
                        <label
                          htmlFor="availability-consent"
                          className="flex cursor-pointer items-start gap-3 text-sm leading-6 text-[#5F6A66]"
                        >
                          <Input
                            type="checkbox"
                            id="availability-consent"
                            required
                            checked={field.value === true}
                            onChange={(e) => field.onChange(e.target.checked)}
                            onBlur={field.onBlur}
                            aria-invalid={fieldState.invalid}
                            aria-describedby={
                              fieldState.invalid ? errorId : undefined
                            }
                            className="mt-1 size-4 shrink-0 rounded border-[#1B2420]/20 accent-[#BA6827]"
                          />
                          <FieldDescription className="text-[#5F6A66]">
                            J'accepte d'être contacté(e) par Suntrail Tours
                            &amp; Safaris au sujet de cette demande.
                          </FieldDescription>
                        </label>
                        {fieldState.invalid && (
                          <FieldError
                            id={errorId}
                            errors={[fieldState.error]}
                          />
                        )}
                      </FieldContent>
                    </Field>
                  );
                }}
              />
            </FieldGroup>
          </FieldSet>
        </form>

        <Field className="pt-10">
          <Button
            type="submit"
            form="availability-form"
            disabled={form.formState.isSubmitting}
            className="rts-btn btn-primary bg-[#BA6827] !flex !w-full !max-w-none !text-xl justify-center gap-2 py-4 text-center disabled:cursor-not-allowed disabled:opacity-60"
          >
            {form.formState.isSubmitting ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                Envoi en cours...
              </>
            ) : (
              <>
                <Send className="size-4" />
                Vérifier la disponibilité
              </>
            )}
          </Button>
        </Field>
      </CardContent>
    </Card>
  );
}
