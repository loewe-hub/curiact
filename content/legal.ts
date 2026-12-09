import type { Lang } from "@/lib/i18n";

// Privacy notice and terms of use, EN/IT/DE.
// EN = approved text (Christian, 1 Dec 2026; claude/privacy-terms.md) plus, 9 Dec: reference to the
// Italian Privacy Code and a "Languages" section. IT/DE translated 9 Dec, drafts for Christian's review.
// Lawyer review before monetising (roadmap #35).
// Inline markup: {mail} = contact email link; [text](href) = link; **text** = bold.

export type LegalBlock = { h: string; p?: string[]; ul?: string[]; ol?: string[] };
export type LegalPage = { title: string; description: string; updatedLabel: string; updated: string; blocks: LegalBlock[] };

const PUB = "Christian Loewe-di Biase";
const VAT = "P.IVA 13391640961";

export const PRIVACY: Record<Lang, LegalPage> = {
  en: {
    title: "Privacy notice",
    description: "How Curiact handles your sign-up data. We never ask for health information.",
    updatedLabel: "Last updated",
    updated: "9 December 2026",
    blocks: [
      { h: "Who is responsible", p: [`Curiact is published by ${PUB}, Bologna, Italy, ${VAT}, who is the data controller under the GDPR (Regulation (EU) 2016/679) and the Italian Privacy Code (Legislative Decree 196/2003, as amended by Legislative Decree 101/2018). Contact: {mail}.`] },
      { h: "In short", ul: [
        "We collect your email address, country, language and, if you choose, why you signed up. Nothing else.",
        "We never ask for your test results or other health information. Please don't send them.",
        "We count email opens and clicks only in total, never per person.",
        "This website sets no tracking cookies.",
        "You can unsubscribe in one click, and we delete your details within 30 days.",
      ] },
      { h: "What we collect and why", ol: [
        "**Your sign-up.** Your email address, your country, the language of the page you signed up on and, if you choose, why you signed up. We use them to send you the weekly newsletter you asked for, and to decide which countries and languages to write for. Legal basis: your consent (Art. 6(1)(a) GDPR), confirmed by clicking the link in our confirmation email. We record when you confirmed, so we can show that you asked for it.",
        "**Sending our emails.** Our email service records whether each email was delivered or bounced, and whether you unsubscribed. We use this to keep the list working and to respect your choice. Legal basis: our legitimate interest in running the newsletter properly (Art. 6(1)(f) GDPR). Our emails contain a small tracking image and tracked links, but they are set to anonymous: we see only total opens and clicks, never whether you opened an email or clicked a link.",
        "**Emails you send us.** If you write to {mail}, we use your message and address to answer you. Legal basis: our legitimate interest in replying (Art. 6(1)(f) GDPR).",
        "**Using this website.** Our analytics count page views, referring sites, countries and device types in total. They set no cookies and don't identify you. Our host also processes technical data, such as your IP address, to deliver the site and keep it secure. Legal basis: our legitimate interest in a secure website and in knowing which pages help (Art. 6(1)(f) GDPR).",
      ] },
      { h: "What we never collect", p: ["We never ask for test results, diagnoses or other health information, and we don't store them. If you send us any, we delete it and don't use it."] },
      { h: "The AI tools you use", p: ["Our prompts are meant for the AI you already use. The AI buttons on our site copy the prompt and open ChatGPT, Claude, Gemini, Copilot or Perplexity. We see nothing of what you share there. Those services are run by other companies under their own privacy terms. Our guide [Your health data and your AI](/share-safely) shows how to share less."] },
      { h: "Who helps us", ul: [
        "**Brevo** (Sendinblue SAS, trading as Brevo, Paris, France) sends our emails and stores the subscriber list on servers in the EU.",
        "**Vercel** (Vercel Inc., USA) hosts this website and runs its analytics. Transfers to the USA are covered by the EU-US Data Privacy Framework, under which Vercel is certified, and by the EU's Standard Contractual Clauses.",
        "**Porkbun** (Porkbun LLC, USA) forwards emails sent to {mail} to our mailbox at Apple iCloud (Apple Distribution International Ltd, Ireland). Transfers to the USA are covered by the EU's Standard Contractual Clauses in Porkbun's data processing addendum.",
      ], p: ["They act only on our instructions. We never sell your personal data or share it for advertising."] },
      { h: "How long we keep it", ul: [
        "**Your sign-up details:** while you're subscribed. When you unsubscribe, emails stop straight away, and we delete your details, including the record of your confirmation, within 30 days.",
        "**Emails you send us:** up to 12 months after our last exchange, unless we need them longer to deal with a request of yours. Health information in them is deleted as soon as we see it.",
        "**Technical data on our host:** only as long as needed for security, under our host's own retention rules.",
      ] },
      { h: "Age", p: ["Curiact is for people aged 16 and over. Please don't sign up if you're younger."] },
      { h: "Your rights", p: ["You can ask to see, correct or delete your data, to restrict its use, or to receive a copy. You can object at any time to the uses based on our legitimate interest. You can withdraw your consent at any time, without affecting what we did before. Every email has an unsubscribe link. For anything else, write to {mail}; we answer within one month. You can also complain to the Italian data protection authority, the [Garante per la protezione dei dati personali](https://www.garanteprivacy.it), or to the authority where you live."] },
      { h: "Changes", p: ["If we change how we use your data, we update this page and its date. If a change matters to subscribers, we say so in the newsletter first."] },
      { h: "Languages", p: ["This notice is available in English, Italian and German. If the versions differ, the English version prevails."] },
    ],
  },
  it: {
    title: "Informativa sulla privacy",
    description: "Come Curiact tratta i dati della tua iscrizione. Non chiediamo mai informazioni sulla salute.",
    updatedLabel: "Ultimo aggiornamento",
    updated: "9 dicembre 2026",
    blocks: [
      { h: "Chi è il titolare del trattamento", p: [`Curiact è pubblicata da ${PUB}, Bologna, Italia, ${VAT}, titolare del trattamento ai sensi del GDPR (Regolamento (UE) 2016/679) e del Codice in materia di protezione dei dati personali (D.Lgs. 196/2003, come modificato dal D.Lgs. 101/2018). Contatto: {mail}.`] },
      { h: "In breve", ul: [
        "Raccogliamo il tuo indirizzo email, il Paese, la lingua e, se vuoi, il motivo della tua iscrizione. Nient'altro.",
        "Non chiediamo mai i risultati dei tuoi esami né altre informazioni sulla salute. Ti preghiamo di non inviarceli.",
        "Contiamo aperture e clic delle email solo in totale, mai per singola persona.",
        "Questo sito non usa cookie di tracciamento.",
        "Puoi disiscriverti con un clic e cancelliamo i tuoi dati entro 30 giorni.",
      ] },
      { h: "Cosa raccogliamo e perché", ol: [
        "**La tua iscrizione.** Il tuo indirizzo email, il Paese, la lingua della pagina da cui ti sei iscritto e, se vuoi, il motivo dell'iscrizione. Li usiamo per inviarti la newsletter settimanale che hai richiesto e per decidere per quali Paesi e in quali lingue scrivere. Base giuridica: il tuo consenso (art. 6, par. 1, lett. a) GDPR), confermato cliccando il link nella nostra email di conferma. Registriamo quando hai confermato, così possiamo dimostrare che l'hai richiesta.",
        "**L'invio delle nostre email.** Il nostro servizio di invio registra se ogni email è stata consegnata o respinta e se ti sei disiscritto. Usiamo questi dati per mantenere la lista funzionante e rispettare la tua scelta. Base giuridica: il nostro legittimo interesse a gestire correttamente la newsletter (art. 6, par. 1, lett. f) GDPR). Le nostre email contengono una piccola immagine di tracciamento e link tracciati, ma sono impostate in forma anonima: vediamo solo il totale di aperture e clic, mai se tu hai aperto un'email o cliccato un link.",
        "**Le email che ci scrivi.** Se scrivi a {mail}, usiamo il tuo messaggio e il tuo indirizzo per risponderti. Base giuridica: il nostro legittimo interesse a risponderti (art. 6, par. 1, lett. f) GDPR).",
        "**L'uso di questo sito.** I nostri strumenti di statistica contano visualizzazioni di pagina, siti di provenienza, Paesi e tipi di dispositivo solo in totale. Non usano cookie e non ti identificano. Il nostro fornitore di hosting tratta anche dati tecnici, come il tuo indirizzo IP, per fornire il sito e proteggerlo. Base giuridica: il nostro legittimo interesse a un sito sicuro e a sapere quali pagine sono utili (art. 6, par. 1, lett. f) GDPR).",
      ] },
      { h: "Cosa non raccogliamo mai", p: ["Non chiediamo mai risultati di esami, diagnosi o altre informazioni sulla salute, e non le conserviamo. Se ce ne invii, le cancelliamo e non le usiamo."] },
      { h: "Gli strumenti di IA che usi", p: ["I nostri prompt sono pensati per l'IA che usi già. I pulsanti IA del nostro sito copiano il prompt e aprono ChatGPT, Claude, Gemini, Copilot o Perplexity. Non vediamo nulla di ciò che condividi lì. Questi servizi sono gestiti da altre aziende, secondo le loro informative sulla privacy. La nostra guida [I tuoi dati sanitari e la tua IA](/share-safely?lang=it) spiega come condividere meno."] },
      { h: "Chi ci aiuta", ul: [
        "**Brevo** (Sendinblue SAS, che opera come Brevo, Parigi, Francia) invia le nostre email e conserva l'elenco degli iscritti su server nell'UE.",
        "**Vercel** (Vercel Inc., USA) ospita questo sito e ne gestisce le statistiche. I trasferimenti verso gli USA sono coperti dall'EU-US Data Privacy Framework, a cui Vercel aderisce, e dalle clausole contrattuali standard dell'UE.",
        "**Porkbun** (Porkbun LLC, USA) inoltra le email inviate a {mail} alla nostra casella su Apple iCloud (Apple Distribution International Ltd, Irlanda). I trasferimenti verso gli USA sono coperti dalle clausole contrattuali standard dell'UE previste nell'accordo sul trattamento dei dati di Porkbun.",
      ], p: ["Agiscono solo su nostre istruzioni. Non vendiamo mai i tuoi dati personali e non li condividiamo per fini pubblicitari."] },
      { h: "Per quanto tempo li conserviamo", ul: [
        "**I dati della tua iscrizione:** finché sei iscritto. Quando ti disiscrivi, le email si interrompono subito e cancelliamo i tuoi dati, compresa la registrazione della tua conferma, entro 30 giorni.",
        "**Le email che ci scrivi:** fino a 12 mesi dopo il nostro ultimo scambio, salvo che ci servano più a lungo per gestire una tua richiesta. Le informazioni sulla salute che contengono vengono cancellate appena le vediamo.",
        "**Dati tecnici presso il nostro fornitore di hosting:** solo per il tempo necessario alla sicurezza, secondo le regole di conservazione del fornitore.",
      ] },
      { h: "Età", p: ["Curiact è per persone dai 16 anni in su. Se sei più giovane, ti preghiamo di non iscriverti."] },
      { h: "I tuoi diritti", p: ["Puoi chiedere di accedere ai tuoi dati, di rettificarli o cancellarli, di limitarne il trattamento o di riceverne una copia. Puoi opporti in qualsiasi momento ai trattamenti basati sul nostro legittimo interesse. Puoi revocare il consenso in qualsiasi momento, senza effetti su quanto fatto in precedenza. Ogni email contiene un link per disiscriverti. Per tutto il resto scrivi a {mail}; rispondiamo entro un mese. Puoi anche proporre reclamo all'autorità italiana per la protezione dei dati, il [Garante per la protezione dei dati personali](https://www.garanteprivacy.it), o all'autorità del Paese in cui vivi."] },
      { h: "Modifiche", p: ["Se cambiamo il modo in cui usiamo i tuoi dati, aggiorniamo questa pagina e la sua data. Se una modifica riguarda gli iscritti, lo comunichiamo prima nella newsletter."] },
      { h: "Lingue", p: ["Questa informativa è disponibile in inglese, italiano e tedesco. In caso di differenze prevale la versione inglese."] },
    ],
  },
  de: {
    title: "Datenschutzerklärung",
    description: "Wie Curiact mit Deinen Anmeldedaten umgeht. Wir fragen nie nach Gesundheitsdaten.",
    updatedLabel: "Zuletzt aktualisiert",
    updated: "9. Dezember 2026",
    blocks: [
      { h: "Wer verantwortlich ist", p: [`Curiact wird von ${PUB}, Bologna, Italien, ${VAT}, herausgegeben. Er ist Verantwortlicher im Sinne der DSGVO (Verordnung (EU) 2016/679) und des italienischen Datenschutzgesetzes (Codice in materia di protezione dei dati personali, D.Lgs. 196/2003, geändert durch D.Lgs. 101/2018). Kontakt: {mail}.`] },
      { h: "Kurz gesagt", ul: [
        "Wir erheben Deine E-Mail-Adresse, Dein Land, Deine Sprache und, wenn Du möchtest, warum Du Dich angemeldet hast. Sonst nichts.",
        "Wir fragen nie nach Deinen Befunden oder anderen Gesundheitsdaten. Bitte schick sie uns nicht.",
        "Öffnungen und Klicks unserer E-Mails zählen wir nur insgesamt, nie pro Person.",
        "Diese Website setzt keine Tracking-Cookies.",
        "Du kannst Dich mit einem Klick abmelden, und wir löschen Deine Daten innerhalb von 30 Tagen.",
      ] },
      { h: "Was wir erheben und warum", ol: [
        "**Deine Anmeldung.** Deine E-Mail-Adresse, Dein Land, die Sprache der Seite, auf der Du Dich angemeldet hast, und, wenn Du möchtest, warum Du Dich angemeldet hast. Wir nutzen sie, um Dir den wöchentlichen Newsletter zu schicken, den Du bestellt hast, und um zu entscheiden, für welche Länder und in welchen Sprachen wir schreiben. Rechtsgrundlage: Deine Einwilligung (Art. 6 Abs. 1 lit. a DSGVO), bestätigt durch den Klick auf den Link in unserer Bestätigungs-E-Mail. Wir speichern, wann Du bestätigt hast, damit wir nachweisen können, dass Du den Newsletter angefordert hast.",
        "**Der Versand unserer E-Mails.** Unser E-Mail-Dienst speichert, ob jede E-Mail zugestellt wurde oder zurückkam und ob Du Dich abgemeldet hast. Damit halten wir die Liste funktionsfähig und respektieren Deine Entscheidung. Rechtsgrundlage: unser berechtigtes Interesse an einem ordnungsgemäßen Newsletterbetrieb (Art. 6 Abs. 1 lit. f DSGVO). Unsere E-Mails enthalten ein kleines Zählpixel und nachverfolgte Links, die jedoch anonym eingestellt sind: Wir sehen nur die Gesamtzahl der Öffnungen und Klicks, nie, ob Du eine E-Mail geöffnet oder einen Link angeklickt hast.",
        "**E-Mails, die Du uns schreibst.** Wenn Du an {mail} schreibst, nutzen wir Deine Nachricht und Adresse, um Dir zu antworten. Rechtsgrundlage: unser berechtigtes Interesse, Dir zu antworten (Art. 6 Abs. 1 lit. f DSGVO).",
        "**Die Nutzung dieser Website.** Unsere Statistik zählt Seitenaufrufe, verweisende Websites, Länder und Gerätetypen nur insgesamt. Sie setzt keine Cookies und identifiziert Dich nicht. Unser Hosting-Anbieter verarbeitet außerdem technische Daten wie Deine IP-Adresse, um die Website auszuliefern und zu schützen. Rechtsgrundlage: unser berechtigtes Interesse an einer sicheren Website und daran zu wissen, welche Seiten helfen (Art. 6 Abs. 1 lit. f DSGVO).",
      ] },
      { h: "Was wir nie erheben", p: ["Wir fragen nie nach Befunden, Diagnosen oder anderen Gesundheitsdaten und speichern sie nicht. Wenn Du uns welche schickst, löschen wir sie und nutzen sie nicht."] },
      { h: "Die KI-Tools, die Du nutzt", p: ["Unsere Prompts sind für die KI gedacht, die Du schon nutzt. Die KI-Buttons auf unserer Website kopieren den Prompt und öffnen ChatGPT, Claude, Gemini, Copilot oder Perplexity. Was Du dort teilst, sehen wir nicht. Diese Dienste werden von anderen Unternehmen nach deren eigenen Datenschutzbestimmungen betrieben. Unser Leitfaden [Deine Gesundheitsdaten und Deine KI](/share-safely?lang=de) zeigt, wie Du weniger teilst."] },
      { h: "Wer uns hilft", ul: [
        "**Brevo** (Sendinblue SAS, firmierend als Brevo, Paris, Frankreich) versendet unsere E-Mails und speichert die Abonnentenliste auf Servern in der EU.",
        "**Vercel** (Vercel Inc., USA) hostet diese Website und betreibt ihre Statistik. Übermittlungen in die USA sind durch das EU-US Data Privacy Framework, unter dem Vercel zertifiziert ist, und durch die Standardvertragsklauseln der EU abgesichert.",
        "**Porkbun** (Porkbun LLC, USA) leitet E-Mails an {mail} an unser Postfach bei Apple iCloud (Apple Distribution International Ltd, Irland) weiter. Übermittlungen in die USA sind durch die Standardvertragsklauseln der EU in Porkbuns Auftragsverarbeitungsvertrag abgesichert.",
      ], p: ["Sie handeln nur nach unseren Weisungen. Wir verkaufen Deine personenbezogenen Daten nie und geben sie nicht für Werbung weiter."] },
      { h: "Wie lange wir sie speichern", ul: [
        "**Deine Anmeldedaten:** solange Du angemeldet bist. Wenn Du Dich abmeldest, enden die E-Mails sofort, und wir löschen Deine Daten, einschließlich des Nachweises Deiner Bestätigung, innerhalb von 30 Tagen.",
        "**E-Mails, die Du uns schreibst:** bis zu 12 Monate nach unserem letzten Austausch, es sei denn, wir brauchen sie länger, um ein Anliegen von Dir zu bearbeiten. Gesundheitsdaten darin löschen wir, sobald wir sie sehen.",
        "**Technische Daten bei unserem Hosting-Anbieter:** nur so lange, wie es für die Sicherheit nötig ist, nach den Aufbewahrungsregeln des Anbieters.",
      ] },
      { h: "Alter", p: ["Curiact richtet sich an Menschen ab 16 Jahren. Bitte melde Dich nicht an, wenn Du jünger bist."] },
      { h: "Deine Rechte", p: ["Du kannst Auskunft über Deine Daten verlangen, sie berichtigen oder löschen lassen, ihre Verarbeitung einschränken oder eine Kopie erhalten. Du kannst der Verarbeitung auf Grundlage unseres berechtigten Interesses jederzeit widersprechen. Du kannst Deine Einwilligung jederzeit widerrufen; was bis dahin geschehen ist, bleibt davon unberührt. Jede E-Mail enthält einen Abmeldelink. Für alles andere schreib an {mail}; wir antworten innerhalb eines Monats. Du kannst Dich auch bei der italienischen Datenschutzbehörde, dem [Garante per la protezione dei dati personali](https://www.garanteprivacy.it), oder bei der Aufsichtsbehörde Deines Wohnorts beschweren."] },
      { h: "Änderungen", p: ["Wenn wir ändern, wie wir Deine Daten nutzen, aktualisieren wir diese Seite und ihr Datum. Wenn eine Änderung für Abonnenten wichtig ist, sagen wir es zuerst im Newsletter."] },
      { h: "Sprachen", p: ["Diese Datenschutzerklärung gibt es auf Englisch, Italienisch und Deutsch. Bei Abweichungen gilt die englische Fassung."] },
    ],
  },
};

