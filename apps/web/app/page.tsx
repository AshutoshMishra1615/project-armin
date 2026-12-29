import { EnvelopeShell } from "../components/EnvelopeShell";
import { HeroSection } from "../components/hero-section";
import { Navbar } from "../components/Navbar";

export default function WebHomePage() {
  return (
    <>
      <Navbar />
      <EnvelopeShell>
        <main className="flex flex-1 flex-col">
          <HeroSection />
        </main>
      </EnvelopeShell>
    </>
  );
}
