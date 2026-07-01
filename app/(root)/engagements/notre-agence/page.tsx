import Footer1 from "@/components/layout/Footer1";
import LogoPartners from "@/components/layout/LogoPartners";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { services, whyUs } from "@/data";
import { Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

function page() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] overflow-hidden bg-[#1B2420] px-6 py-28 text-white md:py-44">
        <Image
          src="/assets/images/about/05.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/25" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/75" />
        <div className="container-x relative pt-28 md:pt-96">
          <span>Notre agence</span>
          <h1 className="mt-3 max-w-5xl text-4xl font-bold uppercase text-white md:text-6xl">
            Une agence locale pour des voyages sans distance avec le terrain
          </h1>
          <p className="mt-6 max-w-4xl text-lg leading-8 text-white">
            De la première idée au suivi sur place, Suntrail coordonne
            itinéraires, hébergements, guides, transferts et assistance pour des
            voyages réalistes, fluides et personnalisés.
          </p>
        </div>
      </section>

      {/* Section 2 */}
      <section className="py-28">
        <div className="container-x">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <span>Notre histoire</span>
              <h2>Le voyagiste francophone de premier plan en Namibie</h2>
              <p>
                Suntrail Tours &amp; Safaris est une agence locale fondée et
                opérée depuis Windhoek, Namibie, spécialisée dans les voyages
                sur mesure en Afrique australe. Notre base namibienne n'est pas
                un détail — c'est notre avantage fondamental. Nous connaissons
                les routes, les camps, les saisons et les gens, parce que nous y
                vivons.
              </p>
              <p>
                Des années d'expérience de terrain nous ont permis de constituer
                un réseau de partenaires rigoureusement sélectionnés — des
                lodges aux guides, en passant par les opérateurs d'activités —
                pour offrir à nos voyageurs une expérience d'une cohérence
                irréprochable, du premier contact jusqu'au retour à l'aéroport.
              </p>
              <p>
                Notre positionnement est clair : nous sommes un opérateur de
                niche, francophone, spécialisé dans l'Afrique australe. Pas une
                agence généraliste, pas un comparateur en ligne. Une équipe qui
                connaît son territoire par cœur et qui met cette connaissance au
                service de chaque voyage.
              </p>
              <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <Link
                  href="/demande-devis"
                  className="inline-flex items-center justify-center rts-btn btn-primary"
                >
                  Planifier mon voyage
                </Link>

                <Link
                  href="tel:+26771234567"
                  className="!inline-flex items-center justify-center gap-2 whitespace-nowrap rts-btn !border !border-[#BA6827] !bg-transparent !text-[#BA6827] leading-none hover:!bg-[#BA6827] hover:!text-[#BA6827]"
                >
                  <Phone className="h-6 w-6 shrink-0" />
                  <span className="leading-none">(+267) 71 234 567</span>
                </Link>
              </div>
            </div>
            <div className="">
              <div>
                <strong>Voyagiste francophone de premier plan</strong>
                <p>
                  Suntrail Tours est le voyagiste francophone de référence en
                  Namibie, couvrant les meilleures expériences de safari et
                  d'hébergement dans toute l'Afrique australe.
                </p>
              </div>
              <div>
                <h4>Reconnu par</h4>
                <div className="">
                  <span>Namibia Tourism Board</span>
                  <span className="">NTB TSO00410</span>
                </div>
                <div className="">
                  <span>Travelife</span>
                  <span className="">Partenaire 2026</span>
                </div>
                <div className="accred-item">
                  <span>Le Petit Futé</span>
                  <span className="">Recommandé</span>
                </div>
                <div className="accred-item">
                  <span>TripAdvisor</span>
                  <span className="">Top classé</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3 */}
      <section className="py-28">
        <div className="container-x">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="stat-item">
              <strong>100%</strong>
              <br />
              <span>Francophone — équipe et documentation</span>
            </div>
            <div className="stat-item">
              <strong>24h/24</strong>
              <br />
              <span>Assistance terrain disponible</span>
            </div>
            <div className="stat-item">
              <strong>6</strong> <br />
              <span>Destinations couvertes en Afrique australe</span>
            </div>
            <div className="stat-item">
              <strong>Windhoek</strong> <br />
              <span>Siège opérationnel — Namibie</span>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3 */}
      <section className="py-28">
        <div className="container-x">
          <div>
            <span>Nos services</span>
            <h2>Ce que nous faisons mieux que quiconque</h2>
            <p>
              Nous sommes spécialisés dans six domaines où notre ancrage local
              fait toute la différence.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, idx) => {
              // const ServiceIcon = service.icon as React.ElementType;

              return (
                <Card key={idx}>
                  <CardHeader>
                    <div className="">{/* <ServiceIcon className="" /> */}</div>
                    <h3>{service.title}</h3>
                  </CardHeader>
                  <CardContent>
                    <p>{service.text}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-28">
        <div className="container-x">
          <div className="mb-12">
            <span>Ce qui nous distingue</span>
            <h2>Pourquoi choisir Suntrail</h2>
            <p>
              Nous ne sommes pas une agence parmi d'autres. Voici ce qui rend
              notre approche fondamentalement différente.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 md:gap-10 gap-4">
            {whyUs.map((item, idx) => (
              <div key={idx} className="border-t border-t-2 py-6">
                <h5>{item.title}</h5>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partenaires */}
      <section className="py-28">
        <div className="container-x">
          <div className="max-w-4xl mx-auto items-center text-center">
            <span>Nos partenaires & accréditations</span>
            <h2>Un réseau de confiance bâti sur le terrain</h2>
          </div>
        </div>

        {/* Logos des partenaires & accréditations */}
        <div className="container-x">
          <LogoPartners />
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#2F6E62] py-20 md:py-28" items-center>
        <div className="container-x  items-center">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-10 items-center">
            <div>
              <div className="mb-6">
                <span className="mb-4 inline-flex text-sm font-semibold uppercase tracking-[0.22em] text-[#F0C36A]">
                  Voyage sur mesure
                </span>
                <h2 className="text-3xl md:text-4xl lg:text-5xl text-white font-display font-bold mb-6">
                  Contactez notre équipe à Windhoek
                </h2>
                <span className="text-white/80 text-2xl leading-relaxed max-w-6xl mx-auto">
                  Notre bureau est ouvert du lundi au vendredi. Pour les
                  urgences terrain, notre numéro mobile est disponible 24h/24
                  pendant votre voyage.
                </span>
              </div>
              <Link
                href="/demande-devis"
                className="rts-btn btn-primary uppercase"
              >
                Demander un devis
              </Link>
            </div>
            <div>
              <div className="mt-10 grid grid-cols-2 gap-4">
                {/* Téléphone bureau */}
                <div>
                  <span className="text-xl font-semibold uppercase tracking-[0.22em] text-[#F0C36A]">
                    Téléphone bureau
                  </span>
                  <br />
                  <Link
                    href="tel:+264613042280"
                    className="text-white hover:text-[#F0C36A]"
                    target="_blank"
                  >
                    +(264) 61 304 2280
                  </Link>
                </div>

                {/* WhatsApp */}
                <div>
                  <span className="text-xl font-semibold uppercase tracking-[0.22em] text-[#F0C36A]">
                    WhatsApp
                  </span>
                  <br />
                  <Link
                    href="https://wa.me/264813266654"
                    className="text-white hover:text-[#F0C36A]"
                    target="_blank"
                  >
                    +(264) 81 326 6654
                  </Link>
                </div>

                {/* Email */}
                <div>
                  <span className="text-xl font-semibold uppercase tracking-[0.22em] text-[#F0C36A]">
                    Email
                  </span>
                  <br />
                  <Link
                    href="mailto:info@suntrailts.com"
                    className="text-white hover:text-[#F0C36A]"
                    target="_blank"
                  >
                    info@suntrailts.com
                  </Link>
                </div>

                {/* Adresse */}
                <div>
                  <span className="text-xl font-semibold uppercase tracking-[0.22em] text-[#F0C36A]">
                    Adresse
                  </span>
                  <br />
                  <Link
                    href="https://www.google.com/maps/place/Suntrail+Tours+%26+Safaris+%7C+Agence+de+Voyage+Namibie/@-22.555361,17.064307,17z/data=!3m1!4b1!4m6!3m5!1s0x1c0b1b64785d7599:0x4307f0e7e66e1866!8m2!3d-22.555366!4d17.0668819!16s%2Fg%2F11h4f_ld15?entry=ttu&g_ep=EgoyMDI2MDYyOC4wIKXMDSoASAFQAw%3D%3D"
                    className="text-white hover:text-[#F0C36A]"
                    target="_blank"
                  >
                    64, Schonlein Street, Windhoek, Namibie
                  </Link>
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
