import Footer1 from "@/components/layout/Footer1";
import { guides, valeurs } from "@/data";
import {
  Award,
  Binoculars,
  CheckCircle2,
  CircleCheck,
  Compass,
  Globe2,
  HeartHandshake,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  UsersRound,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const heroBadges = [
  "Equipe francophone",
  "Basee a Windhoek",
  "Experts terrain",
];

const valueIcons = [Binoculars, HeartHandshake, ShieldCheck, Sparkles];

const contactCards = [
  {
    icon: Phone,
    title: "Par telephone",
    text: "Notre equipe est joignable du lundi au vendredi. Pendant votre voyage, un numero mobile reste disponible pour les urgences terrain.",
    links: [
      {
        label: "+(264) 61 304 2280",
        href: "tel:+264613042280",
        meta: "Bureau",
      },
      {
        label: "+(264) 81 326 6654",
        href: "https://wa.me/264813266654",
        meta: "WhatsApp",
        external: true,
      },
    ],
  },
  {
    icon: Mail,
    title: "Par email",
    text: "Pour une demande de devis, un voyage en cours ou une question precise, un conseiller vous repond sous 24 a 48 heures ouvrees.",
    links: [
      {
        label: "info@suntrailts.com",
        href: "mailto:info@suntrailts.com",
        meta: "Demandes generales & devis",
      },
    ],
  },
  {
    icon: Globe2,
    title: "En ligne",
    text: "Le formulaire de devis nous donne les bonnes informations pour preparer une premiere proposition claire et realiste.",
    links: [
      {
        label: "Formulaire de devis",
        href: "/demande-devis",
        meta: "Reponse sous 48h",
      },
    ],
  },
];

const processSteps = [
  {
    title: "Ecoute",
    text: "Nous clarifions votre rythme, vos envies, vos contraintes et les experiences qui comptent vraiment.",
  },
  {
    title: "Conception",
    text: "Un conseiller construit l'itineraire avec les distances, les saisons et les partenaires les plus adaptes.",
  },
  {
    title: "Suivi",
    text: "Avant et pendant le voyage, vous gardez un contact direct avec une equipe qui connait votre dossier.",
  },
  {
    title: "Terrain",
    text: "Guides, lodges et logisticiens locaux coordonnent l'experience pour qu'elle reste fluide sur place.",
  },
];

function page() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[88vh] overflow-hidden bg-[#13231F] px-6 py-28 text-white md:py-44">
        <Image
          src="/assets/images/about/01.webp"
          alt="Paysage d'Afrique australe au lever du jour"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#07110F]/95 via-[#07110F]/70 to-[#07110F]/20" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-[#07110F]/90" />
        <div className="container-x relative flex min-h-[70vh] items-end pb-4 pt-32 md:pt-60">
          <div className="max-w-5xl">
            <span className="inline-flex items-center gap-2 border-l-2 border-[#F0C36A] bg-white/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.28em] text-[#F0C36A] backdrop-blur-sm">
              <UsersRound className="h-4 w-4" />
              Notre equipe
            </span>
            <h1 className="mt-6 max-w-4xl text-4xl font-bold uppercase leading-[1.05] text-white md:text-6xl lg:text-7xl">
              Des specialistes passionnes par l'Afrique australe
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-white/85 md:text-xl">
              Conseillers, guides et partenaires locaux travaillent ensemble
              pour transformer vos envies en itineraires precis, humains et
              adaptes a votre maniere de voyager.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              {heroBadges.map((badge) => (
                <span
                  key={badge}
                  className="inline-flex items-center gap-2 border border-white/20 bg-white/10 px-4 py-3 text-sm font-medium text-white/90 backdrop-blur-sm md:text-base"
                >
                  <CheckCircle2 className="h-4 w-4 text-[#F0C36A]" />
                  {badge}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Info about team */}
      <section className="bg-[#FBF9F4] py-24 md:py-32">
        <div className="container-x">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <div className=" ">
              <span className="mb-4 inline-flex text-md font-semibold uppercase tracking-[0.24em] text-[#BA6827]">
                Ce qui nous unit
              </span>
              <h2 className="text-3xl font-bold uppercase leading-tight text-[#173A33] md:text-5xl">
                Une équipe locale, francophone, passionnée
              </h2>
              <div className="mt-8 space-y-5 text-base leading-8 text-[#4F5D58] md:text-lg">
                <p>
                  Suntrail Tours &amp; Safaris est une petite équipe à taille
                  humaine — et c'est délibéré. Nous refusons de grossir au point
                  de perdre ce qui fait notre force : la connaissance directe du
                  terrain, la réactivité et le fait que chaque voyageur est
                  suivi par une personne qui connaît son dossier par cœur.
                </p>
                <p>
                  Notre équipe réunit des profils complémentaires — conseillers
                  voyages bilingues, guides naturalistes, logisticiens terrain,
                  spécialistes de la faune sauvage — tous basés en Namibie ou
                  opérant régulièrement sur nos destinations. Zéro
                  sous-traitance cachée, zéro centre d'appels délocalisé.
                </p>
              </div>
            </div>

            <div className="relative overflow-hidden bg-[#10231F] p-8 py-18 text-white shadow-2xl shadow-[#10231F]/15 md:p-10">
              <div className="absolute right-0 top-0 h-28 w-28 border-l border-b border-white/10" />
              <p className="border-l-4 border-[#F0C36A] pl-6 text-2xl font-semibold leading-snug md:text-3xl">
                « Nous offrons une expérience de voyage unique, grâce à une
                connaissance directe des gens, des villes, des villages, des
                traditions locales, des hôtels et des restaurants. C'est le
                résultat d'années passées à traverser l'Afrique australe. »
              </p>
              <p className="mt-8 text-sm uppercase tracking-[0.18em] text-white">
                Suntrail Tours &amp; Safaris - 2026
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Guide Section */}
      <section className="bg-white py-20 md:py-28">
        <div className="container-x">
          <div className="mb-12 grid grid-cols-1 gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
            <div>
              <span className="mb-4 inline-flex text-sm font-semibold uppercase tracking-[0.24em] text-[#BA6827]">
                Nos guides partenaires
              </span>
              <h2 className="text-3xl font-bold uppercase leading-tight text-[#173A33] md:text-5xl">
                Des experts du terrain a vos cotes
              </h2>
            </div>
            <p className="max-w-3xl text-lg leading-8 text-[#5F6A66] lg:ml-auto">
              Chaque guide que nous recommandons a ete rencontre, evalue et
              retravaille avec nous sur le terrain. Ce sont des partenaires de
              confiance, pas des noms sur une liste.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-2 md:grid-cols-4">
            {guides.map((guide, idx) => (
              <article
                key={guide.id}
                className="group relative min-h-[360px] overflow-hidden border border-black/10 bg-[#F7F3EA] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#BA6827]/40 hover:bg-white hover:shadow-2xl hover:shadow-[#173A33]/10"
              >
                <span className="absolute right-5 top-4 text-6xl font-bold text-[#173A33]/8">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <div className="mb-8 flex h-14 w-14 items-center justify-center bg-[#173A33] text-[#F0C36A] transition-colors duration-300 group-hover:bg-[#BA6827] group-hover:text-white">
                  <Compass className="h-7 w-7" />
                </div>
                <h3 className="pr-10 text-xl font-bold uppercase leading-snug text-[#173A33]">
                  {guide.title}
                </h3>
                <div className="mt-6 flex flex-wrap gap-3">
                  {guide.locations.map((location) => (
                    <span
                      key={location}
                      className="text-sm items-center font-semibold uppercase tracking-[0.12em] text-[#173A33]"
                    >
                      {location}
                    </span>
                  ))}
                </div>
                <p className="mt-5 leading-7 text-[#5F6A66]">{guide.text}</p>

                <div className="absolute bottom-0 left-0 h-1 w-0 bg-[#BA6827] transition-all duration-300 group-hover:w-full" />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-[#E3DAC4] py-20 md:py-28">
        <div className="container-x">
          <div className="mb-12 grid grid-cols-1 gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:items-end">
            <div>
              <span className="mb-4 inline-flex text-sm font-semibold uppercase tracking-[0.24em] text-[#BA6827]">
                Ce qui nous rassemble
              </span>
              <h2 className="text-3xl font-bold uppercase leading-tight text-[#173A33] md:text-5xl">
                Nos valeurs d'equipe
              </h2>
            </div>
            <p className="max-w-3xl text-lg leading-8 text-[#5F6A66] lg:ml-auto">
              Quatre convictions qui guident notre facon de travailler ensemble
              et de servir nos voyageurs.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-px border border-black/10 bg-black/10 md:grid-cols-2 xl:grid-cols-4">
            {valeurs.map((value, idx) => {
              const ValueIcon = valueIcons[idx] ?? Award;

              return (
                <article key={value.id} className="bg-white p-6 md:p-8">
                  <ValueIcon className="h-8 w-8 text-[#BA6827]" />
                  <h3 className="mt-6 text-xl font-bold uppercase leading-snug text-[#173A33]">
                    {value.title}
                  </h3>
                  <p className="mt-4 leading-7 text-[#5F6A66]">{value.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Parler a notre equipe */}
      <section className="bg-[#F7F3EA] py-20 md:py-28">
        <div className="container-x">
          <div className="mb-12 grid grid-cols-1 gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
            <div>
              <span className="mb-4 inline-flex text-sm font-semibold uppercase tracking-[0.24em] text-[#BA6827]">
                Parler a notre equipe
              </span>
              <h2 className="text-3xl font-bold uppercase leading-tight text-[#173A33] md:text-5xl">
                Un interlocuteur dedie, joignable directement
              </h2>
            </div>
            <p className="max-w-3xl text-lg leading-8 text-[#5F6A66] lg:ml-auto">
              Pas de formulaire anonyme, pas de centre d'appels. Quand vous nous
              ecrivez, c'est un membre de notre equipe a Windhoek qui vous
              repond, avec le contexte de votre destination et de votre projet.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            {contactCards.map((card) => {
              const ContactIcon = card.icon;

              return (
                <article
                  key={card.title}
                  className="flex min-h-[360px] flex-col justify-between border border-black/10 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#BA6827]/40 hover:shadow-2xl hover:shadow-[#173A33]/10 md:p-8"
                >
                  <div>
                    <div className="mb-7 flex h-14 w-14 items-center justify-center bg-[#173A33] text-[#F0C36A]">
                      <ContactIcon className="h-7 w-7" />
                    </div>
                    <h3 className="text-xl font-bold uppercase leading-snug text-[#173A33]">
                      {card.title}
                    </h3>
                    <p className="mt-4 leading-7 text-[#5F6A66]">{card.text}</p>
                  </div>
                  <div className="mt-8 grid gap-3 border-t border-black/10 pt-5">
                    {card.links.map((item) => (
                      <div key={item.href}>
                        <Link
                          href={item.href}
                          target={item.external ? "_blank" : undefined}
                          className="font-bold text-[#173A33] transition-colors hover:text-[#BA6827]"
                        >
                          {item.label}
                        </Link>
                        <span className="mt-1 block text-xs font-semibold uppercase tracking-[0.14em] text-[#BA6827]">
                          {item.meta}
                        </span>
                      </div>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-8 grid grid-cols-1 gap-px border border-black/10 bg-black/10 md:grid-cols-4">
            {processSteps.map((step, idx) => (
              <div key={step.title} className="bg-white p-6">
                <span className="text-sm font-bold uppercase tracking-[0.18em] text-[#BA6827]">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-lg font-bold uppercase text-[#173A33]">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-[#5F6A66]">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* CTA */}
      <section className="bg-[#2F6E62] py-20 md:py-28">
        <div className="container-x">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-[minmax(0,1.2fr)_auto] md:items-center">
            <div className="max-w-4xl">
              <span className="mb-4 inline-flex text-sm font-semibold uppercase tracking-[0.22em] text-[#F0C36A]">
                Parlez a un conseiller
              </span>
              <h2 className="mb-6 font-display text-3xl font-bold text-white md:text-4xl lg:text-5xl">
                Construisons votre voyage avec une equipe qui connait le
                terrain.
              </h2>
              <span className="text-white/70 text-2xl leading-relaxed max-w-6xl mx-auto">
                Echangez directement avec notre equipe a Windhoek. Nous affinons
                vos envies, vos dates et votre budget pour vous proposer un
                itineraire coherent, realiste et adapte a votre maniere de
                voyager.
              </span>
            </div>
            <div>
              <div className="flex flex-wrap gap-4 md:justify-end">
                <Link
                  href="/demande-devis"
                  className="rts-btn btn-primary uppercase"
                >
                  Demander un devis
                </Link>
                <Link
                  href="/inspirations"
                  className="rts-btn botswana-hero-quote uppercase border border-white/70 bg-transparent text-white hover:border-[#BA6827] hover:bg-transparent"
                >
                  Voir les inspirations
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/*Footer*/}
      <Footer1 />
    </>
  );
}

export default page;
