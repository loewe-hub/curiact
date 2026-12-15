// Prompt pages /p/<slug>[?lang=it|de]: the "Copy the prompt and open your AI" button in each weekly issue lands here.
// 11 Dec 2026: EN/IT/DE (the newsletter goes out in all three languages from 16 Dec).
// Sources: guide prompts and follow-ups come from the approved guide texts (content/guideText.ts);
// issue prompts 2–4 from the approved EN issue docs and the IT/DE tabs of the review doc ("IT · Issues 1–4",
// "DE · Issues 1–4", drafts of 1 Dec, still to be reviewed by Christian); holiday and 30 Dec from review tab 3
// (EN approved, IT/DE drafts of 11 Dec).
import { ND } from "@/content/areas";
import { GUIDE_TEXT } from "@/content/guideText";
import type { Lang } from "@/lib/i18n";

type T3 = Record<Lang, string>;

export type PromptPage = {
  slug: string;
  label: T3; // eyebrow, e.g. "Issue 1"
  title: T3;
  lead: T3;
  prompt: T3;
  raw?: boolean; // the [brackets] are details to fill in, not a report to attach
  followUp?: T3; // optional "Then: what you can do yourself"
  followNote?: T3; // shown instead when there is no follow-up
  check?: T3; // "Then: check the answer" (not on /p/after-your-visit)
  guideHref: string;
  guideLabel: T3;
};

// --- helpers: pull a blockquote out of an approved guide text -------------------------------------------
const MARK = {
  full: { en: "**Full:**", it: "**Completo:**", de: "**Vollständig:**" },
  follow: { en: "**Then: what you can do yourself**", it: "**Poi: cosa puoi fare tu**", de: "**Danach: Was Du selbst tun kannst**" },
  check: { en: "**Then: check the answer**", it: "**Poi: verifica la risposta**", de: "**Danach: Die Antwort prüfen**" },
} as const;

function quoteAfter(md: string, marker: string): string {
  const start = md.indexOf(marker);
  if (start < 0) throw new Error(`prompts: marker not found: ${marker}`);
  const lines = md.slice(start).split("\n");
  let i = 1;
  while (i < lines.length && !lines[i].startsWith(">")) i++;
  const out: string[] = [];
  while (i < lines.length && lines[i].startsWith(">")) out.push(lines[i++].replace(/^>\s?/, ""));
  return out.join("\n");
}
const fromGuide = (id: keyof typeof GUIDE_TEXT, kind: keyof typeof MARK): T3 => ({
  en: quoteAfter(GUIDE_TEXT[id].en, MARK[kind].en),
  it: quoteAfter(GUIDE_TEXT[id].it, MARK[kind].it),
  de: quoteAfter(GUIDE_TEXT[id].de, MARK[kind].de),
});

const CHECK = fromGuide("your-blood-test", "check");
const HEART_FOLLOW = fromGuide("heart", "follow");

const CLOSE_EN = `${ND.en.replace(/\.$/, "")}. Keep the tone calm. If I haven't shared my report yet, wait for it before you answer.`;
const CLOSE_IT = "Concentrati su ciò che potrebbe spiegare i miei valori, non su come trattarli: delle opzioni di trattamento parlerò con il mio medico. Non fare diagnosi, non dare per scontato né calcolare nulla che il referto non mostri, e dimmi cos'altro ti servirebbe sapere. Mantieni un tono calmo. Se non ti ho ancora condiviso il referto, aspettalo prima di rispondere.";
const CLOSE_DE = "Konzentrier Dich darauf, was meine Werte erklären könnte, nicht darauf, wie man sie behandelt: Über Behandlungsmöglichkeiten spreche ich mit meiner Ärztin oder meinem Arzt. Stell keine Diagnose, nimm nichts an und berechne nichts, was der Befund nicht zeigt, und sag mir, was Du sonst noch wissen müsstest. Bleib ruhig im Ton. Falls ich meinen Befund noch nicht geteilt habe, warte darauf, bevor Du antwortest.";

const HEART_GUIDE: T3 = { en: "Read the Heart guide", it: "Leggi la guida Cuore e vasi", de: "Zum Herz-Leitfaden" };

