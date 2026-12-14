import { Fragment, type ReactNode } from "react";
import type { Metadata } from "next";
import Footer from "@/components/Footer";
import { buildMetadata } from "@/components/SiteShell";
import { getContent } from "@/lib/content";
import { LANG_PATH, LANGS, PRIVACY_PATH, otherLang, type Lang } from "@/lib/i18n";
import { UI } from "@/lib/ui";
import { PRIVACY, type Block } from "@/content/privacy";

export function privacyMetadata(lang: Lang): Metadata {
  const doc = PRIVACY[lang];
  const base = buildMetadata(lang);
  return {
    ...base,
    title: doc.metaTitle,
    description: doc.metaDescription,
    alternates: {
      canonical: PRIVACY_PATH[lang],
      languages: { ...Object.fromEntries(LANGS.map((l) => [l, PRIVACY_PATH[l]])), "x-default": PRIVACY_PATH.hu },
    },
    openGraph: { ...base.openGraph, url: PRIVACY_PATH[lang], title: doc.metaTitle, description: doc.metaDescription },
  };
}

/** [szöveg](url) → link; minden más sima szöveg. */
function rich(text: string): ReactNode {
  const parts: ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    const external = m[2].startsWith("http");
    parts.push(
      <a key={m.index} href={m[2]} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {m[1]}
      </a>,
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

function BlockView({ block, fill }: { block: Block; fill: (s: string) => string }) {
  switch (block.kind) {
    case "p":
      return <p className="legal-p">{rich(fill(block.text))}</p>;
    case "note":
      return <p className="legal-note">{rich(fill(block.text))}</p>;
    case "list":
      return (
        <ul className="legal-list">
          {block.items.map((item) => (
            <li key={item}>{rich(fill(item))}</li>
          ))}
        </ul>
      );
    case "facts":
      return (
        <dl className="legal-facts">
          {block.rows.map((r) => (
            <Fragment key={r.label}>
              <dt>{r.label}</dt>
              <dd>{rich(fill(r.value))}</dd>
            </Fragment>
          ))}
        </dl>
      );
    case "purpose":
      return (
        <article className="legal-card">
          <h3 className="legal-card-title">{block.title}</h3>
          <dl className="legal-facts legal-facts--card">
            {block.rows.map((r) => (
              <Fragment key={r.label}>
                <dt>{r.label}</dt>
                <dd>{rich(fill(r.value))}</dd>
              </Fragment>
            ))}
          </dl>
        </article>
      );
    case "table":
      return (
        <div className="legal-table-wrap" role="region" aria-label={block.head.join(", ")} tabIndex={0}>
          <table className="legal-table">
            <thead>
              <tr>
                {block.head.map((h) => (
                  <th key={h} scope="col">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, i) => (i === 0 ? <th key={i} scope="row">{rich(fill(cell))}</th> : <td key={i}>{rich(fill(cell))}</td>))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}

export default function PrivacyPage({ lang }: { lang: Lang }) {
  const c = getContent(lang);
  const doc = PRIVACY[lang];
  const other = otherLang(lang);
  const fill = (s: string) => s.replaceAll("{email}", c.settings.email).replaceAll("{phone}", c.settings.phone);

  return (
    <>
      <header className="legal-header">
        <div className="legal-header-inner">
          <a href={LANG_PATH[lang]} className="legal-logo" aria-label={doc.backHome}>
            <img src="/images/favo-logo.svg" alt="FAVO" width={131} height={50} />
          </a>
          <nav className="legal-header-nav">
            <a href={LANG_PATH[lang]} className="legal-back">
              ← {doc.backHome}
            </a>
            <a href={PRIVACY_PATH[other]} hrefLang={other} lang={other} className="legal-lang" aria-label={UI[lang].langSwitch.label}>
              {UI[lang].langSwitch.code}
            </a>
          </nav>
        </div>
      </header>

      <main id="top" className="legal">
        <div className="legal-hero">
          <h1 className="legal-title">{doc.title}</h1>
          <p className="legal-subtitle">{doc.subtitle}</p>
          <p className="legal-effective">{doc.effective}</p>
          {doc.translationNote && <p className="legal-note">{doc.translationNote}</p>}
        </div>

        <div className="legal-body">
          {doc.intro.map((t) => (
            <p key={t} className="legal-p legal-lead">
              {rich(t)}
            </p>
          ))}

          <nav className="legal-toc" aria-label={doc.tocTitle}>
            <p className="legal-toc-title">{doc.tocTitle}</p>
            <ol>
              {doc.sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`}>{s.title.replace(/^\d+\.\s*/, "")}</a>
                </li>
              ))}
            </ol>
          </nav>

          {doc.sections.map((s) => (
            <section key={s.id} id={s.id} className="legal-section">
              <h2 className="legal-h2">{s.title}</h2>
              {s.blocks.map((b, i) => (
                <BlockView key={i} block={b} fill={fill} />
              ))}
            </section>
          ))}

          <p className="legal-effective legal-effective--end">{doc.effective}</p>
        </div>
      </main>

      <Footer c={c} onHome={false} langHref={PRIVACY_PATH[other]} />
    </>
  );
}
