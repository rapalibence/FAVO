import type { Content } from "@/lib/content";
import { rv, type Breakpoint } from "@/lib/reveal";
import { FEATURE_ICONS } from "@/lib/structure";
import { UI } from "@/lib/ui";

const DESKTOP: Breakpoint[] = ["main", "medium"];

/** Az eredeti "Egy app…" kártyák egyedi beúszási késleltetései / offsetjei. */
const FEATURE_RV: [number, number][] = [
  [248, 12],
  [190, 9],
  [0, 0],
  [229, 0],
  [0, 0],
];
const FEATURE_EXTRA = ["", "_2nd", "", "_2nd", ""];

export default function MarqueeAndFeatures({ c }: { c: Content }) {
  const { marqueeTopics, useCases, features, misc } = c.copy;
  const ui = UI[c.lang];
  const count = c.settings.registeredCount;
  // A szalag kétszer tartalmazza a 10 kártyát, így a -50%-os eltolás varratmentes.
  const chips = [...marqueeTopics, ...marqueeTopics];

  return (
    <section className="section-marquee" aria-label={ui.marqueeSection}>
      <div className="marquee-horizontal" aria-hidden="true">
        <div className="track-horizontal">
          {chips.map((topic, i) => (
            <div key={i} className="marquee-text marquee-chip">
              <span>{topic}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="text-wraper">
        {count ? (
          <p className="heading-marquee">
            <span className="bold">{misc.registeredBefore}</span>
            <span className="black">{count}</span>
            <span className="bold">{misc.registeredMiddle}</span>
            {misc.registeredAfter}
          </p>
        ) : (
          <p className="heading-marquee">{c.copy.registeredFallback}</p>
        )}
      </div>

      <div className="service-wraper">
        <div className="container">
          <div className="service-top-content">
            <h2 className="heading-h2 mobile-heading">{useCases.title}</h2>
          </div>
          <div className="inner-wraper-content">
            <div className="wraper-box-1" {...rv("slideInBottom", 152, 11)}>
              <img
                src="/images/use-vote.webp"
                alt={useCases.vote.imageAlt}
                width={408}
                height={653}
                loading="lazy"
                className="image-wraper"
              />
              <div className="igen" aria-hidden="true">
                <div>{useCases.vote.yes}</div>
              </div>
              <div className="igen gray" aria-hidden="true">
                <div>{useCases.vote.no}</div>
              </div>
              <div className="bottom-content-wrap">
                <h3 className="heading-sm as-h4">{useCases.vote.title}</h3>
                <p className="paragrapgh-sm">{useCases.vote.text}</p>
              </div>
            </div>

            <div className="wraper-box-1" {...rv("slideInBottom", 210, 9)}>
              <img
                src="/images/use-ask.webp"
                alt={useCases.ask.imageAlt}
                width={544}
                height={870}
                loading="lazy"
                className="image-wraper"
              />
              <div className="igen gray large-button" aria-hidden="true">
                <span className="w-inline-block">
                  <img src="/images/flash-question.svg" alt="" width={42} height={42} loading="lazy" />
                </span>
                <span className="w-inline-block">
                  <img src="/images/new-question.svg" alt="" width={42} height={42} loading="lazy" />
                </span>
                <span className="w-inline-block">
                  <img src="/images/boost.svg" alt="" width={42} height={44} loading="lazy" />
                </span>
              </div>
              <div className="bottom-content-wrap">
                <h3 className="heading-sm as-h4">{useCases.ask.title}</h3>
                <p className="paragrapgh-sm">{useCases.ask.text}</p>
              </div>
            </div>

            <div className="wraper-box-1" {...rv("slideInBottom", 229, 14, DESKTOP)}>
              <img
                src="/images/rank-legenda-2.svg"
                alt={ui.legendBadgeAlt}
                width={130}
                height={130}
                loading="lazy"
                className="badges"
              />
              <img
                src="/images/use-points.webp"
                alt={useCases.points.imageAlt}
                width={544}
                height={870}
                loading="lazy"
                className="image-wraper"
              />
              <div className="bottom-content-wrap">
                <h3 className="heading-sm third-0 as-h4">{useCases.points.title}</h3>
                <p className="paragrapgh-sm">{useCases.points.text}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <img src="/images/blur-mire-hasznalod-a.webp" alt="" width={545} height={830} loading="lazy" className="left-blur" />
      <img src="/images/blur-right-top.webp" alt="" width={391} height={688} loading="lazy" className="right-blur" />

      <div className="section-scroll">
        <div className="container">
          <div className="service-top-content">
            <h2 className="heading-h2">{features.title}</h2>
          </div>
          <div className="inner-box-wraper">
            <div className="div-block" {...rv("slideInBottom", 0, 0, ["medium", "small", "tiny"])}>
              {features.items.map((f, i) => {
                const [delay, offset] = FEATURE_RV[i];
                const { icon, iconW } = FEATURE_ICONS[i];
                const tagWrapExtra = f.tags.length > 2 ? " _2" : "";
                return (
                  <div
                    key={i}
                    className={`cards-inner-contnet${FEATURE_EXTRA[i] ? " " + FEATURE_EXTRA[i] : ""}`}
                    {...rv("slideInBottom", delay, offset, DESKTOP)}
                  >
                    <img src={icon} alt="" width={iconW} height={42} loading="lazy" />
                    <h3 className="heading-h4 as-h4">{f.title}</h3>
                    <div className={`tag-box-wraper${tagWrapExtra}`}>
                      {f.tags.map((t, j) => (
                        <div
                          key={j}
                          className={`tag-line${f.tags.length > 2 ? (j === 0 ? " auto" : j === 1 ? " _22" : "") : ""}`}
                        >
                          <div>{t}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
