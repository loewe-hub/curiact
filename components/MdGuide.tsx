// Renders an approved guide from light markdown (content/guideText.ts), in the page language.
// "**Title**" + subline → teal header; "## " → one card per section; "> " → a prompt box.
// The main prompt (after "Full:" / "Completo:" / "Vollständig:") gets the AI buttons with the
// "send your report next" flow; "A prompt to start with" gets the AI buttons as-is; other quotes are copy boxes.
import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { CopyBox } from "@/components/CopyBox";
import { Footer } from "@/components/Footer";
import { SendToAI } from "@/components/SendToAI";
import { SiteHeader } from "@/components/SiteHeader";
import { VisitTool } from "@/components/VisitTool";
import { VISIT_GUIDES, type VisitGuide } from "@/content/visit";
import { AREA_NAMES, AREA_UI, VISIBLE_AREAS } from "@/content/areas";
import { landing } from "@/content/landing";
import type { Lang } from "@/lib/i18n";

type Block =
  | { t: "p"; s: string }
  | { t: "h3"; s: string }
  | { t: "ul" | "ol" | "check"; items: string[] }
  | { t: "table"; rows: string[][] }
  | { t: "quote"; s: string };

type Parsed = { title: string; sub: string; intro: Block[]; sections: { h: string; blocks: Block[] }[] };

function parse(md: string): Parsed {
  const lines = md.split("\n");
  const out: Parsed = { title: "", sub: "", intro: [], sections: [] };
  let i = 0;
  const bold = /^\*\*(.+)\*\*$/;
  // headline + optional subline
  while (i < lines.length && !lines[i].trim()) i++;
  const m = lines[i]?.match(bold);
  if (m) { out.title = m[1]; i++; }
  while (i < lines.length && !lines[i].trim()) i++;
  if (lines[i] && !lines[i].startsWith("**") && !lines[i].startsWith("#")) { out.sub = lines[i]; i++; }

  let cur: Block[] = out.intro;
  while (i < lines.length) {
    const l = lines[i];
    if (!l.trim()) { i++; continue; }
    if (l.startsWith("## ")) { const s = { h: l.slice(3), blocks: [] as Block[] }; out.sections.push(s); cur = s.blocks; i++; continue; }
    if (l.startsWith("### ")) { cur.push({ t: "h3", s: l.slice(4) }); i++; continue; }
    if (l.startsWith(">")) {
      const q: string[] = [];
      while (i < lines.length && lines[i].startsWith(">")) { q.push(lines[i].replace(/^>\s?/, "")); i++; }
      cur.push({ t: "quote", s: q.filter((x, k) => x.trim() || (k > 0 && k < q.length - 1)).join("\n").replace(/\n{2,}/g, "\n\n").trim() });
      continue;
    }
    if (l.startsWith("|")) {
      const rows: string[][] = [];
      while (i < lines.length && lines[i].startsWith("|")) {
        if (!/^\|(-+\|)+$/.test(lines[i].trim())) rows.push(lines[i].trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim()));
        i++;
      }
      cur.push({ t: "table", rows });
      continue;
    }
    const li = (re: RegExp, t: "ul" | "ol" | "check") => {
      const items: string[] = [];
      while (i < lines.length && re.test(lines[i])) { items.push(lines[i].replace(re, "")); i++; }
      cur.push({ t, items });
    };
    if (/^- \[ \] /.test(l)) { li(/^- \[ \] /, "check"); continue; }
    if (/^- /.test(l)) { li(/^- /, "ul"); continue; }
    if (/^\d+\. /.test(l)) { li(/^\d+\. /, "ol"); continue; }
    cur.push({ t: "p", s: l });
    i++;
  }
  return out;
}

// The guide's own "Then: check the answer" prompt, reused by the visit tool.
function checkPrompt(md: string): string {
  const m = md.match(/\*\*(Then: check the answer|Poi: verifica la risposta|Danach: Die Antwort prüfen)\*\*[^\n]*\n+((?:>.*\n?)+)/);
  return m ? m[2].split("\n").filter((l) => l.startsWith(">")).map((l) => l.replace(/^>\s?/, "")).join("\n") : "";
}

