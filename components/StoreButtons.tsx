import { site } from "@/lib/content";

type Variant = "default" | "cta";

function Badge({ href, src, alt, label, w }: { href: string | null; src: string; alt: string; label: string; w: number }) {
  const img = <img src={src} alt={href ? alt : ""} width={w} height={42} loading="lazy" />;
  if (href) {
    return (
      <a href={href} className="button-l w-inline-block" aria-label={label} target="_blank" rel="noopener noreferrer">
        {img}
      </a>
    );
  }
  // Még nincs kint az áruházban: nem kattintható, „Hamarosan” jelöléssel.
  return (
    <span className="button-l w-inline-block store-soon" role="img" aria-label={`${label} – hamarosan`}>
      {img}
      <span className="store-soon-tag" aria-hidden="true">
        Hamarosan
      </span>
    </span>
  );
}

/** App Store + Google Play gombok. `variant="cta"` a záró szekció szélesebb gombjai. */
export default function StoreButtons({ variant = "default" }: { variant?: Variant }) {
  const cta = variant === "cta";
  const w = cta ? 219 : 152;
  return (
    <>
      <Badge
        href={site.appStoreUrl}
        src={cta ? "/images/badge-app-store-cta.webp" : "/images/badge-app-store.webp"}
        alt="Download on the App Store"
        label="Letöltés az App Store-ból"
        w={w}
      />
      <Badge
        href={site.googlePlayUrl}
        src={cta ? "/images/badge-google-play-cta.webp" : "/images/badge-google-play.webp"}
        alt="Get it on Google Play"
        label="Letöltés a Google Playről"
        w={w}
      />
    </>
  );
}
