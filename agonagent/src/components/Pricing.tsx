import { Check } from 'lucide-react'
import { openChat } from '../lib/openChat'

const PLANS = [
  {
    name: 'Starter',
    price: '$49',
    desc: 'For new stores getting their first automated support flows live.',
    features: ['Up to 500 conversations/mo', 'Product search & FAQs', 'Order tracking', 'Email handoff'],
    highlight: false,
  },
  {
    name: 'Growth',
    price: '$149',
    desc: 'For growing stores that need deeper catalog & inventory sync.',
    features: [
      'Up to 5,000 conversations/mo',
      'Real-time inventory sync',
      'Multi-language support',
      'Live agent handoff',
      'Custom brand voice',
    ],
    highlight: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    desc: 'For high-volume storefronts with dedicated success support.',
    features: [
      'Unlimited conversations',
      'Dedicated onboarding',
      'Advanced analytics',
      'SLA & priority support',
      'Custom integrations',
    ],
    highlight: false,
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-black/40">Pricing</p>
          <h2 className="mx-auto mt-3 max-w-xl text-4xl font-extrabold uppercase leading-tight tracking-tight text-black md:text-5xl">
            Plans for every storefront
          </h2>
          <p className="mx-auto mt-4 max-w-md text-sm text-black/50">
            Start free for 14 days. Cancel anytime. No credit card required.
          </p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {PLANS.map((p) => (
            <div
              key={p.name}
              className={`flex flex-col rounded-3xl border p-8 ${
                p.highlight
                  ? 'border-black bg-black text-white shadow-2xl'
                  : 'border-black/10 bg-[#f5f4ef] text-black'
              }`}
            >
              {p.highlight && (
                <span className="mb-3 w-fit rounded-full bg-[#c8ff3d] px-3 py-1 text-[11px] font-bold text-black">
                  MOST POPULAR
                </span>
              )}
              <h3 className={`text-lg font-bold ${p.highlight ? 'text-white' : 'text-black'}`}>{p.name}</h3>
              <p className={`mt-3 text-4xl font-extrabold ${p.highlight ? 'text-white' : 'text-black'}`}>
                {p.price}
                {p.price !== 'Custom' && <span className="text-sm font-medium opacity-50">/mo</span>}
              </p>
              <p className={`mt-3 text-sm ${p.highlight ? 'text-white/60' : 'text-black/55'}`}>{p.desc}</p>

              <ul className="mt-6 flex-1 space-y-2.5">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <Check size={15} className={p.highlight ? 'mt-0.5 text-[#c8ff3d]' : 'mt-0.5 text-black'} />
                    <span className={p.highlight ? 'text-white/80' : 'text-black/70'}>{f}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => openChat("I'd like to try a plan")}
                className={`mt-8 rounded-full py-3 text-sm font-semibold transition ${
                  p.highlight
                    ? 'bg-[#c8ff3d] text-black hover:bg-white'
                    : 'bg-black text-white hover:bg-black/80'
                }`}
              >
                Get started
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
