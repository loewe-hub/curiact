import { SimplePage } from "@/components/SimplePage";
import { brand } from "@/config/brand";

export const metadata = { title: "Terms of use", description: "The terms for using Curiact's free newsletter, guides and prompts." };

// Approved text (Christian, 1 Dec 2026; claude/privacy-terms.md). Lawyer review before monetising (roadmap #35).
// IT/DE before the Italian launch.
const UPDATED = "1 December 2026";

const H = ({ children }: { children: React.ReactNode }) => <h2 style={{ fontSize: "var(--fs-h3)" }}>{children}</h2>;
const Mail = () => <a href={`mailto:${brand.senderEmail}`}>{brand.senderEmail}</a>;

export default function Terms() {
  return (
    <SimplePage lang="en">
      <h1 style={{ fontSize: "var(--fs-h2)" }}>Terms of use</h1>
      <p className="tiny subtle">Last updated: {UPDATED}</p>

      <H>1. Who we are</H>
      <p className="muted">
        Curiact is a free weekly newsletter on preventive health, with open guides and prompts at curiact.com. It is published by {brand.publisher}, {brand.address}, {brand.vatNumber} (&ldquo;we&rdquo;). By using the site or subscribing, you accept these terms.
      </p>

      <H>2. Education, not medical advice</H>
      <p className="muted">
        Curiact explains health topics and suggests questions to ask. It does not diagnose, recommend treatments or set personal targets, and it does not create a doctor–patient relationship. Our content is general and may not fit your situation. Make health decisions with your doctor. If you have chest pain or sudden symptoms, call 112.
      </p>

      <H>3. Your AI, your choice</H>
      <p className="muted">
        Our prompts are meant for AI tools run by other companies, such as ChatGPT, Claude or Gemini. We don&rsquo;t control those tools or what they answer. An AI can be wrong, incomplete or out of date, even with a good prompt. Check what matters with your doctor. You decide what you share with an AI, under that company&rsquo;s terms.
      </p>

      <H>4. Accuracy</H>
      <p className="muted">
        We check facts against reliable sources and date our content. Medicine changes, and we can&rsquo;t promise that everything is complete or current. If you spot an error, tell us at <Mail />.
      </p>

      <H>5. Using our content</H>
      <p className="muted">
        Our texts, guides and prompts are protected by copyright. You may use them for yourself, share links and forward our emails. You may share a single prompt if you credit &ldquo;Curiact (curiact.com)&rdquo;. Please don&rsquo;t republish whole guides or issues, sell them or present them as your own without our written permission.
      </p>

      <H>6. The newsletter</H>
      <p className="muted">
        The newsletter is free. You subscribe by confirming your email address, and you can unsubscribe at any time with the link in every email. We may change the content, frequency or format, or stop the service, and we&rsquo;ll tell subscribers before we stop. How we handle your data is in our <a href="/privacy">privacy notice</a>.
      </p>

      <H>7. Links to other sites</H>
      <p className="muted">
        We link to other websites, such as health organisations, sources and AI tools. We are not responsible for their content or their privacy practices.
      </p>

      <H>8. Liability</H>
      <p className="muted">
        Curiact is a free educational service. We are not liable for decisions you make based on our content or on an AI&rsquo;s answers. Nothing in these terms limits liability that the law does not allow us to limit, including for intent, gross negligence, or harm to life, body or health.
      </p>

      <H>9. Changes to these terms</H>
      <p className="muted">
        We may update these terms. The date at the top shows the latest version. If a change matters to subscribers, we say so in the newsletter first.
      </p>

      <H>10. Applicable law</H>
      <p className="muted">
        These terms are governed by Italian law. If you are a consumer living in another EU country, you keep the protection of that country&rsquo;s mandatory consumer law and can go to its courts. If something goes wrong, please write to us first: most things are quickly solved.
      </p>

      <H>11. Contact</H>
      <p className="muted"><Mail /></p>
    </SimplePage>
  );
}
