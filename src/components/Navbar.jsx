import { useState } from 'react'
import { Menu, X } from 'lucide-react'

const NAV_LINKS = [
  { label: 'Home', href: '#top' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'FAQs', href: '#faq' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar({ onBookClick }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const handleNavClick = () => {
    setMenuOpen(false)
  }

  const handleMobileBook = () => {
    setMenuOpen(false)
    onBookClick()
  }

  return (
    <header className="relative z-40 w-full bg-[#FAF8F5]">
      <div className="mx-auto flex h-20 sm:h-22 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <a href="#top" className="flex items-center shrink-0">
          <img
            src="/logo.png"
            alt="Aadhya Endocare"
            className="h-11 sm:h-14 w-auto object-contain"
          />
        </a>

        {/* Desktop Centered Navigation Links */}
        <nav className="hidden md:flex items-center gap-9 text-[15px] font-medium text-[#170D3E]/85">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#008B7D] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Pill CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onBookClick}
            className="hidden sm:inline-flex rounded-full bg-[#159F98] hover:bg-[#10857F] px-6 py-2.5 text-sm sm:text-[15px] font-semibold text-white transition cursor-pointer"
          >
            Book Consultation
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-full border border-[#231161]/15 bg-white text-[#170D3E] shadow-2xs transition hover:border-[#159F98] hover:text-[#159F98] cursor-pointer"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Smooth Top-Down Unroll / Bottom-Up Roll Overlay Menu */}
      <div
        className={`md:hidden absolute top-[calc(100%-6px)] right-3 left-3 z-50 grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          menuOpen
            ? 'pointer-events-auto grid-rows-[1fr] opacity-100'
            : 'pointer-events-none grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden rounded-3xl border border-[#231161]/10 bg-white/98 shadow-2xl backdrop-blur-md">
          <div className="p-4">
            <nav className="flex flex-col space-y-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleNavClick}
                  className="rounded-2xl px-4 py-3 text-sm font-medium text-[#170D3E] transition hover:bg-[#FAF8F5] hover:text-[#159F98]"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <button
              type="button"
              onClick={handleMobileBook}
              className="mt-3 w-full rounded-full bg-[#159F98] hover:bg-[#10857F] py-3 text-sm font-semibold text-white shadow-sm transition cursor-pointer"
            >
              Book Consultation
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
