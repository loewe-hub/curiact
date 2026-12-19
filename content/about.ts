import type { Lang } from "@/lib/i18n";

// About page (19 Dec 2026). EN draft from the strategy chat (claude/seo-about.md).
// IT/DE: drafts per claude/language-style.md, reviewed by the content chat 19 Dec; waiting for Christian's review.
export type AboutPage = {
  title: string;
  description: string;
  intro: string;
  blocks: { h: string; p?: string; ul?: string[] }[];
  publisher: string;
};

export const ABOUT: Record<Lang, AboutPage> = {
  en: {
    title: "About Curiact",
    description: "Curiact is a free weekly newsletter on preventive health, with open guides, for the AI you already use. Prevention first, decide with your doctor.",
    intro: "Curiact (\"Curious. Act.\") is a free weekly newsletter on preventive health, with open guides. It helps you use the AI you already use, such as ChatGPT, Claude or Gemini, to understand your health in the years when you still feel well, and to prepare for your doctor.",
    blocks: [
      { h: "What you get", ul: [
        "One prevention topic and one prompt every Wednesday, usable with or without test results.",
        "Open guides to [your blood test](/guides/your-blood-test), [your heart](/guides/heart), [your metabolism](/guides/metabolism) and [healthy habits](/guides/habits).",
        "A visit checklist to take to your doctor.",
      ] },
      { h: "What we don't do", p: "We never see or store your results, we don't diagnose, and we don't recommend treatments. Decisions are made with your doctor." },
      { h: "How we write", p: "From medical guidelines and public health bodies, such as the European Society of Cardiology, the WHO and national health institutes. Each fact has to hold up in two independent sources." },
      { h: "Languages", p: "English, Italian and German." },
    ],
    publisher: "Published by Christian Loewe-di Biase, Bologna, Italy · {mail} · Educational content, not medical advice.",
  },
  it: {
    title: "Chi siamo",
    description: "Curiact è una newsletter settimanale gratuita sulla prevenzione, con guide gratuite, per l'IA che usi già. Prima la prevenzione, poi decidi con il tuo medico.",
    intro: "Curiact (\"Curious. Act.\") è una newsletter settimanale gratuita sulla prevenzione, con guide sempre consultabili. Ti aiuta a usare l'IA che usi già, come ChatGPT, Claude o Gemini, per capire la tua salute negli anni in cui stai ancora bene e per prepararti alla visita dal medico.",
    blocks: [
      { h: "Cosa trovi", ul: [
        "Ogni mercoledì un tema di prevenzione e un prompt, da usare con o senza esami recenti.",
        "Guide gratuite sulle [tue analisi](/guides/your-blood-test?lang=it), sul [cuore](/guides/heart?lang=it), sul [metabolismo](/guides/metabolism?lang=it) e sulle [abitudini sane](/guides/habits?lang=it).",
        "Una checklist da portare alla visita dal medico.",
      ] },
      { h: "Cosa non facciamo", p: "Non vediamo e non conserviamo mai i tuoi risultati, non facciamo diagnosi e non consigliamo terapie. Le decisioni le prendi con il tuo medico." },
      { h: "Come scriviamo", p: "Partiamo dalle linee guida mediche e dagli enti di sanità pubblica, come la Società Europea di Cardiologia, l'OMS e gli istituti sanitari nazionali. Ogni informazione deve trovare conferma in almeno due fonti indipendenti." },
      { h: "Lingue", p: "Italiano, inglese e tedesco." },
    ],
    publisher: "Pubblicato da Christian Loewe-di Biase, Bologna · {mail} · Contenuti a scopo informativo: non sostituiscono il parere del medico.",
  },
  de: {
    title: "Über Curiact",
    description: "Curiact ist ein kostenloser wöchentlicher Newsletter zur Vorsorge, mit kostenlosen Leitfäden, für die KI, die Du schon nutzt. Vorsorge im Mittelpunkt, die Entscheidungen triffst Du mit Deiner Ärztin oder Deinem Arzt.",
    intro: "Curiact („Curious. Act.“) ist ein kostenloser wöchentlicher Newsletter zur Vorsorge, mit Leitfäden, die jederzeit abrufbar sind. Er hilft Dir, mit der KI, die Du ohnehin nutzt (etwa ChatGPT, Claude oder Gemini), Deine Gesundheit in den Jahren zu verstehen, in denen es Dir noch gut geht, und Dich auf Deinen Arzttermin vorzubereiten.",
    blocks: [
      { h: "Was Du bekommst", ul: [
        "Jeden Mittwoch ein Vorsorgethema und ein Prompt, mit oder ohne aktuellen Befund.",
        "Kostenlose Leitfäden zu [Deinen Blutwerten](/guides/your-blood-test?lang=de), [Deinem Herzen](/guides/heart?lang=de), [Deinem Stoffwechsel](/guides/metabolism?lang=de) und [gesunden Gewohnheiten](/guides/habits?lang=de).",
        "Eine Checkliste für Deinen Arzttermin.",
      ] },
      { h: "Was wir nicht tun", p: "Wir sehen und speichern Deine Ergebnisse nie, stellen keine Diagnosen und empfehlen keine Behandlungen. Entscheidungen triffst Du gemeinsam mit Deiner Ärztin oder Deinem Arzt." },
      { h: "Wie wir schreiben", p: "Wir stützen uns auf medizinische Leitlinien und öffentliche Gesundheitsinstitutionen, etwa die Europäische Gesellschaft für Kardiologie, die WHO und nationale Gesundheitsinstitute. Jede Aussage muss sich in mindestens zwei unabhängigen Quellen bestätigen lassen." },
      { h: "Sprachen", p: "Deutsch, Englisch und Italienisch." },
    ],
    publisher: "Herausgegeben von Christian Loewe-di Biase, Bologna, Italien · {mail} · Allgemeine Gesundheitsinformation, kein Ersatz für ärztlichen Rat.",
  },
};
