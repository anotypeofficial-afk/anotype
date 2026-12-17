"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { CheckIcon } from "../motion/CrayonIcons";
import { ComingSoonCover } from "../motion/ComingSoonCover";
import { PICKER_TONES } from "@/data/site-data";
import { whatsappOrderUrl } from "@/config/brand";
import { trackWhatsAppClick } from "@/lib/anotype-backend";
import { useAllInvitations } from "@/lib/use-invitations";

export function TryItSection() {
  const { themes } = useAllInvitations();
  const [name1, setName1] = useState("");
  const [name2, setName2] = useState("");
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [transitioning, setTransitioning] = useState(false);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const rowRef = useRef<HTMLDivElement>(null);

  const current = themes[selectedIdx] || themes[0];
  const tier = current.price >= 1999 ? "Custom" : current.price >= 799 ? "Premium" : "Classic";
  const hasCustomCover =
    Boolean(current.coverImage) && current.coverImage !== "/assets/images/misc/landscape.jpg";
  const display1 = name1.trim() || "Simran";
  const display2 = name2.trim() || "Arjun";

  const updateArrows = () => {
    const row = rowRef.current;
    if (!row) return;
    setAtStart(row.scrollLeft <= 4);
    setAtEnd(row.scrollLeft + row.clientWidth >= row.scrollWidth - 4);
  };

  useEffect(() => {
    updateArrows();
    window.addEventListener("resize", updateArrows, { passive: true });
    return () => window.removeEventListener("resize", updateArrows);
  }, []);

  const handleSelectTheme = (idx: number) => {
    if (idx === selectedIdx) return;
    setTransitioning(true);
    setTimeout(() => {
      setSelectedIdx(idx);
      setTransitioning(false);
    }, 140);
  };

  const scrollRow = (delta: number) => {
    rowRef.current?.scrollBy({ left: delta, behavior: "smooth" });
  };

  const scrollToPlans = () => {
    document.getElementById("nv-plans")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      className="nv-sec nv-try is-band"
      id="nv-try"
      data-knot="true"
      style={{ "--tone": PICKER_TONES[selectedIdx % PICKER_TONES.length] } as CSSProperties}
    >
      <div className="nv-wrap nv-try-g">
        <div className="nv-try-t nv-rv">
          <p className="nv-kick">
            <span className="nv-seal" aria-hidden="true">
              01
            </span>
            <i>Try it now</i>
          </p>
          <h2 className="nv-h2">
            See <em>your names</em> on it.
          </h2>
          <p className="nv-p">
            Type your names and tap a design. This is what your family will open.
          </p>

          <div className="nv-fields">
            <label>
              <span>Your name</span>
              <input
                placeholder="Simran"
                maxLength={18}
                autoComplete="off"
                value={name1}
                onChange={(e) => setName1(e.target.value)}
              />
            </label>
            <i>&amp;</i>
            <label>
              <span>Your partner’s name</span>
              <input
                placeholder="Arjun"
                maxLength={18}
                autoComplete="off"
                value={name2}
                onChange={(e) => setName2(e.target.value)}
              />
            </label>
          </div>

          <p className="nv-lab">
            Choose a design <small>{themes.length} designs</small>
          </p>

          <div
            className={`nv-tpk-wrap ${atStart ? "at-start" : ""} ${atEnd ? "at-end" : ""}`}
          >
            <div className="nv-tpk-row" ref={rowRef} onScroll={updateArrows}>
              {themes.map((t, idx) => {
                const on = idx === selectedIdx;
                const tTier = t.price >= 799 ? "Premium" : "Classic";
                return (
                  <button
                    key={t.id}
                    type="button"
                    className={`nv-tpk ${on ? "is-on" : ""}`}
                    aria-pressed={on}
                    title={`${t.name} · ${tTier}`}
                    onClick={() => handleSelectTheme(idx)}
                  >
                    <span className="nv-tpk-st">
                      {t.coverImage && t.coverImage !== "/assets/images/misc/landscape.jpg" ? (
                        <img
                          src={t.coverImage}
                          alt={t.name}
                          loading="lazy"
                          decoding="async"
                          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                        />
                      ) : (
                        <ComingSoonCover title={t.name} variant={idx % 2 === 0 ? "pearl" : "navy"} compact />
                      )}
                      <span className="nv-tpk-ok" aria-hidden="true">
                        <CheckIcon />
                      </span>
                    </span>
                    <b>{t.name}</b>
                    <small>{t.priceDisplay}</small>
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              className="nv-tpk-arr is-prev"
              aria-label="Previous designs"
              tabIndex={atStart ? -1 : 0}
              onClick={() => scrollRow(-260)}
            >
              <span aria-hidden="true">←</span>
            </button>
            <button
              type="button"
              className="nv-tpk-arr is-next"
              aria-label="More designs"
              tabIndex={atEnd ? -1 : 0}
              onClick={() => scrollRow(260)}
            >
              <span aria-hidden="true">→</span>
            </button>
          </div>

          <div className="nv-try-cta">
            <a
              className="nv-btn"
              href={whatsappOrderUrl(
                `Hi ANOTYPE, I want to order the "${current.name}" (${tier} · ${current.priceDisplay}) invitation for ${display1} & ${display2}.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackWhatsAppClick({
                  source: "Try It Section",
                  themeId: current.id,
                  themeName: current.name,
                  planTier: tier,
                  price: current.price,
                  coupleNames: `${display1} & ${display2}`,
                })
              }
            >
              Order this design on WhatsApp <span className="nv-arr" aria-hidden="true">→</span>
            </a>
            <small className="nv-fine" id="nv-try-fine">
              Free to preview. {current.priceDisplay} only when you publish ·{" "}
              <button
                type="button"
                onClick={scrollToPlans}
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
                Compare plans
              </button>
            </small>
          </div>
        </div>

        <div className="nv-try-a nv-rv">
          <div className={`nv-ph ${transitioning ? "is-out" : ""}`} id="nv-try-ph">
            <div className="nv-ph-in nv-ph-live">
              {current.iframeUrl ? (
                <iframe
                  src={current.iframeUrl}
                  title={`${current.name} live interactive invitation`}
                  style={{ width: "100%", height: "100%", border: 0, background: "#fff" }}
                  loading="lazy"
                />
              ) : (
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
                  {hasCustomCover && (
                    <img
                      src={current.coverImage}
                      alt={current.name}
                      loading="lazy"
                      decoding="async"
                      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
                    />
                  )}
                  <div
                    style={{
                      position: "absolute",
                      inset: "14px",
                      border: "1px solid rgba(200,165,69,0.42)",
                      borderRadius: "20px",
                      pointerEvents: "none",
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background:
                        "linear-gradient(180deg,rgba(15,32,56,.18) 0%,rgba(15,32,56,.10) 45%,rgba(15,32,56,.78) 100%)",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "flex-end",
                      alignItems: "center",
                      padding: "24px 18px 28px",
                      textAlign: "center",
                      color: "#fffdf9",
                    }}
                  >
                    <span
                      style={{
                        position: "absolute",
                        top: "26px",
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
                      {current.status === "live" ? "Live Design" : "Demo Coming Soon"}
                    </span>
                    <small
                      style={{
                        font: "600 10px/1.4 var(--nv-lato),Lato,sans-serif",
                        letterSpacing: ".26em",
                        textTransform: "uppercase",
                        opacity: 0.92,
                        marginBottom: "8px",
                      }}
                    >
                      You are invited
                    </small>
                    <div
                      style={{
                        font: "italic 500 28px/1.12 var(--nv-playfair),'Playfair Display',Georgia,serif",
                        textShadow: "0 2px 12px rgba(0,0,0,.45)",
                      }}
                    >
                      {display1}
                      <span style={{ display: "block", fontSize: "18px", opacity: 0.85, margin: "2px 0" }}>
                        &amp;
                      </span>
                      {display2}
                    </div>
                    <span
                      style={{
                        marginTop: "12px",
                        font: "500 11px/1.2 var(--nv-lato),Lato,sans-serif",
                        padding: "6px 14px",
                        borderRadius: "999px",
                        background: "rgba(255,253,249,.18)",
                        border: "1px solid rgba(255,253,249,.4)",
                        backdropFilter: "blur(4px)",
                      }}
                    >
                      {current.name}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
          <span className="nv-tag" id="nv-try-tag">
            {current.name} · {tier}
          </span>
        </div>
      </div>
    </section>
  );
}
