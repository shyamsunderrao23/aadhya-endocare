import { useState } from 'react'
import { ChevronLeft, ChevronRight, MoveHorizontal } from 'lucide-react'

const CASES = [
  {
    id: 'obesity',
    title: 'Obesity & Weight Care',
    metric: '14 kg Healthy Reduction',
    doctor: 'Dr. N Krishna Reddy Yavasani',
    timeline: '16 Weeks Care',
    bgImage: '/images/obesity-after.jpg',
    before: {
      badge: 'BEFORE · BMI 33.4',
      image: '/images/obesity-before.jpg',
    },
    after: {
      badge: 'AFTER · BMI 27.8',
      image: '/images/obesity-after.jpg',
    },
  },
  {
    id: 'diabetes',
    title: 'Diabetes & Insulin Care',
    metric: 'HbA1c 9.4% → 6.3%',
    doctor: 'Dr. N Krishna Reddy Yavasani',
    timeline: '12 Weeks Care',
    bgImage: '/images/service-diabetes.jpg',
    before: {
      badge: 'BEFORE · HbA1c 9.4%',
      image: '/images/visit-consult.jpg',
    },
    after: {
      badge: 'AFTER · HbA1c 6.3%',
      image: '/images/service-diabetes.jpg',
    },
  },
  {
    id: 'thyroid-pcos',
    title: 'Thyroid & PCOS Care',
    metric: 'Hormone Balance Restored',
    doctor: 'Dr. N Krishna Reddy Yavasani',
    timeline: '10 Weeks Care',
    bgImage: '/images/service-thyroid.jpg',
    before: {
      badge: 'BEFORE · TSH 11.8 mIU/L',
      image: '/images/hero-clinic.jpg',
    },
    after: {
      badge: 'AFTER · TSH 2.1 mIU/L',
      image: '/images/service-thyroid.jpg',
    },
  },
]

export default function BeforeAfterSection({ onBookClick }) {
  const [caseIndex, setCaseIndex] = useState(0)
  const [sliderPos, setSliderPos] = useState(50)

  const current = CASES[caseIndex]

  const handlePrev = () => {
    setCaseIndex((prev) => (prev === 0 ? CASES.length - 1 : prev - 1))
    setSliderPos(50)
  }

  const handleNext = () => {
    setCaseIndex((prev) => (prev === CASES.length - 1 ? 0 : prev + 1))
    setSliderPos(50)
  }

  return (
    <section id="results" className="bg-[#FAF8F5] py-12 sm:py-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="relative overflow-hidden rounded-3xl bg-[#13093A] px-4 py-12 sm:px-10 sm:py-16 shadow-2xl">
          {/* Blurred Atmospheric Background */}
          <img
            src={current.bgImage}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full scale-110 object-cover opacity-35 blur-2xl transition duration-700"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 50%, rgba(19,9,58,0.45) 0%, rgba(19,9,58,0.88) 100%)',
            }}
          />

          {/* Top Corner Labels */}
          <div className="relative z-10 flex items-center justify-between text-xs font-medium text-white/80">
            <span>Real Patients</span>
            <span>Clinical Results</span>
          </div>

          {/* Center Interactive Comparison + Carousel Arrows */}
          <div className="relative z-10 my-8 flex items-center justify-center gap-4 lg:gap-10">
            {/* Left Arrow */}
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous case"
              className="hidden sm:flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/15 text-white backdrop-blur-md transition hover:bg-[#159F98] hover:border-[#159F98] cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            {/* Center Cream Card */}
            <div className="w-full max-w-3xl rounded-xl bg-[#FAF8F5] p-3 sm:p-4 shadow-2xl">
              {/* Interactive Before / After Photo Viewport */}
              <div className="relative h-[280px] sm:h-[360px] w-full overflow-hidden rounded-lg bg-[#13093A] select-none">
                {/* AFTER Photo (Full Background) */}
                <img
                  src={current.after.image}
                  alt={`${current.title} after care`}
                  className="absolute inset-0 h-full w-full object-cover object-top"
                />
                <span className="absolute top-3 right-3 z-10 rounded-full bg-[#159F98]/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-sm shadow-sm">
                  {current.after.badge}
                </span>

                {/* BEFORE Photo (Clipped by Slider %) */}
                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
                >
                  <img
                    src={current.before.image}
                    alt={`${current.title} before care`}
                    className="h-full w-full object-cover object-top saturate-[0.88] contrast-[0.96]"
                  />
                  <span className="absolute top-3 left-3 z-10 rounded-full bg-[#13093A]/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-sm shadow-sm">
                    {current.before.badge}
                  </span>
                </div>

                {/* Vertical Divider Line + Circular Handle */}
                <div
                  className="pointer-events-none absolute top-0 bottom-0 z-20 w-[2px] bg-white shadow-lg"
                  style={{ left: `${sliderPos}%` }}
                >
                  <div className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#13093A] text-white shadow-xl">
                    <MoveHorizontal className="h-4 w-4" />
                  </div>
                </div>

                {/* Accessible Range Input Overlay for Smooth Dragging */}
                <input
                  type="range"
                  min="10"
                  max="90"
                  value={sliderPos}
                  onChange={(e) => setSliderPos(Number(e.target.value))}
                  aria-label="Slide to compare before and after care images"
                  className="absolute inset-0 z-30 h-full w-full cursor-ew-resize opacity-0"
                />
              </div>

              {/* Card Bottom Info Row */}
              <div className="mt-3.5 flex flex-col gap-2 px-1 sm:flex-row sm:items-center sm:justify-between">
                <h3 className="font-serif text-xl sm:text-2xl font-normal text-[#170D3E]">
                  {current.title}
                </h3>
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] sm:text-xs text-[#4A4660]">
                  <span className="font-semibold text-[#159F98]">{current.metric}</span>
                  <span className="text-[#231161]/25">|</span>
                  <span>{current.doctor}</span>
                  <span className="text-[#231161]/25">|</span>
                  <span>{current.timeline}</span>
                </div>
              </div>
            </div>

            {/* Right Arrow */}
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next case"
              className="hidden sm:flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/15 text-white backdrop-blur-md transition hover:bg-[#159F98] hover:border-[#159F98] cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Mobile Arrows */}
          <div className="relative z-10 mb-6 flex justify-center gap-3 sm:hidden">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous case"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/15 text-white"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next case"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/15 text-white"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          {/* Bottom Row: Corner Labels + Corner-Bracketed Center CTA */}
          <div className="relative z-10 flex flex-col items-center justify-between gap-5 sm:flex-row">
            <span className="text-xs font-medium text-white/80">Evidence Based</span>

            <button
              type="button"
              onClick={onBookClick}
              className="relative border border-white/35 bg-white/10 px-6 py-2.5 text-xs sm:text-sm font-medium text-white backdrop-blur-sm transition hover:bg-[#159F98] hover:border-[#159F98] cursor-pointer"
            >
              <span className="absolute -top-1 -left-1 h-2 w-2 border-t-2 border-l-2 border-white" />
              <span className="absolute -bottom-1 -right-1 h-2 w-2 border-b-2 border-r-2 border-white" />
              Book Consultation
            </button>

            <span className="text-xs font-medium text-white/80">DM Endocrinology Led</span>
          </div>
        </div>
      </div>
    </section>
  )
}
