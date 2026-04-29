import { Star, Quote } from "lucide-react";

const reviews = [
  {
    name: "أحمد محمود",
    initial: "أ",
    text: "مكان هادي وجميل جدًا، مناسب للاجتماعات والشغل. القهوة من أحسن اللي شربتها.",
  },
  {
    name: "منة الله سعيد",
    initial: "م",
    text: "الخدمة ممتازة والناس ذوق جدًا. الأجواء بتحسسك بالراحة من أول ما تدخل.",
  },
  {
    name: "كريم عبد الله",
    initial: "ك",
    text: "أفضل كافيه في الإسماعيلية. الديكور راقي والمشروبات طعمها مختلف.",
  },
];

export function Testimonials() {
  return (
    <section className="bg-background py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-widest text-gold">
            آراء زوارنا
          </span>
          <h2 className="mb-4 text-4xl font-bold text-primary md:text-5xl">
            بيقولوا عنّا
          </h2>
          <div className="mt-6 inline-flex items-center gap-2">
            <div className="flex gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-gold text-gold" />
              ))}
            </div>
            <span className="font-bold text-primary">5.0</span>
            <span className="text-sm text-muted-foreground">من تقييمات حقيقية</span>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {reviews.map((r, i) => (
            <article
              key={r.name}
              className="group relative overflow-hidden rounded-3xl border border-border bg-card p-8 shadow-soft transition-all duration-500 hover:-translate-y-2 hover:shadow-elegant"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <Quote className="absolute -right-2 -top-2 h-20 w-20 text-secondary/60" />
              <div className="relative">
                <div className="mb-4 flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-gold text-gold" />
                  ))}
                </div>
                <p className="mb-6 text-base leading-relaxed text-foreground">
                  "{r.text}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full gradient-gold font-bold text-gold-foreground">
                    {r.initial}
                  </div>
                  <div>
                    <div className="font-bold text-primary">{r.name}</div>
                    <div className="text-xs text-muted-foreground">زائر مميز</div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
