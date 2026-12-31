import { PRACTICE, SERVICES } from "./constants";
import { WORK } from "./estimate";
import { GENERAL_FAQS } from "./faqs";
import { SERVICE_CONTENT } from "./service-content";
import { STAGES } from "./stages";

/* What the AI chat may say about Brightside. Built from the same files as the
   pages and published at /chat-profile.json, where the chat service reads it,
   so a price changed here changes in the chat too. */

const usd = (n: number) => `$${n.toLocaleString("en-US")}`;
const qa = (list: { q: string; a: string }[]) => list.map((f) => `Q: ${f.q}\nA: ${f.a}`).join("\n");

const priceLine = (work: (typeof WORK)[number]) => {
  const total = work.lines.reduce((sum, [, price]) => sum + price, 0);
  const parts = work.lines.length > 1 ? ` (${work.lines.map(([label, price]) => `${label.toLowerCase()} ${usd(price)}`).join(" plus ")})` : "";
  return `${work.label}: ${usd(total)}${parts}, or ${usd(total - (total - 50) * work.covers)} with the sample PPO plan ($50 deductible, then it pays ${work.covers * 100}%).`;
};

const facts = `${PRACTICE.name}, a dental office in ${PRACTICE.address}. The site gives only the city, no street address.
Phone, call or text: ${PRACTICE.phone}
Hours: ${Object.entries(PRACTICE.hours).map(([days, time]) => `${days} ${time}`).join("; ")}.
Dr. Angela Chen is the dentist, Maria Reyes is the hygienist, and Jordan Tran runs the front desk and checks benefits.

SAMPLE PRICES (before insurance)
${STAGES.slice(0, 2).map((s) => `${s.what} ${s.price}.`).join("\n")}
${WORK.map(priceLine).join("\n")}
There is no listed price for implants, clear aligners, veneers, whitening, extractions or an emergency visit. Those get a written estimate after an exam.

FIRST VISIT
About an hour: exam, digital X-rays and a cleaning, then a written plan with costs. Health forms come by secure link and take about ten minutes at home.
Bring a photo ID, your insurance card, a list of medications, and your previous dentist's name.

COMMON QUESTIONS
${qa(GENERAL_FAQS)}

SERVICES
${SERVICES.map((s) => `${s.name} (page: /services/${s.slug})\n${SERVICE_CONTENT[s.slug].intro}\n${qa(SERVICE_CONTENT[s.slug].faqs)}`).join("\n\n")}`;

// Answered word for word, without the AI, so it is never wrong or slow.
const DANGER = [
  "\\b(can.?t|cannot|can not|hard to|trouble|difficulty|struggling to|hurts to)\\b[^.?!]{0,15}\\b(breathe|breathing|swallow)",
  "\\b(swelling|swollen|swelled)\\b[^.?!]{0,40}\\b(eyes?|neck|throat|tongue|spread\\w*|fever)\\b",
  "\\b(eyes?|neck|throat|tongue|fever)\\b[^.?!]{0,40}\\b(swelling|swollen|swelled)\\b",
  "\\bbleeding\\b[^.?!]{0,30}\\b(won.?t|will not|not|doesn.?t|hasn.?t|isn.?t)\\b[^.?!]{0,10}\\bstop",
  "\\b(can.?t|cannot|won.?t) stop[^.?!]{0,20}\\bbleeding",
  "\\b(broke|broken|dislocated)\\b[^.?!]{0,12}\\bjaw\\b|\\bjaw\\b[^.?!]{0,12}\\b(broke|broken|dislocated)\\b",
  "\\b(passed out|unconscious|chest pain)\\b",
  "no puedo (respirar|tragar)|no (para|deja) de sangrar",
].join("|");

export const CHAT_PROFILE = {
  name: PRACTICE.name,
  phone: PRACTICE.phone,
  tz: "America/Los_Angeles",
  // Day 0 is Sunday. Hours are 24-hour numbers.
  hours: { 1: [8, 17], 2: [8, 17], 3: [8, 17], 4: [8, 17], 5: [8, 14] },
  next: "the form on /contact or a call",
  pages: `/services, /new-patients, /about, /faq, /contact, ${SERVICES.map((s) => `/services/${s.slug}`).join(", ")}`,
  rules: `- Every price is a sample. Say "sample price" when you give one, and never guess a price that is not listed.
- Never diagnose, say whether a symptom is serious or can wait, or suggest a medicine or a dose. Say a dentist has to look at it.
- If someone has a real toothache or injury, remind them this office is made up and they should call their own dentist, or 911 in an emergency.
- For a knocked-out tooth, give the steps in the facts first, say a baby tooth must never be put back in, then say to reach a real dentist right away.
- Never name an insurance company as accepted or not accepted.`,
  danger: {
    test: DANGER,
    reply:
      "This could be an emergency. Call 911 or go to the nearest emergency room now. Trouble breathing or swallowing, swelling that is spreading, bleeding that won't stop, and a badly hurt jaw should not wait for a dentist. Brightside is a made-up office, so nobody here can help you. If you only have a general question, ask it again in different words.",
  },
  facts,
};
