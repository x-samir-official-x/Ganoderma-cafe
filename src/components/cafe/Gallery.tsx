import night from "@/assets/gallery-night.jpg";
import barista from "@/assets/gallery-barista.jpg";
import interior from "@/assets/gallery-interior.jpg";
import table from "@/assets/gallery-table.jpg";

export function Gallery() {
  return (
    <section className="bg-secondary/40 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-widest text-gold">
            من داخل المكان
          </span>
          <h2 className="mb-4 text-4xl font-bold text-primary md:text-5xl">
            لمحات من أجواءنا
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            كل ركن في Ganoderma معمول عشان تحس بالراحة وتلاقي مكانك المفضل.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          <div className="group relative col-span-2 row-span-2 overflow-hidden rounded-3xl shadow-soft">
            <img
              src={interior}
              alt="ديكور داخلي"
              loading="lazy"
              width={1024}
              height={768}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
          <div className="group relative overflow-hidden rounded-2xl shadow-soft">
            <img
              src={barista}
              alt="باريستا يحضر القهوة"
              loading="lazy"
              width={1024}
              height={1024}
              className="aspect-square h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
          <div className="group relative overflow-hidden rounded-2xl shadow-soft">
            <img
              src={night}
              alt="أجواء ليلية"
              loading="lazy"
              width={1024}
              height={768}
              className="aspect-square h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
          <div className="group relative col-span-2 overflow-hidden rounded-2xl shadow-soft">
            <img
              src={table}
              alt="ترتيب الطاولة"
              loading="lazy"
              width={1024}
              height={1024}
              className="aspect-[2/1] h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
