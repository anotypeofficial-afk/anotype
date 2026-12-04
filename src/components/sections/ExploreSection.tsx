"use client";

import type { CSSProperties } from "react";
import { HeartSvg } from "../motion/CrayonIcons";

const EXPLORE_CARDS = [
  {
    target: "nv-coll",
    img: "/assets/images/landing/ex1.webp",
    stampTop: "From",
    stampMain: "₹599",
    kicker: "Wedding website · Live now",
    title: "Wedding invitations",
    desc: "Events, RSVP, maps and music in one custom link.",
    cta: "Explore",
  },
  {
    target: "nv-std",
    img: "/assets/images/landing/ex2.webp",
    stampTop: "Status",
    stampMain: "Soon",
    kicker: "Announcement · Coming soon",
    title: "Save the dates",
    desc: "Digital date announcements — launching soon.",
    cta: "Coming soon",
  },
  {
    target: "nv-canva",
    img: "/assets/images/landing/ex3.webp",
    stampTop: "Status",
    stampMain: "Soon",
    kicker: "Digital cards · Coming soon",
    title: "Digital & video cards",
    desc: "Vertical WhatsApp cards & reels — launching soon.",
    cta: "Coming soon",
  },
];

export function ExploreSection() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="nv-sec nv-ex is-band" id="nv-explore">
      <div className="nv-wrap">
        <div className="nv-head is-c nv-rv">
          <p className="nv-kick">
            <i>Explore</i>
          </p>
          <h2 className="nv-h2">
            Three ways to <em>invite</em>.
          </h2>
          <p className="nv-p">Handcrafted designs for every moment of your celebration.</p>
        </div>
        <div className="nv-ex-row">
          {EXPLORE_CARDS.map((card, i) => (
            <button
              key={card.target}
              type="button"
              className="nv-xe nv-rv"
              style={{ "--i": i } as CSSProperties}
              onClick={() => scrollTo(card.target)}
            >
              <span className="nv-xe-v">
                <span className="nv-xe-back" />
                <span className="nv-xe-flap" />
                <span className="nv-xe-card">
                  <img src={card.img} alt="" loading="lazy" decoding="async" />
                </span>
                <span className="nv-xe-pocket" />
                <span className="nv-xe-seal">
                  <HeartSvg />
                </span>
                <span className="nv-xe-stamp">
                  <small>{card.stampTop}</small>
                  <b>{card.stampMain}</b>
                </span>
              </span>
              <span className="nv-xe-t">
                <small>{card.kicker}</small>
                <b>{card.title}</b>
                <span>{card.desc}</span>
                <i>
                  {card.cta} <span className="nv-arr" aria-hidden="true">→</span>
                </i>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