export const TERMS: Record<Lang, LegalPage> = {
  en: {
    title: "Terms of use",
    description: "The terms for using Curiact's free newsletter, guides and prompts.",
    updatedLabel: "Last updated",
    updated: "9 December 2026",
    blocks: [
      { h: "1. Who we are", p: [`Curiact is a free weekly newsletter on preventive health, with open guides and prompts at curiact.com. It is published by ${PUB}, Bologna, Italy, ${VAT} (“we”). By using the site or subscribing, you accept these terms.`] },
      { h: "2. Education, not medical advice", p: ["Curiact explains health topics and suggests questions to ask. It does not diagnose, recommend treatments or set personal targets, and it does not create a doctor–patient relationship. Our content is general and may not fit your situation. Make health decisions with your doctor. If you have chest pain or sudden symptoms, call 112 or your local emergency number."] },
      { h: "3. Your AI, your choice", p: ["Our prompts are meant for AI tools run by other companies, such as ChatGPT, Claude or Gemini. We don't control those tools or what they answer. An AI can be wrong, incomplete or out of date, even with a good prompt. Check what matters with your doctor. You decide what you share with an AI, under that company's terms."] },
      { h: "4. Accuracy", p: ["We check facts against reliable sources and date our content. Medicine changes, and we can't promise that everything is complete or current. If you spot an error, tell us at {mail}."] },
      { h: "5. Using our content", p: ["Our texts, guides and prompts are protected by copyright. You may use them for yourself, share links and forward our emails. You may share a single prompt if you credit “Curiact (curiact.com)”. Please don't republish whole guides or issues, sell them or present them as your own without our written permission."] },
      { h: "6. The newsletter", p: ["The newsletter is free. You subscribe by confirming your email address, and you can unsubscribe at any time with the link in every email. We may change the content, frequency or format, or stop the service, and we'll tell subscribers before we stop. How we handle your data is in our [privacy notice](/privacy)."] },
      { h: "7. Links to other sites", p: ["We link to other websites, such as health organisations, sources and AI tools. We are not responsible for their content or their privacy practices."] },
      { h: "8. Liability", p: ["Curiact is a free educational service. We are not liable for decisions you make based on our content or on an AI's answers. Nothing in these terms limits liability that the law does not allow us to limit, including for intent, gross negligence, or harm to life, body or health."] },
      { h: "9. Changes to these terms", p: ["We may update these terms. The date at the top shows the latest version. If a change matters to subscribers, we say so in the newsletter first."] },
      { h: "10. Applicable law", p: ["These terms are governed by Italian law. If you are a consumer living in another EU country, you keep the protection of that country's mandatory consumer law and can go to its courts. If something goes wrong, please write to us first: most issues can be resolved quickly."] },
      { h: "11. Languages", p: ["These terms are available in English, Italian and German. If the versions differ, the English version prevails."] },
      { h: "12. Contact", p: ["{mail}"] },
    ],
  },
  it: {
    title: "Termini d'uso",
    description: "Le condizioni per usare la newsletter, le guide e i prompt gratuiti di Curiact.",
    updatedLabel: "Ultimo aggiornamento",
    updated: "9 dicembre 2026",
    blocks: [
      { h: "1. Chi siamo", p: [`Curiact è una newsletter settimanale gratuita sulla prevenzione, con guide e prompt liberamente consultabili su curiact.com. È pubblicata da ${PUB}, Bologna, Italia, ${VAT} («noi»). Usando il sito o iscrivendoti, accetti questi termini.`] },
      { h: "2. Informazione, non consulenza medica", p: ["Curiact spiega temi di salute e suggerisce domande da porre. Non fa diagnosi, non raccomanda terapie né fissa obiettivi personali, e non crea un rapporto medico-paziente. I nostri contenuti sono generali e potrebbero non adattarsi alla tua situazione. Prendi le decisioni sulla tua salute con il tuo medico. Se hai dolore al petto o sintomi improvvisi, chiama il 112 o il numero di emergenza locale."] },
      { h: "3. La tua IA, la tua scelta", p: ["I nostri prompt sono pensati per strumenti di IA gestiti da altre aziende, come ChatGPT, Claude o Gemini. Non controlliamo questi strumenti né le loro risposte. Un'IA può sbagliare, essere incompleta o non aggiornata, anche con un buon prompt. Verifica con il tuo medico ciò che conta. Sei tu a decidere cosa condividere con un'IA, secondo le condizioni di quell'azienda."] },
      { h: "4. Accuratezza", p: ["Verifichiamo i fatti su fonti affidabili e indichiamo la data dei nostri contenuti. La medicina cambia e non possiamo garantire che tutto sia completo o aggiornato. Se trovi un errore, scrivici a {mail}."] },
      { h: "5. Uso dei nostri contenuti", p: ["I nostri testi, guide e prompt sono protetti dal diritto d'autore. Puoi usarli per te, condividere i link e inoltrare le nostre email. Puoi condividere un singolo prompt citando «Curiact (curiact.com)». Ti chiediamo di non ripubblicare guide o numeri interi, di non venderli e di non presentarli come tuoi senza il nostro permesso scritto."] },
      { h: "6. La newsletter", p: ["La newsletter è gratuita. Ti iscrivi confermando il tuo indirizzo email e puoi disiscriverti in qualsiasi momento con il link presente in ogni email. Possiamo cambiare contenuti, frequenza o formato, o interrompere il servizio; prima di interromperlo avviseremo gli iscritti. Come trattiamo i tuoi dati è spiegato nella nostra [informativa sulla privacy](/privacy?lang=it)."] },
      { h: "7. Link ad altri siti", p: ["Rimandiamo ad altri siti, come organizzazioni sanitarie, fonti e strumenti di IA. Non siamo responsabili dei loro contenuti né delle loro pratiche in materia di privacy."] },
      { h: "8. Responsabilità", p: ["Curiact è un servizio educativo gratuito. Non siamo responsabili delle decisioni che prendi sulla base dei nostri contenuti o delle risposte di un'IA. Nulla in questi termini limita la responsabilità che la legge non ci consente di limitare, anche per dolo, colpa grave o danni alla vita, all'integrità fisica o alla salute."] },
      { h: "9. Modifiche a questi termini", p: ["Possiamo aggiornare questi termini. La data in alto indica la versione più recente. Se una modifica riguarda gli iscritti, lo comunichiamo prima nella newsletter."] },
      { h: "10. Legge applicabile", p: ["Questi termini sono regolati dalla legge italiana. Se sei un consumatore residente in un altro Paese dell'UE, mantieni la tutela delle norme imperative a protezione dei consumatori di quel Paese e puoi rivolgerti ai suoi tribunali. Se qualcosa va storto, scrivici prima: la maggior parte delle cose si risolve in fretta."] },
      { h: "11. Lingue", p: ["Questi termini sono disponibili in inglese, italiano e tedesco. In caso di differenze prevale la versione inglese."] },
      { h: "12. Contatto", p: ["{mail}"] },
    ],
  },
  de: {
    title: "Nutzungsbedingungen",
    description: "Die Bedingungen für die Nutzung des kostenlosen Newsletters, der Leitfäden und Prompts von Curiact.",
    updatedLabel: "Zuletzt aktualisiert",
    updated: "9. Dezember 2026",
    blocks: [
      { h: "1. Wer wir sind", p: [`Curiact ist ein kostenloser wöchentlicher Newsletter zur Vorsorge, mit frei zugänglichen Leitfäden und Prompts auf curiact.com. Herausgeber ist ${PUB}, Bologna, Italien, ${VAT} („wir“). Mit der Nutzung der Website oder der Anmeldung akzeptierst Du diese Bedingungen.`] },
      { h: "2. Information, keine medizinische Beratung", p: ["Curiact erklärt Gesundheitsthemen und schlägt Fragen vor. Curiact stellt keine Diagnosen, empfiehlt keine Behandlungen, legt keine persönlichen Zielwerte fest und begründet kein Behandlungsverhältnis. Unsere Inhalte sind allgemein und passen vielleicht nicht zu Deiner Situation. Triff Gesundheitsentscheidungen mit Deiner Ärztin oder Deinem Arzt. Bei Brustschmerzen oder plötzlichen Beschwerden ruf die 112 oder die örtliche Notrufnummer an."] },
      { h: "3. Deine KI, Deine Wahl", p: ["Unsere Prompts sind für KI-Tools anderer Unternehmen gedacht, etwa ChatGPT, Claude oder Gemini. Wir haben keinen Einfluss auf diese Tools oder ihre Antworten. Eine KI kann sich irren, unvollständig oder veraltet sein, auch mit einem guten Prompt. Klär Wichtiges mit Deiner Ärztin oder Deinem Arzt. Was Du mit einer KI teilst, entscheidest Du, nach den Bedingungen des jeweiligen Unternehmens."] },
      { h: "4. Richtigkeit", p: ["Wir prüfen Fakten anhand verlässlicher Quellen und datieren unsere Inhalte. Die Medizin entwickelt sich weiter, und wir können nicht garantieren, dass alles vollständig oder aktuell ist. Wenn Du einen Fehler findest, schreib uns an {mail}."] },
      { h: "5. Nutzung unserer Inhalte", p: ["Unsere Texte, Leitfäden und Prompts sind urheberrechtlich geschützt. Du darfst sie für Dich nutzen, Links teilen und unsere E-Mails weiterleiten. Einen einzelnen Prompt darfst Du mit dem Hinweis „Curiact (curiact.com)“ teilen. Bitte veröffentliche keine ganzen Leitfäden oder Ausgaben erneut, verkaufe sie nicht und gib sie nicht ohne unsere schriftliche Erlaubnis als Deine eigenen aus."] },
      { h: "6. Der Newsletter", p: ["Der Newsletter ist kostenlos. Du meldest Dich an, indem Du Deine E-Mail-Adresse bestätigst, und kannst Dich jederzeit über den Link in jeder E-Mail abmelden. Wir können Inhalt, Häufigkeit oder Format ändern oder den Dienst einstellen; vor einer Einstellung informieren wir die Abonnenten. Wie wir mit Deinen Daten umgehen, steht in unserer [Datenschutzerklärung](/privacy?lang=de)."] },
      { h: "7. Links zu anderen Websites", p: ["Wir verlinken auf andere Websites, etwa Gesundheitsorganisationen, Quellen und KI-Tools. Für deren Inhalte und Datenschutzpraktiken sind wir nicht verantwortlich."] },
      { h: "8. Haftung", p: ["Curiact ist ein kostenloser Bildungsdienst. Wir haften nicht für Entscheidungen, die Du auf Grundlage unserer Inhalte oder der Antworten einer KI triffst. Nichts in diesen Bedingungen beschränkt eine Haftung, die wir gesetzlich nicht beschränken dürfen, einschließlich der Haftung für Vorsatz, grobe Fahrlässigkeit oder Verletzungen von Leben, Körper oder Gesundheit."] },
      { h: "9. Änderungen dieser Bedingungen", p: ["Wir können diese Bedingungen aktualisieren. Das Datum oben zeigt die aktuelle Fassung. Wenn eine Änderung für Abonnenten wichtig ist, sagen wir es zuerst im Newsletter."] },
      { h: "10. Anwendbares Recht", p: ["Für diese Bedingungen gilt italienisches Recht. Wenn Du als Verbraucherin oder Verbraucher in einem anderen EU-Land lebst, behältst Du den Schutz der zwingenden Verbraucherschutzvorschriften dieses Landes und kannst dessen Gerichte anrufen. Wenn etwas schiefläuft, schreib uns bitte zuerst: Das meiste lässt sich schnell lösen."] },
      { h: "11. Sprachen", p: ["Diese Bedingungen gibt es auf Englisch, Italienisch und Deutsch. Bei Abweichungen gilt die englische Fassung."] },
      { h: "12. Kontakt", p: ["{mail}"] },
    ],
  },
};
