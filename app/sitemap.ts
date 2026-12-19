import type { MetadataRoute } from "next";
import { VISIBLE_AREAS } from "@/content/areas";
import { PROMPTS } from "@/content/prompts";

const BASE = "https://curiact.com";

// Every public page in EN, with IT/DE variants (?lang=it|de) as alternates.
// Left out on purpose: hidden guides (noindex), /map, /guide, /g/, /api/, /signup, /check-inbox, /confirmed.
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/guides",
    ...VISIBLE_AREAS.map((a) => `/guides/${a}`),
    "/guides/habits",
    "/share-safely",
    "/ask-better",
    ...PROMPTS.map((p) => `/p/${p.slug}`),
    "/about",
    "/privacy",
    "/terms",
  ];
  const now = new Date();
  return paths.map((p) => {
    const url = `${BASE}${p}`;
    return {
      url,
      lastModified: now,
      changeFrequency: p === "/" || p.startsWith("/p/") ? "weekly" : "monthly",
      priority: p === "/" ? 1 : p.startsWith("/guides") ? 0.8 : 0.5,
      alternates: { languages: { en: url, it: `${url}?lang=it`, de: `${url}?lang=de` } },
    };
  });
}