export const PROMPTS: PromptPage[] = [
  {
    slug: "join-the-dots",
    label: { en: "Issue 1", it: "Numero 1", de: "Ausgabe 1" },
    title: { en: "Join the dots on your blood test", it: "Unisci i puntini delle tue analisi", de: "Deine Blutwerte im Zusammenhang lesen" },
    lead: {
      en: "One prompt for your whole report: sorted by health area, what's outside the range and why, which values belong together, and what to ask your doctor.",
      it: "Un solo prompt per tutto il referto: ordinato per area di salute, cosa è fuori dall'intervallo e perché, quali valori vanno letti insieme e cosa chiedere al medico.",
      de: "Ein Prompt für Deinen ganzen Befund: nach Gesundheitsbereichen sortiert, was außerhalb des Bereichs liegt und warum, welche Werte zusammengehören und was Du Deine Ärztin oder Deinen Arzt fragen kannst.",
    },
    prompt: fromGuide("your-blood-test", "full"),
    followUp: fromGuide("your-blood-test", "follow"),
    check: CHECK,
    guideHref: "/guides/your-blood-test",
    guideLabel: { en: "Read the Your blood test guide", it: "Leggi la guida alle analisi del sangue", de: "Zum Leitfaden Blutuntersuchung" },
  },
  {
    slug: "festive-meal-and-your-blood",
    label: { en: "Holiday edition", it: "Edizione delle feste", de: "Feiertagsausgabe" },
    title: { en: "Enjoy the feast. Then take a walk.", it: "Goditi il pranzo. Poi fai una passeggiata.", de: "Genieß das Festessen. Dann geh spazieren." },
    lead: {
      en: "What a big festive meal does to your blood in the days after, and what to ask about timing if your blood test is in early January.",
      it: "Cosa fa un grande pasto delle feste al tuo sangue nei giorni successivi, e cosa chiedere sui tempi se hai le analisi a inizio gennaio.",
      de: "Was ein großes Festessen in den Tagen danach mit Deinem Blut macht, und was Du zum Zeitpunkt fragen kannst, wenn Deine Blutuntersuchung Anfang Januar ist.",
    },
    prompt: {
      en: "After a big festive meal with rich food, sweets and alcohol: what happens in my body in the hours after, and which blood values can be higher than usual in the days that follow? My routine blood test is in early January: what should I ask my doctor or lab about timing and preparation? Name your sources and say where you're not sure. Don't diagnose me.",
      it: "Dopo un grande pasto delle feste, con cibi ricchi, dolci e alcol: cosa succede nel mio corpo nelle ore successive, e quali valori del sangue possono essere più alti del solito nei giorni seguenti? Le mie analisi di routine sono a inizio gennaio: cosa dovrei chiedere al mio medico o al laboratorio su quando farle e come prepararmi? Indica le tue fonti e dimmi dove hai dei dubbi. Non farmi diagnosi.",
      de: "Nach einem großen Festessen mit reichhaltigem Essen, Süßem und Alkohol: Was passiert in den Stunden danach in meinem Körper, und welche Blutwerte können in den folgenden Tagen höher sein als sonst? Meine Routine-Blutuntersuchung ist Anfang Januar: Was sollte ich meine Ärztin, meinen Arzt oder das Labor zum Zeitpunkt und zur Vorbereitung fragen? Nenne Deine Quellen und sag, wo Du Dir nicht sicher bist. Stell keine Diagnose.",
    },
    raw: true,
    check: CHECK,
    guideHref: "/guides/metabolism",
    guideLabel: { en: "Read the Metabolism guide", it: "Leggi la guida Metabolismo", de: "Zum Leitfaden Stoffwechsel" },
  },
  {
    slug: "the-boring-week",
    label: { en: "New year issue", it: "Numero di Capodanno", de: "Neujahrsausgabe" },
    title: { en: "The boring week beats the heroic one", it: "La settimana noiosa batte quella eroica", de: "Die langweilige Woche schlägt die heldenhafte" },
    lead: {
      en: "A realistic way to move more in the new year: what the guidelines where you live count, a starting week you can keep, and what to check with your doctor first. No test results needed.",
      it: "Un modo realistico per muoverti di più nel nuovo anno: cosa contano le linee guida dove vivi, una settimana di partenza che riesci a mantenere e cosa verificare prima con il medico. Non servono risultati di esami.",
      de: "Ein realistischer Weg, Dich im neuen Jahr mehr zu bewegen: was die Leitlinien dort zählen, wo Du lebst, eine Startwoche, die Du durchhältst, und was Du zuerst ärztlich abklären solltest. Keine Testergebnisse nötig.",
    },
    prompt: {
      en: `I'd like to move more in the new year, in a way I can keep. Before answering, ask me in one message about: the country I live in, my age range and sex, how I move in a normal week now, what I enjoy or would like to try, how much time I realistically have, and any condition, medicine or injury I'm comfortable sharing. Then answer in plain words, in under 400 words.
1. Start with two sentences on what my answers suggest.
2. Tell me what current physical activity guidelines where I live recommend for someone like me, naming the organisation and year, including how they count a week and what they say about muscle strength and sitting.
3. If I'm far from that, suggest a realistic starting week well below it, and how to build up over a few months.
4. Explain in plain words how long the body usually takes to adapt, what research says helps people keep going, and what to do after a missed week.
5. Tell me which changes I should check with my doctor first, and why.
6. End with 3 questions for my doctor.
If anything I mention needs prompt attention, say so first. Don't diagnose me, don't promise results, and don't assume anything I haven't shared. Keep the tone calm, and wait until I've answered your questions before you answer.`,
      it: `Vorrei muovermi di più nel nuovo anno, in un modo che riesca a mantenere. Prima di rispondere, fammi in un unico messaggio domande su: il Paese in cui vivo, la mia fascia d'età e il sesso, come mi muovo in una settimana normale, cosa mi piace o vorrei provare, quanto tempo ho realisticamente, ed eventuali malattie, farmaci o infortuni che mi va di condividere. Poi rispondi in parole semplici, in meno di 400 parole.
1. Inizia con due frasi su cosa suggeriscono le mie risposte.
2. Dimmi cosa raccomandano le linee guida attuali sull'attività fisica dove vivo per una persona come me, indicando organizzazione e anno, compreso come contano la settimana e cosa dicono su forza muscolare e tempo da seduti.
3. Se parto da un livello molto più basso, proponimi una settimana di partenza realistica, ben al di sotto, e come aumentare nell'arco di qualche mese.
4. Spiegami in parole semplici quanto tempo serve di solito al corpo per adattarsi, cosa dice la ricerca su ciò che aiuta le persone a continuare, e cosa fare dopo una settimana saltata.
5. Dimmi quali cambiamenti dovrei verificare prima con il mio medico, e perché.
6. Concludi con 3 domande per il mio medico.
Se qualcosa di quello che dico richiede attenzione rapida, dimmelo per prima cosa. Non farmi diagnosi, non promettere risultati e non presumere nulla che non ti abbia detto. Mantieni un tono calmo, e aspetta che abbia risposto alle tue domande prima di rispondere.`,
      de: `Ich möchte mich im neuen Jahr mehr bewegen, und zwar so, dass ich dabei bleibe. Stell mir, bevor Du antwortest, in einer Nachricht Fragen zu: dem Land, in dem ich lebe, meiner Altersgruppe und meinem Geschlecht, wie ich mich in einer normalen Woche bewege, was mir Spaß macht oder was ich ausprobieren möchte, wie viel Zeit ich realistisch habe, und Erkrankungen, Medikamenten oder Verletzungen, die ich teilen möchte. Antworte dann in einfachen Worten, in weniger als 400 Wörtern.
1. Beginne mit zwei Sätzen dazu, was meine Antworten nahelegen.
2. Sag mir, was aktuelle Leitlinien zu körperlicher Aktivität dort, wo ich lebe, für jemanden wie mich empfehlen, mit Organisation und Jahr, einschließlich wie sie eine Woche zählen und was sie zu Muskelkraft und Sitzen sagen.
3. Wenn ich weit davon entfernt bin, schlag eine realistische Startwoche deutlich darunter vor und wie ich mich über einige Monate steigern kann.
4. Erkläre in einfachen Worten, wie lange der Körper meist braucht, um sich anzupassen, was laut Forschung Menschen hilft dranzubleiben und was ich nach einer ausgelassenen Woche tun kann.
5. Sag mir, welche Änderungen ich zuerst mit meiner Ärztin oder meinem Arzt abklären sollte, und warum.
6. Schließe mit 3 Fragen für meine Ärztin oder meinen Arzt.
Wenn etwas, das ich erwähne, rasch abgeklärt werden sollte, sag das zuerst. Stell keine Diagnose, versprich keine Ergebnisse und nimm nichts an, was ich Dir nicht gesagt habe. Bleib im Ton ruhig und warte, bis ich Deine Fragen beantwortet habe, bevor Du antwortest.`,
    },
    raw: true,
    check: CHECK,
    guideHref: "/guides/habits#movement",
    guideLabel: { en: "Read the Healthy habits guide", it: "Leggi la guida Abitudini sane", de: "Zum Leitfaden Gesunde Gewohnheiten" },
  },
  {
    slug: "heart-more-than-one-number",
    label: { en: "Issue 2", it: "Numero 2", de: "Ausgabe 2" },
    title: { en: "Your heart has more than one number", it: "Il tuo cuore ha più di un numero", de: "Dein Herz hat mehr als eine Zahl" },
    lead: {
      en: "Which inputs go into a heart risk score, which are on your report, and which you need to bring yourself.",
      it: "Quali elementi entrano in un punteggio di rischio cardiovascolare, quali sono nel tuo referto e quali devi portare tu.",
      de: "Welche Angaben in einen Herz-Risikoscore eingehen, welche in Deinem Befund stehen und welche Du selbst mitbringen musst.",
    },
    prompt: {
      en: `Here is my blood test with the lab's reference ranges: [screenshot or typed values, without your name, date of birth or clinic details]. Focus on my heart risk, in plain words, in under 500 words.
1. Start with two sentences on the overall picture.
2. List the inputs that go into a cardiovascular risk score like SCORE2, and which guideline applies where I live (in Europe, the ESC guidelines). For each input, say whether it's on my report or measured elsewhere.
3. Ask me for the missing ones, one at a time: blood pressure (home readings if I have them), smoking, diabetes, and the age at which a parent or sibling had a heart attack.
4. Ask whether I have other conditions that can change heart risk, such as kidney disease, an inflammatory disease or complications in a past pregnancy.
5. Explain why my LDL target depends on my overall risk, not on the lab's range.
6. End with the 3 questions most worth asking my doctor.
${CLOSE_EN}`,
      it: `Ecco il mio esame del sangue con gli intervalli di riferimento del laboratorio: [screenshot o valori trascritti, senza nome, data di nascita o dati della struttura]. Concentrati sul mio rischio cardiovascolare, in parole semplici, in meno di 500 parole.
1. Inizia con due frasi sul quadro generale.
2. Elenca gli elementi che entrano in un punteggio di rischio cardiovascolare come SCORE2 e quale linea guida vale dove vivo (in Europa, le linee guida ESC). Per ciascuno, dimmi se è nel mio referto o si misura altrove.
3. Chiedimi quelli mancanti, uno alla volta: pressione (misurazioni a casa, se le ho), fumo, diabete e l'età in cui un genitore, un fratello o una sorella ha avuto un infarto.
4. Chiedimi se ho altre condizioni che possono cambiare il rischio cardiovascolare, come malattie renali, una malattia infiammatoria o complicazioni in una gravidanza passata.
5. Spiegami perché il mio obiettivo di LDL dipende dal mio rischio complessivo e non dall'intervallo del laboratorio.
6. Chiudi con le 3 domande che più vale la pena fare al mio medico.
${CLOSE_IT}`,
      de: `Hier ist meine Blutuntersuchung mit den Referenzbereichen des Labors: [Screenshot oder abgetippte Werte, ohne Namen, Geburtsdatum oder Praxis- und Labordaten]. Konzentrier Dich auf mein Herz-Kreislauf-Risiko, in einfachen Worten, in weniger als 500 Wörtern.
1. Beginne mit zwei Sätzen zum Gesamtbild.
2. Liste die Angaben auf, die in einen Herz-Kreislauf-Risikoscore wie SCORE2 eingehen, und welche Leitlinie dort gilt, wo ich lebe (in Europa die ESC-Leitlinien). Sag für jede Angabe, ob sie in meinem Befund steht oder anderswo gemessen wird.
3. Frag mich nacheinander nach den fehlenden: Blutdruck (Werte von zu Hause, falls ich welche habe), Rauchen, Diabetes und das Alter, in dem ein Elternteil oder Geschwister einen Herzinfarkt hatte.
4. Frag mich, ob ich andere Erkrankungen habe, die das Herz-Kreislauf-Risiko verändern können, etwa eine Nierenerkrankung, eine entzündliche Erkrankung oder Komplikationen in einer früheren Schwangerschaft.
5. Erkläre, warum mein LDL-Zielwert von meinem Gesamtrisiko abhängt und nicht vom Referenzbereich des Labors.
6. Ende mit den 3 Fragen, die ich meiner Ärztin oder meinem Arzt am ehesten stellen sollte.
${CLOSE_DE}`,
    },
    followUp: HEART_FOLLOW,
    check: CHECK,
    guideHref: "/guides/heart",
    guideLabel: HEART_GUIDE,
  },
  {
    slug: "trucks-and-load",
    label: { en: "Issue 3", it: "Numero 3", de: "Ausgabe 3" },
    title: { en: "The trucks, not just the load", it: "I camion, non solo il carico", de: "Die Lastwagen, nicht nur die Ladung" },
    lead: {
      en: "What LDL, HDL, non-HDL, triglycerides and ApoB each measure, and why a high HDL doesn't cancel out a high LDL.",
      it: "Cosa misurano LDL, HDL, non-HDL, trigliceridi e ApoB, e perché un HDL alto non compensa un LDL alto.",
      de: "Was LDL, HDL, Non-HDL, Triglyceride und ApoB jeweils messen, und warum ein hohes HDL ein hohes LDL nicht ausgleicht.",
    },
    prompt: {
      en: `Here is my blood test with the lab's reference ranges: [screenshot or typed values, without your name, date of birth or clinic details]. Focus on my blood fats, in plain words, in under 500 words.
1. Start with two sentences on the overall picture.
2. Explain what LDL, HDL, non-HDL cholesterol, triglycerides and ApoB each measure. You can use the picture of trucks (the particles) and their load (the cholesterol).
3. Tell me which of these my report shows, and what ApoB or non-HDL would add to my LDL value.
4. Explain why a high HDL doesn't cancel out a high LDL.
5. Say whether my triglycerides could mean my LDL value under- or overstates the number of particles, as a question for my doctor, not a conclusion.
6. End with the 3 questions most worth asking my doctor.
${CLOSE_EN}`,
      it: `Ecco il mio esame del sangue con gli intervalli di riferimento del laboratorio: [screenshot o valori trascritti, senza nome, data di nascita o dati della struttura]. Concentrati sui grassi nel sangue, in parole semplici, in meno di 500 parole.
1. Inizia con due frasi sul quadro generale.
2. Spiega cosa misurano LDL, HDL, colesterolo non-HDL, trigliceridi e ApoB. Puoi usare l'immagine dei camion (le particelle) e del loro carico (il colesterolo).
3. Dimmi quali di questi sono nel mio referto e cosa aggiungerebbero ApoB o non-HDL al mio valore di LDL.
4. Spiega perché un HDL alto non compensa un LDL alto.
5. Dimmi se i miei trigliceridi potrebbero far sì che l'LDL sottostimi o sovrastimi il numero di particelle, come domanda per il mio medico, non come conclusione.
6. Chiudi con le 3 domande che più vale la pena fare al mio medico.
${CLOSE_IT}`,
      de: `Hier ist meine Blutuntersuchung mit den Referenzbereichen des Labors: [Screenshot oder abgetippte Werte, ohne Namen, Geburtsdatum oder Praxis- und Labordaten]. Konzentrier Dich auf meine Blutfette, in einfachen Worten, in weniger als 500 Wörtern.
1. Beginne mit zwei Sätzen zum Gesamtbild.
2. Erkläre, was LDL, HDL, Non-HDL-Cholesterin, Triglyceride und ApoB jeweils messen. Du kannst das Bild von Lastwagen (die Teilchen) und ihrer Ladung (das Cholesterin) verwenden.
3. Sag mir, welche davon in meinem Befund stehen und was ApoB oder Non-HDL zu meinem LDL-Wert hinzufügen würden.
4. Erkläre, warum ein hohes HDL ein hohes LDL nicht ausgleicht.
5. Sag mir, ob meine Triglyceride bedeuten könnten, dass mein LDL-Wert die Zahl der Teilchen unter- oder überschätzt, als Frage für meine Ärztin oder meinen Arzt, nicht als Schlussfolgerung.
6. Ende mit den 3 Fragen, die ich meiner Ärztin oder meinem Arzt am ehesten stellen sollte.
${CLOSE_DE}`,
    },
    followUp: HEART_FOLLOW,
    check: CHECK,
    guideHref: "/guides/heart",
    guideLabel: HEART_GUIDE,
  },
  {
    slug: "lp-a-once",
    label: { en: "Issue 4", it: "Numero 4", de: "Ausgabe 4" },
    title: { en: "Has your Lp(a) ever been measured?", it: "La tua Lp(a) è mai stata misurata?", de: "Wurde Dein Lp(a) je gemessen?" },
    lead: {
      en: "Check your past reports for Lp(a), find out how testing works where you live, and what to ask your doctor, including about your family.",
      it: "Controlla i referti passati per la Lp(a), scopri come funziona l'esame dove vivi e cosa chiedere al medico, anche per la tua famiglia.",
      de: "Prüfe Deine früheren Befunde auf Lp(a), finde heraus, wie der Test dort funktioniert, wo Du lebst, und was Du Deine Ärztin oder Deinen Arzt fragen kannst, auch zu Deiner Familie.",
    },
    prompt: {
      en: `Here are my past blood test reports with the lab's reference ranges: [screenshots or typed values, without your name, date of birth or clinic details]. I live in [region, country]. Focus on my blood fats, in plain words, in under 500 words.
1. Start with two sentences on the overall picture.
2. Explain what Lp(a) is, how it differs from LDL, and why it is mostly inherited.
3. Check whether Lp(a) was ever measured on my reports. If it was, explain what it measures without judging my value.
4. Ask me about heart attacks or strokes in my parents, siblings or grandparents, and at what age.
5. Tell me what current guidelines where I live say about testing Lp(a) (in Europe, ESC/EAS), and name the guideline and year.
6. Tell me how testing works where I live: whether the public health service covers it and in which cases, what a private test typically costs, and where people usually get it done (for example a lab or pharmacy). Search official sources, give me the links, and say when you're not sure or prices may have changed.
7. If my LDL or my family history raise the question of an inherited cause, say so as a question for my doctor, not a conclusion.
8. End with the 3 questions most worth asking my doctor, including whether my relatives should be checked.
${ND.en.replace(/\.$/, "")}. Keep the tone calm. If I haven't shared my reports yet, wait for them before you answer.`,
      it: `Ecco i miei esami del sangue passati con gli intervalli di riferimento del laboratorio: [screenshot o valori trascritti, senza nome, data di nascita o dati della struttura]. Vivo in [regione, paese]. Concentrati sui grassi nel sangue, in parole semplici, in meno di 500 parole.
1. Inizia con due frasi sul quadro generale.
2. Spiega cos'è la Lp(a), in cosa differisce dall'LDL e perché è in gran parte ereditaria.
3. Controlla se la Lp(a) è mai stata misurata nei miei referti. Se sì, spiega cosa misura senza giudicare il mio valore.
4. Chiedimi di infarti o ictus nei miei genitori, fratelli, sorelle o nonni, e a che età.
5. Dimmi cosa dicono le linee guida attuali dove vivo sull'esame della Lp(a) (in Europa, ESC/EAS), indicando linea guida e anno.
6. Dimmi come funziona l'esame dove vivo: se il servizio sanitario pubblico lo copre e in quali casi, quanto costa di solito privatamente e dove lo si fa di solito (per esempio un laboratorio o una farmacia). Cerca fonti ufficiali, dammi i link e dimmi quando non sei sicuro o i prezzi potrebbero essere cambiati.
7. Se il mio LDL o la mia storia familiare fanno pensare a una causa ereditaria, dillo come domanda per il mio medico, non come conclusione.
8. Chiudi con le 3 domande che più vale la pena fare al mio medico, compreso se i miei familiari dovrebbero farsi controllare.
Concentrati su ciò che potrebbe spiegare i miei valori, non su come trattarli: delle opzioni di trattamento parlerò con il mio medico. Non fare diagnosi, non dare per scontato né calcolare nulla che i referti non mostrino, e dimmi cos'altro ti servirebbe sapere. Mantieni un tono calmo. Se non ti ho ancora condiviso i referti, aspettali prima di rispondere.`,
      de: `Hier sind meine früheren Blutuntersuchungen mit den Referenzbereichen des Labors: [Screenshots oder abgetippte Werte, ohne Namen, Geburtsdatum oder Praxis- und Labordaten]. Ich lebe in [Region, Land]. Konzentrier Dich auf meine Blutfette, in einfachen Worten, in weniger als 500 Wörtern.
1. Beginne mit zwei Sätzen zum Gesamtbild.
2. Erkläre, was Lp(a) ist, wie es sich von LDL unterscheidet und warum es größtenteils vererbt ist.
3. Prüfe, ob Lp(a) in meinen Befunden je gemessen wurde. Falls ja, erkläre, was es misst, ohne meinen Wert zu bewerten.
4. Frag mich nach Herzinfarkten oder Schlaganfällen bei meinen Eltern, Geschwistern oder Großeltern und in welchem Alter.
5. Sag mir, was die aktuellen Leitlinien dort, wo ich lebe, zum Lp(a)-Test sagen (in Europa ESC/EAS), mit Name und Jahr der Leitlinie.
6. Sag mir, wie der Test dort funktioniert, wo ich lebe: ob die gesetzliche Krankenversicherung oder der öffentliche Gesundheitsdienst ihn übernimmt und in welchen Fällen, was er privat üblicherweise kostet und wo man ihn meist machen lässt (zum Beispiel im Labor, in der Arztpraxis oder in der Apotheke). Such nach offiziellen Quellen, gib mir die Links und sag, wenn Du unsicher bist oder sich Preise geändert haben könnten.
7. Wenn mein LDL oder meine Familiengeschichte die Frage nach einer erblichen Ursache aufwerfen, formuliere das als Frage für meine Ärztin oder meinen Arzt, nicht als Schlussfolgerung.
8. Ende mit den 3 Fragen, die ich meiner Ärztin oder meinem Arzt am ehesten stellen sollte, auch dazu, ob sich meine Angehörigen untersuchen lassen sollten.
Konzentrier Dich darauf, was meine Werte erklären könnte, nicht darauf, wie man sie behandelt: Über Behandlungsmöglichkeiten spreche ich mit meiner Ärztin oder meinem Arzt. Stell keine Diagnose, nimm nichts an und berechne nichts, was die Befunde nicht zeigen, und sag mir, was Du sonst noch wissen müsstest. Bleib ruhig im Ton. Falls ich meine Befunde noch nicht geteilt habe, warte darauf, bevor Du antwortest.`,
    },
    followNote: {
      en: "No \"what you can do yourself\" prompt this time: Lp(a) barely changes with lifestyle. For your other values, the Heart guide has one.",
      it: "Questa volta nessun prompt \"cosa puoi fare tu\": la Lp(a) cambia poco con lo stile di vita. Per gli altri valori ce n'è uno nella guida Cuore e vasi.",
      de: "Diesmal kein Prompt „Was Du selbst tun kannst“: Lp(a) ändert sich mit dem Lebensstil kaum. Für Deine anderen Werte gibt es einen im Herz-Leitfaden.",
    },
    check: CHECK,
    guideHref: "/guides/heart",
    guideLabel: HEART_GUIDE,
  },
  {
    // Debrief after the visit (part of the visit checklist tool). EN approved 8 Dec (content chat); IT/DE drafts 11 Dec.
    // [topic] is filled from ?t=<guide> (content/visit.ts VISIT_TOPIC). No follow-ups by design.
    slug: "after-your-visit",
    label: { en: "After your visit", it: "Dopo la visita", de: "Nach dem Termin" },
    title: { en: "Make sense of what your doctor said", it: "Capire cosa ti ha detto il medico", de: "Verstehen, was Deine Ärztin oder Dein Arzt gesagt hat" },
    lead: {
      en: "Share what you remember from the visit: the terms explained, open questions listed, and a short summary to keep. Your doctor's plan stays the plan.",
      it: "Condividi ciò che ricordi della visita: i termini spiegati, le domande aperte e un breve riassunto da conservare. Il piano del tuo medico resta il piano.",
      de: "Teile, woran Du Dich vom Termin erinnerst: die Begriffe erklärt, offene Fragen gesammelt und eine kurze Zusammenfassung zum Aufheben. Der Plan Deiner Ärztin oder Deines Arztes bleibt der Plan.",
    },
    prompt: {
      en: `I just saw my doctor about [topic]. In my next message I'll share what I remember they said, without my name or clinic details: any tests they ordered, changes they suggested and the next step we agreed. In plain words, in under 400 words:
1. Start with two sentences on what I took away from the visit.
2. Explain the terms or tests my doctor mentioned, and why a doctor might suggest this next step.
3. List anything that sounds unclear, incomplete or different from what I understood, as questions to ask my doctor, not as corrections.
4. Tell me what I could note before the recheck (for example home readings or questions that come up) so the next visit is easier.
5. End with a short summary I can keep for next time: date, what we agreed, when to recheck, my open questions.

If anything I mention needs prompt attention, say so first. Don't diagnose me, don't change or second-guess what my doctor decided, and don't assume anything I haven't shared. Keep the tone calm. If I haven't shared my notes yet, wait for them before you answer.`,
      it: `Ho appena fatto una visita dal mio medico per [argomento]. Nel prossimo messaggio ti scriverò ciò che ricordo di quello che ha detto, senza il mio nome o i dati della struttura: eventuali esami prescritti, i cambiamenti suggeriti e il prossimo passo concordato. In parole semplici, in meno di 400 parole:
1. Inizia con due frasi su cosa mi porto a casa dalla visita.
2. Spiegami i termini o gli esami che il medico ha nominato, e perché un medico potrebbe suggerire questo prossimo passo.
3. Elenca ciò che sembra poco chiaro, incompleto o diverso da come l'ho capito, come domande da fare al mio medico, non come correzioni.
4. Dimmi cosa potrei annotare prima del controllo (per esempio misurazioni a casa o domande che mi vengono in mente) per rendere più facile la prossima visita.
5. Chiudi con un breve riassunto da conservare per la prossima volta: data, cosa abbiamo concordato, quando ricontrollare, le mie domande aperte.

Se qualcosa di quello che dico richiede attenzione rapida, dimmelo per prima cosa. Non farmi diagnosi, non cambiare né mettere in dubbio ciò che ha deciso il mio medico, e non presumere nulla che non ti abbia detto. Mantieni un tono calmo. Se non ti ho ancora condiviso i miei appunti, aspettali prima di rispondere.`,
      de: `Ich war gerade bei meiner Ärztin oder meinem Arzt wegen [Thema]. In meiner nächsten Nachricht teile ich, woran ich mich erinnere, ohne meinen Namen oder Angaben zur Praxis: angeordnete Untersuchungen, vorgeschlagene Änderungen und den vereinbarten nächsten Schritt. In einfachen Worten, in weniger als 400 Wörtern:
1. Beginne mit zwei Sätzen dazu, was ich aus dem Termin mitnehme.
2. Erkläre die Begriffe oder Untersuchungen, die genannt wurden, und warum eine Ärztin oder ein Arzt diesen nächsten Schritt vorschlagen könnte.
3. Liste auf, was unklar, unvollständig oder anders klingt, als ich es verstanden habe, als Fragen für meine Ärztin oder meinen Arzt, nicht als Korrekturen.
4. Sag mir, was ich bis zur Kontrolle notieren könnte (zum Beispiel Messwerte von zu Hause oder Fragen, die aufkommen), damit der nächste Termin leichter wird.
5. Schließe mit einer kurzen Zusammenfassung, die ich für das nächste Mal aufheben kann: Datum, was wir vereinbart haben, wann kontrolliert wird, meine offenen Fragen.

Wenn etwas, das ich erwähne, rasch abgeklärt werden sollte, sag das zuerst. Stell keine Diagnose, ändere oder hinterfrage nicht, was meine Ärztin oder mein Arzt entschieden hat, und nimm nichts an, was ich Dir nicht gesagt habe. Bleib im Ton ruhig. Falls ich meine Notizen noch nicht geteilt habe, warte darauf, bevor Du antwortest.`,
    },
    raw: true,
    guideHref: "/guides",
    guideLabel: { en: "All guides", it: "Tutte le guide", de: "Alle Leitfäden" },
  },
];

