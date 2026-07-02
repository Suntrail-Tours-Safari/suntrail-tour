import Footer1 from "@/components/layout/Footer1";
import Image from "next/image";
import Link from "next/link";
import React from "react";

function page() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] overflow-hidden bg-[#1B2420] px-6 py-28 text-white md:py-44">
        <Image
          src="/assets/images/destination/namibia/tour-namibie.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/25" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/75" />
        <div className="container-x relative pt-28 md:pt-96">
          <span>Circuits en autotour</span>
          <h1 className="mt-3 max-w-5xl text-4xl font-bold uppercase text-white md:text-6xl">
            La liberté du self-drive, avec Suntrail à vos côtés
          </h1>
          <p className="mt-6 max-w-4xl text-lg leading-8 text-white">
            Prenez le volant d'un 4x4, suivez un itinéraire détaillé et vivez
            l'Afrique australe à votre rythme, avec lodges réservés, briefing
            personnalisé et assistance francophone.
          </p>
        </div>
      </section>

      {/* Circuits */}
      <section className="py-28">
        <div className="container-x">
          
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#2F6E62] py-20 md:py-28" items-center>
        <div className="container-x pt-28 items-center">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
            <div>
              {/* <span className="text-[#BA6827] font-semibold text-3xl uppercase tracking-wide mb-3">
                  Voyage sur mesure au Botswana
                </span> */}
              <h2 className="text-3xl md:text-4xl lg:text-5xl text-white font-display font-bold mb-6">
                Prêt à imaginer votre prochain circuit ?
              </h2>
              <span className="text-white/80 text-2xl leading-relaxed max-w-6xl mx-auto">
                Confiez-nous vos envies et créons ensemble un itinéraire sur
                mesure en Afrique australe, entre grands espaces, rencontres et
                adresses choisies avec soin.
              </span>
            </div>
            <div>
              <div className="mt-10 flex flex-wrap justify-center gap-4">
                <Link
                  href="#circuits"
                  className="rts-btn btn-primary uppercase"
                >
                  Demander un devis
                </Link>
                <Link
                  href="/contact"
                  className="rts-btn botswana-hero-quote uppercase border border-white/70 bg-transparent text-white hover:border-[#BA6827] hover:bg-transparent"
                >
                  Nous contacter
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
