import { Calendar, Clock, MapPin } from 'lucide-react'
import { CLINIC_INFO } from '../data/clinicData'

export default function GrandOpeningSection({ onBookClick }) {
  return (
    <section id="grand-opening" className="bg-[#FAF8F5] py-12 sm:py-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: Full Grand Opening Invitation Image */}
          <div className="lg:col-span-6 flex justify-center lg:justify-start">
            <div className="w-full max-w-[580px] overflow-hidden rounded-3xl border border-[#231161]/10 bg-white p-2.5 shadow-xl">
              <img
                src="/images/invitation-card.png"
                alt="Aadhya Endocare Grand Opening Invitation — Sunday, 27th December 2026, 9:00 AM Onwards"
                className="w-full h-auto rounded-2xl object-contain"
              />
            </div>
          </div>

          {/* Right: Event Highlights & Quick Actions */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-3">
              <span className="h-[1.5px] w-9 bg-[#159F98]" />
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#159F98]">
                Grand Opening
              </span>
            </div>

            <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-[2.85rem] font-normal tracking-tight text-[#170D3E] leading-[1.1]">
              Join us for the Grand Opening of Aadhya Endocare
            </h2>

            <p className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-[#4A4660]">
              You are cordially invited to the inauguration of our Endocrinology Superspeciality
              Centre led by{' '}
              <span className="whitespace-nowrap font-semibold text-[#170D3E]">
                {CLINIC_INFO.doctor.name}
              </span>
              .
            </p>

            {/* Event Details Cards */}
            <div className="mt-7 grid gap-3.5 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#231161]/10 bg-white p-4 shadow-2xs">
                <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-wider text-[#159F98]">
                  <Calendar className="h-4 w-4" />
                  <span>Date</span>
                </div>
                <p className="mt-1.5 text-sm font-semibold text-[#170D3E]">
                  Sunday, 27th December 2026
                </p>
              </div>

              <div className="rounded-2xl border border-[#231161]/10 bg-white p-4 shadow-2xs">
                <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-wider text-[#159F98]">
                  <Clock className="h-4 w-4" />
                  <span>Time</span>
                </div>
                <p className="mt-1.5 text-sm font-semibold text-[#170D3E]">
                  9:00 AM Onwards
                </p>
              </div>

              <div className="sm:col-span-2 rounded-2xl border border-[#231161]/10 bg-white p-4 shadow-2xs">
                <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-wider text-[#159F98]">
                  <MapPin className="h-4 w-4" />
                  <span>Venue</span>
                </div>
                <p className="mt-1.5 text-sm font-medium text-[#170D3E]">
                  1st Floor, SVR One, Opp. Mithra Heart Care, Sarpavaram Junction, Kakinada.
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onBookClick}
                className="rounded-full bg-[#159F98] hover:bg-[#10857F] px-7 py-3 text-sm font-semibold text-white shadow-sm transition cursor-pointer"
              >
                Book Consultation
              </button>
              <a
                href="/Invitation%20Card.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-[#231161]/20 bg-white px-6 py-3 text-sm font-semibold text-[#170D3E] transition hover:border-[#159F98] hover:text-[#159F98]"
              >
                View Invitation PDF
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
