"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Copy } from "@/lib/content";
import type { Lang } from "@/lib/i18n";
import { RANK_FAMILIES } from "@/lib/structure";
import { UI } from "@/lib/ui";
import RankSymbol from "./RankSymbol";

const ROTATION_TIME = 500;
const HOLD_TIME = 3500;
const DEPTH = 12;

/**
 * Rang-karusszel: a jelvény 3D-ben elfordul, a következő rangcsalád beúszik
 * (Szikra → Láng → Csillag → Legenda → FAVO One, alattuk a szintek jelvényei).
 * Az eredeti Webflow-szkript (steps-content-wraper-2) logikájának React-portja,
 * kiegészítve kattintható rangjelölőkkel és szüneteltetéssel (hover / fókusz).
 */
export default function Ranks({ ranks, lang }: { ranks: Copy["ranks"]; lang: Lang }) {
  const ui = UI[lang];
  const families = ranks.families.map((f, i) => ({ ...f, ...RANK_FAMILIES[i] }));
  const wrapperRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<HTMLDivElement[]>([]);
  const indexRef = useRef(0);
  const busyRef = useRef(false);
  const timerRef = useRef<number | null>(null);
  const inViewRef = useRef(false);
  const pausedRef = useRef(false); // hover / fókusz alatti átmeneti szünet
  const stoppedRef = useRef(false); // a látogató megállította vagy maga választott
  const [current, setCurrent] = useState(0);
  const [stopped, setStopped] = useState(false);

  const goTo = useCallback((nextIndex: number) => {
    const steps = stepsRef.current;
    if (busyRef.current || nextIndex === indexRef.current || !steps.length) return;
    busyRef.current = true;

    const cur = steps[indexRef.current];
    const next = steps[nextIndex];

    next.style.display = "";
    next.classList.remove("is-active", "badge-enter-2", "badge-exit-2");
    void next.offsetWidth; // repaint

    cur.classList.remove("is-active");
    cur.classList.add("badge-exit-2");
    next.classList.add("is-active", "badge-enter-2");
    next.removeAttribute("aria-hidden");
    cur.setAttribute("aria-hidden", "true");

    indexRef.current = nextIndex;
    setCurrent(nextIndex);

    window.setTimeout(() => {
      cur.classList.remove("badge-exit-2");
      cur.style.display = "none";
      next.classList.remove("badge-enter-2");
      busyRef.current = false;
    }, ROTATION_TIME);
  }, []);

  const stop = useCallback(() => {
    if (timerRef.current) window.clearInterval(timerRef.current);
    timerRef.current = null;
  }, []);

  const start = useCallback(() => {
    stop();
    if (!inViewRef.current || pausedRef.current || stoppedRef.current || document.hidden) return;
    timerRef.current = window.setInterval(() => {
      goTo((indexRef.current + 1) % families.length);
    }, HOLD_TIME + ROTATION_TIME);
  }, [goTo, stop]);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    stepsRef.current.forEach((step, i) => {
      step.classList.remove("is-active", "badge-enter-2", "badge-exit-2");
      if (i === 0) {
        step.style.display = "";
        step.classList.add("is-active");
      } else {
        step.style.display = "none";
      }
    });

    // Csökkentett mozgás esetén nincs automatikus lapozás.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      stoppedRef.current = true;
      setStopped(true);
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = entry.isIntersecting;
        if (entry.isIntersecting) start();
        else stop();
      },
      { threshold: 0.25 },
    );
    io.observe(wrapper);

    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVis);

    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      stop();
    };
  }, [start, stop]);

  const pause = () => {
    pausedRef.current = true;
    stop();
  };
  const resume = () => {
    pausedRef.current = false;
    start();
  };
  const stopAuto = () => {
    stoppedRef.current = true;
    setStopped(true);
    stop();
  };
  const toggleAuto = () => {
    if (stoppedRef.current) {
      stoppedRef.current = false;
      setStopped(false);
      goTo((indexRef.current + 1) % families.length);
      start();
    } else {
      stopAuto();
    }
  };

  return (
    <section id="jatek" className="section-steps" aria-labelledby="jatek-title">
      <div className="container">
        <div className="service-top-content">
          <h2 id="jatek-title" className="heading-h2">
            {ranks.title}
          </h2>
          <div className="mid-blue">{ranks.subtitle}</div>
        </div>
        <div onMouseEnter={pause} onMouseLeave={resume} onFocus={pause} onBlur={resume}>
          <div className="steps-content-wraper-2" ref={wrapperRef} aria-live="polite">
            {families.map((fam, i) => {
              const top = fam.levels[fam.levels.length - 1];
              return (
                <div
                  key={i}
                  ref={(el) => {
                    if (el) stepsRef.current[i] = el;
                  }}
                  className={`steps-block-2 _${i + 1}${i === 0 ? " is-active" : ""}`}
                  style={i === 0 ? undefined : { display: "none" }}
                  aria-hidden={i === 0 ? undefined : true}
                >
                  <div className="badage-box-2">
                    <div className="badge-extrusion-2" aria-hidden="true">
                      {Array.from({ length: DEPTH }, (_, k) => {
                        const depthIndex = DEPTH - k; // DEPTH..1
                        const offset = (DEPTH - depthIndex + 1) * 0.8;
                        return (
                          <img
                            key={k}
                            src={top}
                            alt=""
                            className="badge-depth-layer-2"
                            style={{
                              transform: `translate3d(${offset}px, ${offset}px, ${-depthIndex}px)`,
                              opacity: 0.18 + ((DEPTH - depthIndex) / DEPTH) * 0.35,
                            }}
                          />
                        );
                      })}
                    </div>
                    <img src={top} alt={ui.rankBadge(fam.name)} width={200} height={200} loading="lazy" />
                  </div>
                  <div className="badage-content-2">
                    <div className="badage-content-inner">
                      <div className={`num-2 rank-symbol rank-symbol--${fam.symbol}${fam.one ? " rank-symbol--one" : ""}`}>
                        <RankSymbol symbol={fam.symbol} />
                      </div>
                      <div className="div-block-4">
                        <h3 className="heading-h4 left as-h4">{fam.name}</h3>
                        <ul className="rank-levels" aria-label={ui.rankLevels(fam.name, fam.levels.length)}>
                          {fam.levels.map((src, l) => (
                            <li key={src}>
                              <img src={src} alt={ui.rankLevel(fam.name, l + 1)} width={44} height={44} loading="lazy" />
                            </li>
                          ))}
                        </ul>
                        <p className="paragrapgh-md font">{fam.text}</p>
                      </div>
                    </div>
                    <div className="badage-button-wraper-2">
                      <a href="#gyik" className="parimary-button-3 lg">
                        <div>{ranks.cta}</div>
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="rank-dots" role="group" aria-label={ui.rankPick}>
            {families.map((fam, i) => (
              <button
                key={i}
                type="button"
                className={`rank-dot${i === current ? " is-current" : ""}`}
                aria-label={ui.rankFamily(fam.name)}
                aria-pressed={i === current}
                onClick={() => {
                  stopAuto();
                  goTo(i);
                }}
              />
            ))}
            <button
              type="button"
              className="rank-toggle"
              aria-label={stopped ? ui.autoStart : ui.autoStop}
              onClick={toggleAuto}
            >
              {stopped ? (
                <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M3 1.5v9l7-4.5z" fill="currentColor" />
                </svg>
              ) : (
                <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M2.5 1.5h2.5v9H2.5zM7 1.5h2.5v9H7z" fill="currentColor" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
