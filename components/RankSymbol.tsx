import type { RankSymbol as Symbol } from "@/lib/structure";

/** A rangcsaládok jele (ugyanazok a formák, mint a jelvényeken). */
const PATHS: Record<Symbol, string> = {
  spark:
    "M0,-11 C1.2,-3.4 3.4,-1.2 11,0 C3.4,1.2 1.2,3.4 0,11 C-1.2,3.4 -3.4,1.2 -11,0 C-3.4,-1.2 -1.2,-3.4 0,-11Z",
  flame:
    "M0.6,-11.5 C5.2,-6.8 9,-2.6 9,3 C9,8.2 5,11.5 0,11.5 C-5,11.5 -9,8.2 -9,3 C-9,-0.8 -6.6,-3.3 -5,-6.8 C-3.6,-4 -2.4,-2.9 -0.9,-2.4 C0.4,-5.4 0.9,-8.4 0.6,-11.5Z",
  star: "M0.00,-11.50 L2.88,-3.96 L10.94,-3.55 L4.66,1.51 L6.76,9.30 L0.00,4.90 L-6.76,9.30 L-4.66,1.51 L-10.94,-3.55 L-2.88,-3.96Z",
};

export default function RankSymbol({ symbol, size = 26 }: { symbol: Symbol; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="-12 -12 24 24" aria-hidden="true" focusable="false">
      <path d={PATHS[symbol]} fill="currentColor" />
    </svg>
  );
}
