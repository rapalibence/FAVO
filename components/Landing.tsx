import Cta from "@/components/Cta";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import Groups from "@/components/Groups";
import Hero from "@/components/Hero";
import MarqueeAndFeatures from "@/components/MarqueeAndFeatures";
import Navbar from "@/components/Navbar";
import Ranks from "@/components/Ranks";
import RevealObserver from "@/components/RevealObserver";
import Roadmap from "@/components/Roadmap";
import Safety from "@/components/Safety";
import { getContent } from "@/lib/content";
import type { Lang } from "@/lib/i18n";

/** A teljes egyoldalas landing, a megadott nyelven. */
export default function Landing({ lang }: { lang: Lang }) {
  const c = getContent(lang);
  const { copy } = c;
  return (
    <>
      <a href="#tartalom" className="skip-link">
        {copy.misc.skipLink}
      </a>
      <div className="page-wraper" id="top">
        <Navbar lang={lang} labels={copy.nav} download={copy.misc.download} />
        <main id="tartalom">
          <div className="main-wraper">
            <Hero c={c} />
            <MarqueeAndFeatures c={c} />
            <Roadmap steps={copy.steps} lang={lang} />
            <Ranks ranks={copy.ranks} lang={lang} />
          </div>
          <Safety safety={copy.safety} />
          <Groups c={c} />
          <Faq faq={copy.faq} />
          <Cta c={c} />
        </main>
      </div>
      <Footer c={c} />
      <RevealObserver />
    </>
  );
}
