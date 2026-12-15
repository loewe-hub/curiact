// Healthy habits guide (approved EN/IT/DE by Christian, 11 Dec 2026; source: review doc tab 7).
// Rule: we name which guidelines exist and what they cover, never their numbers; the prompt asks the AI for them.
// Generated from the review doc text; edit here for small fixes.
import type { Lang } from "@/lib/i18n";

export type Habit = { id: string; name: string; rows: [string, string][] };
export type HabitsGuide = {
  h1: string; sub: string; missH: string; miss: [string, string][];
  habitsH: string; habitsIntro: string; habits: Habit[];
  connectsH: string; connectsIntro: string; connects: [string, string][];
  promptH: string; emergency: string; shortLabel: string; short: string; fullLabel: string; prompt: string;
  checkH: string; checkNote: string; check: string; bringLabel: string; bring: string;
  questionsH: string; questions: [string, string][];
  ui: Record<string, string>;
};

export const habits: Record<Lang, HabitsGuide> = {
  "en": {
    "h1": "Most prevention happens between check-ups",
    "sub": "Movement, food, sleep, stress, alcohol and smoking: what the guidelines cover, and how to ask your AI what they mean for you.",
    "missH": "1. What most people miss",
    "miss": [
      [
        "The guidelines are public.",
        "The World Health Organization (WHO) and the European Society of Cardiology (ESC) publish recommendations on movement, food, alcohol and smoking. Your AI can find them and name the source."
      ],
      [
        "They're written for most adults, then adjusted.",
        "Advice changes with age, pregnancy and existing conditions. Older adults, for example, get extra advice on balance and strength. Your AI can tell you which version fits you."
      ],
      [
        "Some is better than none.",
        "Guidelines count what you do in most weeks, not one heroic effort."
      ],
      [
        "Habits move the values on your report.",
        "Blood pressure, blood fats, blood sugar and weight all respond to habits. How much differs from person to person, so recheck with your doctor rather than guess."
      ]
    ],
    "habitsH": "2. The six habits",
    "habitsIntro": "Each one: why it matters · what the guidelines cover · when to check with your doctor first.",
    "habits": [
      {
        "name": "Movement",
        "rows": [
          [
            "Why it matters:",
            "Regular movement is one of the main pillars of heart prevention, and sitting less counts too."
          ],
          [
            "What the guidelines cover:",
            "how much moderate and vigorous activity a week, muscle-strengthening, and less time sitting. Separate advice for older adults, pregnancy and after birth, and people with chronic conditions (WHO 2020; ESC 2021)."
          ],
          [
            "Check with your doctor first if:",
            "you have a heart condition, get chest pain or unusual breathlessness on effort, or are starting from very little."
          ]
        ],
        "id": "movement"
      },
      {
        "name": "Food",
        "rows": [
          [
            "Why it matters:",
            "What you eat shapes blood fats, blood pressure and blood sugar."
          ],
          [
            "What the guidelines cover:",
            "more fruit, vegetables, pulses (beans, lentils, chickpeas), nuts and whole grains; less salt, free sugars and saturated fat; replacing saturated fats with unsaturated ones (WHO healthy diet, 2026; ESC 2021). Healthy diets come in many forms and fit local food cultures."
          ],
          [
            "Check with your doctor first if:",
            "you have kidney disease, take medication for diabetes or blood thinning, or follow a prescribed diet."
          ]
        ],
        "id": "food"
      },
      {
        "name": "Sleep",
        "rows": [
          [
            "Why it matters:",
            "Regularly sleeping too little goes with higher blood pressure, weight gain and diabetes."
          ],
          [
            "What the guidelines cover:",
            "how much sleep adults need, and why regularity and quality matter too. The amount differs by age (sleep medicine consensus statements, e.g. AASM/SRS 2015)."
          ],
          [
            "Check with your doctor first if:",
            "you snore loudly, someone notices pauses in your breathing at night, or you're often sleepy in the day. Sleep apnoea also affects the heart."
          ]
        ],
        "id": "sleep"
      },
      {
        "name": "Stress",
        "rows": [
          [
            "Why it matters:",
            "Long-lasting stress and low mood add to heart risk."
          ],
          [
            "What the guidelines cover:",
            "there's no single number. The ESC recommends asking about psychosocial stress, and the WHO has a free self-help guide for stress."
          ],
          [
            "Check with your doctor first if:",
            "stress or low mood lasts for weeks or gets in the way of daily life."
          ]
        ],
        "id": "stress"
      },
      {
        "name": "Alcohol",
        "rows": [
          [
            "Why it matters:",
            "Alcohol can raise blood pressure and triglycerides and affects liver values."
          ],
          [
            "What the guidelines cover:",
            "the WHO says no level of drinking is safe for health (2023). National limits differ from country to country."
          ],
          [
            "Check with your doctor first if:",
            "you take medication, or find it hard to cut down."
          ]
        ],
        "id": "alcohol"
      },
      {
        "name": "Smoking",
        "rows": [
          [
            "Why it matters:",
            "Stopping smoking is one of the most effective prevention steps, at any age. The ESC recommends stopping even if you gain some weight."
          ],
          [
            "What the guidelines cover:",
            "quitting, support to quit, and avoiding second-hand smoke (ESC 2021)."
          ],
          [
            "Check with your doctor first if:",
            "you want help to quit. Your doctor or pharmacist can tell you what support is available."
          ]
        ],
        "id": "smoking"
      }
    ],
    "connectsH": "3. How it connects",
    "connectsIntro": "The other guides show what your values say and how they connect. This one is about what moves them. Every area guide ends with \"what you can do yourself\", and this is where those lead: the same few everyday choices act on blood pressure, blood fats, blood sugar and weight at once, so one change can move several values.",
    "connects": [
      [
        "Your heart and blood vessels respond first.",
        "Movement, less salt, not smoking and less alcohol all act on blood pressure and blood fats, two of the main drivers of heart risk."
      ],
      [
        "Metabolism follows the same habits.",
        "Regular movement, food with more fibre and less sugar, less alcohol, and enough sleep help the body handle sugar and fats. Over time that shows in triglycerides, blood sugar and liver values."
      ],
      [
        "The kidneys benefit along the way.",
        "Less salt, and steadier blood pressure and blood sugar, take strain off the kidneys' small filtering vessels."
      ],
      [
        "The brain depends on the same blood vessels.",
        "Much of what protects your heart also protects your brain."
      ]
    ],
    "promptH": "4. Prompting your AI",
    "emergency": "Not for emergencies: for sudden or severe symptoms, call 112 or your local emergency number.",
    "shortLabel": "Short",
    "short": "What do current guidelines recommend for movement, food, sleep, stress, alcohol and smoking for someone like me, and what's one realistic first step?",
    "fullLabel": "Full",
    "prompt": "I want to understand what current guidelines recommend for everyday habits that protect my heart and metabolism. About me: [age range, sex, current habits, and any conditions or medications I'm comfortable sharing; no name or date of birth]. Answer in plain words, in under 500 words.\n1. Start with two sentences on the overall picture.\n2. For movement, food, sleep, stress, alcohol and smoking, tell me what the main guidelines recommend for most adults, including the numbers they use. Name the organisation and year (in Europe, the WHO and the ESC) and say where guidelines differ.\n3. Tell me which of these recommendations change for someone like me, for example because of my age, a pregnancy or a condition I have.\n4. Compare them with the habits I described, and tell me which one or two changes would probably matter most for me, as a question for my doctor, not a verdict.\n5. Suggest one realistic first step for each of those, small enough to start this week.\n6. Tell me which changes I should check with my doctor first, for example because of medication or a condition.\n7. End with the 3 questions most worth asking my doctor.\nThen ask me up to 3 questions that would change your answer. If I'm a woman, consider pregnancy, breastfeeding or menopause where they change the advice. Only low-risk habits that guidelines recommend for most adults: no medication, no supplements, no extreme diets or fasting. If I smoke, tell me to ask my doctor or pharmacist about support to quit rather than naming treatments. Don't diagnose me, don't promise results, and say where experts disagree or where you're not sure of the source. Keep the tone calm.",
    "checkH": "Then: check the answer",
    "check": "Now check your answer. What are you most and least sure about? What did you assume that I didn't tell you? Is there anything you said earlier that you'd correct? Don't change your view just because I asked: only where the evidence or my information says so. Then update the 3 questions for my doctor if needed. Keep it under 300 words.",
    "bringLabel": "Before your visit, bring:",
    "bring": "home blood pressure readings if you have them, your older reports, a list of your medications, and the age at which a parent or sibling had a heart attack or stroke.",
    "questionsH": "5. Questions for your doctor",
    "questions": [
      [
        "Where to start",
        "Which one habit would make the biggest difference for me?"
      ],
      [
        "Before I start",
        "Is there anything we should check before I exercise more or change my diet?"
      ],
      [
        "Following up",
        "Should we recheck my blood pressure, blood fats or blood sugar after I change my habits, and when?"
      ]
    ],
    "checkNote": "optional follow-up, same chat",
    "ui": {
      "tag": "Guide",
      "name": "Healthy habits",
      "back": "All guides",
      "copy": "Copy",
      "copied": "Copied",
      "copyCheck": "Copy the follow-up prompt",
      "showFull": "Show the full prompt",
      "shareLine": "Only share what you're comfortable sharing with your AI.",
      "shareLink": "How to share safely",
      "promptIntro": "Tap your AI below: the prompt opens there, or is copied for you to paste. Fill in the part in brackets, or let your AI ask you.",
      "print": "Print or save as PDF",
      "footer": "Educational content, not medical advice, and an AI can be wrong. Decide with your doctor.",
      "ctaH": "Prevention is a marathon, not a sprint.",
      "ctaP": "Every Wednesday: one topic, one prompt for your AI.",
      "cta": "Get it weekly",
      "sources": "Sources: WHO physical activity guidelines (2020), WHO healthy diet fact sheet (2026), WHO statement on alcohol (2023), ESC prevention guidelines (2021), AASM/SRS adult sleep consensus (2015)."
    }
  },
  "it": {
    "h1": "La maggior parte della prevenzione avviene tra un controllo e l'altro",
    "sub": "Movimento, alimentazione, sonno, stress, alcol e fumo: cosa coprono le linee guida e come chiedere alla tua IA cosa significano per te.",
    "missH": "1. Quello che sfugge a molti",
    "miss": [
      [
        "Le linee guida sono pubbliche.",
        "L'Organizzazione Mondiale della Sanità (OMS) e la Società Europea di Cardiologia (ESC) pubblicano raccomandazioni su movimento, alimentazione, alcol e fumo. La tua IA può trovarle e citarne la fonte."
      ],
      [
        "Sono scritte per la maggior parte degli adulti, poi adattate.",
        "I consigli cambiano con l'età, la gravidanza e le malattie già presenti. Le persone anziane, per esempio, ricevono consigli in più su equilibrio e forza. La tua IA può dirti quale versione fa per te."
      ],
      [
        "Poco è meglio di niente.",
        "Le linee guida contano quello che fai nella maggior parte delle settimane, non uno sforzo eroico."
      ],
      [
        "Le abitudini muovono i valori del tuo referto.",
        "Pressione, grassi nel sangue, glicemia e peso rispondono tutti alle abitudini. Quanto, varia da persona a persona: meglio ricontrollare con il medico che tirare a indovinare."
      ]
    ],
    "habitsH": "2. Le sei abitudini",
    "habitsIntro": "Per ognuna: perché conta · cosa coprono le linee guida · quando parlarne prima con il medico.",
    "habits": [
      {
        "name": "Movimento",
        "rows": [
          [
            "Perché conta:",
            "il movimento regolare è uno dei pilastri della prevenzione cardiovascolare, e conta anche stare meno seduti."
          ],
          [
            "Cosa coprono le linee guida:",
            "quanta attività moderata e intensa a settimana, il rafforzamento muscolare e meno tempo da seduti. Indicazioni a parte per le persone anziane, per la gravidanza e il dopo parto e per chi ha malattie croniche (OMS 2020; ESC 2021)."
          ],
          [
            "Parlane prima con il medico se:",
            "hai una malattia cardiaca, senti dolore al petto o un affanno insolito durante lo sforzo, o parti da pochissimo movimento."
          ]
        ],
        "id": "movement"
      },
      {
        "name": "Alimentazione",
        "rows": [
          [
            "Perché conta:",
            "quello che mangi influisce su grassi nel sangue, pressione e glicemia."
          ],
          [
            "Cosa coprono le linee guida:",
            "più frutta, verdura, legumi (fagioli, lenticchie, ceci), frutta secca e cereali integrali; meno sale, zuccheri liberi e grassi saturi; sostituire i grassi saturi con grassi insaturi (OMS, alimentazione sana, 2026; ESC 2021). Un'alimentazione sana ha molte forme e si adatta alle culture alimentari locali."
          ],
          [
            "Parlane prima con il medico se:",
            "hai una malattia renale, prendi farmaci per il diabete o anticoagulanti, o segui una dieta prescritta."
          ]
        ],
        "id": "food"
      },
      {
        "name": "Sonno",
        "rows": [
          [
            "Perché conta:",
            "dormire regolarmente troppo poco va di pari passo con pressione più alta, aumento di peso e diabete."
          ],
          [
            "Cosa coprono le linee guida:",
            "quanto sonno serve agli adulti, e perché contano anche regolarità e qualità. La quantità cambia con l'età (documenti di consenso della medicina del sonno, es. AASM/SRS 2015)."
          ],
          [
            "Parlane prima con il medico se:",
            "russi forte, qualcuno nota pause nel tuo respiro di notte, o hai spesso sonno di giorno. L'apnea notturna incide anche sul cuore."
          ]
        ],
        "id": "sleep"
      },
      {
        "name": "Stress",
        "rows": [
          [
            "Perché conta:",
            "stress prolungato e umore basso aumentano il rischio per il cuore."
          ],
          [
            "Cosa coprono le linee guida:",
            "non c'è un numero unico. L'ESC raccomanda di chiedere dello stress psicosociale, e l'OMS ha una guida gratuita di auto-aiuto per gestire lo stress."
          ],
          [
            "Parlane prima con il medico se:",
            "lo stress o l'umore basso durano settimane o ti ostacolano nella vita di tutti i giorni."
          ]
        ],
        "id": "stress"
      },
      {
        "name": "Alcol",
        "rows": [
          [
            "Perché conta:",
            "l'alcol può far salire pressione e trigliceridi e incide sui valori del fegato."
          ],
          [
            "Cosa coprono le linee guida:",
            "per l'OMS nessun livello di consumo è sicuro per la salute (2023). I limiti nazionali variano da Paese a Paese."
          ],
          [
            "Parlane prima con il medico se:",
            "prendi farmaci, o fai fatica a bere meno."
          ]
        ],
        "id": "alcohol"
      },
      {
        "name": "Fumo",
        "rows": [
          [
            "Perché conta:",
            "smettere di fumare è uno dei passi di prevenzione più efficaci, a qualsiasi età. L'ESC raccomanda di smettere anche se si prende qualche chilo."
          ],
          [
            "Cosa coprono le linee guida:",
            "smettere, il supporto per smettere ed evitare il fumo passivo (ESC 2021)."
          ],
          [
            "Parlane prima con il medico se:",
            "vuoi aiuto per smettere. Il medico o il farmacista possono dirti quale supporto è disponibile."
          ]
        ],
        "id": "smoking"
      }
    ],
    "connectsH": "3. Come si collega tutto",
    "connectsIntro": "Le altre guide mostrano cosa dicono i tuoi valori e come si collegano. Questa parla di cosa li muove. Ogni guida d'area si chiude con \"cosa puoi fare tu\", e porta qui: le stesse poche scelte quotidiane agiscono insieme su pressione, grassi nel sangue, glicemia e peso, quindi un solo cambiamento può muovere più valori.",
    "connects": [
      [
        "Cuore e vasi sanguigni rispondono per primi.",
        "Movimento, meno sale, niente fumo e meno alcol agiscono su pressione e grassi nel sangue, due dei principali motori del rischio cardiaco."
      ],
      [
        "Il metabolismo segue le stesse abitudini.",
        "Movimento regolare, cibo con più fibre e meno zuccheri, meno alcol e sonno sufficiente aiutano il corpo a gestire zuccheri e grassi. Col tempo si vede nei trigliceridi, nella glicemia e nei valori del fegato."
      ],
      [
        "I reni ne beneficiano strada facendo.",
        "Meno sale, e pressione e glicemia più stabili, alleggeriscono il lavoro dei piccoli vasi che filtrano nei reni."
      ],
      [
        "Il cervello dipende dagli stessi vasi.",
        "Molto di ciò che protegge il cuore protegge anche il cervello."
      ]
    ],
    "promptH": "4. Come chiedere alla tua IA",
    "emergency": "Non per le emergenze: per sintomi improvvisi o gravi, chiama il 112 o il numero di emergenza locale.",
    "shortLabel": "Breve",
    "short": "Cosa raccomandano le linee guida attuali su movimento, alimentazione, sonno, stress, alcol e fumo per una persona come me, e qual è un primo passo realistico?",
    "fullLabel": "Completo",
    "prompt": "Voglio capire cosa raccomandano le linee guida attuali sulle abitudini quotidiane che proteggono cuore e metabolismo. Su di me: [fascia d'età, sesso, abitudini attuali ed eventuali malattie o farmaci che mi va di condividere; niente nome né data di nascita]. Rispondi in parole semplici, in meno di 500 parole.\n1. Inizia con due frasi sul quadro generale.\n2. Per movimento, alimentazione, sonno, stress, alcol e fumo, dimmi cosa raccomandano le principali linee guida per la maggior parte degli adulti, compresi i numeri che usano. Indica l'organizzazione e l'anno (in Europa, l'OMS e l'ESC) e dove le linee guida non concordano.\n3. Dimmi quali di queste raccomandazioni cambiano per una persona come me, per esempio per la mia età, una gravidanza o una malattia che ho.\n4. Confrontale con le abitudini che ho descritto e dimmi quali uno o due cambiamenti conterebbero probabilmente di più per me, come domanda per il mio medico, non come verdetto.\n5. Suggerisci un primo passo realistico per ciascuno, abbastanza piccolo da iniziare questa settimana.\n6. Dimmi quali cambiamenti dovrei verificare prima con il mio medico, per esempio per via di un farmaco o di una malattia.\n7. Concludi con le 3 domande più utili da fare al mio medico.\nPoi fammi fino a 3 domande che cambierebbero la tua risposta. Se sono una donna, considera gravidanza, allattamento o menopausa dove cambiano i consigli. Solo abitudini a basso rischio che le linee guida raccomandano alla maggior parte degli adulti: niente farmaci, niente integratori, niente diete estreme o digiuni. Se fumo, dimmi di chiedere al medico o al farmacista un aiuto per smettere, invece di nominare trattamenti. Non farmi diagnosi, non promettere risultati, e dimmi dove gli esperti non sono d'accordo o dove hai dubbi sulla fonte. Mantieni un tono calmo.",
    "checkH": "Poi: verifica la risposta",
    "check": "Ora verifica la tua risposta. Di cosa sei più sicura e di cosa meno? Cosa hai presupposto che non ti ho detto? C'è qualcosa che hai detto prima e che correggeresti? Non cambiare opinione solo perché te l'ho chiesto: solo dove le evidenze o le mie informazioni lo giustificano. Poi aggiorna, se serve, le 3 domande per il mio medico. Resta sotto le 300 parole.",
    "bringLabel": "Prima della visita, porta con te:",
    "bring": "le misurazioni della pressione fatte a casa, se le hai, i tuoi referti precedenti, l'elenco dei farmaci che prendi e l'età in cui un genitore, un fratello o una sorella ha avuto un infarto o un ictus.",
    "questionsH": "5. Domande per il tuo medico",
    "questions": [
      [
        "Da dove iniziare",
        "Quale abitudine farebbe la differenza più grande per me?"
      ],
      [
        "Prima di iniziare",
        "C'è qualcosa da controllare prima che io aumenti l'attività fisica o cambi alimentazione?"
      ],
      [
        "Per seguire nel tempo",
        "Dovremmo ricontrollare pressione, grassi nel sangue o glicemia dopo che avrò cambiato le mie abitudini, e quando?"
      ]
    ],
    "checkNote": "domanda facoltativa, nella stessa chat",
    "ui": {
      "tag": "Guida",
      "name": "Abitudini sane",
      "back": "Tutte le guide",
      "copy": "Copia",
      "copied": "Copiato",
      "copyCheck": "Copia il prompt successivo",
      "showFull": "Mostra il prompt completo",
      "shareLine": "Condividi solo ciò che ti senti a tuo agio a condividere con la tua IA.",
      "shareLink": "Come condividere in sicurezza",
      "promptIntro": "Tocca la tua IA qui sotto: il prompt si apre lì, oppure viene copiato da incollare. Completa la parte tra parentesi, o lascia che sia la tua IA a chiedertelo.",
      "print": "Stampa o salva come PDF",
      "footer": "Contenuti a scopo informativo: non sostituiscono il parere del medico, e un'IA può sbagliare. Decidi con il tuo medico.",
      "ctaH": "La prevenzione è una maratona, non uno sprint.",
      "ctaP": "Ogni mercoledì: un tema, un prompt per la tua IA.",
      "cta": "Ricevila ogni settimana",
      "sources": "Fonti: linee guida OMS sull'attività fisica (2020), scheda OMS sull'alimentazione sana (2026), dichiarazione OMS sull'alcol (2023), linee guida ESC sulla prevenzione (2021), consenso AASM/SRS sul sonno negli adulti (2015)."
    }
  },
  "de": {
    "h1": "Die meiste Vorsorge passiert zwischen den Check-ups",
    "sub": "Bewegung, Ernährung, Schlaf, Stress, Alkohol und Rauchen: was die Leitlinien abdecken und wie Du Deine KI fragst, was sie für Dich bedeuten.",
    "missH": "1. Was die meisten übersehen",
    "miss": [
      [
        "Die Leitlinien sind öffentlich.",
        "Die Weltgesundheitsorganisation (WHO) und die Europäische Gesellschaft für Kardiologie (ESC) veröffentlichen Empfehlungen zu Bewegung, Ernährung, Alkohol und Rauchen. Deine KI kann sie finden und die Quelle nennen."
      ],
      [
        "Sie gelten für die meisten Erwachsenen und werden dann angepasst.",
        "Die Empfehlungen ändern sich mit Alter, Schwangerschaft und bestehenden Erkrankungen. Ältere Menschen bekommen zum Beispiel zusätzliche Hinweise zu Gleichgewicht und Kraft. Deine KI kann Dir sagen, welche Version zu Dir passt."
      ],
      [
        "Etwas ist besser als nichts.",
        "Leitlinien zählen, was Du in den meisten Wochen tust, nicht eine heldenhafte Anstrengung."
      ],
      [
        "Gewohnheiten bewegen die Werte in Deinem Befund.",
        "Blutdruck, Blutfette, Blutzucker und Gewicht reagieren alle auf Gewohnheiten. Wie stark, ist von Mensch zu Mensch verschieden: Lass es lieber ärztlich nachkontrollieren, statt zu raten."
      ]
    ],
    "habitsH": "2. Die sechs Gewohnheiten",
    "habitsIntro": "Jeweils: warum es zählt · was die Leitlinien abdecken · wann Du zuerst ärztlich Rücksprache halten solltest.",
    "habits": [
      {
        "name": "Bewegung",
        "rows": [
          [
            "Warum es zählt:",
            "Regelmäßige Bewegung ist eine der wichtigsten Säulen der Herzvorsorge, und weniger Sitzen zählt auch."
          ],
          [
            "Was die Leitlinien abdecken:",
            "wie viel moderate und intensive Aktivität pro Woche, Muskelkräftigung und weniger Zeit im Sitzen. Eigene Empfehlungen für ältere Menschen, für Schwangerschaft und die Zeit nach der Geburt sowie für Menschen mit chronischen Erkrankungen (WHO 2020; ESC 2021)."
          ],
          [
            "Sprich zuerst mit Deiner Ärztin oder Deinem Arzt, wenn:",
            "Du eine Herzerkrankung hast, bei Anstrengung Brustschmerzen oder ungewöhnliche Atemnot bekommst oder bei sehr wenig Bewegung startest."
          ]
        ],
        "id": "movement"
      },
      {
        "name": "Ernährung",
        "rows": [
          [
            "Warum es zählt:",
            "Was Du isst, beeinflusst Blutfette, Blutdruck und Blutzucker."
          ],
          [
            "Was die Leitlinien abdecken:",
            "mehr Obst, Gemüse, Hülsenfrüchte (Bohnen, Linsen, Kichererbsen), Nüsse und Vollkorn; weniger Salz, freien Zucker und gesättigte Fette; gesättigte Fette durch ungesättigte ersetzen (WHO, gesunde Ernährung, 2026; ESC 2021). Gesunde Ernährung hat viele Formen und passt zu lokalen Esskulturen."
          ],
          [
            "Sprich zuerst mit Deiner Ärztin oder Deinem Arzt, wenn:",
            "Du eine Nierenerkrankung hast, Medikamente gegen Diabetes oder zur Blutverdünnung nimmst oder eine verordnete Diät einhältst."
          ]
        ],
        "id": "food"
      },
      {
        "name": "Schlaf",
        "rows": [
          [
            "Warum es zählt:",
            "Regelmäßig zu wenig Schlaf geht mit höherem Blutdruck, Gewichtszunahme und Diabetes einher."
          ],
          [
            "Was die Leitlinien abdecken:",
            "wie viel Schlaf Erwachsene brauchen und warum auch Regelmäßigkeit und Qualität zählen. Die Menge hängt vom Alter ab (Konsenspapiere der Schlafmedizin, z. B. AASM/SRS 2015)."
          ],
          [
            "Sprich zuerst mit Deiner Ärztin oder Deinem Arzt, wenn:",
            "Du laut schnarchst, jemand nachts Atemaussetzer bei Dir bemerkt oder Du tagsüber oft müde bist. Schlafapnoe belastet auch das Herz."
          ]
        ],
        "id": "sleep"
      },
      {
        "name": "Stress",
        "rows": [
          [
            "Warum es zählt:",
            "Anhaltender Stress und gedrückte Stimmung erhöhen das Herzrisiko."
          ],
          [
            "Was die Leitlinien abdecken:",
            "Es gibt keine einzelne Zahl. Die ESC empfiehlt, nach psychosozialem Stress zu fragen, und die WHO hat einen kostenlosen Selbsthilfe-Leitfaden für den Umgang mit Stress."
          ],
          [
            "Sprich zuerst mit Deiner Ärztin oder Deinem Arzt, wenn:",
            "Stress oder gedrückte Stimmung wochenlang anhalten oder Dich im Alltag einschränken."
          ]
        ],
        "id": "stress"
      },
      {
        "name": "Alkohol",
        "rows": [
          [
            "Warum es zählt:",
            "Alkohol kann Blutdruck und Triglyceride erhöhen und wirkt sich auf die Leberwerte aus."
          ],
          [
            "Was die Leitlinien abdecken:",
            "Laut WHO gibt es keine Trinkmenge, die für die Gesundheit sicher ist (2023). Nationale Grenzwerte unterscheiden sich von Land zu Land."
          ],
          [
            "Sprich zuerst mit Deiner Ärztin oder Deinem Arzt, wenn:",
            "Du Medikamente nimmst oder es Dir schwerfällt, weniger zu trinken."
          ]
        ],
        "id": "alcohol"
      },
      {
        "name": "Rauchen",
        "rows": [
          [
            "Warum es zählt:",
            "Mit dem Rauchen aufzuhören ist einer der wirksamsten Vorsorgeschritte, in jedem Alter. Die ESC empfiehlt das Aufhören auch dann, wenn man dabei etwas zunimmt."
          ],
          [
            "Was die Leitlinien abdecken:",
            "Aufhören, Unterstützung beim Aufhören und Schutz vor Passivrauchen (ESC 2021)."
          ],
          [
            "Sprich zuerst mit Deiner Ärztin oder Deinem Arzt, wenn:",
            "Du Hilfe beim Aufhören möchtest. Deine Ärztin, Dein Arzt oder Deine Apotheke können Dir sagen, welche Unterstützung es gibt."
          ]
        ],
        "id": "smoking"
      }
    ],
    "connectsH": "3. Wie alles zusammenhängt",
    "connectsIntro": "Die anderen Leitfäden zeigen, was Deine Werte sagen und wie sie zusammenhängen. In diesem geht es darum, was sie bewegt. Jeder Bereichsleitfaden endet mit „Was Du selbst tun kannst“, und das führt hierher: Dieselben wenigen Alltagsentscheidungen wirken gleichzeitig auf Blutdruck, Blutfette, Blutzucker und Gewicht, sodass eine Veränderung mehrere Werte bewegen kann.",
    "connects": [
      [
        "Herz und Gefäße reagieren zuerst.",
        "Bewegung, weniger Salz, Nichtrauchen und weniger Alkohol wirken auf Blutdruck und Blutfette, zwei der wichtigsten Treiber des Herzrisikos."
      ],
      [
        "Der Stoffwechsel folgt denselben Gewohnheiten.",
        "Regelmäßige Bewegung, Essen mit mehr Ballaststoffen und weniger Zucker, weniger Alkohol und genug Schlaf helfen dem Körper, mit Zucker und Fetten umzugehen. Mit der Zeit zeigt sich das bei Triglyceriden, Blutzucker und Leberwerten."
      ],
      [
        "Die Nieren profitieren nebenbei.",
        "Weniger Salz sowie stabilerer Blutdruck und Blutzucker entlasten die kleinen Filtergefäße der Nieren."
      ],
      [
        "Das Gehirn hängt an denselben Gefäßen.",
        "Vieles, was Dein Herz schützt, schützt auch Dein Gehirn."
      ]
    ],
    "promptH": "4. Deine KI fragen",
    "emergency": "Nicht für Notfälle: Bei plötzlichen oder schweren Beschwerden ruf die 112 oder Deine örtliche Notrufnummer an.",
    "shortLabel": "Kurz",
    "short": "Was empfehlen aktuelle Leitlinien zu Bewegung, Ernährung, Schlaf, Stress, Alkohol und Rauchen für jemanden wie mich, und was ist ein realistischer erster Schritt?",
    "fullLabel": "Vollständig",
    "prompt": "Ich möchte verstehen, was aktuelle Leitlinien zu Alltagsgewohnheiten empfehlen, die mein Herz und meinen Stoffwechsel schützen. Zu mir: [Altersgruppe, Geschlecht, aktuelle Gewohnheiten sowie Erkrankungen oder Medikamente, die ich teilen möchte; kein Name, kein Geburtsdatum]. Antworte in einfachen Worten, in weniger als 500 Wörtern.\n1. Beginne mit zwei Sätzen zum Gesamtbild.\n2. Sag mir für Bewegung, Ernährung, Schlaf, Stress, Alkohol und Rauchen, was die wichtigsten Leitlinien für die meisten Erwachsenen empfehlen, einschließlich der Zahlen, die sie verwenden. Nenne Organisation und Jahr (in Europa die WHO und die ESC) und sag, wo sich Leitlinien unterscheiden.\n3. Sag mir, welche dieser Empfehlungen sich für jemanden wie mich ändern, zum Beispiel wegen meines Alters, einer Schwangerschaft oder einer Erkrankung.\n4. Vergleiche sie mit den Gewohnheiten, die ich beschrieben habe, und sag mir, welche ein oder zwei Veränderungen für mich wahrscheinlich am meisten bewirken würden, als Frage für meine Ärztin oder meinen Arzt, nicht als Urteil.\n5. Schlag für jede dieser Veränderungen einen realistischen ersten Schritt vor, klein genug, um diese Woche anzufangen.\n6. Sag mir, welche Veränderungen ich zuerst mit meiner Ärztin oder meinem Arzt abklären sollte, zum Beispiel wegen eines Medikaments oder einer Erkrankung.\n7. Schließe mit den 3 Fragen, die ich meiner Ärztin oder meinem Arzt am ehesten stellen sollte.\nStell mir dann bis zu 3 Fragen, die Deine Antwort verändern würden. Wenn ich eine Frau bin, berücksichtige Schwangerschaft, Stillzeit oder Wechseljahre, wo sie die Empfehlungen verändern. Nur risikoarme Gewohnheiten, die Leitlinien den meisten Erwachsenen empfehlen: keine Medikamente, keine Nahrungsergänzungsmittel, keine extremen Diäten oder Fasten. Wenn ich rauche, rate mir, meine Ärztin, meinen Arzt oder die Apotheke nach Unterstützung beim Aufhören zu fragen, statt Behandlungen zu nennen. Stell keine Diagnose, versprich keine Ergebnisse und sag, wo Fachleute uneins sind oder wo Du Dir bei der Quelle nicht sicher bist. Bleib im Ton ruhig.",
    "checkH": "Danach: Die Antwort prüfen",
    "check": "Prüfe jetzt Deine Antwort. Wobei bist Du Dir am sichersten, wobei am wenigsten? Was hast Du angenommen, das ich Dir nicht gesagt habe? Gibt es etwas, das Du vorhin gesagt hast und jetzt korrigieren würdest? Ändere Deine Einschätzung nicht nur, weil ich frage: nur dort, wo die Evidenz oder meine Angaben es nahelegen. Passe dann, falls nötig, die 3 Fragen für meine Ärztin oder meinen Arzt an. Bleib unter 300 Wörtern.",
    "bringLabel": "Bring zum Termin mit:",
    "bring": "Blutdruckwerte von zu Hause, falls Du welche hast, Deine älteren Befunde, eine Liste Deiner Medikamente und das Alter, in dem ein Elternteil, ein Bruder oder eine Schwester einen Herzinfarkt oder Schlaganfall hatte.",
    "questionsH": "5. Fragen an Deine Ärztin oder Deinen Arzt",
    "questions": [
      [
        "Wo anfangen",
        "Welche Gewohnheit würde für mich den größten Unterschied machen?"
      ],
      [
        "Bevor ich anfange",
        "Sollten wir etwas prüfen, bevor ich mich mehr bewege oder meine Ernährung umstelle?"
      ],
      [
        "Nachkontrolle",
        "Sollten wir Blutdruck, Blutfette oder Blutzucker nachkontrollieren, nachdem ich meine Gewohnheiten geändert habe, und wann?"
      ]
    ],
    "checkNote": "optionale Folgefrage, im selben Chat",
    "ui": {
      "tag": "Leitfaden",
      "name": "Gesunde Gewohnheiten",
      "back": "Alle Leitfäden",
      "copy": "Kopieren",
      "copied": "Kopiert",
      "copyCheck": "Folge-Prompt kopieren",
      "showFull": "Ganzen Prompt zeigen",
      "shareLine": "Teile nur, was Du mit Deiner KI teilen möchtest.",
      "shareLink": "Wie Du sicherer teilst",
      "promptIntro": "Tippe unten auf Deine KI: Der Prompt öffnet sich dort oder wird zum Einfügen kopiert. Füll den Teil in Klammern aus oder lass Dich von Deiner KI fragen.",
      "print": "Drucken oder als PDF speichern",
      "footer": "Allgemeine Gesundheitsinformation, kein Ersatz für ärztlichen Rat, und eine KI kann sich irren. Entscheide mit Deiner Ärztin oder Deinem Arzt.",
      "ctaH": "Vorsorge ist ein Marathon, kein Sprint.",
      "ctaP": "Jeden Mittwoch: ein Thema, ein Prompt für Deine KI.",
      "cta": "Jede Woche erhalten",
      "sources": "Quellen: WHO-Leitlinien zu körperlicher Aktivität (2020), WHO-Faktenblatt gesunde Ernährung (2026), WHO-Stellungnahme zu Alkohol (2023), ESC-Leitlinien zur Prävention (2021), AASM/SRS-Konsens zum Schlaf bei Erwachsenen (2015)."
    }
  }
};
