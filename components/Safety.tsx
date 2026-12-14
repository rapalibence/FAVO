import type { Copy } from "@/lib/content";
import { rv, type Breakpoint } from "@/lib/reveal";
import { SAFETY_ITEMS } from "@/lib/structure";

const DESKTOP: Breakpoint[] = ["main", "medium"];
const SAFETY_RV: [number, number][] = [
  [210, 10],
  [190, 16],
  [305, 18],
];

export default function Safety({ safety }: { safety: Copy["safety"] }) {
  return (
    <section id="biztonsag" className="section-steps" aria-labelledby="biztonsag-title">
      <div className="container">
        <div className="service-top-content">
          <h2 id="biztonsag-title" className="heading-h2 heading-w">
            {safety.title}
          </h2>
        </div>
        <div className="box-content">
          {safety.items.map((text, i) => {
            const item = { ...SAFETY_ITEMS[i], ...text };
            return (
            <div key={i} className="box-content-first" {...rv("slideInBottom", SAFETY_RV[i][0], SAFETY_RV[i][1], DESKTOP)}>
              <div className="contnet-wraper">
                <img className="image-2" src={item.card} alt="" width={272} height={435} loading="lazy" />
                <img
                  className={`image-small${item.iconClass ? " " + item.iconClass : ""}`}
                  src={item.icon}
                  alt=""
                  width={195}
                  height={195}
                  loading="lazy"
                />
                <div className="bottom-content-wrap _100">
                  <h3 className="heading-sm as-h4">{item.title}</h3>
                  <p className="paragrapgh-sm top-20">{item.text}</p>
                </div>
              </div>
            </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
