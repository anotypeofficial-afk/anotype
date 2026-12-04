"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { REVIEWS } from "@/data/site-data";

function HeartRating({ halfStar }: { halfStar?: boolean }) {
  return (
    <span
      className="nv-hearts"
      role="img"
      aria-label={`Rated ${halfStar ? "4.5" : "5"} out of 5`}
    >
      {[0, 1, 2, 3, 4].map((idx) => {
        const isHalf = halfStar && idx === 4;
        return (
          <span key={idx} className={isHalf ? "is-half" : ""}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M12 20s-7-4.6-7-9.6C5 7.4 7 6 8.8 6c1.4 0 2.5.8 3.2 2 .7-1.2 1.8-2 3.2-2C17 6 19 7.4 19 10.4 19 15.4 12 20 12 20z"
                fill="currentColor"
              />
            </svg>
          </span>
        );
      })}
    </span>
  );
}

export function ReviewsSection() {
  const [current, setCurrent] = useState(0);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (REVIEWS.length <= 1) return;
    const id = setInterval(() => {
      setCurrent((c) => (c + 1) % REVIEWS.length);
      setTick((t) => t + 1);
    }, 6500);
    return () => clearInterval(id);
  }, [tick]);

  const go = (idx: number) => {
    if (REVIEWS.length <= 1) return;
    setCurrent((idx + REVIEWS.length) % REVIEWS.length);
    setTick((t) => t + 1);
  };

  const active = REVIEWS[current] || REVIEWS[0];

  return (
    <section className="nv-sec nv-love" id="nv-love" data-knot="true">
      <div className="nv-wrap">
        <div className="nv-head is-c nv-rv">
          <p className="nv-kick">
            <i>First stories · Demo showcase</i>
          </p>
          <h2 className="nv-h2">
            Stories of <em>beautiful beginnings</em>.
          </h2>
          <p className="nv-p">
            We are just getting started. Your celebration can be among the very first couples featured here.
          </p>
        </div>

        <div className="nv-love-g nv-rv">
          <div className="nv-pols">
            {REVIEWS.map((rev, idx) => {
              const on = idx === current;
              return (
                <figure
                  key={rev.couple}
                  className={`nv-pol ${on ? "is-on" : ""}`}
                  style={{ "--r": rev.rotation, cursor: "pointer" } as CSSProperties}
                  aria-hidden={!on}
                  onClick={() => go(idx)}
                >
                  <i className="nv-tape" aria-hidden="true" />
                  <span className="nv-pol-im">
                    <img src={rev.image} alt={rev.couple} loading="lazy" decoding="async" />
                  </span>
                  <figcaption>{rev.couple}</figcaption>
                </figure>
              );
            })}
          </div>

          <div className="nv-notes" aria-live="polite">
            {REVIEWS.map((rev, idx) => {
              const on = idx === current;
              return (
                <blockquote
                  key={rev.couple}
                  className={`nv-nt ${on ? "is-on" : ""}`}
                  aria-hidden={!on}
                >
                  <HeartRating halfStar={rev.halfStar} />
                  <p>“{rev.quote}”</p>
                  <footer>
                    <b>{rev.couple}</b>
                    <small>{rev.role}</small>
                  </footer>
                </blockquote>
              );
            })}
            <span className="nv-nt-seal" aria-hidden="true">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M12 20s-7-4.6-7-9.6C5 7.4 7 6 8.8 6c1.4 0 2.5.8 3.2 2 .7-1.2 1.8-2 3.2-2C17 6 19 7.4 19 10.4 19 15.4 12 20 12 20z"
                  fill="currentColor"
                />
              </svg>
            </span>
          </div>
        </div>

        <div className="nv-love-ctl" role="group" aria-label="Choose a review">
          <button
            type="button"
            className="nv-love-arr"
            aria-label="Previous review"
            onClick={() => go(current - 1)}
          >
            <span aria-hidden="true">←</span>
          </button>
          <div className="nv-love-meta">
            <span className="nv-love-count">
              <b>{String(current + 1).padStart(2, "0")}</b> / {String(REVIEWS.length).padStart(2, "0")}
            </span>
            <span className="nv-love-who">{active.couple}</span>
            <span className="nv-love-bar" aria-hidden="true">
              <i key={tick} style={{ animationDuration: "6500ms" }} />
            </span>
          </div>
          <button
            type="button"
            className="nv-love-arr"
            aria-label="Next review"
            onClick={() => go(current + 1)}
          >
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </section>
  );
}
