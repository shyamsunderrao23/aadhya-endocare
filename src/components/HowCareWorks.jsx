const VISIT_STEPS = [
  {
    title: 'Consultation',
    description:
      'We review your symptoms, medical history, and daily routine together with Dr. N Krishna Reddy Yavasani — unhurried and in complete privacy.',
    image: '/images/visit-consultation.jpg',
  },
  {
    title: 'A Clear Plan',
    description:
      'You leave with a clear diagnostic and hormone roadmap—knowing exactly which labs matter, why they are ordered, and what comes next.',
    image: '/images/visit-clear-plan.jpg',
  },
  {
    title: 'Targeted Treatment',
    description:
      'Precision insulin, thyroid, or metabolic therapy tailored to your body, explained step by step so you can follow it comfortably.',
    image: '/images/visit-targeted-treatment.jpg',
  },
  {
    title: 'Ongoing Follow-Up',
    description:
      'Structured check-ins to track your HbA1c, hormone levels, and how you feel—adjusting your plan gently as your health stabilizes.',
    image: '/images/visit-ongoing-followup.jpg',
  },
]

export default function HowCareWorks({ onBookClick }) {
  return (
    <section id="how-it-works" className="bg-[#FAF8F5] py-16 sm:py-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        {/* Top Split Header with Corner-Bracketed Eyebrow */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="inline-flex items-center gap-3">
              <span className="h-[1.5px] w-9 bg-[#159F98]" />
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#159F98]">
                Your First Visit
              </span>
            </div>

            <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-[#170D3E]">
              Here&apos;s exactly what happens
            </h2>
          </div>

          <p className="max-w-md text-xs sm:text-sm leading-relaxed text-[#4A4660]">
            Superspecialist diabetes, thyroid, and hormone care delivered with clinical precision
            and a calm, unhurried approach.
          </p>
        </div>

        {/* 4-Column Borderless Editorial Photo Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {VISIT_STEPS.map((step) => (
            <article key={step.title} className="group">
              <div className="aspect-square w-full overflow-hidden rounded-xl bg-[#13093A]/5">
                <img
                  src={step.image}
                  alt={step.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                />
              </div>

              <h3 className="mt-4 font-serif text-xl sm:text-2xl font-normal text-[#170D3E] leading-snug">
                {step.title}
              </h3>

              <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-[#4A4660]">
                {step.description}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <button
            type="button"
            onClick={onBookClick}
            className="rounded-full bg-[#159F98] hover:bg-[#10857F] px-7 py-3 text-sm font-semibold text-white shadow-sm transition cursor-pointer"
          >
            Book Your Appointment
          </button>
        </div>
      </div>
    </section>
  )
}
