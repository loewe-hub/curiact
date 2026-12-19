// Visit checklist tool (Check / Bring / Close) on the approved guides. Spec: claude/visit-checklist-tool.md (8 Dec 2026).
// Built 11 Dec. Check items are taken from each guide's full prompt (the approved guides no longer have a
// separate "Did your AI cover these?" list); IT/DE are drafts for Christian's review.
// Hard rules: ticks and one date only, no text fields, nothing stored or sent.
import type { Lang } from "@/lib/i18n";

type T3 = Record<Lang, string>;
export type VisitGuide = "your-blood-test" | "heart" | "metabolism";
export const VISIT_GUIDES: VisitGuide[] = ["your-blood-test", "heart", "metabolism"];

const QUESTIONS: T3 = {
  en: "3 questions for my doctor, based on my actual values",
  it: "3 domande per il mio medico, in base ai miei valori reali",
  de: "3 Fragen für meine Ärztin oder meinen Arzt, auf Grundlage meiner tatsächlichen Werte",
};

export const CHECK_ITEMS: Record<VisitGuide, T3[]> = {
  "your-blood-test": [
    { en: "My values sorted by health area", it: "I miei valori ordinati per area di salute", de: "Meine Werte nach Gesundheitsbereichen geordnet" },
    { en: "Each value outside the range or close to a limit, with common temporary reasons", it: "Ogni valore fuori dall'intervallo o vicino a un limite, con le cause temporanee comuni", de: "Jeder Wert außerhalb des Bereichs oder nahe an einer Grenze, mit häufigen vorübergehenden Gründen" },
    { en: "Which values make more sense read together, also across areas", it: "Quali valori hanno più senso letti insieme, anche tra aree diverse", de: "Welche Werte zusammen gelesen mehr Sinn ergeben, auch über Bereiche hinweg" },
    { en: "What doctors often check that isn't on my report", it: "Cosa controllano spesso i medici che non è nel mio referto", de: "Was Ärztinnen und Ärzte oft prüfen, das nicht in meinem Befund steht" },
    { en: "Up to 3 questions to me that would change the answer", it: "Fino a 3 domande a me che cambierebbero la risposta", de: "Bis zu 3 Rückfragen an mich, die die Antwort verändern würden" },
    QUESTIONS,
  ],
  heart: [
    { en: "The values linked to heart risk, with common temporary reasons", it: "I valori legati al rischio per il cuore, con le cause temporanee comuni", de: "Die Werte, die mit dem Herzrisiko zusammenhängen, mit häufigen vorübergehenden Gründen" },
    { en: "The risk-score inputs missing from my report (blood pressure, smoking, family history), asking me for them", it: "Gli elementi del punteggio di rischio che mancano nel mio referto (pressione, fumo, storia familiare), chiedendomeli", de: "Die Angaben für den Risikoscore, die in meinem Befund fehlen (Blutdruck, Rauchen, Familiengeschichte), mit Rückfragen an mich" },
    { en: "Why my LDL target depends on my overall risk, and which guideline sets it", it: "Perché il mio obiettivo di LDL dipende dal mio rischio complessivo, e quale linea guida lo fissa", de: "Warum mein LDL-Zielwert von meinem Gesamtrisiko abhängt, und welche Leitlinie ihn festlegt" },
    { en: "Whether Lp(a) or ApoB were measured", it: "Se sono state misurate la Lp(a) o l'ApoB", de: "Ob Lp(a) oder ApoB gemessen wurden" },
    { en: "Whether an inflammation marker such as hs-CRP was measured, and when a result would be reliable (not right after a cold)", it: "Se è stato misurato un marcatore di infiammazione come la PCR-hs, e quando un risultato sarebbe affidabile (non subito dopo un raffreddore)", de: "Ob ein Entzündungsmarker wie hs-CRP gemessen wurde und wann ein Ergebnis aussagekräftig wäre (nicht direkt nach einer Erkältung)" },
    { en: "Other conditions that can raise heart risk, such as kidney disease or a past pregnancy complication", it: "Altre condizioni che possono aumentare il rischio per il cuore, come malattie renali o complicazioni in una gravidanza passata", de: "Andere Erkrankungen, die das Herzrisiko erhöhen können, etwa eine Nierenerkrankung oder Komplikationen in einer früheren Schwangerschaft" },
    QUESTIONS,
  ],
  metabolism: [
    { en: "Triglycerides, HDL, glucose, HbA1c and liver values side by side over time", it: "Trigliceridi, HDL, glicemia, HbA1c e valori del fegato a confronto nel tempo", de: "Triglyceride, HDL, Blutzucker, HbA1c und Leberwerte im zeitlichen Verlauf nebeneinander" },
    { en: "Which values are drifting, even within range, and what that could and couldn't mean", it: "Quali valori stanno cambiando, anche dentro l'intervallo, e cosa potrebbe e non potrebbe significare", de: "Welche Werte sich verschieben, auch innerhalb des Bereichs, und was das bedeuten und nicht bedeuten könnte" },
    { en: "Common temporary reasons, separate from patterns worth checking with a doctor", it: "Le cause temporanee comuni, separate dagli andamenti da verificare con un medico", de: "Häufige vorübergehende Gründe, getrennt von Mustern, die man ärztlich abklären sollte" },
    { en: "What's missing that doctors often check, such as HbA1c or waist size", it: "Cosa manca che i medici controllano spesso, come l'HbA1c o il girovita", de: "Was fehlt, das Ärztinnen und Ärzte oft prüfen, etwa HbA1c oder den Bauchumfang" },
    { en: "Whether my glucose and HbA1c agree, and whether my urine test showed sugar", it: "Se glicemia e HbA1c concordano, e se l'esame delle urine ha mostrato zucchero", de: "Ob Blutzucker und HbA1c zusammenpassen und ob der Urintest Zucker gezeigt hat" },
    QUESTIONS,
  ],
};

