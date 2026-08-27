import { motion } from 'framer-motion'
import { Search, PackageCheck, Truck, Headset } from 'lucide-react'
import { openChat } from '../lib/openChat'

const FEATURES = [
  {
    num: '01',
    icon: Search,
    title: 'Find Products in Seconds',
    desc: 'Natural language search understands what shoppers actually mean — "waterproof speaker under $100" just works.',
    prompt: 'Find running shoes under $150',
  },
  {
    num: '02',
    icon: PackageCheck,
    title: 'Real-Time Availability',
    desc: 'Nova checks live inventory so customers never guess if an item is in stock, low, or sold out.',
    prompt: 'Is the Pulse Smart Watch in stock?',
  },
  {
    num: '03',
    icon: Truck,
    title: 'Effortless Order Tracking',
    desc: 'Drop in an order number and get a full shipping timeline, carrier, and ETA — no login required.',
    prompt: 'Track order SB-10298',
  },
  {
    num: '04',
    icon: Headset,
    title: 'Support That Escalates',
    desc: 'For anything Nova can\'t solve, it hands off seamlessly to a real human — with full context attached.',
    prompt: 'Talk to a human',
  },
]

export default function Features() {
  return (
    <section id="features" className="bg-[#f5f4ef] py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mb-14 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-black/40">What Nova does</p>
            <h2 className="mt-3 max-w-xl text-4xl font-extrabold uppercase leading-tight tracking-tight text-black md:text-5xl">
              One assistant.
              <br />
              Every customer question.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-black/50">
            ShopBot combines product search, live inventory, order lookups, and FAQ
            knowledge into a single conversational widget you can drop into any storefront.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.num}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group rounded-3xl border border-black/10 bg-white p-8 transition hover:border-black"
            >
              <div className="flex items-start justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-black text-[#c8ff3d]">
                  <f.icon size={20} />
                </span>
                <span className="text-sm font-bold text-black/20">{f.num}</span>
              </div>
              <h3 className="mt-6 text-xl font-bold text-black">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-black/55">{f.desc}</p>
              <button
                onClick={() => openChat(f.prompt)}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-black underline-offset-4 transition group-hover:underline"
              >
                Try: "{f.prompt}" →
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
