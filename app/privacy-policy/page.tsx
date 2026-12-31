import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { PRACTICE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Brightside Dental is a fictional practice. The appointment form on this demo site does not send or save anything.",
  alternates: { canonical: "/privacy-policy" },
};

const SECTIONS = [
  {
    title: "What This Policy Covers",
    content: (
      <p className="text-warmgray">
        {PRACTICE.name} is a made-up dental office. This website is a demo built by Alectronic Solutions, so there is no practice behind it and no patient records.
      </p>
    ),
  },
  {
    title: "The Appointment Form",
    content: (
      <p className="text-warmgray">
        The form on the contact page is a working example. What you type stays in your browser, is never sent or saved, and is gone when you close or reload the page. Please use made-up details anyway.
      </p>
    ),
  },
  {
    title: "The AI Chat",
    content: (
      <p className="text-warmgray">
        Questions you type into the chat go to a service run by Alectronic Solutions on Cloudflare, where an AI model writes the answer. The messages are not saved. To stop abuse, the service counts messages for the day under a scrambled version of your IP address, then wipes the count. Please don&apos;t type health details or anything private.
      </p>
    ),
  },
  {
    title: "Phone and Email",
    content: (
      <p className="text-warmgray">
        The phone number and email address shown here are placeholders. They do not reach anyone.
      </p>
    ),
  },
  {
    title: "Who Else Handles It",
    content: (
      <p className="text-warmgray">
        The company that hosts this site receives standard technical information, such as your IP address and browser type, when you load a page. The map on the contact page comes from OpenStreetMap, and the directions link opens Google Maps. Those services have their own privacy policies.
      </p>
    ),
  },
  {
    title: "Cookies and Tracking",
    content: (
      <p className="text-warmgray">
        This website does not use advertising cookies, analytics trackers, or tracking pixels.
      </p>
    ),
  },
  {
    title: "On a Real Site",
    content: (
      <p className="text-warmgray">
        A real dental office would use this page to explain what it collects, who it shares it with, how long it keeps it, and how to ask for a copy or a deletion.
      </p>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        title="Privacy Policy"
        subtitle="This is a demo site. The form sends nothing, and the AI chat does not save what you type."
      />

      <div className="bg-white">
        <div className="container-page max-w-4xl py-14 md:py-20">
          <div className="space-y-0">
            {SECTIONS.map(({ title, content }, i) => (
              <div
                key={title}
                className="grid gap-4 border-b border-subtle py-10 sm:gap-6 md:grid-cols-[4rem_1fr]"
              >
                <div>
                  <span className="font-display text-xl font-bold text-teal-dark sm:text-2xl">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div>
                  <h2 className="mb-4 text-lg font-semibold text-navy sm:text-xl">
                    {title}
                  </h2>
                  {content}
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </>
  );
}
