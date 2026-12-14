"use client";

import { useState, type CSSProperties, type KeyboardEvent } from "react";
import type { Copy } from "@/lib/content";
import type { Lang } from "@/lib/i18n";
import { rv } from "@/lib/reveal";
import { STEP_IMAGES } from "@/lib/structure";
import { UI } from "@/lib/ui";

type Steps = Copy["steps"];

/** Panelek osztályai az eredeti markup szerint. */
const PANEL = ["", "pannel-2", "pannel-3", "pannel-2"];
const CONTENT = ["top-content", "top-contnet-2", "top-content-3", "top-content-4"];

const WEIGHT = { active: 46, near: 26, far: 17, farthest: 11 } as const;
const GAP_SHARE_PX = 6; // 3 × 8 px rés / 4 panel

function distanceClass(i: number, active: number) {
  const d = Math.abs(i - active);
  return d === 0 ? "active" : d === 1 ? "near" : d === 2 ? "far" : "farthest";
}

function RoadmapGroup({ steps, lang }: { steps: Steps; lang: Lang }) {
  const ui = UI[lang];
  const [active, setActive] = useState(0);

  const onKey = (e: KeyboardEvent<HTMLDivElement>, i: number) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setActive(i);
    } else if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i + 1) % steps.items.length);
      (e.currentTarget.parentElement?.children[(i + 1) % steps.items.length] as HTMLElement)?.focus();
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      const prev = (i - 1 + steps.items.length) % steps.items.length;
      setActive(prev);
      (e.currentTarget.parentElement?.children[prev] as HTMLElement)?.focus();
    }
  };

  const total = steps.items.reduce((sum, _, i) => sum + WEIGHT[distanceClass(i, active)], 0);

  return (
    <div className="roadmap_component desktop" {...rv("slideInBottom", 190, 13)}>
      <div className="roadmap_layout" role="tablist" aria-label={ui.stepsTablist}>
        {steps.items.map((step, i) => {
          const base = PANEL[i];
          const dist = distanceClass(i, active);
          const isActive = i === active;
          return (
            <div
              key={i}
              role="tab"
              tabIndex={isActive ? 0 : -1}
              aria-selected={isActive}
              aria-label={ui.step(i + 1, step.title)}
              className={`roadmap_panel ${base} ${dist}`.replace(/\s+/g, " ").trim()}
              style={{ "--basis": `calc(${((WEIGHT[dist] / total) * 100).toFixed(3)}% - ${GAP_SHARE_PX}px)` } as CSSProperties}
              onClick={() => setActive(i)}
              onKeyDown={(e) => onKey(e, i)}
            >
              <div className="roadmap_panel-number-row">
                <div className="roadmap_panel-number-wrap">
                  <div>{i + 1}</div>
                </div>
              </div>
              <div className={`roadmap_panel-content ${CONTENT[i]}`}>
                <div className="roadmap_panel-content-header">
                  <h3 className={`heading-sm bottom-0 as-h4${i === 3 ? " h4" : ""}`}>{step.title}</h3>
                  <div className="bottom-content-wrap static">
                    <p className="paragrapgh-sm">{step.text}</p>
                  </div>
                </div>
              </div>
              <img
                className={`dsktop-image${i > 0 ? " _2" : ""}`}
                src={STEP_IMAGES[i]}
                alt={step.alt}
                width={457}
                height={505}
                loading="lazy"
              />
              {/* Csukott panel felirata – az eredetin üres kék sáv volt */}
              {!isActive && (
                <div className="roadmap_panel-collapsed" aria-hidden="true">
                  <span className="roadmap_panel-collapsed-num">{i + 1}</span>
                  <span className="roadmap_panel-collapsed-title">{step.title}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function Roadmap({ steps, lang }: { steps: Steps; lang: Lang }) {
  return (
    <section id="hogyan-mukodik" className="section-card" aria-labelledby="hogyan-title">
      <div className="container">
        <div className="service-top-content-2">
          <h2 id="hogyan-title" className="heading-h2">
            {steps.title}
          </h2>
        </div>
        {/* Az eredeti oldalon a külön "mobile" változat minden méreten rejtett volt,
            mobilon is ez az asztali komponens jelenik meg egymás alá rendezve. */}
        <RoadmapGroup steps={steps} lang={lang} />
      </div>
    </section>
  );
}
