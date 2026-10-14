import Link from "next/link";
import type { Metadata } from "next";
import {
  CheckCircle2,
  ChevronRight,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";

import ContactForm from "@/components/forms/ContactForm";
import Footer1 from "@/components/layout/Footer1";

export const metadata: Metadata = {
  title: "Contact | Suntrail Tours & Safaris",
  description:
    "Contactez Suntrail Tours & Safaris, agence locale basee a Windhoek, pour preparer votre voyage sur mesure en Afrique australe.",
};

const contactItems = [
  {
    icon: MapPin,
    label: "Adresse",
    content: (
      <>
        64, Schonlein Street
        <br />
        Windhoek, Namibie
      </>
    ),
  },
  {
    icon: Mail,
    label: "E-mail",
    content: <Link href="mailto:info@suntrailts.com">info@suntrailts.com</Link>,
  },
  {
    icon: Phone,
    label: "Telephone",
    content: (
      <>
        <Link href="tel:+264813266654">+(264) 81 326 6654</Link>
        <br />
        <Link href="tel:+264613042280">+(264) 61 304 2280</Link>
      </>
    ),
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    content: (
      <Link href="https://wa.me/264813266654" target="_blank" rel="noopener">
        +(264) 81 326 6654
      </Link>
    ),
  },
];

const trustItems = [
  ["Agence locale depuis plus de 10 ans", "Basee a Windhoek, Namibie"],
  ["Reponse garantie sous 24 heures", "7 jours sur 7"],
  ["Devis 100 % gratuit, sans engagement", "Aucun frais de dossier"],
  [
    "Experts de 6 destinations africaines",
    "Namibie, Botswana, Rwanda, Zimbabwe, Zambie, Mozambique",
  ],
  ["Note 5/5 sur l'ensemble de nos avis", "Itineraires sur mesure"],
];

export default function ContactPage() {
  return (
    <main>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#1B2420] px-6 py-28 text-white md:py-36">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-45"
          style={{
            backgroundImage: "url('/assets/images/breadcrumb/08.webp')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1B2420]/95 via-[#1B2420]/78 to-[#1B2420]/45" />
        <div className="container-x relative z-10 pt-20">
          <div className="mb-6 flex items-center gap-2 text-sm text-white/70">
            <Link href="/" className="transition hover:text-white">
              Accueil
            </Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-[#D49A3A]">Contact</span>
          </div>
          <h1 className="max-w-4xl text-4xl font-bold uppercase leading-tight text-white md:text-6xl">
            Votre voyage sur mesure commence ici
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-white/82 md:text-lg">
            Chaque itineraire commence par une conversation. Racontez-nous vos
            envies, nos experts bases a Windhoek vous guident.
          </p>
        </div>
      </section>

      {/* Form and Info */}
      <section className="bg-[#EFEAE0] py-20 lg:py-28">
        <div className="container-x">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1.55fr)_380px] lg:items-start">
            <ContactForm />

            <aside className="space-y-6">
              <div className="overflow-hidden rounded-xl border border-[#DED8CB] bg-white">
                <div className="bg-[#BA6827] px-6 py-5 text-white">
                  <h3 className="mb-1 text-base font-semibold text-white">
                    Contactez-nous directement
                  </h3>
                  <p className="mb-0 text-xs text-white/75">
                    Disponible 7 jours sur 7
                  </p>
                </div>
                <div>
                  {contactItems.map((item) => (
                    <div
                      key={item.label}
                      className="flex items-start gap-3 border-b border-[#DED8CB] px-5 py-4 last:border-b-0"
                    >
                      <span className="flex h-8 w-8 min-w-8 items-center justify-center rounded-full bg-[#EFEAE0] text-[#BA6827]">
                        <item.icon className="h-4 w-4" />
                      </span>
                      <div className="text-sm leading-6 text-[#5F665E] [&_a]:text-[#BA6827] [&_a]:no-underline hover:[&_a]:underline">
                        <strong className="mb-0.5 block text-[12px] font-semibold uppercase tracking-[0.04em] text-[#1B2420]">
                          {item.label}
                        </strong>
                        {item.content}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="overflow-hidden rounded-xl border border-[#DED8CB] bg-white">
                <div className="border-b border-[#DED8CB] bg-[#F7F3EA] px-6 py-5">
                  <h4 className="mb-0 text-base font-semibold text-[#1B2420]">
                    Pourquoi nous faire confiance ?
                  </h4>
                </div>
                <div>
                  {trustItems.map(([title, text]) => (
                    <div
                      key={title}
                      className="flex items-start gap-3 border-b border-[#DED8CB] px-5 py-4 last:border-b-0"
                    >
                      <span className="flex h-7 w-7 min-w-7 items-center justify-center rounded-full bg-[#EFEAE0] text-[#BA6827]">
                        <CheckCircle2 className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="mb-0 text-sm font-semibold leading-5 text-[#1B2420]">
                          {title}
                        </p>
                        <p className="mb-0 text-xs leading-5 text-[#5F665E]">
                          {text}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </aside>
          </div>
          {/* Map */}
          <div className="max-5xl mx-auto items-center mt-20 rounded-2xl shadow-md">
            <div className="overflow-hidden rounded-xl border border-[#DED8CB] bg-white">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d6196.837546312022!2d17.06485180606609!3d-22.554343967533317!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1c0b1b64785d7599%3A0x4307f0e7e66e1866!2sSuntrail%20Tours%20%26%20Safaris%20%7C%20Agence%20de%20Voyage%20Namibie!5e0!3m2!1sen!2sna!4v1780650198023!5m2!1sen!2sna"
                title="Suntrail Tours - Windhoek, Namibie"
                className="block h-[360px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>

      <Footer1 />
    </main>
  );
}
