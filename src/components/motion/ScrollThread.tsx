"use client";

import { useEffect, useRef, useState } from "react";
import { CrayonBlossom, CrayonClover, CrayonHeart, CrayonSparkle } from "./CrayonIcons";

type DotCoord = { left: number; top: number };
type CharmCoord = { left: number; top: number };

interface ThreadGeometry {
  width: number;
  height: number;
  path: string;
  startY: number;
  endY: number;
  dots: DotCoord[];
  charms: CharmCoord[];
}

function renderCharm(index: number) {
  switch (index % 5) {
    case 0:
      return <CrayonBlossom />;
    case 1:
      return <CrayonHeart />;
    case 2:
      return <CrayonClover />;
    case 3:
      return <CrayonSparkle />;
    default:
      return <CrayonBlossom variant="lavender" />;
  }
}

export function ScrollThread() {
  const fgRef = useRef<SVGPathElement>(null);
  const knotsRef = useRef<HTMLDivElement>(null);
  const [geom, setGeom] = useState<ThreadGeometry | null>(null);

  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".nv");
    const host = knotsRef.current;
    if (!root || !host) return;

    const compute = () => {
      const sections = Array.from(root.querySelectorAll<HTMLElement>('[data-knot="true"]'));
      if (sections.length === 0) {
        setGeom(null);
        return;
      }

      const hostRect = host.getBoundingClientRect();
      const rootRect = root.getBoundingClientRect();
      const W = Math.max(320, host.clientWidth || root.clientWidth);
      const H = Math.max(800, Math.round(rootRect.bottom - hostRect.top));

      const relTop = (el: HTMLElement) =>
        Math.round(el.getBoundingClientRect().top - hostRect.top);

      // Place side rails cleanly outside the centered `.nv-wrap` content column on desktop,
      // and along the outer edge on tablet/mobile so cards and text remain unobstructed.
      const wrap = root.querySelector<HTMLElement>("#nv-coll .nv-wrap, #nv-love .nv-wrap, .nv-wrap");
      const wrapRect = wrap?.getBoundingClientRect();
      let leftRail = 12;
      let rightRail = W - 12;
      if (W >= 1080 && wrapRect && wrapRect.width > 0) {
        leftRail = Math.max(20, Math.round(wrapRect.left - hostRect.left - 34));
        rightRail = Math.min(W - 20, Math.round(wrapRect.right - hostRect.left + 34));
      } else if (W >= 768) {
        leftRail = 22;
        rightRail = W - 22;
      }

      const midX = Math.round((leftRail + rightRail) / 2);
      const hero = root.querySelector<HTMLElement>("#nv-hero");
      const firstKnotTop = relTop(sections[0]);
      const heroBottom = hero ? relTop(hero) + hero.offsetHeight : 560;
      const startY = Math.min(firstKnotTop - 120, Math.max(420, heroBottom - 20));
      const startX = rightRail;

      const cornerR = W >= 768 ? 48 : 20;
      const d: string[] = [];
      const dots: DotCoord[] = [];
      const charms: CharmCoord[] = [];

      d.push(`M${startX} ${startY}`);

      sections.forEach((sec, idx) => {
        // Place the seam crossing right in the inter-section margin cushion (6px inside top of section,
        // or 14px inside dark/tinted bands below their scalloped border, well above section headings).
        const isBand = sec.classList.contains("is-band");
        const y = relTop(sec) + (isBand ? 12 : 4);
        const goingLeft = idx % 2 === 0;
        const fromX = goingLeft ? rightRail : leftRail;
        const toX = goingLeft ? leftRail : rightRail;
        const dir = goingLeft ? -1 : 1;

        const r = Math.min(cornerR, Math.max(12, Math.floor((y - startY) * 0.35)));
        const approachY = Math.max(startY + 20, y - r);

        // Travel down active side rail, round smoothly onto horizontal section seam
        d.push(`L${fromX} ${approachY}`);
        d.push(`C${fromX} ${y} ${fromX} ${y} ${fromX + dir * r} ${y}`);

        // Run dead-level along the exact inter-section seam to centered loop
        d.push(`L${midX - dir * 24} ${y}`);
        if (goingLeft) {
          d.push(`c-28 0 -42 -18 -30 -34 c10 -13 30 -8 26 10 c-3 16 -20 24 -44 24`);
        } else {
          d.push(`c28 0 42 -18 30 -34 c-10 -13 -30 -8 -26 10 c3 16 20 24 44 24`);
        }
        charms.push({ left: midX, top: y - 24 });

        // Continue horizontally to opposite rail and curve smoothly down
        d.push(`L${toX - dir * r} ${y}`);
        d.push(`C${toX} ${y} ${toX} ${y} ${toX} ${y + r}`);

        dots.push({
          left: toX,
          top: Math.round(y + Math.min(115, Math.max(r + 28, sec.offsetHeight * 0.18))),
        });
      });

      const lastLeft = sections.length % 2 === 1;
      const lastRail = lastLeft ? leftRail : rightRail;
      const env = root.querySelector<HTMLElement>("#nv-end .nv-env");
      const endAnchorY = env
        ? Math.round(relTop(env) + env.offsetHeight * 0.35)
        : Math.max(H - 420, relTop(sections[sections.length - 1]) + 280);
      const lastTop = relTop(sections[sections.length - 1]);
      const preEndY = Math.max(lastTop + cornerR + 40, endAnchorY - 130);

      d.push(`L${lastRail} ${preEndY}`);
      d.push(
        `C${lastRail} ${Math.round((preEndY + endAnchorY) / 2)} ${midX} ${Math.round(
          (preEndY + endAnchorY) / 2
        )} ${midX} ${endAnchorY}`
      );

      const next: ThreadGeometry = {
        width: W,
        height: H,
        path: d.join(" "),
        startY,
        endY: endAnchorY,
        dots,
        charms,
      };
      setGeom((prev) =>
        prev &&
        prev.width === next.width &&
        prev.height === next.height &&
        prev.path === next.path
          ? prev
          : next
      );
    };

    const rafId = requestAnimationFrame(compute);
    const onResize = () => requestAnimationFrame(compute);
    window.addEventListener("resize", onResize, { passive: true });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => requestAnimationFrame(compute));
    }

    const ro = new ResizeObserver(() => requestAnimationFrame(compute));
    ro.observe(root);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      ro.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!geom) return;
    const fg = fgRef.current;
    const host = knotsRef.current;
    if (!fg || !host || typeof fg.getTotalLength !== "function") return;

    const len = fg.getTotalLength();
    fg.style.strokeDasharray = String(len);

    const updateProgress = () => {
      const hostTop = host.getBoundingClientRect().top;
      const viewportMid = window.innerHeight * 0.58;
      // Convert viewport scanline to host-relative coordinate cleanly
      const scanY = viewportMid - hostTop;
      const span = Math.max(1, geom.endY - geom.startY);
      const pct = Math.max(0, Math.min(1, (scanY - geom.startY) / span));
      fg.style.strokeDashoffset = String(len * (1 - pct));

      const markers = host.querySelectorAll<HTMLElement>("i, b");
      markers.forEach((el) => {
        const y = parseFloat(el.style.top || "0");
        if (scanY >= y) {
          el.classList.add("is-tied");
        } else {
          el.classList.remove("is-tied");
        }
      });
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    return () => window.removeEventListener("scroll", updateProgress);
  }, [geom]);

  useEffect(() => {
    const reveals = Array.from(document.querySelectorAll<HTMLElement>(".nv-rv"));
    const revealEl = (el: HTMLElement) => {
      el.classList.add("is-in");
      const sec = el.closest(".nv-sec");
      if (sec) {
        sec.querySelectorAll(".nv-rv").forEach((c) => c.classList.add("is-in"));
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            revealEl(entry.target as HTMLElement);
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "160px 0px 160px 0px", threshold: 0.01 }
    );

    reveals.forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight + 160) {
        revealEl(el);
      } else {
        io.observe(el);
      }
    });

    const onScroll = () => {
      reveals.forEach((el) => {
        if (!el.classList.contains("is-in") && el.getBoundingClientRect().top < window.innerHeight + 160) {
          revealEl(el);
          io.unobserve(el);
        }
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <>
      <svg
        className="nv-thread"
        aria-hidden="true"
        style={geom ? { height: `${geom.height}px` } : { height: "0px" }}
        viewBox={geom ? `0 0 ${geom.width} ${geom.height}` : "0 0 1 1"}
        preserveAspectRatio="none"
      >
        {geom && (
          <>
            <path className="is-bg" d={geom.path} />
            <path ref={fgRef} className="is-fg" d={geom.path} />
          </>
        )}
      </svg>
      <div ref={knotsRef} className="nv-knots" aria-hidden="true">
        {geom?.dots.map((d, i) => (
          <i key={`dot-${i}`} style={{ left: `${d.left}px`, top: `${d.top}px` }} />
        ))}
        {geom?.charms.map((c, i) => (
          <b key={`charm-${i}`} style={{ left: `${c.left}px`, top: `${c.top}px` }}>
            {renderCharm(i)}
          </b>
        ))}
      </div>
    </>
  );
}
