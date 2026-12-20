import { Check } from "lucide-react";
import ExpandingCTA from "../ui/ExpandingCTA";
import RevealCard from "../ui/RevealCard";
import { siteInfo } from "../../data/siteInfo";
import { treatmentPricing } from "../../data/treatmentPricing";

const womensPellets = treatmentPricing.hormones.find(
  (item) => item.id === "women-pellets"
);

const careOptions = [
  "Perimenopause consultations",
  "Hormone replacement therapy",
  "Hormone testing and lab review",
  "Hormone pellet therapy",
];

function WomensHormoneCare() {
  return (
    <section
      id="womens-hormone-care"
      className="relative isolate scroll-mt-24 overflow-hidden bg-white px-6 py-24 lg:py-28"
    >

      {/* Background decoration */}
      <div className="radial-glow glow-green right-0 top-20 h-96 w-96" />

      <div className="pointer-events-none absolute -left-32 bottom-10 h-96 w-96 rounded-full border border-[rgba(18,53,91,0.08)]" />

      <div className="relative z-10 mx-auto max-w-7xl">

        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">

          {/* Introduction */}
          <div>

            <p className="mb-5 text-sm font-bold uppercase tracking-[0.22em] text-[#52612b]">
              Women's Health
            </p>

            <h2 className="text-balance text-4xl font-semibold leading-tight tracking-[-0.045em] text-[#12355b] sm:text-5xl lg:text-6xl">
              Women's Hormone Care
            </h2>

            <p className="mt-7 text-lg leading-8 text-[#475467]">
              We care for women, too. Ultimate Health Men
              offers personalized hormone care for women
              in Winter Haven, including perimenopause
              consultations and hormone replacement therapy.
            </p>

            <p className="mt-5 text-lg leading-8 text-[#475467]">
              Meet with our provider to discuss your
              concerns, review your lab results, and explore
              treatment options appropriate for your
              individual needs.
            </p>

            <div className="mt-9">
              <ExpandingCTA
                href={siteInfo.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
              >
                Schedule a Consultation
              </ExpandingCTA>
            </div>

          </div>

          {/* Care options */}
          <RevealCard>
            <div className="relative overflow-hidden rounded-[2rem] bg-[#12355b] p-8 shadow-xl sm:p-12">

              <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/10" />

              <p className="mb-5 text-sm font-bold uppercase tracking-[0.2em] text-[#adca53]">
                Personalized Care
              </p>

              <h3 className="text-3xl font-semibold tracking-tight text-white">
                Explore Your Options
              </h3>

              <ul className="mt-9 space-y-5">

                {careOptions.map((option) => (
                  <li
                    key={option}
                    className="flex items-center gap-4 text-base font-medium text-white"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#adca53] text-[#12355b]">
                      <Check
                        size={16}
                        strokeWidth={2.5}
                        aria-hidden="true"
                      />
                    </span>

                    {option}
                  </li>
                ))}

              </ul>

              {womensPellets && (
                <div className="mt-10 flex items-center justify-between gap-4 border-t border-white/20 pt-8">

                  <span className="text-lg font-medium text-white">
                    Women's Hormone Pellets
                  </span>

                  <span className="text-4xl font-bold tracking-tight text-[#adca53]">
                    ${womensPellets.price}
                  </span>

                </div>
              )}

            </div>
          </RevealCard>

        </div>
      </div>
    </section>
  );
}

export default WomensHormoneCare;