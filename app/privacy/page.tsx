import { LegalPageView } from "@/components/LegalPageView";
import { PRIVACY } from "@/content/legal";
import { toLang } from "@/lib/i18n";

// Text in content/legal.ts (EN approved 1 Dec 2026; IT/DE translated 9 Dec, drafts for Christian's review).
type Props = { searchParams: Promise<{ lang?: string }> };

export async function generateMetadata({ searchParams }: Props) {
  const p = PRIVACY[toLang((await searchParams).lang)];
  return { title: p.title, description: p.description };
}

export default async function Page({ searchParams }: Props) {
  const lang = toLang((await searchParams).lang);
  return <LegalPageView lang={lang} page={PRIVACY[lang]} />;
}
