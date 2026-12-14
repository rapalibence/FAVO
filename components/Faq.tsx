import type { Copy } from "@/lib/content";
import { rv } from "@/lib/reveal";

/** Új szekció: a menüben szereplő „GYIK” az eredetin sehova nem mutatott. */
export default function Faq({ faq }: { faq: Copy["faq"] }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.items.map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: i.a },
    })),
  };

  return (
    <section id="gyik" className="section-steps faq-section" aria-labelledby="gyik-title">
      <div className="container">
        <div className="service-top-content">
          <h2 id="gyik-title" className="heading-h2 heading-w">
            {faq.title}
          </h2>
        </div>
        <div className="faq-list" {...rv("slideInBottom", 120, 8)}>
          {faq.items.map((item, i) => (
            <details key={i} className="faq-item" name="gyik" open={i === 0}>
              <summary className="faq-q">
                <span>{item.q}</span>
                <span className="faq-icon" aria-hidden="true" />
              </summary>
              <div className="faq-a">
                <p>{item.a}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </section>
  );
}
