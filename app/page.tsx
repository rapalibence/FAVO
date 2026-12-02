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

export default function Home() {
  return (
    <>
      <a href="#tartalom" className="skip-link">
        Ugrás a tartalomra
      </a>
      <div className="page-wraper" id="top">
        <Navbar />
        <main id="tartalom">
          <div className="main-wraper">
            <Hero />
            <MarqueeAndFeatures />
            <Roadmap />
            <Ranks />
          </div>
          <Safety />
          <Groups />
          <Faq />
          <Cta />
        </main>
      </div>
      <Footer />
      <RevealObserver />
    </>
  );
}