// The guides' "Before your visit, bring:" items, plus the AI's questions.
export const BRING_ITEMS: Record<Lang, string[]> = {
  en: ["Home blood pressure readings, if you have them", "Your older reports", "A list of your medications", "The age at which a parent or sibling had a heart attack or stroke", "Your AI's 3 questions for your doctor"],
  it: ["Le misurazioni della pressione fatte a casa, se le hai", "I tuoi referti precedenti", "L'elenco dei farmaci che prendi", "L'età in cui un genitore, un fratello o una sorella ha avuto un infarto o un ictus", "Le 3 domande per il medico suggerite dalla tua IA"],
  de: ["Blutdruckwerte von zu Hause, falls Du welche hast", "Deine älteren Befunde", "Eine Liste Deiner Medikamente", "Das Alter, in dem ein Elternteil oder Geschwister einen Herzinfarkt oder Schlaganfall hatte", "Die 3 Fragen für Deine Ärztin oder Deinen Arzt, die Deine KI vorgeschlagen hat"],
};

// Fills [topic] in the debrief prompt (/p/after-your-visit?t=<guide>).
export const VISIT_TOPIC: Record<VisitGuide, T3> = {
  "your-blood-test": { en: "my blood test results", it: "le mie analisi del sangue", de: "meine Blutuntersuchung" },
  heart: { en: "my heart risk and cholesterol", it: "il mio rischio cardiovascolare e il colesterolo", de: "mein Herz-Kreislauf-Risiko und Cholesterin" },
  metabolism: { en: "my blood sugar, blood fats and liver values", it: "glicemia, grassi nel sangue e valori del fegato", de: "meinen Blutzucker, meine Blutfette und Leberwerte" },
};

export const followPrompt = (lang: Lang, items: string[]) => {
  const list = items.map((x) => `- ${x}`).join("\n");
  if (lang === "it") return `Grazie. Non hai ancora trattato questi punti:\n${list}\nAffrontali uno per uno in parole semplici, come prima, e dimmi cosa non puoi capire da ciò che ho condiviso. Non farmi diagnosi.`;
  if (lang === "de") return `Danke. Diese Punkte hast Du noch nicht behandelt:\n${list}\nGeh sie bitte einzeln in einfachen Worten durch, so wie vorher, und sag mir, was Du aus dem, was ich geteilt habe, nicht ablesen kannst. Stell keine Diagnose.`;
  return `Thanks. You haven't covered these yet:\n${list}\nPlease go through each in plain words, the same way as before, and tell me what you can't tell from what I've shared. Don't diagnose me.`;
};

