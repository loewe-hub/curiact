import Link from "next/link";
import { CopyBox } from "@/components/CopyBox";
import { Footer } from "@/components/Footer";
import { SendToAI } from "@/components/SendToAI";
import { SiteHeader } from "@/components/SiteHeader";
import { habits } from "@/content/habits";
import { landing } from "@/content/landing";
import { toLang } from "@/lib/i18n";

const HABITS_META = {
  en: { title: "Healthy habits: most prevention happens between check-ups", description: "Movement, food, sleep, stress, alcohol and smoking: what the guidelines cover, and how to ask your AI what they mean for you." },
  it: { title: "Abitudini sane", description: "Movimento, alimentazione, sonno, stress, alcol e fumo: cosa coprono le linee guida e come chiedere alla tua IA cosa significano per te." },
  de: { title: "Gesunde Gewohnheiten", description: "Bewegung, Ernährung, Schlaf, Stress, Alkohol und Rauchen: was die Leitlinien abdecken und wie Du Deine KI fragst, was sie für Dich bedeuten." },
};
export async function generateMetadata({ searchParams }: { searchParams: Promise<{ lang?: string }> }) {
  return HABITS_META[toLang((await searchParams).lang)];
}

// Healthy habits guide (approved EN/IT/DE, 11 Dec 2026). Full text in all three languages.
export default async function HabitsPage({ searchParams }: { searchParams: Promise<{ lang?: string }> }) {
  const lang = toLang((await searchParams).lang);
  const g = habits[lang];
  const t = g.ui;
  const q = lang === "en" ? "" : `?lang=${lang}`;

  return (
    <div lang={lang}>
      <SiteHeader lang={lang} path="/guides/habits" />
      <header style={{ background: "var(--primary)", color: "#fff" }}>
        <div className="narrow stack" style={{ paddingTop: 28, paddingBottom: 40, gap: 14 }}>
          <Link href={`/guides${q}`} className="small no-print" style={{ color: "var(--mint)" }}>← {t.back}</Link>
          <p className="tiny" style={{ color: "#BFE3DA" }}>{t.tag} · {t.name}</p>
          <h1 style={{ color: "#fff", fontSize: "var(--fs-h2)", lineHeight: 1.08, letterSpacing: "-0.03em" }}>{g.h1}</h1>
          <p style={{ fontSize: "var(--fs-lead)", color: "var(--mint)" }}>{g.sub}</p>
        </div>
      </header>

      <main className="narrow stack" style={{ paddingTop: 32, paddingBottom: 48, gap: 28 }}>
        <section className="card stack" style={{ gap: 14 }}>
          <h2 style={{ fontSize: "var(--fs-h3)" }}>{g.missH}</h2>
          <ol className="stack" style={{ margin: 0, padding: 0, listStyle: "none", gap: 12 }}>
            {g.miss.map(([head, body], i) => (
              <li key={head} style={{ display: "flex", gap: 14 }}>
                <strong style={{ flex: "none", width: 26, color: "var(--accent)" }}>0{i + 1}</strong>
                <span><strong>{head}</strong> {body}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="card stack" style={{ gap: 16 }}>
          <h2 style={{ fontSize: "var(--fs-h3)" }}>{g.habitsH}</h2>
          <p className="small muted">{g.habitsIntro}</p>
          {g.habits.map((h) => (
            <div key={h.id} id={h.id} className="stack" style={{ gap: 6, paddingTop: 14, borderTop: "1px solid var(--border)", scrollMarginTop: 90 }}>
              <h3 style={{ color: "var(--primary-dark)" }}>{h.name}</h3>
              {h.rows.map(([k, v]) => <p key={k}><strong>{k}</strong> {v}</p>)}
            </div>
          ))}
        </section>

        <section id="connects" className="card stack" style={{ gap: 12, scrollMarginTop: 90 }}>
          <h2 style={{ fontSize: "var(--fs-h3)" }}>{g.connectsH}</h2>
          <p>{g.connectsIntro}</p>
          {g.connects.map(([head, body]) => <p key={head}><strong>{head}</strong> {body}</p>)}
        </section>

        <section id="prompt" className="card stack" style={{ gap: 14 }}>
          <h2 style={{ fontSize: "var(--fs-h3)" }}>{g.promptH}</h2>
          <p className="small" style={{ fontWeight: 700, color: "var(--primary-dark)" }}>{g.emergency}</p>
          <p className="muted">{t.promptIntro}</p>
          <div className="stack" style={{ background: "var(--mint)", borderRadius: 14, padding: "20px 22px", gap: 14 }}>
            <p style={{ fontSize: "var(--fs-lead)", fontWeight: 700, color: "var(--primary-dark)" }}>&ldquo;{g.short}&rdquo;</p>
            <details>
              <summary className="small" style={{ cursor: "pointer", fontWeight: 700, color: "var(--primary)" }}>{t.showFull}</summary>
              <p style={{ color: "var(--primary-dark)", marginTop: 8, whiteSpace: "pre-line" }}>{g.prompt}</p>
            </details>
            <SendToAI text={g.prompt} id="area-habits-prompt" lang={lang} promptLang={lang} raw />
          </div>
          <p className="small muted">{t.shareLine} <Link href={`/share-safely${q}`}>{t.shareLink}</Link></p>
          <div className="stack" style={{ gap: 10, borderTop: "1px solid var(--border)", paddingTop: 14 }}>
            <p style={{ fontWeight: 700, color: "var(--primary-dark)" }}>{g.checkH} <span className="small muted" style={{ fontWeight: 400 }}>({g.checkNote})</span></p>
            <CopyBox text={g.check} id="area-habits-check" label={t.copyCheck} done={t.copied} />
          </div>
          <p className="small"><strong>{g.bringLabel}</strong> {g.bring}</p>
        </section>

        <section className="card stack" style={{ gap: 12 }}>
          <h2 style={{ fontSize: "var(--fs-h3)" }}>{g.questionsH}</h2>
          <ul style={{ margin: 0, paddingLeft: 20 }} className="stack">
            {g.questions.map(([label, qq]) => <li key={label}><strong>{label}:</strong> <em>“{qq}”</em></li>)}
          </ul>
        </section>

        <p className="tiny subtle">{t.sources}</p>

        <section className="results-box no-print" aria-label={t.ctaH}>
          <div className="stack" style={{ gap: 6, minWidth: 0 }}>
            <h2 className="h3">{t.ctaH}</h2>
            <p>{t.ctaP}</p>
          </div>
          <Link href={`/signup${q}`} className="btn">{t.cta}</Link>
        </section>

        <footer className="stack" style={{ gap: 10, paddingTop: 20, borderTop: "1px solid var(--border)" }}>
          <p className="small subtle">{t.footer}</p>
        </footer>
      </main>
      <Footer disclaimer={landing[lang].disclaimer} lang={lang} />
    </div>
  );
}
