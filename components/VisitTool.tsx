"use client";
// Visit checklist tool: Check (ticks → follow-up prompt) · Bring (visit card: print / send to myself) ·
// Close (3 ticks, recheck date → .ics, debrief prompt, sign-up). Spec: claude/visit-checklist-tool.md.
// Ticks and one date only. Nothing is stored or sent: the state lives in this tab.
import Link from "next/link";
import { useMemo, useState } from "react";
import { CopyBox } from "@/components/CopyBox";
import { BRING_ITEMS, CHECK_ITEMS, followPrompt, VISIT_UI, type VisitGuide } from "@/content/visit";
import type { Lang } from "@/lib/i18n";

const box = { display: "flex", gap: 10, alignItems: "flex-start", cursor: "pointer" } as const;
const tickStyle = { width: 20, height: 20, marginTop: 2, flex: "none", accentColor: "var(--primary)" } as const;

function pad(n: number) { return String(n).padStart(2, "0"); }
function ics(dateStr: string, title: string, desc: string, alarm: boolean) {
  const [y, m, d] = dateStr.split("-").map(Number);
  const start = `${y}${pad(m)}${pad(d)}`;
  const next = new Date(Date.UTC(y, m - 1, d + 1));
  const end = `${next.getUTCFullYear()}${pad(next.getUTCMonth() + 1)}${pad(next.getUTCDate())}`;
  const now = new Date();
  const stamp = `${now.getUTCFullYear()}${pad(now.getUTCMonth() + 1)}${pad(now.getUTCDate())}T${pad(now.getUTCHours())}${pad(now.getUTCMinutes())}${pad(now.getUTCSeconds())}Z`;
  const esc = (s: string) => s.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
  const lines = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Curiact//Visit reminder//EN", "CALSCALE:GREGORIAN", "BEGIN:VEVENT",
    `UID:${stamp}-${Math.random().toString(36).slice(2)}@curiact.com`, `DTSTAMP:${stamp}`,
    `DTSTART;VALUE=DATE:${start}`, `DTEND;VALUE=DATE:${end}`, `SUMMARY:${esc(title)}`, `DESCRIPTION:${esc(desc)}`,
    ...(alarm ? ["BEGIN:VALARM", "ACTION:DISPLAY", `DESCRIPTION:${esc(title)}`, "TRIGGER:-P7D", "END:VALARM"] : []),
    "END:VEVENT", "END:VCALENDAR",
  ];
  return lines.join("\r\n");
}

