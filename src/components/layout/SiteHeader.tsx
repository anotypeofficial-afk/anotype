"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { BRAND, whatsappOrderUrl } from "@/config/brand";
import { trackWhatsAppClick } from "@/lib/anotype-backend";

export function SiteHeader({ isHome = true }: { isHome?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 12;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = drawerOpen ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [drawerOpen]);

  const navPrefix = isHome ? "" : "/";

  return (
    <>
      <header
        className={`sh playfair_display_62e2a34d-module__4K6g-a__variable lato_5c1452ca-module__h_iqNq__variable ${
          isHome ? "is-home" : ""
        } ${scrolled ? "is-scrolled" : ""}`}
      >
        <div className="sh-in">
          <Link className="sh-logo" aria-label="ANOTYPE home" href="/">
            <img
              src="/assets/images/logo/anotype-logo.png"
              alt="ANOTYPE"
              width={456}
              height={98}
              decoding="async"
              fetchPriority="high"
              className="sh-logo-wordmark"
            />
          </Link>
          <nav className="sh-links" aria-label="Main">
            <Link href={`${navPrefix}#nv-coll`}>Designs</Link>
            <Link href={`${navPrefix}#nv-evening`}>How it works</Link>
            <Link href={`${navPrefix}#nv-plans`}>Plans</Link>
            <Link href={`${navPrefix}#wedding-planner`}>
              Wedding Planner<em>In plans</em>
            </Link>
            <Link href={`${navPrefix}#nv-studio`}>Custom-made</Link>
          </nav>
          <div className="sh-right">
            <a
              className="sh-help"
              href={whatsappOrderUrl("Hi ANOTYPE, I have a question about a wedding invitation.")}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Contact ANOTYPE on WhatsApp ${BRAND.whatsappDisplay}`}
              style={{ whiteSpace: "nowrap" }}
              onClick={() => trackWhatsAppClick({ source: "Header Phone Pill" })}
            >
              <svg
                width={15}
                height={15}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.8}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.4 2.1L8.1 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.6 1.9z" />
              </svg>
              <span>{BRAND.whatsappDisplay}</span>
            </a>
            <a
              className="sh-signin"
              href={whatsappOrderUrl("Hi ANOTYPE, I would like to order a digital invitation.")}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick({ source: "Header Order CTA" })}
            >
              <svg
                width={15}
                height={15}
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
              <span>Order on WhatsApp</span>
            </a>
            <button
              type="button"
              className="sh-burger"
              aria-label={drawerOpen ? "Close menu" : "Open menu"}
              aria-expanded={drawerOpen}
              aria-controls="sh-drawer"
              onClick={() => setDrawerOpen((o) => !o)}
            >
              <svg
                width={20}
                height={20}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.8}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <div
        className={`sh-drawer playfair_display_62e2a34d-module__4K6g-a__variable lato_5c1452ca-module__h_iqNq__variable ${
          drawerOpen ? "is-open" : ""
        }`}
        id="sh-drawer"
        aria-hidden={!drawerOpen}
      >
        <button
          type="button"
          className="sh-scrim"
          tabIndex={-1}
          aria-label="Close menu"
          onClick={() => setDrawerOpen(false)}
        />
        <div className="sh-sheet">
          <div className="sh-acc">
            <span className="sh-av is-guest">
              <svg
                width={17}
                height={17}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.8}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 4-6 8-6s8 2 8 6" />
              </svg>
            </span>
            <span>
              <b>Welcome to ANOTYPE</b>
              <small>WhatsApp · {BRAND.whatsappDisplay}</small>
            </span>
          </div>
          <nav className="sh-dgroup" aria-label="On this page">
            <p className="sh-dlabel">On this page</p>
            <Link className="sh-i" href={`${navPrefix}#nv-coll`} onClick={() => setDrawerOpen(false)}>
              <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M7 3h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM9 7h6M9 17h6M12 10.5c-1-1.6-3.4-1-2.9.8.3 1 2.9 2.7 2.9 2.7s2.6-1.7 2.9-2.7c.5-1.8-1.9-2.4-2.9-.8z" />
              </svg>
              Designs
            </Link>
            <Link className="sh-i" href={`${navPrefix}#nv-evening`} onClick={() => setDrawerOpen(false)}>
              <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 3l1.9 4.6L18.5 9l-4.6 1.9L12 15.5l-1.9-4.6L5.5 9l4.6-1.4zM18 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z" />
              </svg>
              How it works
            </Link>
            <Link className="sh-i" href={`${navPrefix}#nv-plans`} onClick={() => setDrawerOpen(false)}>
              <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8zM7.5 7.5h.01" />
              </svg>
              Plans
            </Link>
            <Link className="sh-i" href={`${navPrefix}#wedding-planner`} onClick={() => setDrawerOpen(false)}>
              <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-2-4-6-4-6-1s6 1 6 1zm0 0c2-4 6-4 6-1s-6 1-6 1z" />
              </svg>
              Wedding Planner<em className="sh-badge">In plans</em>
            </Link>
            <Link className="sh-i" href={`${navPrefix}#nv-studio`} onClick={() => setDrawerOpen(false)}>
              <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 20l4-1 11-11-3-3L5 16zM14 6l3 3M4 20h6" />
              </svg>
              Custom-made
            </Link>
          </nav>
          <div className="sh-dgroup">
            <p className="sh-dlabel">Order &amp; Catalog</p>
            <a
              className="sh-i"
              role="menuitem"
              href={whatsappOrderUrl("Hi ANOTYPE, I would like to order a digital invitation.")}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                trackWhatsAppClick({ source: "Mobile Drawer Order CTA" });
                setDrawerOpen(false);
              }}
            >
              <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.2-5.1A8.5 8.5 0 1 1 21 11.5z" />
              </svg>
              Order on WhatsApp ({BRAND.whatsappDisplay})
            </a>
            <Link className="sh-i" role="menuitem" href="/wedding-invitation-templates" onClick={() => setDrawerOpen(false)}>
              <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 21V5M8 7h7" />
              </svg>
              All 18 Templates
            </Link>
          </div>
        </div>
      </div>
      <div className="sh-spacer" aria-hidden="true" />
    </>
  );
}
