import type { Metadata } from "next";
import { BeforeYouBook } from "@/components/home/BeforeYouBook";
import { Estimate } from "@/components/home/Estimate";
import { Opening } from "@/components/home/Opening";
import { People } from "@/components/home/People";
import { Reasons } from "@/components/home/Reasons";
import { ToothStory } from "@/components/home/ToothStory";
import { CTABanner } from "@/components/sections/CTABanner";

export const metadata: Metadata = {
  title: { absolute: "Brightside Dental | Dentist in Sacramento, CA (demo site)" },
  description:
    "See your tooth on screen, hear the problem in plain words, and get the price before any work starts. Brightside is a fictional practice and a demo site by Alectronic Solutions.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Opening />
      <ToothStory />
      <CTABanner tooth={false} heading={<>Come in at $45, not <span className="strike">$2,400</span></>} subtext="Most of these start as something you can't feel. A checkup is how we find it first." />
      <Reasons />
      <Estimate />
      <People />
      <BeforeYouBook />
    </>
  );
}
