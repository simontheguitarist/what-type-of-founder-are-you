# What Kind of Founder Are You?

A fast, local-only startup parody quiz inspired by BuzzFeed, YC startup lore, and LinkedIn thought leadership.

The app asks 8 multiple-choice questions and returns a founder archetype with strengths, weaknesses, a typical sentence, a dangerous state, meme stats, copy-to-clipboard sharing, restart, transitions, and confetti.

## Founder Archetypes

- Der MVP-Vermeider
- Der Pitchdeck-Schamane
- Der LinkedIn-General
- Der Excel-Visionaer
- Der Chaos-Builder
- Der Customer-Whisperer
- Der Feature-Goblin
- Der Quiet Operator

## Stack

- Next.js
- TypeScript
- Tailwind CSS
- Framer Motion
- canvas-confetti
- lucide-react

## Run Locally

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

If port `3000` is busy:

```bash
npm run dev -- --port 3001
```

## Build

```bash
npm run build
npm run start
```

## Notes

Everything runs in the frontend. There is no auth, database, API, tracking, or AI dependency.
