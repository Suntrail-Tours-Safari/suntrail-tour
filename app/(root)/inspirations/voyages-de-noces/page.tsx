import Footer1 from "@/components/layout/Footer1";
import Image from "next/image";
import React from "react";

function page() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] overflow-hidden bg-[#1B2420] px-6 py-28 text-white md:py-44">
        <Image
          src="/assets/images/destination/mozambique/bazaruto.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/25" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/75" />
        <div className="container-x relative pt-28 md:pt-96">
          <span>Voyages de noces</span>
          <h1 className="mt-3 max-w-5xl text-4xl font-bold uppercase text-white md:text-6xl">
            Une lune de miel entre brousse, désert et océan
          </h1>
          <p className="mt-6 max-w-4xl text-lg leading-8 text-white">
            Associez safaris privés, lodges romantiques, dunes dorées et plages de l'océan Indien pour un voyage de noces élégant, fluide et entièrement sur mesure.
          </p>
        </div>
      </section>

      {/*Footer*/}
      <Footer1 />
    </>
  );
}

export default page;


