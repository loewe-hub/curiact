import Link from "next/link";
import { Footer } from "@/components/Footer";
import { SiteHeader } from "@/components/SiteHeader";
import { guidesPage } from "@/content/guides";
import { landing } from "@/content/landing";
import { toLang } from "@/lib/i18n";

const EN_DESC = "Open guides for the AI you already use: sharing health data safely, your blood test, heart, metabolism, healthy habits, and better health questions.";
export async function generateMetadata({ searchParams }: { searchParams: Promise<{ lang?: string }> }) {
  const lang = toLang((await searchParams).lang);
  const t = guidesPage[lang];
  return { title: t.title, description: lang === "en" ? EN_DESC : t.intro };
}

// Guides (3 Dec 2026, was "Learn"): one banner per guide, the AI guide first; newsletter CTA at the bottom.
export default async function GuidesPage({ searchParams }: { searchParams: Promise<{ lang?: string }> }) {
  const lang = toLang((await searchParams).lang);
  const t = guidesPage[lang];
  const l = landing[lang];
  const q = lang === "en" ? "" : `?lang=${lang}`;

  return (
    <div lang={lang}>
      <SiteHeader lang={lang} path="/guides" />
      <main className="wrap stack" style={{ gap: 40, paddingTop: 48, paddingBottom: 72 }}>
        <div className="stack" style={{ gap: 10, maxWidth: 720 }}>
          <h1 className="display-2">{t.h1}</h1>
          <p className="muted lead">{t.intro}</p>
        </div>

        <ul className="guide-rows" role="list">
          {t.rows.map((r) => (
            <li key={r.key}>
              <Link href={`${r.href}${q}`} className={`guide-row${r.tag ? " guide-row-first" : ""}`}>
                <div className="stack" style={{ gap: 6, minWidth: 0 }}>
                  {r.tag && <p className="eyebrow">{r.tag}</p>}
                  <h2 className="h3">{r.title}</h2>
                  <p className="muted">{r.desc}</p>
                </div>
                <div className="guide-row-when">
                  <p className="tiny subtle" style={{ fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em" }}>{t.whenLabel}</p>
                  <p className="small">{r.when}</p>
                </div>
                <span className="guide-row-arrow" aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ul>

        {/* "Coming next" teaser (decided 9 Dec, no notify-me form since 11 Dec): points to the sign-up below. */}
        <div className="guide-row" style={{ cursor: "default", borderStyle: "dashed" }}>
          <div className="stack" style={{ gap: 6, minWidth: 0 }}>
            <p className="eyebrow">{t.soon.tag}</p>
            <h2 className="h3">{t.soon.title}</h2>
            <p className="muted">{t.soon.p}</p>
            <p className="small" style={{ fontWeight: 700, color: "var(--primary-dark)" }}>{t.soon.note}</p>
          </div>
        </div>

        <section className="results-box" aria-label={t.ctaH}>
          <div className="stack" style={{ gap: 6, minWidth: 0 }}>
            <h2 className="h3">{t.ctaH}</h2>
            <p>{t.ctaP}</p>
          </div>
          <Link href={`/signup${q}`} className="btn">{t.cta}</Link>
        </section>
      </main>
      <Footer disclaimer={l.disclaimer} lang={lang} />
    </div>
  );
}
