import { useEffect, useState } from 'react'
import { X } from 'lucide-react'

export default function GrandOpeningModal({ onBookClick }) {
  const [mounted, setMounted] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    let frameId
    const delayTimer = setTimeout(() => {
      setMounted(true)
      frameId = requestAnimationFrame(() => {
        requestAnimationFrame(() => setVisible(true))
      })
    }, 2500)

    return () => {
      clearTimeout(delayTimer)
      if (frameId) cancelAnimationFrame(frameId)
    }
  }, [])

  const handleClose = () => {
    setVisible(false)
    setTimeout(() => setMounted(false), 350)
  }

  const handleBook = () => {
    handleClose()
    setTimeout(() => {
      onBookClick()
    }, 360)
  }

  useEffect(() => {
    if (!mounted) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') handleClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mounted])

  if (!mounted) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Aadhya Endocare Grand Opening Invitation"
      onClick={handleClose}
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 transition-all duration-400 ease-out ${
        visible
          ? 'bg-[#13093A]/70 backdrop-blur-sm opacity-100'
          : 'bg-[#13093A]/0 backdrop-blur-none opacity-0 pointer-events-none'
      }`}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative w-full max-w-[540px] rounded-3xl bg-white p-3 sm:p-4 shadow-2xl transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          visible
            ? 'translate-y-0 scale-100 opacity-100'
            : 'translate-y-6 scale-95 opacity-0'
        }`}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close invitation popup"
          className="absolute -top-3 -right-3 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[#231161]/15 bg-white text-[#170D3E] shadow-lg transition hover:scale-105 hover:bg-[#159F98] hover:text-white cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Crisp Invitation Image */}
        <div className="overflow-hidden rounded-2xl bg-[#FAF8F5]">
          <img
            src="/images/invitation-card.png"
            alt="Aadhya Endocare Grand Opening Invitation — Sunday, 27th December 2026, 9:00 AM Onwards"
            className="w-full h-auto max-h-[74vh] object-contain"
          />
        </div>

        {/* Bottom Action Row */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2.5 px-1">
          <a
            href="/Invitation%20Card.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-[#231161]/20 bg-[#FAF8F5] px-4 py-2 text-xs font-semibold text-[#170D3E] transition hover:border-[#159F98] hover:text-[#159F98]"
          >
            View PDF
          </a>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleClose}
              className="rounded-full px-4 py-2 text-xs font-medium text-[#4A4660] hover:text-[#170D3E] cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={handleBook}
              className="rounded-full bg-[#159F98] hover:bg-[#10857F] px-5 py-2 text-xs font-semibold text-white shadow-sm transition cursor-pointer"
            >
              Book Consultation
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
