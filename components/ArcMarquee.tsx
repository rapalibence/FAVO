"use client";

import { useEffect, useRef } from "react";

/**
 * Témakártya-szalag valódi körív mentén.
 *
 * A régi megoldás a teljes sávot tolta vízszintesen, a kártyák dőlése pedig
 * kártyánként rögzített volt, így mozgás közben szétesett az ív. Itt minden
 * kártya egy körív mentén halad jobbról balra: a helyzetét és a dőlését
 * (az érintő szögét) minden képkockában az ívmenti távolságából számoljuk.
 *
 * JS nélkül a régi CSS-szalag marad érvényben (lásd embeds.css).
 */

type Geo = {
  W: number;
  R: number;
  y0: number;
  speed: number;
  pos: number[];
  w: number[];
  h: number[];
  L: number;
};

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

export default function ArcMarquee({ topics }: { topics: string[] }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const topicsKey = topics.join("\u0001");

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const cards = Array.from(box.querySelectorAll<HTMLElement>(".marquee-text"));
    if (!cards.length) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let geo: Geo | null = null;
    let offset = 0;
    let last = 0;
    let raf = 0;
    let inView = true;
    let hover = false;

    const measure = () => {
      const W = box.clientWidth;
      if (!W) return;
      const w = cards.map((c) => c.offsetWidth);
      const h = cards.map((c) => c.offsetHeight);
      const maxW = Math.max(...w);
      const maxH = Math.max(...h);
      const gap = W >= 992 ? 56 : W >= 768 ? 36 : 16;

      // D: mennyivel lejjebb van az ív a képernyő szélén, mint a csúcsán.
      const D = clamp(W * 0.045, 26, 84);
      const half = W / 2;
      const R = (half * half + D * D) / (2 * D);
      const edge = Math.asin(Math.min(1, half / R));
      const y0 = 12 + maxH / 2;
      box.style.height = `${Math.ceil(y0 + D * 1.15 + (maxW / 2) * Math.sin(edge) + maxH / 2 + 8)}px`;

      const pos: number[] = [];
      let acc = 0;
      for (let i = 0; i < cards.length; i++) {
        pos.push(acc + w[i] / 2);
        acc += w[i] + gap;
      }
      offset = geo ? offset % acc : 0;
      geo = { W, R, y0, speed: clamp(W * 0.05, 40, 75), pos, w, h, L: acc };
    };

    const place = () => {
      if (!geo) return;
      const { W, R, y0, pos, w, h, L } = geo;
      const cx = W / 2;
      for (let i = 0; i < cards.length; i++) {
        // u: ívmenti távolság a csúcstól (negatív = bal oldal); az idővel csökken.
        const u = ((((pos[i] - offset) % L) + L) % L) - L / 2;
        const a = u / R;
        const x = cx + R * Math.sin(a);
        const y = y0 + R * (1 - Math.cos(a));
        cards[i].style.transform =
          `translate3d(${(x - w[i] / 2).toFixed(2)}px, ${(y - h[i] / 2).toFixed(2)}px, 0) rotate(${a.toFixed(4)}rad)`;
      }
    };

    const tick = (t: number) => {
      raf = requestAnimationFrame(tick);
      const dt = last ? Math.min(0.05, (t - last) / 1000) : 0;
      last = t;
      if (geo && !hover) offset = (offset + geo.speed * dt) % geo.L;
      place();
    };

    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
      last = 0;
    };
    const sync = () => {
      const run = inView && !reduce.matches;
      if (run && !raf) raf = requestAnimationFrame(tick);
      if (!run) {
        stop();
        place();
      }
    };

    let lastW = 0;
    const relayout = (force = false) => {
      if (!force && box.clientWidth === lastW) return;
      lastW = box.clientWidth;
      measure();
      place();
    };

    relayout(true);
    box.classList.add("is-ready");
    sync();

    const ro = new ResizeObserver(() => relayout());
    ro.observe(box);
    document.fonts?.ready.then(() => relayout(true));

    const io = new IntersectionObserver(([e]) => {
      inView = e.isIntersecting;
      sync();
    });
    io.observe(box);

    const onEnter = (e: PointerEvent) => {
      if (e.pointerType === "mouse") hover = true;
    };
    const onLeave = () => {
      hover = false;
    };
    box.addEventListener("pointerenter", onEnter);
    box.addEventListener("pointerleave", onLeave);
    reduce.addEventListener("change", sync);

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      box.removeEventListener("pointerenter", onEnter);
      box.removeEventListener("pointerleave", onLeave);
      reduce.removeEventListener("change", sync);
    };
  }, [topicsKey]);

  return (
    <div ref={boxRef} className="marquee-horizontal marquee-arc" aria-hidden="true">
      <div className="track-horizontal">
        {topics.map((topic, i) => (
          <div key={i} className="marquee-text marquee-chip">
            <span>{topic}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
