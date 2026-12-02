"use client";

import { useEffect } from "react";

/**
 * Egyetlen figyelő az összes [data-rv] elemhez.
 * Az elem akkor indul, amikor a teteje a nézet aljától számított
 * `data-rv-offset` százaléknyira bekerül (Webflow "Offset" szemantika).
 *
 * Szándékosan nem IntersectionObserver: az a vízszintesen eltolt kezdőhelyzetet
 * is figyelembe veszi, így a képernyő széléről becsúszó elemet (pl. a csoportok
 * „+” gombját mobilon) a body vágása miatt soha nem látta, és az láthatatlan maradt.
 * Itt csak a függőleges helyzet számít, mint a Webflow IX2-ben.
 */
export default function RevealObserver() {
  useEffect(() => {
    let pending = Array.from(document.querySelectorAll<HTMLElement>("[data-rv]:not(.is-in)"));
    if (!pending.length) return;

    const timers: number[] = [];
    const reveal = (el: HTMLElement) => {
      el.classList.add("is-in");
      const delay = Number(el.dataset.rvDelay || 0);
      timers.push(window.setTimeout(() => el.setAttribute("data-rv-done", ""), delay + 1100));
    };

    let raf = 0;
    const check = () => {
      raf = 0;
      const vh = window.innerHeight;
      // Előbb minden mérés, utána minden írás (ne legyen layout-ugráltatás).
      const due: HTMLElement[] = [];
      pending = pending.filter((el) => {
        const r = el.getBoundingClientRect();
        if (!r.width && !r.height) return true; // ezen a törésponton rejtett
        const line = vh * (1 - Number(el.dataset.rvOffset || 0) / 100);
        // Ami a vonal fölé ért, vagy amit egy horgonyugrás már átugrott, induljon.
        if (r.top < line) {
          due.push(el);
          return false;
        }
        return true;
      });
      due.forEach(reveal);
      if (!pending.length) detach();
    };

    const schedule = () => {
      if (!raf) raf = window.requestAnimationFrame(check);
    };
    const detach = () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    check();

    return () => {
      detach();
      if (raf) window.cancelAnimationFrame(raf);
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  return null;
}
