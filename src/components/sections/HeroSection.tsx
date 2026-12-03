"use client";

import { useEffect, useRef, type CSSProperties } from "react";

interface HeroCardSpec {
  id: "l2" | "l1" | "main" | "r1" | "r2";
  role: "main" | "inner" | "outer";
  imagePath: string;
  bg: string;
  accent: string;
  tiltDeg: number;
  floatDuration: string;
  floatDelay: string;
  parallaxFactor: number;
}

// Toggle to true once bespoke card previews are added under /public/hero/cards/
const USE_HERO_CARD_IMAGES = false;

const HERO_CARDS: HeroCardSpec[] = [
  {
    id: "l2",
    role: "outer",
    imagePath: "/hero/cards/card-2.png",
    bg: "#1f5c57",
    accent: "#d9c287",
    tiltDeg: -19,
    floatDuration: "8.9s",
    floatDelay: "-2.1s",
    parallaxFactor: -0.045,
  },
  {
    id: "l1",
    role: "inner",
    imagePath: "/hero/cards/card-1.png",
    bg: "#7a1f2b",
    accent: "#e8cf91",
    tiltDeg: -9,
    floatDuration: "7.3s",
    floatDelay: "-1.2s",
    parallaxFactor: -0.065,
  },
  {
    id: "main",
    role: "main",
    imagePath: "/hero/cards/card-main.png",
    bg: "#0f2038",
    accent: "#c8a545",
    tiltDeg: 0,
    floatDuration: "6.8s",
    floatDelay: "-0.4s",
    parallaxFactor: -0.1,
  },
  {
    id: "r1",
    role: "inner",
    imagePath: "/hero/cards/card-3.png",
    bg: "#a6701a",
    accent: "#fbf5e4",
    tiltDeg: 9,
    floatDuration: "7.9s",
    floatDelay: "-3.4s",
    parallaxFactor: -0.065,
  },
  {
    id: "r2",
    role: "outer",
    imagePath: "/hero/cards/card-4.png",
    bg: "#3d5a2e",
    accent: "#e3d6b0",
    tiltDeg: 19,
    floatDuration: "9.4s",
    floatDelay: "-1.7s",
    parallaxFactor: -0.045,
  },
];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const clusterRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      if (clusterRef.current) {
        clusterRef.current.style.transform = "translate3d(0, 0, 0) scale(1)";
      }
      return;
    }

    let rafId = 0;
    const getStartScale = () => (window.innerWidth >= 1024 ? 1.32 : window.innerWidth >= 768 ? 1.24 : 1.18);
    const getEndScale = () => (window.innerWidth >= 1024 ? 0.94 : 0.88);

    let currentScale = getStartScale();
    const currentY: Record<string, number> = {};
    HERO_CARDS.forEach((c) => {
      currentY[c.id] = 0;
    });

    if (clusterRef.current) {
      clusterRef.current.style.transform = `translate3d(0, 0, 0) scale(${currentScale.toFixed(3)})`;
    }

    const tick = () => {
      rafId = 0;
      const section = sectionRef.current;
      if (!section) return;

      const scrolled = Math.max(0, window.scrollY || -section.getBoundingClientRect().top);
      const shrinkRange = window.innerWidth >= 1024 ? 340 : 280;
      const t = Math.max(0, Math.min(1, scrolled / shrinkRange));

      const startScale = getStartScale();
      const endScale = getEndScale();
      const targetScale = startScale + (endScale - startScale) * t;
      currentScale = currentScale + (targetScale - currentScale) * 0.16;
      if (Math.abs(targetScale - currentScale) < 0.002) currentScale = targetScale;

      if (clusterRef.current) {
        clusterRef.current.style.transform = `translate3d(0, 0, 0) scale(${currentScale.toFixed(4)})`;
      }

      const progress = Math.max(0, Math.min(360, scrolled));
      let needsMore = Math.abs(targetScale - currentScale) >= 0.002;

      for (const card of HERO_CARDS) {
        const el = cardRefs.current[card.id];
        if (!el) continue;
        const target = progress * card.parallaxFactor;
        const prev = currentY[card.id] ?? 0;
        const next = prev + (target - prev) * 0.16;
        currentY[card.id] = Math.abs(target - next) < 0.08 ? target : next;
        el.style.transform = `translate3d(0, ${currentY[card.id].toFixed(2)}px, 0)`;
        if (Math.abs(target - currentY[card.id]) >= 0.08) {
          needsMore = true;
        }
      }

      if (needsMore) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onScrollOrResize = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const scrollToTry = () => {
    const el = document.getElementById("nv-try");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      const inp = el.querySelector<HTMLInputElement>(".nv-fields input");
      if (inp) setTimeout(() => inp.focus({ preventScroll: true }), 450);
    }
  };

  return (
    <section ref={sectionRef} className="nv-sec nv-hero ahx" id="nv-hero">
      <style>{`
        #nv-hero.ahx {
          position: relative;
          overflow: hidden;
          padding: 58px 18px 248px;
          min-height: clamp(610px, calc(100svh - 68px), 700px);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: flex-start;
          background: var(--paper, #f6f5f2);
          color: var(--ink, #0f2038);
          text-align: center;
        }

        #nv-hero.ahx * {
          box-sizing: border-box;
        }

        /* Top-right rotating circular badge - visible on mobile (smaller) & desktop */
        #nv-hero.ahx .ahx-badge {
          position: absolute;
          top: 12px;
          right: 12px;
          width: 54px;
          height: 54px;
          color: #0f2038;
          opacity: 0.78;
          pointer-events: none;
          z-index: 6;
        }

        #nv-hero.ahx .ahx-badge svg {
          width: 100%;
          height: 100%;
          display: block;
          animation: ahx-spin 18s linear infinite;
          will-change: transform;
        }

        /* Header copy stack */
        #nv-hero.ahx .ahx-head {
          position: relative;
          z-index: 6;
          width: 100%;
          max-width: 780px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        #nv-hero.ahx .ahx-ey {
          margin: 0 0 12px;
          font-family: var(--nv-cormorant), var(--nv-playfair), Georgia, serif;
          font-style: italic;
          font-weight: 500;
          font-size: 14px;
          line-height: 1.3;
          letter-spacing: 0.02em;
          color: #465366;
          opacity: 0;
          animation: ahx-rise 0.65s cubic-bezier(0.22, 1, 0.36, 1) 0.04s forwards;
        }

        #nv-hero.ahx .ahx-h1 {
          margin: 0;
          font-family: var(--nv-cormorant), var(--nv-playfair), Georgia, serif;
          font-weight: 500;
          font-size: clamp(38px, 9.6vw, 42px);
          line-height: 1.02;
          letter-spacing: -0.025em;
          color: #0f2038;
        }

        #nv-hero.ahx .ahx-h1-line {
          display: block;
          opacity: 0;
          animation: ahx-rise 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.14s forwards;
        }

        #nv-hero.ahx .ahx-h1-em {
          display: block;
          font-style: italic;
          font-weight: 500;
          color: #0f2038;
          opacity: 0;
          animation: ahx-rise 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.24s forwards;
        }

        #nv-hero.ahx .ahx-sub {
          margin: 14px auto 20px;
          max-width: 340px;
          font-family: var(--nv-lato), Lato, system-ui, sans-serif;
          font-size: 14px;
          line-height: 1.55;
          color: #505a68;
          opacity: 0;
          animation: ahx-rise 0.65s cubic-bezier(0.22, 1, 0.36, 1) 0.32s forwards;
        }

        #nv-hero.ahx .ahx-sub .ahx-more {
          display: none;
        }

        /* Centered CTA pills */
        #nv-hero.ahx .ahx-ctas {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: center;
          gap: 10px;
          opacity: 0;
          animation: ahx-rise 0.65s cubic-bezier(0.22, 1, 0.36, 1) 0.4s forwards;
        }

        #nv-hero.ahx .ahx-btn-primary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          min-height: 44px;
          padding: 0 20px;
          border: 0;
          border-radius: 999px;
          background: #0f2038;
          color: #f6f5f2;
          font-family: var(--nv-lato), Lato, system-ui, sans-serif;
          font-size: 13.5px;
          font-weight: 700;
          cursor: pointer;
          box-shadow: 0 12px 24px -12px rgba(15, 32, 56, 0.55);
          transition: transform 0.22s ease, background-color 0.22s ease;
        }

        #nv-hero.ahx .ahx-btn-primary:hover {
          background: #183154;
          transform: translateY(-2px);
        }

        #nv-hero.ahx .ahx-btn-secondary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-height: 44px;
          padding: 0 18px;
          border: 1px solid rgba(15, 32, 56, 0.24);
          border-radius: 999px;
          background: #ffffff;
          color: #0f2038;
          font-family: var(--nv-lato), Lato, system-ui, sans-serif;
          font-size: 13.5px;
          font-weight: 700;
          text-decoration: none;
          transition: transform 0.22s ease, border-color 0.22s ease, background-color 0.22s ease;
        }

        #nv-hero.ahx .ahx-btn-secondary:hover {
          border-color: #0f2038;
          background: #fcfbf9;
          transform: translateY(-2px);
        }

        /* Mobile trust line centered under buttons */
        #nv-hero.ahx .ahx-trust-mob {
          margin: 14px auto 0;
          font-family: var(--nv-lato), Lato, system-ui, sans-serif;
          font-size: 11.5px;
          line-height: 1.4;
          color: #5a6473;
          opacity: 0;
          animation: ahx-rise 0.65s cubic-bezier(0.22, 1, 0.36, 1) 0.48s forwards;
        }

        /* Stage for cards, connectors, glass callouts, and desktop corner trust */
        #nv-hero.ahx .ahx-stage {
          position: absolute;
          left: 50%;
          bottom: 0;
          transform: translateX(-50%);
          width: min(1140px, 100%);
          height: 360px;
          pointer-events: none;
          z-index: 3;
        }

        /* Scroll-responsive scale cluster anchored to center-bottom edge */
        #nv-hero.ahx .ahx-cards-cluster {
          position: absolute;
          inset: 0;
          transform-origin: center bottom;
          transform: translate3d(0, 0, 0) scale(1.18);
          will-change: transform;
        }

        #nv-hero.ahx .ahx-connectors,
        #nv-hero.ahx .ahx-glass,
        #nv-hero.ahx .ahx-trust-desk,
        #nv-hero.ahx .ahx-card-pos.is-outer {
          display: none;
        }

        /* Card Parallax -> Staggered Position -> Gentle Float */
        #nv-hero.ahx .ahx-card-par {
          position: absolute;
          left: 50%;
          bottom: 0;
          will-change: transform;
        }

        #nv-hero.ahx .ahx-card-pos {
          opacity: 0;
          transform: translate3d(var(--tx, -50%), 64px, 0) rotate(var(--rot, 0deg));
          animation: ahx-card-in 0.85s cubic-bezier(0.22, 1, 0.36, 1) var(--in-delay, 0.48s) forwards;
          will-change: transform, opacity;
        }

        #nv-hero.ahx .ahx-card-float {
          width: var(--cw, 130px);
          height: var(--ch, 208px);
          border-radius: 12px;
          overflow: hidden;
          position: relative;
          box-shadow: 0 22px 44px -22px rgba(15, 32, 56, 0.52);
          border: 1px solid rgba(255, 255, 255, 0.16);
          animation: ahx-float var(--f-dur, 7s) ease-in-out var(--f-del, 0s) infinite;
          will-change: transform;
        }

        /* Base compact/target card sizing (scaled up at y=0, shrinks to compact on scroll) */
        #nv-hero.ahx .ahx-par-main {
          z-index: 5;
          bottom: -36px;
        }
        #nv-hero.ahx .ahx-pos-main {
          --tx: -50%;
          --rot: 0deg;
          --in-delay: 0.44s;
        }
        #nv-hero.ahx .ahx-pos-main .ahx-card-float {
          --cw: 138px;
          --ch: 220px;
        }

        #nv-hero.ahx .ahx-par-l1 {
          z-index: 4;
          bottom: -24px;
        }
        #nv-hero.ahx .ahx-pos-l1 {
          --tx: calc(-50% - 94px);
          --rot: -9deg;
          --in-delay: 0.54s;
        }
        #nv-hero.ahx .ahx-pos-l1 .ahx-card-float {
          --cw: 104px;
          --ch: 168px;
        }

        #nv-hero.ahx .ahx-par-r1 {
          z-index: 4;
          bottom: -24px;
        }
        #nv-hero.ahx .ahx-pos-r1 {
          --tx: calc(-50% + 94px);
          --rot: 9deg;
          --in-delay: 0.58s;
        }
        #nv-hero.ahx .ahx-pos-r1 .ahx-card-float {
          --cw: 104px;
          --ch: 168px;
        }

        /* Pure stationery color-block placeholder treatment */
        #nv-hero.ahx .ahx-card-surface {
          width: 100%;
          height: 100%;
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: flex-start;
          padding: 18px 12px;
        }

        #nv-hero.ahx .ahx-card-surface::before {
          content: "";
          position: absolute;
          inset: 7px;
          border-radius: 8px;
          border: 1px solid rgba(255, 255, 255, 0.22);
          pointer-events: none;
        }

        #nv-hero.ahx .ahx-card-seal {
          width: 30px;
          height: 30px;
          margin-top: 12px;
          border-radius: 999px;
          border: 1px solid var(--card-accent, rgba(246, 245, 242, 0.72));
          position: relative;
          opacity: 0.85;
        }

        #nv-hero.ahx .ahx-card-seal::after {
          content: "";
          position: absolute;
          inset: 6px;
          border-radius: 999px;
          background: var(--card-accent, #f6f5f2);
          opacity: 0.28;
        }

        #nv-hero.ahx .ahx-pos-main .ahx-card-seal {
          width: 44px;
          height: 44px;
          margin-top: 18px;
        }

        #nv-hero.ahx .ahx-card-rule {
          width: 34px;
          height: 1px;
          margin-top: 12px;
          background: var(--card-accent, rgba(246, 245, 242, 0.65));
          opacity: 0.6;
        }

        #nv-hero.ahx .ahx-card-arch {
          margin-top: auto;
          width: 72%;
          height: 54%;
          border: 1px solid rgba(255, 255, 255, 0.16);
          border-bottom: 0;
          border-radius: 999px 999px 0 0;
        }

        #nv-hero.ahx .ahx-card-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        /* md: 768px enhancement */
        @media (min-width: 768px) {
          #nv-hero.ahx {
            padding: 64px 28px 286px;
            min-height: clamp(660px, calc(100svh - 70px), 760px);
          }

          #nv-hero.ahx .ahx-cards-cluster {
            transform: translate3d(0, 0, 0) scale(1.24);
          }

          #nv-hero.ahx .ahx-badge {
            top: 18px;
            right: 24px;
            width: 68px;
            height: 68px;
          }

          #nv-hero.ahx .ahx-ey {
            font-size: 15px;
          }

          #nv-hero.ahx .ahx-h1 {
            font-size: clamp(48px, 6.2vw, 60px);
          }

          #nv-hero.ahx .ahx-sub {
            max-width: 440px;
            font-size: 15px;
          }

          #nv-hero.ahx .ahx-sub .ahx-more {
            display: inline;
          }

          #nv-hero.ahx .ahx-pos-main .ahx-card-float {
            --cw: 150px;
            --ch: 240px;
          }

          #nv-hero.ahx .ahx-pos-l1 {
            --tx: calc(-50% - 114px);
          }

          #nv-hero.ahx .ahx-pos-r1 {
            --tx: calc(-50% + 114px);
          }

          #nv-hero.ahx .ahx-pos-l1 .ahx-card-float,
          #nv-hero.ahx .ahx-pos-r1 .ahx-card-float {
            --cw: 110px;
            --ch: 176px;
          }
        }

        /* lg: 1024px+ Desktop full composition */
        @media (min-width: 1024px) {
          #nv-hero.ahx {
            padding: 52px 32px 326px;
            min-height: clamp(720px, calc(100svh - 72px), 840px);
          }

          #nv-hero.ahx .ahx-cards-cluster {
            transform: translate3d(0, 0, 0) scale(1.32);
          }

          #nv-hero.ahx .ahx-badge {
            top: 22px;
            right: 32px;
            width: 78px;
            height: 78px;
          }

          #nv-hero.ahx .ahx-h1 {
            font-size: clamp(64px, 5.4vw, 78px);
          }

          #nv-hero.ahx .ahx-sub {
            margin: 16px auto 22px;
            max-width: 470px;
            font-size: 15.5px;
          }

          #nv-hero.ahx .ahx-trust-mob {
            display: none;
          }

          #nv-hero.ahx .ahx-stage {
            height: 390px;
          }

          #nv-hero.ahx .ahx-card-pos.is-outer {
            display: block;
          }

          #nv-hero.ahx .ahx-par-main {
            bottom: -44px;
          }
          #nv-hero.ahx .ahx-pos-main .ahx-card-float {
            --cw: 154px;
            --ch: 244px;
          }

          #nv-hero.ahx .ahx-par-l1 {
            bottom: -22px;
          }
          #nv-hero.ahx .ahx-pos-l1 {
            --tx: calc(-50% - 122px);
          }
          #nv-hero.ahx .ahx-pos-l1 .ahx-card-float {
            --cw: 112px;
            --ch: 178px;
          }

          #nv-hero.ahx .ahx-par-r1 {
            bottom: -22px;
          }
          #nv-hero.ahx .ahx-pos-r1 {
            --tx: calc(-50% + 122px);
          }
          #nv-hero.ahx .ahx-pos-r1 .ahx-card-float {
            --cw: 112px;
            --ch: 178px;
          }

          #nv-hero.ahx .ahx-par-l2 {
            z-index: 3;
            bottom: 8px;
          }
          #nv-hero.ahx .ahx-pos-l2 {
            --tx: calc(-50% - 216px);
            --rot: -19deg;
            --in-delay: 0.66s;
          }
          #nv-hero.ahx .ahx-pos-l2 .ahx-card-float {
            --cw: 102px;
            --ch: 160px;
          }

          #nv-hero.ahx .ahx-par-r2 {
            z-index: 3;
            bottom: 8px;
          }
          #nv-hero.ahx .ahx-pos-r2 {
            --tx: calc(-50% + 216px);
            --rot: 19deg;
            --in-delay: 0.7s;
          }
          #nv-hero.ahx .ahx-pos-r2 .ahx-card-float {
            --cw: 102px;
            --ch: 160px;
          }

          /* Curved subtle connectors */
          #nv-hero.ahx .ahx-connectors {
            display: block;
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
            z-index: 1;
            opacity: 0;
            animation: ahx-fade 0.8s ease 0.72s forwards;
          }

          /* Frosted glass info cards safely inset from screen edges */
          #nv-hero.ahx .ahx-glass {
            display: block;
            position: absolute;
            width: 164px;
            padding: 12px 14px;
            border-radius: 12px;
            background: rgba(255, 255, 255, 0.8);
            backdrop-filter: blur(10px);
            -webkit-backdrop-filter: blur(10px);
            border: 1px solid rgba(15, 32, 56, 0.12);
            box-shadow: 0 16px 32px -20px rgba(15, 32, 56, 0.3);
            text-align: left;
            z-index: 6;
            opacity: 0;
            animation: ahx-card-in 0.75s cubic-bezier(0.22, 1, 0.36, 1) 0.72s forwards;
          }

          #nv-hero.ahx .ahx-glass b {
            display: block;
            margin-bottom: 3px;
            font-family: var(--nv-lato), Lato, system-ui, sans-serif;
            font-size: 12px;
            font-weight: 700;
            color: #0f2038;
          }

          #nv-hero.ahx .ahx-glass span {
            display: block;
            font-family: var(--nv-lato), Lato, system-ui, sans-serif;
            font-size: 11px;
            line-height: 1.4;
            color: #505a68;
          }

          #nv-hero.ahx .ahx-glass.is-left {
            left: clamp(20px, 3vw, 44px);
            top: 68px;
            --tx: 0px;
            --rot: -5deg;
          }

          #nv-hero.ahx .ahx-glass.is-right {
            right: clamp(20px, 3vw, 44px);
            top: 48px;
            --tx: 0px;
            --rot: 5deg;
          }

          /* Desktop bottom-corner trust points */
          #nv-hero.ahx .ahx-trust-desk {
            display: block;
            position: absolute;
            bottom: 18px;
            font-family: var(--nv-lato), Lato, system-ui, sans-serif;
            font-size: 11.5px;
            line-height: 1.5;
            color: #505a68;
            z-index: 7;
            opacity: 0;
            animation: ahx-fade 0.65s ease 0.65s forwards;
          }

          #nv-hero.ahx .ahx-trust-desk.is-left {
            left: clamp(20px, 3vw, 44px);
            text-align: left;
          }

          #nv-hero.ahx .ahx-trust-desk.is-right {
            right: clamp(20px, 3vw, 44px);
            text-align: right;
          }
        }

        @keyframes ahx-spin {
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes ahx-rise {
          from {
            opacity: 0;
            transform: translate3d(0, 18px, 0);
          }
          to {
            opacity: 1;
            transform: translate3d(0, 0, 0);
          }
        }

        @keyframes ahx-fade {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes ahx-card-in {
          from {
            opacity: 0;
            transform: translate3d(var(--tx, -50%), 64px, 0) rotate(var(--rot, 0deg));
          }
          to {
            opacity: 1;
            transform: translate3d(var(--tx, -50%), 0, 0) rotate(var(--rot, 0deg));
          }
        }

        @keyframes ahx-float {
          0%, 100% {
            transform: translate3d(0, 0, 0) rotate(0deg);
          }
          50% {
            transform: translate3d(0, -6px, 0) rotate(1deg);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          #nv-hero.ahx .ahx-badge svg,
          #nv-hero.ahx .ahx-card-float {
            animation: none !important;
          }

          #nv-hero.ahx .ahx-cards-cluster {
            transform: translate3d(0, 0, 0) scale(1) !important;
          }

          #nv-hero.ahx .ahx-ey,
          #nv-hero.ahx .ahx-h1-line,
          #nv-hero.ahx .ahx-h1-em,
          #nv-hero.ahx .ahx-sub,
          #nv-hero.ahx .ahx-ctas,
          #nv-hero.ahx .ahx-trust-mob,
          #nv-hero.ahx .ahx-trust-desk,
          #nv-hero.ahx .ahx-connectors {
            opacity: 1 !important;
            transform: none !important;
            animation: none !important;
          }

          #nv-hero.ahx .ahx-card-pos,
          #nv-hero.ahx .ahx-glass {
            opacity: 1 !important;
            transform: translate3d(var(--tx, -50%), 0, 0) rotate(var(--rot, 0deg)) !important;
            animation: none !important;
          }
        }
      `}</style>

      {/* Top-right rotating circular badge */}
      <div className="ahx-badge" aria-hidden="true">
        <svg viewBox="0 0 100 100">
          <defs>
            <path
              id="ahx-circle-path"
              d="M50 50 m-37 0 a37 37 0 1 1 74 0 a37 37 0 1 1 -74 0"
            />
          </defs>
          <circle cx={50} cy={50} r={47} fill="none" stroke="currentColor" strokeOpacity={0.28} strokeWidth={0.8} />
          <circle cx={50} cy={50} r={25} fill="none" stroke="currentColor" strokeOpacity={0.18} strokeWidth={0.7} />
          <text fontSize="10.2" letterSpacing="3.4" fill="currentColor" fontFamily="var(--nv-lato), sans-serif">
            <textPath href="#ahx-circle-path">EVERY CELEBRATION · ANOTYPE ·</textPath>
          </text>
        </svg>
      </div>

      {/* Centered Editorial Copy Stack */}
      <div className="ahx-head">
        <p className="ahx-ey">Digital invitations · Every celebration</p>

        <h1 className="ahx-h1">
          <span className="ahx-h1-line">It all begins the moment</span>
          <span className="ahx-h1-em">they open it.</span>
        </h1>

        <p className="ahx-sub">
          A wedding invitation that opens like a gift, in one link your whole family can tap.
          <span className="ahx-more">
            {" "}
            Design it yourself tonight, or have it custom-made by our studio.
          </span>
        </p>

        <div className="ahx-ctas">
          <button type="button" className="ahx-btn-primary" onClick={scrollToTry}>
            Try it with your names <span aria-hidden="true">→</span>
          </button>
          <a href="#nv-evening" className="ahx-btn-secondary">
            See how it works
          </a>
        </div>

        <p className="ahx-trust-mob">
          Free to design · From ₹599 · Pay only when you publish
        </p>
      </div>

      {/* Hero Product Stage (Bottom-cropped 5-card ring + Desktop callouts/trust) */}
      <div className="ahx-stage">
        <svg className="ahx-connectors" viewBox="0 0 1140 390" fill="none" aria-hidden="true">
          <path
            d="M 192 146 C 250 225, 325 255, 425 258"
            stroke="rgba(15, 32, 56, 0.18)"
            strokeWidth="1.2"
          />
          <path
            d="M 948 128 C 890 218, 815 255, 715 258"
            stroke="rgba(15, 32, 56, 0.18)"
            strokeWidth="1.2"
          />
        </svg>

        <div className="ahx-glass is-left">
          <b>Opens like a gift</b>
          <span>Tap the seal and the card unfolds.</span>
        </div>

        <div className="ahx-glass is-right">
          <b>One link, whole family</b>
          <span>Share on WhatsApp in a tap.</span>
        </div>

        <div ref={clusterRef} className="ahx-cards-cluster">
          {HERO_CARDS.map((card) => (
            <div
              key={card.id}
              ref={(el) => {
                cardRefs.current[card.id] = el;
              }}
              className={`ahx-card-par ahx-par-${card.id}`}
            >
              <div className={`ahx-card-pos ahx-pos-${card.id} is-${card.role}`}>
                <div
                  className="ahx-card-float"
                  style={
                    {
                      backgroundColor: card.bg,
                      "--card-accent": card.accent,
                      "--f-dur": card.floatDuration,
                      "--f-del": card.floatDelay,
                    } as CSSProperties
                  }
                >
                  {USE_HERO_CARD_IMAGES ? (
                    <img
                      className="ahx-card-img"
                      src={card.imagePath}
                      alt=""
                      decoding="async"
                    />
                  ) : (
                    <div className="ahx-card-surface" aria-hidden="true">
                      <span className="ahx-card-seal" />
                      <span className="ahx-card-rule" />
                      <span className="ahx-card-arch" />
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="ahx-trust-desk is-left">
          Free to design
          <br />
          From ₹599
        </div>
        <div className="ahx-trust-desk is-right">
          Pay only when
          <br />
          you publish
        </div>
      </div>
    </section>
  );
}
