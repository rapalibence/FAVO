/**
 * FAVO weboldal – minden szöveg és adat egy helyen.
 * Szövegmódosításhoz elég ezt a fájlt szerkeszteni.
 *
 * A "TODO" jelölésű értékek az eredeti Webflow-oldalon is helykitöltők voltak
 * (pl. regisztrált felhasználók száma, tesztelői vélemények, áruházlinkek).
 */

export const site = {
  name: "FAVO",
  title: "FAVO – Mondd el a véleményed.",
  description:
    "A FAVO az első magyar szavazó- és véleményplatform. Szavazz, indíts kérdést, gyűjts pontokat – biztonságos térben, AI moderátorral.",
  tagline: "The curious app",
  email: "help@favo.life",
  phone: "+36 30 451 9585",
  phoneHref: "tel:+36304519585",
  // TODO: valódi áruházlinkek, ha élesek az alkalmazások
  appStoreUrl: "#",
  googlePlayUrl: "#",
  social: {
    // TODO: valódi profil-URL-ek
    x: "#",
    instagram: "#",
    youtube: "#",
  },
};

export const nav = [
  { label: "hogyan működik", href: "#hogyan-mukodik" },
  { label: "játék", href: "#jatek" },
  { label: "biztonság", href: "#biztonsag" },
  { label: "csoportok", href: "#csoportok" },
  { label: "GYIK", href: "#gyik" },
];

export const hero = {
  title: "Mondd el a véleményed.",
  lead: "A FAVO az első magyar szavazó- és véleményplatform, amit a Z és Alfa generációnak terveztünk. Szavazz, indíts kérdést, gyűjts pontokat - biztonságos térben, AI moderátorral.",
  downloadLabel: "Töltsd le most",
  howLabel: "hogyan működik? →",
};

/** A futó szalag kártyái (az eredetin üres fehér helykitöltő kártyák voltak). */
export const marqueeTopics = [
  "🎵 Zene",
  "⚽ Sport",
  "🎬 Film & sorozat",
  "🎮 Gaming",
  "🍕 Gasztró",
  "👟 Divat",
  "✈️ Utazás",
  "📱 Tech",
  "🏙️ Városod",
  "🌱 Környezet",
];

export const registered = {
  // TODO: valós szám a bevezető fázisból
  count: "X 000+",
};

export const useCases = {
  title: "Mire használhatod a FAVO-t?",
  vote: {
    title: "Szavazz bármiről",
    text: "Egyszerű, többválasztós, skála vagy rangsor szavazatok pár tap alatt.",
    yes: "Igen",
    no: "Nem",
  },
  ask: {
    title: "Indíts saját kérdést",
    text: "Tedd fel a kérdésed a FAVO felhasználók, városod, saját közösséged vagy csoportod felé.",
  },
  points: {
    title: "Gyűjts pontot, váltsd be FAVO tokenre",
    text: "Minden aktivitás FAVO pontot ér, 100 pont = 1 FAVO token.",
  },
};

export const features = {
  title: "Egy app, ami segít ha kiváncsi vagy.",
  items: [
    { icon: "/images/icon-palette.svg", title: "Trendi, vizuális felület", tags: ["TikTok-gyors", "Insta-tiszta"] },
    { icon: "/images/icon-shield.svg", title: "Világszínvonalú AI moderátor", tags: ["semmi káros tartalom"] },
    { icon: "/images/icon-pin.svg", title: "Lokáció-alapú szavazások", tags: ["a te suliddal", "a te városodról", "a te közösségedben"] },
    { icon: "/images/icon-trophy.svg", title: "Rangok, jelvények, szórakozás", tags: ["mert a vélemény játék is"] },
    { icon: "/images/icon-token.svg", title: "FAVO Token", tags: ["a részvételed értéket teremt"] },
  ],
};

