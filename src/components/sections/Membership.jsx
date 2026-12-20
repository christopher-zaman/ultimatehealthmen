import { Check } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import ExpandingCTA from "../ui/ExpandingCTA";
import RevealCard from "../ui/RevealCard";
import { siteInfo } from "../../data/siteInfo";

const membershipHighlights = [
  "One straightforward monthly price",
  "Direct Primary Care membership",
  "No insurance accepted",
];

function Membership() {
  return (
    <section
      id="membership"
      aria-label="Direct Primary Care Membership"
      className="relative isolate overflow-hidden bg-white px-6 py-24 lg:py-28"
    >
      {/* Background accents */}
      <div className="radial-glow glow-green right-0 top-20 h-96 w-96" />

      <div className="pointer-events-none absolute -left-24 bottom-10 h-80 w-80 rounded-full bg-[rgba(18,53,91,0.035)]" />

      <div className="pointer-events-none absolute -right-32 top-16 h-96 w-96 rounded-full border border-[rgba(18,53,91,0.10)]" />

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* Section heading */}
        <div className="mb-14">
          <SectionHeading
            eyebrow="Membership"
            title="One membership. One simple price."
            text="Personalized primary care with straightforward monthly pricing in Winter Haven, Florida."
            centered
          />
        </div>

        {/* Membership feature */}
        <RevealCard>
          <div className="overflow-hidden rounded-[2rem] bg-[#12355b] shadow-xl">

            <div className="grid items-stretch lg:grid-cols-[1.15fr_0.85fr]">

              {/* Left column */}
              <div className="relative flex flex-col justify-center p-8 sm:p-12 lg:p-16">

                <p className="mb-5 text-sm font-bold uppercase tracking-[0.22em] text-[#adca53]">
                  Ultimate Health Men
                </p>

                <h3 className="text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl">
                  Direct Primary Care
                </h3>

                <p className="mt-6 max-w-xl text-lg leading-8 text-white/80">
                  Build a relationship with a care team
                  that takes the time to understand your
                  health, your concerns, and your goals.
                </p>

                <ul className="mt-9 space-y-5">
                  {membershipHighlights.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-4 text-base font-medium text-white"
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#adca53] text-[#12355b]">
                        <Check
                          size={16}
                          strokeWidth={2.5}
                          aria-hidden="true"
                        />
                      </span>

                      {feature}
                    </li>
                  ))}
                </ul>

              </div>

              {/* Right column */}
              <div className="relative flex flex-col items-center justify-center border-t border-white/15 bg-[#0b2948] px-8 py-14 text-center lg:border-l lg:border-t-0 lg:px-12">

                <p className="mb-6 text-sm font-bold uppercase tracking-[0.22em] text-white/75">
                  Monthly Membership
                </p>

                <div className="flex items-start justify-center">
                  <span className="mt-3 text-4xl font-semibold text-[#adca53]">
                    $
                  </span>

                  <span className="text-8xl font-bold leading-none tracking-[-0.06em] text-white sm:text-9xl">
                    {siteInfo.membershipPrice}
                  </span>
                </div>

                <p className="mt-4 text-xl font-medium text-white/80">
                  per month
                </p>

                <div className="my-8 h-px w-24 bg-white/20" />

                <p className="mb-8 max-w-xs text-base leading-7 text-white/75">
                  One flat monthly fee.
                  <br />
                  No insurance accepted.
                </p>

                <ExpandingCTA
                  href={siteInfo.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="light"
                >
                  Book an Appointment
                </ExpandingCTA>

              </div>
            </div>
          </div>
        </RevealCard>

        {/* Contact information */}
        <p className="mx-auto mt-10 max-w-2xl text-center text-base leading-7 text-[#667085]">
          Have questions about membership or what is
          included? Call us at{" "}
          <a
            href={siteInfo.phoneHref}
            className="font-semibold text-[#12355b] underline underline-offset-4"
          >
            {siteInfo.phone}
          </a>
          .
        </p>

      </div>
    </section>
  );
}

export default Membership;