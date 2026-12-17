"use client";

import { useState, type CSSProperties } from "react";
import { CheckIcon, CrayonSparkle, HeartSvg } from "../motion/CrayonIcons";
import { whatsappOrderUrl } from "@/config/brand";
import { trackWhatsAppClick } from "@/lib/anotype-backend";

type Tier = "classic" | "premium" | "custom";
type AddonKey = "base" | "second";

const TIER_INFO: Record<
  Tier,
  {
    label: string;
    base: number;
    sample: string;
    revisions: string;
    saveTheDate: string;
    tag: string;
    desc: string;
  }
> = {
  classic: {
    label: "Classic",
    base: 599,
    sample: "Blush & Gold",
    revisions: "1 revision",
    saveTheDate: "₹499 (Coming soon)",
    tag: "Available now · Classic",
    desc: "Clean, elegant digital wedding website tailored to your celebration and delivered within 2 days max.",
  },
  premium: {
    label: "Premium",
    base: 799,
    sample: "Heer & Pheras",
    revisions: "2 revisions",
    saveTheDate: "₹699 (Coming soon)",
    tag: "Most Popular · Premium",
    desc: "Signature editorial styling, music & rich layouts delivered within 2 days max with 2 revision rounds.",
  },
  custom: {
    label: "Custom",
    base: 1999,
    sample: "Bespoke Studio",
    revisions: "3 revisions",
    saveTheDate: "Not applicable (Website focus)",
    tag: "Bespoke Studio · Custom",
    desc: "Shaped completely around your story, theme, and venue from scratch — delivered with 3 revision rounds.",
  },
};

