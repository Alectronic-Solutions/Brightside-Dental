"use client";

import { useState } from "react";

/* Sample figures. The sample plan pays a share after a $50 deductible. */
const WORK: { id: string; label: string; lines: [string, number][]; covers: number }[] = [
  { id: "filling", label: "Filling", lines: [["Tooth-colored filling, back tooth", 220]], covers: 0.8 },
  { id: "crown", label: "Root canal and crown", lines: [["Root canal, back tooth", 1150], ["Crown", 1250]], covers: 0.5 },
];

const money = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });

const choice =
  "inline-flex min-h-12 cursor-pointer items-center rounded-xl border-2 border-navy px-4 font-semibold text-navy has-[:checked]:bg-navy has-[:checked]:text-white has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-[3px] has-[:focus-visible]:outline-navy";

export function Estimate() {
  const [workId, setWorkId] = useState("filling");
  const [insured, setInsured] = useState(true);
  const work = WORK.find((w) => w.id === workId) ?? WORK[0];
  const total = work.lines.reduce((sum, [, price]) => sum + price, 0);
  const planPays = insured ? Math.max(0, total - 50) * work.covers : 0;
  const due = total - planPays;

  return (
    <section className="bg-teal-light section-y">
      <div className="container-page grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="text-[clamp(2.25rem,5vw,3.75rem)] font-extrabold">You get the number before the chair tips back</h2>
          <p className="mt-5 max-w-[46ch] text-lg">
            Every plan is written down with your insurance already taken off. Take it home and think about it. Try one:
          </p>
          <fieldset className="mt-8">
            <legend className="mb-3 font-semibold text-navy">What do you need?</legend>
            <div className="flex flex-wrap gap-2">
              {WORK.map((w) => (
                <label key={w.id} className={choice}>
                  <input type="radio" name="work" className="sr-only" checked={w.id === workId} onChange={() => setWorkId(w.id)} />
                  {w.label}
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset className="mt-6">
            <legend className="mb-3 font-semibold text-navy">Do you have dental insurance?</legend>
            <div className="flex flex-wrap gap-2">
              {[true, false].map((v) => (
                <label key={String(v)} className={choice}>
                  <input type="radio" name="insured" className="sr-only" checked={insured === v} onChange={() => setInsured(v)} />
                  {v ? "Yes, a PPO" : "No"}
                </label>
              ))}
            </div>
          </fieldset>
        </div>

        <div className="bg-white p-6 text-navy shadow-[0_30px_60px_-30px_rgba(14,31,61,0.45)] sm:p-10" aria-live="polite">
          <div className="flex items-baseline justify-between gap-4 border-b-2 border-navy pb-4">
            <p className="font-display text-2xl font-bold">Treatment estimate</p>
            <p className="text-sm">Sample figures</p>
          </div>
          <dl className="tabular-nums">
            {work.lines.map(([label, price]) => (
              <div key={label} className="flex justify-between gap-6 border-b border-navy/15 py-4">
                <dt>{label}</dt>
                <dd>{money(price)}</dd>
              </div>
            ))}
            <div className="flex justify-between gap-6 border-b border-navy/15 py-4">
              <dt>{insured ? "Your insurance pays" : "Insurance"}</dt>
              <dd>{insured ? `-${money(planPays)}` : "None"}</dd>
            </div>
            <div className="flex flex-wrap items-end justify-between gap-x-6 pt-6">
              <dt className="pb-1 text-lg font-semibold">You pay</dt>
              <dd className="font-display text-[clamp(2.75rem,8vw,4.5rem)] font-extrabold leading-none tracking-[-0.03em] text-teal-field">
                {money(due)}
              </dd>
            </div>
          </dl>
          <p className="mt-5 min-h-[3em] text-sm leading-relaxed text-warmgray">
            {due > 500
              ? `Or $99 down, then 12 monthly payments of ${money((due - 99) / 12)}.`
              : "Due the day of your visit."}
            {insured && ` This sample plan has a $50 deductible, then pays ${work.covers * 100}%.`}
          </p>
        </div>
      </div>
    </section>
  );
}
