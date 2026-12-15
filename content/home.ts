import type { Lang } from "@/lib/i18n";

// Landing v2 copy (warm palette, Curious → Act → Curiact hero). EN is the master; IT and DE are drafts awaiting native review.
// The hero animation stays in English in every language: it spells the brand name.

export type HomeCopy = {
  nav: { how: string; topics: string; map: string; cta: string; learn: string };
  heroSub: string;
  cta: string;
  ctaSecondary: string;
  reassurance: string;
  triad: { k: string; h: string; alt: string }[];
  chatH: string;
  chatP: string;
  bubbleUser: string;
  bubbleAi: string;
  checkTitle: string;
  checks: string[];
  statement: [string, string, string]; // before · highlighted word · after
  topicsH: string;
  tiles: { tag: string; title: string; kind: "guide" | "inside" | "soon" }[];
  weeklyH: string;
  weeklyP: string;
  weeklyCta: string;
  whyEyebrow: string;
  whyH: string;
  stats: { n: string; text: string; src: string; href: string }[];
  whyLine: string;
  isH: string;
  is: string[];
  notH: string;
  not: string[];
  principlesH: string;
  principles: { h: string; p: string }[];
  howWeWriteH: string;
  howWeWrite: string;
  freeH: string;
  freeP: string;
};