// **bold**, *italic*, [text](url)
function inline(s: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\*\*(.+?)\*\*|\*(.+?)\*|\[(.+?)\]\((.+?)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let k = 0;
  while ((m = re.exec(s))) {
    if (m.index > last) out.push(s.slice(last, m.index));
    if (m[1] !== undefined) out.push(<strong key={k++}>{inline(m[1])}</strong>);
    else if (m[2] !== undefined) out.push(<em key={k++}>{m[2]}</em>);
    else out.push(<a key={k++} href={m[4].replace("https://curiact.com", "")}>{m[3]}</a>);
    last = re.lastIndex;
  }
  if (last < s.length) out.push(s.slice(last));
  return out;
}

const FULL = /^\*\*(Full|Completo|Vollständig):\*\*$/;
const START = /^\*\*(A prompt to start with|Un prompt per iniziare|Ein Prompt für den Anfang)/;

function Blocks({ blocks, lang, id, copy, copied }: { blocks: Block[]; lang: Lang; id: string; copy: string; copied: string }) {
  return (
    <>
      {blocks.map((b, n) => {
        const prev = blocks[n - 1];
        if (b.t === "p") return <p key={n}>{inline(b.s)}</p>;
        if (b.t === "h3") return <h3 key={n} style={{ color: "var(--primary-dark)", marginTop: 6 }}>{inline(b.s)}</h3>;
        if (b.t === "ul") return <ul key={n} className="stack" style={{ margin: 0, paddingLeft: 20, gap: 6 }}>{b.items.map((x) => <li key={x}>{inline(x)}</li>)}</ul>;
        if (b.t === "ol") return <ol key={n} className="stack" style={{ margin: 0, paddingLeft: 22, gap: 8 }}>{b.items.map((x) => <li key={x}>{inline(x)}</li>)}</ol>;
        if (b.t === "check") return <ul key={n} className="stack" style={{ margin: 0, padding: 0, listStyle: "none", gap: 6 }}>{b.items.map((x) => <li key={x}><span aria-hidden="true">☐ </span>{inline(x)}</li>)}</ul>;
        if (b.t === "table") {
          const [head, ...rows] = b.rows;
          return (
            <div key={n} className="share-table-wrap">
              <table className="share-table">
                <thead><tr>{head.map((h, c) => <th key={c} scope="col">{inline(h)}</th>)}</tr></thead>
                <tbody>{rows.map((r, ri) => <tr key={ri}>{r.map((c, ci) => (ci === 0 ? <th key={ci} scope="row">{inline(c)}</th> : <td key={ci}>{inline(c)}</td>))}</tr>)}</tbody>
              </table>
            </div>
          );
        }
        if (b.t !== "quote") return null;
        // quote = a prompt
        const main = prev?.t === "p" && FULL.test(prev.s);
        const start = prev?.t === "p" && START.test(prev.s);
        if (main || start) {
          return (
            <div key={n} className="stack" style={{ background: "var(--mint)", borderRadius: 14, padding: "20px 22px", gap: 14 }}>
              <p style={{ color: "var(--primary-dark)", whiteSpace: "pre-line" }}>{b.s}</p>
              <SendToAI text={b.s} id={`${id}-prompt`} lang={lang} promptLang={lang} raw={start} />
            </div>
          );
        }
        return <CopyBox key={n} text={b.s} id={`${id}-q${n}`} label={copy} done={copied} />;
      })}
    </>
  );
}

export function MdGuide({ md, lang, id, path }: { md: string; lang: Lang; id: string; path: string }) {
  const g = parse(md);
  const t = AREA_UI[lang];
  const names = AREA_NAMES[lang];
  const visit = (VISIT_GUIDES as string[]).includes(id);
  const q = lang === "en" ? "" : `?lang=${lang}`;
  const area = (VISIBLE_AREAS as string[]).includes(id);

  return (
    <div lang={lang}>
      <SiteHeader lang={lang} path={path} />
      <header style={{ background: "var(--primary)", color: "#fff" }}>
        <div className="narrow stack" style={{ paddingTop: 28, paddingBottom: 40, gap: 14 }}>
          <Link href={`/guides${q}`} className="small no-print" style={{ color: "var(--mint)" }}>← {t.back}</Link>
          {area && <p className="tiny" style={{ color: "#BFE3DA" }}>{t.tag} · {names[id as keyof typeof names].title}</p>}
          <h1 style={{ color: "#fff", fontSize: "var(--fs-h2)", lineHeight: 1.08, letterSpacing: "-0.03em" }}>{g.title}</h1>
          {g.sub && <p style={{ fontSize: "var(--fs-lead)", color: "var(--mint)" }}>{g.sub}</p>}
        </div>
      </header>

      <main className="narrow stack" style={{ paddingTop: 32, paddingBottom: 48, gap: 28 }}>
        {g.intro.length > 0 && (
          <section className="card stack" style={{ gap: 12 }}>
            <Blocks blocks={g.intro} lang={lang} id={id} copy={t.copy} copied={t.copied} />
          </section>
        )}
        {g.sections.map((s) => (
          <Fragment key={s.h}>
          <section className="card stack" style={{ gap: 12 }}>
            <h2 style={{ fontSize: "var(--fs-h3)" }}>{inline(s.h)}</h2>
            <Blocks blocks={s.blocks} lang={lang} id={id} copy={t.copy} copied={t.copied} />
            {s.blocks.some((b, n) => b.t === "quote" && s.blocks[n - 1]?.t === "p" && FULL.test((s.blocks[n - 1] as { s: string }).s)) && (
              <p className="small muted">{t.shareLine} <Link href={`/share-safely${q}`}>{t.shareLink}</Link></p>
            )}
          </section>
          {visit && /^5\./.test(s.h) && (
            <VisitTool guide={id as VisitGuide} lang={lang} guideName={names[id as keyof typeof names].title} check={checkPrompt(md)} />
          )}
          </Fragment>
        ))}

        <section className="results-box no-print" aria-label={t.deeperCta}>
          <div className="stack" style={{ gap: 6, minWidth: 0 }}>
            <p>{t.deeperP}</p>
          </div>
          <Link href={`/signup${q}`} className="btn">{t.deeperCta}</Link>
        </section>

        {area && (
          <nav className="area-next no-print" aria-label={t.back}>
            {[...VISIBLE_AREAS.filter((x) => x !== id).map((x) => ({ href: `/guides/${x}`, label: names[x].title }))].map((x) => (
              <Link key={x.href} href={`${x.href}${q}`} className="pill-link">{x.label}</Link>
            ))}
          </nav>
        )}

        <footer className="stack" style={{ gap: 10, paddingTop: 20, borderTop: "1px solid var(--border)" }}>
          <p className="small subtle">{t.footer}</p>
        </footer>
      </main>
      <Footer disclaimer={landing[lang].disclaimer} lang={lang} />
    </div>
  );
}
