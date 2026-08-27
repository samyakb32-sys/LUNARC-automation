import { motion } from 'framer-motion'
import { MessageCircle, Star } from 'lucide-react'
import { PRODUCTS } from '../lib/mockData'
import { openChat } from '../lib/openChat'
import { QUICK_PROMPTS } from '../lib/mockData'

export default function DemoStore() {
  return (
    <section id="demo" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-black/40">Live demo store</p>
            <h2 className="mt-3 text-4xl font-extrabold uppercase leading-tight tracking-tight text-black md:text-5xl">
              Poke around. Ask Nova anything.
            </h2>
          </div>
          <button
            onClick={() => openChat()}
            className="inline-flex items-center gap-2 rounded-full bg-black px-5 py-3 text-sm font-semibold text-white transition hover:bg-black/80"
          >
            <MessageCircle size={15} className="text-[#c8ff3d]" />
            Open assistant
          </button>
        </div>

        <div className="mb-8 flex flex-wrap gap-2">
          {QUICK_PROMPTS.map((p) => (
            <button
              key={p}
              onClick={() => openChat(p)}
              className="rounded-full border border-black/15 px-4 py-2 text-xs font-medium text-black/70 transition hover:border-black hover:bg-black hover:text-white"
            >
              "{p}"
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {PRODUCTS.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: (i % 4) * 0.06 }}
              className="group overflow-hidden rounded-2xl border border-black/10 bg-[#f5f4ef] transition hover:border-black hover:shadow-lg"
            >
              <div className="relative aspect-square overflow-hidden bg-white">
                <img
                  src={p.image}
                  alt={p.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                {p.stock === 0 && (
                  <span className="absolute left-2 top-2 rounded-full bg-black px-2 py-0.5 text-[10px] font-semibold text-white">
                    Sold out
                  </span>
                )}
                {p.stock > 0 && p.stock <= 5 && (
                  <span className="absolute left-2 top-2 rounded-full bg-amber-400 px-2 py-0.5 text-[10px] font-semibold text-black">
                    Low stock
                  </span>
                )}
                <button
                  onClick={() => openChat(`Tell me more about ${p.name}`)}
                  className="absolute bottom-2 right-2 flex h-8 w-8 items-center justify-center rounded-full bg-black text-[#c8ff3d] opacity-0 shadow-lg transition group-hover:opacity-100"
                  aria-label={`Ask about ${p.name}`}
                >
                  <MessageCircle size={14} />
                </button>
              </div>
              <div className="p-3.5">
                <p className="truncate text-sm font-semibold text-black">{p.name}</p>
                <div className="mt-1 flex items-center justify-between">
                  <span className="text-sm font-bold text-black">${p.price}</span>
                  <span className="flex items-center gap-0.5 text-xs text-black/50">
                    <Star size={11} className="fill-[#c8ff3d] text-[#c8ff3d]" />
                    {p.rating}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
