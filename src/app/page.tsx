import Backdrop from "@/components/Backdrop";
import ScrollFX from "@/components/ScrollFX";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Ticker from "@/components/Ticker";
import Projects from "@/components/Projects";
import WhyChooseUs from "@/components/WhyChooseUs";
import Pricing from "@/components/Pricing";
import Footer from "@/components/Footer";
import {
  SocialProof,
  ProblemSolution,
  Benefits,
  Testimonials,
  Offer,
  Guarantee,
  Urgency,
  FAQ,
  FinalCTA,
} from "@/components/ConversionSections";

export default function Home() {
  return (
    <div className="relative isolate min-h-screen overflow-hidden bg-obsidian">
      <Backdrop />
      <ScrollFX />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <SocialProof />
        <Ticker />
        <Projects />
        <ProblemSolution />
        <Benefits />
        <Testimonials />
        <Offer />
        <Guarantee />
        <Urgency />
        <WhyChooseUs />
        <Pricing />
        <FAQ />
        <FinalCTA />
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}
