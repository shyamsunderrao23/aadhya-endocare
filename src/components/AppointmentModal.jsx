import { useState } from 'react'
import { CheckCircle2, X } from 'lucide-react'
import { CLINIC_INFO, SERVICES } from '../data/clinicData'

export default function AppointmentModal({ open, onClose }) {
  const [submitted, setSubmitted] = useState(false)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [service, setService] = useState(SERVICES[0].title)

  if (!open) return null

  const handleSubmit = (e) => {
    e.preventDefault()
    const lines = [
      `Hello Aadhya Endocare, I would like to book a consultation.`,
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Service: ${service}`,
    ]
    const whatsappUrl = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
      lines.join('\n'),
    )}`
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
    setSubmitted(true)
  }

  const handleResetAndClose = () => {
    setSubmitted(false)
    setName('')
    setPhone('')
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#13093A]/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className="relative w-full max-w-md rounded-2xl bg-white p-6 sm:p-8 text-[#170D3E] shadow-2xl">
        <button
          type="button"
          onClick={handleResetAndClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 rounded-full p-1.5 text-[#4A4660] hover:bg-[#231161]/10 cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        {submitted ? (
          <div className="py-6 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#CCFBF1] text-[#008B7D]">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <h3 id="modal-title" className="mt-4 font-serif text-2xl font-medium text-[#170D3E]">
              Priority request received
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-[#4A4660]">
              Thank you, <span className="font-semibold text-[#170D3E]">{name}</span>. Our team
              will contact you on <span className="font-semibold text-[#170D3E]">{phone}</span>{' '}
              with opening consultation slots for {service}.
            </p>
            <button
              type="button"
              onClick={handleResetAndClose}
              className="mt-6 rounded-full bg-[#159F98] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#10857F] cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#008B7D]">
              Aadhya Endocare
            </p>
            <h3 id="modal-title" className="mt-1 font-serif text-2xl font-medium text-[#170D3E]">
              Request Priority Appointment
            </h3>
            <p className="mt-1 text-xs text-[#4A4660]">
              Consultation with Dr. Yavasani N Krishna Reddy (DM Endocrinology)
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#170D3E]">
                  Patient Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter full name"
                  className="mt-1 w-full rounded-xl border border-[#231161]/20 px-3.5 py-2.5 text-sm outline-none focus:border-[#008B7D]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#170D3E]">
                  Phone Number
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="mt-1 w-full rounded-xl border border-[#231161]/20 px-3.5 py-2.5 text-sm outline-none focus:border-[#008B7D]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#170D3E]">
                  Primary Concern
                </label>
                <select
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#231161]/20 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#008B7D]"
                >
                  {SERVICES.map((s) => (
                    <option key={s.id} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-[#159F98] hover:bg-[#10857F] py-3 text-sm font-semibold text-white shadow-md transition cursor-pointer"
              >
                Register Priority Request
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  )
}
