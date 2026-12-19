import Link from "next/link";
import { Footer } from "@/components/Footer";
import { SiteHeader } from "@/components/SiteHeader";
import { HeroSignup } from "@/components/HeroSignup";
import { EmailPreview } from "@/components/EmailPreview";
import { home } from "@/content/home";
import { SOURCES, story } from "@/content/story";
import { landing } from "@/content/landing";
import { toLang, type Lang } from "@/lib/i18n";


const META: Record<Lang, { title: string; description: string; locale: string }> = {
  en: {
    title: "Curiact: use your AI to have a real say in your health decisions",
    description: "Free weekly newsletter on preventive health: 1 topic and 1 prompt for the AI you already use, every Wednesday. Plus open guides to your blood test.",
    locale: "en_GB",
  },
  it: {
    title: "Curiact: usa la tua IA per avere voce in capitolo nelle scelte sulla tua salute",
    description: "Newsletter settimanale gratuita sulla prevenzione: un tema e un prompt per l'IA che usi già, ogni mercoledì. E guide gratuite sulle tue analisi del sangue.",
    locale: "it_IT",
  },
  de: {
    title: "Curiact: Nutze Deine KI, um bei Deinen Gesundheitsentscheidungen wirklich mitzureden",
    description: "Kostenloser wöchentlicher Newsletter zur Vorsorge: ein Thema und ein Prompt für die KI, die Du schon nutzt, jeden Mittwoch. Dazu kostenlose Leitfäden zu Deinen Blutwerten.",
    locale: "de_DE",
  },
};

export async function generateMetadata({ searchParams }: { searchParams: Promise<{ lang?: string }> }) {
  const lang = toLang((await searchParams).lang);
  const m = META[lang];
  const url = lang === "en" ? "/" : `/?lang=${lang}`;
  return {
    title: { absolute: m.title },
    description: m.description,
    openGraph: { type: "website", siteName: "Curiact", url, title: m.title, description: m.description, locale: m.locale },
    twitter: { card: "summary", title: m.title, description: m.description },
  };
}

