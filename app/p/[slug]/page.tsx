import Link from "next/link";
import { notFound } from "next/navigation";
import { CopyBox } from "@/components/CopyBox";
import { SimplePage } from "@/components/SimplePage";
import { PROMPT_BY_SLUG, PROMPTS } from "@/content/prompts";

// Prompt pages for the weekly issues (1 Dec 2026). EN only for now.
export function generateStaticParams() {
  return PROMPTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const p = PROMPT_BY_SLUG[(await params).slug];
  return p ? { title: `${p.title}: the prompt`, description: p.lead } : {};
}

export default async function PromptPageView({ params }: { params: Promise<{ slug: string }> }) {
  const p = PROMPT_BY_SLUG[(await params).slug];
  if (!p) notFound();
  return (
    <SimplePage lang="en">
      <p className="eyebrow">Issue {p.issue} · The prompt</p>
      <h1 style={{ fontSize: "var(--fs-h2)" }}>{p.title}</h1>
      <p className="muted">{p.lead}</p>

      <div className="stack" style={{ gap: 10 }}>
        <p className="small muted">Tap your AI, or copy the prompt. Fill in the brackets with your own details, or send your report when your AI asks for it.</p>
        <CopyBox text={p.prompt} id={`p-${p.slug}`} label="Copy" done="Copied" send="en" />
        <p className="small muted">
          Only share what you&rsquo;re comfortable sharing with your AI. <Link href="/share-safely">Share safely: the 2-minute checklist</Link>
        </p>
      </div>

      {p.followUp ? (
        <div className="stack" style={{ gap: 10, borderTop: "1px solid var(--border)", paddingTop: 18 }}>
          <h2 style={{ fontSize: "var(--fs-h3)" }}>Then: what you can do yourself</h2>
          <p className="small muted">Optional follow-up, in the same chat.</p>
          <CopyBox text={p.followUp} id={`p-${p.slug}-follow`} label="Copy" done="Copied" />
        </div>
      ) : p.followNote ? (
        <p className="small muted" style={{ borderTop: "1px solid var(--border)", paddingTop: 18 }}>{p.followNote}</p>
      ) : null}

      <div className="stack" style={{ gap: 10, borderTop: "1px solid var(--border)", paddingTop: 18 }}>
        <Link href={`/guides/${p.guide}`} className="btn btn-outline" style={{ alignSelf: "flex-start" }}>{p.guideLabel} →</Link>
        <p className="tiny subtle">Educational content, not medical advice, and an AI can be wrong. Decide with your doctor. If you have chest pain or sudden symptoms, call 112.</p>
      </div>
    </SimplePage>
  );
}
