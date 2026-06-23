import React from "react";
import { Separator } from "@/components/ui/separator";
import Image from "next/image";
import Link from "next/link";

function Footer1() {
  return (
    <footer className="py-20 md:pt-28 bg-[#212121] text-white">
      <div className="container-x">
        <div className="grid grid-cols-1 md:grid-cols-3  lg:grid-cols-4">
          <div className="space-y-2">
            <Link href="/">
              {" "}
              <Image
                src="/assets/images/logo/logo.png"
                alt="Suntrail Tours & Safaris"
                width={250}
                height={250}
                className=""
              />
            </Link>
            <p className="text-white pt-15">
              Suntrail Tours & Safaris <br />
              Afrique australe sur mesure.
            </p>

            <div className=""></div>
          </div>
          <div className="">
            <h5 className="text-white">Liens Rapides</h5>
            <ul className="flex flex-wrap flex-col">
              <li className="inline-flex gap-1 text-white">
                <svg viewBox="0 0 24 24" fill="white" className="h-10 w-10">
                  <path d="M9 18l6-6-6-6" />
                </svg>
                <Link href="/circuits">Circuits</Link>
              </li>
              <li className="inline-flex gap-1 text-white">
                <svg viewBox="0 0 24 24" fill="white" className="h-10 w-10">
                  <path d="M9 18l6-6-6-6" />
                </svg>
                <Link href="/destination">Destinations</Link>
              </li>
              <li className="inline-flex gap-1 text-white">
                <svg viewBox="0 0 24 24" fill="white" className="h-10 w-10">
                  <path d="M9 18l6-6-6-6" />
                </svg>
                <Link href="/a-propos">À propos</Link>
              </li>
              <li className="inline-flex gap-1 text-white">
                <svg viewBox="0 0 24 24" fill="white" className="h-10 w-10">
                  <path d="M9 18l6-6-6-6" />
                </svg>
                <Link href="/demande-devis">Demande de devis</Link>
              </li>
              <li className="inline-flex gap-1 text-white">
                <svg viewBox="0 0 24 24" fill="white" className="h-10 w-10">
                  <path d="M9 18l6-6-6-6" />
                </svg>
                <Link href="/contact">Contact</Link>
              </li>
            </ul>
          </div>
          <div className="">
            <h5 className="text-white">Destinations</h5>
            <ul className="flex flex-wrap flex-col">
              <li className="inline-flex gap-1 text-white">
                <svg viewBox="0 0 24 24" fill="white" className="h-10 w-10">
                  <path d="M9 18l6-6-6-6" />
                </svg>
                <Link href="/destination/namibie">Namibie</Link>
              </li>
              <li className="inline-flex gap-1 text-white">
                <svg viewBox="0 0 24 24" fill="white" className="h-10 w-10">
                  <path d="M9 18l6-6-6-6" />
                </svg>
                <Link href="/destination/botswana">Botswana</Link>
              </li>
              <li className="inline-flex gap-1 text-white">
                <svg viewBox="0 0 24 24" fill="white" className="h-10 w-10">
                  <path d="M9 18l6-6-6-6" />
                </svg>
                <Link href="/destination/zimbabwe">Zimbabwe</Link>
              </li>
              <li className="inline-flex gap-1 text-white">
                <svg viewBox="0 0 24 24" fill="white" className="h-10 w-10">
                  <path d="M9 18l6-6-6-6" />
                </svg>
                <Link href="/destination/zambie">Zambie</Link>
              </li>
              <li className="inline-flex gap-1 text-white">
                <svg viewBox="0 0 24 24" fill="white" className="h-10 w-10">
                  <path d="M9 18l6-6-6-6" />
                </svg>
                <Link href="/destination/mozambique">Mozambique</Link>
              </li>
              <li className="inline-flex gap-1 text-white">
                <svg viewBox="0 0 24 24" fill="white" className="h-10 w-10">
                  <path d="M9 18l6-6-6-6" />
                </svg>
                <Link href="/destination/rwanda">Rwanda</Link>
              </li>
            </ul>
          </div>
          <div>
            <h5 className="text-white">Informations</h5>
            <ul className="flex flex-wrap flex-col">
              <li className="inline-flex gap-1 text-white">
                <svg viewBox="0 0 24 24" fill="white" className="h-10 w-10">
                  <path d="M9 18l6-6-6-6" />
                </svg>
                <Link href="/contact">Centre d'aide</Link>
              </li>
              <li className="inline-flex gap-1 text-white">
                <svg viewBox="0 0 24 24" fill="white" className="h-10 w-10">
                  <path d="M9 18l6-6-6-6" />
                </svg>
                <Link href="/demande-devis">Demander un devis</Link>
              </li>
              <li className="inline-flex gap-1 text-white">
                <svg viewBox="0 0 24 24" fill="white" className="h-10 w-10">
                  <path d="M9 18l6-6-6-6" />
                </svg>
                <Link href="#">Politique de confidentialité</Link>
              </li>
              <li className="inline-flex gap-1 text-white">
                <svg viewBox="0 0 24 24" fill="white" className="h-10 w-10">
                  <path d="M9 18l6-6-6-6" />
                </svg>
                <Link href="#">FAQ</Link>
              </li>
            </ul>
          </div>
        </div>
        {/* 
        <Separator /> */}
        <div className="row">
          <div className="col-lg-12">
            <div className="copyright-area-start">
              <p className="text-white">
                Copyright © {new Date().getFullYear()} Tous droits réservés. -{" "}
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
                      width={50}
                      height={50}
                    />
                  </Link>
                </li>
                <li>
                  <Link href="#">
                    <Image
                      src="/assets/images/others/payment-02.svg"
                      alt=""
                      width={50}
                      height={50}
                    />
                  </Link>
                </li>
                <li>
                  <Link href="#">
                    <Image
                      src="/assets/images/others/payment-03.svg"
                      alt=""
                      width={50}
                      height={50}
                    />
                  </Link>
                </li>
                <li>
                  <Link href="#">
                    <Image
                      src="/assets/images/others/payment-04.svg"
                      alt=""
                      width={50}
                      height={50}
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
