import DevisForm from "@/components/forms/DevisForm";
import ContactSidebar from "@/components/layout/ContactSidebar";
import Footer1 from "@/components/layout/Footer1";
import { ChevronRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { getTranslations } from "next-intl/server";

export const metadata: Metadata = {
  title:
    "Demande de Devis | Suntrail Tours & Safaris — Namibie, Botswana, Rwanda, Zimbabwe",
  description:
    "Demandez un devis gratuit pour votre voyage sur mesure en Namibie, Botswana, Rwanda, Zimbabwe, Zambie ou Mozambique. Agence locale basée à Windhoek. Réponse sous 24h.",
  robots: "index, follow",
  alternates: {
    canonical: "https://www.suntrailts.com/contact",
  },
};

export default async function page() {
  const t = await getTranslations("Quote");
  return (
    <main>
      <section className="relative overflow-hidden bg-[#1B2420] px-6 py-28 text-white md:py-36">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-45"
          style={{
            backgroundImage: "url('/assets/images/breadcrumb/08.webp')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1B2420]/95 via-[#1B2420]/78 to-[#1B2420]/45" />
        <div className="container-x relative z-10 pt-48">
          <h1 className="max-w-4xl text-4xl font-bold uppercase leading-tight text-white md:text-6xl">
            {t("title")}
          </h1>
          <p className="mt-5 max-w-3xl text-2xl leading-8 text-white/95 md:text-lg">
            {t("subtitle")}
          </p>
          {/* Curve separator */}
          <div
            className="absolute bottom-0 left-0 right-0 h-12 bg-amber-pale"
            style={{ clipPath: "ellipse(58% 100% at 50% 100%)" }}
          />
        </div>
      </section>

      {/* Contact Section */}
      <section className="bg-amber-pale bg-[radial-gradient(ellipse_at_8%_15%,_rgba(186,104,39,.07)_0%,_transparent_55%),radial-gradient(ellipse_at_92%_85%,_rgba(186,104,39,.05)_0%,_transparent_50%)] py-20">
        <div className="container-x">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1.45fr)_340px]">
              <DevisForm />
              <ContactSidebar />
            </div>
          </div>
        </div>
      </section>

      <Footer1 />
    </main>
  );
}
