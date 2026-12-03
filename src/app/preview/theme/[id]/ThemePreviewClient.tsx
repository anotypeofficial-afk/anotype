"use client";

import { useState } from "react";
import Link from "next/link";
import type { ThemeItem } from "@/data/site-data";
import { FONT_VAR_CLASSES, THEME_PICKER_THUMB } from "@/data/site-data";
import { whatsappOrderUrl } from "@/config/brand";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { CrayonFilterDefs } from "@/components/motion/CrayonIcons";

export function ThemePreviewClient({ theme }: { theme: ThemeItem }) {
  const [name1, setName1] = useState("Simran");
  const [name2, setName2] = useState("Arjun");
  const [date, setDate] = useState("12 · 12 · 2026");

  // const img = THEME_PICKER_THUMB[theme.id] || theme.coverImage;
  void THEME_PICKER_THUMB;
  const tier = theme.price >= 799 ? "Premium" : "Classic";

  return (
    <div className={`nv ${FONT_VAR_CLASSES}`} id="nv">
      <CrayonFilterDefs />
      <SiteHeader isHome={false} />
      <main className="nv-page">
        <section className="nv-sec nv-try is-band" style={{ paddingTop: "48px", paddingBottom: "84px" }}>
          <div className="nv-wrap nv-try-g">
            <div className="nv-try-t nv-rv is-in">
              <p className="nv-kick">
                <span className="nv-seal" aria-hidden="true">
                  {tier === "Premium" ? "★" : "✦"}
                </span>
                <i>
                  {tier} · {theme.priceDisplay} · Demo Coming Soon
                </i>
              </p>
              <h1 className="nv-h2">{theme.name}</h1>
              <p className="nv-p">{theme.description}</p>

              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "8px",
                  margin: "16px 0 24px",
                }}
              >
                {theme.tags.map((tag) => (
                  <span
                    key={tag}
                    style={{
                      fontSize: "12px",
                      fontWeight: 700,
                      padding: "5px 12px",
                      borderRadius: "999px",
                      background: "var(--card, #fcfbf9)",
                      border: "1px solid var(--line, #e0ded8)",
                      color: "var(--soft, #505a68)",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="nv-fields">
                <label>
                  <span>Your name</span>
                  <input
                    value={name1}
                    maxLength={18}
                    onChange={(e) => setName1(e.target.value)}
                    placeholder="Simran"
                  />
                </label>
                <i>&amp;</i>
                <label>
                  <span>Partner’s name</span>
                  <input
                    value={name2}
                    maxLength={18}
                    onChange={(e) => setName2(e.target.value)}
                    placeholder="Arjun"
                  />
                </label>
              </div>

              <div style={{ marginBottom: "24px", maxWidth: "240px" }}>
                <label style={{ display: "grid", gap: "6px", fontSize: "12px", color: "var(--soft)" }}>
                  <span>Wedding date</span>
                  <input
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    style={{
                      height: "42px",
                      padding: "0 14px",
                      borderRadius: "12px",
                      border: "1px solid var(--line, #e0ded8)",
                      background: "var(--card, #fcfbf9)",
                      color: "var(--ink, #131b26)",
                      fontSize: "14px",
                    }}
                  />
                </label>
              </div>

              <div className="nv-cta">
                <a
                  className="nv-btn"
                  href={whatsappOrderUrl(
                    `Hi ANOTYPE, I want to pre-book or request a custom sample for "${theme.name}" (${tier} · ${theme.priceDisplay}) for ${name1.trim() || "Simran"} & ${name2.trim() || "Arjun"} (${date}).`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Request Demo / Book on WhatsApp <span className="nv-arr" aria-hidden="true">→</span>
                </a>
                <Link href="/wedding-invitation-templates">All 18 templates</Link>
              </div>
              <small className="nv-fine">
                Second family copy: {theme.extraVersionPriceDisplay} · 1 year hosting &amp;{" "}
                {tier === "Premium" ? "2 revisions" : "1 revision"} · bride-groom.anotype.com link included.
              </small>
            </div>

            <div className="nv-try-a nv-rv is-in">
              <div className="nv-ph">
                <div className="nv-ph-in nv-ph-live">
                  <div
                    className="nv-art"
                    style={{
                      position: "relative",
                      width: "100%",
                      height: "100%",
                      background:
                        "radial-gradient(circle at 75% 20%, rgba(200,165,69,0.22), transparent 55%), linear-gradient(160deg, #0f2038 0%, #162b4a 60%, #0b1729 100%)",
                    }}
                  >
                    
                    <div
                      style={{
                        position: "absolute",
                        inset: "14px",
                        border: "1px solid rgba(200,165,69,0.42)",
                        borderRadius: "20px",
                        pointerEvents: "none",
                      }}
                    />
                    <span
                      style={{
                        position: "absolute",
                        top: "26px",
                        left: "50%",
                        transform: "translateX(-50%)",
                        zIndex: 2,
                        whiteSpace: "nowrap",
                        font: "700 9.5px/1 var(--nv-lato),Lato,sans-serif",
                        letterSpacing: ".2em",
                        textTransform: "uppercase",
                        padding: "6px 12px",
                        borderRadius: "999px",
                        background: "rgba(200,165,69,.16)",
                        border: "1px solid rgba(200,165,69,.5)",
                        color: "#f5edd4",
                      }}
                    >
                      Demo Coming Soon
                    </span>
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        background:
                          "linear-gradient(180deg,rgba(24,14,10,.34) 0%,rgba(24,14,10,.14) 45%,rgba(24,14,10,.76) 100%)",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "flex-end",
                        alignItems: "center",
                        padding: "24px 18px 28px",
                        textAlign: "center",
                        color: "#fffdf9",
                      }}
                    >
                      <small
                        style={{
                          font: "600 10px/1.4 var(--nv-lato),Lato,sans-serif",
                          letterSpacing: ".26em",
                          textTransform: "uppercase",
                          opacity: 0.92,
                          marginBottom: "8px",
                        }}
                      >
                        Together with their families
                      </small>
                      <div
                        style={{
                          font: "italic 500 28px/1.12 var(--nv-playfair),'Playfair Display',Georgia,serif",
                          textShadow: "0 2px 12px rgba(0,0,0,.45)",
                        }}
                      >
                        {name1.trim() || "Simran"}
                        <span style={{ display: "block", fontSize: "18px", opacity: 0.85, margin: "2px 0" }}>
                          &amp;
                        </span>
                        {name2.trim() || "Arjun"}
                      </div>
                      <small style={{ marginTop: "8px", opacity: 0.9, letterSpacing: ".12em" }}>
                        {date}
                      </small>
                    </div>
                  </div>
                </div>
              </div>
              <span className="nv-tag">
                {theme.name} · {tier}
              </span>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
