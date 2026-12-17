"use client";

import Link from "next/link";
import { BRAND, whatsappOrderUrl } from "@/config/brand";
import { trackWhatsAppClick } from "@/lib/anotype-backend";

export function SiteFooter() {
  return (
    <footer className="nv-foot2">
      <div className="nv-foot2-in">
        <div className="nv-foot2-brand">
          <span className="nv-logo">
            <img
              src="/assets/images/logo/anotype-logo.png"
              alt="ANOTYPE"
              width={456}
              height={98}
              loading="lazy"
              decoding="async"
              className="nv-logo-wordmark"
            />
          </span>
          <p>Digital Invitations · Every Celebration.</p>
          <a className="nv-foot2-mail" href={`mailto:${BRAND.email}`}>
            {BRAND.email}
          </a>
          <a
            className="nv-foot2-mail"
            href={whatsappOrderUrl("Hi ANOTYPE, I want to know more about your invitations.")}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick({ source: "Footer WhatsApp" })}
          >
            WhatsApp · {BRAND.whatsappDisplay}
          </a>
        </div>
        <nav className="nv-foot2-col" aria-label="Product">
          <b>Product</b>
          <ul>
            <li>
              <Link href="/wedding-invitation-templates">Wedding Templates</Link>
            </li>
            <li>
              <Link href="/#nv-std">Save The Dates</Link>
            </li>
            <li>
              <Link href="/#nv-canva">Digital &amp; Video Cards</Link>
            </li>
            <li>
              <Link href="/#nv-evening">How It Works</Link>
            </li>
            <li>
              <Link href="/#nv-plans">Pricing</Link>
            </li>
            <li>
              <Link href="/#nv-family">RSVP</Link>
            </li>
            <li>
              <Link href="/#nv-evening">WhatsApp Brief</Link>
            </li>
          </ul>
        </nav>
        <nav className="nv-foot2-col" aria-label="Company">
          <b>Company</b>
          <ul>
            <li>
              <Link href="/#nv-hero">About</Link>
            </li>
            <li>
              <Link href="/#nv-love">Stories</Link>
            </li>
            <li>
              <a
                href={whatsappOrderUrl("Hi ANOTYPE, I would like to get in touch.")}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick({ source: "Footer Contact" })}
              >
                Contact
              </a>
            </li>
          </ul>
        </nav>
        <nav className="nv-foot2-col" aria-label="Legal">
          <b>Legal</b>
          <ul>
            <li>
              <Link href="/#nv-ask">Privacy</Link>
            </li>
            <li>
              <Link href="/#nv-ask">Terms</Link>
            </li>
            <li>
              <Link href="/#nv-ask">Refund policy</Link>
            </li>
            <li>
              <Link href="/#nv-ask">Cookies</Link>
            </li>
          </ul>
        </nav>
      </div>
      <div className="nv-foot2-bottom">
        <a
          href="https://www.instagram.com/anotype.official/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="ANOTYPE on Instagram (@anotype.official)"
        >
          <svg
            width={22}
            height={22}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.75}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x={2} y={2} width={20} height={20} rx={5} ry={5} />
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
            <line x1={17.5} y1={6.5} x2={17.51} y2={6.5} />
          </svg>
        </a>
        <small>© 2026 ANOTYPE · @anotype.official · All rights reserved.</small>
      </div>
    </footer>
  );
}
