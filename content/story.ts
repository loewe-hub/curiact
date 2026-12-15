import type { Lang } from "@/lib/i18n";

// Landing story (22 Nov 2026): behaviour → gap → same AI, different conversation → how → decide.
// Side-by-side excerpts are real ChatGPT answers (left: November 2026; right: rerun of the Heart guide prompt, 8 Dec 2026), shortened. IT/DE show them translated and say so.

type Bubble = { who: "you" | "ai"; text: string };
type Side = { tag: string; title: string; bubbles: Bubble[]; note: string; outcomeLabel: string; outcome: string[] };

type Preview = { label: string; meta: string; subject: string; body: string; actionH: string; action: string; button: string };

export type StoryCopy = {
  heroLabel: string;
  heroLine: string;
  heroSub: string;
  heroResults: string;
  stepsLabel: string;
  steps: { h: string; p: string }[];
  preview: Preview;
  youEyebrow: string;
  youH: string;
  youStat: string;
  youStatText: string;
  youP: string;
  // Second paragraph with two links (3 Dec 2026): [before, share-guide link text, middle, ask-guide link text, after]
  youRisk: [string, string, string, string, string];
  youSrc: string;
  gapEyebrow: string;
  gapH: string;
  gapA: string;
  gapAText: string;
  gapB: string;
  gapBText: string;
  gapP: string;
  gapSrc: string;
  sbsEyebrow: string;
  sbsH: string;
  sbsP: string;
  a: Side;
  b: Side;
  sbsNote: string;
  sbsTry: string;
  comingH: string;
  comingP: string; // landing v2 (8 Dec 2026)
  exampleH: string;
  exampleMore: string;
  coming: string[];
  howEyebrow: string;
  howH: string;
  decideEyebrow: string;
  decideH: string;
  decideP: string;
  decideSrc: string;
  actH: string;
  actP: string;
  actCta: string;
  notEmergency: string;
  pillarsEyebrow: string;
  pillarsH: string;
  pillars: { h: string; p: string; tag: string; cta?: string; link?: "signup" | "weekly" | "share" | "learn" | "ask" }[];
};

const OX = "https://pubmed.ncbi.nlm.nih.gov/41663592/";
export const SOURCES = { openai: "https://openai.com/index/health-in-chatgpt/", oxford: OX };

