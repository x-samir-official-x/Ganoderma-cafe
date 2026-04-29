import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { basename } from "node:path";
import { pathToFileURL } from "node:url";

const distDir = "dist";
const serverDir = "dist-server";
const manifestPath = `${distDir}/.vite/manifest.json`;
const htmlPath = `${distDir}/index.html`;
const fallbackHtmlPath = `${distDir}/404.html`;

const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
const entry = manifest["index.html"] ?? manifest["src/main.tsx"];

if (!entry) {
  throw new Error("Could not find the app entry in Vite manifest");
}

const { renderApp } = await import(pathToFileURL(`${process.cwd()}/${serverDir}/prerender-entry.js`).href);
const appHtml = renderApp();
const cssLinks = (entry.css ?? [])
  .map((file) => `<link rel="stylesheet" crossorigin href="/${file}">`)
  .join("\n    ");
const modulePreloadLinks = Object.values(manifest)
  .filter((item) => item.file.endsWith(".js") && item.file !== entry.file)
  .map((item) => `<link rel="modulepreload" crossorigin href="/${item.file}">`)
  .join("\n    ");

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CafeOrCoffeeShop",
  name: "Ganoderma Café",
  alternateName: "جانوديرما كافيه",
  image: "/og-image.jpg",
  telephone: "+201211533820",
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "تقاطع شارع الزقازيق، الأقصر",
    addressLocality: "الإسماعيلية",
    addressCountry: "EG",
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    bestRating: "5",
    reviewCount: "120",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "09:00",
      closes: "03:30",
    },
  ],
  servesCuisine: ["Coffee", "Specialty Coffee", "Herbal Drinks", "Desserts"],
};

const html = `<!doctype html>
<html lang="ar" dir="rtl">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Ganoderma Café | كافيه هادي وراقي في الإسماعيلية</title>
    <meta name="description" content="جانوديرما كافيه في الإسماعيلية: قهوة مختصة، مشروبات عشبية، أجواء هادئة للاجتماعات والاسترخاء، وتقييم 5.0. اتصل أو احجز الآن: 01211533820." />
    <meta name="keywords" content="كافيه الإسماعيلية, جانوديرما كافيه, Ganoderma Café, قهوة مختصة, كافيه هادي, حجز كافيه" />
    <meta name="author" content="Ganoderma Café" />
    <link rel="canonical" href="/" />
    <meta property="og:title" content="Ganoderma Café | جانوديرما كافيه" />
    <meta property="og:description" content="كافيه هادي وراقي في الإسماعيلية بتقييم 5.0 — احجز قعدتك أو اتصل الآن." />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="ar_EG" />
    <meta property="og:site_name" content="Ganoderma Café" />
    <meta property="og:image" content="/og-image.jpg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="640" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Ganoderma Café | جانوديرما كافيه" />
    <meta name="twitter:description" content="مكانك المثالي للاسترخاء، الشغل، ومقابلة أصحابك ☕🌿" />
    <meta name="twitter:image" content="/og-image.jpg" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800&family=Playfair+Display:wght@500;600;700&display=swap" />
    ${modulePreloadLinks}
    ${cssLinks}
    <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
  </head>
  <body>
    <div id="root">${appHtml}</div>
    <script type="module" crossorigin src="/${entry.file}"></script>
  </body>
</html>
`;

await mkdir(distDir, { recursive: true });
await writeFile(htmlPath, html);
await writeFile(fallbackHtmlPath, html);
await rm(serverDir, { recursive: true, force: true });

console.log(`Prerendered / to ${basename(htmlPath)} and ${basename(fallbackHtmlPath)}`);