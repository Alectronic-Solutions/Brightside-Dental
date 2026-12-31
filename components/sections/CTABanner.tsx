import { Button } from "@/components/ui/Button";
import { PRACTICE } from "@/lib/constants";

interface CTABannerProps {
  heading?: string;
  subtext?: string;
}

export function CTABanner({
  heading = "Book your first visit",
  subtext = "New patients are welcome. No insurance? Ask us about payment plans.",
}: CTABannerProps) {
  return (
    <section className="bg-sun py-16 text-navy md:py-24">
      <div className="container-page grid items-end gap-8 md:grid-cols-[1fr_auto]">
        <div>
          <h2 className="max-w-[16ch] text-[clamp(2.5rem,6vw,4.75rem)] font-extrabold leading-[0.98]">{heading}</h2>
          <p className="mt-5 max-w-[48ch] text-lg">{subtext}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row md:flex-col">
          <Button href="/contact" size="lg" className="!bg-navy !text-white hover:!bg-teal-dark">
            Book a visit
          </Button>
          <Button href={PRACTICE.smsHref} size="lg" variant="outline">
            Text {PRACTICE.phone}
          </Button>
        </div>
      </div>
    </section>
  );
}
