import Footer1 from "@/components/layout/Footer1";
import { Compass, MapPin } from "lucide-react";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { getLocale, getTranslations } from "next-intl/server";

const destinationTemplateHtml = `
    <style>
      .rts-destination-area .row > [class*="col-"] {
        display: flex;
      }

      .rts-destination-area .destination-wrapper-4 {
        width: 100%;
        min-width: 0;
      }

      .rts-destination-area .destination-wrapper-4 .image-area,
      .rts-destination-area .destination-wrapper-4 .image-area a {
        display: block;
        width: 100%;
        height: 100%;
      }

      .rts-destination-area .destination-wrapper-4 .image-area {
        min-height: 390px;
      }

      .rts-destination-area .destination-wrapper-4 .image-area img {
        display: block;
        width: 100%;
        height: 100%;
        object-fit: cover;
      }

      @media (max-width: 767px) {
        .rts-destination-area .destination-wrapper-4 .image-area {
          min-height: 320px;
        }
      }
    </style>
    <!-- rts Destinations area start -->
    <section class="rts-destination-area rts-section-gap">
        <div class="container">
            <div class="section-title-area center-style">
                <p class="sub-title d-flex align-items-center justify-content-center gap-2 wow fadeInUp" data-wow-delay="0.2s">Destinations</p>
                <h2 class="section-title text-uppercase wow fadeInUp" data-wow-delay="0.4s">Where Will You Go Next?</h2>
                <p class="desc wow fadeInUp" data-wow-delay="0.6s">From romantic escapes to adventure-packed holidays find the <br> perfect destination for your dream trip.</p>
            </div>
            <div class="section-inner mt--60">
                <div class="row g-5">
                    <div class="col-lg-6 col-md-12">
                        <div class="destination-wrapper-4 radius-10 image-transform wow fadeInRight" data-wow-delay="0.2s">
                            <div class="image-area image-transform">
                                <a href="/destination/namibie"><img class="hover-image" src="/assets/images/destination/namibia/heroImg1.jpg" alt=""></a>
                            </div>
                            <div class="content-area">
                                <p>10 Tours</p>
                                <h4 class="title text-uppercase"><a href="/destination/namibie">Namibie</a></h4>
                                <a href="/destination/namibie" class="rts-btn text-btn with-arrow">Explore Now <i class="fa-regular fa-arrow-up up-right"></i></a>
                            </div>
                        </div>
                    </div>
                    <div class="col-lg-3 col-md-6 col-sm-6">
                        <div class="destination-wrapper-4 radius-10 image-transform wow fadeInRight" data-wow-delay="0.4s">
                            <div class="image-area image-transform">
                                <a href="/destination/zambie"><img class="hover-image" src="/assets/images/destination/zambia/zambia.jpg" alt=""></a>
                            </div>
                            <div class="content-area">
                                <p>3 Tours</p>
                                <h4 class="title text-uppercase"><a href="/destination/zambie">Zambie</a></h4>
                                <a href="/destination/zambie" class="rts-btn text-btn with-arrow">Explore Now <i class="fa-regular fa-arrow-up up-right"></i></a>
                            </div>
                        </div>
                    </div>
                    <div class="col-lg-3 col-md-6 col-sm-6">
                        <div class="destination-wrapper-4 radius-10 image-transform wow fadeInRight" data-wow-delay="0.6s">
                            <div class="image-area image-transform">
                                <a href="/destination/mozambique"><img class="hover-image" src="/assets/images/destination/mozambique/mozambiqueHero.jpg" alt=""></a>
                            </div>
                            <div class="content-area">
                                <p>2 Tours</p>
                                <h4 class="title text-uppercase"><a href="/destination/mozambique">Mozambique</a></h4>
                                <a href="/destination/mozambique" class="rts-btn text-btn with-arrow">Explore Now <i class="fa-regular fa-arrow-up up-right"></i></a>
                            </div>
                        </div>
                    </div>
                    <div class="col-lg-3 col-md-6 col-sm-6">
                        <div class="destination-wrapper-4 radius-10 image-transform wow fadeInLeft" data-wow-delay="1.2s">
                            <div class="image-area image-transform">
                                <a href="/destination/zimbabwe"><img class="hover-image" src="/assets/images/destination/zimbabwe/zimbabweHero.jpg" alt=""></a>
                            </div>
                            <div class="content-area">
                                <p>8 Tours</p>
                                <h4 class="title text-uppercase"><a href="/destination/zimbabwe">Zimbabwe</a></h4>
                                <a href="/destination/zimbabwe" class="rts-btn text-btn with-arrow">Explore Now <i class="fa-regular fa-arrow-up up-right"></i></a>
                            </div>
                        </div>
                    </div>
                    <div class="col-lg-6 col-md-12 order-change">
                        <div class="destination-wrapper-4 radius-10 image-transform wow fadeInLeft" data-wow-delay="1s">
                            <div class="image-area image-transform">
                                <a href="/destination/botswana"><img class="hover-image" src="/assets/images/breadcrumb/01.webp" alt=""></a>
                            </div>
                            <div class="content-area">
                                <p>10 Tours</p>
                                <h4 class="title text-uppercase"><a href="/destination/botswana">Botswana</a></h4>
                                <a href="/destination/botswana" class="rts-btn text-btn with-arrow">Explore Now <i class="fa-regular fa-arrow-up up-right"></i></a>
                            </div>
                        </div>
                    </div>
                    <div class="col-lg-3 col-md-6 col-sm-6">
                        <div class="destination-wrapper-4 radius-10 image-transform wow fadeInLeft" data-wow-delay=".8s">
                            <div class="image-area image-transform">
                                <a href="/destination/ouganda"><img class="hover-image" src="/assets/images/destination/ouganda/gorille-de-montagne.jpg" alt=""></a>
                            </div>
                            <div class="content-area">
                                <p>5 Tours</p>
                                <h4 class="title text-uppercase"><a href="/destination/ouganda">Ouganda</a></h4>
                                <a href="/destination/ouganda" class="rts-btn text-btn with-arrow">Explore Now <i class="fa-regular fa-arrow-up up-right"></i></a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
    <!-- rts Destinations area end -->


`;

