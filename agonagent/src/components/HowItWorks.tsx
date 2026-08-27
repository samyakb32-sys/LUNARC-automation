import { motion } from 'framer-motion'

const STEPS = [
  {
    step: '01',
    title: 'Customer asks a question',
    desc: 'Any question, any phrasing — "where\'s my order", "do you have this in blue", "can I return this".',
  },
  {
    step: '02',
    title: 'Nova understands intent',
    desc: 'Our language model classifies the request — product search, stock check, order tracking, or support — instantly.',
  },
  {
    step: '03',
    title: 'Live data is pulled in',
    desc: 'Nova queries your catalog, inventory, and order systems in real time to build an accurate, useful answer.',
  },
  {
    step: '04',
    title: 'Resolved or handed off',
    desc: 'Most questions are solved on the spot. Anything complex is routed to your team with full conversation context.',
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-black py-24 text-white">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <p className="text-xs font-bold uppercase tracking-widest text-white/40">How it works</p>
        <h2 className="mt-3 max-w-xl text-4xl font-extrabold uppercase leading-tight tracking-tight md:text-5xl">
          From question to
          <br />
          <span className="text-[#c8ff3d]">resolution</span> in seconds.
        </h2>

        <div className="mt-16 grid gap-0 md:grid-cols-4">
          {STEPS.map((s, i) => (
            <motion.div
              key={s.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative border-t border-white/15 px-1 py-8 md:border-t-0 md:border-l md:px-6 md:py-0 ${
                i === 0 ? 'md:border-l-0 md:pl-0' : ''
              }`}
            >
              <span className="text-5xl font-extrabold text-white/15">{s.step}</span>
              <h3 className="mt-4 text-lg font-bold text-white">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/50">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
