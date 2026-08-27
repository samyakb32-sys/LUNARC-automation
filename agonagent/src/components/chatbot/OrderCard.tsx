import { Check } from 'lucide-react'
import type { Order } from '../../lib/mockData'

export default function OrderCard({ order }: { order: Order }) {
  return (
    <div className="w-full rounded-2xl border border-black/10 bg-white p-3.5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm font-bold text-black">{order.id}</p>
        <span className="rounded-full bg-[#c8ff3d] px-2.5 py-0.5 text-[11px] font-semibold text-black">
          {order.status}
        </span>
      </div>
      <p className="mt-0.5 text-[11px] text-black/50">
        Placed {order.placedOn} · {order.carrier}
      </p>

      <div className="mt-3 flex items-center">
        {order.timeline.map((step, i) => (
          <div key={step.label} className="flex flex-1 items-center last:flex-none">
            <div className="flex flex-col items-center gap-1">
              <div
                className={`flex h-5 w-5 items-center justify-center rounded-full ${
                  step.done ? 'bg-black' : 'bg-black/10'
                }`}
              >
                {step.done && <Check size={11} className="text-white" />}
              </div>
              <span className="w-14 text-center text-[9px] leading-tight text-black/50">
                {step.label}
              </span>
            </div>
            {i < order.timeline.length - 1 && (
              <div
                className={`mx-0.5 h-0.5 flex-1 ${step.done ? 'bg-black' : 'bg-black/10'}`}
              />
            )}
          </div>
        ))}
      </div>

      <div className="mt-3 space-y-1.5 border-t border-black/5 pt-2.5">
        {order.items.map((it) => (
          <div key={it.name} className="flex items-center gap-2">
            <img src={it.image} alt={it.name} className="h-9 w-9 rounded-lg object-cover" />
            <p className="flex-1 text-xs text-black/70">
              {it.name} <span className="text-black/40">x{it.qty}</span>
            </p>
          </div>
        ))}
      </div>

      <div className="mt-2.5 flex items-center justify-between rounded-lg bg-[#f5f4ef] px-2.5 py-2 text-xs">
        <span className="text-black/50">Estimated arrival</span>
        <span className="font-semibold text-black">{order.eta}</span>
      </div>
    </div>
  )
}
