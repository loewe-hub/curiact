import { notFound } from "next/navigation";
import { AreaGuide } from "@/components/AreaGuide";
import { MdGuide } from "@/components/MdGuide";
import { AREA_NAMES, AREA_ORDER, AREAS, VISIBLE_AREAS, type AreaId } from "@/content/areas";
import { GUIDE_TEXT, type TextGuideId } from "@/content/guideText";
import { toLang } from "@/lib/i18n";

export function generateStaticParams() {
  return AREA_ORDER.map((area) => ({ area }));
}

export async function generateMetadata({ params, searchParams }: { params: Promise<{ area: string }>; searchParams: Promise<{ lang?: string }> }) {
  const { area } = await params;
  const lang = toLang((await searchParams).lang);
  const n = AREA_NAMES[lang][area as AreaId];
  if (!n) return {};
  // EN keeps "Name: h1"; IT/DE use the guide name (AREAS h1 is English only).
  // Hidden guides (not in VISIBLE_AREAS) stay open by URL but out of search until reviewed (19 Dec).
  const hidden = !VISIBLE_AREAS.includes(area as AreaId);
  return {
    title: lang === "en" ? `${n.title}: ${AREAS[area as AreaId].h1}` : n.title,
    description: n.tagline,
    ...(hidden ? { robots: { index: false, follow: true } } : {}),
  };
}

// Approved guides (your-blood-test, heart, metabolism; 11 Dec 2026) render their full EN/IT/DE text
// from content/guideText.ts. Hidden guides (kidneys, blood, brain) keep the older AreaGuide layout.
export default async function AreaPage({ params, searchParams }: { params: Promise<{ area: string }>; searchParams: Promise<{ lang?: string }> }) {
  const { area } = await params;
  if (!(AREA_ORDER as string[]).includes(area)) notFound();
  const lang = toLang((await searchParams).lang);
  const text = GUIDE_TEXT[area as TextGuideId];
  if (text) return <MdGuide md={text[lang]} lang={lang} id={area} path={`/guides/${area}`} />;
  return <AreaGuide id={area as AreaId} initialLang={lang} />;
}
