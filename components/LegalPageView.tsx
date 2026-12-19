import Link from "next/link";
import { SimplePage } from "@/components/SimplePage";
import { brand } from "@/config/brand";
import type { LegalPage } from "@/content/legal";
import type { Lang } from "@/lib/i18n";

// Renders {mail}, [text](href) and **bold** inside the legal texts.
export function Inline({ text }: { text: string }) {
  const parts = text.split(/(\{mail\}|\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/g).filter(Boolean);
  return (
    <>
      {parts.map((part, i) => {
        if (part === "{mail}") return <a key={i} href={`mailto:${brand.senderEmail}`}>{brand.senderEmail}</a>;
        const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (link) {
          const [, label, href] = link;
          return href.startsWith("http")
            ? <a key={i} href={href} target="_blank" rel="noopener noreferrer">{label}</a>
            : <Link key={i} href={href}>{label}</Link>;
        }
        const bold = part.match(/^\*\*([^*]+)\*\*$/);
        if (bold) return <strong key={i}>{bold[1]}</strong>;
        return <span key={i}>{part}</span>;
      })}
    </>
  );
}

export function LegalPageView({ lang, page }: { lang: Lang; page: LegalPage }) {
  return (
    <SimplePage lang={lang}>
      <h1 style={{ fontSize: "var(--fs-h2)" }}>{page.title}</h1>
      <p className="tiny subtle">{page.updatedLabel}: {page.updated}</p>
      {page.blocks.map((b) => (
        <section key={b.h} className="stack" style={{ gap: 10 }}>
          <h2 style={{ fontSize: "var(--fs-h3)" }}>{b.h}</h2>
          {b.ul && (
            <ul className="muted stack" style={{ gap: 8, paddingLeft: 20 }}>
              {b.ul.map((li, i) => <li key={i}><Inline text={li} /></li>)}
            </ul>
          )}
          {b.ol && (
            <ol className="muted stack" style={{ gap: 10, paddingLeft: 20 }}>
              {b.ol.map((li, i) => <li key={i}><Inline text={li} /></li>)}
            </ol>
          )}
          {b.p?.map((p, i) => <p key={i} className="muted"><Inline text={p} /></p>)}
        </section>
      ))}
    </SimplePage>
  );
}
