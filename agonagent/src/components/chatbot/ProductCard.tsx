import { Star, Check, AlertTriangle, X } from 'lucide-react'
import type { Product } from '../../lib/mockData'

export default function ProductCard({
  product,
  onAddToCart,
}: {
  product: Product
  onAddToCart: (p: Product) => void
}) {
  const inStock = product.stock > 0
  const low = product.stock > 0 && product.stock <= 5

  return (
    <div className="flex gap-3 rounded-2xl border border-black/10 bg-white p-3 shadow-sm">
      <img
        src={product.image}
        alt={product.name}
        className="h-20 w-20 shrink-0 rounded-xl object-cover"
      />
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-2">
          <p className="text-sm font-semibold leading-tight text-black">{product.name}</p>
          <span className="shrink-0 text-sm font-bold text-black">${product.price}</span>
        </div>
        <div className="mt-0.5 flex items-center gap-1 text-[11px] text-black/50">
          <Star size={11} className="fill-[#c8ff3d] text-[#c8ff3d]" />
          <span>{product.rating}</span>
          <span>· {product.category}</span>
        </div>
        <div
          className={`mt-1.5 inline-flex items-center gap-1 self-start rounded-full px-2 py-0.5 text-[11px] font-medium ${
            !inStock
              ? 'bg-red-100 text-red-600'
              : low
                ? 'bg-amber-100 text-amber-700'
                : 'bg-lime-100 text-lime-700'
          }`}
        >
          {!inStock ? <X size={11} /> : low ? <AlertTriangle size={11} /> : <Check size={11} />}
          {!inStock ? 'Out of stock' : low ? `Only ${product.stock} left` : 'In stock'}
        </div>
        <button
          onClick={() => onAddToCart(product)}
          disabled={!inStock}
          className="mt-2 w-full rounded-lg bg-black py-1.5 text-xs font-semibold text-white transition hover:bg-black/80 disabled:cursor-not-allowed disabled:bg-black/20"
        >
          {inStock ? 'Add to cart' : 'Notify me'}
        </button>
      </div>
    </div>
  )
}
