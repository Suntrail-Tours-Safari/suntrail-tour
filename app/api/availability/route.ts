import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";
import { escapeHtmlDeep } from "@/lib/escape-html";

const resend = new Resend(process.env.RESEND_API_KEY);

// While in development (domain not yet verified with Resend), all mail must
// be sent from this address, and can only be delivered to the email address
// you signed up to Resend with. Once you verify suntrailtours.com in the
// Resend dashboard, swap these two constants for your real addresses.
const FROM_ADDRESS = "Suntrail Tours & Safaris <onboarding@resend.dev>";
const DEV_RECIPIENT = process.env.RESEND_DEV_RECIPIENT as string; // your Resend account email

// Mirrors the client-side schema in AvailabilityForm.tsx, plus the
// circuit fields that get spread into the request body alongside the form data.
const availabilitySchema = z.object({
  circuitName: z.string().min(1, "Nom du circuit manquant"),
  circuitSlug: z.string().min(1, "Slug du circuit manquant"),
  startDate: z.string().min(1, "Choisissez une date de départ."),
  flexibility: z.enum(["fixed", "flex-3", "flex-month"]),
  adults: z.coerce.number().int().min(1, "Au moins 1 adulte est requis."),
  children: z.coerce.number().int().min(0).default(0),
  fullName: z.string().min(2, "Indiquez votre nom complet."),
  email: z.string().email("Entrez une adresse email valide."),
  phone: z.string().optional(),
  notes: z.string().optional(),
  consent: z.literal(true, {
    message: "Vous devez accepter d'être contacté(e) pour continuer.",
  }),
});

