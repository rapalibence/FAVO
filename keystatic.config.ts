/**
 * Tartalomkezelő (Keystatic) – a felület a /keystatic címen érhető el.
 *
 * - Helyben (npm run dev) a fájlokat közvetlenül a content/ mappában szerkeszti.
 * - Élesben GitHub-módban fut: a mentés egy commit a rapalibence/FAVO repóba,
 *   amiből a Vercel 1–2 perc alatt új verziót épít. Ehhez a Vercelen be kell
 *   állítani a KEYSTATIC_* környezeti változókat (lásd README).
 *
 * A listák elemszáma ott, ahol képekhez / ikonokhoz tartozik, rögzített
 * (pl. 5 funkciókártya, 4 lépés, 5 rangcsalád).
 */
import { config, fields, singleton } from "@keystatic/core";

const githubConfigured = Boolean(process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG);

const req = { validation: { length: { min: 1 } } } as const;
const text = (label: string, description?: string) => fields.text({ label, description, ...req });
const long = (label: string, description?: string) => fields.text({ label, description, multiline: true, ...req });
const optional = (label: string, description?: string) => fields.text({ label, description });

const textList = (label: string, itemLabel: string, length?: { min: number; max: number }, description?: string) =>
  fields.array(text(itemLabel), {
    label,
    description,
    itemLabel: (props) => props.value || itemLabel,
    ...(length ? { validation: { length } } : {}),
  });

const fixed = (n: number) => ({ min: n, max: n });

