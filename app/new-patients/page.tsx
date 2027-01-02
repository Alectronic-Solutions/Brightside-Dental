import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { Grow } from "@/components/sections/Grow";
import { CTABanner } from "@/components/sections/CTABanner";
import { Button } from "@/components/ui/Button";
import { IMAGES } from "@/lib/images";
import { PRACTICE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "New Patients",
  description:
    "New to Brightside Dental in Sacramento, CA? Learn what to expect on your first visit, how insurance works, ways to pay over time, and what to bring.",
  alternates: { canonical: "/new-patients" },
};

const STEPS = [
  {
    title: "Book online or call",
    detail: "Pick a time that works for you. We confirm every request within one hour during office hours.",
  },
  {
    title: "Fill out forms at home",
    detail: "We email you a secure link for your health history and insurance details. It takes about ten minutes, and there is no clipboard in the waiting room.",
  },
  {
    title: "Come in for about an hour",
    detail: "A full exam, digital X-rays, and a cleaning. Then we go over anything we found and what it would cost.",
  },
  {
    title: "Hear from us by text",
    detail: "After that, you get appointment reminders by text. Reply to move your visit.",
  },
];

const COVERAGE = [
  {
    title: "We check your benefits first",
    detail: "Before any treatment we confirm your annual maximum and how much of it you have left.",
  },
  {
    title: "We file the claims",
    detail: "Claims go straight to your insurer from our office, so you are not waiting on a reimbursement check.",
  },
  {
    title: "Cleanings are often covered",
    detail: "Many PPO plans pay for two cleanings a year in full, along with exams and X-rays.",
  },
];

const BRING = [
  "A photo ID",
  "Your dental insurance card",
  "A list of the medications you take",
  "Your previous dentist's name, so we can request recent X-rays",
];

export default function NewPatientsPage() {
  return (
    <>
      <PageHero
        title="Your first visit"
        subtitle="How to book, what to fill out ahead of time, and what happens when you get here. We go over costs with you before any treatment is scheduled."
        image={IMAGES.office.smile2}
      >
        <Button href="/contact" size="lg">
          Book a visit
        </Button>
        <Button href={PRACTICE.phoneHref} size="lg" variant="ghost">
          Call {PRACTICE.phone}
        </Button>
      </PageHero>

      <section className="bg-white section-y">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <h2 className="title-lg lg:sticky lg:top-28 lg:self-start">Four steps, one hour in the chair</h2>
          <ol className="rows">
            {STEPS.map((step, i) => (
              <li key={step.title} className="grid grid-cols-[3.25rem_1fr] gap-x-4 py-7 sm:grid-cols-[6rem_1fr] sm:py-9">
                <span aria-hidden="true" className="font-display text-[3.5rem] font-extrabold leading-[0.8] text-teal-field sm:text-[5.5rem]">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-2xl sm:text-3xl">{step.title}</h3>
                  <p className="mt-2 max-w-[48ch] text-lg">{step.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Grow image={IMAGES.office.smile1} focus={80}>About an hour later, you leave with a plan and a price.</Grow>

      <section id="insurance" className="scroll-mt-24 bg-teal-light section-y">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div>
            <h2 className="title-lg">Do you take my insurance?</h2>
            <p className="mt-5 max-w-[42ch] text-lg">
              We work with most PPO plans. Tell us who you have and we will check your benefits before you book.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Button href="/contact" variant="outline">
                Check my benefits
              </Button>
              <Link href="/faq" className="text-link">
                All questions
              </Link>
            </div>
          </div>
          <div className="rows">
            {COVERAGE.map((c) => (
              <div key={c.title} className="py-6">
                <h3 className="text-2xl">{c.title}</h3>
                <p className="mt-2 max-w-[56ch]">{c.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="financing" aria-labelledby="financing-title" className="on-dark scroll-mt-24 bg-navy text-white section-y">
        <div className="container-page">
          <h2 id="financing-title" className="title-lg !text-white">Two ways to pay over time</h2>
          <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-16">
            <Plan figure="$99 down" name="Our own payment plan">
              Then monthly payments over the length of your treatment. No outside lender and no hard credit check.
            </Plan>
            <Plan figure="0% interest" name="Healthcare credit line">
              For 12 months on qualifying treatment plans. You apply in minutes, and most decisions are instant.
            </Plan>
          </div>
          <p className="mt-10 text-white/80">Sample terms for this demo site.</p>
        </div>
      </section>

      <section className="bg-white section-y">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <h2 className="title-lg">What to bring</h2>
          <ul className="rows text-xl font-medium text-navy">
            {BRING.map((item) => (
              <li key={item} className="py-5">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTABanner
        heading="Ready when you are"
        subtext="Request a time online and we will call to confirm, usually within the hour during office hours."
      />
    </>
  );
}

function Plan({ figure, name, children }: { figure: string; name: string; children: React.ReactNode }) {
  return (
    <div className="border-t-2 border-white/40 pt-6">
      <h3 className="text-2xl !text-white">{name}</h3>
      <p className="mt-4 whitespace-nowrap font-display text-[clamp(3.25rem,7.4vw,5.75rem)] font-extrabold leading-none tracking-[-0.04em] text-sun">
        {figure}
      </p>
      <p className="mt-4 max-w-[42ch] text-lg">{children}</p>
    </div>
  );
}
