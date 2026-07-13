import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { communityPosts, scanResult } from "@/lib/mock-data";

const BASE_URL = "https://reloop-ai-reuse.lovable.app";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const entries = [
          { path: "/", priority: "1.0" },
          { path: "/scanner", priority: "0.9" },
          { path: "/community", priority: "0.9" },
          { path: "/community/denim-upcycling-guide", priority: "0.8" },
          { path: "/dashboard", priority: "0.7" },
          { path: "/profile", priority: "0.6" },
          ...communityPosts.map((p) => ({ path: `/community/${p.slug}`, priority: "0.7" })),
          ...scanResult.suggestions.map((s) => ({ path: `/scanner/${s.id}`, priority: "0.6" })),
        ];
        const urls = entries.map((e) =>
          `  <url><loc>${BASE_URL}${e.path}</loc><changefreq>weekly</changefreq><priority>${e.priority}</priority></url>`
        );
        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...urls,
          `</urlset>`,
        ].join("\n");
        return new Response(xml, {
          headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" },
        });
      },
    },
  },
});
