import { assets, categories } from "../data/assets";
import { site } from "../data/site";

export function GET() {
  const paths = [
    "/",
    "/favorit/",
    "/tentang/",
    ...categories.map((c) => `/kategori/${c.slug}/`),
    ...assets.map((a) => `/asset/${a.slug}/`),
  ];
  const urls = paths
    .map((p) => `  <url><loc>${site.domain}${p}</loc></url>`)
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { "Content-Type": "application/xml" } });
}
