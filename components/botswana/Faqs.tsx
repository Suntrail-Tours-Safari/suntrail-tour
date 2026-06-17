"use client";
import React, { useState } from "react";
import { faqs } from "@/data/botswana";

function Faqs() {
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  return (
    <div>
      <div className="section-inner">
        <div className="row justify-content-center">
          <div className=" col-lg-8">
            <div className="faq-content">
              <div className="section-title-area text-center">
                <h2 className="section-title mb-0">
                  Questions fr&eacute;quentes
                </h2>
              </div>
              <div className="accordion-faq-one mt--60">
                <div className="accordion" id="accordionExample">
                  {faqs.map((faq, index) => {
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
                          data-bs-parent="#accordionExample"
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
      </div>
    </div>
  );
}

export default Faqs;
