import { z } from "zod";

export const contactFormSchema = z.object({
  nom: z.string().min(2, "Le nom doit contenir au moins 2 caractères"),
  email: z.string().email("Adresse email invalide"),
  telephone: z.string().optional(),
  pays: z.string().optional(),
  subject: z.string().min(1, "Veuillez choisir un sujet"),
  destination: z.string().optional(),
  message: z.string().min(10, "Le message doit faire au moins 10 caractères"),
  consent: z.literal(true, {
    message: "Vous devez accepter la politique de confidentialite",
  }),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;
