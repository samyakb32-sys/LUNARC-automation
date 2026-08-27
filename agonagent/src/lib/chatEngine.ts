import { PRODUCTS, ORDERS, FAQS, type Product, type Order, type FAQ } from './mockData'

export type MessageRole = 'bot' | 'user'

export interface ChatMessage {
  id: string
  role: MessageRole
  kind: 'text' | 'products' | 'order' | 'faq' | 'menu' | 'agent'
  text?: string
  products?: Product[]
  order?: Order
  faq?: FAQ
  options?: string[]
  timestamp: number
}

let idCounter = 0
export function nextId(): string {
  idCounter += 1
  return `m${Date.now()}_${idCounter}`
}

export const MAIN_MENU = [
  '🔎 Find a product',
  '📦 Track my order',
  '📋 Check availability',
  '💬 Support & FAQs',
  '🧑‍💻 Talk to a human',
]

function extractPrice(text: string): number | null {
  const match = text.match(/\$?(\d+(?:\.\d+)?)/)
  return match ? parseFloat(match[1]) : null
}

function scoreProduct(p: Product, query: string): number {
  const q = query.toLowerCase()
  let score = 0
  if (p.name.toLowerCase().includes(q)) score += 5
  if (p.category.toLowerCase().includes(q)) score += 3
  for (const tag of p.tags) {
    if (q.includes(tag) || tag.includes(q)) score += 2
  }
  const words = q.split(/\s+/).filter(Boolean)
  for (const w of words) {
    if (w.length < 3) continue
    if (p.name.toLowerCase().includes(w)) score += 1.5
    if (p.tags.some((t) => t.includes(w))) score += 1.5
    if (p.category.toLowerCase().includes(w)) score += 1
  }
  return score
}

export function searchProducts(query: string): Product[] {
  const under = /under|below|less than|<\s*\$?(\d+)/i.exec(query)
  const priceCeiling = under ? extractPrice(query) : null

  const scored = PRODUCTS.map((p) => ({ p, s: scoreProduct(p, query) }))
    .filter(({ s }) => s > 0)
    .sort((a, b) => b.s - a.s)

  let results = scored.length ? scored.map((s) => s.p) : PRODUCTS.slice()

  if (priceCeiling) {
    results = results.filter((p) => p.price <= priceCeiling)
  }

  return results.slice(0, 4)
}

export function findOrder(query: string): Order | null {
  const match = query.match(/SB-\d{4,6}/i)
  if (match) {
    const id = match[0].toUpperCase()
    return ORDERS.find((o) => o.id === id) || null
  }
  // fallback: any 4-6 digit number
  const numMatch = query.match(/\b\d{4,6}\b/)
  if (numMatch) {
    const id = `SB-${numMatch[0]}`
    return ORDERS.find((o) => o.id === id) || null
  }
  return null
}

export function searchFaq(query: string): FAQ | null {
  const q = query.toLowerCase()
  let best: { f: FAQ; s: number } | null = null
  for (const f of FAQS) {
    let s = 0
    for (const tag of f.tags) {
      if (q.includes(tag)) s += 2
    }
    if (q.includes(f.q.toLowerCase().slice(0, 8))) s += 1
    if (s > 0 && (!best || s > best.s)) best = { f, s }
  }
  return best ? best.f : null
}

export type Intent =
  | 'greeting'
  | 'find_product'
  | 'track_order'
  | 'availability'
  | 'faq'
  | 'agent'
  | 'thanks'
  | 'unknown'

export function detectIntent(raw: string): Intent {
  const text = raw.toLowerCase().trim()

  if (/^(hi|hey|hello|yo|sup|good (morning|afternoon|evening))\b/.test(text)) {
    return 'greeting'
  }
  if (/thank|thanks|thx|appreciate/.test(text)) return 'thanks'
  if (/human|agent|representative|real person|talk to (a )?person|escalate/.test(text)) {
    return 'agent'
  }
  if (/track|where is my order|order status|sb-\d/i.test(text)) return 'track_order'
  if (/in stock|available|availability|out of stock|do you have/.test(text)) {
    return 'availability'
  }
  if (
    /find|looking for|search|show me|need a|want a|recommend|buy|shop|browse|under \$?\d/.test(
      text,
    )
  ) {
    return 'find_product'
  }
  if (/return|refund|shipping|deliver|payment|pay|cancel|policy|international|secure|security/.test(text)) {
    return 'faq'
  }
  if (PRODUCTS.some((p) => text.includes(p.name.toLowerCase().split(' ')[0].toLowerCase()))) {
    return 'find_product'
  }
  return 'unknown'
}

export function stockLine(p: Product): string {
  if (p.stock === 0) return `😔 Out of stock right now — I can notify you when it's back.`
  if (p.stock <= 5) return `⚡ Only ${p.stock} left in stock — grab it soon!`
  return `✅ In stock (${p.stock} available)`
}
