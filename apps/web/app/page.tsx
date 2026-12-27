import { AboutUsSection } from "../components/about-us/AboutUsSection";
import { LazyFooter } from "../components/footer/LazyFooter";
import { HeroSection } from "../components/hero-section";

export default function WebHomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F5E6C4]">
      <main className="flex min-h-screen flex-1 flex-col">
        <HeroSection />
        <AboutUsSection />

        {/* Cream parchment section slots so remaining sections have room before Footer */}
        <section
          id="events"
          aria-label="Events"
          className="min-h-[40svh] scroll-mt-20 bg-[#F5E6C4]"
        />
        <section
          id="faqs"
          aria-label="FAQs"
          className="min-h-[40svh] scroll-mt-20 bg-[#F5E6C4]"
        />
        <section
          id="sponsors"
          aria-label="Sponsors"
          className="min-h-[40svh] scroll-mt-20 bg-[#F5E6C4]"
        />
      </main>

      {/* True Footer anchored seamlessly below About Us, fading up into view */}
      <div className="w-full">
        <LazyFooter />
      </div>
    </div>
  );
}
