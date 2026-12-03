"use client";

import { useEffect } from "react";

/**
 * Sets --app-vh / --app-vw / --stable-vh / --stable-vw on documentElement,
 * matching the site's original stable-viewport behavior without blocking initial render.
 */
export function ViewportVars() {
  useEffect(() => {
    const BP = 900;
    let lastWidth: number | undefined;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const vw = () =>
      Math.round((window.visualViewport && window.visualViewport.width) || window.innerWidth);
    const lh = () => Math.round(window.innerHeight);
    const vvh = () =>
      Math.round((window.visualViewport && window.visualViewport.height) || window.innerHeight);
    const mob = (w: number) => w <= BP;

    const apply = (reason: string) => {
      const root = document.documentElement;
      const w = vw();
      const wc = lastWidth !== undefined && w !== lastWidth;
      const layout = reason === "init" || reason === "orientation" || reason === "resize" || wc;
      if (mob(w) && !layout) {
        root.style.setProperty("--app-vw", `${w}px`);
        root.style.setProperty("--stable-vw", `${w}px`);
        return;
      }
      lastWidth = w;
      const h = mob(w) ? Math.max(lh(), vvh()) : lh();
      root.style.setProperty("--app-vh", `${h}px`);
      root.style.setProperty("--app-vw", `${w}px`);
      root.style.setProperty("--stable-vh", `${h}px`);
      root.style.setProperty("--stable-vw", `${w}px`);
    };

    const deb = (reason: string) => {
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => apply(reason), 0);
    };

    apply("init");

    const vv = window.visualViewport;
    const onVvResize = () => {
      if (vw() !== lastWidth) deb("resize");
    };
    const onOrient = () => setTimeout(() => apply("orientation"), 180);
    const onResize = () => {
      if (mob(vw())) {
        if (vw() !== lastWidth) deb("resize");
      } else {
        deb("resize");
      }
    };

    if (vv) vv.addEventListener("resize", onVvResize);
    window.addEventListener("orientationchange", onOrient);
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      if (timer) clearTimeout(timer);
      if (vv) vv.removeEventListener("resize", onVvResize);
      window.removeEventListener("orientationchange", onOrient);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return null;
}
