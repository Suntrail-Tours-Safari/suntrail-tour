import React from "react";
import { Separator } from "@/components/ui/separator";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";

function Footer1() {
  const t = useTranslations("Footer");
  const home = useTranslations("Homepage");
  return (
    <footer className="bg-[#212121] py-20 text-white md:py-28">
      <div className="container-x">
        <div className="grid grid-cols-1 md:grid-cols-3  lg:grid-cols-4">
          <div className="space-y-2">
            <Link href="/">
              {" "}
              <Image
                src="/assets/images/logo/logo.png"
                alt="Suntrail Tours & Safaris"
                width={200}
                height={200}
                className="h-auto w-36 md:w-48"
              />
            </Link>
            <p className="pt-3 text-white md:pt-4">
              Suntrail Tours & Safaris <br />
              {t("slogan")}
            </p>

            <div className=""></div>
          </div>
          <div className="">
            <h5 className="text-white">{t("quickLinks")}</h5>
            <ul className="flex flex-col gap-0">
              <li className="!my-0 inline-flex items-center gap-0.5 !py-0 text-[13px] leading-none text-white">
                <svg viewBox="0 0 24 24" fill="white" className="h-3 w-3">
                  <path d="M9 18l6-6-6-6" />
                </svg>
                <Link href="/circuits">{t("circuits")}</Link>
              </li>
              <li className="!my-0 inline-flex items-center gap-0.5 !py-0 text-[13px] leading-none text-white">
                <svg viewBox="0 0 24 24" fill="white" className="h-3 w-3">
                  <path d="M9 18l6-6-6-6" />
                </svg>
                <Link href="/destination">{t("destinations")}</Link>
              </li>
              <li className="!my-0 inline-flex items-center gap-0.5 !py-0 text-[13px] leading-none text-white">
                <svg viewBox="0 0 24 24" fill="white" className="h-3 w-3">
                  <path d="M9 18l6-6-6-6" />
                </svg>
                <Link href="/engagements/a-propos">{t("about")}</Link>
              </li>
              <li className="!my-0 inline-flex items-center gap-0.5 !py-0 text-[13px] leading-none text-white">
                <svg viewBox="0 0 24 24" fill="white" className="h-3 w-3">
                  <path d="M9 18l6-6-6-6" />
                </svg>
                <Link href="/demande-devis">{t("quoteRequest")}</Link>
              </li>
              <li className="!my-0 inline-flex items-center gap-0.5 !py-0 text-[13px] leading-none text-white">
                <svg viewBox="0 0 24 24" fill="white" className="h-3 w-3">
                  <path d="M9 18l6-6-6-6" />
                </svg>
                <Link href="/contact">{t("contact")}</Link>
              </li>
            </ul>
          </div>
          <div className="">
            <h5 className="text-white">{t("destinations")}</h5>
            <ul className="flex flex-col gap-0">
              <li className="!my-0 inline-flex items-center gap-0.5 !py-0 text-[13px] leading-none text-white">
                <svg viewBox="0 0 24 24" fill="white" className="h-3 w-3">
                  <path d="M9 18l6-6-6-6" />
                </svg>
                <Link href="/destination/namibie">{home("namibia")}</Link>
              </li>
              <li className="!my-0 inline-flex items-center gap-0.5 !py-0 text-[13px] leading-none text-white">
                <svg viewBox="0 0 24 24" fill="white" className="h-3 w-3">
                  <path d="M9 18l6-6-6-6" />
                </svg>
                <Link href="/destination/botswana">Botswana</Link>
              </li>
              <li className="!my-0 inline-flex items-center gap-0.5 !py-0 text-[13px] leading-none text-white">
                <svg viewBox="0 0 24 24" fill="white" className="h-3 w-3">
                  <path d="M9 18l6-6-6-6" />
                </svg>
                <Link href="/destination/zimbabwe">Zimbabwe</Link>
              </li>
              <li className="!my-0 inline-flex items-center gap-0.5 !py-0 text-[13px] leading-none text-white">
                <svg viewBox="0 0 24 24" fill="white" className="h-3 w-3">
                  <path d="M9 18l6-6-6-6" />
                </svg>
                <Link href="/destination/zambie">{home("zambia")}</Link>
              </li>
              <li className="!my-0 inline-flex items-center gap-0.5 !py-0 text-[13px] leading-none text-white">
                <svg viewBox="0 0 24 24" fill="white" className="h-3 w-3">
                  <path d="M9 18l6-6-6-6" />
                </svg>
                <Link href="/destination/mozambique">Mozambique</Link>
              </li>
              <li className="!my-0 inline-flex items-center gap-0.5 !py-0 text-[13px] leading-none text-white">
                <svg viewBox="0 0 24 24" fill="white" className="h-3 w-3">
                  <path d="M9 18l6-6-6-6" />
                </svg>
                <Link href="/destination/ouganda">Ouganda</Link>
              </li>
            </ul>
          </div>
          <div>
            <h5 className="text-white">{t("information")}</h5>
            <ul className="flex flex-col gap-0">
              <li className="!my-0 inline-flex items-center gap-0.5 !py-0 text-[13px] leading-none text-white">
                <svg viewBox="0 0 24 24" fill="white" className="h-3 w-3">
                  <path d="M9 18l6-6-6-6" />
                </svg>
                <Link href="/contact">{t("helpCenter")}</Link>
              </li>
              <li className="!my-0 inline-flex items-center gap-0.5 !py-0 text-[13px] leading-none text-white">
                <svg viewBox="0 0 24 24" fill="white" className="h-3 w-3">
                  <path d="M9 18l6-6-6-6" />
                </svg>
                <Link href="/demande-devis">{t("requestQuote")}</Link>
              </li>
              <li className="!my-0 inline-flex items-center gap-0.5 !py-0 text-[13px] leading-none text-white">
                <svg viewBox="0 0 24 24" fill="white" className="h-3 w-3">
                  <path d="M9 18l6-6-6-6" />
                </svg>
                <Link href="#">{t("privacyPolicy")}</Link>
              </li>
              <li className="!my-0 inline-flex items-center gap-0.5 !py-0 text-[13px] leading-none text-white">
                <svg viewBox="0 0 24 24" fill="white" className="h-3 w-3">
                  <path d="M9 18l6-6-6-6" />
                </svg>
                <Link href="#">{t("faq")}</Link>
              </li>
            </ul>
          </div>
        </div>
        {/* 
        <Separator /> */}
        <div className="row">
          <div className="col-lg-12">
            <div className="copyright-area-start !mt-6 !pt-4">
              <p className="text-white">
                Copyright © {new Date().getFullYear()} {t("copyright")} -{" "}
                <span className="text-white hover:text-[]">
                  <a href="/">Suntrail Tours &amp; Safaris</a>
                </span>
              </p>
              <ul>
                <li>
                  <Link href="#">
                    <Image
                      src="/assets/images/others/payment-01.svg"
                      alt=""
                      width={38}
                      height={38}
                    />
                  </Link>
                </li>
                <li>
                  <Link href="#">
                    <Image
                      src="/assets/images/others/payment-02.svg"
                      alt=""
                      width={38}
                      height={38}
                    />
                  </Link>
                </li>
                <li>
                  <Link href="#">
                    <Image
                      src="/assets/images/others/payment-03.svg"
                      alt=""
                      width={38}
                      height={38}
                    />
                  </Link>
                </li>
                <li>
                  <Link href="#">
                    <Image
                      src="/assets/images/others/payment-04.svg"
                      alt=""
                      width={38}
                      height={38}
                    />
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer1;
