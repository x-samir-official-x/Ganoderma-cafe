import { Leaf, Heart, Sparkles } from "lucide-react";
import interior from "@/assets/gallery-interior.jpg";

const values = [
  { icon: Leaf, title: "أجواء طبيعية", desc: "ديكور دافئ ومستوحى من الطبيعة" },
  { icon: Heart, title: "خدمة من القلب", desc: "فريق ذوق بيهتم بأدق التفاصيل" },
  { icon: Sparkles, title: "جودة بلا تنازل", desc: "أفخر المكونات في كل مشروب" },
];

export function About() {
  return (
    <section className="relative overflow-hidden bg-secondary/40 py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-20">
        <div className="relative">
          <div className="relative overflow-hidden rounded-3xl shadow-elegant">
            <img
              src={interior}
              alt="داخل Ganoderma Café"
              loading="lazy"
              width={1024}
              height={768}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -left-6 hidden rounded-2xl bg-card p-6 shadow-elegant lg:block">
            <div className="text-4xl font-bold text-gradient-gold" style={{ fontFamily: "Playfair Display, serif" }}>
              5.0
            </div>
            <div className="mt-1 text-xs text-muted-foreground">تقييم زوارنا</div>
          </div>
        </div>

        <div>
          <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-widest text-gold">
            عن المكان
          </span>
          <h2 className="mb-6 text-4xl font-bold leading-tight text-primary md:text-5xl">
            تجربة مختلفة… تستحق إنك ترجعلها
          </h2>
          <p className="mb-8 text-lg leading-relaxed text-muted-foreground">
            في Ganoderma بنقدملك تجربة مختلفة… مكان هادي يساعدك تركز أو ترتاح،
            خدمة راقية بتحسسك إنك في بيتك، وأجواء بتخليك ترجعلنا تاني وتالت.
            هنا كل تفصيلة معمولة بحب — من أول رائحة القهوة لحد آخر رشفة.
          </p>

          <div className="grid gap-4 sm:grid-cols-3">
            {values.map((v) => (
              <div
                key={v.title}
                className="rounded-2xl border border-border bg-card p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-soft"
              >
                <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl gradient-gold text-gold-foreground">
                  <v.icon className="h-5 w-5" />
                </div>
                <h3 className="mb-1 font-bold text-primary">{v.title}</h3>
                <p className="text-xs text-muted-foreground">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
