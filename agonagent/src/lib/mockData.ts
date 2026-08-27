import headphones from '../assets/products/headphones.jpg'
import sneakers from '../assets/products/sneakers.jpg'
import smartwatch from '../assets/products/smartwatch.jpg'
import backpack from '../assets/products/backpack.jpg'
import sunglasses from '../assets/products/sunglasses.jpg'
import keyboard from '../assets/products/keyboard.jpg'
import speaker from '../assets/products/speaker.jpg'
import lamp from '../assets/products/lamp.jpg'

export interface Product {
  id: string
  name: string
  category: string
  price: number
  compareAt?: number
  stock: number
  rating: number
  image: string
  description: string
  tags: string[]
  colors: string[]
}

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Aero Wireless Headphones',
    category: 'Audio',
    price: 179,
    compareAt: 220,
    stock: 24,
    rating: 4.8,
    image: headphones,
    description:
      'Noise-cancelling over-ear headphones with 40-hour battery life and plush memory-foam cushions.',
    tags: ['headphones', 'audio', 'wireless', 'noise cancelling', 'bluetooth'],
    colors: ['Black', 'White', 'Sand'],
  },
  {
    id: 'p2',
    name: 'Stride Runner Sneakers',
    category: 'Footwear',
    price: 128,
    stock: 8,
    rating: 4.6,
    image: sneakers,
    description:
      'Lightweight breathable running sneakers with responsive foam cushioning for daily training.',
    tags: ['shoes', 'sneakers', 'running', 'footwear'],
    colors: ['White', 'Grey', 'Black'],
  },
  {
    id: 'p3',
    name: 'Pulse Smart Watch',
    category: 'Wearables',
    price: 249,
    compareAt: 289,
    stock: 0,
    rating: 4.7,
    image: smartwatch,
    description:
      'Fitness tracking smartwatch with heart-rate monitor, GPS, and a week-long battery.',
    tags: ['watch', 'smartwatch', 'wearable', 'fitness'],
    colors: ['Graphite', 'Silver'],
  },
  {
    id: 'p4',
    name: 'Voyage Leather Backpack',
    category: 'Bags',
    price: 159,
    stock: 15,
    rating: 4.9,
    image: backpack,
    description:
      'Full-grain leather backpack with padded 16" laptop sleeve and water-resistant lining.',
    tags: ['backpack', 'bag', 'leather', 'travel'],
    colors: ['Cognac', 'Espresso'],
  },
  {
    id: 'p5',
    name: 'Horizon Sunglasses',
    category: 'Accessories',
    price: 89,
    stock: 32,
    rating: 4.5,
    image: sunglasses,
    description:
      'Polarized UV400 sunglasses with a lightweight titanium frame and scratch-resistant lens.',
    tags: ['sunglasses', 'accessories', 'eyewear'],
    colors: ['Tortoise', 'Black', 'Gold'],
  },
  {
    id: 'p6',
    name: 'Keystroke Mechanical Keyboard',
    category: 'Tech',
    price: 139,
    stock: 4,
    rating: 4.7,
    image: keyboard,
    description:
      'Hot-swappable mechanical keyboard with per-key RGB lighting and PBT keycaps.',
    tags: ['keyboard', 'mechanical', 'tech', 'gaming', 'rgb'],
    colors: ['Black', 'White'],
  },
  {
    id: 'p7',
    name: 'Roam Portable Speaker',
    category: 'Audio',
    price: 99,
    stock: 19,
    rating: 4.4,
    image: speaker,
    description:
      'Waterproof portable speaker with 360° sound and 20-hour playtime for outdoor adventures.',
    tags: ['speaker', 'audio', 'bluetooth', 'portable'],
    colors: ['Blue', 'Black', 'Red'],
  },
  {
    id: 'p8',
    name: 'Lumen Desk Lamp',
    category: 'Home',
    price: 69,
    stock: 27,
    rating: 4.6,
    image: lamp,
    description:
      'Adjustable LED desk lamp with warm-to-cool dimming and a USB-C charging port.',
    tags: ['lamp', 'home', 'desk', 'lighting'],
    colors: ['White', 'Black'],
  },
]

export interface OrderItem {
  name: string
  qty: number
  image: string
}

export type OrderStatus = 'Processing' | 'Packed' | 'Shipped' | 'Out for Delivery' | 'Delivered'

export interface Order {
  id: string
  status: OrderStatus
  placedOn: string
  eta: string
  carrier: string
  total: number
  items: OrderItem[]
  timeline: { label: OrderStatus; done: boolean; date?: string }[]
}

