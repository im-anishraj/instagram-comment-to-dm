import { createFileRoute } from "@tanstack/react-router";
import { currentBaseUrl } from "@/constants";

type SitemapUrlEntry = {
  loc: string;
  lastmod: string;
};

function generateSitemapXml(entries: SitemapUrlEntry[]) {
  const urls = entries
    .map((entry) => {
      return `\n<url><loc>${entry.loc}</loc><lastmod>${entry.lastmod}</lastmod></url>`;
    })
    .join("");

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}\n</urlset>`;
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const lastmod = "2026-05-26";
        const entries = [
          { loc: `${currentBaseUrl}/`, lastmod },
          { loc: `${currentBaseUrl}/pricing`, lastmod },
          { loc: `${currentBaseUrl}/templates`, lastmod },
          { loc: `${currentBaseUrl}/blog`, lastmod },
        ] satisfies SitemapUrlEntry[];

        return new Response(generateSitemapXml(entries), {
          headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
