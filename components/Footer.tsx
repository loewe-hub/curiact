import Link from "next/link";
import { brand } from "@/config/brand";
import type { Lang } from "@/lib/i18n";

const LABELS: Record<Lang, { about: string; privacy: string; terms: string }> = {
  en: { about: "About", privacy: "Privacy notice", terms: "Terms" },
  it: { about: "Chi siamo", privacy: "Informativa privacy", terms: "Termini d'uso" },
  de: { about: "Über uns", privacy: "Datenschutz", terms: "Nutzungsbedingungen" },
};

export function Footer({ disclaimer, lang = "en" }: { disclaimer: string; lang?: Lang }) {
  const t = LABELS[lang];
  return (
    <footer className="site-footer">
      <div className="wrap">
        <p style={{ maxWidth: 560 }}>{disclaimer}</p>
        <nav aria-label="Legal" className="row" style={{ gap: 20 }}>
          <Link href={lang === "en" ? "/about" : `/about?lang=${lang}`}>{t.about}</Link>
          <Link href={lang === "en" ? "/privacy" : `/privacy?lang=${lang}`}>{t.privacy}</Link>
          <Link href={lang === "en" ? "/terms" : `/terms?lang=${lang}`}>{t.terms}</Link>
          <span>
            {brand.publisher} · {brand.vatNumber}
          </span>
        </nav>
      </div>
    </footer>
  );
}
