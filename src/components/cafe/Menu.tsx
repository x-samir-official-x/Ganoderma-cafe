import coffee from "@/assets/menu-coffee.jpg";
import herbal from "@/assets/menu-herbal.jpg";
import desserts from "@/assets/menu-desserts.jpg";
import seating from "@/assets/menu-seating.jpg";

const items = [
  {
    img: coffee,
    title: "قهوة مختصة",
    emoji: "☕",
    desc: "حبوب قهوة مختارة بعناية وتحضير احترافي يبرز كل نكهة.",
  },
  {
    img: herbal,
    title: "مشروبات عشبية",
    emoji: "🌿",
    desc: "خلطات طبيعية ومنعشة تمنحك راحة وهدوء من أول رشفة.",
  },
  {
    img: desserts,
    title: "حلويات ومخبوزات",
    emoji: "🍰",
    desc: "تشكيلة حلويات طازجة تكمل لحظتك المفضلة مع القهوة.",
  },
  {
    img: seating,
    title: "جلسات هادئة",
    emoji: "🪑",
    desc: "أركان مريحة مثالية للشغل، الدراسة، أو مقابلة أصحابك.",
  },
];

export function Menu() {
  return (
    <section id="menu" className="relative bg-background py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-widest text-gold">
            ماذا نقدم
          </span>
          <h2 className="mb-4 text-4xl font-bold text-primary md:text-5xl">
            قائمتنا المختارة بعناية
          </h2>
          <p className="mx-auto max-w-2xl text-base text-muted-foreground md:text-lg">
            كل تفصيلة عندنا مدروسة عشان نقدملك تجربة كاملة من اللحظة اللي تدخل فيها.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, i) => (
            <article
              key={item.title}
              className="group relative overflow-hidden rounded-3xl bg-card shadow-soft transition-all duration-500 hover:-translate-y-2 hover:shadow-elegant"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={item.img}
                  alt={item.title}
                  loading="lazy"
                  width={800}
                  height={800}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent" />
                <span className="absolute right-4 top-4 flex h-12 w-12 items-center justify-center rounded-full bg-card/95 text-2xl shadow-soft backdrop-blur">
                  {item.emoji}
                </span>
              </div>
              <div className="p-6">
                <h3 className="mb-2 text-xl font-bold text-primary">{item.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
