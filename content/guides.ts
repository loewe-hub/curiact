// "Guides" page (3 Dec 2026, was "Learn"; Healthy habits added 11 Dec): six banners, the AI guide first, newsletter CTA at the bottom.
// EN is the master; IT and DE are drafts awaiting Christian's review.
import type { Lang } from "@/lib/i18n";

export type GuideRow = { key: string; href: string; tag?: string; title: string; desc: string; when: string };

export const guidesPage: Record<Lang, {
  title: string; h1: string; intro: string; whenLabel: string;
  rows: GuideRow[];
  soon: { tag: string; title: string; p: string; note: string };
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
      { key: "habits", href: "/guides/habits", title: "Healthy habits", desc: "Movement, food, sleep, stress, alcohol and smoking: what the guidelines cover, and how to ask your AI what they mean for you.", when: "When you want to act on your results, or before your values ever move." },
      { key: "ask", href: "/ask-better", title: "Ask better health questions", desc: "Seven habits and one prompt for any symptom, diagnosis, medication or test.", when: "For any health question beyond your blood test." },
    ],
    soon: { tag: "Coming soon", title: "Coming next: check-ups where you live", p: "Many European health systems offer free check-ups or screenings, with different tests and intervals depending on your age and where you live. We're preparing guides to what's offered and how to book it, country by country, starting with Italy and Germany.", note: "We'll announce each guide in the newsletter. Sign up below to hear when yours is live." },
    ctaH: "Prevention is a marathon, not a sprint.",
    ctaP: "It's a lot to take in, we know. Every Wednesday we take one topic, connect the dots and give you one prompt to try with your AI.",
    cta: "Get it weekly",
  },
  it: {
    title: "Guide",
    h1: "Guide",
    intro: "Guide gratuite per l'IA che usi già, sempre consultabili. Scegli quella adatta alla tua domanda.",
    whenLabel: "Quando usarla",
    rows: [
      { key: "share", href: "/share-safely", tag: "Inizia da qui", title: "I tuoi dati sanitari e la tua IA", desc: "Cosa togliere e quali impostazioni disattivare prima di condividere informazioni sulla salute con la tua IA.", when: "Prima di incollare o caricare qualsiasi cosa sulla tua salute." },
      { key: "your-blood-test", href: "/guides/your-blood-test", title: "Le tue analisi", desc: "Cosa controlla un referto standard, e un prompt per leggerlo nel suo insieme.", when: "Quando arrivano i risultati, o prima di un check-up." },
      { key: "heart", href: "/guides/heart", title: "Cuore e vasi", desc: "Perché il tuo obiettivo di LDL è personale, e quali marcatori un referto standard non include.", when: "Quando colesterolo o pressione sono segnalati, o in famiglia ci sono malattie di cuore." },
      { key: "metabolism", href: "/guides/metabolism", title: "Metabolismo", desc: "Come il corpo gestisce zuccheri e grassi, e perché si vede spesso sul referto anni prima.", when: "Quando glicemia, trigliceridi o valori del fegato sono vicini al limite o fuori norma." },
      { key: "habits", href: "/guides/habits", title: "Abitudini sane", desc: "Movimento, alimentazione, sonno, stress, alcol e fumo: cosa coprono le linee guida e come chiedere alla tua IA cosa significano per te.", when: "Quando vuoi agire sui tuoi risultati, o prima ancora che i valori cambino." },
      { key: "ask", href: "/ask-better", title: "Fai domande migliori sulla salute", desc: "Sette abitudini e un prompt per qualsiasi sintomo, diagnosi, farmaco o esame.", when: "Per qualsiasi domanda sulla salute, oltre alle analisi." },
    ],
    soon: { tag: "In arrivo", title: "In arrivo: i controlli dove vivi", p: "Molti sistemi sanitari europei offrono controlli o screening gratuiti, con esami e frequenze diversi a seconda dell'età e di dove vivi. Stiamo preparando guide su cosa viene offerto e su come prenotarlo, Paese per Paese, a partire da Italia e Germania.", note: "Annunceremo ogni guida nella newsletter. Iscriviti qui sotto per sapere quando è online quella del tuo Paese." },
    ctaH: "La prevenzione è una maratona, non uno sprint.",
    ctaP: "Sono tante informazioni, lo sappiamo. Ogni mercoledì prendiamo un tema, uniamo i puntini e ti diamo un prompt da provare con la tua IA.",
    cta: "Ricevila ogni settimana",
  },
  de: {
    title: "Leitfäden",
    h1: "Leitfäden",
    intro: "Kostenlose Leitfäden für die KI, die Du schon nutzt, jederzeit abrufbar. Wähl den, der zu Deiner Frage passt.",
    whenLabel: "Wann Du ihn nutzt",
    rows: [
      { key: "share", href: "/share-safely", tag: "Fang hier an", title: "Deine Gesundheitsdaten und Deine KI", desc: "Was Du weglässt und welche Einstellungen Du ausschaltest, bevor Du Gesundheitsinfos mit Deiner KI teilst.", when: "Bevor Du etwas über Deine Gesundheit einfügst oder hochlädst." },
      { key: "your-blood-test", href: "/guides/your-blood-test", title: "Deine Blutwerte", desc: "Was ein Standardbefund prüft und ein Prompt, um ihn als Ganzes zu lesen.", when: "Wenn Deine Ergebnisse da sind, oder vor einem Check-up." },
      { key: "heart", href: "/guides/heart", title: "Herz & Gefäße", desc: "Warum Dein LDL-Zielwert persönlich ist und welche Marker ein Standardbefund weglässt.", when: "Wenn Cholesterin oder Blutdruck auffällig sind oder Herzkrankheiten in der Familie liegen." },
      { key: "metabolism", href: "/guides/metabolism", title: "Stoffwechsel", desc: "Wie Dein Körper Zucker und Fett verarbeitet, oft schon Jahre vorher im Befund zu sehen.", when: "Wenn Blutzucker, Triglyceride oder Leberwerte grenzwertig oder auffällig sind." },
      { key: "habits", href: "/guides/habits", title: "Gesunde Gewohnheiten", desc: "Bewegung, Ernährung, Schlaf, Stress, Alkohol und Rauchen: was die Leitlinien abdecken und wie Du Deine KI fragst, was sie für Dich bedeuten.", when: "Wenn Du etwas für Deine Werte tun willst, oder bevor sich Deine Werte überhaupt verändern." },
      { key: "ask", href: "/ask-better", title: "Bessere Gesundheitsfragen stellen", desc: "Sieben Gewohnheiten und ein Prompt für jedes Symptom, jede Diagnose, jedes Medikament oder jeden Test.", when: "Für jede Gesundheitsfrage über Deine Blutwerte hinaus." },
    ],
    soon: { tag: "Demnächst", title: "Demnächst: Vorsorge dort, wo Du lebst", p: "Viele europäische Gesundheitssysteme bieten kostenlose Check-ups oder Früherkennungsuntersuchungen an, je nach Alter und Wohnort mit unterschiedlichen Tests und Abständen. Wir bereiten Leitfäden vor, was angeboten wird und wie Du es buchst, Land für Land, zuerst für Italien und Deutschland.", note: "Wir kündigen jeden Leitfaden im Newsletter an. Melde Dich unten an, um zu erfahren, wann Deiner online ist." },
    ctaH: "Vorsorge ist ein Marathon, kein Sprint.",
    ctaP: "Das ist viel auf einmal, wissen wir. Jeden Mittwoch nehmen wir ein Thema, ordnen es ein und geben Dir einen Prompt für Deine KI.",
    cta: "Jede Woche erhalten",
  },
};
