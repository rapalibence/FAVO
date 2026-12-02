"use client";

import { useEffect } from "react";

/**
 * Egyetlen megfigyelő az összes [data-rv] elemhez.
 * Az elem akkor indul, amikor a teteje a nézet aljától számított
 * `data-rv-offset` százaléknyira bekerül (Webflow "Offset" szemantika).
 */
export default function RevealObserver() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-rv]:not(.is-in)"));
    if (!els.length) return;

    const reveal = (el: HTMLElement) => {
      el.classList.add("is-in");
      const delay = Number(el.dataset.rvDelay || 0);
      window.setTimeout(() => el.setAttribute("data-rv-done", ""), delay + 1100);
    };

    if (!("IntersectionObserver" in window)) {
      els.forEach(reveal);
      return;
    }

    const groups = new Map<number, HTMLElement[]>();
    for (const el of els) {
      const off = Number(el.dataset.rvOffset || 0);
      groups.set(off, [...(groups.get(off) || []), el]);
    }

    const observers: IntersectionObserver[] = [];
    groups.forEach((list, off) => {
      const io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              reveal(entry.target as HTMLElement);
              io.unobserve(entry.target);
            }
          }
        },
        { rootMargin: `0px 0px -${off}% 0px`, threshold: 0 },
      );
      list.forEach((el) => io.observe(el));
      observers.push(io);
    });

    return () => observers.forEach((io) => io.disconnect());
  }, []);

  return null;
}
