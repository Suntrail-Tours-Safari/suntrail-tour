import Footer1 from "@/components/layout/Footer1";
import Image from "next/image";
import React from "react";

function page() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] overflow-hidden bg-[#1B2420] px-6 py-28 text-white md:py-44">
        <Image
          src="/assets/images/banner/leopard.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/25" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/75" />
        <div className="container-x relative pt-28 md:pt-96">
          <span>Inspirations</span>
          <h1 className="mt-3 max-w-5xl text-4xl font-bold uppercase text-white md:text-6xl">
            Trouvez l'esprit de votre prochain voyage
          </h1>
          <p className="mt-6 max-w-4xl text-lg leading-8 text-white">
            Pas encore sûr de votre voyage ? Laissez-vous guider par ce qui vous
            attire — une envie, un rêve, un profil de voyageur. Nous
            construisons le reste.
          </p>
        </div>
      </section>

      {/* Inspirations */}
      <section className="py-28">
        <div className="container-x">
          <div className="max-w-4xl">
            <p>Trouvez votre safari</p>
            <h2>Quelle est votre inspiration ?</h2>
            <p>
              Chaque inspiration mène à un safari différent. Sélectionnez la
              vôtre pour découvrir les destinations et circuits qui
              correspondent à votre façon de voyager.
            </p>
          </div>
          <div></div>
        </div>
      </section>

      {/*CTA */}
      <section className="py-28">
        <div className="container-x">
          <div></div>
        </div>
      </section>

      {/*Footer*/}
      <Footer1 />
    </>
  );
}

export default page;
