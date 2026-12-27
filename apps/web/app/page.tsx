import { AboutUsSection } from "../components/about-us/AboutUsSection";
import { LazyFooter } from "../components/footer/LazyFooter";
import { HeroSection } from "../components/hero-section";

export default function WebHomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F5E6C4]">
      <main className="flex min-h-screen flex-1 flex-col">
        <HeroSection />
        <AboutUsSection />

        
        
      </main>

      {/* True Footer anchored seamlessly below About Us, fading up into view */}
      <div className="w-full">
        <LazyFooter />
      </div>
    </div>
  );
}
