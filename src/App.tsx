import { About } from "@/components/cafe/About";
import { CTA } from "@/components/cafe/CTA";
import { FloatingCall } from "@/components/cafe/FloatingCall";
import { Footer } from "@/components/cafe/Footer";
import { Gallery } from "@/components/cafe/Gallery";
import { Hero } from "@/components/cafe/Hero";
import { Location } from "@/components/cafe/Location";
import { Menu } from "@/components/cafe/Menu";
import { OfferBanner } from "@/components/cafe/OfferBanner";
import { Testimonials } from "@/components/cafe/Testimonials";

export function App() {
  return (
    <main className="min-h-screen bg-background">
      <Hero />
      <OfferBanner />
      <Menu />
      <About />
      <Testimonials />
      <Gallery />
      <Location />
      <CTA />
      <Footer />
      <FloatingCall />
    </main>
  );
}