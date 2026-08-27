import { HelpCircle } from 'lucide-react'
import type { FAQ } from '../../lib/mockData'

export default function FaqCard({ faq }: { faq: FAQ }) {
  return (
    <div className="w-full rounded-2xl border border-black/10 bg-white p-3.5 shadow-sm">
      <div className="flex items-start gap-2">
        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#c8ff3d]">
          <HelpCircle size={13} className="text-black" />
        </span>
        <div>
          <p className="text-sm font-semibold text-black">{faq.q}</p>
          <p className="mt-1 text-xs leading-relaxed text-black/60">{faq.a}</p>
        </div>
      </div>
    </div>
  )
}
