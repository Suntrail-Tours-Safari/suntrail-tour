import { FeuileDeRoute } from "@/components/layout/FeuileDeRoute";
import Footer1 from "@/components/layout/Footer1";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { operationWays } from "@/data";
import {
  BadgeCheck,
  CheckCircle2,
  Globe2,
  HeartHandshake,
  Leaf,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const heroBadges = ["Durabilite", "Communautes locales", "Faune sauvage"];

const pillarIcons = [Leaf, HeartHandshake, ShieldCheck];

const proofPoints = [
  {
    label: "NTB",
    value: "TSO00410",
    text: "Immatriculation officielle Namibia Tourism Board",
  },
  {
    label: "Travelife",
    value: "Partner",
    text: "Referentiel international du tourisme responsable",
  },
];

const ctaHighlights = [
  "Itineraires sur mesure",
  "Conseils depuis Windhoek",
  "Partenaires selectionnes",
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
              <MapPin className="h-4 w-4" />A propos
            </span>
            <h1 className="mt-6 max-w-4xl text-4xl font-bold uppercase leading-[1.05] text-white md:text-6xl lg:text-7xl">
              Voyager mieux, depuis le terrain
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-white/85 md:text-xl">
              Chez Suntrail Tours &amp; Safaris, la durabilite n'est pas une
              certification a afficher. C'est le socle de chaque voyage que nous
              concevons a travers l'Afrique australe.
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

      {/* About & Mission Section */}
      <section className="bg-[#FBF9F4] py-24 md:py-32">
        <div className="container-x">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <div className="">
              <span className="mb-4 inline-flex text-md font-semibold uppercase tracking-[0.24em] text-[#BA6827]">
                Notre approche
              </span>
              <h2 className="text-3xl font-bold uppercase leading-tight text-[#173A33] md:text-5xl">
                Une agence locale engagee pour un tourisme utile
              </h2>
              <div className="mt-8 space-y-5 text-base leading-8 text-[#4F5D58] md:text-lg">
                <p>
                  Fondee a Windhoek et immatriculee au Namibia Tourism Board,
                  Suntrail Tours &amp; Safaris est un operateur francophone de
                  premier plan en Afrique australe. Notre engagement pour la
                  durabilite est formalise par notre statut de Partenaire
                  Travelife.
                </p>
                <p>
                  Ce statut ne se limite pas a une case a cocher. Il structure
                  notre facon de selectionner nos partenaires, de former notre
                  equipe et de concevoir chaque itineraire pour qu'il contribue
                  positivement aux territoires qu'il traverse.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                {[
                  "Eco-responsable",
                  "Communautes d'abord",
                  "Ethique faune sauvage",
                ].map((item) => (
                  <span
                    key={item}
                    className="border border-[#173A33]/15 bg-white px-4 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-[#173A33] shadow-sm"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative overflow-hidden bg-[#10231F] p-8 text-white shadow-2xl shadow-[#10231F]/15 md:p-10">
              <div className="absolute right-0 top-0 h-28 w-28 border-l border-b border-white/10" />
              <span className="mb-6 inline-flex text-md font-semibold uppercase tracking-[0.24em] text-[#F0C36A]">
                Notre mission
              </span>
              <p className="border-l-4 border-[#F0C36A] pl-6 text-2xl font-semibold leading-snug md:text-3xl">
                Suntrail Tours &amp; Safaris s'engage a offrir des experiences
                de voyage authentiques qui respectent l'environnement naturel,
                celebrent les cultures locales et contribuent au bien-etre des
                communautes d'accueil.
              </p>
              <p className="mt-8 text-sm uppercase tracking-[0.18em] text-white/55">
                Declaration de durabilite Suntrail Tours &amp; Safaris - 2026
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="bg-white py-24 md:py-32">
        <div className="container-x">
          <div className="mb-12 max-w-4xl">
            <span className="mb-4 inline-flex text-sm font-semibold uppercase tracking-[0.24em] text-[#BA6827]">
              Notre facon d'operer
            </span>
            <h2 className="text-3xl font-bold uppercase leading-tight text-[#173A33] md:text-5xl">
              Trois piliers du voyage responsable
            </h2>
            <p className="mt-5 text-lg leading-8 text-[#5F6A66]">
              Chaque decision operationnelle chez Suntrail est evaluee a travers
              ces trois prismes, du choix d'un partenaire d'hebergement a la
              conception d'un itineraire.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {operationWays.map((way, idx) => {
              const PillarIcon = pillarIcons[idx] ?? Leaf;

              return (
                <Card
                  key={way.id}
                  className="group relative overflow-hidden rounded-sm border-black/10 bg-[#FBF9F4] p-0 shadow-none transition-all duration-300 hover:-translate-y-1 hover:border-[#BA6827]/40 hover:bg-white hover:shadow-xl hover:shadow-black/10"
                >
                  <span className="absolute right-6 top-6 text-5xl font-bold text-[#173A33]/10">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <CardHeader className="p-7 pb-4">
                    <div className="mb-8 flex h-16 w-16 items-center justify-center bg-[#173A33] text-[#F0C36A] transition-colors duration-300 group-hover:bg-[#BA6827] group-hover:text-white">
                      <PillarIcon className="h-8 w-8" />
                    </div>
                    <h4 className="pr-10 text-xl font-bold uppercase leading-snug text-[#173A33]">
                      {way.title}
                    </h4>
                  </CardHeader>
                  <CardContent className="px-7 pb-7 pt-0">
                    <p className="leading-7 text-[#5F6A66]">{way.text}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Notre feuille de route */}
      <section className="bg-[#F7F3EA] py-20 md:py-28">
        <div className="container-x">
          <div className="mb-6 grid grid-cols-1 gap-8 border-b border-[#173A33]/10 pb-10 lg:grid-cols-[0.78fr_1.22fr] lg:items-end">
            <div>
              <span className="mb-4 inline-flex text-sm font-semibold uppercase tracking-[0.24em] text-[#BA6827]">
                Notre vision
              </span>
              <h2 className="max-w-3xl text-3xl font-bold uppercase leading-tight text-[#173A33] md:text-5xl">
                Notre feuille de route pour la durabilite
              </h2>
            </div>
            <p className="max-w-3xl text-lg leading-8 text-[#5F6A66] lg:ml-auto">
              Des engagements concrets, dates et publics, parce qu'une
              declaration de durabilite sans calendrier n'est qu'un voeu pieux.
              Chaque etape rend notre impact plus mesurable, plus local et plus
              transparent.
            </p>
          </div>
          <FeuileDeRoute />
        </div>
      </section>

      {/* Certification Band */}
      <section className="bg-white py-20 md:py-28">
        <div className="container-x">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <span className="mb-4 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.22em] text-[#F0C36A]">
                <BadgeCheck className="h-5 w-5" />
                Certification
              </span>
              <h2 className="max-w-3xl text-3xl font-bold uppercase leading-tight  md:text-5xl">
                Partenaire Travelife certifie
              </h2>
              <p className="mt-6 max-w-4xl text-lg leading-8  md:text-xl">
                Travelife est le referentiel international de durabilite pour
                les agences de voyage. Notre certification garantit que nos
                pratiques operationnelles, nos partenariats et notre politique
                d'achat repondent a des criteres stricts d'impact
                environnemental et social.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {proofPoints.map((point) => (
                <div
                  key={point.label}
                  className="border border-gray-300 p-6 backdrop-blur-sm"
                >
                  <div className="mb-5 flex items-center justify-between gap-4">
                    <Globe2 className="h-8 w-8 text-[#F0C36A]" />
                    <span className="text-sm font-semibold uppercase tracking-[0.18em] ">
                      {point.label}
                    </span>
                  </div>
                  <h6 className="text-2xl font-bold uppercase">
                    {point.value}
                  </h6>
                  <p className="mt-2 leading-7 ">{point.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative overflow-hidden bg-[#2F6E62] py-20 text-white md:py-28">
        <Image
          src="/assets/images/cta/sorris-sorris.jpg"
          alt="Paysage mineral de Namibie au coucher du soleil"
          fill
          sizes="100vw"
          className="object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#07110F]/95 via-[#10231F]/88 to-[#2F6E62]/70" />
        <div className="container-x relative">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <span className="mb-5 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.22em] text-[#F0C36A]">
                Voyage responsable
              </span>
              <h2 className="max-w-4xl text-3xl font-bold uppercase leading-tight text-white md:text-5xl">
                Construisons un voyage qui a du sens, pas seulement un
                itineraire
              </h2>
              <p className="mt-6 max-w-3xl text-lg leading-8 text-white/82 md:text-xl">
                Parlez-nous de vos envies, de votre rythme et de vos valeurs.
                Notre equipe locale vous aide a imaginer une aventure
                authentique, respectueuse des lieux traverses et vraiment
                adaptee a votre facon de voyager.
              </p>
            </div>
            <div>
              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <Link
                  href="/demande-devis"
                  className="rts-btn btn-primary uppercase"
                >
                  Demander un devis
                </Link>
                <Link
                  href="/contact"
                  className="rts-btn botswana-hero-quote uppercase border border-white/70 bg-transparent text-white hover:border-[#BA6827] hover:bg-transparent"
                >
                  Nous Contacter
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
