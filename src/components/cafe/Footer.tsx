import { Phone, MapPin, Instagram, Facebook, MessageCircle } from "lucide-react";

const PHONE = "01211533820";

export function Footer() {
  return (
    <footer className="bg-primary text-secondary">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="mb-3 text-3xl font-bold text-gradient-gold" style={{ fontFamily: "Playfair Display, serif" }}>
              Ganoderma Café
            </div>
            <p className="mb-2 text-secondary/80">جانوديرما كافيه</p>
            <p className="text-sm italic text-secondary/60">
              "الهدوء له طعم تاني 🌿"
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-bold uppercase tracking-widest text-gold">تواصل معنا</h4>
            <a href={`tel:${PHONE}`} className="mb-3 flex items-center gap-2 text-secondary/85 transition-colors hover:text-gold">
              <Phone className="h-4 w-4" />
              {PHONE}
            </a>
            <div className="flex items-start gap-2 text-sm text-secondary/85">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
              <span>تقاطع شارع الزقازيق، الأقصر، محافظة الإسماعيلية</span>
            </div>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-bold uppercase tracking-widest text-gold">تابعنا</h4>
            <div className="flex gap-3">
              {[Instagram, Facebook, MessageCircle].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="social"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-secondary/20 transition-all duration-300 hover:gradient-gold hover:text-gold-foreground"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
            <p className="mt-6 text-xs text-secondary/60">مفتوح يوميًا 9 ص — 3:30 فجرًا</p>
          </div>
        </div>

        <div className="mt-12 border-t border-secondary/15 pt-6 text-center text-xs text-secondary/50">
          © {new Date().getFullYear()} Ganoderma Café. جميع الحقوق محفوظة.
        </div>
      </div>
    </footer>
  );
}
