import { SimplePage } from "@/components/SimplePage";
import { Inline } from "@/components/LegalPageView";
import { ABOUT } from "@/content/about";
import { brand } from "@/config/brand";
import { toLang } from "@/lib/i18n";

type Props = { searchParams: Promise<{ lang?: string }> };

export async function generateMetadata({ searchParams }: Props) {
  const a = ABOUT[toLang((await searchParams).lang)];
  // "About Curiact" already names the site, so skip the " · Curiact" suffix there.
  return { title: a.title.includes("Curiact") ? { absolute: a.title } : a.title, description: a.description };
}

// Organization data for search engines (19 Dec 2026, claude/seo-about.md).
const ORG = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Curiact",
  url: "https://curiact.com",
  email: brand.senderEmail,
  description: ABOUT.en.description,
  founder: { "@type": "Person", name: brand.publisher },
  address: { "@type": "PostalAddress", addressLocality: "Bologna", addressCountry: "IT" },
};

export default async function Page({ searchParams }: Props) {
  const lang = toLang((await searchParams).lang);
  const a = ABOUT[lang];
  return (
    <SimplePage lang={lang}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG) }} />
      <h1 style={{ fontSize: "var(--fs-h2)" }}>{a.title}</h1>
      <p className="muted"><Inline text={a.intro} /></p>
      {a.blocks.map((b) => (
        <section key={b.h} className="stack" style={{ gap: 10 }}>
          <h2 style={{ fontSize: "var(--fs-h3)" }}>{b.h}</h2>
          {b.ul && (
            <ul className="muted stack" style={{ gap: 8, paddingLeft: 20 }}>
              {b.ul.map((li, i) => <li key={i}><Inline text={li} /></li>)}
            </ul>
          )}
          {b.p && <p className="muted"><Inline text={b.p} /></p>}
        </section>
      ))}
      <p className="tiny subtle"><Inline text={a.publisher} /></p>
    </SimplePage>
  );
}
