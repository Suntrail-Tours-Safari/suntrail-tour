"use client";
import React, { useState } from "react";
import Image from "next/image";
import TranslatedFaqHeading from "@/components/layout/TranslatedFaqHeading";
import { useTranslations } from "next-intl";

function Faqs() {
  const t = useTranslations("Destination");
  const n = t.raw("namibia") as { faqs: Array<{ question: string; answer: string }>; faqImageAlt: string };
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  return (
    <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-[minmax(280px,0.85fr)_minmax(0,1.25fr)] lg:gap-12">
      <div className="relative min-h-[320px] overflow-hidden rounded-[10px] md:min-h-[420px] lg:min-h-full">
        <Image
          src="/assets/images/about/03.webp"
          alt={n.faqImageAlt}
          fill
          sizes="(min-width: 1024px) 38vw, 100vw"
          className="object-cover"
          priority={false}
        />
      </div>

      <div className="section-inner flex min-w-0 items-center">
        <div className="faq-content w-full">
          <div className="section-title-area text-center lg:text-left">
            <TranslatedFaqHeading className="section-title mb-0" />
          </div>
          <div className="accordion-faq-one mt--60">
            <div className="accordion" id="accordionBotswana">
              {n.faqs.map((faq, index) => {
                const collapseId = `collapseBotswana${index + 1}`;
                const isOpen = openFaqIndex === index;

                return (
                  <div className="accordion-item" key={faq.question}>
                    <h2 className="accordion-header">
                      <button
                        className={`accordion-button${
                          isOpen ? "" : " collapsed"
                        }`}
                        type="button"
                        onClick={() => setOpenFaqIndex(isOpen ? -1 : index)}
                        aria-expanded={isOpen}
                        aria-controls={collapseId}
                      >
                        {faq.question}
                      </button>
                    </h2>
                    <div
                      id={collapseId}
                      className={`accordion-collapse${isOpen ? " show" : ""}`}
                      data-bs-parent="#accordionBotswana"
                      style={{
                        display: isOpen ? "block" : "none",
                        height: "auto",
                        opacity: 1,
                        overflow: "visible",
                        visibility: "visible",
                      }}
                    >
                      <div className="accordion-body text-[#525252] whitespace-pre-line">
                        {faq.answer}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Faqs;
