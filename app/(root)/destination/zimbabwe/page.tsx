import Link from "next/link";
import Image from "next/image";
import Footer1 from "@/components/layout/Footer1";
import { ChevronRight } from "lucide-react";

const info = [
  { label: "Superficie", value: "390 757 km²" },
  { label: "Population", value: "Environ 17 millions" },
  { label: "Animal emblématique", value: "Aigle bateleur" },
  { label: "Territoire protégé", value: "Environ 27%" },
];

const reasons = [
  "Admirer les dunes rouges de Sossusvlei et les paysages du Namib.",
  "Vivre un safari accessible et riche dans le parc national d'Etosha.",
  "Parcourir de grands espaces parfaits pour un autotour ou un circuit guide.",
];

export default function NamibiePage() {
  return (
    <main>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] overflow-hidden bg-[#1B2420] px-6 py-28 text-white md:py-44">
        <Image
          src="/assets/images/breadcrumb/01.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/25" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/75" />
        <div className="container-x relative pt-28 md:pt-96">
          {/* <div className="inline-flex gap-8 items-center pt-10">
               <Link
                 href="/"
                 className="inline-flex items-center gap-1 text-white/75 hover:text-[#BA6827]"
               >
                 Accueil <ChevronRight className="h-6 w-6" />
               </Link>
               <Link
                 href="/destination"
                 className="inline-flex items-center gap-1 text-white/75 hover:text-[#BA6827]"
               >
                 Destinations <ChevronRight className="h-6 w-6" />
               </Link>
               <span className="text-md text-[#BA6827]">Botswana</span>
             </div> */}
          {/* <p className="text-sm font-semibold uppercase tracking-[0.18em] text-white/75">
               Destination
             </p> */}
          <h1 className="mt-3 max-w-5xl text-4xl font-bold uppercase text-white md:text-6xl">
            Le Zimbabwe
            {/* Le Botswana, l'elegance sauvage de l'Afrique australe */}
          </h1>
          <p className="mt-6 max-w-4xl text-lg leading-8 text-white">
            Sossusvlei, Etosha, le Fish River Canyon, la Côte des Squelettes et
            Damaraland — une Afrique spectaculaire, conçue à votre rythme par
            notre équipe basée à Windhoek.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="#circuits" className="rts-btn btn-primary">
              Decouvrir nos circuits
            </Link>
            <Link
              href="/demande-devis"
              className="rts-btn botswana-hero-quote border border-white/70 bg-transparent text-white hover:border-[#BA6827] hover:bg-transparent"
            >
              Demander un devis
            </Link>
          </div>
        </div>
      </section>

      {/* InfoSection */}
      <section className="bg-[#7A4A21]">
        <div className="container-x">
          <div className="relative z-20 -mt-px py-10">
            <div className="mx-auto grid grid-cols-2 divide-x divide-[oklch(1_0_0/0.12)] md:grid-cols-4">
              {info.map((item) => (
                <div key={item.label} className="px-5 py-7 text-center sm:px-8">
                  <span className="text-[11px] md:text-[12px] uppercase text-[#FFF8F1]">
                    {item.label}
                  </span>{" "}
                  <br />
                  <span className="mt-2 font-display md:text-4xl text-[oklch(0.97_0.01_90)] sm:text-3xl">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* About Namibia */}
      <section className="bg-[#FBF9F4] py-20 lg:py-28">
        <div className="container-x grid gap-10 md:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              A propos
            </p>
          </div>
        </div>
      </section>

      {/* Raisons to visit Namibia */}
      <section className="bg-[#EFEAE0] py-20 lg:py-28">
        <div className="container-x">
          <h2 className="text-3xl font-semibold">Raisons de visiter</h2>
        </div>
      </section>

      {/* Sites not to miss */}
      <section className="bg-[#FBF9F4] py-20 lg:py-28">
        <div className="container-x">
          <div>Sites not to miss</div>
        </div>
      </section>

      {/* Uniqueness about Namibia */}
      <section className="bg-[#E3DAC4] py-20 lg:py-28">
        <div className="container-x">
          <div>Uniqueness</div>
        </div>
      </section>

      {/* Circuits phares */}
      <section id="circuits" className="bg-[#FBF9F4] py-20 lg:py-28">
        <div className="container-x">
          <div>Circuits</div>
        </div>
      </section>

      {/*CTA 1 */}
      <section></section>

      {/*Entry conditions */}
      <section className=" bg-[#FBF9F4] py-20 text-white lg:py-28">
        <div className="container-x">
          <div>Entry Conditions</div>
        </div>
      </section>

      {/* Camps & Lodges */}
      <section className="bg-[#E3DAC4] py-20 lg:py-28">
        <div className="container-x">
          <div>Camps & Lodges</div>
        </div>
      </section>

      {/* When to visit Namibia */}
      <section className="bg-[#FBF9F4] py-20 lg:py-28">
        <div className="container-x">
          <div>When to visit Zimbabwe</div>
        </div>
      </section>

      {/* Where is Namibia */}
      <section className="bg-[#E3DAC4] py-20 lg:py-28">
        <div className="container-x">
          <h2>Where is Zimbabwe</h2>
        </div>
      </section>

      {/*Why Namibia with Suntrail */}
      <section className="bg-[#FBF9F4] py-20 lg:py-28">
        <div>Why Zimbabwe with Suntrail</div>
      </section>

      {/* Nmaibia FAQS */}
      <section className="rts-faq-area carcamping rts-section-gapTop bg-[#EFEAE0] py-20 md:py-28">
        <div className="container">FAQS</div>
      </section>

      {/* CTA 2 */}
      <section className="bg-[#7A4A21] py-20 md:py-28" items-center>
        <div className="container-x pt-28 items-center">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
            <div>
              {/* <span className="text-[#BA6827] font-semibold text-3xl uppercase tracking-wide mb-3">
                  Voyage sur mesure au Botswana
                </span> */}
              <h2 className="text-3xl md:text-4xl lg:text-5xl text-white font-display font-bold mb-6">
                Prêt à découvrir le Zimbabwe <br />
                autrement ?
              </h2>
              <span className="text-white/80 text-2xl leading-relaxed max-w-6xl mx-auto">
                Confiez-nous votre projet et créons ensemble un voyage sur
                mesure au cœur des déserts namibiens. Dans l'émotion, le confort
                et l'authenticité — notre équipe basée à Windhoek vous répond
                sous 24 heures.
              </span>
            </div>
            <div>
              <div className="mt-10 flex flex-wrap justify-center gap-4">
                <Link href="#circuits" className="rts-btn btn-primary">
                  Découvrir nos circuits
                </Link>
                <Link
                  href="/demande-devis"
                  className="rts-btn botswana-hero-quote border border-white/70 bg-transparent text-white hover:border-[#BA6827] hover:bg-transparent"
                >
                  Demander un devis
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/*Footer */}
      <Footer1 />
    </main>
  );
}
