import { MapPin, Phone, Clock, Navigation, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const PHONE = "01211533820";
const WA_NUMBER = "201211533820";
const WA_MSG = encodeURIComponent("مرحبًا 👋 حابب أحجز طاولة في Ganoderma Café");
const ADDRESS = "تقاطع شارع الزقازيق، الأقصر، محافظة الإسماعيلية";
const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Ganoderma Café الإسماعيلية شارع الزقازيق الأقصر")}`;

export function Location() {
  return (
    <section id="location" className="bg-background py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-widest text-gold">
            تواصل معنا
          </span>
          <h2 className="mb-4 text-4xl font-bold text-primary md:text-5xl">
            تعالى لينا
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            مستنينك في أي وقت — قعدتك جاهزة وقهوتك بتنادي عليك.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <InfoCard icon={MapPin} title="العنوان" lines={[ADDRESS]} />
          <InfoCard
            icon={Phone}
            title="رقم التليفون"
            lines={[PHONE]}
            href={`tel:${PHONE}`}
            highlight
          />
          <InfoCard
            icon={Clock}
            title="مواعيد العمل"
            lines={["مفتوح يوميًا", "من 9 صباحًا إلى 3:30 فجرًا"]}
          />
        </div>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 rounded-3xl border border-border bg-secondary/30 p-8 sm:flex-row sm:flex-wrap">
          <Button asChild variant="forest" size="lg">
            <a href={`tel:${PHONE}`}>
              <Phone className="h-5 w-5" />
              اتصل الآن
            </a>
          </Button>
          <Button asChild variant="whatsapp" size="lg">
            <a href={`https://wa.me/${WA_NUMBER}?text=${WA_MSG}`} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="h-5 w-5" />
              راسلنا واتساب
            </a>
          </Button>
          <Button asChild variant="gold" size="lg">
            <a href={MAPS_URL} target="_blank" rel="noopener noreferrer">
              <Navigation className="h-5 w-5" />
              افتح في الخريطة
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}

function InfoCard({
  icon: Icon,
  title,
  lines,
  href,
  highlight,
}: {
  icon: React.ElementType;
  title: string;
  lines: string[];
  href?: string;
  highlight?: boolean;
}) {
  const Wrapper: React.ElementType = href ? "a" : "div";
  return (
    <Wrapper
      {...(href ? { href } : {})}
      className={`group block rounded-3xl border border-border bg-card p-8 text-center shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-elegant ${
        highlight ? "ring-2 ring-gold/40" : ""
      }`}
    >
      <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl gradient-gold text-gold-foreground shadow-gold transition-transform duration-300 group-hover:scale-110">
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="mb-3 text-lg font-bold text-primary">{title}</h3>
      <div className="space-y-1 text-sm text-muted-foreground">
        {lines.map((l) => (
          <p key={l} className={highlight ? "text-base font-semibold text-foreground" : ""}>
            {l}
          </p>
        ))}
      </div>
    </Wrapper>
  );
}
