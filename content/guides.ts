// "Guides" page (3 Dec 2026, was "Learn"): five banners, the AI guide first, newsletter CTA at the bottom.
// EN is the master; IT and DE are drafts awaiting Christian's review.
import type { Lang } from "@/lib/i18n";

export type GuideRow = { key: string; href: string; tag?: string; title: string; desc: string; when: string };

export const guidesPage: Record<Lang, {
  title: string; h1: string; intro: string; whenLabel: string;
  rows: GuideRow[];
  ctaH: string; ctaP: string; cta: string;
}> = {
  en: {
    title: "Guides",
    h1: "Guides",
    intro: "Open guides for the AI you already use. Pick the one that fits your question.",
    whenLabel: "When to use it",
    rows: [
      { key: "share", href: "/share-safely", tag: "Start here", title: "Your health data and your AI", desc: "What to leave out and which settings to switch off before you share health information with your AI.", when: "Before you paste or upload anything about your health." },
      { key: "your-blood-test", href: "/guides/your-blood-test", title: "Your blood test", desc: "What a standard report checks, and one prompt to read it as a whole.", when: "When your results arrive, or before a check-up." },
      { key: "heart", href: "/guides/heart", title: "Heart & blood vessels", desc: "Why your LDL target is personal, and which markers a standard report leaves out.", when: "When cholesterol or blood pressure is flagged, or heart disease runs in your family." },
      { key: "metabolism", href: "/guides/metabolism", title: "Metabolism", desc: "How your body handles sugar and fat, often visible on your report years early.", when: "When blood sugar, triglycerides or liver values sit near or outside the range." },
      { key: "ask", href: "/ask-better", title: "Ask better health questions", desc: "Seven habits and one prompt for any symptom, diagnosis, medication or test.", when: "For any health question beyond your blood test." },
    ],
    ctaH: "Prevention is a marathon, not a sprint.",
    ctaP: "It's a lot to take in, we know. Every Wednesday we take one small topic, connect the dots and give you one prompt to try with your AI.",
    cta: "Get it weekly",
  },
  it: {
    title: "Guide",
    h1: "Guide",
    intro: "Guide aperte per la AI che usi già. Scegli quella che fa per la tua domanda.",
    whenLabel: "Quando usarla",
    rows: [
      { key: "share", href: "/share-safely", tag: "Inizia da qui", title: "I tuoi dati sanitari e la tua AI", desc: "Cosa togliere e quali impostazioni disattivare prima di condividere informazioni sulla salute con la tua AI.", when: "Prima di incollare o caricare qualsiasi cosa sulla tua salute." },
      { key: "your-blood-test", href: "/guides/your-blood-test", title: "Le tue analisi", desc: "Cosa controlla un referto standard, e un prompt per leggerlo nel suo insieme.", when: "Quando arrivano i risultati, o prima di un check-up." },
      { key: "heart", href: "/guides/heart", title: "Cuore e vasi", desc: "Perché il tuo obiettivo di LDL è personale, e quali marcatori un referto standard non include.", when: "Quando colesterolo o pressione sono segnalati, o in famiglia ci sono malattie di cuore." },
      { key: "metabolism", href: "/guides/metabolism", title: "Metabolismo", desc: "Come il corpo gestisce zuccheri e grassi, spesso visibile sul referto anni prima.", when: "Quando glicemia, trigliceridi o valori del fegato sono vicini o fuori dal range." },
      { key: "ask", href: "/ask-better", title: "Fai domande migliori sulla salute", desc: "Sette abitudini e un prompt per qualsiasi sintomo, diagnosi, farmaco o esame.", when: "Per qualsiasi domanda sulla salute, oltre alle analisi." },
    ],
    ctaH: "La prevenzione è una maratona, non uno sprint.",
    ctaP: "Sono tante informazioni, lo sappiamo. Ogni mercoledì prendiamo un piccolo tema, uniamo i puntini e ti diamo un prompt da provare con la tua AI.",
    cta: "Ricevilo ogni settimana",
  },
  de: {
    title: "Leitfäden",
    h1: "Leitfäden",
    intro: "Offene Leitfäden für die KI, die du schon nutzt. Wähl den, der zu deiner Frage passt.",
    whenLabel: "Wann du ihn nutzt",
    rows: [
      { key: "share", href: "/share-safely", tag: "Fang hier an", title: "Deine Gesundheitsdaten und deine KI", desc: "Was du weglässt und welche Einstellungen du ausschaltest, bevor du Gesundheitsinfos mit deiner KI teilst.", when: "Bevor du etwas über deine Gesundheit einfügst oder hochlädst." },
      { key: "your-blood-test", href: "/guides/your-blood-test", title: "Dein Bluttest", desc: "Was ein Standardbefund prüft, und ein Prompt, um ihn als Ganzes zu lesen.", when: "Wenn deine Ergebnisse da sind, oder vor einem Check-up." },
      { key: "heart", href: "/guides/heart", title: "Herz & Gefäße", desc: "Warum dein LDL-Zielwert persönlich ist und welche Marker ein Standardbefund weglässt.", when: "Wenn Cholesterin oder Blutdruck auffällig sind oder Herzkrankheiten in der Familie liegen." },
      { key: "metabolism", href: "/guides/metabolism", title: "Stoffwechsel", desc: "Wie dein Körper Zucker und Fett verarbeitet, oft Jahre früher im Befund sichtbar.", when: "Wenn Blutzucker, Triglyceride oder Leberwerte nahe am oder außerhalb des Bereichs liegen." },
      { key: "ask", href: "/ask-better", title: "Bessere Gesundheitsfragen stellen", desc: "Sieben Gewohnheiten und ein Prompt für jedes Symptom, jede Diagnose, jedes Medikament oder jeden Test.", when: "Für jede Gesundheitsfrage über deinen Bluttest hinaus." },
    ],
    ctaH: "Vorsorge ist ein Marathon, kein Sprint.",
    ctaP: "Das ist viel auf einmal, wissen wir. Jeden Mittwoch nehmen wir ein kleines Thema, verbinden die Punkte und geben dir einen Prompt für deine KI.",
    cta: "Wöchentlich erhalten",
  },
};
