import { site } from "@/lib/content";

/** App Store + Google Play gombok. `variant="cta"` a záró szekció szélesebb gombjai. */
export default function StoreButtons({ variant = "default" }: { variant?: "default" | "cta" }) {
  const cta = variant === "cta";
  const w = cta ? 219 : 152;
  return (
    <>
      <a href={site.appStoreUrl} className="button-l w-inline-block" aria-label="Letöltés az App Store-ból">
        <img
          src={cta ? "/images/badge-app-store-cta.webp" : "/images/badge-app-store.webp"}
          alt="Download on the App Store"
          width={w}
          height={42}
          loading="lazy"
        />
      </a>
      <a href={site.googlePlayUrl} className="button-l w-inline-block" aria-label="Letöltés a Google Playről">
        <img
          src={cta ? "/images/badge-google-play-cta.webp" : "/images/badge-google-play.webp"}
          alt="Get it on Google Play"
          width={w}
          height={42}
          loading="lazy"
        />
      </a>
    </>
  );
}
