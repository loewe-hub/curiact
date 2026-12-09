"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { COUNTRIES, REASONS, signup } from "@/content/signup";
import type { Lang } from "@/lib/i18n";

// Inline sign-up in the hero (26 Nov 2026). Since 1 Dec: country and "what brings you here"
// unfold under the email field once someone starts typing, so the hero collects the same
// data as /signup without a second page. Still one click to subscribe.
const extra: Record<Lang, { choose: string; optional: string; privacy: string; langNote: string }> = {
  en: { choose: "Choose your country", optional: "optional", privacy: "Privacy notice", langNote: "Newsletter in English for now · Guides in English, Italian and German" },
  it: { choose: "Scegli il tuo paese", optional: "facoltativo", privacy: "Informativa privacy", langNote: "Newsletter in inglese per ora · Guide in italiano, inglese e tedesco" },
  de: { choose: "Wähle Dein Land", optional: "optional", privacy: "Datenschutz", langNote: "Newsletter vorerst auf Englisch · Leitfäden auf Deutsch, Englisch und Italienisch" },
};

export function HeroSignup({ lang }: { lang: Lang }) {
  const t = signup[lang];
  const x = extra[lang];
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [country, setCountry] = useState<string>(lang === "de" ? "DE" : lang === "it" ? "IT" : "");
  const [reason, setReason] = useState<string>("");
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setOpen(true);
      return setError(t.errors.email);
    }
    setSending(true);
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, country: country || "OTHER", reason, weekly: true, guide: false, lang }),
      });
      if (!res.ok) throw new Error(String(res.status));
      const params = new URLSearchParams({ mode: "weekly" });
      if (lang !== "en") params.set("lang", lang);
      router.push(`/check-inbox?${params}`);
    } catch {
      setError(t.errors.generic);
      setSending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="hero-form cx-rise">
      <div className="hero-form-row">
        <label htmlFor="hero-email" className="sr-only">{t.email}</label>
        <input
          id="hero-email"
          className="input"
          type="email"
          autoComplete="email"
          placeholder={t.emailPlaceholder}
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (e.target.value) setOpen(true);
          }}
          aria-controls="hero-details"
          aria-expanded={open}
          required
        />
        <button type="submit" className="btn" disabled={sending}>{sending ? t.sending : t.weeklySubmit}</button>
      </div>

      <div id="hero-details" className={`hero-details${open ? " is-open" : ""}`} aria-hidden={!open}>
        <div className="hero-details-inner">
          <label htmlFor="hero-country" className="hero-details-label">{t.country}</label>
          <select id="hero-country" className="input" value={country} onChange={(e) => setCountry(e.target.value)} tabIndex={open ? 0 : -1}>
            <option value="" disabled>{x.choose}</option>
            {COUNTRIES.map((c) => (
              <option key={c} value={c}>{t.countries[c]}</option>
            ))}
          </select>

          <fieldset className="hero-reasons">
            <legend className="hero-details-label">
              {t.reason} <span className="subtle" style={{ fontWeight: 400 }}>({x.optional})</span>
            </legend>
            <div className="hero-chips">
              {REASONS.map((r) => (
                <label key={r} className={`hero-chip${reason === r ? " is-on" : ""}`}>
                  <input
                    type="radio"
                    name="hero-reason"
                    value={r}
                    checked={reason === r}
                    onChange={() => setReason(r)}
                    onClick={() => reason === r && setReason("")}
                    tabIndex={open ? 0 : -1}
                  />
                  {t.reasons[r]}
                </label>
              ))}
            </div>
          </fieldset>
        </div>
      </div>

      {error && <p role="alert" className="small" style={{ color: "#9B2C2C" }}>{error}</p>}
      <p className="tiny subtle" style={{ margin: 0 }}>
        {x.langNote} ·{" "}
        <Link href={lang === "en" ? "/privacy" : `/privacy?lang=${lang}`} className="subtle">{x.privacy}</Link>
      </p>
    </form>
  );
}
