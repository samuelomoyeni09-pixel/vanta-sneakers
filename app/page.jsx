import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Collection from "@/components/Collection";
import Stats from "@/components/Stats";
import TechFeatures from "@/components/TechFeatures";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import { ColorwayProvider } from "@/lib/store";

export default function Home() {
  return (
    <ColorwayProvider>
      <Navbar />
      <Marquee />
      <main className="mx-auto max-w-6xl px-6">
        <Hero />
        <Collection />
        <Stats />
        <TechFeatures />
        <Footer />
      </main>
      <ScrollToTop />
    </ColorwayProvider>
  );
}
