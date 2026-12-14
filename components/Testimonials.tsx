"use client";

import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import type { Copy } from "@/lib/content";
import type { Lang } from "@/lib/i18n";
import { rv } from "@/lib/reveal";
import { UI } from "@/lib/ui";

type Item = Copy["testimonials"]["items"][number];

const DELAY = 8000;
const DURATION = 500;

function Card({ t }: { t: Item }) {
  return (
    <div className="testimonials-slider-wraper">
      <div className="client-content">
        <div className="client-head">
          <h3 className="heading-h5 as-h5">{t.name}</h3>
          <div className="text-block">{t.age}</div>
        </div>
        <div className="destination">
          <div>{t.place}</div>
        </div>
      </div>
      <div className="client-review">
        <div className="review-p">
          <p>{t.quote}</p>
        </div>
      </div>
    </div>
  );
}

/** Webflow-slider megfelelő: 8 mp-es automatikus léptetés, 500 ms csúszás, végtelenített, húzható. */
function Slider({ items, title }: { items: Item[]; title: string }) {
  const n = items.length;
  const slides = [...items, ...items]; // duplikálás a varratmentes körbeforduláshoz
  const maskRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [slideW, setSlideW] = useState(0);
  const drag = useRef<{ x: number; id: number } | null>(null);

  const measure = useCallback(() => {
    const first = maskRef.current?.querySelector<HTMLElement>(".w-slide");
    if (first) setSlideW(first.offsetWidth);
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  const next = useCallback(() => {
    setAnimate(true);
    setIndex((i) => i + 1);
  }, []);
  const prev = useCallback(() => {
    setAnimate(true);
    setIndex((i) => {
      if (i === 0) {
        // ugrás a duplikált sorozat azonos pontjára, majd visszalépés
        setAnimate(false);
        requestAnimationFrame(() =>
          requestAnimationFrame(() => {
            setAnimate(true);
            setIndex(n - 1);
          }),
        );
        return n;
      }
      return i - 1;
    });
  }, [n]);

  // Körbefordulás: az n. dia azonos az elsővel, ott áttranzíció nélkül visszaugrunk.
  useEffect(() => {
    if (index < n) return;
    const t = window.setTimeout(() => {
      setAnimate(false);
      setIndex(index - n);
    }, DURATION);
    return () => window.clearTimeout(t);
  }, [index, n]);

  useEffect(() => {
    if (!animate) {
      const r = requestAnimationFrame(() => requestAnimationFrame(() => setAnimate(true)));
      return () => cancelAnimationFrame(r);
    }
  }, [animate]);

  // Automatikus léptetés (rejtett fülön szünetel)
  useEffect(() => {
    let t: number | null = null;
    const startTimer = () => {
      if (t) window.clearInterval(t);
      t = window.setInterval(() => !document.hidden && next(), DELAY);
    };
    startTimer();
    const onVis = () => !document.hidden && startTimer();
    document.addEventListener("visibilitychange", onVis);
    return () => {
      if (t) window.clearInterval(t);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [next, index]);

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    drag.current = { x: e.clientX, id: e.pointerId };
  };
  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (!drag.current || drag.current.id !== e.pointerId) return;
    const dx = e.clientX - drag.current.x;
    drag.current = null;
    if (Math.abs(dx) > 40) (dx < 0 ? next : prev)();
  };

  const offset = index * slideW;

  return (
    <div className="slider w-slider" role="region" aria-roledescription="carousel" aria-label={title}>
      <div
        className="mask w-slider-mask"
        ref={maskRef}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => (drag.current = null)}
        style={{ touchAction: "pan-y" }}
      >
        {slides.map((t, i) => (
          <div
            key={i}
            className="slide w-slide"
            aria-hidden={i % n !== index % n}
            style={{
              transform: `translateX(${-offset}px)`,
              transition: animate ? `transform ${DURATION}ms ease` : "none",
            }}
          >
            <Card t={t} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Testimonials({ t: testimonials, lang }: { t: Copy["testimonials"]; lang: Lang }) {
  const vertical = Array.from({ length: 6 }, (_, i) => testimonials.items[i % testimonials.items.length]);
  return (
    <div className="testimoinals">
      <div className="container">
        <div className="service-top-content">
          <h2 className="heading-h2 heading-w">{testimonials.title}</h2>
        </div>
      </div>
      <div className="testimonials-wraper">
        <div className="mobile-image" {...rv("slideInLeft", 229, 10)}>
          <img
            src="/images/testimonials-phone.webp"
            alt={UI[lang].testimonialsPhoneAlt}
            width={465}
            height={726}
            loading="lazy"
            className="image-7"
          />
        </div>
        <div className="slider-sec" {...rv("slideInBottom", 190, 10)}>
          <Slider items={testimonials.items} title={testimonials.title} />
        </div>
        <div className="mobile-testi">
          <div className="container">
            <div className="flex-horizontal flip-svp">
              <div className="flex-horizontal">
                <div className="marquee" aria-hidden="true">
                  <div className="marquee-cover" />
                  <div className="track-vertical">
                    <div className="flex-vertical marquee-fix">
                      {vertical.flatMap((t, i) => [
                        <div key={`c${i}`} className="icon-container">
                          <Card t={t} />
                        </div>,
                        i < vertical.length - 1 ? <div key={`s${i}`} className="spacer-30 _15-xsvp" /> : null,
                      ])}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
