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
| `lib/content.ts` | **Minden szöveg és adat** (menü, szekciók, rangok, GYIK, lábléc, linkek). Szövegcseréhez elég ezt szerkeszteni. |
| `components/` | Szekciók: `Hero`, `MarqueeAndFeatures`, `Roadmap` (4 lépés), `Ranks` (rang-karusszel), `Safety`, `Groups` + `Testimonials`, `Faq`, `Cta` + `NewsletterForm`, `Footer`, `Navbar` |
| `styles/webflow.css` | Az eredeti Webflow stíluslap (azonos osztálynevek → azonos kinézet) |
| `styles/embeds.css` | Az eredeti oldal egyedi CSS-blokkjai (futószalag, 4 lépés, rang-animáció) |
| `styles/site.css` | Saját kiegészítések és javítások |
| `lib/reveal.ts` + `components/RevealObserver.tsx` | Görgetésre beúszó animációk – az eredeti Webflow IX2 paraméterekkel (1000 ms, outQuart, egyedi késleltetések) |
| `app/api/subscribe/route.ts` | Hírlevél-feliratkozás végpont |
| `public/images/` | Optimalizált képek (WebP; ~19 MB → ~1,5 MB) |

## Környezeti változók (Vercel → Settings → Environment Variables)

| Változó | Mire jó |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Kanonikus domain, pl. `https://favo.hu`. **Amíg nincs beállítva, az oldal `noindex`**, hogy a helykitöltős tartalom ne kerüljön a keresőkbe. |
| `NEWSLETTER_WEBHOOK_URL` | Ide továbbítja a hírlevél-feliratkozásokat (Make / Zapier / n8n / Brevo / Supabase Edge Function). Nélküle az űrlap hibaüzenetet ad – szándékosan, hogy senki ne kapjon hamis visszaigazolást. |

## Mi változott az eredetihez képest

**Javítások**
- Minden menüpont és gomb működő horgonyra mutat (az eredetin mind `#` volt); a „GYIK” menüponthoz új GYIK-szekció készült, kizárólag az oldalon már szereplő állításokból.
- „4 lépés”: középső panel kiválasztásakor a jobb szélső panel kilógott – javítva; tableten/mobilon a csukott lépések üres kék blokkok helyett kompakt, feliratos sávok.
- Rangok: a végleges ranglista (2026-11-12) szerint – Szikra (3 szint), Láng (3), Csillag (3), Legenda (2), FAVO One. Új jelvények (`public/images/rank-*.svg`, generátor: `scripts/make_badges.py`): szám és római szám nélkül, a szintet a szikrák / lángok / csillagok száma mutatja, szárny és szalag nélkül.
- Ismétlődő feliratok javítva („ismerősöknek ×2” → „ismerősöknek / barátoknak”, „a te városodról ×2”, „Cookie-k ×2”).
- Mobil láblécben a telefon/e-mail link működik.
- A Webflow-űrlap helyett saját feliratkozási végpont (validálás, spamcsapda).

**Fejlesztések**
- Sticky, áttetsző menü görgetéskor (az eredeti szkript ezt előkészítette, de CSS nem tartozott hozzá).
- Rang-karusszel: rangcsaládonként lapoz, alatta a szintek jelvényei; kattintható jelölők, szünet egérrel/fókusszal.
- Tesztelői slider: húzással/swipe-pal is léptethető.
- A futószalag üres fehér kártyái helyett témacímkék (`lib/content.ts` → `marqueeTopics`).
- CTA: a drótváz-helykitöltő helyett az app ikonja.
- SEO: magyar `lang`, meta + Open Graph kép, JSON-LD (Organization, FAQPage), sitemap, robots, valódi FAVO favicon.
- Akadálymentesség: billentyűzettel kezelhető lépések és menü, alt szövegek, „Ugrás a tartalomra” link, `prefers-reduced-motion` támogatás.
- Teljesítmény: WebP képek, lazy loading, önkiszolgált Figtree betűtípus.

## Nyitott tartalmi pontok (TODO a `lib/content.ts`-ben)
- Regisztrált felhasználók száma („X 000+”)
- Valódi tesztelői vélemények (most az eredeti helykitöltő szövege)
- App Store / Google Play és közösségi linkek
- Adatvédelem, ÁSZF, Cookie, Rólunk, Blog, Sajtó, Karrier oldalak
- A hero képbe égetett „14+ korhatár” címke (a kép cseréjével módosítható)
