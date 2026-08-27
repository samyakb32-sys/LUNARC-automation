import { motion } from 'framer-motion'
import { ArrowRight, Sparkles, Zap } from 'lucide-react'
import Marquee from './Marquee'
import { openChat } from '../lib/openChat'
import heroImg from '../assets/hero-shopping.jpg'

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-black pt-28 text-white">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 pb-16 md:grid-cols-2 md:px-8 md:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-white/70">
            <Sparkles size={13} className="text-[#c8ff3d]" />
            AI-Powered Customer Support
          </span>

          <h1 className="mt-6 text-5xl font-extrabold uppercase leading-[1.02] tracking-tight md:text-6xl lg:text-[4.2rem]">
            Instant answers.
            <br />
            Zero waiting.
            <br />
            <span className="text-[#c8ff3d]">Happy shoppers.</span>
          </h1>

          <p className="mt-6 max-w-md text-base leading-relaxed text-white/60 md:text-lg">
            ShopBot is the AI assistant that helps customers find products, check stock,
            track orders, and get support — instantly, 24/7, without a single ticket
            queue.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              onClick={() => openChat()}
              className="group inline-flex items-center gap-2 rounded-full bg-[#c8ff3d] px-6 py-3.5 text-sm font-bold text-black transition hover:bg-white"
            >
              Chat with Nova now
              <ArrowRight size={16} className="transition group-hover:translate-x-1" />
            </button>
            <a
              href="#demo"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-white hover:bg-white/5"
            >
              <Zap size={15} className="text-[#c8ff3d]" />
              Explore the demo store
            </a>
          </div>

          <div className="mt-10 flex items-center gap-6 text-white/40">
            <p className="text-xs">Trusted by fast-growing storefronts</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="relative mx-auto w-full max-w-sm"
        >
          <div className="absolute -inset-6 rounded-[3rem] bg-[#c8ff3d]/10 blur-2xl" />
          <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 shadow-2xl">
            <img src={heroImg} alt="ShopBot AI assistant" className="h-full w-full object-cover" />
          </div>
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -left-6 top-8 rounded-2xl border border-white/10 bg-black/80 p-3 shadow-xl backdrop-blur"
          >
            <p className="text-[11px] font-semibold text-white">✅ In stock — 24 left</p>
          </motion.div>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
            className="absolute -right-4 bottom-14 rounded-2xl border border-white/10 bg-black/80 p-3 shadow-xl backdrop-blur"
          >
            <p className="text-[11px] font-semibold text-white">📦 Order shipped today</p>
          </motion.div>
        </motion.div>
      </div>

      <div className="border-y border-white/10 bg-black py-5 text-white/80">
        <Marquee text="24/7 SUPPORT · INSTANT ANSWERS · SMART SEARCH · ORDER TRACKING · " />
      </div>
    </section>
  )
}
