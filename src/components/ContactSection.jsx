import { useState } from 'react'
import { CheckCircle2, Mail, MapPin, Phone } from 'lucide-react'
import { CLINIC_INFO, SERVICES } from '../data/clinicData'

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    date: '',
    time: '',
    service: SERVICES[0].title,
    message: '',
  })

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const lines = [
      `Hello Aadhya Endocare, I would like to book a consultation.`,
      `Name: ${form.fullName}`,
      `Phone: ${form.phone}`,
      `Service: ${form.service}`,
      form.date ? `Preferred Date: ${form.date}` : null,
      form.time ? `Preferred Time: ${form.time}` : null,
      form.message ? `Notes: ${form.message}` : null,
    ].filter(Boolean)

    const whatsappUrl = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
      lines.join('\n'),
    )}`
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
    setSubmitted(true)
  }

  return (
    <section id="contact" className="bg-[#FAF8F5] py-12 sm:py-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left Info Card (#159F98 Teal) */}
          <div className="lg:col-span-4 flex flex-col justify-between rounded-2xl bg-[#159F98] p-7 sm:p-8 text-white shadow-lg">
            <div>
              <p className="inline-flex items-center gap-2 text-xs font-medium text-white/90">
                <span className="h-1.5 w-1.5 rounded-full bg-white" />
                A simple start
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-normal leading-tight text-white">
                Happy to guide you.
              </h2>

              <div className="mt-8 space-y-5 text-xs sm:text-[13px]">
                <div>
                  <p className="text-white/75">Monday – Friday</p>
                  <p className="mt-0.5 font-semibold text-white">9:00 AM – 7:00 PM</p>
                </div>
                <div>
                  <p className="text-white/75">Saturday</p>
                  <p className="mt-0.5 font-semibold text-white">9:00 AM – 3:00 PM</p>
                </div>
                <div>
                  <p className="text-white/75">Phone &amp; WhatsApp</p>
                  <a
                    href={CLINIC_INFO.phoneHref}
                    className="mt-0.5 inline-flex items-center gap-1.5 font-semibold text-white hover:underline"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    {CLINIC_INFO.phoneDisplay}
                  </a>
                </div>
                <div>
                  <p className="text-white/75">Email</p>
                  <a
                    href={`mailto:${CLINIC_INFO.email}`}
                    className="mt-0.5 inline-flex items-center gap-1.5 font-semibold text-white hover:underline"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    {CLINIC_INFO.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/20">
              <p className="text-[11px] uppercase tracking-wider text-white/75">
                Clinic Location
              </p>
              <p className="mt-1.5 flex items-start gap-2 text-xs sm:text-[13px] font-medium leading-relaxed text-white">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-white/90" />
                <span>{CLINIC_INFO.address}</span>
              </p>
              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(
                  `Aadhya Endocare ${CLINIC_INFO.address}`,
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/45 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-white hover:text-[#159F98]"
              >
                <MapPin className="h-3.5 w-3.5" />
                Open Clinic Map
              </a>
            </div>
          </div>

          {/* Right White Form Card */}
          <div className="lg:col-span-8 rounded-2xl border border-[#231161]/10 bg-white p-6 sm:p-8 lg:p-10 text-[#170D3E] shadow-xs">
            {submitted ? (
              <div className="flex h-full min-h-[360px] flex-col items-center justify-center text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#159F98]/15 text-[#159F98]">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <h3 className="mt-4 font-serif text-2xl sm:text-3xl font-normal text-[#170D3E]">
                  Opening WhatsApp for confirmation
                </h3>
                <p className="mt-2 max-w-md text-xs sm:text-sm text-[#4A4660]">
                  Thank you, <span className="font-semibold text-[#170D3E]">{form.fullName}</span>.
                  Your consultation details for {form.service} are ready to send on WhatsApp (
                  {CLINIC_INFO.phoneDisplay}).
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 rounded-full bg-[#159F98] hover:bg-[#10857F] px-6 py-2.5 text-xs sm:text-sm font-semibold text-white transition cursor-pointer"
                >
                  Submit another request
                </button>
              </div>
            ) : (
              <>
                <h3 className="font-serif text-2xl font-normal text-[#170D3E]">
                  Patient information
                </h3>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold text-[#170D3E]">
                        Full name
                      </label>
                      <input
                        type="text"
                        required
                        value={form.fullName}
                        onChange={handleChange('fullName')}
                        placeholder="Enter your full name"
                        className="mt-1.5 w-full rounded-xl bg-[#FAF8F5] px-4 py-3 text-xs sm:text-sm text-[#170D3E] placeholder:text-[#4A4660]/55 outline-none ring-1 ring-[#231161]/10 focus:ring-[#159F98]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#170D3E]">
                        Contact number
                      </label>
                      <input
                        type="tel"
                        required
                        value={form.phone}
                        onChange={handleChange('phone')}
                        placeholder="+91 94948 54444"
                        className="mt-1.5 w-full rounded-xl bg-[#FAF8F5] px-4 py-3 text-xs sm:text-sm text-[#170D3E] placeholder:text-[#4A4660]/55 outline-none ring-1 ring-[#231161]/10 focus:ring-[#159F98]"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold text-[#170D3E]">
                        Preferred appointment date
                      </label>
                      <input
                        type="date"
                        value={form.date}
                        onChange={handleChange('date')}
                        className="mt-1.5 w-full rounded-xl bg-[#FAF8F5] px-4 py-3 text-xs sm:text-sm text-[#170D3E] outline-none ring-1 ring-[#231161]/10 focus:ring-[#159F98]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#170D3E]">
                        Preferred appointment time
                      </label>
                      <select
                        value={form.time}
                        onChange={handleChange('time')}
                        className="mt-1.5 w-full rounded-xl bg-[#FAF8F5] px-4 py-3 text-xs sm:text-sm text-[#170D3E] outline-none ring-1 ring-[#231161]/10 focus:ring-[#159F98]"
                      >
                        <option value="">Select one...</option>
                        <option value="Morning (9:00 AM – 12:30 PM)">
                          Morning (9:00 AM – 12:30 PM)
                        </option>
                        <option value="Afternoon (12:30 PM – 4:00 PM)">
                          Afternoon (12:30 PM – 4:00 PM)
                        </option>
                        <option value="Evening (4:00 PM – 7:00 PM)">
                          Evening (4:00 PM – 7:00 PM)
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#170D3E]">
                      Service type
                    </label>
                    <select
                      value={form.service}
                      onChange={handleChange('service')}
                      className="mt-1.5 w-full rounded-xl bg-[#FAF8F5] px-4 py-3 text-xs sm:text-sm text-[#170D3E] outline-none ring-1 ring-[#231161]/10 focus:ring-[#159F98]"
                    >
                      {SERVICES.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#170D3E]">
                      Tell us about your health
                    </label>
                    <textarea
                      rows={3}
                      value={form.message}
                      onChange={handleChange('message')}
                      placeholder="Share your symptoms, recent HbA1c/thyroid values, or questions..."
                      className="mt-1.5 w-full rounded-xl bg-[#FAF8F5] px-4 py-3 text-xs sm:text-sm text-[#170D3E] placeholder:text-[#4A4660]/55 outline-none ring-1 ring-[#231161]/10 focus:ring-[#159F98]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="mt-2 w-full rounded-full bg-[#159F98] hover:bg-[#10857F] py-3.5 text-xs sm:text-sm font-semibold text-white shadow-md transition cursor-pointer"
                  >
                    Submit via WhatsApp
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
