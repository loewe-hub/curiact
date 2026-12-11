import { MdGuide } from "@/components/MdGuide";
import { GUIDE_TEXT } from "@/content/guideText";
import { toLang } from "@/lib/i18n";

export const metadata = {
  title: "Your health data and your AI: share safely",
  description: "What to leave out, which settings to switch off in ChatGPT, Claude and Gemini, and the honest limits. A free 2-minute checklist.",
};

// Guide A, approved EN/IT/DE (11 Dec 2026); text in content/guideText.ts ("share").
export default async function ShareSafely({ searchParams }: { searchParams: Promise<{ lang?: string }> }) {
  const lang = toLang((await searchParams).lang);
  return <MdGuide md={GUIDE_TEXT.share[lang]} lang={lang} id="share" path="/share-safely" />;
}
