import { Phone, Calendar, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImg from "@/assets/hero-cafe.jpg";

const PHONE = "01211533820";

export function Hero() {
  return (
    <section className="relative min-h-[100svh] w-full overflow-hidden">
      <img
        src={heroImg}
        alt="Ganoderma Café — أجواء هادئة ودافئة"
        width={1920}
        height={1080}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 gradient-hero" />
      <div className="absolute inset-0 bg-gradient-to-b from-primary/40 via-primary/30 to-primary/85" />

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-6xl flex-col items-center justify-center px-6 py-24 text-center">
        <div className="animate-fade-in mb-6 inline-flex items-center gap-2 rounded-full border border-secondary/30 bg-primary/30 px-4 py-2 backdrop-blur-md">
          <div className="flex gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-3.5 w-3.5 fill-gold text-gold" />
            ))}
          </div>
          <span className="text-xs font-medium text-secondary md:text-sm">
            تقييم 5.0 — تجربة مميزة لكل زائر
          </span>
        </div>

        <h1 className="animate-fade-up mb-5 text-4xl font-bold leading-tight text-secondary md:text-6xl lg:text-7xl">
          استمتع بالهدوء والمذاق الحقيقي
          <span className="mt-3 block text-gradient-gold" style={{ fontFamily: "Playfair Display, serif" }}>
            Ganoderma Café
          </span>
        </h1>

        <p
          className="animate-fade-up mx-auto mb-10 max-w-2xl text-lg text-secondary/90 md:text-xl"
          style={{ animationDelay: "0.15s" }}
        >
          مكانك المثالي للاسترخاء، الشغل، ومقابلة أصحابك ☕🌿
          <br />
          أجواء هادية، خدمة راقية، وقهوة مختصة بطعم لا يُنسى.
        </p>

        <div
          className="animate-fade-up flex flex-col items-center gap-4 sm:flex-row"
          style={{ animationDelay: "0.3s" }}
        >
          <Button asChild variant="hero" size="xl">
            <a href="#location">
              <Calendar className="h-5 w-5" />
              احجز مكانك
            </a>
          </Button>
          <Button asChild variant="heroOutline" size="xl">
            <a href={`tel:${PHONE}`}>
              <Phone className="h-5 w-5" />
              اتصل الآن
            </a>
          </Button>
        </div>

        <a
          href="#menu"
          className="animate-float absolute bottom-8 left-1/2 -translate-x-1/2 text-secondary/70 transition-colors hover:text-secondary"
          aria-label="انزل لاكتشاف المزيد"
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 5v14M5 12l7 7 7-7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </div>
    </section>
  );
}