export const steps = {
  title: "Hogyan használd 4 lépésben",
  items: [
    { title: "Regisztrálj", text: "Email és telefonszám, 30 másodpercben", image: "/images/step-1.webp", alt: "FAVO regisztrációs képernyő e-mail és telefonszám mezővel" },
    { title: "Hozd létre egyedi FAVOID-dat", text: "Egyedi KYC alapú azonosító mindenkinek csak 1x", image: "/images/step-2.webp", alt: "FAVOID hitelesítési képernyő" },
    { title: "Csatlakozz csoportokhoz", text: "Iskola, haverok, érdeklődési kör — válaszd ki, ami fontos neked.", image: "/images/step-3.webp", alt: "Érdeklődési körök kiválasztása a FAVO appban" },
    { title: "Szavazz, indíts szavazást, kapj jutalmat", text: "Minden szavazat pontot ér. Streak-eld napról napra.", image: "/images/step-4.webp", alt: "Szavazási képernyő a FAVO appban" },
  ],
};

/**
 * Rangok – a 2026-11-12-i végleges ranglista: Szikra (3 szint), Láng (3), Csillag (3),
 * Legenda (2), FAVO One (1). A jelvényeken nincs szám: a szintet a szikrák / lángok /
 * csillagok száma mutatja (public/images/rank-*.svg).
 */
export type RankSymbol = "spark" | "flame" | "star";

export const ranks = {
  title: "Szikrából Legenda.",
  subtitle: "12 rang, a csúcson a FAVO One.",
  cta: "pontrendszer és tokenek →",
  families: [
    {
      name: "Szikra",
      symbol: "spark" as RankSymbol,
      levels: ["/images/rank-szikra-1.svg", "/images/rank-szikra-2.svg", "/images/rank-szikra-3.svg"],
      text: "Itt kezd mindenki. Szavazol, kérdést indítasz, meghívod a haverokat – és minden aktivitással közelebb kerülsz a következő szikrához.",
    },
    {
      name: "Láng",
      symbol: "flame" as RankSymbol,
      levels: ["/images/rank-lang-1.svg", "/images/rank-lang-2.svg", "/images/rank-lang-3.svg"],
      text: "Már rendszeresen ott vagy. A kérdéseid beindítják a beszélgetést, és egyre többen kíváncsiak a véleményedre.",
    },
    {
      name: "Csillag",
      symbol: "star" as RankSymbol,
      levels: ["/images/rank-csillag-1.svg", "/images/rank-csillag-2.svg", "/images/rank-csillag-3.svg"],
      text: "A kérdéseid messzire jutnak, a közösséged számít rád. Itt már te is formálod, miről szól a FAVO.",
    },
    {
      name: "Legenda",
      symbol: "star" as RankSymbol,
      levels: ["/images/rank-legenda-1.svg", "/images/rank-legenda-2.svg"],
      text: "Kevesen jutnak idáig. A hatásod maradandó, és másokat is arra inspirálsz, hogy hallassák a hangjukat.",
    },
    {
      name: "FAVO One",
      symbol: "spark" as RankSymbol,
      levels: ["/images/rank-favo-one.svg"],
      text: "A csúcs. Egyetlen szint, egyetlen jelvény – ennél feljebb nincs.",
    },
  ],
};

export const safety = {
  title: "Mi mindent megteszünk, hogy a “FAVOverzum” a lehető legbiztonságosabb legyen",
  items: [
    { card: "/images/safety-card-purple.webp", icon: "/images/safety-smartphone.svg", iconClass: "", title: "Automatizált moderáció 24/7", text: "minden tartalmat valós időben szűrünk" },
    { card: "/images/safety-card-blue.svg", icon: "/images/safety-storage.webp", iconClass: "_2nd-img", title: "Crypto + distributed szavazási lehetőség", text: "adataid titkosítva, manipulálhatatlanul" },
    { card: "/images/safety-card-green.svg", icon: "/images/safety-globe.svg", iconClass: "", title: "“Hálózatelmélet” alapú terjedés", text: "csak a lehető legjobb kérdések jutnak el mindenkihez" },
  ],
};

