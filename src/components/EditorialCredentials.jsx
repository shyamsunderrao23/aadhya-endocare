import { useState } from 'react'
import { CheckCircle2 } from 'lucide-react'
import { CLINIC_INFO } from '../data/clinicData'

const TABS = [
  {
    id: 'pedigree',
    label: 'Clinical Pedigree',
    points: [
      {
        title: 'MBBS, MD (General Medicine)',
        detail: 'Strong foundation in comprehensive internal & metabolic medicine',
      },
      {
        title: 'DM (Endocrinology) · Assistant Professor, KIMS',
        detail: 'Superspecialist academic & clinical expertise in complex hormone disorders',
      },
    ],
  },
  {
    id: 'philosophy',
    label: 'Our Philosophy',
    points: [
      {
        title: 'Root-cause hormone clarity',
        detail: 'Connecting symptoms, glucose trends, and endocrine labs into one clear picture',
      },
      {
        title: 'Unhurried, practical treatment plans',
        detail: 'Tailored insulin, thyroid, and lifestyle guidance built around your daily routine',
      },
    ],
  },
  {
    id: 'promise',
    label: 'Patient Promise',
    points: [
      {
        title: 'Direct superspecialist review',
        detail: 'Every consultation and follow-up is personally guided by Dr. Yavasani N Krishna Reddy',
      },
      {
        title: 'Priority Consultation Registration',
        detail: 'Appointment slots open for diabetes, thyroid, PCOS & growth care',
      },
    ],
  },
]