export const PROMPT_BY_SLUG = Object.fromEntries(PROMPTS.map((p) => [p.slug, p])) as Record<string, PromptPage>;

// Page labels
export const PROMPT_UI: Record<Lang, {
  eyebrow: string; intro: string; introRaw: string; share: string; shareLink: string;
  followH: string; checkH: string; optional: string; copy: string; copied: string; footer: string; titleSuffix: string;
}> = {
  en: {
    eyebrow: "The prompt",
    intro: "Tap your AI, or copy the prompt. Fill in the brackets with your own details, or send your report when your AI asks for it.",
    introRaw: "Tap your AI, or copy the prompt.",
    share: "Only share what you're comfortable sharing with your AI.",
    shareLink: "Share safely: the 2-minute checklist",
    followH: "Then: what you can do yourself",
    checkH: "Then: check the answer",
    optional: "Optional follow-up, in the same chat.",
    copy: "Copy",
    copied: "Copied",
    footer: "Educational content, not medical advice, and an AI can be wrong. Decide with your doctor. If you have chest pain or sudden symptoms, call 112 or your local emergency number.",
    titleSuffix: "the prompt",
  },
  it: {
    eyebrow: "Il prompt",
    intro: "Tocca la tua IA o copia il prompt. Completa le parentesi con i tuoi dati, oppure invia il referto quando la tua IA te lo chiede.",
    introRaw: "Tocca la tua IA o copia il prompt.",
    share: "Condividi solo ciò che ti senti di condividere con la tua IA.",
    shareLink: "Condividere in sicurezza: la checklist in 2 minuti",
    followH: "Poi: cosa puoi fare tu",
    checkH: "Poi: verifica la risposta",
    optional: "Domanda facoltativa, nella stessa chat.",
    copy: "Copia",
    copied: "Copiato",
    footer: "Contenuti a scopo informativo: non sostituiscono il parere del medico, e un'IA può sbagliare. Decidi con il tuo medico. In caso di dolore al petto o sintomi improvvisi, chiama il 112 o il numero di emergenza locale.",
    titleSuffix: "il prompt",
  },
  de: {
    eyebrow: "Der Prompt",
    intro: "Tippe auf Deine KI oder kopiere den Prompt. Ergänze die Klammern mit Deinen Angaben oder schick Deinen Befund, wenn Deine KI danach fragt.",
    introRaw: "Tippe auf Deine KI oder kopiere den Prompt.",
    share: "Teile nur, was Du mit Deiner KI teilen möchtest.",
    shareLink: "Sicher teilen: die 2-Minuten-Checkliste",
    followH: "Danach: Was Du selbst tun kannst",
    checkH: "Danach: Die Antwort prüfen",
    optional: "Optionale Folgefrage, im selben Chat.",
    copy: "Kopieren",
    copied: "Kopiert",
    footer: "Allgemeine Gesundheitsinformation, kein Ersatz für ärztlichen Rat, und eine KI kann sich irren. Entscheide gemeinsam mit Deiner Ärztin oder Deinem Arzt. Bei Brustschmerzen oder plötzlichen Beschwerden ruf die 112 oder Deine örtliche Notrufnummer an.",
    titleSuffix: "der Prompt",
  },
};
