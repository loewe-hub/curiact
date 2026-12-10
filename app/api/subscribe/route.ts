import { NextResponse } from "next/server";
import { brand } from "@/config/brand";
import { COUNTRIES, REASONS } from "@/content/signup";
import { toLang } from "@/lib/i18n";
import { createGuideToken } from "@/lib/token";

// Creates a double opt-in request in Brevo. The contact only joins the list after
// clicking the confirmation link. GUIDE_URL is stored on the contact so the welcome
// email can link to the guide with {{ contact.GUIDE_URL }}.
//
// Env: BREVO_API_KEY, BREVO_NEWSLETTER_LIST_ID (weekly), BREVO_DOI_TEMPLATE_ID, SITE_URL.
// Optional: BREVO_DOI_TEMPLATE_ID_IT / _DE (confirmation email in the sign-up page's language;
// unset = the EN template), BREVO_LIST_ID (guide list, legacy), GUIDE_SECRET.
// Without BREVO_API_KEY: mock mode (logs only) locally and on previews; error in production.

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }

  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200) {
    return NextResponse.json({ error: "invalid_email" }, { status: 400 });
  }
  // Newsletter is a separate, optional opt-in. The guide itself only needs the email.
  const weekly = body.weekly === true;
  const guide = body.guide !== false; // default: the guide form
  if (!weekly && !guide) {
    return NextResponse.json({ error: "nothing_selected" }, { status: 400 });
  }
  const country = (COUNTRIES as readonly string[]).includes(String(body.country)) ? String(body.country) : "OTHER";
  const reason = (REASONS as readonly string[]).includes(String(body.reason)) ? String(body.reason) : "";
  const lang = toLang(body.lang);

  const guideUrl = `${brand.siteUrl}/g/${createGuideToken()}`;

  const apiKey = process.env.BREVO_API_KEY;
  if (!apiKey) {
    // Never pretend a sign-up worked on the live site: a missing key must be visible.
    if (process.env.VERCEL_ENV === "production") {
      console.error("[subscribe] BREVO_API_KEY missing in production");
      return NextResponse.json({ error: "not_configured" }, { status: 500 });
    }
    console.log("[subscribe:mock]", { country, reason, lang, weekly, guide });
    return NextResponse.json({ ok: true, mock: true });
  }

  // One sign-up since 25 Nov: the weekly list. BREVO_LIST_ID (guide list) is only needed
  // if a form still asks for the guide; the weekly list falls back to it if unset.
  const baseTemplateId = Number(process.env.BREVO_DOI_TEMPLATE_ID);
  const langTemplateId = lang === "it" ? Number(process.env.BREVO_DOI_TEMPLATE_ID_IT) : lang === "de" ? Number(process.env.BREVO_DOI_TEMPLATE_ID_DE) : 0;
  const templateId = langTemplateId || baseTemplateId;
  const guideListId = Number(process.env.BREVO_LIST_ID) || 0;
  const weeklyListId = Number(process.env.BREVO_NEWSLETTER_LIST_ID) || guideListId;
  const listIds = [...new Set([...(guide ? [guideListId] : []), ...(weekly ? [weeklyListId] : [])])].filter(Boolean);
  if (!templateId || listIds.length === 0 || (guide && !guideListId)) {
    console.error("[subscribe] Brevo list or template ID missing", { templateId: !!templateId, guideListId: !!guideListId, weeklyListId: !!weeklyListId });
    return NextResponse.json({ error: "not_configured" }, { status: 500 });
  }

  const res = await fetch("https://api.brevo.com/v3/contacts/doubleOptinConfirmation", {
    method: "POST",
    headers: { "api-key": apiKey, "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      email,
      attributes: { COUNTRY: country, REASON: reason, LANGUAGE: lang, GUIDE_URL: guide ? guideUrl : "", WEEKLY_OPT_IN: weekly },
      includeListIds: listIds,
      templateId,
      redirectionUrl: `${brand.siteUrl}/confirmed${lang === "en" ? "" : `?lang=${lang}`}`,
    }),
  });

  if (!res.ok) {
    console.error("[subscribe] Brevo error", res.status, await res.text().catch(() => ""));
    return NextResponse.json({ error: "provider_error" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
