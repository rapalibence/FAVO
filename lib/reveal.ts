import type { CSSProperties } from "react";

/**
 * Görgetésre beúszó animációk – az eredeti Webflow IX2 beállítások pontos másai
 * (1000 ms, outQuart easing, 100 px elmozdulás / 0,75-ös skála).
 *
 * Breakpointok (Webflow): main ≥992, medium 768–991, small 480–767, tiny ≤479 px.
 */
export type RevealEffect = "slideInBottom" | "slideInLeft" | "slideInRight" | "growIn";
export type Breakpoint = "main" | "medium" | "small" | "tiny";

const FROM: Record<RevealEffect, string> = {
  slideInBottom: "translate3d(0, 100px, 0)",
  slideInLeft: "translate3d(-100px, 0, 0)",
  slideInRight: "translate3d(100px, 0, 0)",
  growIn: "scale(0.75)",
};

const ALL: Breakpoint[] = ["main", "medium", "small", "tiny"];

export function rv(
  effect: RevealEffect,
  delay = 0,
  offset = 0,
  media: Breakpoint[] = ALL,
): { "data-rv": string; "data-rv-offset": number; "data-rv-delay": number; style: CSSProperties } {
  return {
    "data-rv": media.join(" "),
    "data-rv-offset": offset,
    "data-rv-delay": delay,
    style: { "--rv-from": FROM[effect], "--rv-delay": `${delay}ms` } as CSSProperties,
  };
}
