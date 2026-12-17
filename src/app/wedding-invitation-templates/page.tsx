"use client";

import { useMemo, useState, type CSSProperties } from "react";
import Link from "next/link";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { ComingSoonCover } from "@/components/motion/ComingSoonCover";
import { CrayonFilterDefs } from "@/components/motion/CrayonIcons";
import { FONT_VAR_CLASSES } from "@/data/site-data";
import { getPreviewHref, useAllInvitations } from "@/lib/use-invitations";

export default function TemplatesCatalogPage() {
  const { themes } = useAllInvitations();
  const [tierFilter, setTierFilter] = useState<"all" | "live" | "classic" | "premium">("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return themes.filter((t) => {
      if (tierFilter === "live" && t.status !== "live" && !t.iframeUrl) return false;
      if (tierFilter === "classic" && t.price >= 799) return false;
      if (tierFilter === "premium" && t.price < 799) return false;
      if (!q) return true;
      return (
        t.name.toLowerCase().includes(q) ||
        t.tagline.toLowerCase().includes(q) ||
        t.tags.some((tag) => tag.toLowerCase().includes(q))
      );
    });
  }, [themes, tierFilter, query]);

  return (
    <div className={`nv ${FONT_VAR_CLASSES}`} id="nv">
      <CrayonFilterDefs />
      <SiteHeader isHome={false} />
      <main className="nv-page">
        <section className="nv-sec nv-cat nv-coll" style={{ paddingTop: "56px", paddingBottom: "88px" }}>
          <div className="nv-wrap">
            <div className="nv-head is-c">
              <p className="nv-kick">
                <i>All {themes.length} designs · Demos coming soon</i>
              </p>
              <h1 className="nv-h2" style={{ fontSize: "clamp(32px, 5vw, 54px)" }}>
                Wedding invitation <em>templates</em>.
              </h1>
              <p className="nv-p">
                Our full interactive website demos are being crafted. Pick any style below to preview the layout and pre-book on WhatsApp.
              </p>
            </div>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "14px",
                alignItems: "center",
                justifyContent: "center",
                margin: "24px auto 38px",
                maxWidth: "720px",
              }}
            >
              <div className="nv-seg" role="tablist" aria-label="Filter by plan tier">
                {(
                  [
                    ["all", `All (${themes.length})`],
                    ["live", "Live Demos"],
                    ["premium", "Premium · ₹799+"],
                    ["classic", "Classic · ₹599"],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={tierFilter === key}
                    className={tierFilter === key ? "is-on" : ""}
                    onClick={() => setTierFilter(key)}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search theme or style (e.g. Floral, Nikah, Beach)…"
                aria-label="Search templates"
                style={{
                  height: "44px",
                  padding: "0 18px",
                  borderRadius: "999px",
                  border: "1px solid var(--line, #e0ded8)",
                  background: "var(--card, #fcfbf9)",
                  color: "var(--ink, #131b26)",
                  fontSize: "14px",
                  minWidth: "260px",
                  flex: "1 1 260px",
                }}
              />
            </div>

            <div className="nv-pc-row">
              {filtered.map((theme, idx) => {
                const hasCustomCover =
                  Boolean(theme.coverImage) &&
                  theme.coverImage !== "/assets/images/misc/landscape.jpg";
                const badge =
                  theme.status === "live" || theme.iframeUrl
                    ? "Live Demo"
                    : theme.price >= 1999
                    ? "Custom"
                    : theme.price >= 799
                    ? "Premium"
                    : "Classic";
                const previewHref = getPreviewHref(theme);
                return (
                  <article
                    key={theme.id}
                    className="nv-pc nv-rv is-in"
                    style={{ "--i": idx } as CSSProperties}
                  >
                    <div className="nv-pc-media">
                      <Link className="nv-pc-im" href={previewHref}>
                        {hasCustomCover ? (
                          <img
                            src={theme.coverImage}
                            alt={theme.name}
                            loading="lazy"
                            decoding="async"
                            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                          />
                        ) : (
                          <ComingSoonCover
                            title={theme.name}
                            subtitle={theme.status === "live" ? "Live Invite Demo" : "Interactive Demo Soon"}
                            variant={idx % 2 === 0 ? "pearl" : "navy"}
                          />
                        )}
                        <span className="nv-pc-badge">{badge}</span>
                      </Link>
                      <Link
                        className="nv-pc-eye"
                        aria-label={`Live preview of ${theme.name}`}
                        title="Live preview"
                        href={previewHref}
                      >
                        <svg viewBox="0 0 24 24" width={17} height={17} aria-hidden="true">
                          <path
                            d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth={1.7}
                          />
                          <circle cx={12} cy={12} r={3} fill="none" stroke="currentColor" strokeWidth={1.7} />
                        </svg>
                      </Link>
                    </div>
                    <div className="nv-pc-t">
                      <h3>
                        <Link href={previewHref}>{theme.name}</Link>
                      </h3>
                      <p>{theme.tagline}</p>
                      <div className="nv-pc-f">
                        <span>{theme.priceDisplay}</span>
                        <Link
                          href={previewHref}
                          style={{ fontSize: "13px", fontWeight: 700, color: "var(--wine, #0f2038)" }}
                        >
                          Preview →
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