export default function EditorialCredentials() {
  const [activeTab, setActiveTab] = useState('pedigree')
  const { doctor } = CLINIC_INFO
  const currentTab = TABS.find((t) => t.id === activeTab) || TABS[0]

  return (
    <section id="about" className="bg-[#FAF8F5] pt-12 pb-20 sm:pt-14 sm:pb-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="grid items-start lg:items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Layered Editorial Portrait Composition matching Right Column Height */}
          <div className="lg:col-span-5 flex justify-center lg:justify-start">
            <div className="relative flex h-full w-full max-w-[460px] flex-col">
              {/* Offset Deep-Indigo Architectural Accent Block */}
              <div className="absolute -right-3.5 -bottom-3.5 h-[88%] w-[88%] rounded-[32px] bg-[#13093A]" />

              {/* Main Portrait Frame */}
              <div className="group relative z-10 flex flex-1 flex-col justify-between overflow-hidden rounded-[32px] border border-[#231161]/12 bg-gradient-to-b from-[#EAEFF8] via-[#F4F7FB] to-[#E3F7F4] pt-12 shadow-xl">
                <span className="absolute top-4 right-4 z-20 rounded-full border border-[#159F98]/25 bg-white/90 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#159F98] backdrop-blur-sm shadow-2xs">
                  DM Endocrinology
                </span>
                <div className="flex flex-1 items-end justify-center px-2">
                  <img
                    src={doctor.photo}
                    alt={doctor.name}
                    className="w-full max-w-full h-auto max-h-[540px] object-contain object-bottom transition duration-500 group-hover:scale-[1.02]"
                  />
                </div>

                {/* Frosted Bottom Signature Bar */}
                <div className="border-t border-[#231161]/10 bg-white/88 px-6 py-4.5 text-center backdrop-blur-md">
                  <p className="whitespace-nowrap font-serif text-base sm:text-xl font-medium text-[#170D3E] leading-tight">
                    {doctor.name}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-[#159F98]">
                    {doctor.superSpeciality} · Assistant Professor, KIMS
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Editorial Statement + Interactive Clinical Tabs */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-3">
              <span className="h-[1.5px] w-9 bg-[#159F98]" />
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#159F98]">
                About the Specialist
              </span>
            </div>

            <h2 className="mt-4 font-serif text-4xl sm:text-5xl lg:text-[3.35rem] font-normal tracking-tight text-[#170D3E] leading-[1.08]">
              Precision endocrinology, delivered with calm and clarity.
            </h2>

            <p className="mt-5 max-w-3xl text-base sm:text-lg leading-relaxed text-[#4A4660]">
              Aadhya Endocare is founded on a simple belief: hormone and diabetes care works best
              when you truly understand what your body is doing. Every evaluation is led directly
              by{' '}
              <span className="whitespace-nowrap font-semibold text-[#170D3E]">
                {doctor.name}
              </span>{' '}
              with unhurried attention and evidence-based precision.
            </p>

            {/* Doctor Studies & Academic Credentials as Circular Seals */}
            <div className="mt-7 flex flex-nowrap items-center justify-between sm:justify-start gap-2.5 sm:gap-7">
              {/* Seal 1: MBBS, MD (General Medicine) */}
              <svg
                viewBox="0 0 140 140"
                className="w-full max-w-[108px] sm:max-w-none sm:h-32 sm:w-32 aspect-square drop-shadow-xs"
                role="img"
                aria-label="MBBS, MD General Medicine"
              >
                <circle cx="70" cy="70" r="66" fill="#FFFFFF" stroke="#13093A" strokeWidth="3.5" />
                <circle cx="70" cy="70" r="60" fill="none" stroke="#C59B27" strokeWidth="2.5" />
                <circle cx="70" cy="70" r="52" fill="none" stroke="#13093A" strokeWidth="1" />
                <path
                  d="M44 48 A28 28 0 0 1 96 48"
                  fill="none"
                  stroke="#C59B27"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <path
                  d="M50 48 A22 22 0 0 1 90 48"
                  fill="none"
                  stroke="#159F98"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <text
                  x="70"
                  y="66"
                  textAnchor="middle"
                  fill="#13093A"
                  fontSize="14"
                  fontWeight="800"
                  letterSpacing="0.5"
                >
                  MBBS, MD
                </text>
                <line x1="32" y1="74" x2="44" y2="74" stroke="#159F98" strokeWidth="1.2" />
                <line x1="96" y1="74" x2="108" y2="74" stroke="#159F98" strokeWidth="1.2" />
                <text
                  x="70"
                  y="77"
                  textAnchor="middle"
                  fill="#159F98"
                  fontSize="7"
                  fontWeight="700"
                  letterSpacing="1"
                >
                  INTERNAL
                </text>
                <text
                  x="70"
                  y="90"
                  textAnchor="middle"
                  fill="#13093A"
                  fontSize="8.5"
                  fontWeight="800"
                  letterSpacing="0.6"
                >
                  GENERAL
                </text>
                <text
                  x="70"
                  y="101"
                  textAnchor="middle"
                  fill="#13093A"
                  fontSize="8.5"
                  fontWeight="800"
                  letterSpacing="0.6"
                >
                  MEDICINE
                </text>
                <polygon points="70,108 74,114 66,114" fill="#C59B27" />
              </svg>

              {/* Seal 2: DM (Endocrinology) */}
              <svg
                viewBox="0 0 140 140"
                className="w-full max-w-[108px] sm:max-w-none sm:h-32 sm:w-32 aspect-square drop-shadow-xs"
                role="img"
                aria-label="DM Endocrinology"
              >
                <circle cx="70" cy="70" r="66" fill="#FFFFFF" stroke="#13093A" strokeWidth="3.5" />
                <circle cx="70" cy="70" r="60" fill="none" stroke="#159F98" strokeWidth="1.8" />
                <path d="M52 46 A18 18 0 0 1 88 46 Z" fill="#13093A" />
                <path
                  d="M46 46 A24 24 0 0 1 94 46"
                  fill="none"
                  stroke="#159F98"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <path
                  d="M40 46 A30 30 0 0 1 100 46"
                  fill="none"
                  stroke="#5EEAD4"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <text
                  x="70"
                  y="68"
                  textAnchor="middle"
                  fill="#13093A"
                  fontSize="19"
                  fontWeight="800"
                  letterSpacing="1"
                >
                  DM
                </text>
                <line x1="20" y1="77" x2="31" y2="77" stroke="#159F98" strokeWidth="1.2" />
                <line x1="109" y1="77" x2="120" y2="77" stroke="#159F98" strokeWidth="1.2" />
                <text
                  x="70"
                  y="80"
                  textAnchor="middle"
                  fill="#159F98"
                  fontSize="6.5"
                  fontWeight="700"
                  letterSpacing="0.8"
                >
                  SUPERSPECIALIST
                </text>
                <text
                  x="70"
                  y="95"
                  textAnchor="middle"
                  fill="#13093A"
                  fontSize="9"
                  fontWeight="800"
                  letterSpacing="0.5"
                >
                  ENDOCRINOLOGY
                </text>
                <polygon points="65,104 75,104 70,111" fill="#159F98" />
              </svg>

              {/* Seal 3: Assistant Professor, KIMS */}
              <svg
                viewBox="0 0 140 140"
                className="w-full max-w-[108px] sm:max-w-none sm:h-32 sm:w-32 aspect-square drop-shadow-xs"
                role="img"
                aria-label="Assistant Professor, KIMS"
              >
                <circle cx="70" cy="70" r="66" fill="#FFFFFF" stroke="#13093A" strokeWidth="3.5" />
                <circle cx="70" cy="70" r="60" fill="none" stroke="#159F98" strokeWidth="1.8" />
                <path
                  d="M54 24 L86 24 L86 44 C86 55 70 61 70 61 C70 61 54 55 54 44 Z"
                  fill="#13093A"
                />
                <path
                  d="M64 35 L76 35 M70 29 L70 41"
                  stroke="#5EEAD4"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
                <text
                  x="70"
                  y="79"
                  textAnchor="middle"
                  fill="#13093A"
                  fontSize="16"
                  fontWeight="800"
                  letterSpacing="1"
                >
                  KIMS
                </text>
                <line x1="26" y1="87" x2="40" y2="87" stroke="#159F98" strokeWidth="1.2" />
                <line x1="100" y1="87" x2="114" y2="87" stroke="#159F98" strokeWidth="1.2" />
                <text
                  x="70"
                  y="90"
                  textAnchor="middle"
                  fill="#159F98"
                  fontSize="7"
                  fontWeight="700"
                  letterSpacing="0.8"
                >
                  FACULTY
                </text>
                <text
                  x="70"
                  y="103"
                  textAnchor="middle"
                  fill="#13093A"
                  fontSize="7.5"
                  fontWeight="800"
                  letterSpacing="0.5"
                >
                  ASST. PROFESSOR
                </text>
                <circle cx="70" cy="113" r="2.8" fill="#159F98" />
              </svg>
            </div>

            {/* Interactive 3-Tab Switcher */}
            <div className="mt-9">
              <div className="grid w-full grid-cols-3 sm:inline-flex sm:w-auto gap-1 sm:gap-1.5 rounded-full border border-[#231161]/10 bg-white p-1 sm:p-1.5 shadow-2xs">
                {TABS.map((tab) => {
                  const isActive = tab.id === activeTab
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`rounded-full px-2 sm:px-5 py-2 text-[11px] sm:text-sm font-semibold whitespace-nowrap text-center transition cursor-pointer ${
                        isActive
                          ? 'bg-[#13093A] text-white shadow-xs'
                          : 'text-[#4A4660] hover:text-[#170D3E]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  )
                })}
              </div>

              {/* Active Tab Details with fixed min-height to prevent layout shift */}
              <div className="mt-5 grid gap-4 sm:min-h-[138px] sm:grid-cols-2">
                {currentTab.points.map((point) => (
                  <div
                    key={point.title}
                    className="rounded-2xl border border-[#231161]/10 bg-white/95 p-5 shadow-2xs transition hover:border-[#159F98]/45 hover:shadow-sm"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#159F98]" />
                      <div>
                        <p className="text-sm font-semibold text-[#170D3E]">
                          {point.title}
                        </p>
                        <p className="mt-1.5 text-xs sm:text-[13px] leading-relaxed text-[#4A4660]">
                          {point.detail}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
