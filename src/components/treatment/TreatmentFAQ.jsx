function TreatmentFAQ({ title, faqs }) {
  if (!faqs?.length) return null;

  return (
    <section className="treatment-section" aria-labelledby="treatment-faq-heading">
      <div className="treatment-section-header">
        <p className="treatment-eyebrow">FAQ</p>
        <h2 id="treatment-faq-heading">{title}</h2>
      </div>

      <div className="mx-auto mt-8 max-w-4xl overflow-hidden rounded-[2rem] bg-white ring-1 ring-black/5">
        {faqs.map(({ question, answer }) => (
          <details
            key={question}
            className="border-b border-[#d2d2d7] last:border-b-0"
          >
            <summary className="cursor-pointer px-6 py-5 text-lg font-semibold tracking-tight sm:px-8">
              {question}
            </summary>
            <p className="px-6 pb-6 leading-7 text-[#667085] sm:px-8">
              {answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}

export default TreatmentFAQ;