import type { MetadataRoute } from "next";

// 19 Dec 2026: "/guide" was removed. Robots rules match by prefix, so it also blocked /guides and every guide.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/g/", "/api/"] }],
    sitemap: "https://curiact.com/sitemap.xml",
  };
}
