import Footer1 from "@/components/layout/Footer1";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { feuilleDeRoute, operationWays } from "@/data";
import Image from "next/image";
import React from "react";

function page() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] overflow-hidden bg-[#1B2420] px-6 py-28 text-white md:py-44">
        <Image
          src="/assets/images/about/01.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/25" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/75" />
        <div className="container-x relative pt-28 md:pt-96">
          <span>À propos</span>
          <h1 className="mt-3 max-w-5xl text-4xl font-bold uppercase text-white md:text-6xl">
            Suntrail Tours & Safaris, l'Afrique depuis le terrain
          </h1>
          <p className="mt-6 max-w-4xl text-lg leading-8 text-white">
            Chez Suntrail Tours & Safaris, la durabilité n'est pas une
            certification à afficher. C'est le socle de chaque voyage que nous
            concevons à travers l'Afrique australe.
          </p>
        </div>
      </section>

      {/* About & Mission Section */}
      <section className="py-28">
        <div className="container-x">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="">
              <span className="mb-4 inline-flex text-md font-semibold uppercase tracking-[0.24em] text-[#BA6827]">
                Notre mission
              </span>
              <div>
                <p className="border-l-4 border-[#BA6827] pl-6  italic leading-8 text-[#1F4D44]">
                  « Suntrail Tours &amp; Safaris s'engage à offrir des
                  expériences de voyage authentiques qui respectent et
                  préservent l'environnement naturel, célèbrent les cultures
                  locales et contribuent de manière significative au bien-être
                  des communautés d'accueil. »
                </p>
              </div>
              <p className="source">
                — Déclaration de durabilité Suntrail Tours &amp; Safaris · 2026
              </p>
            </div>

            <div className="reveal">
              <p>
                Fondée à Windhoek, immatriculée au Namibia Tourism Board (NTB :
                TSO00410), Suntrail Tours &amp; Safaris est un opérateur
                francophone de premier plan en Afrique australe. Notre
                engagement pour la durabilité est formalisé par notre statut de
                Partenaire Travelife — un référentiel international reconnu pour
                les agences de voyage responsables.
              </p>
              <p>
                Ce statut ne se limite pas à une case à cocher. Il structure
                notre façon de sélectionner nos partenaires, de former notre
                équipe et de concevoir chaque itinéraire pour qu'il contribue
                positivement aux territoires qu'il traverse.
              </p>
              <p>
                Éco-responsable · Communautés d'abord · Éthique faune sauvage
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-28">
        <div className="container-x">
          <div className="mb-12 ">
            <span>Notre façon d'opérer</span>
            <h2>Trois piliers du voyage responsable</h2>
            <p className="max-w-4xl">
              Chaque décision opérationnelle chez Suntrail est évaluée à travers
              ces trois prismes — du choix d'un partenaire d'hébergement à la
              conception d'un itinéraire.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {operationWays.map((way, idx) => (
              <Card key={idx}>
                {/* Number indicator */}
                <div className="absolute top-4 right-4">
                  <span className="">{String(idx + 1).padStart(2, "0")}</span>
                </div>
                <CardHeader>
                  <h4>{way.title}</h4>
                </CardHeader>
                <CardContent className="pt-0">
                  <p>{way.text}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Notre feuille de route */}
      <section className="py-28">
        <div className="container-x">
          <div className="mb-12 ">
            <span>Notre Vision</span>
            <h2>Notre feuille de route pour la durabilité</h2>
            <p className="max-w-4xl">
              Des engagements concrets, datés, et publics — parce qu'une
              déclaration de durabilité sans calendrier n'est qu'un vœu pieux.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {feuilleDeRoute.map((route, idx) => (
              <div key={idx} className="border border-gray-300 rounded-lg p-4">
                <span className="text-lg font-bold">{route.tag}</span>
                <h4>{route.title}</h4>
                <p>{route.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certification Band */}

      <section className="bg-[#2F6E62] py-20 md:py-28" items-center>
        <div className="container-x  items-center">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-10 items-center">
            <div>
              <div className="mb-6">
                {/* <span className="mb-4 inline-flex text-sm font-semibold uppercase tracking-[0.22em] text-[#F0C36A]">
                  Voyage sur mesure
                </span> */}
                <h2 className="text-3xl md:text-4xl lg:text-5xl text-white font-display font-bold mb-6">
                  Partenaire Travelife certifié
                </h2>
                <span className="text-white/80 text-2xl leading-relaxed max-w-6xl mx-auto">
                  Travelife est le référentiel international de durabilité pour
                  les agences de voyage. Notre certification garantit que nos
                  pratiques opérationnelles, nos partenariats et notre politique
                  d'achat répondent à des critères stricts d'impact
                  environnemental et social.{" "}
                </span>
              </div>
            </div>
            <div className="">
              <div className="mt-10 grid grid-cols-1 gap-4">
                {/* Namibia Tourism Board */}
                <div>
                  <h6>NTB : TSO00410</h6>
                  <p>Immatriculation Namibia Tourism Board</p>
                </div>

                {/* Travelife */}
                <div>
                  <h6>Travelife Partner</h6>
                  <p>Certification active · 2026</p>
                </div>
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
