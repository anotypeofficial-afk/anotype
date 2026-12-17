"use client";

import { useState, type CSSProperties } from "react";
import Link from "next/link";
import { ComingSoonCover } from "../motion/ComingSoonCover";
import { trackWhatsAppClick } from "@/lib/anotype-backend";
import { getPreviewHref, useAllInvitations } from "@/lib/use-invitations";

export function ThemeCatalogSection() {
  const { themes } = useAllInvitations();
  const featured = themes.slice(0, 8);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activeDot, setActiveDot] = useState(0);

  const handleShare = (themeId: string) => {
    const item = featured.find((t) => t.id === themeId);
    const rel = item ? getPreviewHref(item) : `/preview/theme/${themeId}`;
    const url = typeof window !== "undefined" ? `${window.location.origin}${rel}` : rel;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(url).catch(() => {});
    }
    setCopiedId(themeId);
    setTimeout(() => setCopiedId((prev) => (prev === themeId ? null : prev)), 1800);
  };

  return (
    <section className="nv-sec nv-cat nv-coll" id="nv-coll">
      <div className="nv-wrap">
        <div className="nv-head is-c nv-rv">
          <p className="nv-kick">
            <i>Wedding invitation websites · Demos coming soon</i>
          </p>
          <h2 className="nv-h2">
            Celebrate your story, <em>beautifully</em>.
          </h2>
          <p className="nv-p">
            Bespoke wedding websites built to order. Interactive theme demos are coming soon — pre-book yours on WhatsApp.
          </p>
        </div>

        <div className="nv-pc-row">
          {featured.map((theme, idx) => {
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
                  <Link
                    className="nv-pc-im"
                    aria-label={`${theme.name} details`}
                    tabIndex={-1}
                    href={previewHref}
                  >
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
                    onClick={() =>
                      trackWhatsAppClick({
                        source: "Catalog Preview View",
                        themeId: theme.id,
                        themeName: theme.name,
                        planTier: badge,
                        price: theme.price,
                      })
                    }
                  >
                    <svg viewBox="0 0 24 24" width={17} height={17} aria-hidden="true">
                      <path
                        d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={1.7}
                      />
                      <circle
                        cx={12}
                        cy={12}
                        r={3}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={1.7}
                      />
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
                    <div className="nv-pc-acts">
                      <button
                        type="button"
                        className="nv-pc-share"
                        aria-label={`Share ${theme.name}`}
                        title={copiedId === theme.id ? "Link copied!" : "Share"}
                        style={{ position: "relative" }}
                        onClick={() => handleShare(theme.id)}
                      >
                        <svg
                          viewBox="0 0 24 24"
                          width={16}
                          height={16}
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={1.8}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <circle cx={18} cy={5} r={2.6} />
                          <circle cx={6} cy={12} r={2.6} />
                          <circle cx={18} cy={19} r={2.6} />
                          <path d="M8.3 10.8l7.4-4.4M8.3 13.2l7.4 4.4" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="nv-pc-swipe">
          <div className="nv-pc-dots">
            {featured.map((t, i) => (
              <button
                key={t.id}
                type="button"
                className={activeDot === i ? "is-on" : ""}
                aria-label={`Show ${t.name}`}
                aria-current={activeDot === i ? "true" : undefined}
                onClick={() => setActiveDot(i)}
              />
            ))}
          </div>
          <span>Swipe for more designs</span>
        </div>

        <p className="nv-cat-more">
          <Link className="nv-a" href="/wedding-invitation-templates">
            Browse all designs <span className="nv-arr" aria-hidden="true">→</span>
          </Link>
        </p>
      </div>
    </section>
  );
}
