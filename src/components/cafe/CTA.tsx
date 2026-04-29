import { Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

const PHONE = "01211533820";

export function CTA() {
  return (
    <section className="relative overflow-hidden gradient-cta py-24 md:py-32">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute -right-20 -top-20 h-96 w-96 rounded-full bg-gold blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-96 w-96 rounded-full bg-secondary blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-4xl px-6 text-center">
        <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-full gradient-gold text-3xl shadow-gold">
          ☕
        </div>
        <h2 className="mb-6 text-4xl font-bold leading-tight text-secondary md:text-6xl">
          جاهز تجرّب قعدة مختلفة؟ 🌿
        </h2>
        <p className="mx-auto mb-10 max-w-2xl text-lg text-secondary/90">
          مكانك مستنيك في Ganoderma. تعالى عيش لحظات هادية مع طعم لا يُنسى.
        </p>
        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button asChild variant="hero" size="xl">
            <a href={`tel:${PHONE}`}>
              <Phone className="h-5 w-5" />
              احجز أو اتصل
            </a>
          </Button>
          <Button asChild variant="heroOutline" size="xl">
            <a href="#location">
              <MapPin className="h-5 w-5" />
              زورنا النهاردة
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
