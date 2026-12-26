# 2026-Christmass

A small Christmas app built with Next.js on Cloudflare Workers: a countdown to Ethiopian Christmas (January 7), a gift exchange for groups of friends, and mystery boxes. It works in English and Amharic and can be installed on a phone or computer.

Live site: https://christmas.nasi.work

## What's in it

| Route | What it does |
| --- | --- |
| `/` | Countdown and the three apps |
| `/2026` | The original 2026 greeting page, with its mystery gift and money jokes |
| `/exchange` | Gift Exchange: create a group, share its code, approve friends, match everyone |
| `/box/new` | Mystery Box: leave someone a message and let them guess who sent it |

There are no accounts. Each phone keeps a private token in a cookie for every group it joins, and "Copy my link" moves that access to another phone. The database stores only hashes of the tokens.

## Run it locally

You need Node.js 22.18 or later. The database runs locally too, so you don't need a Cloudflare account.

```bash
git clone https://github.com/Natnsis/2026-Christmass.git
cd 2026-Christmass
npm install
npm run db:local
npm run dev
```

Open http://localhost:3000.

| Command | What it does |
| --- | --- |
| `npm test` | Tests the matching and text rules |
| `npm run build` | Builds for production |
| `npm start` | Runs the production build in the local Workers runtime |
| `npm run db:local` | Creates or updates the tables in the local database |
| `npm run lint` | Runs ESLint |
| `npm run types` | Updates `worker-configuration.d.ts` after a change to `wrangler.jsonc` |

## Deploy

The site runs on Cloudflare Workers through [vinext](https://github.com/cloudflare/vinext), with a D1 database. `wrangler.jsonc` holds the domain, database and rate limit.

```bash
npx wrangler login
npm run db:remote   # only when migrations/ has something new
npm run deploy
```

## Where things are

- `lib/matching.ts`: who gives to whom. It makes as many girl-boy pairs as the group allows.
- `lib/exchange.ts`, `lib/boxes.ts`: database code, and the rules on who may see what.
- `lib/i18n/`: all text, in English and Amharic.
- `lib/christmas.ts`: the date for the countdown and for unlocking Mystery Box names.
- `components/app/`: the screens.
- `app/2026/`: the original page.

Reported mystery boxes are hidden, and `reported_at` is set on their row in the `boxes` table. There is no admin screen for them.
