import { groups } from "@/lib/content";
import { rv } from "@/lib/reveal";
import Testimonials from "./Testimonials";

export default function Groups() {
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
            <div key={g.image} className="inner-box">
              <img className="inner-image" src={g.image} alt={g.alt} width={272} height={210} loading="lazy" />
              <div className="inner-content-wrap">
                {g.tags.map((t) => (
                  <div key={t} className="tag-contnet">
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
          <a href={groups.ctaHref} className="nav-button nav-l w-button">
            {groups.cta}
          </a>
        </div>
      </div>
      <Testimonials />
    </section>
  );
}