export const ORDERS: Order[] = [
  {
    id: 'SB-10234',
    status: 'Out for Delivery',
    placedOn: 'Nov 12, 2025',
    eta: 'Today, by 8:00 PM',
    carrier: 'SwiftShip Express',
    total: 179,
    items: [{ name: 'Aero Wireless Headphones', qty: 1, image: headphones }],
    timeline: [
      { label: 'Processing', done: true, date: 'Nov 12' },
      { label: 'Packed', done: true, date: 'Nov 12' },
      { label: 'Shipped', done: true, date: 'Nov 13' },
      { label: 'Out for Delivery', done: true, date: 'Nov 15' },
      { label: 'Delivered', done: false },
    ],
  },
  {
    id: 'SB-10298',
    status: 'Shipped',
    placedOn: 'Nov 14, 2025',
    eta: 'Nov 18, 2025',
    carrier: 'ParcelPoint',
    total: 228,
    items: [
      { name: 'Horizon Sunglasses', qty: 1, image: sunglasses },
      { name: 'Roam Portable Speaker', qty: 1, image: speaker },
    ],
    timeline: [
      { label: 'Processing', done: true, date: 'Nov 14' },
      { label: 'Packed', done: true, date: 'Nov 14' },
      { label: 'Shipped', done: true, date: 'Nov 15' },
      { label: 'Out for Delivery', done: false },
      { label: 'Delivered', done: false },
    ],
  },
  {
    id: 'SB-10310',
    status: 'Processing',
    placedOn: 'Nov 16, 2025',
    eta: 'Nov 21, 2025',
    carrier: 'SwiftShip Express',
    total: 159,
    items: [{ name: 'Voyage Leather Backpack', qty: 1, image: backpack }],
    timeline: [
      { label: 'Processing', done: true, date: 'Nov 16' },
      { label: 'Packed', done: false },
      { label: 'Shipped', done: false },
      { label: 'Out for Delivery', done: false },
      { label: 'Delivered', done: false },
    ],
  },
  {
    id: 'SB-10190',
    status: 'Delivered',
    placedOn: 'Nov 4, 2025',
    eta: 'Delivered Nov 9, 2025',
    carrier: 'ParcelPoint',
    total: 139,
    items: [{ name: 'Keystroke Mechanical Keyboard', qty: 1, image: keyboard }],
    timeline: [
      { label: 'Processing', done: true, date: 'Nov 4' },
      { label: 'Packed', done: true, date: 'Nov 4' },
      { label: 'Shipped', done: true, date: 'Nov 5' },
      { label: 'Out for Delivery', done: true, date: 'Nov 9' },
      { label: 'Delivered', done: true, date: 'Nov 9' },
    ],
  },
]

export interface FAQ {
  q: string
  a: string
  tags: string[]
}

export const FAQS: FAQ[] = [
  {
    q: 'What is your return policy?',
    a: 'You can return any unused item within 30 days of delivery for a full refund. Just start a return from your Orders page and print the prepaid label — no questions asked.',
    tags: ['return', 'refund', 'exchange', 'policy'],
  },
  {
    q: 'How long does shipping take?',
    a: 'Standard shipping takes 3-5 business days. Express shipping (2-day) is available at checkout for $9.99. Orders over $75 ship free with standard delivery.',
    tags: ['shipping', 'delivery', 'time', 'fast'],
  },
  {
    q: 'What payment methods do you accept?',
    a: 'We accept all major credit/debit cards, PayPal, Apple Pay, Google Pay, and Shop Pay installments for orders over $50.',
    tags: ['payment', 'pay', 'card', 'paypal'],
  },
  {
    q: 'How do I change or cancel my order?',
    a: 'Orders can be modified or cancelled within 1 hour of placing them from your order history. After that, our team can still help — just ask me to connect you to a human agent.',
    tags: ['cancel', 'change', 'modify', 'order'],
  },
  {
    q: 'Do you ship internationally?',
    a: 'Yes! We ship to over 40 countries. International orders typically arrive within 7-14 business days, and duties/taxes are calculated at checkout.',
    tags: ['international', 'shipping', 'countries', 'worldwide'],
  },
  {
    q: 'Is my payment information secure?',
    a: 'Absolutely. All transactions are encrypted with 256-bit SSL, and we never store your full card details on our servers.',
    tags: ['security', 'safe', 'secure', 'payment'],
  },
]

export const QUICK_PROMPTS = [
  'Find running shoes under $150',
  'Track order SB-10298',
  'Is the Pulse Smart Watch in stock?',
  'What is your return policy?',
]
