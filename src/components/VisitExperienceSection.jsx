import { useState } from 'react'
import { ClipboardCheck, Minus, Plus, Check } from 'lucide-react'
import { VISIT_ACCORDIONS } from '../data/clinicData'

export default function VisitExperienceSection() {
  const [openId, setOpenId] = useState(null)

  const toggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id))
  }

  return (
    <section id="visit" className="mx-auto max-w-[1440px] px-2 sm:px-4 py-6">
      <div className="overflow-hidden rounded-3xl bg-indigo-atmosphere text-white shadow-2xl">
        {/* Top Photo + Frosted Glass Overlay Card */}
        <div className="relative">
          <img
            src="/images/visit-consult.jpg"
            alt="Doctor and patient reviewing hormone results"
            className="h-[420px] sm:h-[500px] w-full object-cover object-center opacity-55"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(19,9,58,0.86) 0%, rgba(19,9,58,0.45) 50%, rgba(19,9,58,0.96) 100%)',
            }}
          />

          <div className="absolute inset-0 flex flex-col items-center justify-between px-6 py-12 sm:py-16 text-center">
            <h2 className="max-w-xl font-serif text-3xl sm:text-4xl md:text-[2.75rem] font-normal leading-[1.12] text-white">
              We designed the visit to be
              <br />
              the calmest part of your week.
            </h2>

            {/* Frosted Glass Check-in Card (Reference Center Card) */}
            <div className="mx-auto max-w-sm rounded-2xl border border-white/20 bg-[#13093A]/55 p-6 backdrop-blur-md shadow-2xl">
              <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-[#CCFBF1] text-[#13093A]">
                <ClipboardCheck className="h-5 w-5" />
              </div>
              <h3 className="mt-3 font-serif text-2xl font-normal text-white">
                Unhurried check-in
              </h3>
              <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-slate-200/90">
                Minimal waiting, structured lab review, and clear next steps before you leave the
                consultation room.
              </p>
            </div>

            <div className="h-4" />
          </div>
        </div>

        {/* Lower Interactive Cards Area */}
        <div className="mx-auto max-w-4xl px-4 pb-16 pt-4 sm:px-6">
          {/* Featured White Preparation Card (Exact Match to Reference White Card) */}
          <div className="rounded-2xl bg-white p-5 sm:p-7 text-[#170D3E] shadow-xl">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#CCFBF1] text-[#008B7D]">
                  <ClipboardCheck className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="font-serif text-xl sm:text-2xl font-medium text-[#170D3E]">
                    Preparing for your endocrine consultation
                  </h3>
                  <p className="mt-1 text-xs sm:text-[13px] text-[#4A4660] leading-relaxed">
                    Bring your recent blood reports and current prescriptions. Fasting glucose or
                    thyroid panels are reviewed clearly during your visit.
                  </p>
                </div>
              </div>
            </div>

            {/* Inner 2-column Split: Soft Teal Checklist Box + Clinical Photo */}
            <div className="mt-5 grid gap-4 md:grid-cols-12">
              <div className="md:col-span-7 rounded-xl bg-[#E6FAF7] p-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-[#008B7D]">
                    <span>Visit Checklist</span>
                    <span>First Consultation</span>
                  </div>
                  <ul className="mt-4 space-y-2.5 text-xs sm:text-[13px] text-[#170D3E]">
                    <li className="flex items-center gap-2.5">
                      <Check className="h-4 w-4 shrink-0 text-[#008B7D]" />
                      <span>Recent HbA1c, fasting &amp; post-meal sugar logs</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Check className="h-4 w-4 shrink-0 text-[#008B7D]" />
                      <span>Thyroid profile (TSH, Free T3, Free T4) or scans</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Check className="h-4 w-4 shrink-0 text-[#008B7D]" />
                      <span>Current insulin pens, doses &amp; daily medications</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Check className="h-4 w-4 shrink-0 text-[#008B7D]" />
                      <span>Growth charts or prior hormonal lab history</span>
                    </li>
                  </ul>
                </div>

                <div className="mt-5 flex items-baseline justify-between border-t border-[#008B7D]/15 pt-3">
                  <span className="text-[11px] font-medium text-[#4A4660]">
                    Superspecialist Review
                  </span>
                  <span className="font-serif text-lg font-medium text-[#170D3E]">
                    DM Endocrinology
                  </span>
                </div>
              </div>

              <div className="md:col-span-5 overflow-hidden rounded-xl">
                <img
                  src="/images/service-diabetes.jpg"
                  alt="Modern diabetes and glucose monitoring care"
                  className="h-full min-h-[190px] w-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* 3 Interactive Accordion Pills */}
          <div className="mt-4 space-y-3">
            {VISIT_ACCORDIONS.map((item) => {
              const isOpen = openId === item.id
              return (
                <div
                  key={item.id}
                  className="overflow-hidden rounded-xl border border-white/15 bg-white/8 backdrop-blur-sm transition hover:bg-white/12"
                >
                  <button
                    type="button"
                    onClick={() => toggle(item.id)}
                    className="flex w-full items-center justify-between px-5 py-4 text-left cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#CCFBF1]/15 text-[#5EEAD4]">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      <span className="font-serif text-base sm:text-lg text-white">
                        {item.title}
                      </span>
                    </div>
                    <span className="ml-4 text-white/75">
                      {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="border-t border-white/10 px-5 pb-4 pt-3 text-xs sm:text-sm leading-relaxed text-slate-200">
                      {item.content}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
