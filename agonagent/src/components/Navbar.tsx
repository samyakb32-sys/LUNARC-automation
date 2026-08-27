import { useEffect, useState } from 'react'
import { MessageCircle, Menu, X } from 'lucide-react'
import { openChat } from '../lib/openChat'

const LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'Demo Store', href: '#demo' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Pricing', href: '#pricing' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all ${
        scrolled ? 'bg-black/95 shadow-lg backdrop-blur' : 'bg-black'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
        <a href="#top" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#c8ff3d]">
            <MessageCircle size={16} className="text-black" />
          </span>
          <span className="text-lg font-extrabold tracking-tight text-white">
            Shop<span className="text-[#c8ff3d]">Bot</span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-white/70 transition hover:text-white"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <button
            onClick={() => openChat()}
            className="rounded-full bg-[#c8ff3d] px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-white"
          >
            Try Live Demo
          </button>
        </div>

        <button
          className="text-white md:hidden"
          onClick={() => setMobileOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/10 bg-black px-5 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setMobileOpen(false)}
                className="text-sm font-medium text-white/70"
              >
                {l.label}
              </a>
            ))}
            <button
              onClick={() => {
                setMobileOpen(false)
                openChat()
              }}
              className="mt-2 rounded-full bg-[#c8ff3d] px-5 py-2.5 text-sm font-semibold text-black"
            >
              Try Live Demo
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