export function VisitTool({ guide, lang, guideName, check }: { guide: VisitGuide; lang: Lang; guideName: string; check: string }) {
  const t = VISIT_UI[lang];
  const items = CHECK_ITEMS[guide].map((x) => x[lang]);
  const bring = BRING_ITEMS[lang];
  const q = lang === "en" ? "" : `?lang=${lang}`;

  const [done, setDone] = useState<boolean[]>(() => items.map(() => false));
  const [selfCheck, setSelfCheck] = useState(false);
  const [card, setCard] = useState(false);
  const [bringTicks, setBringTicks] = useState<boolean[]>(() => bring.map(() => false));
  const [close, setClose] = useState([false, false, false]);
  const [date, setDate] = useState("");
  const [alarm, setAlarm] = useState(true);
  const [sent, setSent] = useState(false);

  const open = items.filter((_, i) => !done[i]);
  const follow = useMemo(() => followPrompt(lang, open), [lang, open.join("|")]); // eslint-disable-line react-hooks/exhaustive-deps

  const cardText = [
    `${t.cardTitle} · ${guideName}`,
    "",
    `${t.cardBring}:`,
    ...bring.map((b) => `- ${b}`),
    ...(open.length ? ["", `${t.cardRaise}:`, ...open.map((o) => `- ${o}`)] : []),
    "",
    t.cardFooter,
  ].join("\n");

  const share = async () => {
    try {
      if (navigator.share) { await navigator.share({ title: `${t.cardTitle} · ${guideName}`, text: cardText }); return; }
    } catch { /* cancelled or not allowed: fall back to copy */ }
    try { await navigator.clipboard.writeText(cardText); setSent(true); setTimeout(() => setSent(false), 1800); } catch { /* text stays on screen */ }
  };
  const print = () => {
    document.body.classList.add("print-visit-card");
    const off = () => { document.body.classList.remove("print-visit-card"); window.removeEventListener("afterprint", off); };
    window.addEventListener("afterprint", off);
    window.print();
  };
  const addToCalendar = () => {
    if (!date) return;
    const url = `https://curiact.com/guides/${guide}${q}`;
    const blob = new Blob([ics(date, t.icsTitle, `${t.icsDesc} ${url}`, alarm)], { type: "text/calendar;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "curiact-recheck.ics";
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  };

  return (
    <section id="visit" className="card stack" style={{ gap: 22, scrollMarginTop: 90 }}>
      <div className="stack" style={{ gap: 6 }}>
        <h2 style={{ fontSize: "var(--fs-h3)" }}>{t.h}</h2>
        <p className="small muted">{t.intro}</p>
      </div>

      {/* 1. Check */}
      <div className="stack no-print" style={{ gap: 12 }}>
        <h3 style={{ color: "var(--primary-dark)" }}>{t.checkH}</h3>
        <p className="small muted">{t.checkIntro}</p>
        <div className="stack" style={{ gap: 8 }}>
          {items.map((it, i) => (
            <label key={it} style={box}>
              <input type="checkbox" style={tickStyle} checked={done[i]} onChange={() => setDone((d) => d.map((v, j) => (j === i ? !v : v)))} />
              <span>{it}</span>
            </label>
          ))}
        </div>
        {open.length > 0 ? (
          <div className="stack" style={{ gap: 8 }}>
            <p className="small muted">{t.followIntro}</p>
            <CopyBox text={follow} id={`visit-${guide}-follow`} label={t.copy} done={t.copied} send={lang} promptLang={lang} raw />
          </div>
        ) : (
          <p style={{ fontWeight: 700, color: "var(--primary-dark)" }}>
            {t.allDone} <a href="#visit-bring">↓</a>
          </p>
        )}
        <label style={{ ...box, borderTop: "1px solid var(--border)", paddingTop: 12 }}>
          <input type="checkbox" style={tickStyle} checked={selfCheck} onChange={() => setSelfCheck((v) => !v)} />
          <span style={{ fontWeight: 600 }}>{t.checkSelf}</span>
        </label>
        {!selfCheck && <CopyBox text={check} id={`visit-${guide}-check`} label={t.copy} done={t.copied} send={lang} promptLang={lang} raw />}
      </div>

      {/* 2. Bring */}
      <div id="visit-bring" className="stack" style={{ gap: 12, borderTop: "1px solid var(--border)", paddingTop: 18, scrollMarginTop: 90 }}>
        <h3 className="no-print" style={{ color: "var(--primary-dark)" }}>{t.bringH}</h3>
        <p className="small muted no-print">{t.bringIntro}</p>
        {!card ? (
          <button type="button" className="btn btn-small no-print" style={{ alignSelf: "flex-start" }} onClick={() => setCard(true)}>{t.makeCard}</button>
        ) : (
          <>
            <div className="visit-card stack" style={{ gap: 12, border: "2px solid var(--primary)", borderRadius: 14, padding: "20px 22px", background: "#fff" }}>
              <p style={{ fontWeight: 800, fontSize: "var(--fs-lead)", color: "var(--primary-dark)" }}>{t.cardTitle} · {guideName}</p>
              <div className="stack" style={{ gap: 6 }}>
                <p style={{ fontWeight: 700 }}>{t.cardBring}</p>
                {bring.map((b, i) => (
                  <label key={b} style={box}>
                    <input type="checkbox" style={tickStyle} checked={bringTicks[i]} onChange={() => setBringTicks((d) => d.map((v, j) => (j === i ? !v : v)))} />
                    <span>{b}</span>
                  </label>
                ))}
              </div>
              {open.length > 0 && (
                <div className="stack" style={{ gap: 6 }}>
                  <p style={{ fontWeight: 700 }}>{t.cardRaise}</p>
                  <ul style={{ margin: 0, paddingLeft: 20 }}>{open.map((o) => <li key={o}>{o}</li>)}</ul>
                </div>
              )}
              <p className="tiny subtle">{t.cardFooter}</p>
            </div>
            <div className="row no-print" style={{ gap: 10, flexWrap: "wrap" }}>
              <button type="button" className="btn btn-small" onClick={print}>{t.print}</button>
              <button type="button" className="btn btn-small btn-soft" onClick={share}>{sent ? t.copied : t.share}</button>
            </div>
          </>
        )}
      </div>

      {/* 3. Close */}
      <div className="stack no-print" style={{ gap: 12, borderTop: "1px solid var(--border)", paddingTop: 18 }}>
        <h3 style={{ color: "var(--primary-dark)" }}>{t.closeH}</h3>
        <div className="stack" style={{ gap: 8 }}>
          {t.closeTicks.map((c, i) => (
            <label key={c} style={box}>
              <input type="checkbox" style={tickStyle} checked={close[i]} onChange={() => setClose((d) => d.map((v, j) => (j === i ? !v : v)))} />
              <span>{c}</span>
            </label>
          ))}
        </div>
        {close[2] && (
          <div className="stack" style={{ gap: 8, paddingLeft: 30 }}>
            <label className="small" style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
              <span>{t.date}</span>
              <input type="date" value={date} onChange={(e) => setDate(e.target.value)} style={{ padding: "6px 10px", borderRadius: 8, border: "1px solid var(--border)" }} />
            </label>
            <label className="small" style={box}>
              <input type="checkbox" style={tickStyle} checked={alarm} onChange={() => setAlarm((v) => !v)} />
              <span>{t.alarm}</span>
            </label>
            <button type="button" className="btn btn-small" style={{ alignSelf: "flex-start" }} disabled={!date} onClick={addToCalendar}>{t.addCal}</button>
          </div>
        )}
        <Link href={`/p/after-your-visit?t=${guide}${lang === "en" ? "" : `&lang=${lang}`}`}>{t.debrief}</Link>
        <div className="row" style={{ gap: 12, alignItems: "center", flexWrap: "wrap", borderTop: "1px solid var(--border)", paddingTop: 14 }}>
          <p style={{ fontWeight: 700 }}>{t.keep}</p>
          <Link href={`/signup${q}`} className="btn btn-small">{t.cta}</Link>
        </div>
      </div>
    </section>
  );
}
