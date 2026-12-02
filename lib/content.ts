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

export const ranks = {
  title: "Felfedezőből Legenda.",
  subtitle: "8 rang, végtelen lehetőség.",
  cta: "pontrendszer és tokenek →",
  items: [
    { name: "Felfedező", badge: "/images/badge-felfedezo.svg", text: "Minél több szavazást indítasz, szavazol vagy ismerőst hívsz meg , annál előrébb lépsz." },
    { name: "Építő", badge: "/images/badge-epito.svg", text: "Az ötleteket tettekre váltja, és megteremti a tartós hatás alapjait." },
    { name: "Mozgósító", badge: "/images/badge-mozgosito.svg", text: "Embereket hoz össze, lendületet teremt, és másokat is cselekvésre ösztönöz." },
    { name: "Inspirátor", badge: "/images/badge-inspirator.svg", text: "Ötleteivel, tetteivel és szemléletével motiválja és inspirálja a környezetét." },
    { name: "Befolyásoló", badge: "/images/badge-befolyasolo.svg", text: "Hatással van a közösségre, formálja a gondolkodást, és szélesebb körű változást indít el." },
    { name: "Nagykövet", badge: "/images/badge-nagykovet.svg", text: "Hitelesen képviseli az ügyet, és másokat is arra ösztönöz, hogy csatlakozzanak." },
    { name: "Ikon", badge: "/images/badge-ikon.svg", text: "Meghatározó példává válik, és maradandó hatást gyakorol másokra." },
    { name: "Legenda", badge: "/images/badge-legenda.svg", text: "Kiemelkedő hatása maradandó örökséget teremt, és hosszú távon inspirál másokat." },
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
      a: "Minden aktivitás FAVO pontot ér: szavazás, kérdésindítás, ismerős meghívása. 100 pont = 1 FAVO token. A pontokkal a rangokban is előrébb lépsz, Felfedezőtől egészen Legendáig.",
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
