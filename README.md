# Gavel Wars

A standalone, no-dependency browser strategy game by Relmtech. Players compete against four AI investors across eight auction rounds. All money is simulated Nigerian naira; the game is not financial advice.

## Run locally

Open a terminal in this folder and run:

```powershell
npm install
npm run dev
```

Vite will print the local URL, usually `http://localhost:5173`.

To produce a static deployment build:

```powershell
npm run build
```

The deployable files are written to `dist/`. `npm run preview` can serve the production build locally.

## Game rules

- Start each season with ₦100 million and compete for three companies per round.
- Four AI investors use aggressive, value-focused, trend-chasing, and opportunistic bidding strategies.
- AI response order and each investor's willingness to bid vary by lot, so no opponent is guaranteed to win.
- Before bidding, every investor gets the same public company report: current market estimate, income, income yield, risk, and changes since the season opened. AI bids use those public signals; no investor knows the coming headline.
- Before each round, spend ₦5 million for a trade-desk lead tied to the actual upcoming news. The story hints at what may happen, but not the exact market impact.
- Borrow up to ₦50 million interest-free during a season. AI investors borrow only when their cash is short for a bid within their valuation limit. Loans are repaid from available cash at season end, and any unpaid balance reduces net worth.
- News changes every company's value and future income according to sector and risk, including companies not yet auctioned.
- Owning at least two companies in a sector increases income from that sector by 20%.
- Between rounds, liquidate a holding for half its current market value to free up cash.
- After round eight, the highest net worth wins. Best score, wins, season count, and player name are saved in this browser only.

When Umami is configured, the game sends one `season_completed` analytics event after a season ends, with final rank and elapsed seconds as event properties. Player names and account identifiers are not sent. Automatic pageview and click tracking are disabled; Umami may still attach standard visit context to the event. Without a Umami website ID, no analytics script is loaded and no analytics data is sent.

## Deploy

This project is configured as a Cloudflare Worker serving Vite's static build from `dist/` via `wrangler.jsonc`.

- Build command: `npm ci && npm run build`
- Deploy command: `npx wrangler deploy`
- Preview command: `npx wrangler dev`
- Build environment variable: `VITE_UMAMI_WEBSITE_ID`

For local Wrangler preview, first run `npm run build`, then `npx wrangler dev`.

### Measuring completed games

1. In Cloudflare Workers Builds settings, add the build environment variable `VITE_UMAMI_WEBSITE_ID` with the Umami website ID, then deploy.
2. After deployment, update the Umami website domain to the Worker hostname ending in `.workers.dev`. It is currently registered for the previous Render hostname.

The Umami website ID is a public identifier, not a secret. A local `.env` is already set up and ignored by Git; `.env.example` is a blank template for other environments. If you do not configure an ID, the game works normally without analytics. The game's personal scores remain local to each browser; this analytics event is only for aggregate completion, rank, and duration reporting.
