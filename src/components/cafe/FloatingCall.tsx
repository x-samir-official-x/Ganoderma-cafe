import { Phone, MessageCircle } from "lucide-react";

const PHONE = "01211533820";
// Egypt country code 20, drop leading 0
const WA_NUMBER = "201211533820";
const WA_MSG = encodeURIComponent("مرحبًا 👋 حابب أحجز طاولة في Ganoderma Café");

export function FloatingCall() {
  return (
    <div className="fixed bottom-6 left-6 z-50 flex flex-col gap-3">
      <a
        href={`https://wa.me/${WA_NUMBER}?text=${WA_MSG}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="تواصل واتساب"
        className="group flex items-center gap-2 rounded-full bg-whatsapp px-5 py-4 text-whatsapp-foreground shadow-elegant transition-all duration-300 hover:-translate-y-1 hover:brightness-110 md:px-6"
      >
        <span className="relative flex h-3 w-3">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-whatsapp-foreground opacity-60" />
          <span className="relative inline-flex h-3 w-3 rounded-full bg-whatsapp-foreground" />
        </span>
        <MessageCircle className="h-5 w-5" />
        <span className="hidden text-sm font-bold sm:inline">واتساب</span>
      </a>
      <a
        href={`tel:${PHONE}`}
        aria-label="اتصل الآن"
        className="flex items-center gap-2 rounded-full gradient-gold px-5 py-4 text-gold-foreground shadow-gold transition-all duration-300 hover:-translate-y-1 hover:brightness-105 md:px-6"
      >
        <Phone className="h-5 w-5" />
        <span className="hidden text-sm font-bold sm:inline">اتصل الآن</span>
      </a>
    </div>
  );
}
