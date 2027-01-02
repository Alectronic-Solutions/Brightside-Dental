/* eslint-disable @next/next/no-img-element -- srcset is hand-set so phones get the small file */
import type { ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { BASE_PATH } from "@/lib/base-path";
import { PRACTICE } from "@/lib/constants";

interface CTABannerProps {
  heading?: ReactNode;
  subtext?: string;
  /** The tooth rolls in beside the words. The home page already has one. */
  tooth?: boolean;
  /** Puts a phone call first, for people who should not be filling in a form. */
  urgent?: boolean;
}

export function CTABanner({
  heading = "Book your first visit",
  subtext = "New patients are welcome. No insurance? Ask us about payment plans.",
  tooth = true,
  urgent = false,
}: CTABannerProps) {
  return (
    <section className={`relative overflow-hidden bg-sun text-navy ${tooth ? "pb-64 pt-16 md:py-32" : "py-16 md:py-24"}`}>
      {tooth && (
        <img
          src={`${BASE_PATH}/images/tooth/whole-800.webp`}
          srcSet={`${BASE_PATH}/images/tooth/whole-480.webp 480w, ${BASE_PATH}/images/tooth/whole-800.webp 800w`}
          sizes="(min-width: 1024px) 420px, (min-width: 768px) 320px, 240px"
          width={800}
          height={1182}
          alt=""
          loading="lazy"
          className="rolls pointer-events-none absolute left-1/2 top-[calc(100%-15rem)] h-auto w-[15rem] -translate-x-1/2 md:left-auto md:right-[max(2rem,calc((100vw-80rem)/2))] md:bottom-[-2rem] md:top-auto md:w-[20rem] md:translate-x-0 lg:bottom-auto lg:top-[-3rem] lg:w-[26rem]"
        />
      )}
      <div className={`container-page relative grid gap-8 ${tooth ? "" : "items-end md:grid-cols-[1fr_auto]"}`}>
        <div>
          <h2 className="max-w-[16ch] text-[clamp(2.5rem,6vw,4.75rem)] font-extrabold leading-[0.98]">{heading}</h2>
          <p className={`mt-5 max-w-[48ch] text-lg ${tooth ? "md:max-w-[32ch] lg:max-w-[48ch]" : ""}`}>{subtext}</p>
        </div>
        <div className={`flex flex-col gap-3 sm:flex-row ${tooth ? "" : "md:flex-col"}`}>
          <Button href={urgent ? PRACTICE.phoneHref : "/contact"} size="lg" className="!bg-navy !text-white hover:!bg-teal-dark">
            {urgent ? `Call ${PRACTICE.phone}` : "Book a visit"}
          </Button>
          <Button href={PRACTICE.smsHref} size="lg" variant="outline">
            {urgent ? "Text us" : `Text ${PRACTICE.phone}`}
          </Button>
        </div>
      </div>
    </section>
  );
}
