"use client";

import { ArrowUpRight, Clock3, Send, Loader2, AlertCircle } from "lucide-react";
import { useState } from "react";
import { useTranslations } from "next-intl";
import posthog from "posthog-js";

import { Button } from "@/components/ui/button";

const fieldLabelClassName =
  "mb-2 block text-[12px] font-semibold uppercase leading-none tracking-[0.05em] text-[#1B2420]";
const fieldControlClassName =
  "h-auto w-full rounded-lg border-[1.5px] border-[#DED8CB] bg-[#FBF9F4] px-4 py-[11px] text-sm font-normal leading-6 text-[#1B2420] shadow-none outline-none transition placeholder:text-[#5F665E] focus:border-[#BA6827] focus:bg-white focus:ring-3 focus:ring-[#BA6827]/10";
const selectClassName = `${fieldControlClassName} cursor-pointer appearance-none bg-[url("data:image/svg+xml,%3Csvg_width='12'_height='8'_viewBox='0_0_12_8'_xmlns='http://www.w3.org/2000/svg'%3E%3Cpath_d='M1_1l5_5_5-5'_stroke='%23BA6827'_stroke-width='1.5'_fill='none'_stroke-linecap='round'/%3E%3C/svg%3E")] bg-[length:12px_8px] bg-[right_14px_center] bg-no-repeat pr-10`;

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