export const home: Record<Lang, HomeCopy> = {
  en: {
    nav: { how: "How it works", topics: "Topics", map: "The map", cta: "Get it weekly", learn: "Guides" },
    heroSub: "Be curious about your health. Then act on it, with your doctor.",
    cta: "Start with one question",
    ctaSecondary: "How it works",
    reassurance: "Free · Works with any AI · We never see your results",
    triad: [
      { k: "Curious", h: "Ask what you didn't know to ask.", alt: "A woman reads her blood test results at the kitchen table with a cup of coffee." },
      { k: "Act", h: "Walk in with your top three questions.", alt: "The same woman in a waiting room, looking over her prepared questions in a notebook." },
      { k: "Decide", h: "Together with your doctor. It's your call.", alt: "The woman and her doctor smiling together at a desk, agreeing on next steps." },
    ],
    chatH: "Your AI. Better questions.",
    chatP: "One prompt starts the conversation. A short checklist shows what your AI didn't bring up.",
    bubbleUser: "I just got my cholesterol results. Ask me what you need to know first, one question at a time. Don't diagnose me.",
    bubbleAi: "Happy to help you prepare. First: has anyone in your family had a heart attack or stroke at a young age?",
    checkTitle: "Did your AI cover these?",
    checks: ["Lp(a): ever measured?", "How your body handles sugar", "Blood pressure in the picture"],
    statement: ["\"Normal\" on your lab report is ", "not", " your target."],
    topicsH: "Start where you are",
    tiles: [
      { tag: "Free guide", title: "Cholesterol", kind: "guide" },
      { tag: "In the guide", title: "Blood pressure", kind: "inside" },
      { tag: "In the guide", title: "Blood sugar", kind: "inside" },
      { tag: "Coming soon", title: "Your wearable + your AI", kind: "soon" },
    ],
    weeklyH: "Stay curious.",
    weeklyP: "One topic a week, a few prompts to try, and one small thing to do.",
    weeklyCta: "Get the weekly prompts",
    whyEyebrow: "Why Curiact",
    whyH: "Asking AI is how people learn about their health now.",
    stats: [
      { n: "300M+", text: "people ask ChatGPT about their health every week.", src: "OpenAI, 2026", href: "https://openai.com/index/health-in-chatgpt/" },
      { n: "95% vs 35%", text: "AI alone found the right condition in 95% of test cases. People using the same AI: fewer than 35%. The gap is the questions.", src: "Oxford, Nature Medicine 2026", href: "https://pubmed.ncbi.nlm.nih.gov/41663592/" },
      { n: "1 in 3", text: "US adults now use AI for health information, double the year before.", src: "Rock Health, 2026", href: "https://rockhealth.com/rock-weekly/one-in-three-consumers-is-using-ai-for-health-questions/" },
    ],
    whyLine: "We don't replace your AI or your doctor. We help you ask well, so you understand more and decide together.",
    isH: "What we are",
    is: ["Guides and questions for the AI you already use", "Built around real moments, like your blood test", "Based on current guidelines, made in Europe"],
    notH: "What we're not",
    not: ["An app that reads your results", "A doctor or a diagnosis", "A place that stores your health data"],
    principlesH: "Our principles",
    principles: [
      { h: "Science first", p: "We start from medical guidelines, not opinions." },
      { h: "AI is a tool", p: "It gives you context and helps you learn. It can also make mistakes; our guides and prompts are built to reduce them." },
      { h: "Decisions with your doctor", p: "Medical decisions belong with you and your doctor or healthcare provider. Always." },
      { h: "Your data stays yours", p: "Leave out your name, ID numbers and patient ID when you share results with your AI. We never see your results." },
    ],
    howWeWriteH: "How we write",
    howWeWrite: "Every guide and issue starts from medical guidelines and public health bodies, such as the European Society of Cardiology, the WHO and national health institutes. Each fact has to hold up in two independent sources; anything less becomes a question for your AI, not a claim.",
    freeH: "Why is it free?",
    freeP: "The guides and the weekly prompts are free. We will never sell your personal data.",
  },
  it: {
    nav: { how: "Come funziona", topics: "Temi", map: "La mappa", cta: "Iscriviti", learn: "Guide" },
    heroSub: "Sii curioso della tua salute. Poi agisci, insieme al tuo medico.",
    cta: "Inizia con una domanda",
    ctaSecondary: "Come funziona",
    reassurance: "Gratis · Funziona con qualsiasi IA · Non vediamo mai i tuoi risultati",
    triad: [
      { k: "Curioso", h: "Chiedi quello che non sapevi di dover chiedere.", alt: "Una donna legge le sue analisi del sangue al tavolo della cucina davanti a un caffè." },
      { k: "Agisci", h: "Vai dal medico con le tue tre domande principali.", alt: "La stessa donna in sala d'attesa rilegge le domande preparate sul suo taccuino." },
      { k: "Decidi", h: "Insieme al tuo medico. La scelta è tua.", alt: "La donna e la sua dottoressa sorridono alla scrivania e concordano i prossimi passi." },
    ],
    chatH: "La tua IA. Domande migliori.",
    chatP: "Un prompt avvia la conversazione. Una breve checklist mostra cosa la tua IA non ha toccato.",
    bubbleUser: "Ho appena ricevuto le analisi del colesterolo. Chiedimi prima ciò che ti serve, una domanda alla volta. Non farmi diagnosi.",
    bubbleAi: "Volentieri ti aiuto a prepararti. Prima domanda: qualcuno in famiglia ha avuto un infarto o un ictus in giovane età?",
    checkTitle: "La tua IA ha toccato questi punti?",
    checks: ["Lp(a): mai misurata?", "Come il corpo gestisce gli zuccheri", "La pressione nel quadro"],
    statement: ["\"Normale\" sul referto ", "non", " è il tuo obiettivo."],
    topicsH: "Parti da dove sei",
    tiles: [
      { tag: "Guida gratuita", title: "Colesterolo", kind: "guide" },
      { tag: "Nella guida", title: "Pressione", kind: "inside" },
      { tag: "Nella guida", title: "Zuccheri nel sangue", kind: "inside" },
      { tag: "In arrivo", title: "Il tuo wearable + la tua IA", kind: "soon" },
    ],
    weeklyH: "Resta curioso.",
    weeklyP: "Un tema a settimana, qualche prompt da provare e una piccola cosa da fare.",
    weeklyCta: "Ricevi i prompt settimanali",
    whyEyebrow: "Perché Curiact",
    whyH: "Chiedere all'IA è il nuovo modo di informarsi sulla salute.",
    stats: [
      { n: "+300 mln", text: "di persone ogni settimana fanno domande sulla salute a ChatGPT.", src: "OpenAI, 2026", href: "https://openai.com/index/health-in-chatgpt/" },
      { n: "95% vs 35%", text: "Da sola, l'IA ha trovato la condizione giusta nel 95% dei casi di prova. Le persone che usavano la stessa IA: meno del 35%. La differenza sta nelle domande.", src: "Oxford, Nature Medicine 2026", href: "https://pubmed.ncbi.nlm.nih.gov/41663592/" },
      { n: "73%", text: "degli italiani tra 18 e 34 anni usa già l'IA come prima fonte per la salute.", src: "Salute Artificiale, 2026", href: "https://www.avvenire.it/vita-e-cura/salute-il-942-degli-italiani-chiede-a-google-o-allia_104031" },
    ],
    whyLine: "Non sostituiamo la tua IA né il tuo medico. Ti aiutiamo a chiedere bene, per capire di più e decidere insieme.",
    isH: "Cosa siamo",
    is: ["Guide e domande per l'IA che già usi", "Pensate per momenti reali, come le tue analisi del sangue", "Basate sulle linee guida attuali, fatte in Europa"],
    notH: "Cosa non siamo",
    not: ["Un'app che legge i tuoi risultati", "Un medico o una diagnosi", "Un archivio per i tuoi dati sanitari"],
    principlesH: "I nostri principi",
    principles: [
      { h: "Prima la scienza", p: "Partiamo dalle linee guida mediche, non dalle opinioni." },
      { h: "L'IA è uno strumento", p: "Ti aiuta a inquadrare i tuoi valori e a imparare. Può anche sbagliare; le nostre guide e i nostri prompt sono pensati per ridurre gli errori." },
      { h: "Decisioni con il tuo medico", p: "Le decisioni mediche spettano a te e al tuo medico o professionista sanitario. Sempre." },
      { h: "I tuoi dati restano tuoi", p: "Togli nome, codice fiscale e numeri identificativi quando condividi i risultati con la tua IA. Noi non vediamo mai i tuoi risultati." },
    ],
    howWeWriteH: "Come scriviamo",
    howWeWrite: "Ogni guida e ogni uscita della newsletter parte dalle linee guida mediche e dagli enti di sanità pubblica, come la Società Europea di Cardiologia, l'OMS e gli istituti nazionali di sanità. Ogni dato deve trovare conferma in almeno due fonti indipendenti; se non è così, diventa una domanda per la tua IA, non un'affermazione.",
    freeH: "Perché è gratis?",
    freeP: "Le guide e i prompt settimanali sono gratuiti. Non venderemo mai i tuoi dati personali.",
  },
  de: {
    nav: { how: "So funktioniert's", topics: "Themen", map: "Die Karte", cta: "Abonnieren", learn: "Leitfäden" },
    heroSub: "Sei neugierig auf Deine Gesundheit. Dann handle, gemeinsam mit Deiner Ärztin oder Deinem Arzt.",
    cta: "Mit einer Frage starten",
    ctaSecondary: "So funktioniert's",
    reassurance: "Kostenlos · Mit jeder KI · Wir sehen Deine Werte nie",
    triad: [
      { k: "Neugierig", h: "Frag, was Du nicht zu fragen wusstest.", alt: "Eine Frau liest am Küchentisch mit einer Tasse Kaffee ihre Blutwerte." },
      { k: "Handeln", h: "Geh mit Deinen drei wichtigsten Fragen zum Arzt.", alt: "Dieselbe Frau im Wartezimmer geht ihre vorbereiteten Fragen im Notizbuch durch." },
      { k: "Entscheiden", h: "Gemeinsam mit Deiner Ärztin oder Deinem Arzt. Du entscheidest.", alt: "Die Frau und ihre Ärztin lächeln am Schreibtisch und einigen sich auf die nächsten Schritte." },
    ],
    chatH: "Deine KI. Bessere Fragen.",
    chatP: "Ein Prompt startet das Gespräch. Eine kurze Checkliste zeigt, was Deine KI nicht angesprochen hat.",
    bubbleUser: "Ich habe gerade meine Cholesterinwerte bekommen. Frag mich zuerst, was Du wissen musst, eine Frage nach der anderen. Keine Diagnose.",
    bubbleAi: "Gern helfe ich Dir bei der Vorbereitung. Zuerst: Hatte jemand in Deiner Familie früh einen Herzinfarkt oder Schlaganfall?",
    checkTitle: "Hat Deine KI das angesprochen?",
    checks: ["Lp(a): je gemessen?", "Wie Dein Körper mit Zucker umgeht", "Blutdruck im Gesamtbild"],
    statement: ["\"Normal\" auf dem Befund ist ", "nicht", " Dein Zielwert."],
    topicsH: "Fang da an, wo Du stehst",
    tiles: [
      { tag: "Kostenloser Leitfaden", title: "Cholesterin", kind: "guide" },
      { tag: "Im Leitfaden", title: "Blutdruck", kind: "inside" },
      { tag: "Im Leitfaden", title: "Blutzucker", kind: "inside" },
      { tag: "Bald", title: "Dein Wearable + Deine KI", kind: "soon" },
    ],
    weeklyH: "Bleib neugierig.",
    weeklyP: "Ein Thema pro Woche, ein paar Prompts zum Ausprobieren und eine kleine Sache zum Tun.",
    weeklyCta: "Wöchentliche Prompts erhalten",
    whyEyebrow: "Warum Curiact",
    whyH: "KI fragen ist heute der Weg, sich über Gesundheit zu informieren.",
    stats: [
      { n: "300 Mio.+", text: "Menschen stellen ChatGPT jede Woche Gesundheitsfragen.", src: "OpenAI, 2026", href: "https://openai.com/index/health-in-chatgpt/" },
      { n: "95 % vs. 35 %", text: "Allein fand die KI in 95 % der Testfälle die richtige Erkrankung. Menschen mit derselben KI: unter 35 %. Der Unterschied liegt in den Fragen.", src: "Oxford, Nature Medicine 2026", href: "https://pubmed.ncbi.nlm.nih.gov/41663592/" },
      { n: "7 von 10", text: "Deutschen, die online zu Gesundheit recherchieren, fragen bereits einen KI-Chatbot.", src: "Bitkom, 2026", href: "https://www.bitkom.org/Presse/Presseinformation/8-von-10-suchen-Krankheit-Beschwerden-Rat-im-Netz" },
    ],
    whyLine: "Wir ersetzen weder Deine KI noch Deinen Arzt. Wir helfen Dir, gut zu fragen, damit Du mehr verstehst und gemeinsam entscheidest.",
    isH: "Was wir sind",
    is: ["Leitfäden und Fragen für die KI, die Du schon nutzt", "Gebaut für echte Momente, wie Deine Blutuntersuchung", "Auf Basis aktueller Leitlinien, gemacht in Europa"],
    notH: "Was wir nicht sind",
    not: ["Eine App, die Deine Werte liest", "Ein Arzt oder eine Diagnose", "Ein Speicher für Deine Gesundheitsdaten"],
    principlesH: "Unsere Prinzipien",
    principles: [
      { h: "Wissenschaft zuerst", p: "Wir gehen von medizinischen Leitlinien aus, nicht von Meinungen." },
      { h: "KI ist ein Werkzeug", p: "Sie hilft Dir, Deine Werte einzuordnen und dazuzulernen. Sie kann auch Fehler machen; unsere Leitfäden und Prompts sind darauf ausgelegt, sie zu verringern." },
      { h: "Entscheidungen mit Deiner Ärztin oder Deinem Arzt", p: "Medizinische Entscheidungen triffst Du gemeinsam mit Deiner Ärztin oder Deinem Arzt. Immer." },
      { h: "Deine Daten bleiben Deine", p: "Lass Namen, Ausweis- und Versichertennummern und Patienten-ID weg, wenn Du Ergebnisse mit Deiner KI teilst. Wir sehen Deine Ergebnisse nie." },
    ],
    howWeWriteH: "Wie wir schreiben",
    howWeWrite: "Jeder Leitfaden und jede Ausgabe beginnt bei medizinischen Leitlinien und Gesundheitsbehörden, etwa der Europäischen Gesellschaft für Kardiologie, der WHO und nationalen Gesundheitsinstituten. Jede Aussage muss sich in mindestens zwei unabhängigen Quellen bestätigen lassen; sonst wird sie zur Frage an Deine KI, nicht zur Behauptung.",
    freeH: "Warum ist das kostenlos?",
    freeP: "Die Leitfäden und die wöchentlichen Prompts sind kostenlos. Wir werden Deine persönlichen Daten niemals verkaufen.",
  },
};
