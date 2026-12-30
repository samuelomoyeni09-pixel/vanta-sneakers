import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Collection from "@/components/Collection";
import Stats from "@/components/Stats";
import TechFeatures from "@/components/TechFeatures";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import Bag from "@/components/Bag";
import Motion from "@/components/Motion";
import { ColorwayProvider } from "@/lib/store";
import { BagProvider } from "@/lib/bag";

export default function Home() {
  return (
    <Motion>
      <ColorwayProvider>
        <BagProvider>
          <Navbar />
          <main>
            <div className="mx-auto max-w-6xl px-6">
              <Hero />
            </div>
            <Marquee />
            <div className="mx-auto max-w-6xl px-6">
              <Collection />
              <Stats />
              <TechFeatures />
            </div>
          </main>
          <div className="mx-auto max-w-6xl px-6">
            <Footer />
          </div>
          <ScrollToTop />
          <Bag />
        </BagProvider>
      </ColorwayProvider>
    </Motion>
  );
}