export function PlansSection() {
  const [tier, setTier] = useState<Tier>("premium");
  const [addon, setAddon] = useState<AddonKey>("base");

  const tInfo = TIER_INFO[tier];
  const addonPrice = addon === "second" ? 299 : 0;
  const total = tInfo.base + addonPrice;
  const fmt = (n: number) => `₹${n.toLocaleString("en-IN")}`;

  const scrollToTry = () => {
    document.getElementById("nv-try")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const stubItems = [
    {
      title: `Wedding invitation website (${tInfo.label})`,
      sub: `Live now · Delivered in 2 days max · ${fmt(tInfo.base)}`,
      status: "Included" as const,
      included: true,
    },
    {
      title: "1 year hosting",
      sub: "Live for 12 full months from launch",
      status: "Included" as const,
      included: true,
    },
    {
      title: "Personal link (bride-groom.anotype.com)",
      sub: "Custom couple link ready to share on WhatsApp",
      status: "Included" as const,
      included: true,
    },
    {
      title: `${tInfo.revisions} included`,
      sub:
        tier === "classic"
          ? "1 round of edits · Premium gives 2 · Custom gives 3"
          : tier === "premium"
          ? "2 rounds of edits included"
          : "3 full revision rounds included",
      status: "Included" as const,
      included: true,
    },
    {
      title: "Second family copy (+₹299)",
      sub: addon === "second" ? "Separate bride & groom family version added" : "Optional ₹299 add-on",
      status: addon === "second" ? ("Added" as const) : ("₹299" as const),
      included: addon === "second",
    },
    {
      title: "Save the Date website",
      sub: tier === "custom" ? "n/a on Custom" : `Coming soon · ${tInfo.saveTheDate}`,
      status: tier === "custom" ? ("n/a" as const) : ("Soon" as const),
      included: false,
    },
    {
      title: "Digital / Video invite card",
      sub: "Coming soon · Standalone ₹399",
      status: "Soon" as const,
      included: false,
    },
  ];

  return (
    <section className="nv-sec nv-plans is-band" id="nv-plans" data-knot="true">
      <div className="nv-wrap">
        <div className="nv-head is-c nv-rv">
          <p className="nv-kick">
            <span className="nv-seal" aria-hidden="true">
              04
            </span>
            <i>Plans · Wedding Websites</i>
          </p>
          <h2 className="nv-h2">
            Simple plans, <em>transparent pricing</em>.
          </h2>
          <p className="nv-p">1 year hosting &amp; personal bride-groom.anotype.com link included in every plan.</p>
        </div>

        <div className="nv-rv nv-tier" role="radiogroup" aria-label="Choose website tier">
          {(["classic", "premium", "custom"] as Tier[]).map((key) => (
            <button
              key={key}
              type="button"
              role="radio"
              aria-checked={tier === key}
              className={tier === key ? "is-on" : ""}
              onClick={() => setTier(key)}
            >
              {TIER_INFO[key].label} <small>{fmt(TIER_INFO[key].base)}</small>
            </button>
          ))}
        </div>

        <div className="nv-rv" id="nv-seg">
          <div className="nv-seg" role="tablist" aria-label="Add second family copy">
            <button
              type="button"
              role="tab"
              aria-selected={addon === "base"}
              className={addon === "base" ? "is-on" : ""}
              onClick={() => setAddon("base")}
            >
              Single Website
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={addon === "second"}
              className={addon === "second" ? "is-on" : ""}
              onClick={() => setAddon("second")}
            >
              + Second Family Copy
              <i>+₹299</i>
            </button>
          </div>
        </div>

        <div className="nv-ticket nv-rv" id="nv-ticket">
          <div className="nv-tk-main">
            <span className="nv-tk-tag">{tInfo.tag}</span>
            <h3>{tInfo.label} Wedding Website</h3>
            <p>{tInfo.desc}</p>
            <div className="nv-tk-price">
              <b>{fmt(total)}</b>
              <small>one time · {tInfo.sample}</small>
              <span className="nv-tk-break" aria-hidden="true" />
              <small className="nv-tk-split">
                {addonPrice > 0 ? (
                  <>
                    {fmt(tInfo.base)} website <i>+</i> {fmt(addonPrice)} 2nd copy
                  </>
                ) : (
                  <>
                    {tInfo.revisions} · 1 year hosting · bride-groom.anotype.com
                  </>
                )}
              </small>
            </div>
            <a
              className="nv-btn"
              href={whatsappOrderUrl(
                `Hi ANOTYPE, I want to order the ${tInfo.label} Wedding Website${addon === "second" ? " + Second Family Copy" : ""} (${fmt(total)}).`
              )}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackWhatsAppClick({
                  source: "Plans Section",
                  planTier: tInfo.label,
                  price: total,
                  secondCopy: addon === "second",
                })
              }
            >
              Order on WhatsApp <span className="nv-arr" aria-hidden="true">→</span>
            </a>
            <small className="nv-fine">
              <b>₹0 today.</b> Approve your draft on WhatsApp first &amp; pay only when you publish ·{" "}
              <button
                type="button"
                onClick={scrollToTry}
                style={{
                  background: "none",
                  border: 0,
                  padding: 0,
                  color: "var(--wine)",
                  fontWeight: 700,
                  textDecoration: "underline",
                  cursor: "pointer",
                }}
              >
                Try names above
              </button>
            </small>
          </div>

          <div className="nv-tk-stub">
            <b className="nv-tk-in">Inside your plan</b>
            <ul>
              {stubItems.map((item, idx) => (
                <li key={item.title} className={item.included ? "is-gift" : "is-no"}>
                  <span>
                    {item.included && <CheckIcon />}
                    {item.title}
                  </span>
                  {item.sub && <em>{item.sub}</em>}
                  {item.included ? (
                    <i className="nv-stamp" style={{ "--i": idx } as CSSProperties}>
                      {item.status}
                    </i>
                  ) : (
                    <em style={{ marginLeft: "auto", fontWeight: 700 }}>{item.status}</em>
                  )}
                </li>
              ))}
            </ul>
            <div className="nv-tk-save">
              Ready within <b>2 days max</b> · Digital/Video card (₹399) &amp; Save the Date (₹499/₹699) coming soon
              <CrayonSparkle className="nv-dd is-sparkle is-inline" />
            </div>
          </div>
        </div>

        {/* Clean Plan Comparison Grid matching ANOTYPE pricing table */}
        <div
          className="nv-rv"
          style={{
            marginTop: "28px",
            background: "var(--card, #fcfbf9)",
            border: "1px solid var(--line, #e0ded8)",
            borderRadius: "20px",
            padding: "20px",
            overflowX: "auto",
          }}
        >
          <table
            style={{
              width: "100%",
              minWidth: "460px",
              borderCollapse: "collapse",
              fontSize: "13.5px",
              textAlign: "left",
            }}
          >
            <thead>
              <tr style={{ borderBottom: "1px solid var(--line, #e0ded8)", color: "var(--ink, #0f2038)" }}>
                <th style={{ padding: "10px 8px", fontWeight: 700 }}>Feature</th>
                <th style={{ padding: "10px 8px", fontWeight: 700 }}>Classic</th>
                <th style={{ padding: "10px 8px", fontWeight: 700 }}>Premium</th>
                <th style={{ padding: "10px 8px", fontWeight: 700 }}>Custom</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Wedding website", "₹599", "₹799", "₹1,999"],
                ["Save the Date (Coming soon)", "₹499", "₹699", "n/a"],
                ["Second family copy add-on", "+₹299", "+₹299", "Optional (+₹299)"],
                ["Digital / Video card (Soon)", "₹399", "₹399", "₹399"],
                ["1 year hosting", "Included", "Included", "Included"],
                ["Personal link (bride-groom.anotype.com)", "Included", "Included", "Included"],
                ["Revisions included", "1", "2", "3"],
              ].map(([feat, c, p, cu]) => (
                <tr key={feat} style={{ borderBottom: "1px solid rgba(15,32,56,0.06)" }}>
                  <td style={{ padding: "9px 8px", fontWeight: 600, color: "var(--ink, #0f2038)" }}>{feat}</td>
                  <td style={{ padding: "9px 8px", color: "var(--soft, #505a68)" }}>{c}</td>
                  <td style={{ padding: "9px 8px", color: "var(--ink, #0f2038)", fontWeight: 700 }}>{p}</td>
                  <td style={{ padding: "9px 8px", color: "var(--soft, #505a68)" }}>{cu}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="nv-promise nv-rv">
          <span>
            <HeartSvg />
            You see it before you pay
          </span>
          <span>
            <HeartSvg />
            Delivered in 2 days max
          </span>
          <span>
            <HeartSvg />
            1 year hosting included
          </span>
        </p>

        <p className="nv-c">
          <a className="nv-a" href="#nv-studio">
            Prefer bespoke Custom ₹1,999 from our studio? <span className="nv-arr" aria-hidden="true">→</span>
          </a>
        </p>
      </div>
    </section>
  );
}
