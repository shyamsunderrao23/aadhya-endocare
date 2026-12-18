import { Award, Building2, GraduationCap, MapPin, Sparkles } from 'lucide-react'
import { CLINIC_INFO } from '../data/clinicData'

export default function DoctorAndCentreSection({ onBookClick }) {
  const { doctor } = CLINIC_INFO

  return (
    <section id="specialist" className="bg-[#FAF8F5] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#008B7D]">
            Superspeciality Leadership
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-normal text-[#170D3E]">
            Meet your endocrinologist
          </h2>
        </div>

        {/* 3-Card Row matching Reference Locations Grid */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {/* Card 1: Doctor Portrait & Name */}
          <div className="overflow-hidden rounded-2xl border border-[#231161]/12 bg-white shadow-sm">
            <div className="aspect-[4/3] w-full overflow-hidden bg-[#13093A]/5">
              <img
                src={doctor.photo}
                alt={doctor.name}
                className="h-full w-full object-cover object-top"
              />
            </div>
            <div className="p-5">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#CCFBF1] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#13093A]">
                Chief Endocrinologist
              </span>
              <h3 className="mt-2 font-serif text-xl font-medium text-[#170D3E]">
                {doctor.name}
              </h3>
              <p className="mt-1 text-xs font-semibold text-[#008B7D]">
                {doctor.superSpeciality}
              </p>
            </div>
          </div>

          {/* Card 2: Academic & Clinical Credentials */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#231161]/12 bg-white p-6 shadow-sm">
            <div>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#231161] text-white">
                <GraduationCap className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-serif text-xl font-medium text-[#170D3E]">
                Academic &amp; Clinical Excellence
              </h3>
              <ul className="mt-4 space-y-3 text-xs sm:text-[13px] text-[#4A4660]">
                <li className="flex items-start gap-2.5">
                  <Award className="mt-0.5 h-4 w-4 shrink-0 text-[#008B7D]" />
                  <span>
                    <strong className="text-[#170D3E]">{doctor.qualifications}</strong>
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Award className="mt-0.5 h-4 w-4 shrink-0 text-[#008B7D]" />
                  <span>
                    <strong className="text-[#170D3E]">{doctor.superSpeciality}</strong> —
                    Superspeciality training in diabetes &amp; hormone disorders
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-[#008B7D]" />
                  <span>
                    <strong className="text-[#170D3E]">{doctor.designation}</strong>
                  </span>
                </li>
              </ul>
            </div>

            <div className="mt-6 border-t border-[#231161]/10 pt-4 text-xs font-medium text-[#008B7D]">
              Diabetes &amp; Endocrinology Superspeciality Centre
            </div>
          </div>

          {/* Card 3: Centre Launch & Priority Registration */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#231161]/12 bg-white p-6 shadow-sm">
            <div>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#008B7D] text-white">
                <Sparkles className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-serif text-xl font-medium text-[#170D3E]">
                Aadhya Endocare Centre
              </h3>
              <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-[#4A4660]">
                Our dedicated Diabetes &amp; Endocrinology Superspeciality Centre is{' '}
                <strong className="text-[#170D3E]">Opening Shortly</strong>. Priority appointment
                requests are open for patients and referrals.
              </p>
              <div className="mt-4 flex items-start gap-2 text-xs text-[#4A4660]">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#008B7D]" />
                <span>Balanced Hormones, Better Lives — Comprehensive Endocrine Care</span>
              </div>
            </div>

            <button
              type="button"
              onClick={onBookClick}
              className="mt-6 w-full rounded-full bg-[#159F98] hover:bg-[#10857F] px-5 py-2.5 text-xs font-semibold text-white transition cursor-pointer"
            >
              Register Priority Appointment
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
