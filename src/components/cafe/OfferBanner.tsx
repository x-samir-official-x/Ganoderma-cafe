import { useEffect, useState } from "react";
import { Sparkles, Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const PHONE = "01211533820";
const WA_NUMBER = "201211533820";
const WA_MSG = encodeURIComponent("مرحبًا 👋 حابب أستفيد من عرض خصم 20% في Ganoderma Café");

// Offer ends 48 hours from first visit (persisted in localStorage)
const OFFER_KEY = "ganoderma_offer_end";
const OFFER_DURATION_MS = 48 * 60 * 60 * 1000;

function getOfferEnd() {
  if (typeof window === "undefined") return Date.now() + OFFER_DURATION_MS;
  const stored = localStorage.getItem(OFFER_KEY);
  if (stored) {
    const end = parseInt(stored, 10);
    if (end > Date.now()) return end;
  }
  const newEnd = Date.now() + OFFER_DURATION_MS;
  localStorage.setItem(OFFER_KEY, String(newEnd));
  return newEnd;
}

export function OfferBanner() {
  const [timeLeft, setTimeLeft] = useState({ h: 0, m: 0, s: 0 });

  useEffect(() => {
    const end = getOfferEnd();
    const tick = () => {
      const diff = Math.max(0, end - Date.now());
      const h = Math.floor(diff / 3_600_000);
      const m = Math.floor((diff % 3_600_000) / 60_000);
      const s = Math.floor((diff % 60_000) / 1000);
      setTimeLeft({ h, m, s });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative overflow-hidden gradient-cta py-10 md:py-12">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute -right-10 top-0 h-40 w-40 rounded-full bg-gold blur-3xl" />
        <div className="absolute -left-10 bottom-0 h-40 w-40 rounded-full bg-secondary blur-3xl" />
      </div>

      <div className="relative mx-auto flex max-w-7xl flex-col items-center gap-6 px-6 lg:flex-row lg:justify-between">
        <div className="flex items-center gap-4 text-center lg:text-right">
          <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-full gradient-gold text-gold-foreground shadow-gold sm:flex">
            <Sparkles className="h-6 w-6" />
          </div>
          <div>
            <div className="mb-1 inline-block rounded-full bg-gold/20 px-3 py-1 text-xs font-bold uppercase tracking-widest text-gold">
              عرض لفترة محدودة
            </div>
            <h3 className="text-xl font-bold text-secondary md:text-2xl">
              خصم 20% على أول طلب لك ☕
            </h3>
            <p className="text-sm text-secondary/80">احجز أو اتصل قبل ما العرض يخلص</p>
          </div>
        </div>

        <div
          className="flex items-center gap-2 sm:gap-3"
          dir="ltr"
          aria-label="الوقت المتبقي للعرض"
        >
          <TimeUnit value={timeLeft.h} label="ساعة" />
          <span className="text-2xl font-bold text-gold">:</span>
          <TimeUnit value={timeLeft.m} label="دقيقة" />
          <span className="text-2xl font-bold text-gold">:</span>
          <TimeUnit value={timeLeft.s} label="ثانية" />
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <Button asChild variant="hero" size="lg">
            <a href={`tel:${PHONE}`}>
              <Phone className="h-4 w-4" />
              اتصل الآن
            </a>
          </Button>
          <Button asChild variant="heroOutline" size="lg">
            <a
              href={`https://wa.me/${WA_NUMBER}?text=${WA_MSG}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="h-4 w-4" />
              احجز عبر واتساب
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}

function TimeUnit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-secondary/15 font-bold text-secondary shadow-soft backdrop-blur-md sm:h-16 sm:w-16">
        <span className="text-2xl tabular-nums sm:text-3xl">
          {String(value).padStart(2, "0")}
        </span>
      </div>
      <span className="mt-1 text-[10px] font-medium uppercase tracking-wider text-secondary/70">
        {label}
      </span>
    </div>
  );
}
