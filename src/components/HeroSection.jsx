import { Check } from 'lucide-react'

export default function HeroSection({ onBookClick }) {
  return (
    <section id="top" className="bg-[#FAF8F5] px-1.5 sm:px-2">
      <div className="relative w-full overflow-hidden rounded-t-[56px] sm:rounded-t-[80px] bg-[#13093A] text-white">
        {/* Full-bleed Clinic Background */}
        <img
          src="/images/hero-clinic.jpg"
          alt="Aadhya Endocare modern endocrinology consultation suite"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-70"
        />

        {/* Deep Indigo Sky + Teal Atmospheric Gradient */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(19,9,58,0.97) 0%, rgba(28,15,82,0.88) 32%, rgba(28,15,82,0.28) 62%, rgba(19,9,58,0.72) 100%)',
          }}
        />

        {/* Atmospheric Soft Cloud Wisps in Upper Sky */}
        <div
          className="pointer-events-none absolute top-6 -left-16 h-64 w-[420px] rounded-full opacity-20 blur-3xl"
          style={{ background: 'radial-gradient(circle, #99F6E4 0%, transparent 70%)' }}
        />
        <div
          className="pointer-events-none absolute top-12 right-0 h-72 w-[480px] rounded-full opacity-18 blur-3xl"
          style={{ background: 'radial-gradient(circle, #DDD6FE 0%, transparent 70%)' }}
        />

        {/* Hero Content */}
        <div className="relative z-10 mx-auto flex min-h-[760px] sm:min-h-[880px] lg:min-h-[920px] max-w-6xl flex-col justify-between px-4 pt-16 pb-20 sm:px-6 sm:pt-28 sm:pb-32">
          {/* Top Centered Copy Block */}
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center rounded-full border border-white/25 bg-white/8 px-4 py-1 text-[11px] font-medium tracking-wide text-white/90 backdrop-blur-sm">
              DM Endocrinology Led &nbsp;·&nbsp; Superspeciality Care
            </span>

            <h1 className="mt-5 font-serif text-5xl sm:text-6xl md:text-[4.4rem] font-normal tracking-[-0.02em] text-white leading-[1.03]">
              Balanced hormones. A
              <br />
              calmer way to heal.
            </h1>

            <p className="mx-auto mt-5 max-w-lg text-xs sm:text-sm leading-relaxed text-slate-200/90">
              Superspeciality care for diabetes, thyroid, PCOS, and metabolic health led by{' '}
              <span className="whitespace-nowrap font-medium text-white">
                Dr. N Krishna Reddy Yavasani
              </span>
              . Clear answers and personalized care.
            </p>

            {/* Dual Pill Buttons */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#services"
                className="rounded-full border border-white/25 bg-[#13093A]/75 px-5 py-2 text-xs sm:text-[13px] font-medium text-white backdrop-blur-md transition hover:bg-[#231161]"
              >
                Explore services
              </a>
              <button
                type="button"
                onClick={onBookClick}
                className="rounded-full bg-[#159F98] px-5 py-2 text-xs sm:text-[13px] font-semibold text-white shadow-md transition hover:bg-[#10857F] cursor-pointer"
              >
                Book consultation
              </button>
            </div>
          </div>

          {/* Bottom Floating Frosted Glass Cards (Exact Reference Match) */}
          <div className="mt-48 sm:mt-64 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            {/* Bottom-Left Frosted Dark Card with Filled Mint Check Circles */}
            <div className="max-w-[300px] rounded-xl border border-white/15 bg-[#1C1440]/78 p-5 backdrop-blur-md shadow-xl">
              <ul className="space-y-3 text-xs text-slate-100">
                <li className="flex items-center gap-3">
                  <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#99F6E4] text-[#13093A]">
                    <Check className="h-2.5 w-2.5 stroke-[3]" />
                  </span>
                  <span>Advanced diabetes &amp; insulin titration</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#99F6E4] text-[#13093A]">
                    <Check className="h-2.5 w-2.5 stroke-[3]" />
                  </span>
                  <span>DM (Endocrinology) specialist review</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#99F6E4] text-[#13093A]">
                    <Check className="h-2.5 w-2.5 stroke-[3]" />
                  </span>
                  <span>Unhurried hormone &amp; lab guidance</span>
                </li>
              </ul>
            </div>

            {/* Bottom-Right Warm Cream Card with Solid Indigo Check Circle & Serif Title */}
            <div className="inline-flex items-start gap-3 self-start sm:self-end rounded-xl bg-[#FAF8F5] px-5 py-4 text-[#13093A] shadow-xl">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#170B4B] text-white">
                <Check className="h-3 w-3 stroke-[3]" />
              </span>
              <div className="text-left">
                <p className="font-serif text-base font-medium leading-tight text-[#170D3E]">
                  Your care, made simpler
                </p>
                <p className="mt-1 text-[11px] text-[#4A4660]">
                  Easy prep &nbsp;·&nbsp; Clear guidance &nbsp;·&nbsp; Lasting balance
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