export const VISIT_UI: Record<Lang, {
  h: string; intro: string;
  checkH: string; checkIntro: string; checkSelf: string; followIntro: string; allDone: string;
  bringH: string; bringIntro: string; makeCard: string; cardTitle: string; cardBring: string; cardRaise: string; cardQuestions: string; cardCorrect: string; cardFooter: string;
  print: string; copied: string; copy: string;
  closeH: string; closeTicks: [string, string, string]; date: string; alarm: string; addCal: string;
  icsTitle: string; icsDesc: string; debrief: string; keep: string; cta: string;
}> = {
  en: {
    h: "Your visit, step by step",
    intro: "Three short steps after your AI has answered. Nothing you tick here leaves your browser, and nothing is stored.",
    checkH: "1. Check: did your AI cover these?",
    checkIntro: "Tick what came up. Anything left unticked goes into a follow-up prompt below.",
    checkSelf: "Have you asked your AI to check its answer?",
    followIntro: "Follow-up for what's missing, in the same chat:",
    allDone: "All covered. Next: take it to your doctor.",
    bringH: "2. Bring: your visit card",
    bringIntro: "A short card for the appointment, with what to bring and the topics still open.",
    makeCard: "Make my visit card",
    cardTitle: "My visit card",
    cardBring: "Bring",
    cardRaise: "Topics to ask about",
    cardQuestions: "Questions",
    cardCorrect: "This was prepared with an AI and may be wrong. Please correct me.",
    cardFooter: "Made with Curiact · curiact.com · Educational only, decide with your doctor.",
    print: "Print",
    copied: "Copied",
    copy: "Copy",
    closeH: "3. Close: after the visit",
    closeTicks: ["I asked my questions", "We agreed on a next step", "We set a recheck date"],
    date: "Recheck date",
    alarm: "Remind me 7 days before",
    addCal: "Add to calendar",
    icsTitle: "Recheck with my doctor (Curiact reminder)",
    icsDesc: "Plan it with your doctor. Guide:",
    debrief: "Make sense of the visit with your AI →",
    keep: "Keep going, one topic a week.",
    cta: "Get it weekly",
  },
  it: {
    h: "La tua visita, passo per passo",
    intro: "Tre brevi passi dopo la risposta della tua IA. Nulla di ciò che spunti qui lascia il tuo browser, e nulla viene salvato.",
    checkH: "1. Verifica: la tua IA ha trattato questi punti?",
    checkIntro: "Spunta ciò che è emerso. Ciò che resta senza spunta finisce in un prompt di approfondimento qui sotto.",
    checkSelf: "Hai chiesto alla tua IA di verificare la risposta?",
    followIntro: "Approfondimento per ciò che manca, nella stessa chat:",
    allDone: "Tutto trattato. Prossimo passo: portalo al tuo medico.",
    bringH: "2. Porta con te: la tua scheda per la visita",
    bringIntro: "Una breve scheda per l'appuntamento, con cosa portare e i temi ancora aperti.",
    makeCard: "Crea la mia scheda per la visita",
    cardTitle: "La mia scheda per la visita",
    cardBring: "Da portare",
    cardRaise: "Temi da chiedere",
    cardQuestions: "Domande",
    cardCorrect: "Ho preparato questi appunti con l'aiuto di un'IA: potrebbero contenere errori. La prego di correggermi.",
    cardFooter: "Creata con Curiact · curiact.com · Solo a scopo informativo, decidi con il tuo medico.",
    print: "Stampa",
    copied: "Copiato",
    copy: "Copia",
    closeH: "3. Chiudi: dopo la visita",
    closeTicks: ["Ho fatto le mie domande", "Abbiamo concordato il prossimo passo", "Abbiamo fissato una data per ricontrollare"],
    date: "Data del prossimo controllo",
    alarm: "Ricordamelo 7 giorni prima",
    addCal: "Aggiungi al calendario",
    icsTitle: "Controllo dal mio medico (promemoria Curiact)",
    icsDesc: "Pianificalo con il tuo medico. Guida:",
    debrief: "Rileggi la visita con la tua IA →",
    keep: "Continua così, un tema a settimana.",
    cta: "Ricevila ogni settimana",
  },
  de: {
    h: "Dein Termin, Schritt für Schritt",
    intro: "Drei kurze Schritte, nachdem Deine KI geantwortet hat. Nichts, was Du hier abhakst, verlässt Deinen Browser, und nichts wird gespeichert.",
    checkH: "1. Prüfen: Hat Deine KI das abgedeckt?",
    checkIntro: "Hake ab, was vorkam. Was offen bleibt, landet unten in einem Folge-Prompt.",
    checkSelf: "Hast Du Deine KI gebeten, ihre Antwort zu prüfen?",
    followIntro: "Folge-Prompt für das, was fehlt, im selben Chat:",
    allDone: "Alles abgedeckt. Nächster Schritt: zum Termin mitnehmen.",
    bringH: "2. Mitbringen: Deine Terminkarte",
    bringIntro: "Eine kurze Karte für den Termin, mit dem, was Du mitbringen solltest, und den offenen Themen.",
    makeCard: "Meine Terminkarte erstellen",
    cardTitle: "Meine Terminkarte",
    cardBring: "Mitbringen",
    cardRaise: "Themen zum Nachfragen",
    cardQuestions: "Fragen",
    cardCorrect: "Ich habe diese Notizen mithilfe einer KI vorbereitet; sie können Fehler enthalten. Bitte korrigieren Sie mich.",
    cardFooter: "Erstellt mit Curiact · curiact.com · Nur zur Information, entscheide gemeinsam mit Deiner Ärztin oder Deinem Arzt.",
    print: "Drucken",
    copied: "Kopiert",
    copy: "Kopieren",
    closeH: "3. Abschließen: nach dem Termin",
    closeTicks: ["Ich habe meine Fragen gestellt", "Wir haben einen nächsten Schritt vereinbart", "Wir haben einen Termin zur Kontrolle festgelegt"],
    date: "Datum der Kontrolle",
    alarm: "7 Tage vorher erinnern",
    addCal: "Zum Kalender hinzufügen",
    icsTitle: "Kontrolle bei meiner Ärztin oder meinem Arzt (Curiact-Erinnerung)",
    icsDesc: "Plane es mit Deiner Ärztin oder Deinem Arzt. Leitfaden:",
    debrief: "Den Termin mit Deiner KI nachbereiten →",
    keep: "Bleib dran, ein Thema pro Woche.",
    cta: "Jede Woche erhalten",
  },
};
