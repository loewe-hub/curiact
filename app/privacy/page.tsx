import { SimplePage } from "@/components/SimplePage";
import { brand } from "@/config/brand";

export const metadata = { title: "Privacy notice", description: "How Curiact handles your sign-up data. We never ask for health information." };

// Approved text (Christian, 1 Dec 2026; claude/privacy-terms.md). Lawyer review before monetising (roadmap #35).
// IT/DE before the Italian launch. Open: Porkbun's transfer basis.
const UPDATED = "1 December 2026";

const H = ({ children }: { children: React.ReactNode }) => <h2 style={{ fontSize: "var(--fs-h3)" }}>{children}</h2>;
const Mail = () => <a href={`mailto:${brand.senderEmail}`}>{brand.senderEmail}</a>;
const Ext = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>
);

export default function Privacy() {
  return (
    <SimplePage lang="en">
      <h1 style={{ fontSize: "var(--fs-h2)" }}>Privacy notice</h1>
      <p className="tiny subtle">Last updated: {UPDATED}</p>

      <H>Who is responsible</H>
      <p className="muted">
        Curiact is published by {brand.publisher}, {brand.address}, {brand.vatNumber}, who is the data controller. Contact: <Mail />.
      </p>

      <H>In short</H>
      <ul className="muted stack" style={{ gap: 6, paddingLeft: 20 }}>
        <li>We collect your email address, country, language and, if you choose, why you signed up. Nothing else.</li>
        <li>We never ask for your test results or other health information. Please don't send them.</li>
        <li>We count email opens and clicks only in total, never per person.</li>
        <li>This website sets no tracking cookies.</li>
        <li>You can unsubscribe in one click, and we delete your details within 30 days.</li>
      </ul>

      <H>What we collect and why</H>
      <ol className="muted stack" style={{ gap: 10, paddingLeft: 20 }}>
        <li>
          <strong>Your sign-up.</strong> Your email address, your country, the language of the page you signed up on and, if you choose, why you signed up. We use them to send you the weekly newsletter you asked for, and to decide which countries and languages to write for. Legal basis: your consent (Art. 6(1)(a) GDPR), confirmed by clicking the link in our confirmation email. We record when you confirmed, so we can show that you asked for it.
        </li>
        <li>
          <strong>Sending our emails.</strong> Our email service records whether each email was delivered or bounced, and whether you unsubscribed. We use this to keep the list working and to respect your choice. Legal basis: our legitimate interest in running the newsletter properly (Art. 6(1)(f) GDPR). Our emails contain a small tracking image and tracked links, but they are set to anonymous: we see only total opens and clicks, never whether you opened an email or clicked a link.
        </li>
        <li>
          <strong>Emails you send us.</strong> If you write to <Mail />, we use your message and address to answer you. Legal basis: our legitimate interest in replying (Art. 6(1)(f) GDPR).
        </li>
        <li>
          <strong>Using this website.</strong> Our analytics count page views, referring sites, countries and device types in total. They set no cookies and don't identify you. Our host also processes technical data, such as your IP address, to deliver the site and keep it secure. Legal basis: our legitimate interest in a secure website and in knowing which pages help (Art. 6(1)(f) GDPR).
        </li>
      </ol>

      <H>What we never collect</H>
      <p className="muted">
        We never ask for test results, diagnoses or other health information, and we don't store them. If you send us any, we delete it and don't use it.
      </p>

      <H>The AI tools you use</H>
      <p className="muted">
        Our prompts are meant for the AI you already use. The AI buttons on our site copy the prompt and open ChatGPT, Claude, Gemini, Copilot or Perplexity. We see nothing of what you share there. Those services are run by other companies under their own privacy terms. Our guide <a href="/share-safely">Your health data and your AI</a> shows how to share less.
      </p>

      <H>Who helps us</H>
      <ul className="muted stack" style={{ gap: 8, paddingLeft: 20 }}>
        <li><strong>Brevo</strong> (Sendinblue SAS, trading as Brevo, Paris, France) sends our emails and stores the subscriber list on servers in the EU.</li>
        <li><strong>Vercel</strong> (Vercel Inc., USA) hosts this website and runs its analytics. Transfers to the USA are covered by the EU-US Data Privacy Framework, under which Vercel is certified, and by the EU's Standard Contractual Clauses.</li>
        <li><strong>Porkbun</strong> (Porkbun LLC, USA) forwards emails sent to {brand.senderEmail} to our mailbox at Apple iCloud (Apple Distribution International Ltd, Ireland).</li>
      </ul>
      <p className="muted">They act only on our instructions. We never sell your personal data or share it for advertising.</p>

      <H>How long we keep it</H>
      <ul className="muted stack" style={{ gap: 8, paddingLeft: 20 }}>
        <li><strong>Your sign-up details:</strong> while you're subscribed. When you unsubscribe, emails stop straight away, and we delete your details, including the record of your confirmation, within 30 days.</li>
        <li><strong>Emails you send us:</strong> up to 12 months after our last exchange, unless we need them longer to deal with a request of yours. Health information in them is deleted as soon as we see it.</li>
        <li><strong>Technical data on our host:</strong> only as long as needed for security, under our host's own retention rules.</li>
      </ul>

      <H>Age</H>
      <p className="muted">Curiact is for people aged 16 and over. Please don't sign up if you're younger.</p>

      <H>Your rights</H>
      <p className="muted">
        You can ask to see, correct or delete your data, to restrict its use, or to receive a copy. You can object at any time to the uses based on our legitimate interest. You can withdraw your consent at any time, without affecting what we did before. Every email has an unsubscribe link. For anything else, write to <Mail />; we answer within one month. You can also complain to the Italian data protection authority, the <Ext href="https://www.garanteprivacy.it">Garante per la protezione dei dati personali</Ext>, or to the authority where you live.
      </p>

      <H>Changes</H>
      <p className="muted">
        If we change how we use your data, we update this page and its date. If a change matters to subscribers, we say so in the newsletter first.
      </p>
    </SimplePage>
  );
}
