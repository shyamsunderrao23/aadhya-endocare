import { ShieldCheck } from 'lucide-react'
import { CLINIC_INFO, SERVICES } from '../data/clinicData'

const CURRENT_YEAR = new Date().getFullYear()

export default function FooterCTA({ onBookClick }) {
  return (
    <footer className="w-full bg-[#FAF8F5] px-1.5 sm:px-2 pb-2">
      <div className="w-full overflow-hidden rounded-[56px] sm:rounded-[80px] bg-[#0D0628] text-white shadow-2xl">
        {/* Top Full-Bleed CTA Banner */}
        <div className="relative">
          <img
            src="/images/waiting-lounge.jpg"
            alt="Aadhya Endocare calm clinic waiting lounge"
            className="h-[340px] sm:h-[400px] w-full object-cover object-center opacity-80"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(13,6,40,0.38) 0%, rgba(19,9,58,0.28) 55%, rgba(13,6,40,0.94) 100%)',
            }}
          />

          <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
            <span className="inline-flex items-center rounded-full border border-white/25 bg-[#13093A]/65 px-3.5 py-1 text-[10px] font-medium tracking-wide text-white/90 backdrop-blur-sm">
              Aadhya Endocare · Kakinada
            </span>
            <h2 className="mt-3 max-w-xl font-serif text-3xl sm:text-4xl md:text-[2.75rem] font-normal leading-[1.12] text-white">
              Ready for balanced hormones and calmer care?
            </h2>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#services"
                className="rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/20"
              >
                Explore Services
              </a>
              <button
                type="button"
                onClick={onBookClick}
                className="rounded-full bg-[#159F98] px-6 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-lg transition hover:bg-[#10857F] cursor-pointer"
              >
                Request Priority Appointment
              </button>
            </div>
          </div>
        </div>

        {/* Lower Footer Area with Subtle Atmospheric Cloud Sky */}
        <div className="relative overflow-hidden">
          <img
            src="/images/services-clouds.jpg"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-bottom opacity-[0.16] mix-blend-screen"
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, #0D0628 0%, rgba(13,6,40,0.45) 45%, rgba(13,6,40,0.75) 100%)',
            }}
          />

          {/* Footer Links Grid */}
          <div className="relative z-10 mx-auto max-w-6xl px-6 pt-12 pb-8">
          <div className="grid gap-10 md:grid-cols-12">
            {/* Left Brand Column */}
            <div className="md:col-span-5">
              <div className="inline-flex rounded-xl bg-white px-3.5 py-2 shadow-sm">
                <img
                  src="/logo.png"
                  alt="Aadhya Endocare"
                  className="h-9 w-auto object-contain"
                />
              </div>
              <p className="mt-4 max-w-xs text-xs sm:text-[13px] leading-relaxed text-slate-300">
                {CLINIC_INFO.subtitle}. Led by {CLINIC_INFO.doctor.name} ({CLINIC_INFO.doctor.superSpeciality}).
              </p>
              <p className="mt-3 max-w-xs text-xs leading-relaxed text-slate-300/90">
                {CLINIC_INFO.address}
              </p>
              <p className="mt-1.5 text-xs font-semibold text-[#5EEAD4]">
                {CLINIC_INFO.phoneDisplay} · {CLINIC_INFO.email}
              </p>
              <p className="mt-1 text-xs text-slate-300/80">
                {CLINIC_INFO.tagline}
              </p>
            </div>

            {/* Right Columns */}
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7 text-xs">
              <div>
                <p className="font-semibold uppercase tracking-wider text-slate-400">
                  Services
                </p>
                <ul className="mt-3 space-y-2 text-slate-200/90">
                  {SERVICES.map((s) => (
                    <li key={s.id}>
                      <a href="#services" className="hover:text-[#5EEAD4] transition-colors">
                        {s.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="font-semibold uppercase tracking-wider text-slate-400">
                  Centre
                </p>
                <ul className="mt-3 space-y-2 text-slate-200/90">
                  <li>
                    <a href="#services" className="hover:text-[#5EEAD4] transition-colors">
                      Our Services
                    </a>
                  </li>
                  <li>
                    <a href="#about" className="hover:text-[#5EEAD4] transition-colors">
                      Our Philosophy
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <p className="font-semibold uppercase tracking-wider text-slate-400">
                  Appointments
                </p>
                <ul className="mt-3 space-y-2 text-slate-200/90">
                  <li>
                    <button
                      type="button"
                      onClick={onBookClick}
                      className="text-left hover:text-[#5EEAD4] transition-colors cursor-pointer"
                    >
                      Priority Registration
                    </button>
                  </li>
                  <li className="text-slate-400">Superspeciality Care</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Bottom Trust & Copyright Bar */}
          <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-[11px] text-slate-400 sm:flex-row">
            <div className="flex items-center gap-2 text-slate-300">
              <ShieldCheck className="h-4 w-4 text-[#5EEAD4]" />
              <span>Superspeciality Diabetes &amp; Endocrinology Care</span>
            </div>
            <p>© {CURRENT_YEAR} Aadhya Endocare. All rights reserved.</p>
          </div>
        </div>

        {/* Giant Watermark Brand Text matching Logo Font Family */}
          <div className="relative z-10 overflow-hidden px-4 pb-3 select-none">
            <p className="text-center font-['Michroma',sans-serif] text-[7.8vw] sm:text-[6.8vw] lg:text-[5.5rem] leading-[0.95] tracking-[0.04em] text-white/[0.07] whitespace-nowrap">
              aadhya ENDOCARE
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