export default async function DestinationPage() {
  const t = await getTranslations("Destination");
  const locale = await getLocale();
  const destinationHtml = destinationTemplateHtml
    .replaceAll('href="/destination/', `href="/${locale}/destination/`)
    .replaceAll(
      "/en/destination/namibie",
      locale === "en" ? "/en/destination/namibia" : "/fr/destination/namibie",
    )
    .replaceAll(
      "/en/destination/zambie",
      locale === "en" ? "/en/destination/zambia" : "/fr/destination/zambie",
    )
    .replaceAll("Namibie", locale === "en" ? "Namibia" : "Namibie")
    .replaceAll("Zambie", locale === "en" ? "Zambia" : "Zambie")
    .replaceAll("Ouganda", locale === "en" ? "Uganda" : "Ouganda")
    .replaceAll("Explore Now", locale === "en" ? "Explore now" : "Explorer")
    .replaceAll("Tours", locale === "en" ? "Tours" : "Circuits")
    .replaceAll(
      "Where Will You Go Next?",
      locale === "en" ? "Where will you go next?" : "Où irez-vous ensuite ?",
    )
    .replaceAll(
      "From romantic escapes to adventure-packed holidays find the <br> perfect destination for your dream trip.",
      locale === "en"
        ? "From romantic escapes to adventure-packed holidays, find the <br> perfect destination for your dream trip."
        : "Des escapades romantiques aux aventures, trouvez la <br> destination idéale pour votre voyage rêvé.",
    );
  return (
    <main>
      <section className="relative overflow-hidden bg-forest px-6 pb-24 pt-40 text-ivory lg:pb-32 lg:pt-52">
        <div className="absolute inset-0">
          <Image
            src="/assets/images/destination/48.webp"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-black/20" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/80" />
        <div className="container-x relative pt-20 lg:pt-32">
          <span className="inline-flex text-sm font-semibold uppercase tracking-[0.22em] text-[#F0C36A]">
            {t("indexEyebrow")}
          </span>
          <h1 className="max-w-4xl font-serif text-5xl leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl text-white">
            {t("indexTitle")}
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-white/80">
            {t("indexIntro")}
          </p>
          <div className="mt-10 flex flex-wrap gap-6 text-sm text-ivory/70">
            <span className="text-lg flex items-center gap-2">
              <Compass className="size-4 text-gold" /> 6{" "}
              {t("signatureCountries")}
            </span>
            <span className="text-lg flex items-center gap-2">
              <MapPin className="size-4 text-gold" /> +120 {t("selectedLodges")}
            </span>
          </div>
        </div>
      </section>

      <div dangerouslySetInnerHTML={{ __html: destinationHtml }} />
      <Footer1 />
    </main>
  );
}
