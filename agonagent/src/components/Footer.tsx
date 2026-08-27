import { MessageCircle, Twitter, Instagram, Linkedin } from 'lucide-react'
import { openChat } from '../lib/openChat'

export default function Footer() {
  return (
    <footer className="bg-black pt-16 text-white">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-col justify-between gap-10 border-b border-white/10 pb-12 md:flex-row">
          <div className="max-w-sm">
            <a href="#top" className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#c8ff3d]">
                <MessageCircle size={16} className="text-black" />
              </span>
              <span className="text-lg font-extrabold tracking-tight text-white">
                Shop<span className="text-[#c8ff3d]">Bot</span>
              </span>
            </a>
            <p className="mt-4 text-sm leading-relaxed text-white/50">
              The AI shopping assistant that helps customers find products, check
              availability, track orders, and get instant support — 24/7.
            </p>
            <div className="mt-5 flex gap-3">
              {[Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/60 transition hover:border-[#c8ff3d] hover:text-[#c8ff3d]"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-widest text-white/40">Product</p>
              <ul className="space-y-2 text-sm text-white/60">
                <li><a href="#features" className="hover:text-white">Features</a></li>
                <li><a href="#demo" className="hover:text-white">Demo Store</a></li>
                <li><a href="#pricing" className="hover:text-white">Pricing</a></li>
              </ul>
            </div>
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-widest text-white/40">Company</p>
              <ul className="space-y-2 text-sm text-white/60">
                <li><a href="#how-it-works" className="hover:text-white">How it works</a></li>
                <li><a href="#" className="hover:text-white">Careers</a></li>
                <li><a href="#" className="hover:text-white">Blog</a></li>
              </ul>
            </div>
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-widest text-white/40">Support</p>
              <ul className="space-y-2 text-sm text-white/60">
                <li>
                  <button onClick={() => openChat()} className="hover:text-white">
                    Chat with Nova
                  </button>
                </li>
                <li><a href="#" className="hover:text-white">Help Center</a></li>
                <li><a href="#" className="hover:text-white">Status</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 py-6 text-xs text-white/35 md:flex-row">
          <p>© 2025 ShopBot Inc. All rights reserved.</p>
          <p>Built for a better support experience.</p>
        </div>
      </div>
    </footer>
  )
}
