/**
 * A hero „Számít.” felirata (korábban a képbe égetve, most szöveg, így fordítható).
 * SVG-ben rajzoljuk a kép koordinátarendszerében, így pontosan ott marad, ahol az
 * eredeti volt, és együtt méreteződik a képpel. Hosszabb (pl. angol) szövegnél a
 * betűméret arányosan csökken, hogy ne lógjon a kép szélére.
 */

/** Figtree Black (900) betűszélességek 1000 egységes betűméretnél (böngészőben mérve). */
const ADVANCE: Record<string, number> = { "0": 655, "1": 430, "2": 597, "3": 567, "4": 645, "5": 587, "6": 593, "7": 573, "8": 610, "9": 593, "a": 546, "b": 605, "c": 550, "d": 604, "e": 566, "f": 415, "g": 614, "h": 580, "i": 290, "j": 311, "k": 586, "l": 270, "m": 891, "n": 578, "o": 583, "p": 610, "q": 605, "r": 417, "s": 491, "t": 425, "u": 578, "v": 590, "w": 883, "x": 592, "y": 622, "z": 464, "A": 749, "B": 614, "C": 729, "D": 711, "E": 586, "F": 564, "G": 727, "H": 748, "I": 305, "J": 587, "K": 718, "L": 553, "M": 868, "N": 773, "O": 797, "P": 625, "Q": 797, "R": 663, "S": 600, "T": 614, "U": 700, "V": 750, "W": 1008, "X": 739, "Y": 686, "Z": 624, "á": 546, "é": 566, "í": 290, "ó": 583, "ö": 583, "ő": 583, "ú": 578, "ü": 578, "ű": 578, "Á": 749, "É": 586, "Í": 305, "Ó": 797, "Ö": 797, "Ő": 797, "Ú": 700, "Ü": 700, "Ű": 700, ".": 286, ",": 286, "!": 326, "?": 522, "'": 287, "’": 254, "-": 400, "–": 550, " ": 230, "&": 651, ":": 346 };
const DEFAULT_ADVANCE = 600;

export type HeroWordLayout = {
  /** A kép mérete (viewBox). */
  width: number;
  height: number;
  /** A szöveg kezdőpontja és alapvonala a kép pixeleiben. */
  x: number;
  baseline: number;
  /** Az eredeti betűméret (a „Számít.” így pontosan fedi az eredetit). */
  fontSize: number;
  /** Eddig érhet a szöveg jobb széle. */
  maxRight: number;
};

export const HERO_WORD_DESKTOP: HeroWordLayout = { width: 952, height: 790, x: 614, baseline: 480.6, fontSize: 68, maxRight: 895 };
export const HERO_WORD_MOBILE: HeroWordLayout = { width: 720, height: 834, x: 455, baseline: 711.7, fontSize: 64, maxRight: 702 };

/** A szöveg becsült szélessége 1 px-es betűméretnél. */
function widthPerPx(text: string) {
  let w = 0;
  for (const ch of text) w += ADVANCE[ch] ?? DEFAULT_ADVANCE;
  return w / 1000;
}

/** Akkora betűméret, amekkora még kifér (legfeljebb az eredeti). */
export function heroWordSize(text: string, l: HeroWordLayout) {
  const per = widthPerPx(text);
  if (!per) return l.fontSize;
  return Math.min(l.fontSize, Math.floor(((l.maxRight - l.x) / per) * 10) / 10);
}
