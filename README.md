# FAVO – weboldal

A [favo-hu.webflow.io](https://favo-hu.webflow.io/) Webflow-oldal kódra átültetett, továbbfejlesztett változata.
**Next.js 16 (App Router) · React 19 · TypeScript · Vercel.**

## Fejlesztés

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # éles build
```

## Hol mit találsz

| Útvonal | Tartalom |
| --- | --- |
| `content/hu.json`, `content/en.json` | **Az oldal összes látható szövege** nyelvenként (ugyanaz a szerkezet). A tartalomkezelőből (`/keystatic`) szerkeszthető. |
| `content/settings.json` | Nyelvtől független beállítások: e-mail, telefon, áruházlinkek, regisztráltak száma, tesztelői blokk kapcsolója, közösségi és jogi linkek. Üres érték = rejtve. |
| `lib/structure.ts` | Szerkezeti adatok: menühorgonyok, ikonok, képek, rangjelvények (a szövegek ugyanebben a sorrendben tartoznak hozzájuk). |
| `lib/ui.ts` | Akadálymentességi feliratok (aria-label, alt) nyelvenként. |
| `lib/content.ts` | Típusok és a `getContent(lang)` összerakó. |
| `app/(hu)/`, `app/(en)/en/` | A magyar (`/`) és az angol (`/en`) oldal, saját `<html lang>`-gal (két root layout). |
| `components/SiteShell.tsx` | Közös metaadatok (hreflang, Open Graph nyelvenként: `public/og.jpg`, `public/og-en.jpg`), betűtípus, JSON-LD. |
| `keystatic.config.ts`, `app/keystatic/`, `app/api/keystatic/` | A tartalomkezelő. |
| `components/` | Szekciók: `Hero`, `MarqueeAndFeatures`, `Roadmap` (4 lépés), `Ranks` (rang-karusszel), `Safety`, `Groups` + `Testimonials`, `Faq`, `Cta` + `NewsletterForm`, `Footer`, `Navbar`; az egész oldal: `Landing`. |
| `styles/webflow.css` | Az eredeti Webflow stíluslap (azonos osztálynevek → azonos kinézet) |
| `styles/embeds.css` | Az eredeti oldal egyedi CSS-blokkjai (futószalag, 4 lépés, rang-animáció, menüsáv, lebegő elemek) |
| `styles/site.css` | Saját kiegészítések és javítások |
| `lib/reveal.ts` + `components/RevealObserver.tsx` | Görgetésre beúszó animációk – az eredeti Webflow IX2 paraméterekkel |
| `lib/heroWord.ts` | A hero kép „Számít.” / „It counts.” felirata (SVG, hosszabb szövegnél automatikusan kisebb betű) |
| `app/api/subscribe/route.ts` | Hírlevél-feliratkozás végpont |

## Tartalomkezelő (Keystatic)

Felület: **`/keystatic`** (pl. https://www.favo.hu/keystatic). Három lap: *Magyar oldal*, *English page*, *Beállítások*.
Mentéskor a változás commitként bekerül a GitHub-repóba, és a Vercel 1–2 perc alatt kiteszi.

- **Helyben** (`npm run dev` → http://localhost:3000/keystatic) belépés nélkül, közvetlenül a `content/` fájlokat írja.
- **Élesben** GitHub-belépéssel működik. Amíg nincs beállítva, a `/keystatic` csak egy tájékoztatót mutat, az API pedig 404-et ad.

### Élesítés (egyszeri beállítás)

1. **GitHub App** (a `rapalibence` fiókban): GitHub → Settings → Developer settings → GitHub Apps → *New GitHub App*
   - Name: pl. `FAVO Keystatic` · Homepage URL: `https://www.favo.hu/keystatic`
   - Callback URL: `https://www.favo.hu/api/keystatic/github/oauth/callback`
   - ☑ *Request user authorization (OAuth) during installation*
   - Webhook: kikapcsolva
   - Repository permissions: **Contents: Read and write**, **Metadata: Read-only**, **Pull requests: Read-only**
   - Létrehozás után: *Generate a new client secret*, majd *Install App* → csak a `rapalibence/FAVO` repó.
2. **Vercel** (favo projekt → Settings → Environment Variables, Production):
   - `KEYSTATIC_GITHUB_CLIENT_ID` – a GitHub App *Client ID*-ja
   - `KEYSTATIC_GITHUB_CLIENT_SECRET` – a generált client secret
   - `KEYSTATIC_SECRET` – hosszú véletlen szöveg (pl. `openssl rand -hex 32`)
   - `NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG` – a GitHub App URL-beli neve (pl. `favo-keystatic`)
3. **Redeploy**, majd https://www.favo.hu/keystatic → *Sign in with GitHub*. Szerkeszteni az tud, akinek írási joga van a repóhoz.

A listák elemszáma ott rögzített, ahol képek vagy ikonok tartoznak hozzájuk (4 címke, 5 funkciókártya, 4 lépés, 5 rangcsalád, 3 biztonsági kártya, 3 csoportkép).

## Környezeti változók (Vercel → Settings → Environment Variables)

| Változó | Mire jó |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Kanonikus domain, pl. `https://www.favo.hu`. **Amíg nincs beállítva, az oldal `noindex`**, hogy a félkész tartalom ne kerüljön a keresőkbe. |
| `NEWSLETTER_WEBHOOK_URL` | Ide továbbítja a hírlevél-feliratkozásokat (Make / Zapier / n8n / Brevo / Supabase Edge Function). Amíg nincs beállítva, az űrlap helyett e-mailes várólista látszik. |
| `KEYSTATIC_*`, `NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG` | A tartalomkezelő éles GitHub-belépése (lásd fent). |
| `SITE_PASSWORD` | **Jelszavas „Fejlesztés alatt” zár.** Ha be van állítva, minden oldalon a zároló oldal jelenik meg, amíg a látogató meg nem adja ezt a jelszót. A belépés 30 napig él; jelszócsere után mindenkinek újra be kell lépnie. Törlés + redeploy = az oldal újra nyilvános. |

### Mérés: Google Tag Manager + süti-sáv

- A GTM-azonosító a tartalomkezelő **Beállítások** lapján van (`gtmId`, most `GTM-TMJSCFNQ`). Üresen hagyva nincs mérés és nincs süti-sáv.
- **Consent Mode v2:** a `<head>` legelején minden mérés és hirdetési süti alapból tiltva (`lib/consent.ts`), a GTM csak ezután töltődik be. A visszatérő látogató korábbi döntése azonnal érvényesül.
- **Süti-sáv:** `components/CookieConsent.tsx` (vanilla-cookieconsent v3), magyarul és angolul, egyenrangú „Elfogadom mind” / „Elutasítom” gombbal. A lábléc „Süti-beállítások” gombja újranyitja.
- Kategóriák → Google-jelek: **Statisztika** = `analytics_storage`, **Marketing** = `ad_storage`, `ad_user_data`, `ad_personalization`. Minden döntésnél `consent_update` dataLayer-esemény megy (`consent_analytics`, `consent_marketing` változókkal) – erre lehet a Meta Pixelt triggerelni a GTM-ben.
- A GTM-ben: a GA4 a Consent Mode-ot magától követi; a Meta Pixel (és minden nem Google-címke) kapjon „Additional consent: `ad_storage`” beállítást, vagy a `consent_update` eseményre, `consent_marketing = true` feltétellel induljon.
- **Meta Pixel:** a Pixel-azonosító a tartalomkezelő Beállításaiban (`metaPixelId`). A kód (`components/CookieConsent.tsx`) csak Marketing-hozzájárulás után tölti be, `PageView`-t küld, a várólista-gombra kattintáskor `Lead`-et; visszavonáskor `fbq('consent','revoke')`. **Ne tegyük be a Pixelt a GTM-be is**, különben duplán számol.
- Várólista-kattintás: `waitlist_click` dataLayer-esemény (a GA4-ben konverziónak jelölhető).
- A zároló oldalon és a `/keystatic` alatt nincs mérés.

### Adatvédelmi tájékoztató

- Oldalak: `/adatvedelem` (magyar, ez az irányadó) és `/en/privacy` (angol fordítás). Szöveg: `content/privacy.ts`, megjelenítés: `components/PrivacyPage.tsx`.
- Adatkezelő: AVEON INVEST Kft. (Cg. 07-09-028687). Az e-mail és a telefonszám a tartalomkezelő Beállításaiból jön.
- A lábléc „Adatvédelem” és „Cookie-k” linkje, valamint a süti-sáv erre az oldalra mutat (a Beállításokban megadott külső link felülírja).
- **Frissíteni kell**, ha új mérőeszköz, hírlevél-szolgáltató, űrlap vagy adatfeldolgozó kerül az oldalra.

### Jelszavas zár (`SITE_PASSWORD`)

- Kód: `proxy.ts` (kapuőr), `app/(lock)/fejlesztes-alatt` (zároló oldal), `app/api/belepes` (jelszó-ellenőrzés), `lib/previewLock.ts`.
- A zár alól kivétel: statikus fájlok (képek, `og.jpg`, `robots.txt`, `sitemap.xml`), `/api/*` és a `/keystatic` tartalomkezelő (azt a GitHub-belépés védi).
- A jelszó csak a Vercelben van, a repóban soha (a repó nyilvános). Bekapcsolás/kikapcsolás után **redeploy** kell.

## Mi változott az eredetihez képest

**Javítások**
- Minden menüpont és gomb működő horgonyra mutat (az eredetin mind `#` volt); a „GYIK” menüponthoz új GYIK-szekció készült, kizárólag az oldalon már szereplő állításokból.
- „4 lépés”: középső panel kiválasztásakor a jobb szélső panel kilógott – javítva; tableten/mobilon a csukott lépések üres kék blokkok helyett kompakt, feliratos sávok.
- Rangok: a végleges ranglista (2026-11-12) szerint – Szikra (3 szint), Láng (3), Csillag (3), Legenda (2), FAVO One. Új jelvények (`public/images/rank-*.svg`, generátor: `scripts/make_badges.py`): szám és római szám nélkül, a szintet a szikrák / lángok / csillagok száma mutatja, szárny és szalag nélkül.
- Ismétlődő feliratok javítva („ismerősöknek ×2” → „ismerősöknek / barátoknak”, „a te városodról ×2”, „Cookie-k ×2”).
- Mobil láblécben a telefon/e-mail link működik.
- A Webflow-űrlap helyett saját feliratkozási végpont (validálás, spamcsapda).

**Fejlesztések**
- Ragadós menü görgetéskor (az eredeti embed kinézetével, de `position: sticky`, így a tartalom nem ugrik).
- Rang-karusszel: rangcsaládonként lapoz, alatta a szintek jelvényei; kattintható jelölők, szünet egérrel/fókusszal.
- Tesztelői slider: húzással/swipe-pal is léptethető.
- A futószalag üres fehér kártyái helyett témacímkék (`marqueeTopics`).
- CTA: a drótváz-helykitöltő helyett az app ikonja.
- SEO: nyelvenkénti `lang` és hreflang, meta + Open Graph kép, JSON-LD (Organization, FAQPage), sitemap, robots, valódi FAVO favicon.
- Akadálymentesség: billentyűzettel kezelhető lépések és menü, alt szövegek, „Ugrás a tartalomra” link, `prefers-reduced-motion` támogatás.
- Teljesítmény: WebP képek, lazy loading, önkiszolgált Figtree betűtípus.

## UX-átvizsgálat (2026-12-02)
- Az app még nincs az áruházakban: az áruházgombok „Hamarosan” állapotban, a fő CTA az „Értesíts, ha elérhető”. Amíg nincs hírlevél-szolgáltató (`NEWSLETTER_WEBHOOK_URL`), a várólista előre kitöltött e-mailben megy a help@favo.life címre, és a hibát adó űrlap rejtve van. Ha beállítod a webhookot és újratelepítesz, automatikusan visszajön az űrlap. Ha megvannak az áruházlinkek, a Beállításokban kell megadni őket.
- Helykitöltők rejtve: tesztelői vélemények (Beállítások → kapcsoló), „X 000+” (Beállítások → regisztráltak száma).
- A lábléc linkjei rejtve maradnak, amíg a Beállításokban nincs megadva a címük.
- Javítva: vízszintes kilógás 992–1065 px-en, mobilos oldalra billegés, a 4 lépés szövegét kitakaró kép tableten/mobilon, a lusta képek miatti layout-ugrás (a horgonylinkek most pontosan érkeznek), kontraszt (`--blue-strong`), címsor-hierarchia, helyesírás, érintési célok, aktív menüpont, a rang-karusszel megállítható (interakció után magától is megáll).

## Kétnyelvűség (2026-12)
- Magyar: `/`, angol: `/en`. Nyelvváltó a menüben és a láblécben (az eredeti terv „HU” dobozának helyén).
- `hreflang` (hu, en, x-default), nyelvenkénti `<html lang>`, Open Graph locale és megosztási kép, sitemap mindkét URL-lel.
- A hero kép „Számít.” felirata a képből szöveggé vált (`lib/heroWord.ts`), így fordítható.
- Az app képernyőképei (4 lépés, hero) magyar felületet mutatnak – az app nyelve magyar.

## Nyitott tartalmi pontok (a tartalomkezelő Beállítások lapján)
- Regisztrált felhasználók száma („X 000+”)
- Valódi tesztelői vélemények (addig a blokk rejtve)
- App Store / Google Play és közösségi linkek
- Adatvédelem, ÁSZF, Cookie, Rólunk, Blog, Sajtó, Karrier oldalak
- Célcsoport-szövegek a 18+ döntéshez igazítva (Z/Alfa generáció, suli, „14+ korhatár” címke – utóbbi már HTML-ben: `hero.tags`)