export const groups = {
  title: "Csoportok ismerősöknek, barátoknak és közösségek iskoláknak, városoknak",
  items: [
    { image: "/images/group-friends.webp", alt: "Két barát egymást átölelve egy erdei úton", tags: ["ismerősöknek", "barátoknak"] },
    { image: "/images/group-schools.webp", alt: "Téglaépületes iskola", tags: ["iskoláknak"] },
    { image: "/images/group-cities.webp", alt: "Budapest látképe a Parlamenttel", tags: ["városoknak"] },
  ],
  cta: "Érdekel a csoport / közösség funkció →",
  ctaHref: "mailto:help@favo.life?subject=Csoport%20%2F%20k%C3%B6z%C3%B6ss%C3%A9g%20funkci%C3%B3",
};

export const testimonials = {
  title: "Tesztelők mondták",
  // TODO: valódi tesztelői vélemények (az eredetin is helykitöltő szöveg volt)
  items: Array.from({ length: 4 }, () => ({
    name: "John Doe",
    age: "(21)",
    place: "Vasvári Pál Gimnázium",
    quote:
      "“Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud.”",
  })),
};

/** GYIK – kizárólag az oldalon már szereplő állításokból összeállítva. */
export const faq = {
  title: "Gyakori kérdések",
  items: [
    {
      q: "Mi az a FAVO?",
      a: "A FAVO az első magyar szavazó- és véleményplatform. Szavazhatsz bármiről, saját kérdést indíthatsz, és minden aktivitásért pontot gyűjtesz – biztonságos térben, AI moderátorral.",
    },
    {
      q: "Hogyan tudok regisztrálni?",
      a: "E-mail-címmel és telefonszámmal, nagyjából 30 másodperc alatt. Utána létrehozod az egyedi, KYC-alapú FAVOID-dat – ezt mindenki csak egyszer teheti meg, így egy fiók mögött egy valódi ember áll.",
    },
    {
      q: "Mire jók a FAVO pontok és a token?",
      a: "Minden aktivitás FAVO pontot ér: szavazás, kérdésindítás, ismerős meghívása. 100 pont = 1 FAVO token. A pontokkal a rangokban is előrébb lépsz, az első Szikrától egészen a FAVO One-ig.",
    },
    {
      q: "Mennyire biztonságos a FAVO?",
      a: "Minden tartalmat valós időben, 24/7 szűr az automatizált AI moderáció. Az adataid titkosítva vannak, a szavazás pedig crypto- és elosztott technológiával manipulálhatatlan.",
    },
    {
      q: "Milyen csoportokat hozhatok létre?",
      a: "Zárt csoportot ismerősöknek és barátoknak, valamint közösséget iskoláknak és városoknak. A kérdésedet a teljes FAVO-közösségnek, a városodnak vagy a saját csoportodnak is felteheted.",
    },
    {
      q: "Hol tudom letölteni?",
      a: "A FAVO iOS-re az App Store-ból, Androidra a Google Playről lesz letölthető.",
    },
  ],
};

export const cta = {
  title: "Készen állsz, hogy halljanak?",
  curious: "Te is kiváncsi vagy?",
  newsletterTitle: "Iratkozz fel hírlevelünkre",
  placeholder: "E-mail cím megadása",
  submit: "feliratkozok",
  submitting: "Küldés…",
  success: "Köszönjük! A beküldés sikeresen megtörtént!",
  error: "Hoppá! Hiba történt az űrlap beküldésekor.",
};

export const footer = {
  columns: [
    {
      title: "Termék",
      links: [
        { label: "Hogyan működik", href: "#hogyan-mukodik" },
        { label: "Letöltés", href: "#letoltes" },
        { label: "Csoportok", href: "#csoportok" },
        { label: "Roadmap", href: "#" },
      ],
    },
    {
      title: "Cég",
      links: [
        { label: "Rólunk", href: "#" },
        { label: "Blog", href: "#" },
        { label: "Sajtó", href: "#" },
        { label: "Karrier", href: "#" },
      ],
    },
  ],
  legal: [
    { label: "Adatvédelem", href: "#" },
    { label: "ÁSZF", href: "#" },
    { label: "Cookie-k", href: "#" },
  ],
  copyright: "© 2026 FAVO • Magyar fejlesztés ❤️",
  lang: "HU",
};
