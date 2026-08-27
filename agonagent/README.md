# ShopBot — AI Shopping Assistant

Marketing site for ShopBot, an AI shopping assistant, with a live in-page demo:
a mock storefront and a chat widget that answers product, availability, and
order-tracking questions against local mock data.

## Stack

- React 19 + TypeScript
- Vite 7
- Tailwind CSS 4
- Framer Motion, lucide-react

## Getting started

```bash
npm install
npm run dev      # dev server
npm run build    # type-check + production build to dist/
npm run preview  # serve the production build
npm run lint
```

## Layout

```
src/
  App.tsx                 page composition
  components/             landing sections (Hero, Features, Pricing, ...)
  components/chatbot/     chat widget and its message cards
  lib/chatEngine.ts       intent matching and reply generation
  lib/mockData.ts         demo products, orders, and FAQs
```

The chat responses are generated locally by `lib/chatEngine.ts` — there is no
backend and no external API call.

## Deployment

Static build; deployed on Vercel with root directory `agonagent`
(build `npm run build`, output `dist`).
