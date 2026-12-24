# LexiPro

![LexiPro home page with a sample case and three bids](docs/screenshot.jpg)

A demo legal workspace: two sides of a marketplace where clients post cases and lawyers bid on them,
plus case files, documents, appointments and an AI assistant.

> **This is a prototype, not a product.** There is no database. Signing in accepts any
> email and password, and the cases, clients, bids, appointments and analytics are sample data held
> in the browser. Do not use it for real legal work or real client information.

## What it covers

- **Client side** — post a case, review bids, track progress, message a lawyer, see appointments
- **Lawyer side** — a marketplace of open cases, bidding, case management, clients, documents
  and analytics
- **AI assistant** — chat, a case-outcome predictor, intake triage and a document generator, through
  the Vercel AI SDK and OpenAI
- **Experiments** — a blockchain-style evidence log, a virtual courtroom and a story mode

## Run it

```bash
pnpm install          # or npm install
pnpm dev              # http://localhost:3000
pnpm typecheck        # tsc --noEmit
pnpm build            # production build
```

Requires Node.js 20.19+. The AI features need an OpenAI key in `.env.local`. They have no sign-in or rate limit, so do not put a key on a
public deployment without a spending cap:

```bash
OPENAI_API_KEY=sk-...
```

Everything else runs without it.

## Built with

Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS, shadcn/ui, Radix UI, Framer Motion,
recharts, and the Vercel AI SDK.

## Licence

MIT. See [LICENSE](LICENSE).