export const story: Record<Lang, StoryCopy> = {
  en: {
    heroLabel: "Free weekly newsletter on preventive health",
    heroLine: "Use your AI to have a real say in your health decisions.",
    heroSub: "The warning signs often show up years before anything goes wrong. Every Wednesday: 1 prevention topic and 1 prompt to apply to your own situation, with or without test results.",
    heroResults: "Got results already? Open the free guide →",
    stepsLabel: "How it works",
    steps: [
      { h: "Pick your topic", p: "A topic from the newsletter, a guide, or your own results." },
      { h: "Copy our prompt into your AI", p: "ChatGPT, Claude, Gemini: the one you already use." },
      { h: "Answer your AI's questions", p: "Our prompt has it ask about your age, family and habits first, with or without test results." },
      { h: "Take what you learned to your doctor", p: "With the questions worth asking. Then decide together." },
    ],
    preview: {
      label: "What lands in your inbox",
      meta: "Curiact · Wednesday",
      subject: "Thirty values, and nobody joins the dots",
      body: "Imagine Marco, 47. His blood test results arrive as a PDF. Thirty lines of abbreviations: AST, ALT, HDL, GGT. A number next to each, a range next to that. Nothing in bold.",
      actionH: "One thing to do this week",
      action: "Ask your AI to sort your values by health area, explain anything near or outside the range […] and end with 3 questions for your doctor.",
      button: "Copy the full prompt and open your AI →",
    },
    youEyebrow: "You already do this",
    youH: "Asked your AI about a rash, a blood value or a medication? You're not alone.",
    youStat: "300M+",
    youStatText: "people ask ChatGPT about their health every week.",
    youP: "It's the new way to learn about your health: fast, always there, and easy to ask.",
    youRisk: ["But AI makes mistakes, and its answer is only as good as your question. We help you ", "share your health information more safely", " and ", "ask questions that lead to useful answers", ", so you walk into your doctor's appointment informed."],
    youSrc: "OpenAI, 2026",
    gapEyebrow: "But the answer depends on the question",
    gapH: "The AI often knows. The conversation is the gap.",
    gapA: "95%",
    gapAText: "AI alone found the right condition in test cases.",
    gapB: "< 35%",
    gapBText: "People using the same AI got there.",
    gapP: "Why it matters: in an Oxford study, the AI on its own usually found the right answer, but people using the same AI got there far less often. Not because the AI didn't know, but because people didn't know what to tell it or what to ask.",
    gapSrc: "University of Oxford, Nature Medicine 2026",
    sbsEyebrow: "Same AI. Same number.",
    sbsH: "A different conversation.",
    sbsP: "Two real ChatGPT answers to the same result: LDL cholesterol of 170 mg/dL.",
    a: {
      tag: "On your own",
      title: "Starts with advice",
      bubbles: [
        { who: "you", text: "My LDL is 170. What should I do?" },
        { who: "ai", text: "An LDL cholesterol level of 170 mg/dL is high… Reduce butter, cream, fatty cheese… Aim for at least 150 minutes of exercise per week." },
        { who: "ai", text: "Should you take a statin? Possibly, yes." },
      ],
      note: "Only at the end does it ask your age, blood pressure or family history.",
      outcomeLabel: "You leave with",
      outcome: ["A to-do list", "A statin question"],
    },
    b: {
      tag: "With Curiact",
      title: "Starts with you",
      bubbles: [
        { who: "you", text: "Here is my blood test: LDL 170 mg/dL, total cholesterol 244, HDL 52, triglycerides 110, fasting. I'm male, in my mid 30s. […] Tell me which inputs to a cardiovascular risk score are missing and ask me for them. […] End with the 3 questions most worth asking my doctor. Don't diagnose me." },
        { who: "ai", text: "At your age, these results do not tell us your actual cardiovascular risk on their own, but your LDL deserves attention." },
        { who: "ai", text: "LDL of 170 at 35 should not be dismissed simply because you are young and otherwise healthy. The important question is whether this represents an inherited tendency or another identifiable cause." },
      ],
      note: "It asked about blood pressure, smoking, family and other conditions, and checked the current European guideline.",
      outcomeLabel: "You leave with",
      outcome: ["3 questions for your doctor, incl. inherited causes", "Tests to ask about, incl. Lp(a) and ApoB", "What could explain the LDL"],
    },
    sbsNote: "ChatGPT, December 2026. Example values; prompts and answers shortened. Your answers will differ.",
    sbsTry: "Try this prompt with your own results →",
    comingH: "Coming up on Wednesdays",
    comingP: "A bite-sized email that explains one prevention topic, connects it to the bigger picture, and gives you a prompt to apply it to yourself.",
    exampleH: "Example topics",
    exampleMore: "…and a new one every week",
    coming: ["Your blood test isn't a story", "Your heart has more than one number", "LDL, HDL and ApoB: particles, not good and bad", "Lp(a): the inherited one nobody tests"],
    howEyebrow: "How Curiact closes the gap",
    howH: "Curious, prepared, decided together.",
    decideEyebrow: "Then: decide with your doctor",
    decideH: "AI is good at explaining. Deciding is different.",
    decideP: "Sharing safely, asking well and learning all lead to one place: a better conversation with your doctor. So use your AI to be informed, and make the decisions together.",
    actH: "Curious? Act.",
    actP: "Prevention is a marathon, not a sprint. Every Wednesday: one topic, the dots connected, and one prompt to try with your AI. Free, unsubscribe anytime.",
    actCta: "Get it weekly",
    decideSrc: "University of Oxford, Nature Medicine 2026",
    notEmergency: "For new symptoms or emergencies: see a doctor or call 112",
    pillarsEyebrow: "What you get",
    pillarsH: "One prevention topic a week. Open guides any time.",
    pillars: [
      { h: "Guides by health area", p: "Starting with your blood test: your values in plain words, a prompt for your AI and questions for your doctor.", tag: "Read now · no sign-up", cta: "Explore the guides", link: "learn" },
    ],
  },
  it: {
    heroLabel: "Newsletter settimanale gratuita sulla prevenzione",
    heroLine: "Usa la tua IA per avere voce in capitolo nelle scelte sulla tua salute.",
    heroSub: "I primi segnali spesso arrivano anni prima che qualcosa vada storto. Ogni mercoledì: un tema di prevenzione e un prompt da applicare alla tua situazione, con o senza analisi.",
    heroResults: "Hai già le analisi? Apri la guida gratuita →",
    stepsLabel: "Come funziona",
    steps: [
      { h: "Scegli il tuo tema", p: "Un tema della newsletter, una guida o i tuoi risultati." },
      { h: "Copia il nostro prompt nella tua IA", p: "ChatGPT, Claude, Gemini: quella che usi già." },
      { h: "Rispondi alle domande della tua IA", p: "Con il nostro prompt è lei a chiederti prima età, familiarità e abitudini, con o senza analisi." },
      { h: "Porta al medico quello che hai imparato", p: "Con le domande che contano. Poi decidete insieme." },
    ],
    preview: {
      label: "Cosa ti arriva nella casella di posta",
      meta: "Curiact · mercoledì",
      subject: "Trenta valori, e nessuno unisce i puntini",
      body: "Immagina Marco, 47 anni. Le sue analisi arrivano in PDF. Trenta righe di sigle: AST, ALT, HDL, GGT. Un numero accanto a ciascuna, un intervallo accanto al numero. Niente in grassetto.",
      actionH: "Una cosa da fare questa settimana",
      action: "Chiedi alla tua IA di ordinare i valori per area, spiegare quelli vicini o fuori dall'intervallo […] e chiudere con 3 domande per il medico.",
      button: "Copia il prompt completo e apri la tua IA →",
    },
    youEyebrow: "Lo fai già",
    youH: "Hai mai chiesto alla tua IA qualcosa su un'irritazione della pelle, un valore delle analisi o un farmaco? Non sei l'unico.",
    youStat: "+300 mln",
    youStatText: "di persone ogni settimana fanno domande sulla salute a ChatGPT.",
    youP: "È il nuovo modo di informarsi sulla salute: veloce, sempre disponibile, e basta una domanda.",
    youRisk: ["Ma l'IA sbaglia, e la risposta vale quanto la domanda. Ti aiutiamo a ", "condividere i tuoi dati sanitari in modo più sicuro", " e a ", "fare domande che portano a risposte utili", ", così arrivi dal medico informato."],
    youSrc: "OpenAI, 2026",
    gapEyebrow: "Ma la risposta dipende dalla domanda",
    gapH: "L'IA spesso sa. Il problema è la conversazione.",
    gapA: "95%",
    gapAText: "Da sola, l'IA ha trovato la condizione giusta nei casi di prova.",
    gapB: "< 35%",
    gapBText: "Le persone che usavano la stessa IA ci sono arrivate.",
    gapP: "Perché conta: in uno studio di Oxford, l'IA da sola trovava quasi sempre la risposta giusta, ma le persone che usavano la stessa IA ci arrivavano molto più di rado. Non perché l'IA non sapesse, ma perché le persone non sapevano cosa dirle o cosa chiedere.",
    gapSrc: "Università di Oxford, Nature Medicine 2026",
    sbsEyebrow: "Stessa IA. Stesso valore.",
    sbsH: "Una conversazione diversa.",
    sbsP: "Due risposte reali di ChatGPT sullo stesso risultato: colesterolo LDL a 170 mg/dL.",
    a: {
      tag: "Senza guida",
      title: "Parte dai consigli",
      bubbles: [
        { who: "you", text: "Il mio LDL è 170. Cosa devo fare?" },
        { who: "ai", text: "Un LDL di 170 mg/dL è alto… Riduci burro, panna, formaggi grassi… Punta ad almeno 150 minuti di attività a settimana." },
        { who: "ai", text: "Dovresti prendere una statina? Forse sì." },
      ],
      note: "Solo alla fine chiede età, pressione o familiarità.",
      outcomeLabel: "Ne esci con",
      outcome: ["Una lista di cose da fare", "Una domanda sulle statine"],
    },
    b: {
      tag: "Con Curiact",
      title: "Parte da te",
      bubbles: [
        { who: "you", text: "Ecco le mie analisi: LDL 170 mg/dL, colesterolo totale 244, HDL 52, trigliceridi 110, a digiuno. Sono un uomo di circa 35 anni. […] Dimmi quali dati di un punteggio di rischio cardiovascolare mancano e chiedimeli. […] Chiudi con le 3 domande più utili da fare al mio medico. Non farmi diagnosi." },
        { who: "ai", text: "Alla tua età questi risultati da soli non dicono quale sia il tuo rischio cardiovascolare reale, ma il tuo LDL merita attenzione." },
        { who: "ai", text: "Un LDL di 170 a 35 anni non va liquidato solo perché sei giovane e per il resto in salute. La domanda importante è se si tratti di una tendenza ereditaria o di un'altra causa identificabile." },
      ],
      note: "Ha chiesto di pressione, fumo, familiarità e altre condizioni, e ha controllato la linea guida europea attuale.",
      outcomeLabel: "Ne esci con",
      outcome: ["3 domande per il medico, tra cui le cause ereditarie", "Esami da chiedere, tra cui Lp(a) e ApoB", "Cosa potrebbe spiegare l'LDL"],
    },
    sbsNote: "ChatGPT, dicembre 2026. Valori di esempio; prompt e risposte abbreviati e tradotti. Le risposte della tua IA saranno diverse.",
    sbsTry: "Prova questo prompt con i tuoi risultati →",
    comingH: "Nei prossimi mercoledì",
    comingP: "Una breve email che spiega un tema di prevenzione, lo collega al quadro generale e ti dà un prompt per applicarlo al tuo caso.",
    exampleH: "Esempi di temi",
    exampleMore: "…e uno nuovo ogni settimana",
    coming: ["Le tue analisi non raccontano una storia", "Il tuo cuore ha più di un numero", "LDL, HDL e ApoB: particelle, non buono e cattivo", "Lp(a): la particella ereditaria che nessuno misura"],
    howEyebrow: "Come Curiact colma il divario",
    howH: "Curioso, preparato, si decide insieme.",
    decideEyebrow: "Poi: decidi con il tuo medico",
    decideH: "L'IA è brava a spiegare. Decidere è un'altra cosa.",
    decideP: "Condividere in sicurezza, fare le domande giuste e continuare a imparare portano allo stesso punto: una conversazione migliore con il tuo medico. Usa la tua IA per informarti, e decidi insieme al tuo medico.",
    actH: "Curious? Act.",
    actP: "La prevenzione è una maratona, non uno sprint. Ogni mercoledì prendiamo un tema, uniamo i puntini e ti diamo un prompt da provare con la tua IA. Gratis. Ti disiscrivi quando vuoi.",
    actCta: "Ricevila ogni settimana",
    decideSrc: "Università di Oxford, Nature Medicine 2026",
    notEmergency: "Per sintomi nuovi o emergenze: rivolgiti a un medico o chiama il 112",
    pillarsEyebrow: "Cosa trovi qui",
    pillarsH: "Un tema di prevenzione a settimana. Guide gratuite, sempre consultabili.",
    pillars: [
      { h: "Guide per area di salute", p: "A partire dalle tue analisi: i tuoi valori in parole semplici, un prompt per la tua IA e domande per il medico.", tag: "Leggi ora · senza iscrizione", cta: "Esplora le guide", link: "learn" },
    ],
  },
  de: {
    heroLabel: "Kostenloser wöchentlicher Newsletter zur Vorsorge",
    heroLine: "Nutze Deine KI, um bei Deinen Gesundheitsentscheidungen wirklich mitzureden.",
    heroSub: "Die ersten Warnzeichen zeigen sich oft Jahre, bevor etwas passiert. Jeden Mittwoch: ein Vorsorgethema und ein Prompt für Deine eigene Situation, mit oder ohne Befund.",
    heroResults: "Schon Ergebnisse? Öffne den kostenlosen Leitfaden →",
    stepsLabel: "So funktioniert's",
    steps: [
      { h: "Wähl Dein Thema", p: "Ein Thema aus dem Newsletter, ein Leitfaden oder Deine eigenen Ergebnisse." },
      { h: "Kopier unseren Prompt in Deine KI", p: "ChatGPT, Claude, Gemini: die, die Du schon nutzt." },
      { h: "Beantworte die Fragen Deiner KI", p: "Mit unserem Prompt fragt sie Dich zuerst nach Alter, Krankheiten in der Familie und Gewohnheiten, mit oder ohne Befund." },
      { h: "Nimm das Gelernte mit zum Arzttermin", p: "Mit den Fragen, die sich lohnen. Dann entscheidet ihr gemeinsam." },
    ],
    preview: {
      label: "Was in Deinem Postfach landet",
      meta: "Curiact · Mittwoch",
      subject: "Dreißig Werte, und niemand stellt den Zusammenhang her",
      body: "Stell Dir Markus vor, 47. Sein Laborbefund kommt als PDF. Dreißig Zeilen Abkürzungen: AST, ALT, HDL, GGT. Neben jeder eine Zahl, daneben ein Referenzbereich. Nichts fett gedruckt.",
      actionH: "Das kannst Du diese Woche tun",
      action: "Bitte Deine KI, Deine Werte nach Bereich zu ordnen, alles nahe am oder außerhalb des Referenzbereichs zu erklären […] und mit 3 Fragen für Deine Ärztin oder Deinen Arzt abzuschließen.",
      button: "Kopier den ganzen Prompt und öffne Deine KI →",
    },
    youEyebrow: "Das machst Du schon",
    youH: "Deine KI schon mal nach einem Ausschlag, einem Blutwert oder einem Medikament gefragt? Du bist nicht allein.",
    youStat: "Über 300 Mio.",
    youStatText: "Menschen stellen ChatGPT jede Woche Gesundheitsfragen.",
    youP: "Das ist der neue Weg, sich über Gesundheit zu informieren: schnell, jederzeit verfügbar und ohne Hemmschwelle.",
    youRisk: ["Aber KI macht Fehler, und ihre Antwort ist nur so gut wie Deine Frage. Wir helfen Dir, ", "Deine Gesundheitsdaten sicherer zu teilen", " und ", "Fragen zu stellen, die zu brauchbaren Antworten führen", ", damit Du informiert zu Deinem Arzttermin gehst."],
    youSrc: "OpenAI, 2026",
    gapEyebrow: "Aber die Antwort hängt von der Frage ab",
    gapH: "Die KI weiß es oft. Das Gespräch ist die Lücke.",
    gapA: "95 %",
    gapAText: "Allein fand die KI in Testfällen die richtige Erkrankung.",
    gapB: "< 35 %",
    gapBText: "Menschen mit derselben KI kamen dorthin.",
    gapP: "Warum das wichtig ist: In einer Oxford-Studie fand die KI allein meist die richtige Antwort, Menschen mit derselben KI aber deutlich seltener. Nicht, weil die KI es nicht wusste, sondern weil die Menschen nicht wussten, was sie ihr sagen oder fragen sollten.",
    gapSrc: "Universität Oxford, Nature Medicine 2026",
    sbsEyebrow: "Gleiche KI. Gleicher Wert.",
    sbsH: "Ein anderes Gespräch.",
    sbsP: "Zwei echte ChatGPT-Antworten auf denselben Befund: LDL-Cholesterin von 170 mg/dl.",
    a: {
      tag: "Ohne Anleitung",
      title: "Beginnt mit Ratschlägen",
      bubbles: [
        { who: "you", text: "Mein LDL ist 170. Was soll ich tun?" },
        { who: "ai", text: "Ein LDL von 170 mg/dl ist hoch… Reduziere Butter, Sahne, fetten Käse… Ziel: mindestens 150 Minuten Bewegung pro Woche." },
        { who: "ai", text: "Solltest Du ein Statin nehmen? Möglicherweise ja." },
      ],
      note: "Erst am Ende fragt sie nach Alter, Blutdruck oder Herzerkrankungen in der Familie.",
      outcomeLabel: "Am Ende hast Du:",
      outcome: ["Eine To-do-Liste", "Eine Frage zu Statinen"],
    },
    b: {
      tag: "Mit Curiact",
      title: "Beginnt mit Dir",
      bubbles: [
        { who: "you", text: "Hier ist mein Befund: LDL 170 mg/dl, Gesamtcholesterin 244, HDL 52, Triglyceride 110, nüchtern. Ich bin ein Mann, Mitte 30. […] Sag mir, welche Angaben für einen Herz-Kreislauf-Risikoscore fehlen, und frag mich danach. […] Schließ mit den 3 wichtigsten Fragen für meine Ärztin oder meinen Arzt. Stell keine Diagnose." },
        { who: "ai", text: "In Deinem Alter sagen diese Werte allein nichts über Dein tatsächliches Herz-Kreislauf-Risiko, aber Dein LDL verdient Aufmerksamkeit." },
        { who: "ai", text: "Ein LDL von 170 mit 35 sollte man nicht abtun, nur weil Du jung und sonst gesund bist. Die wichtige Frage ist, ob eine erbliche Veranlagung dahintersteckt oder eine andere erkennbare Ursache." },
      ],
      note: "Sie fragte nach Blutdruck, Rauchen, familiärer Vorbelastung und weiteren Erkrankungen und prüfte die aktuelle europäische Leitlinie.",
      outcomeLabel: "Am Ende hast Du:",
      outcome: ["3 Fragen für Deine Ärztin oder Deinen Arzt, auch zu erblichen Ursachen", "Untersuchungen, nach denen Du fragen kannst, darunter Lp(a) und ApoB", "Was das LDL erklären könnte"],
    },
    sbsNote: "ChatGPT, Dezember 2026. Beispielwerte; Prompts und Antworten gekürzt und übersetzt. Die Antworten Deiner KI werden anders ausfallen.",
    sbsTry: "Probier diesen Prompt mit Deinen eigenen Werten →",
    comingH: "Jeden Mittwoch",
    comingP: "Eine kurze E-Mail, die ein Vorsorgethema erklärt, es einordnet und Dir einen Prompt gibt, um es auf Deine Situation anzuwenden.",
    exampleH: "Beispielthemen",
    exampleMore: "…und jede Woche ein neues",
    coming: ["Deine Blutuntersuchung erzählt keine Geschichte", "Dein Herz hat mehr als eine Zahl", "LDL, HDL und ApoB: Partikel, nicht „gut“ und „schlecht“", "Lp(a): das vererbte Teilchen, das niemand misst"],
    howEyebrow: "Wie Curiact die Lücke schließt",
    howH: "Neugierig, vorbereitet, gemeinsam entschieden.",
    decideEyebrow: "Dann: entscheide mit Deiner Ärztin oder Deinem Arzt",
    decideH: "KI kann gut erklären. Entscheiden ist etwas anderes.",
    decideP: "Sicher teilen, gut fragen und weiter lernen führen zum selben Ziel: einem besseren Gespräch mit Deiner Ärztin oder Deinem Arzt. Nutze Deine KI, um informiert zu sein, und entscheide gemeinsam mit Deiner Ärztin oder Deinem Arzt.",
    actH: "Curious? Act.",
    actP: "Vorsorge ist ein Marathon, kein Sprint. Jeden Mittwoch ein Thema, verständlich eingeordnet, und ein Prompt für Deine KI. Kostenlos und jederzeit kündbar.",
    actCta: "Jede Woche erhalten",
    decideSrc: "Universität Oxford, Nature Medicine 2026",
    notEmergency: "Bei neuen Beschwerden oder Notfällen: zur Ärztin oder zum Arzt gehen oder 112 anrufen",
    pillarsEyebrow: "Was Du hier bekommst",
    pillarsH: "Ein Vorsorgethema pro Woche. Kostenlose Leitfäden, jederzeit abrufbar.",
    pillars: [
      { h: "Leitfäden nach Gesundheitsbereich", p: "Ausgehend von Deinen Blutwerten: Deine Werte in einfachen Worten, ein Prompt für Deine KI und Fragen für Deine Ärztin oder Deinen Arzt.", tag: "Jetzt lesen · ohne Anmeldung", cta: "Leitfäden ansehen", link: "learn" },
    ],
  },
};
