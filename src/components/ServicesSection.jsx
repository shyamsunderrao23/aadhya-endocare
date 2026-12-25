import { SERVICES } from '../data/clinicData'

export default function ServicesSection({ onBookClick }) {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#FAF8F5] pt-16 pb-10 sm:pt-20 sm:pb-12"
    >
      {/* Moving Cloud Sky Background Image with seamless 4-edge fade into #FAF8F5 */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src="/images/services-clouds.jpg"
          alt=""
          aria-hidden="true"
          className="animate-cloud-drift h-full w-full object-cover object-top opacity-85"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, #FAF8F5 0%, rgba(250,248,245,0.18) 18%, rgba(250,248,245,0.18) 42%, #FAF8F5 72%, #FAF8F5 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, #FAF8F5 0%, rgba(250,248,245,0) 18%, rgba(250,248,245,0) 82%, #FAF8F5 100%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        {/* Split Header matching Your First Visit */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="inline-flex items-center gap-3">
              <span className="h-[1.5px] w-9 bg-[#159F98]" />
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#159F98]">
                Our Services
              </span>
            </div>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-[#170D3E] leading-[1.1]">
              Endocrine care for every
              <br />
              condition, under one roof
            </h2>
          </div>

          <p className="max-w-md text-xs sm:text-sm leading-relaxed text-[#4A4660]">
            Comprehensive evaluation for diabetes, thyroid, PCOS, growth, and metabolic disorders —
            all guided by DM Endocrinology expertise.
          </p>
        </div>

        {/* 3 Text-Only Service Cards Per Row */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {SERVICES.map((service, idx) => (
            <article
              key={service.id}
              className="group flex flex-col justify-between rounded-2xl border border-[#231161]/10 bg-white/95 p-6 sm:p-7 shadow-xs backdrop-blur-xs transition duration-300 hover:-translate-y-1 hover:border-[#159F98]/45 hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#159F98]/12 text-xs font-bold text-[#159F98]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="rounded-full bg-[#FAF8F5] px-3 py-1 text-[11px] font-semibold text-[#231161]/80">
                    {service.tag}
                  </span>
                </div>

                <h3 className="mt-5 font-serif text-2xl sm:text-[1.6rem] font-normal text-[#170D3E] leading-snug">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4A4660]">
                  {service.description}
                </p>
              </div>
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

        <p className="mx-auto mt-10 sm:mt-12 mb-4 max-w-6xl text-center font-serif italic text-2xl sm:text-3xl lg:text-[2.3rem] font-medium leading-[1.32] text-[#231161]">
          “True endocrine care doesn’t just treat lab numbers —
          <br className="hidden lg:inline" />{' '}
          <span className="text-[#008B7D]">
            it restores the rhythm, energy, and confidence of everyday life.”
          </span>
        </p>
      </div>
    </section>
  )
}
