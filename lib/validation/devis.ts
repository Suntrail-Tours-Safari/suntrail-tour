import { z } from "zod";

export const devisFormSchema = z.object({
  prenom: z.string().min(1, "Prénom requis"),
  nom: z.string().min(1, "Nom requis"),
  email: z.string().email("Email invalide"),
  telephone: z.string().min(1, "Téléphone requis"),
  pays: z.string().min(1, "Pays requis"),
  langue: z.string().optional(),
  destinations: z
    .array(z.string())
    .min(1, "Sélectionnez au moins une destination"),
  typeVoyage: z.string().optional(),
  dateArrivee: z.string().min(1, "Date d'arrivée requise"),
  dateRetour: z.string().min(1, "Date de retour requise"),
  nbAdultes: z.string().min(1, "Nombre d'adultes requis"),
  nbEnfants: z.string().optional(),
  agesEnfants: z
    .array(
      z.object({
        age: z.string().optional(),
      }),
    )
    .optional(),
  budget: z.string().min(1, "Budget requis"),
  hebergement: z.string().optional(),
  transport: z.string().optional(),
  source: z.string().optional(),
  message: z.string().optional(),
  consent: z.literal(true, {
    message: "Vous devez accepter la politique de confidentialité",
  }),
});