const flexibilityLabels: Record<string, string> = {
  fixed: "Date fixe",
  "flex-3": "Flexible (± 3 jours)",
  "flex-month": "Flexible (dans le mois)",
};

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const parsed = availabilitySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Données invalides",
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 422 },
      );
    }

    if (!DEV_RECIPIENT) {
      console.error("[/api/availability] RESEND_DEV_RECIPIENT is not configured.");
      return NextResponse.json(
        { error: "Erreur interne du serveur." },
        { status: 500 },
      );
    }

    const raw = parsed.data;
    const data = escapeHtmlDeep(raw);
    const flexibilityLabel =
      flexibilityLabels[data.flexibility] ?? data.flexibility;

    const row = (label: string, value?: string | number | null) =>
      value !== undefined && value !== null && value !== ""
        ? `<tr>
            <td style="padding:12px 16px;font-weight:700;color:#5F665E;background:#FBF9F4;width:170px;border-bottom:1px solid #DED8CB;vertical-align:top;">${label}</td>
            <td style="padding:12px 16px;color:#1B2420;border-bottom:1px solid #DED8CB;">${value}</td>
          </tr>`
        : "";

    // ---------- Internal notification email ----------
    const internalResult = await resend.emails.send({
      from: FROM_ADDRESS,
      to: DEV_RECIPIENT,
      replyTo: raw.email,
      subject: `[Disponibilité] ${raw.circuitName} – ${raw.fullName}`,
      html: `
<!DOCTYPE html>
<html lang="fr">
<head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width,initial-scale=1" /></head>
<body style="margin:0;padding:0;background:#FBF9F4;font-family:Arial,Helvetica,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#FBF9F4;padding:32px 0;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:8px;overflow:hidden;border:1px solid #DED8CB;">

        <tr>
          <td style="background:#1B2420;padding:14px 28px;">
            <p style="margin:0;color:#BA6827;font-size:12px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;">
              Notification interne &middot; Suntrail Tours &amp; Safaris
            </p>
          </td>
        </tr>

        <tr>
          <td style="padding:28px 28px 8px;">
            <p style="margin:0 0 4px;font-size:11px;font-weight:700;color:#BA6827;letter-spacing:0.08em;text-transform:uppercase;">Nouvelle demande</p>
            <h1 style="margin:0 0 16px;font-size:22px;font-weight:700;color:#1B2420;">Demande de disponibilité</h1>
            <p style="margin:0 0 24px;font-size:14px;color:#5F665E;line-height:1.6;">
              Un visiteur a soumis le formulaire de disponibilité pour
              <strong style="color:#BA6827;">${data.circuitName}</strong>.
            </p>
          </td>
        </tr>
        <tr>
          <td style="padding:0 28px 28px;">
            <table width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #DED8CB;border-radius:6px;overflow:hidden;font-size:14px;">
              ${row("Circuit", `${data.circuitName} (${data.circuitSlug})`)}
              ${row("Nom", data.fullName)}
              ${row("Email", `<a href="mailto:${data.email}" style="color:#BA6827;text-decoration:none;">${data.email}</a>`)}
              ${row("Telephone", data.phone)}
              ${row("Date de depart souhaitee", data.startDate)}
              ${row("Flexibilite", flexibilityLabel)}
              ${row("Adultes", data.adults)}
              ${row("Enfants (- 12 ans)", data.children)}
              ${row("Demandes particulieres", data.notes?.replace(/\n/g, "<br/>"))}
            </table>
          </td>
        </tr>

        <tr>
          <td style="padding:0 28px 32px;">
            <a href="mailto:${data.email}?subject=Re: Votre demande de disponibilité"
               style="display:inline-block;background:#BA6827;color:#ffffff;font-size:14px;font-weight:600;padding:12px 24px;border-radius:6px;text-decoration:none;">
              Répondre
            </a>
          </td>
        </tr>

        <tr>
          <td style="background:#FBF9F4;border-top:1px solid #DED8CB;padding:16px 28px;">
            <p style="margin:0;font-size:12px;color:#94a3b8;">Notification automatique interne &mdash; ne pas transférer.</p>
          </td>
        </tr>

      </table>
    </td></tr>
  </table>
</body>
</html>
      `,
    });

    if (internalResult.error) {
      console.error(
        "[/api/disponibilite] Resend error (internal):",
        internalResult.error,
      );
      return NextResponse.json(
        { error: "Erreur interne du serveur." },
        { status: 500 },
      );
    }

    // ---------- Automatic confirmation email to the client ----------
    // NOTE: while the domain is unverified in Resend, this send will only
    // actually be delivered if `data.email` matches your Resend account
    // email. In dev this call is safe to leave in — it just won't be
    // delivered for arbitrary test addresses until you verify the domain.
    const confirmationResult = await resend.emails.send({
      from: FROM_ADDRESS,
      to: raw.email,
      subject: `Votre demande de disponibilité pour ${raw.circuitName} a bien été reçue`,
      html: `
<!DOCTYPE html>
<html lang="fr">
<head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width,initial-scale=1" /></head>
<body style="margin:0;padding:0;background:#FBF9F4;font-family:Arial,Helvetica,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#FBF9F4;padding:32px 0;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:8px;overflow:hidden;border:1px solid #DED8CB;">

        <!-- Hero -->
        <tr>
          <td style="background:#1B2420;padding:44px 28px 36px;text-align:center;">
            <p style="margin:0 0 10px;font-size:11px;font-weight:700;color:#BA6827;letter-spacing:0.1em;text-transform:uppercase;">
              Suntrail Tours &amp; Safaris
            </p>
            <h1 style="margin:0 0 10px;font-size:26px;font-weight:700;color:#ffffff;line-height:1.3;">
              Demande bien reçue !
            </h1>
            <p style="margin:0;font-size:15px;color:rgba(255,255,255,0.75);">
              Merci, ${data.fullName}.
            </p>
          </td>
        </tr>

        <!-- Intro -->
        <tr>
          <td style="padding:36px 32px 24px;">
            <p style="margin:0;font-size:15px;color:#1B2420;line-height:1.75;">
              Nous avons bien reçu votre demande de disponibilité pour
              <strong style="color:#BA6827;">${data.circuitName}</strong>.
              Notre équipe vérifie la disponibilité et vous recontactera dans
              <strong>les 24 heures ouvrées</strong>.
            </p>
          </td>
        </tr>

        <!-- Summary card -->
        <tr>
          <td style="padding:0 32px 28px;">
            <table width="100%" cellpadding="0" cellspacing="0"
              style="background:#FBF9F4;border:1px solid #DED8CB;border-radius:8px;overflow:hidden;font-size:14px;">
              <tr>
                <td colspan="2" style="padding:14px 18px;border-bottom:1px solid #DED8CB;background:#F3EFE3;">
                  <p style="margin:0;font-size:11px;font-weight:700;color:#BA6827;letter-spacing:0.08em;text-transform:uppercase;">
                    Récapitulatif de votre demande
                  </p>
                </td>
              </tr>
              ${row("Circuit", data.circuitName)}
              ${row("Date de depart souhaitee", data.startDate)}
              ${row("Flexibilite", flexibilityLabel)}
              ${row("Adultes", data.adults)}
              ${row("Enfants (- 12 ans)", data.children)}
              ${row("Demandes particulieres", data.notes?.replace(/\n/g, "<br/>"))}
            </table>
          </td>
        </tr>

        <!-- Next steps banner -->
        <tr>
          <td style="padding:0 32px 36px;">
            <table width="100%" cellpadding="0" cellspacing="0" style="border-radius:8px;overflow:hidden;">
              <tr>
                <td style="background:#FBF3E7;padding:20px 22px;border-left:4px solid #BA6827;border-radius:0 8px 8px 0;">
                  <p style="margin:0 0 6px;font-size:11px;font-weight:700;color:#BA6827;letter-spacing:0.08em;text-transform:uppercase;">
                    Prochaines étapes
                  </p>
                  <p style="margin:0;font-size:14px;color:#1B2420;line-height:1.7;">
                    Un membre de notre équipe vérifie la disponibilité et vous
                    répondra par email ou WhatsApp sous <strong>24 heures ouvrées</strong>.
                    Aucun paiement n'est demandé à cette étape.
                  </p>
                </td>
              </tr>
            </table>
          </td>
        </tr>

        <tr><td style="padding:0 32px;"><hr style="border:none;border-top:1px solid #DED8CB;margin:0;" /></td></tr>

        <!-- Footer -->
        <tr>
          <td style="padding:28px 32px;text-align:center;">
            <p style="margin:0 0 4px;font-size:13px;font-weight:600;color:#1B2420;">Suntrail Tours &amp; Safaris</p>
            <p style="margin:0;font-size:12px;color:#94a3b8;">Agence locale &middot; Windhoek &middot; Namibie</p>
          </td>
        </tr>

      </table>
    </td></tr>
  </table>
</body>
</html>
      `,
    });

    if (confirmationResult.error) {
      // Don't fail the whole request just because the confirmation email
      // couldn't be delivered (very common in dev if data.email isn't your
      // Resend account email) — the internal notification already succeeded.
      console.warn(
        "[/api/disponibilite] Resend warning (confirmation not delivered):",
        confirmationResult.error,
      );
    }

    return NextResponse.json(
      { message: "Demande reçue avec succès." },
      { status: 200 },
    );
  } catch (err) {
    console.error("[/api/disponibilite] Erreur inattendue :", err);
    return NextResponse.json(
      { error: "Erreur interne du serveur." },
      { status: 500 },
    );
  }
}

export async function GET() {
  return NextResponse.json(
    { error: "Méthode non autorisée." },
    { status: 405 },
  );
}
