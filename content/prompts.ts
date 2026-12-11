// Prompt pages /p/<slug> (1 Dec 2026): the "Copy the prompt and open your AI" button in each weekly issue lands here.
// EN only for now; IT/DE once the issue translations are approved. Prompt texts come from the approved issue docs.
import { AREAS, ND, type AreaId } from "@/content/areas";

export type PromptPage = {
  slug: string;
  issue: number;
  title: string;
  lead: string;
  prompt: string;
  followUp?: string; // optional "Then: what you can do yourself"
  followNote?: string; // shown instead when there is no follow-up
  guide: AreaId;
  guideLabel: string;
};

const CLOSE = `${ND.en.replace(/\.$/, "")}. Keep the tone calm. If I haven't shared my report yet, wait for it before you answer.`;

export const PROMPTS: PromptPage[] = [
  {
    slug: "join-the-dots",
    issue: 1,
    title: "Join the dots on your blood test",
    lead: "One prompt for your whole report: sorted by health area, what's outside the range and why, which values belong together, and what to ask your doctor.",
    prompt: AREAS["your-blood-test"].prompt.en,
    followUp: AREAS["your-blood-test"].followUp.en,
    guide: "your-blood-test",
    guideLabel: "Read the Your blood test guide",
  },
  {
    slug: "heart-more-than-one-number",
    issue: 2,
    title: "Your heart has more than one number",
    lead: "Which inputs go into a heart risk score, which are on your report, and which you need to bring yourself.",
    prompt: `Here is my blood test with the lab's reference ranges: [screenshot or typed values, without your name, date of birth or clinic details]. Focus on my heart risk, in plain words, in under 500 words.
1. Start with two sentences on the overall picture.
2. List the inputs that go into a cardiovascular risk score like SCORE2, and which guideline applies where I live (in Europe, the ESC guidelines). For each input, say whether it's on my report or measured elsewhere.
3. Ask me for the missing ones, one at a time: blood pressure (home readings if I have them), smoking, diabetes, and the age at which a parent or sibling had a heart attack.
4. Ask whether I have other conditions that can change heart risk, such as kidney disease, an inflammatory disease or complications in a past pregnancy.
5. Explain why my LDL target depends on my overall risk, not on the lab's range.
6. End with the 3 questions most worth asking my doctor.
${CLOSE}`,
    followUp: AREAS.heart.followUp.en,
    guide: "heart",
    guideLabel: "Read the Heart guide",
  },
  {
    slug: "trucks-and-load",
    issue: 3,
    title: "The trucks, not just the load",
    lead: "What LDL, HDL, non-HDL, triglycerides and ApoB each measure, and why a high HDL doesn't cancel out a high LDL.",
    prompt: `Here is my blood test with the lab's reference ranges: [screenshot or typed values, without your name, date of birth or clinic details]. Focus on my blood fats, in plain words, in under 500 words.
1. Start with two sentences on the overall picture.
2. Explain what LDL, HDL, non-HDL cholesterol, triglycerides and ApoB each measure. You can use the picture of trucks (the particles) and their load (the cholesterol).
3. Tell me which of these my report shows, and what ApoB or non-HDL would add to my LDL value.
4. Explain why a high HDL doesn't cancel out a high LDL.
5. Say whether my triglycerides could mean my LDL value under- or overstates the number of particles, as a question for my doctor, not a conclusion.
6. End with the 3 questions most worth asking my doctor.
${CLOSE}`,
    followUp: AREAS.heart.followUp.en,
    guide: "heart",
    guideLabel: "Read the Heart guide",
  },
  {
    slug: "lp-a-once",
    issue: 4,
    title: "Has your Lp(a) ever been measured?",
    lead: "Check your past reports for Lp(a), find out how testing works where you live, and what to ask your doctor, including about your family.",
    prompt: `Here are my past blood test reports with the lab's reference ranges: [screenshots or typed values, without your name, date of birth or clinic details]. I live in [region, country]. Focus on my blood fats, in plain words, in under 500 words.
1. Start with two sentences on the overall picture.
2. Explain what Lp(a) is, how it differs from LDL, and why it is mostly inherited.
3. Check whether Lp(a) was ever measured on my reports. If it was, explain what it measures without judging my value.
4. Ask me about heart attacks or strokes in my parents, siblings or grandparents, and at what age.
5. Tell me what current guidelines where I live say about testing Lp(a) (in Europe, ESC/EAS), and name the guideline and year.
6. Tell me how testing works where I live: whether the public health service covers it and in which cases, what a private test typically costs, and where people usually get it done (for example a lab or pharmacy). Search official sources, give me the links, and say when you're not sure or prices may have changed.
7. If my LDL or my family history raise the question of an inherited cause, say so as a question for my doctor, not a conclusion.
8. End with the 3 questions most worth asking my doctor, including whether my relatives should be checked.
${ND.en.replace(/\.$/, "")}. Keep the tone calm. If I haven't shared my reports yet, wait for them before you answer.`,
    followNote: "No \"what you can do yourself\" prompt this time: Lp(a) barely changes with lifestyle. For your other values, the Heart guide has one.",
    guide: "heart",
    guideLabel: "Read the Heart guide",
  },
];

export const PROMPT_BY_SLUG = Object.fromEntries(PROMPTS.map((p) => [p.slug, p])) as Record<string, PromptPage>;
