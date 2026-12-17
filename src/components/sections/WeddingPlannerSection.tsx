"use client";

import { useState } from "react";
import { CheckIcon, HeartSvg, VibeyFaceSvg } from "../motion/CrayonIcons";
import { whatsappOrderUrl } from "@/config/brand";
import { trackWhatsAppClick } from "@/lib/anotype-backend";

export function WeddingPlannerSection() {
  const [open, setOpen] = useState(false);

  return (
    <section className="nv-sec nv-giftsec" id="wedding-planner" data-knot="true">
      <div className="nv-wrap nv-gift-g">
        <div className={`nv-gift ${open ? "is-open" : ""}`} id="nv-giftbox">
          <div className="nv-gift-in">
            <div className="nv-gift-card">
              <div className="nv-gift-h">
                <span>
                  <small>Wedding Planner</small>
                  <b>Simran &amp; Arjun</b>
                </span>
                <em>124 days to go</em>
              </div>
              <div className="nv-gift-s">
                <div>
                  <small>Guests coming</small>
                  <b>
                    95 <u>of 134</u>
                  </b>
                  <i>
                    <s style={{ width: "71%" }} />
                  </i>
                </div>
                <div>
                  <small>Budget booked</small>
                  <b>83%</b>
                  <i>
                    <s style={{ width: "83%" }} />
                  </i>
                </div>
              </div>
              <div className="nv-gift-u">
                <small>Up next</small>
                <span className="is-done">
                  <i>
                    <CheckIcon />
                  </i>
                  Confirm the caterer tasting
                </span>
                <span>
                  <i />
                  Send the Save the Date
                </span>
                <span>
                  <i />
                  Book rooms for family flying in
                </span>
              </div>
            </div>

            <div className="nv-wrapp">
              <i className="nv-rib is-h" />
              <i className="nv-rib is-v" />
              <span className="nv-gtag">
                <span>For Simran &amp; Arjun</span>
                <small>with love, ANOTYPE</small>
              </span>
              <button
                type="button"
                className="nv-btn is-light nv-unwrap"
                onClick={() => setOpen((o) => !o)}
              >
                Unwrap your gift
              </button>
            </div>
          </div>

          <button
            type="button"
            className="nv-bow"
            aria-label="Wrap or unwrap the gift"
            onClick={() => setOpen((o) => !o)}
          >
            <VibeyFaceSvg className="nv-bow-v" />
          </button>

          <i className="nv-stamp is-big">
            Coming soon<small>bundle add-on</small>
          </i>
        </div>

        <div className="nv-rv">
          <p className="nv-kick">
            <span className="nv-seal" aria-hidden="true">
              <HeartSvg />
            </span>
            <i>Included in bundle plans · Coming soon</i>
          </p>
          <h2 className="nv-h2">
            The Wedding Planner. <em>Coming soon.</em>
          </h2>
          <p className="nv-p">
            Digital RSVP, guest list, and wedding planning dashboard — coming soon with upcoming bundle plans.
          </p>
          <ul className="nv-ul">
            <li>
              <CheckIcon />
              <span>
                <b>Guests, by family.</b> Who is coming to which event, food, rooms and pickups.
              </span>
            </li>
            <li>
              <CheckIcon />
              <span>
                <b>A budget that adds up.</b> Planned, booked and paid, with every due date.
              </span>
            </li>
            <li>
              <CheckIcon />
              <span>
                <b>Jobs for the family.</b> Each person gets only their own list on WhatsApp.
              </span>
            </li>
          </ul>
          <a
            className="nv-btn is-ghost"
            href={whatsappOrderUrl(
              "Hi ANOTYPE, please notify me when the Wedding Planner bundle launches (for now I'd like info on the Wedding Website)."
            )}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick({ source: "Wedding Planner Waitlist" })}
          >
            Ask about Wedding Website &amp; upcoming planner <span className="nv-arr" aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
