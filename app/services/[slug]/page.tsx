import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/sections/PageHero";
import { Button } from "@/components/ui/Button";
import { Accordion } from "@/components/ui/Accordion";
import { BeforeAfter } from "@/components/ui/BeforeAfter";
import { CTABanner } from "@/components/sections/CTABanner";
import { SERVICES, getService, PRACTICE, SITE_URL } from "@/lib/constants";
import { getServiceContent } from "@/lib/service-content";
import { IMAGES } from "@/lib/images";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return {
    title: `${service.name} in Sacramento, CA`,
    description: `${service.description} ${service.name} at Brightside Dental in Sacramento, CA. ${service.tagline}.`,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getService(slug);
  const content = getServiceContent(slug);
  if (!service || !content) notFound();

  const related = SERVICES.filter((s) => s.slug !== service.slug);

  const serviceImageMap: Record<string, { src: string; card: string; alt: string }> = {
    "general-dentistry": IMAGES.services.general,
    "cosmetic-dentistry": IMAGES.services.cosmetic,
    "dental-implants": IMAGES.services.implants,
    invisalign: IMAGES.services.invisalign,
    "emergency-dentistry": IMAGES.services.emergency,
  };
  const heroImage = serviceImageMap[slug];

  /* JSON-LD: FAQ schema */
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: content.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };

  /* JSON-LD: BreadcrumbList */
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_URL}/services` },
      { "@type": "ListItem", position: 3, name: service.name, item: `${SITE_URL}/services/${slug}` },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <PageHero
        title={service.name}
        subtitle={service.tagline}
        image={heroImage}
      >
        {content.closing.urgent ? (
          <>
            <Button href={PRACTICE.phoneHref} size="lg">
              Call {PRACTICE.phone}
            </Button>
            <Button href="/contact" size="lg" variant="ghost">
              Book a visit
            </Button>
          </>
        ) : (
          <>
            <Button href="/contact" size="lg">
              Book a visit
            </Button>
            <Button href={PRACTICE.phoneHref} size="lg" variant="ghost">
              Call {PRACTICE.phone}
            </Button>
          </>
        )}
      </PageHero>

      <section id="what-to-expect" className="bg-white section-y">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="title-lg">What to expect</h2>
            <p className="mt-5 max-w-[46ch] text-lg">{content.intro}</p>
          </div>
          <ol className="rows">
            {content.steps.map((step, i) => (
              <li key={step.title} className="grid grid-cols-[3.25rem_1fr] gap-x-4 py-7 sm:grid-cols-[5rem_1fr]">
                <span aria-hidden="true" className="font-display text-[3.25rem] font-extrabold leading-[0.8] text-teal-field sm:text-[4.25rem]">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-2xl">{step.title}</h3>
                  <p className="mt-2 max-w-[52ch]">{step.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="before-after" className="on-dark bg-navy text-white section-y">
        <div className="container-page grid items-center gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <div>
            <h2 className="title-lg !text-white">Before and after</h2>
            <p className="mt-5 max-w-[40ch] text-lg">
              Drag the handle to compare. These are representative cases, not our patients, and your own plan depends on
              your teeth.
            </p>
          </div>
          <BeforeAfter
            beforeLabel={content.beforeLabel}
            afterLabel={content.afterLabel}
            photos={IMAGES.beforeAfter[slug]}
          />
        </div>
      </section>

      <section id="who-its-for" className="bg-teal-light section-y">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <h2 className="title-lg">{content.closing.urgent ? "Call us for any of these" : "A good fit if this is you"}</h2>
          <ul className="rows text-xl font-medium text-navy">
            {content.forYou.map((item) => (
              <li key={item} className="py-5">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="faqs" className="bg-white section-y">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <h2 className="title-lg">Questions people ask</h2>
          <Accordion items={content.faqs} />
        </div>
      </section>

      <CTABanner
        heading={content.closing.heading}
        subtext={content.closing.text}
        urgent={content.closing.urgent}
        tooth={!content.closing.urgent}
      />

      <nav aria-labelledby="related" className="bg-white section-y">
        <div className="container-page">
          <h2 id="related" className="title-lg">Something else?</h2>
          <ul className="rows mt-8">
            {related.map((r) => (
              <li key={r.slug}>
                <Link
                  href={`/services/${r.slug}`}
                  className="group grid gap-x-14 py-5 md:grid-cols-2 md:items-baseline"
                >
                  <span className="font-display text-[clamp(1.6rem,3vw,2.4rem)] font-bold leading-tight tracking-[-0.02em] text-navy group-hover:text-teal-field">
                    {r.name}
                  </span>
                  <span className="text-lg">{r.tagline}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </>
  );
}
