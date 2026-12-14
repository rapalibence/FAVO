import type { Content } from "@/lib/content";
import { rv } from "@/lib/reveal";
import { GROUP_IMAGES } from "@/lib/structure";
import Testimonials from "./Testimonials";

export default function Groups({ c }: { c: Content }) {
  const { groups, testimonials } = c.copy;
  return (
    <section id="csoportok" className="section-steps bg" aria-labelledby="csoportok-title">
      <div className="container">
        <div className="service-top-content">
          <h2 id="csoportok-title" className="heading-h2 heading-w">
            {groups.title}
          </h2>
        </div>
        <div className="box-content box-small" {...rv("growIn", 76, 10)}>
          {groups.items.map((g, i) => (
            <div key={i} className="inner-box">
              <img className="inner-image" src={GROUP_IMAGES[i]} alt={g.alt} width={272} height={210} loading="lazy" />
              <div className="inner-content-wrap">
                {g.tags.map((t, j) => (
                  <div key={j} className="tag-contnet">
                    <div>{t}</div>
                  </div>
                ))}
              </div>
              {i === 0 && (
                <img
                  className="switch"
                  src="/images/group-switch.webp"
                  alt=""
                  width={293}
                  height={180}
                  loading="lazy"
                  {...rv("slideInLeft", 95, 7)}
                />
              )}
              {i === groups.items.length - 1 && (
                <img
                  className="question-img"
                  src="/images/group-new-question.webp"
                  alt=""
                  width={188}
                  height={200}
                  loading="lazy"
                  {...rv("slideInRight", 171, 5)}
                />
              )}
            </div>
          ))}
        </div>
        <div className="button-content-wraper">
          <a href={c.groupsHref} className="nav-button nav-l w-button groups-cta">
            <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path
                fill="currentColor"
                d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm9 7.4L4.6 7H4v.4l8 5.6 8-5.6V7h-.6L12 12.4Z"
              />
            </svg>
            {groups.cta}
          </a>
        </div>
      </div>
      {c.settings.testimonialsEnabled && <Testimonials t={testimonials} lang={c.lang} />}
    </section>
  );
}