export default function ContactForm() {
  const t = useTranslations("Contact");
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    const form = event.currentTarget;
    const formData = new FormData(form);

    const payload = {
      nom: formData.get("Nom") as string,
      email: formData.get("Email") as string,
      telephone: (formData.get("Telephone") as string) || undefined,
      pays: (formData.get("Pays") as string) || undefined,
      subject: formData.get("subject") as string,
      destination: (formData.get("destination") as string) || undefined,
      message: formData.get("Message") as string,
      consent: formData.get("consent") === "on",
    };

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        throw new Error("Request failed");
      }

      posthog.capture("contact_form_submitted", {
        subject: payload.subject,
        destination: payload.destination,
        has_phone: Boolean(payload.telephone),
        has_country: Boolean(payload.pays),
      });
      setSubmitted(true);
    } catch (err) {
      console.error("Erreur lors de l'envoi du message :", err);
      setError(t("error"));
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="rounded-[10px] bg-[#FBF9F4] px-6 py-16 text-center md:px-9">
        <span className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#BA6827]/10 text-[#BA6827]">
          <Send className="h-7 w-7" />
        </span>
        <h3 className="mb-3 text-3xl font-semibold text-[#1B2420]">
          {t("successTitle")}
        </h3>
        <p className="mx-auto max-w-md text-sm leading-7 text-[#5F665E]">
          {t("successMessage")}
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-[10px] bg-[#FBF9F4] px-6 py-10 md:px-9">
      <div className="mb-10">
        <div className="sub-title">{t("localAgency")}</div>
        <h3 className="mb-0 text-3xl font-semibold leading-tight text-[#1B2420] md:text-4xl">
          {t("writeToUs")}
        </h3>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-[#5F665E]">
          {t("formIntro")}
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <FormSection title={`1. ${t("personalDetails")}`}>
          <div className="grid grid-cols-1 gap-x-4 gap-y-5 md:grid-cols-2">
            <div>
              <label htmlFor="name" className={fieldLabelClassName}>
                {t("name")} <RequiredMark />
              </label>
              <input
                id="name"
                name="Nom"
                type="text"
                required
                placeholder="Jean Dupont"
                className={fieldControlClassName}
              />
            </div>
            <div>
              <label htmlFor="email" className={fieldLabelClassName}>
                {t("emailAddress")} <RequiredMark />
              </label>
              <input
                id="email"
                name="Email"
                type="email"
                required
                placeholder="jean@email.com"
                className={fieldControlClassName}
              />
            </div>
            <div>
              <label htmlFor="phone" className={fieldLabelClassName}>
                {t("phoneWhatsApp")}
              </label>
              <input
                id="phone"
                name="Telephone"
                type="tel"
                placeholder="+33 6 00 00 00 00"
                className={fieldControlClassName}
              />
            </div>
            <div>
              <label htmlFor="country" className={fieldLabelClassName}>
                {t("country")}
              </label>
              <input
                id="country"
                name="Pays"
                type="text"
                placeholder="France"
                className={fieldControlClassName}
              />
            </div>
          </div>
        </FormSection>

        <FormSection title={`2. ${t("yourRequest")}`}>
          <div className="grid grid-cols-1 gap-x-4 gap-y-5 md:grid-cols-2">
            <div>
              <label htmlFor="subject" className={fieldLabelClassName}>
                {t("subject")} <RequiredMark />
              </label>
              <select
                id="subject"
                name="subject"
                required
                className={selectClassName}
              >
                <option value="">{t("chooseSubject")}</option>
                <option value="devis">{t("quoteRequest")}</option>
                <option value="info">{t("destinationInfo")}</option>
                <option value="existing">{t("changeBooking")}</option>
                <option value="other">{t("other")}</option>
              </select>
            </div>
            <div>
              <label htmlFor="destination" className={fieldLabelClassName}>
                {t("destination")}
              </label>
              <select
                id="destination"
                name="destination"
                className={selectClassName}
              >
                <option value="">{t("chooseDestination")}</option>
                <option value="namibie">{t("namibia")}</option>
                <option value="botswana">Botswana</option>
                <option value="mozambique">Mozambique</option>
                <option value="ouganda">{t("uganda")}</option>
                <option value="zambie">{t("zambia")}</option>
                <option value="zimbabwe">Zimbabwe</option>
                <option value="multi">{t("multiCountry")}</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label htmlFor="message" className={fieldLabelClassName}>
                {t("message")} <RequiredMark />
              </label>
              <textarea
                id="message"
                name="Message"
                required
                placeholder={t("messagePlaceholder")}
                className={`${fieldControlClassName} min-h-[150px] resize-y`}
              />
            </div>
          </div>
        </FormSection>

        <FormSection title={`3. ${t("privacy")}`} isLast>
          <label className="flex items-start gap-3 pt-1">
            <input
              type="checkbox"
              name="consent"
              required
              className="mt-0.5 h-[18px] w-[18px] min-w-[18px] rounded border-[1.5px] border-[#BA6827] bg-white accent-[#BA6827]"
            />
            <span className="text-[13px] leading-6 text-[#5F665E]">
              {t("consent")} {" "}
              <a
                href="/confidentialite"
                className="text-[#BA6827] underline underline-offset-2"
              >
                {t("privacyPolicy")}
              </a>
              .
            </span>
          </label>
        </FormSection>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#DED8CB] pt-6">
          <p className="mb-0 flex items-center gap-1.5 text-[13px] text-[#5F665E]">
            <Clock3 className="h-4 w-4 text-[#BA6827]" />
            {t("replyTime")}
          </p>

          <div className="flex flex-col items-end gap-2">
            <Button
              type="submit"
              disabled={isSubmitting}
              className="rts-btn btn-primary with-arrow h-auto rounded-none px-6 py-4 text-sm font-semibold uppercase tracking-normal disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting ? (
                <>
                  {t("sending")}
                  <Loader2 className="ml-2 h-4 w-4 animate-spin" />
                </>
              ) : (
                <>
                  {t("send")}
                  <ArrowUpRight className="ml-2 h-4 w-4" />
                </>
              )}
            </Button>

            {error && (
              <p className="flex items-center gap-1.5 text-[13px] font-medium text-red-700">
                <AlertCircle className="h-4 w-4" />
                {error}
              </p>
            )}
          </div>
        </div>
      </form>
    </div>
  );
}
