import Hero from "@/components/Hero";
import Features from "@/components/Features";
import DetailedFeatures from "@/components/DetailedFeatures";
import HowItWorks from "@/components/HowItWorks";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-background selection:bg-gold/30">
      <Hero />
      <CTA />
      <Features />
      <DetailedFeatures />
      <HowItWorks />
      <Testimonials />
      <FAQ />
      <Footer />
    </main>
  );
}