/** A két nyelvi változat közös szerkezete (content/hu.json, content/en.json). */
const copySchema = {
  meta: fields.object(
    {
      title: text("Oldal címe (böngészőfül, Google-találat)"),
      description: long("Leírás (Google-találat, megosztás)"),
      ogImageAlt: text("Megosztási kép alternatív szövege"),
    },
    { label: "Keresők és megosztás" },
  ),
  hero: fields.object(
    {
      title: text("Főcím"),
      lead: long("Bevezető szöveg"),
      downloadLabel: text("Felirat a gombok felett (ha élesek az áruházak)"),
      comingSoonLabel: text("Felirat a gombok felett (amíg nem élesek)"),
      howLabel: text("„Hogyan működik?” link"),
      tags: textList("Címkék a kép alatt", "Címke", fixed(4)),
    },
    { label: "Nyitó szekció (hero)" },
  ),
  waitlist: fields.object(
    {
      label: text("Várólista gomb felirata"),
      title: text("Várólista kártya címe"),
      text: long("Várólista kártya szövege"),
      mailSubject: text("Előre kitöltött e-mail tárgya"),
      mailBody: long("Előre kitöltött e-mail szövege"),
    },
    { label: "Várólista" },
  ),
  nav: fields.object(
    {
      howItWorks: text("Hogyan működik"),
      game: text("Játék"),
      safety: text("Biztonság"),
      groups: text("Csoportok"),
      faq: text("GYIK"),
    },
    { label: "Menüpontok" },
  ),
  marqueeTopics: textList("Futószalag témái", "Téma", { min: 4, max: 20 }, "Emojival együtt, pl. „🎵 Zene”."),
  registeredFallback: text(
    "Felirat a futószalag alatt",
    "Ez látszik, amíg a Beállításokban nincs megadva a regisztráltak száma.",
  ),
  useCases: fields.object(
    {
      title: text("Szekció címe"),
      vote: fields.object(
        {
          title: text("Cím"),
          text: long("Szöveg"),
          yes: text("„Igen” címke"),
          no: text("„Nem” címke"),
          imageAlt: text("Kép leírása (alt)"),
        },
        { label: "1. kártya – szavazás" },
      ),
      ask: fields.object(
        { title: text("Cím"), text: long("Szöveg"), imageAlt: text("Kép leírása (alt)") },
        { label: "2. kártya – kérdés" },
      ),
      points: fields.object(
        { title: text("Cím"), text: long("Szöveg"), imageAlt: text("Kép leírása (alt)") },
        { label: "3. kártya – pontok" },
      ),
    },
    { label: "Mire használhatod?" },
  ),
  features: fields.object(
    {
      title: text("Szekció címe"),
      items: fields.array(
        fields.object({
          title: text("Cím"),
          tags: textList("Címkék", "Címke", { min: 1, max: 3 }),
        }),
        {
          label: "Kártyák (az ikonok sorrendje rögzített)",
          itemLabel: (props) => props.fields.title.value || "Kártya",
          validation: { length: fixed(5) },
        },
      ),
    },
    { label: "Funkciók („Egy app…”)" },
  ),
  steps: fields.object(
    {
      title: text("Szekció címe"),
      items: fields.array(
        fields.object({ title: text("Cím"), text: long("Szöveg"), alt: text("Képernyőkép leírása (alt)") }),
        { label: "Lépések", itemLabel: (props) => props.fields.title.value || "Lépés", validation: { length: fixed(4) } },
      ),
    },
    { label: "4 lépés" },
  ),
  ranks: fields.object(
    {
      title: text("Szekció címe"),
      subtitle: text("Alcím"),
      cta: text("Gomb felirata"),
      families: fields.array(fields.object({ name: text("Rang neve"), text: long("Leírás") }), {
        label: "Rangcsaládok (Szikra, Láng, Csillag, Legenda, FAVO One)",
        itemLabel: (props) => props.fields.name.value || "Rang",
        validation: { length: fixed(5) },
      }),
    },
    { label: "Rangok" },
  ),
  safety: fields.object(
    {
      title: text("Szekció címe"),
      items: fields.array(fields.object({ title: text("Cím"), text: long("Szöveg") }), {
        label: "Kártyák",
        itemLabel: (props) => props.fields.title.value || "Kártya",
        validation: { length: fixed(3) },
      }),
    },
    { label: "Biztonság" },
  ),
  groups: fields.object(
    {
      title: text("Szekció címe"),
      items: fields.array(
        fields.object({ alt: text("Kép leírása (alt)"), tags: textList("Címkék", "Címke", { min: 1, max: 3 }) }),
        { label: "Képek (barátok, klubok, városok)", itemLabel: (props) => props.fields.alt.value || "Kép", validation: { length: fixed(3) } },
      ),
      cta: text("Gomb felirata"),
      mailSubject: text("A gombbal induló e-mail tárgya"),
    },
    { label: "Csoportok" },
  ),
  testimonials: fields.object(
    {
      title: text("Szekció címe"),
      items: fields.array(
        fields.object({
          name: text("Név"),
          age: text("Kor, pl. (21)"),
          place: text("Település / közösség"),
          quote: long("Vélemény"),
        }),
        { label: "Vélemények", itemLabel: (props) => props.fields.name.value || "Vélemény", validation: { length: { min: 1, max: 12 } } },
      ),
    },
    { label: "Tesztelői vélemények (a Beállításokban kapcsolható be)" },
  ),
  faq: fields.object(
    {
      title: text("Szekció címe"),
      items: fields.array(fields.object({ q: text("Kérdés"), a: long("Válasz") }), {
        label: "Kérdések",
        itemLabel: (props) => props.fields.q.value || "Kérdés",
        validation: { length: { min: 1, max: 20 } },
      }),
    },
    { label: "GYIK" },
  ),
  cta: fields.object(
    {
      title: text("Szekció címe"),
      curious: text("„Te is kíváncsi vagy?” felirat"),
      newsletterTitle: text("Hírlevél címe"),
      placeholder: text("E-mail mező helykitöltője"),
      submit: text("Küldés gomb"),
      submitting: text("Küldés közben"),
      success: text("Sikeres feliratkozás üzenete"),
      error: text("Hibaüzenet"),
    },
    { label: "Letöltés / hírlevél" },
  ),
  footer: fields.object(
    {
      productTitle: text("„Termék” oszlop címe"),
      companyTitle: text("„Cég” oszlop címe"),
      links: fields.object(
        {
          howItWorks: text("Hogyan működik"),
          download: text("Letöltés"),
          groups: text("Csoportok"),
          faq: text("GYIK"),
          roadmap: text("Roadmap"),
          about: text("Rólunk"),
          blog: text("Blog"),
          press: text("Sajtó"),
          careers: text("Karrier"),
        },
        { label: "Linkek felirata (a címüket a Beállításokban adod meg)" },
      ),
      legal: fields.object(
        { privacy: text("Adatvédelem"), terms: text("ÁSZF"), cookies: text("Cookie-k") },
        { label: "Jogi linkek felirata" },
      ),
      copyright: text("Copyright sor"),
    },
    { label: "Lábléc" },
  ),
  misc: fields.object(
    {
      skipLink: text("„Ugrás a tartalomra” (billentyűzetes navigáció)"),
      download: text("Letöltés gomb a menüben"),
      comingSoon: text("„Hamarosan” címke az áruházgombokon"),
      heroWord: text("A hero kép felirata (pl. „Számít.”)", "Rövid legyen: hosszabb szövegnél a betűméret automatikusan csökken."),
      registeredBefore: text("Regisztráltak felirata – a szám előtt"),
      registeredMiddle: text("Regisztráltak felirata – a szám után"),
      registeredAfter: text("Regisztráltak felirata – a végén"),
      waitlistNote: text("Megjegyzés a várólista gomb alatt"),
      contactTitle: text("„Kapcsolat” felirat"),
      contactMailSubject: text("Kapcsolati e-mail tárgya"),
    },
    { label: "Egyéb feliratok" },
  ),
};

