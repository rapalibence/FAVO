import type { Content } from "@/lib/content";
import { UI } from "@/lib/ui";

type Variant = "default" | "cta";

function Badge({
  href,
  src,
  alt,
  label,
  soonLabel,
  soonTag,
  w,
}: {
  href: string;
  src: string;
  alt: string;
  label: string;
  soonLabel: string;
  soonTag: string;
  w: number;
}) {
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
    <span className="button-l w-inline-block store-soon" role="img" aria-label={soonLabel}>
      {img}
      <span className="store-soon-tag" aria-hidden="true">
        {soonTag}
      </span>
    </span>
  );
}

/** App Store + Google Play gombok. `variant="cta"` a záró szekció szélesebb gombjai. */
export default function StoreButtons({ c, variant = "default" }: { c: Content; variant?: Variant }) {
  const ui = UI[c.lang];
  const cta = variant === "cta";
  const w = cta ? 219 : 152;
  return (
    <>
      <Badge
        href={c.settings.appStoreUrl}
        src={cta ? "/images/badge-app-store-cta.webp" : "/images/badge-app-store.webp"}
        alt="Download on the App Store"
        label={ui.appStore}
        soonLabel={ui.soon(ui.appStore)}
        soonTag={c.copy.misc.comingSoon}
        w={w}
      />
      <Badge
        href={c.settings.googlePlayUrl}
        src={cta ? "/images/badge-google-play-cta.webp" : "/images/badge-google-play.webp"}
        alt="Get it on Google Play"
        label={ui.googlePlay}
        soonLabel={ui.soon(ui.googlePlay)}
        soonTag={c.copy.misc.comingSoon}
        w={w}
      />
    </>
  );
}
