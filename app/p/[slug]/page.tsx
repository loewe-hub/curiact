import Link from "next/link";
import { notFound } from "next/navigation";
import { CopyBox } from "@/components/CopyBox";
import { SimplePage } from "@/components/SimplePage";
import { PROMPT_BY_SLUG, PROMPT_UI, PROMPTS } from "@/content/prompts";
import { toLang } from "@/lib/i18n";
import { VISIT_TOPIC, type VisitGuide } from "@/content/visit";
import { AREA_NAMES } from "@/content/areas";

// Prompt pages for the weekly issues, EN/IT/DE via ?lang= (11 Dec 2026).
type Props = { params: Promise<{ slug: string }>; searchParams: Promise<{ lang?: string; t?: string }> };

export function generateStaticParams() {
  return PROMPTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params, searchParams }: Props) {
  const p = PROMPT_BY_SLUG[(await params).slug];
  const lang = toLang((await searchParams).lang);
  return p ? { title: `${p.title[lang]}: ${PROMPT_UI[lang].titleSuffix}`, description: p.lead[lang] } : {};
}

export default async function PromptPageView({ params, searchParams }: Props) {
  const p = PROMPT_BY_SLUG[(await params).slug];
  if (!p) notFound();
  const sp = await searchParams;
  const lang = toLang(sp.lang);
  const t = PROMPT_UI[lang];
  // /p/after-your-visit?t=<guide>: fill the one bracket with the guide's topic
  const topic = sp.t && sp.t in VISIT_TOPIC ? VISIT_TOPIC[sp.t as VisitGuide][lang] : null;
  const prompt = topic ? p.prompt[lang].replace(/\[(topic|argomento|Thema)\]/, topic) : p.prompt[lang];
  const backHref = topic ? `/guides/${sp.t}` : null;
  const q = lang === "en" ? "" : `?lang=${lang}`;
  const [guidePath, guideHash] = (backHref ?? p.guideHref).split("#");
  const guideHref = `${guidePath}${q}${guideHash ? `#${guideHash}` : ""}`;
  return (
    <SimplePage lang={lang}>
      <p className="eyebrow">{p.label[lang]} · {t.eyebrow}</p>
      <h1 style={{ fontSize: "var(--fs-h2)" }}>{p.title[lang]}</h1>
      <p className="muted">{p.lead[lang]}</p>

      <div className="stack" style={{ gap: 10 }}>
        <p className="small muted">{p.raw ? t.introRaw : t.intro}</p>
        <CopyBox text={prompt} id={`p-${p.slug}`} label={t.copy} done={t.copied} send={lang} promptLang={lang} raw={p.raw} />
        <p className="small muted">
          {t.share} <Link href={`/share-safely${q}`}>{t.shareLink}</Link>
        </p>
      </div>

      {p.followUp ? (
        <div className="stack" style={{ gap: 10, borderTop: "1px solid var(--border)", paddingTop: 18 }}>
          <h2 style={{ fontSize: "var(--fs-h3)" }}>{t.followH}</h2>
          <p className="small muted">{t.optional}</p>
          <CopyBox text={p.followUp[lang]} id={`p-${p.slug}-follow`} label={t.copy} done={t.copied} promptLang={lang} />
        </div>
      ) : p.followNote ? (
        <p className="small muted" style={{ borderTop: "1px solid var(--border)", paddingTop: 18 }}>{p.followNote[lang]}</p>
      ) : null}

      {p.check && (
        <div className="stack" style={{ gap: 10, borderTop: "1px solid var(--border)", paddingTop: 18 }}>
          <h2 style={{ fontSize: "var(--fs-h3)" }}>{t.checkH}</h2>
          <p className="small muted">{t.optional}</p>
          <CopyBox text={p.check[lang]} id={`p-${p.slug}-check`} label={t.copy} done={t.copied} promptLang={lang} />
        </div>
      )}

      <div className="stack" style={{ gap: 10, borderTop: "1px solid var(--border)", paddingTop: 18 }}>
        <Link href={guideHref} className="btn btn-outline" style={{ alignSelf: "flex-start" }}>{backHref ? AREA_NAMES[lang][sp.t as VisitGuide].title : p.guideLabel[lang]} →</Link>
        <p className="tiny subtle">{t.footer}</p>
      </div>
    </SimplePage>
  );
}
