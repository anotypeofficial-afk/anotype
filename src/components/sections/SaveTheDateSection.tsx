import type { CSSProperties } from "react";
import { ComingSoonCover } from "../motion/ComingSoonCover";
import { whatsappOrderUrl } from "@/config/brand";

const STD_ITEMS = [
  {
    title: "Floral Arch",
    desc: "An opening envelope and a floral arch reveal.",
    stamp: "Best seller",
  },
  {
    title: "Vintage Postcard",
    desc: "A metallic chute reveal and a vintage stamp collage.",
    stamp: "Save the date",
  },
  {
    title: "Road to Forever",
    desc: "A convertible road journey and a tactile wax seal.",
    stamp: "Save the date",
  },
];

export function SaveTheDateSection() {
  return (
    <section className="nv-sec nv-cat nv-std" id="nv-std" data-knot="true">
      <div className="nv-wrap">
        <div className="nv-head is-c nv-rv">
          <p className="nv-kick">
            <i>Save the date · Coming soon</i>
          </p>
          <h2 className="nv-h2">
            Announce your date, <em>coming soon</em>.
          </h2>
          <p className="nv-p">
            Digital Save-the-Date announcements are in development. Right now we are taking orders for custom wedding invitation websites on WhatsApp.
          </p>
        </div>

        <div className="nv-po-row">
          {STD_ITEMS.map((item, idx) => {
            const waHref = whatsappOrderUrl(
              `Hi ANOTYPE, please notify me when the "${item.title}" Save the Date launch opens (or share wedding website options).`
            );
            return (
              <article
                key={item.title}
                className="nv-po nv-rv"
                style={{ "--i": idx } as CSSProperties}
              >
                <a
                  className="nv-po-f"
                  aria-label={`Pre-book or ask about ${item.title} on WhatsApp`}
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="nv-po-im">
                    
                    <ComingSoonCover
                      title={item.title}
                      subtitle="Save the Date · Soon"
                      variant={idx % 2 === 0 ? "pearl" : "navy"}
                    />
                  </span>
                  <i className="nv-stamp nv-po-st">Coming Soon</i>
                  <span className="nv-po-stamp">
                    <span>
                      <small>Status</small>
                      <b>Soon</b>
                    </span>
                  </span>
                </a>
                <div className="nv-po-b">
                  <div>
                    <h3>
                      <a href={waHref} target="_blank" rel="noopener noreferrer">
                        {item.title}
                      </a>
                    </h3>
                    <p>{item.desc}</p>
                  </div>
                  <div className="nv-po-l" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </div>
                  <a className="nv-po-a" href={waHref} target="_blank" rel="noopener noreferrer">
                    Pre-book on WhatsApp <span className="nv-arr" aria-hidden="true">→</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        <p className="nv-cat-more">
          <a
            className="nv-a"
            href={whatsappOrderUrl(
              "Hi ANOTYPE, please notify me when Save the Date websites (Classic ₹499 · Premium ₹699) launch!"
            )}
            target="_blank"
            rel="noopener noreferrer"
          >
            Save the Date (Classic ₹499 · Premium ₹699) — Notify me on WhatsApp <span className="nv-arr" aria-hidden="true">→</span>
          </a>
        </p>
      </div>
    </section>
  );
}
