import { ArrowRight } from 'lucide-react'
import Marquee from './Marquee'
import { openChat } from '../lib/openChat'

export default function CTA() {
  return (
    <section className="bg-[#c8ff3d] py-24">
      <div className="mx-auto max-w-4xl px-5 text-center md:px-8">
        <h2 className="text-4xl font-extrabold uppercase leading-tight tracking-tight text-black md:text-6xl">
          Ready to deflect
          <br />
          your next 1,000 tickets?
        </h2>
        <p className="mx-auto mt-5 max-w-md text-sm text-black/60 md:text-base">
          Drop ShopBot into your storefront in minutes. Your customers get answers.
          Your team gets their inbox back.
        </p>
        <button
          onClick={() => openChat()}
          className="group mx-auto mt-8 inline-flex items-center gap-2 rounded-full bg-black px-7 py-4 text-sm font-bold text-white transition hover:bg-black/80"
        >
          Chat with Nova now
          <ArrowRight size={16} className="text-[#c8ff3d] transition group-hover:translate-x-1" />
        </button>
      </div>
      <div className="mt-16 border-t border-black/10 py-5 text-black">
        <Marquee text="TRY THE DEMO · ASK NOVA · SHOPBOT AI · " reverse />
      </div>
    </section>
  )
}
