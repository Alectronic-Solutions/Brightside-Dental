import Link from "next/link";
import { Accordion } from "@/components/ui/Accordion";
import { OpenNow } from "@/components/ui/OpenNow";
import { PRACTICE } from "@/lib/constants";
import { GENERAL_FAQS } from "@/lib/faqs";

const PICK = [1, 2, 3, 5];

export function BeforeYouBook() {
  return (
    <section className="border-t border-navy/10 bg-white section-y">
      <div className="container-page grid gap-14 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
        <div>
          <h2 className="mb-8 text-[clamp(2.25rem,5vw,3.75rem)] font-extrabold">Before you book</h2>
          <Accordion items={PICK.map((i) => GENERAL_FAQS[i])} />
          <Link href="/faq" className="mt-6 inline-flex min-h-11 items-center font-semibold text-navy underline decoration-2 underline-offset-[6px] hover:text-teal-field">
            All questions
          </Link>
        </div>
        <div className="on-dark self-start rounded-3xl bg-teal-field p-7 text-white sm:p-9">
          <OpenNow className="font-display text-3xl font-bold leading-tight" />
          <dl className="mt-6">
            {Object.entries(PRACTICE.hours).map(([days, time]) => (
              <div key={days} className="flex justify-between gap-4 border-t border-white/30 py-3">
                <dt>{days}</dt>
                <dd className="font-semibold">{time}</dd>
              </div>
            ))}
          </dl>
          <p className="border-t border-white/30 pt-5">
            {PRACTICE.address}. In pain right now?{" "}
            <a href={PRACTICE.phoneHref} className="whitespace-nowrap font-semibold underline decoration-2 underline-offset-4">
              Call {PRACTICE.phone}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
