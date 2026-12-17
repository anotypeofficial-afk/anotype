"use client";

import { Fragment, useState } from "react";
import { FAQS } from "@/data/site-data";
import { whatsappOrderUrl } from "@/config/brand";
import { trackWhatsAppClick } from "@/lib/anotype-backend";
import { CrayonBlossom, CrayonClover, CrayonSparkle, VibeyFaceSvg } from "../motion/CrayonIcons";

export function AskVibeySection() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const [popKey, setPopKey] = useState(0);

  const toggle = (idx: number) => {
    setOpenIdx((prev) => (prev === idx ? null : idx));
    setPopKey((k) => k + 1);
  };

  const activeFaq = openIdx !== null ? FAQS[openIdx] : null;

  return (
    <section className="nv-sec nv-ask" id="nv-ask" data-knot="true">
      <div className="nv-wrap nv-ask-g">
        <div className="nv-ask-v nv-rv">
          <div key={popKey} className={`nv-bubble ${activeFaq ? "is-pop" : ""}`} id="nv-bubble">
            {activeFaq ? (
              <>
                <b>{activeFaq.question}</b>
                <p>{activeFaq.answer}</p>
              </>
            ) : (
              <>
                <b>Ask me anything.</b>
                <p>I’m Ano. I’ve heard every question a host can ask. Tap one.</p>
              </>
            )}
          </div>
          <span className="nv-vibey-big" id="nv-vibey-big">
            <VibeyFaceSvg />
            <CrayonClover className="nv-dd is-clover is-sway nv-v-clover" />
          </span>
          <CrayonSparkle className="nv-dd is-sparkle is-twinkle nv-v-k1" />
          <CrayonBlossom className="nv-dd is-blossom nv-v-b1" />
        </div>

        <div className="nv-ask-q nv-rv">
          <p className="nv-kick">
            <span className="nv-seal" aria-hidden="true">
              06
            </span>
            <i>Questions</i>
          </p>
          <h2 className="nv-h2">
            Ask <em>Ano</em>.
          </h2>

          <div className="nv-qs">
            {FAQS.map((faq, idx) => {
              const isOn = openIdx === idx;
              return (
                <Fragment key={faq.question}>
                  <button
                    type="button"
                    className={`nv-q ${isOn ? "is-on" : ""}`}
                    aria-expanded={isOn}
                    onClick={() => toggle(idx)}
                  >
                    <span>{faq.question}</span>
                    <span className="nv-arr" aria-hidden="true">
                      →
                    </span>
                  </button>
                  <p className="nv-qa">{faq.answer}</p>
                </Fragment>
              );
            })}
          </div>

          <a
            className="nv-btn is-ghost"
            href={whatsappOrderUrl("Hi ANOTYPE, I have a question.")}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick({ source: "FAQ Section" })}
          >
            <svg
              width={16}
              height={16}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.2-5.1A8.5 8.5 0 1 1 21 11.5z" />
            </svg>
            Or message a real person
          </a>
        </div>
      </div>
    </section>
  );
}
