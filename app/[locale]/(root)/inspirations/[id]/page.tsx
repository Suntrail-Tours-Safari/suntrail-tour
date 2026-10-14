"use client";
import React, { useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { inspirations } from "@/lib/constants";
import Image from "next/image";
import Footer1 from "@/components/layout/Footer1";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import Link from "next/link";
import { MapPin } from "lucide-react";

function Page() {
  const { id } = useParams();
  const router = useRouter();
  const inspiration = inspirations.find((i) => i.id === id);

  useEffect(() => {
    if (inspiration) {
      document.title = `${inspiration.title} | Suntrail Tours & Safari`;
    } else {
      router.push("/inspirations");
    }
  }, [inspiration, router]);

  if (!inspiration) {
    return null;
  }
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] overflow-hidden bg-[#1B2420] px-6 py-28 text-white md:py-44">
        <Image
          src={inspiration.heroImage}
          alt={inspiration.title}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/25" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/75" />
        <div className="container-x relative pt-28 md:pt-96">
          <p className="mb-5 flex items-center gap-3 font-serif italic text-[#C28A35] before:h-px before:w-7 before:bg-[#C28A35]">
            {inspiration.heroAlt}
          </p>
          <h1 className="mt-3 max-w-5xl text-4xl font-bold uppercase text-white md:text-6xl">
            {inspiration.title}
          </h1>
          <p className="mt-6 max-w-4xl text-lg leading-8 text-white">
            {inspiration.heroText}
          </p>
        </div>
      </section>

      {/*Intro*/}
      <section className="py-28 bg-[#FBF9F4]">
        <div className="container-x">
          <div className="grid grid-cols-1 gap-12 items-center md:grid-cols-12">
            <div className="space-y-4 md:col-span-7">
              <span className="text-3xl text-[#BA6827] font-display">
                {inspiration.intro.eyebrow}
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold">
                {inspiration.intro.title}
              </h2>
              {inspiration.intro.paragraphs.map((paragraph, index) => (
                <p key={index} className="text-muted-foreground leading-8">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Image div - centered vertically */}
            <div className="flex items-center justify-center h-full md:col-span-5 bg-[#F2F6F0] border-l-4 border-[#2F4A3A] px-10">
              <span className="text-justify italic text-muted-foreground/80 block pl-4 ">
                « {inspiration.intro.quote} »
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="py-28 bg-[#EFEAE0]">
        <div className="container-x">
          <div className="relative ">
            <span className="text-3xl text-[#BA6827] font-display before:h-px before:w-7 before:bg-[#C28A35]">
              {inspiration.principles.eyebrow}
            </span>
            <h2 className="mt-4">{inspiration.principles.title}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {inspiration.principles.items.map((principles, i) => (
              <Card key={i} className="py-10 px-4">
                <CardHeader>
                  <span className="text-2xl text-[#BA6827] mb-2 ">
                    {principles.tag}
                  </span>
                  <h4>{principles.title}</h4>
                </CardHeader>

                <CardContent>
                  <p>{principles.text}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/*Special for safari photo/ornitho */}
      {inspiration.birding && (
        <section className="py-28 bg-[#FBF9F4]">
          <div className="container-x">
            <div className="relative">
              <span className="text-3xl text-[#BA6827] font-display before:h-px before:w-7 before:bg-[#C28A35]">
                {inspiration.birding.eyebrow}
              </span>

              <h2 className="mt-4">{inspiration.birding.title}</h2>

              <p>{inspiration.birding.description}</p>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
              {inspiration.birding.items.map((item, i) => (
                <Card key={i} className="px-4 py-10">
                  <CardHeader>
                    <span className="mb-2 text-2xl text-[#BA6827]">
                      {item.tag}
                    </span>

                    <h4>{item.title}</h4>
                  </CardHeader>

                  <CardContent>
                    <p>{item.text}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Circuits */}
      <section className="py-28 bg-[#E3DAC4]">
        <div className="container-x">
          <div>
            <span className="text-3xl text-[#BA6827] font-display before:h-px before:w-7 before:bg-[#C28A35]">
              {inspiration.circuits.eyebrow}
            </span>
            <h2 className="mt-4">{inspiration.circuits.title}</h2>
          </div>
          <div className="grid gap-4 lg:grid-cols-2">
            {inspiration.circuits.items.map((circuit) => (
              <Card
                key={circuit.title}
                className="group grid overflow-hidden rounded-xl border border-stone-200 bg-white p-0 shadow-lg shadow-black/5 transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/10 md:min-h-[420px] md:grid-cols-[0.95fr_1.05fr]"
              >
                <div className="relative min-h-[280px] overflow-hidden bg-stone-950 md:min-h-full">
                  <Image
                    src={circuit.image}
                    alt={circuit.title}
                    fill
                    sizes="(min-width: 1024px) 25vw, 100vw"
                    loading="lazy"
                    className="object-cover"
                  />
                  <div className="absolute inset-x-4 top-4 z-10 flex items-start justify-between gap-3 pointer-events-none">
                    <span className="rounded-full bg-[#BA6827] px-3 py-1 text-sm font-semibold uppercase tracking-[0.12em] text-white shadow">
                      {circuit.meta[0]}
                    </span>
                    <span className="rounded-full bg-white/95 px-3 py-1 text-sm font-semibold uppercase tracking-[0.12em] text-stone-950 shadow">
                      {circuit.meta[2]}
                    </span>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[oklch(0.18_0.02_60/0.85)] to-transparent p-5">
                    <h3 className="mb-0 pb-0 font-display text-2xl text-white">
                      {circuit.title}
                    </h3>
                    <p className="mt-0 pt-0 flex items-center gap-1.5 text-xs text-white">
                      <MapPin className="size-5" /> {circuit.location}
                    </p>
                  </div>
                </div>
                <CardContent>
                  <div className="flex flex-1 flex-col p-6 md:pt-12">
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {circuit.description}
                    </p>
                    <div className="mt-6 grid grid-cols-1 gap-4 border-t border-border pt-5">
                      <div>
                        <span className="text-xl text-muted-foreground">
                          À partir de
                        </span>{" "}
                        <br />
                        <span className="text-4xl mt-0 pt-0 font-display text-[#BA6827]">
                          {circuit.price}
                          <span className="ml-1 text-lg font-normal text-muted-foreground">
                            / pers.
                          </span>
                        </span>
                      </div>
                      <Link
                        href="/demande-devis"
                        className="rts-btn btn-primary text-lg"
                      >
                        Demander un devis
                      </Link>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Tips */}
      <section className="py-28  bg-[#FBF9F4]">
        <div className="container-x">
          <div>
            <span className="text-3xl text-[#BA6827] font-display before:h-px before:w-7 before:bg-[#C28A35]">
              {inspiration.tips.eyebrow}
            </span>
            <h2 className="mt-4">{inspiration.tips.title}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4">
            {inspiration.tips.items.map((tip, idx) => (
              <Card
                key={idx}
                className="relative rounded-none border overflow-hidden"
              >
                <div className="px-8 py-20">
                  {/* Number indicator */}
                  <div className="absolute right-4 top-4">
                    <span className="text-6xl font-display font-black transition-all duration-300 text-[#BA6827]/30">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h5>{tip.title}</h5>
                  <p>{tip.text}</p>
                </div>
              </Card>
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
                {inspiration.title}
              </span>
              <h2 className="mb-6 font-display text-3xl font-bold text-white md:text-4xl lg:text-5xl">
                Transformons cette inspiration en voyage concret.
              </h2>
              <span className="text-white/70 text-2xl leading-relaxed max-w-6xl mx-auto">
                Partagez-nous votre rythme, vos dates, votre budget et ce que
                vous voulez absolument vivre. Nous vous répondons avec une
                première proposition claire, réaliste et entièrement adaptée à
                votre façon de voyager.
              </span>
            </div>
            <div>
              <div className="flex flex-wrap gap-4 md:justify-end">
                <Link
                  href="/demande-devis"
                  className="rts-btn btn-primary uppercase"
                >
                  Créer mon itinéraire
                </Link>
                <Link
                  href="/inspirations"
                  className="rts-btn botswana-hero-quote uppercase border border-white/70 bg-transparent text-white hover:border-[#BA6827] hover:bg-transparent"
                >
                  Autres inspirations
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer1 />
    </>
  );
}

export default Page;
