import { STATS } from '../data/clinicData'

export default function StatsStrip() {
  return (
    <section className="relative z-20 mx-1.5 sm:mx-2 -mt-12 sm:-mt-16 rounded-t-[44px] sm:rounded-t-[64px] bg-[#FAF8F5] pt-16 pb-12">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 md:gap-0 md:divide-x md:divide-[#231161]/15">
          {STATS.map((stat) => (
            <div key={stat.value} className="md:px-10 first:md:pl-0 last:md:pr-0">
              <p className="font-serif text-4xl sm:text-5xl font-normal tracking-tight text-[#170D3E]">
                {stat.value}
              </p>
              <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[#4A4660]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
