import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { CTABanner } from "@/components/sections/CTABanner";
import { Accordion } from "@/components/ui/Accordion";
import { FaqJumpNav } from "@/components/faq/FaqJumpNav";
import { SERVICES } from "@/lib/constants";
import { getServiceContent } from "@/lib/service-content";
import { IMAGES } from "@/lib/images";
import { GENERAL_FAQS } from "@/lib/faqs";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about insurance, financing, first visits, and every service we offer at Brightside Dental in Sacramento, CA.",
  alternates: { canonical: "/faq" },
};

export default function FAQPage() {
  const serviceGroups = SERVICES.map((service) => ({
    service,
    content: getServiceContent(service.slug),
  })).filter((g) => g.content);

  const groups = [
    {
      id: "general",
      label: "General",
      title: "Insurance, cost, and getting started",
      href: null,
      items: GENERAL_FAQS,
    },
    ...serviceGroups.map(({ service, content }) => ({
      id: service.slug,
      label: service.name,
      title: service.tagline,
      href: `/services/${service.slug}`,
      items: content!.faqs,
    })),
  ];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: groups.flatMap((g) => g.items).map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <PageHero
        title="Questions, answered"
        subtitle="Answers to the questions patients ask us most about insurance, cost, first visits, and each of our services. If yours isn't here, call the office."
        image={IMAGES.office.consultation}
      />

      <FaqJumpNav
        groups={groups.map(({ id, label }) => ({ id, label }))}
      />

      <div className="bg-white py-14 sm:py-20 md:py-24">
        <div className="container-page grid gap-20 sm:gap-28">
          {groups.map(({ id, label, title, href, items }) => (
            <section
              key={id}
              id={id}
              aria-labelledby={`${id}-heading`}
              className="grid scroll-mt-36 gap-6 lg:grid-cols-[1fr_1.6fr] lg:gap-16"
            >
              <div className="lg:sticky lg:top-40 lg:self-start">
                <h2 id={`${id}-heading`} className="text-[clamp(2rem,3.6vw,2.75rem)] font-extrabold">
                  {title}
                </h2>
                {href && (
                  <Link href={href} className="text-link mt-3">
                    More about {label.toLowerCase()}
                  </Link>
                )}
              </div>
              <Accordion items={items} />
            </section>
          ))}
        </div>
      </div>

      <CTABanner
        heading="Still have questions?"
        subtext="Call the office and someone at our front desk will walk you through it."
      />
    </>
  );
}
