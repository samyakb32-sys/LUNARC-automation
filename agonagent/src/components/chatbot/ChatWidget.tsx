import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  MessageCircle,
  X,
  Send,
  Sparkles,
  ShoppingBag,
  Minus,
} from 'lucide-react'
import {
  MAIN_MENU,
  detectIntent,
  searchProducts,
  findOrder,
  searchFaq,
  stockLine,
  nextId,
  type ChatMessage,
} from '../../lib/chatEngine'
import { FAQS, PRODUCTS, type Product } from '../../lib/mockData'
import ProductCard from './ProductCard'
import OrderCard from './OrderCard'
import FaqCard from './FaqCard'
import TypingIndicator from './TypingIndicator'

const CATEGORIES = Array.from(new Set(PRODUCTS.map((p) => p.category)))
const SAMPLE_ORDER_IDS = ['SB-10234', 'SB-10298', 'SB-10310']

function botText(text: string, options?: string[]): ChatMessage {
  return { id: nextId(), role: 'bot', kind: 'text', text, options, timestamp: Date.now() }
}
function userText(text: string): ChatMessage {
  return { id: nextId(), role: 'user', kind: 'text', text, timestamp: Date.now() }
}
function botProducts(text: string, products: Product[]): ChatMessage {
  return { id: nextId(), role: 'bot', kind: 'products', text, products, timestamp: Date.now() }
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const [cartCount, setCartCount] = useState(0)
  const [toast, setToast] = useState<string | null>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (messages.length === 0) {
      setMessages([
        botText(
          "Hey there! 👋 I'm Nova, your AI shopping assistant. I can help you find products, check stock, track orders, or answer support questions.",
        ),
        botText('What would you like to do?', MAIN_MENU),
      ])
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, typing, open])

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 250)
  }, [open])

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), 2200)
    return () => clearTimeout(t)
  }, [toast])

  function addToCart(p: Product) {
    if (p.stock === 0) {
      setToast(`We'll notify you when "${p.name}" is back in stock`)
      return
    }
    setCartCount((c) => c + 1)
    setToast(`Added "${p.name}" to cart`)
  }

  function respond(raw: string): ChatMessage[] {
    const trimmed = raw.trim()

    // Direct menu actions
    if (trimmed === MAIN_MENU[0]) {
      return [
        botText("Great! Tell me what you're looking for — a name, category, or your budget.", CATEGORIES),
      ]
    }
    if (trimmed === MAIN_MENU[1]) {
      return [
        botText(
          "Sure, what's your order number? It usually looks like SB-10234. Here are a few recent ones you can try:",
          SAMPLE_ORDER_IDS,
        ),
      ]
    }
    if (trimmed === MAIN_MENU[2]) {
      return [botText('Which product should I check availability for?', PRODUCTS.slice(0, 5).map((p) => p.name))]
    }
    if (trimmed === MAIN_MENU[3]) {
      return [botText('Here are some common questions — tap one, or type your own:', FAQS.map((f) => f.q))]
    }
    if (trimmed === MAIN_MENU[4]) {
      return [
        { id: nextId(), role: 'bot', kind: 'agent', timestamp: Date.now() },
      ]
    }

    // exact FAQ chip
    const exactFaq = FAQS.find((f) => f.q === trimmed)
    if (exactFaq) {
      return [{ id: nextId(), role: 'bot', kind: 'faq', faq: exactFaq, timestamp: Date.now() }]
    }

    // exact order id chip
    const orderMatch = findOrder(trimmed)
    if (orderMatch && /SB-|^\d/i.test(trimmed)) {
      return [
        botText(`Found it! Here's the latest on order ${orderMatch.id}:`),
        { id: nextId(), role: 'bot', kind: 'order', order: orderMatch, timestamp: Date.now() },
      ]
    }

    const intent = detectIntent(trimmed)

    switch (intent) {
      case 'greeting':
        return [botText('Hey! 😊 How can I help you shop today?', MAIN_MENU)]

      case 'thanks':
        return [botText("You're very welcome! Anything else I can help with?", MAIN_MENU)]

      case 'agent':
        return [{ id: nextId(), role: 'bot', kind: 'agent', timestamp: Date.now() }]

      case 'track_order': {
        const order = findOrder(trimmed)
        if (order) {
          return [
            botText(`Found it! Here's the latest on order ${order.id}:`),
            { id: nextId(), role: 'bot', kind: 'order', order, timestamp: Date.now() },
          ]
        }
        return [
          botText(
            "I couldn't find that order number. Double check the ID (e.g. SB-10234) or try one of these:",
            SAMPLE_ORDER_IDS,
          ),
        ]
      }

      case 'availability': {
        const results = searchProducts(trimmed)
        if (results.length) {
          return [
            botProducts(
              results.length === 1
                ? stockLine(results[0])
                : `Here's the availability for what I found:`,
              results,
            ),
          ]
        }
        return [botText("I couldn't find that product. Could you tell me its name or category?", CATEGORIES)]
      }

      case 'find_product': {
        const results = searchProducts(trimmed)
        if (results.length) {
          return [botProducts(`I found ${results.length} match${results.length > 1 ? 'es' : ''} for you:`, results)]
        }
        return [
          botText("Hmm, I couldn't find a match. Try a category like:", CATEGORIES),
        ]
      }

      case 'faq': {
        const faq = searchFaq(trimmed)
        if (faq) return [{ id: nextId(), role: 'bot', kind: 'faq', faq, timestamp: Date.now() }]
        return [
          botText('Here are some common topics I can help with:', FAQS.map((f) => f.q)),
        ]
      }

      default: {
        // last resort: try product search since a lot of free text is product-ish
        const results = searchProducts(trimmed)
        if (results.length && trimmed.length > 2) {
          return [botProducts('Not sure I fully understood, but here are some products that might match:', results)]
        }
        return [
          botText(
            "I'm not 100% sure I understood that. I can help you find products, check stock, track an order, or answer FAQs. What would you like to do?",
            MAIN_MENU,
          ),
        ]
      }
    }
  }

  function handleSend(text?: string) {
    const value = (text ?? input).trim()
    if (!value) return
    setMessages((m) => [...m, userText(value)])
    setInput('')
    setTyping(true)
    const delay = 500 + Math.min(700, value.length * 12)
    setTimeout(() => {
      setTyping(false)
      setMessages((m) => [...m, ...respond(value)])
    }, delay)
  }

  const handleSendRef = useRef(handleSend)
  handleSendRef.current = handleSend

  useEffect(() => {
    function handler(e: Event) {
      const ce = e as CustomEvent<{ prefill?: string }>
      setOpen(true)
      if (ce.detail?.prefill) {
        setTimeout(() => handleSendRef.current(ce.detail!.prefill as string), 400)
      }
    }
    window.addEventListener('shopbot:open', handler)
    return () => window.removeEventListener('shopbot:open', handler)
  }, [])

  return (
    <>
      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="fixed bottom-28 right-6 z-[60] flex items-center gap-2 rounded-full bg-black px-4 py-2.5 text-sm font-medium text-white shadow-xl"
          >
            <ShoppingBag size={14} className="text-[#c8ff3d]" />
            {toast}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
            className="fixed bottom-24 right-4 z-50 flex h-[min(640px,calc(100vh-140px))] w-[min(400px,calc(100vw-32px))] flex-col overflow-hidden rounded-3xl border border-black/10 bg-[#f5f4ef] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between bg-black px-4 py-3.5">
              <div className="flex items-center gap-2.5">
                <div className="relative flex h-9 w-9 items-center justify-center rounded-full bg-[#c8ff3d]">
                  <Sparkles size={16} className="text-black" />
                  <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-black bg-green-400" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">Nova · Shop Assistant</p>
                  <p className="text-[11px] text-white/50">Online · replies instantly</p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setOpen(false)}
                  className="rounded-full p-1.5 text-white/60 transition hover:bg-white/10 hover:text-white"
                  aria-label="Minimize"
                >
                  <Minus size={16} />
                </button>
                <button
                  onClick={() => setOpen(false)}
                  className="rounded-full p-1.5 text-white/60 transition hover:bg-white/10 hover:text-white"
                  aria-label="Close"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Cart bar */}
            {cartCount > 0 && (
              <div className="flex items-center gap-2 bg-[#c8ff3d] px-4 py-1.5 text-[11px] font-semibold text-black">
                <ShoppingBag size={12} />
                {cartCount} item{cartCount > 1 ? 's' : ''} added to cart this session
              </div>
            )}

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
              {messages.map((m) => (
                <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[88%] ${m.role === 'user' ? '' : 'w-full'}`}>
                    {m.kind === 'text' && (
                      <div
                        className={`rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                          m.role === 'user'
                            ? 'rounded-br-sm bg-black text-white'
                            : 'rounded-bl-sm bg-white text-black shadow-sm'
                        }`}
                      >
                        {m.text}
                      </div>
                    )}
                    {m.kind === 'products' && (
                      <div className="space-y-2">
                        <div className="w-fit rounded-2xl rounded-bl-sm bg-white px-3.5 py-2.5 text-sm text-black shadow-sm">
                          {m.text}
                        </div>
                        <div className="space-y-2">
                          {m.products?.map((p) => (
                            <ProductCard key={p.id} product={p} onAddToCart={addToCart} />
                          ))}
                        </div>
                      </div>
                    )}
                    {m.kind === 'order' && m.order && <OrderCard order={m.order} />}
                    {m.kind === 'faq' && m.faq && <FaqCard faq={m.faq} />}
                    {m.kind === 'agent' && (
                      <div className="w-full rounded-2xl border border-black/10 bg-white p-4 text-center shadow-sm">
                        <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-[#c8ff3d]">
                          <MessageCircle size={18} className="text-black" />
                        </div>
                        <p className="text-sm font-semibold text-black">Connecting you to our team</p>
                        <p className="mt-1 text-xs text-black/50">
                          Average wait time is under 2 minutes. A support specialist named Maya will
                          be with you shortly at support@shopbot.ai.
                        </p>
                      </div>
                    )}
                    {m.options && m.options.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {m.options.map((opt) => (
                          <button
                            key={opt}
                            onClick={() => handleSend(opt)}
                            className="rounded-full border border-black/15 bg-white px-3 py-1.5 text-xs font-medium text-black transition hover:border-black hover:bg-black hover:text-white"
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
              {typing && (
                <div className="flex justify-start">
                  <TypingIndicator />
                </div>
              )}
            </div>

            {/* Input */}
            <div className="border-t border-black/10 bg-[#f5f4ef] p-3">
              <div className="flex items-center gap-2 rounded-full border border-black/10 bg-white px-2 py-1.5 shadow-sm">
                <input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask about products, orders, or support…"
                  className="flex-1 bg-transparent px-2 text-sm text-black outline-none placeholder:text-black/35"
                />
                <button
                  onClick={() => handleSend()}
                  disabled={!input.trim()}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-black text-white transition hover:bg-black/80 disabled:cursor-not-allowed disabled:bg-black/15"
                  aria-label="Send"
                >
                  <Send size={14} />
                </button>
              </div>
              <p className="mt-1.5 text-center text-[10px] text-black/30">
                Nova is an AI assistant · Demo responses, no real orders are placed
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating button */}
      <motion.button
        onClick={() => setOpen((o) => !o)}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        className="fixed bottom-5 right-5 z-50 flex h-15 w-15 items-center justify-center rounded-full bg-black text-white shadow-2xl"
        style={{ height: 60, width: 60 }}
        aria-label="Open chat assistant"
      >
        <AnimatePresence mode="wait" initial={false}>
          {open ? (
            <motion.span key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
              <X size={24} />
            </motion.span>
          ) : (
            <motion.span key="chat" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} className="relative">
              <MessageCircle size={24} className="text-[#c8ff3d]" />
            </motion.span>
          )}
        </AnimatePresence>
        {!open && (
          <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#c8ff3d] text-[9px] font-bold text-black">
            1
          </span>
        )}
      </motion.button>
    </>
  )
}
