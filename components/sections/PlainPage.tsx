import type { ReactNode } from "react";
import { PageHero } from "./PageHero";

/** Privacy, terms and accessibility: a heading on the left, plain words on the right. */
export function PlainPage({ title, subtitle, sections }: {
  title: string;
  subtitle: string;
  sections: { title: string; content: ReactNode }[];
}) {
  return (
    <>
      <PageHero title={title} subtitle={subtitle} />
      <div className="bg-white section-y">
        <div className="container-page">
          <div className="rows">
            {sections.map((s) => (
              <section key={s.title} className="grid gap-3 py-8 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
                <h2 className="text-2xl sm:text-3xl">{s.title}</h2>
                <div className="max-w-[62ch] space-y-3 text-lg">{s.content}</div>
              </section>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