export default async function Home({ searchParams }: { searchParams: Promise<{ lang?: string }> }) {
  const lang = toLang((await searchParams).lang);
  const t = home[lang];
  const s = story[lang];
  const l = landing[lang];
  const q = lang === "en" ? "" : `lang=${lang}`;
  const signup = q ? `/signup?${q}` : "/signup";

  return (
    <div lang={lang}>
      <SiteHeader lang={lang} path="/" animated />

      <main>
        <section id="top" className="wrap stack hero">
          <h1 aria-label="Curious. Act. Curiact." className="hero-word">
            <span aria-hidden="true">
              Curi<span className="cx-ous">ous. </span>
              <span className="cx-act"><span className="cx-A">A</span><span className="cx-a" data-l="a" />ct</span>
            </span>
          </h1>
          <p className="cx-rise hero-label">{s.heroLabel}</p>
          <p className="cx-rise hero-line">{s.heroLine}</p>
          <p className="cx-rise hero-sub">{s.heroSub}</p>
          <HeroSignup lang={lang} />
          <Link href={q ? `/guides/your-blood-test?${q}#prompt` : "/guides/your-blood-test#prompt"} className="cx-rise hero-results">{s.heroResults}</Link>
        </section>

        <section id="stat" aria-label={s.youStatText} className="wrap" style={{ paddingBottom: 48 }}>
          <div className="tile tile-photo stat-band">
            <img src="/images/curious.webp" alt={t.triad[0].alt} width={960} height={720} loading="eager" className="you-img" />
            <div className="stack" style={{ gap: 6, padding: "24px 32px", justifyContent: "center" }}>
              <p className="stat-n">{s.youStat}</p>
              <p style={{ fontSize: "var(--fs-lead)" }}>{s.youStatText}</p>
              <a href={SOURCES.openai} target="_blank" rel="noopener noreferrer" className="tiny subtle">{s.youSrc}</a>
            </div>
          </div>
        </section>

        <section id="you" aria-label={s.youEyebrow} className="wrap" style={{ paddingBottom: 64 }}>
          <div className="stack" style={{ gap: 12, maxWidth: 820 }}>
            <p className="eyebrow">{s.youEyebrow}</p>
            <h2 className="display-3">{s.youH}</h2>
            <p className="muted" style={{ fontSize: "var(--fs-body)" }}>{s.youP}</p>
            <p className="muted" style={{ fontSize: "var(--fs-body)" }}>
              {s.youRisk[0]}<Link href={q ? `/share-safely?${q}` : "/share-safely"}>{s.youRisk[1]}</Link>{s.youRisk[2]}<Link href={q ? `/ask-better?${q}` : "/ask-better"}>{s.youRisk[3]}</Link>{s.youRisk[4]}
            </p>
          </div>
        </section>

        <section id="compare" aria-label={s.sbsH} style={{ background: "var(--primary-dark)" }}>
          <div className="wrap stack" style={{ paddingTop: 96, paddingBottom: 96, gap: 32 }}>
            <div className="stack" style={{ gap: 10, maxWidth: 760 }}>
              <p className="eyebrow" style={{ color: "var(--apricot)" }}>{s.sbsEyebrow}</p>
              <h2 className="display-2" style={{ color: "#fff" }}>{s.sbsH}</h2>
              <p style={{ color: "var(--mint)", fontSize: "var(--fs-lead)" }}>{s.sbsP}</p>
            </div>
            <div className="sbs">
              {[s.a, s.b].map((side, i) => (
                <div key={side.tag} className={`sbs-col ${i === 1 ? "sbs-good" : ""}`}>
                  <div className="stack" style={{ gap: 4 }}>
                    <p className="eyebrow" style={{ color: i === 1 ? "var(--terracotta)" : "var(--subtle)" }}>{side.tag}</p>
                    <p className="sbs-title">{side.title}</p>
                  </div>
                  <div className="stack" style={{ gap: 10 }}>
                    {side.bubbles.map((bb, j) => (
                      <p key={j} className={`sbs-bubble ${bb.who === "you" ? "sbs-you" : "sbs-ai"}`}>
                        {bb.text.split("[…]").map((part, k, arr) => (
                          <span key={k}>{part}{k < arr.length - 1 && <span className="sbs-gap">[…]</span>}</span>
                        ))}
                      </p>
                    ))}
                  </div>
                  <p className="small" style={{ fontStyle: "italic", color: "var(--muted)" }}>{side.note}</p>
                  <div className="stack" style={{ gap: 8, marginTop: "auto" }}>
                    <p className="tiny" style={{ fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" }}>{side.outcomeLabel}</p>
                    <div className="row" style={{ gap: 8 }}>
                      {side.outcome.map((o) => <span key={o} className={`sbs-chip ${i === 1 ? "sbs-chip-good" : ""}`}>{o}</span>)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="row" style={{ gap: 16, alignItems: "center", justifyContent: "space-between" }}>
              <p className="tiny" style={{ color: "#B9CFCC" }}>{s.sbsNote}</p>
              <Link href={q ? `/guides/heart?${q}#prompt` : "/guides/heart#prompt"} className="btn btn-small" style={{ background: "var(--apricot)", color: "#3B2418" }}>{s.sbsTry}</Link>
            </div>
            <div className="stack" style={{ gap: 6 }}>
              <p style={{ color: "#fff", fontSize: "var(--fs-lead)" }}>{s.gapP}</p>
              <a href={SOURCES.oxford} target="_blank" rel="noopener noreferrer" className="tiny" style={{ color: "#B9CFCC" }}>{s.gapSrc}</a>
            </div>
          </div>
        </section>

        <section aria-label={s.stepsLabel} className="wrap" style={{ paddingTop: 64, paddingBottom: 64 }}>
          <p className="eyebrow" style={{ marginBottom: 14 }}>{s.stepsLabel}</p>
          <ol className="how-steps">
            {s.steps.map((x, i) => (
              <li key={x.h} className="how-step">
                <span className="how-n" aria-hidden="true">{i + 1}</span>
                <div className="stack" style={{ gap: 4 }}>
                  <p className="tile-h" style={{ fontSize: "var(--fs-h3)" }}>{x.h}</p>
                  <p className="muted small">{x.p}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="get" className="wrap stack" style={{ gap: 24, paddingBottom: 20 }} aria-label={s.pillarsEyebrow}>
          <div className="get-head">
            <div className="stack" style={{ gap: 12, maxWidth: 760 }}>
              <p className="eyebrow">{s.pillarsEyebrow}</p>
              <h2 className="display-2">{s.pillarsH}</h2>
              <div className="stack" style={{ gap: 8, marginTop: 8 }}>
                <p className="tile-h">{s.comingH}</p>
                <p className="muted" style={{ fontSize: "var(--fs-body)" }}>{s.comingP}</p>
              </div>
              <div className="stack" style={{ gap: 8, marginTop: 4 }}>
                <p className="tiny" style={{ fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--terracotta)" }}>{s.exampleH}</p>
                <ul className="stack" style={{ gap: 6, paddingLeft: 20, margin: 0 }}>
                  {s.coming.map((c) => <li key={c} style={{ fontSize: "var(--fs-body)" }}>{c}</li>)}
                  <li style={{ fontSize: "var(--fs-body)", listStyle: "none", marginLeft: -20 }} className="muted">{s.exampleMore}</li>
                </ul>
              </div>
              <Link href={signup} className="btn" style={{ alignSelf: "flex-start", marginTop: 8 }}>{s.actCta}</Link>
            </div>
            <EmailPreview p={s.preview} />
          </div>
          <div className="stack">
            {s.pillars.map((x) => (
              <div key={x.h} className="tile stack pillar" style={{ gap: 14 }}>
                <p className="tile-h">{x.h}</p>
                <p className="muted" style={{ fontSize: "var(--fs-body)" }}>{x.p}</p>
                <div className="row" style={{ gap: 12, alignItems: "center", marginTop: "auto", justifyContent: "space-between" }}>
                  <span className="tiny" style={{ fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--terracotta)" }}>{x.tag}</span>
                  {x.cta && <Link href={q ? `/guides?${q}` : "/guides"} className="btn btn-small">{x.cta}</Link>}
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="decide-lead" aria-hidden="true"><span /></div>
        <section id="decide" aria-label={s.decideEyebrow} className="decide-full">
          <div className="decide-inner">
            <img src="/images/decide.webp" alt={t.triad[2].alt} width={960} height={720} loading="lazy" className="decide-band-img" />
            <div className="stack" style={{ gap: 12, minWidth: 0 }}>
              <p className="eyebrow" style={{ color: "var(--apricot)" }}>{s.decideEyebrow}</p>
              <h2 className="display-2" style={{ color: "#fff" }}>{s.decideH}</h2>
              <p style={{ fontSize: "var(--fs-lead)", color: "#E6F2EF" }}>{s.decideP}</p>
            </div>
          </div>
        </section>

        <section aria-label={t.principlesH} className="wrap" style={{ paddingTop: 64, paddingBottom: 64 }}>
          <div className="stack" style={{ gap: 18 }}>
            <h2 style={{ fontSize: "var(--fs-h3)" }}>{t.principlesH}</h2>
            <div className="grid-tiles">
              {t.principles.map((x) => (
                <div key={x.h} className="principle-card stack" style={{ gap: 8 }}>
                  <p className="principle-h">{x.h}</p>
                  <p className="muted" style={{ fontSize: "var(--fs-body)" }}>{x.p}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="stack" style={{ gap: 6, marginTop: 24 }}>
            <p className="principle-h">{t.howWeWriteH}</p>
            <p className="muted" style={{ fontSize: "var(--fs-body)" }}>{t.howWeWrite}</p>
          </div>
          <div className="tile stack" style={{ gap: 12, marginTop: 32, background: "transparent", border: "1.5px solid var(--border)" }}>
            <h2 style={{ fontSize: "var(--fs-h3)" }}>{t.notH}</h2>
            <div className="grid-tiles" style={{ gap: "8px 24px" }}>
              {[...t.not, s.notEmergency].map((x) => <p key={x} className="claim-row"><span aria-hidden="true" className="mark-no">✕</span>{x}</p>)}
            </div>
          </div>
        </section>

        <section id="act" aria-label={s.actH} className="wrap" style={{ paddingBottom: 48 }}>
          <div className="row card-lg" style={{ gap: 28, alignItems: "center", justifyContent: "space-between", padding: "40px 48px" }}>
            <div className="stack" style={{ flex: "1 1 420px", minWidth: 0, gap: 10 }}>
              <h2 className="display-2">{s.actH}</h2>
              <p className="muted" style={{ fontSize: "var(--fs-lead)" }}>{s.actP}</p>
            </div>
            <Link href={signup} className="btn btn-lg">{s.actCta}</Link>
          </div>
        </section>

      </main>

      <Footer disclaimer={l.disclaimer} lang={lang} />
    </div>
  );
}
