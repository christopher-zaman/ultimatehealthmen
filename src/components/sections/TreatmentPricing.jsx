import RevealCard from "../ui/RevealCard";

function TreatmentPricing({ title, items }) {
  if (!items?.length) return null;

  return (
    <section className="relative overflow-hidden bg-[#f5f7fa] px-6 py-20 lg:py-24">

      <div className="relative z-10 mx-auto max-w-4xl">

        {/* Heading */}
        <div className="mb-10 text-center">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.22em] text-[#52612b]">
            Transparent Pricing
          </p>

          <h2 className="text-balance text-4xl font-semibold tracking-[-0.045em] text-[#12355b] md:text-5xl">
            {title}
          </h2>
        </div>

        {/* Pricing card */}
        <RevealCard>
          <div className="overflow-hidden rounded-[2rem] bg-white shadow-sm ring-1 ring-[#d9e0e8]">

            <div className="h-1.5 bg-[#adca53]" />

            <ul className="divide-y divide-[#e5e9ef]">

              {items.map((item) => (
                <li
                  key={item.id}
                  className="flex items-center justify-between gap-5 px-6 py-7 transition-colors duration-300 hover:bg-[#f7f9fc] sm:px-10"
                >

                  <span className="text-lg font-semibold tracking-tight text-[#12355b] sm:text-xl">
                    {item.name}
                  </span>

                  <div className="flex shrink-0 items-baseline gap-1">

                    <span className="text-2xl font-bold tracking-tight text-[#12355b] sm:text-3xl">
                      ${item.price}
                    </span>

                    {item.frequency && (
                      <span className="text-sm font-medium text-[#667085] sm:text-base">
                        /{item.frequency}
                      </span>
                    )}

                  </div>
                </li>
              ))}

            </ul>

          </div>
        </RevealCard>

      </div>
    </section>
  );
}

export default TreatmentPricing;