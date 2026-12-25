import { site } from "../data/site";

export function GET() {
  const body = `User-agent: *\nAllow: /\n\nSitemap: ${site.domain}/sitemap.xml\n`;
  return new Response(body, { headers: { "Content-Type": "text/plain" } });
}