export default config({
  storage: githubConfigured ? { kind: "github", repo: { owner: "rapalibence", name: "FAVO" } } : { kind: "local" },
  ui: {
    brand: { name: "FAVO" },
    navigation: { Tartalom: ["hu", "en"], Beállítások: ["settings"] },
  },
  singletons: {
    hu: singleton({ label: "Magyar oldal", path: "content/hu", format: { data: "json" }, schema: copySchema }),
    en: singleton({ label: "English page", path: "content/en", format: { data: "json" }, schema: copySchema }),
    settings: singleton({
      label: "Beállítások (mindkét nyelvre)",
      path: "content/settings",
      format: { data: "json" },
      schema: {
        email: text("E-mail-cím"),
        phone: text("Telefonszám"),
        appStoreUrl: optional("App Store link", "Üresen: a gomb „Hamarosan” állapotban van."),
        googlePlayUrl: optional("Google Play link", "Üresen: a gomb „Hamarosan” állapotban van. Ha mindkét link megvan, a várólista helyett a letöltés lesz a fő gomb."),
        registeredCount: optional("Regisztráltak száma", "Pl. „12 000+”. Üresen a semleges felirat látszik."),
        testimonialsEnabled: fields.checkbox({ label: "Tesztelői vélemények megjelenítése", defaultValue: false }),
        social: fields.object(
          {
            x: optional("X (Twitter) profil"),
            instagram: optional("Instagram profil"),
            youtube: optional("YouTube csatorna"),
          },
          { label: "Közösségi profilok (üresen rejtve)" },
        ),
        links: fields.object(
          {
            roadmap: optional("Roadmap"),
            about: optional("Rólunk"),
            blog: optional("Blog"),
            press: optional("Sajtó"),
            careers: optional("Karrier"),
            privacy: optional("Adatvédelmi tájékoztató"),
            terms: optional("ÁSZF"),
            cookies: optional("Cookie-tájékoztató"),
          },
          { label: "Lábléc linkjei (üresen rejtve)" },
        ),
        gtmId: fields.text({
          label: "Google Tag Manager azonosító",
          description: "GTM-XXXXXXX formátum. Üresen hagyva nincs mérés és nincs süti-sáv.",
          validation: { pattern: { regex: /^(GTM-[A-Z0-9]{4,12})?$/, message: "GTM-XXXXXXX formátum, vagy üres." } },
        }),
        metaPixelId: fields.text({
          label: "Meta Pixel azonosító",
          description: "Csak számok (Meta Eseménykezelő → Adatforrások → Pixel azonosító). Csak marketing-hozzájárulás után töltődik be. Üresen: nincs Meta Pixel.",
          validation: { pattern: { regex: /^(\d{10,20})?$/, message: "10–20 számjegy, vagy üres." } },
        }),
      },
    }),
  },
});
