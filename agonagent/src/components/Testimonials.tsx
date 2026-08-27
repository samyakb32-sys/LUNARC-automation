import { motion } from 'framer-motion'
import { Quote } from 'lucide-react'

const QUOTES = [
  {
    quote:
      "Our support queue dropped by half in the first month. Customers get answers about stock and shipping before they even think to email us.",
    name: 'Priya Nair',
    role: 'Head of CX, Kindred Goods',
  },
  {
    quote:
      "The order tracking flow alone paid for itself. People just paste their order number into the chat instead of opening five tickets a day.",
    name: 'Marcus Lee',
    role: 'Founder, Northfield Supply',
  },
  {
    quote:
      "It feels like we hired ten support agents overnight. Setup took an afternoon, and shoppers actually enjoy talking to it.",
    name: 'Elena Ruiz',
    role: 'Ecommerce Lead, Tidal & Co.',
  },
]

export default function Testimonials() {
  return (
    <section className="bg-[#f5f4ef] py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <p className="text-xs font-bold uppercase tracking-widest text-black/40">Loved by support teams</p>
        <h2 className="mt-3 max-w-xl text-4xl font-extrabold uppercase leading-tight tracking-tight text-black md:text-5xl">
          Real stores. Real results.
        </h2>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {QUOTES.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex flex-col rounded-3xl border border-black/10 bg-white p-7"
            >
              <Quote size={22} className="text-[#c8ff3d]" fill="currentColor" />
              <p className="mt-4 flex-1 text-sm leading-relaxed text-black/70">{t.quote}</p>
              <div className="mt-6 flex items-center gap-3 border-t border-black/5 pt-4">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-black text-xs font-bold text-[#c8ff3d]">
                  {t.name.split(' ').map((n) => n[0]).join('')}
                </div>
                <div>
                  <p className="text-sm font-semibold text-black">{t.name}</p>
                  <p className="text-xs text-black/45">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
