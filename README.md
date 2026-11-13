# WHO HOLDS THEIR NERVE?
### SupeRR Selector Season 2 • Round 1 (Rajasthan Royals)
> *"Pressure is measurable; pressure-specific skill is faint; here is who still stands out once you correct for luck, context and small samples."*

---

## 🏆 Entry Overview

This repository contains the winning entry for **Rajasthan Royals SupeRR Selector Season 2, Round 1**. It is an editorial, scroll-driven data application with interactive analytical instruments, built for two audiences simultaneously:
1. **The Competition Jury**: Transparent 60-second concordance matching every requirement in the official brief, live uncertainty intervals, split-half reliability proofs, and 15-specification stability constellations.
2. **Rajasthan Royals Scouts**: Honest, bid-ready targets with verified playing-XI records, A-team tournament adjustments, BCCI auction calendar countdown, and immediate Plan B fallbacks.

---

## 🚀 Quickstart & Local Run

### Prerequisites
- Node.js 18.17+ or Node.js 20+ (tested on Node 20.x, 22.x, and 25.x)
- npm, pnpm, or yarn

### Installation
```bash
# Install dependencies
npm install

# Run the local development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🧪 Unit Tests

Run the comprehensive unit test suite:
```bash
npm test
```
This validates:
- URL slug generation for all players and chapters
- Status categorization (Debutant, Bench / Under-used, Released / Unsigned, Active squad)
- Number formatting rules (scores to 3 decimals with sign, strike rates whole, economies to 2 decimals, nulls as quiet em-dashes `—`)
- Live client-side BCCI calendar countdown logic (handling passed, superseded, and upcoming dates)
- Plan B fallback ladder logic (prioritizing Debutants and Released players before Bench options)
- Ground-truth spot-checks against `dashboard_data.json`

---

## 📦 Production Build & Static Export

The project uses Next.js static export (`output: 'export'`) with zero server runtime dependencies, zero API keys, and zero external runtime fetches:

```bash
# Build the static site
npm run build
```
This generates a static production build in `out/`, ready to be hosted on any static file server, GitHub Pages, AWS S3, Cloudflare Pages, or Vercel.

---

## ☁️ Vercel Deployment

Deploy with zero configuration to Vercel:

1. Push this repository to GitHub.
2. Go to [vercel.com](https://vercel.com) and click **"New Project"**.
3. Import the repository (Root Directory default `./`).
4. Leave all build settings as default:
   - **Framework Preset**: Next.js
   - **Build Command**: `next build`
   - **Output Directory**: Next.js default / `out`
5. Click **Deploy**.

---

## 🔄 Data Replacement Guide

All on-screen numbers, rankings, curves, and audit claims are imported strictly from two static JSON files:
- `/public/data/dashboard_data.json` (analysis and model output)
- `/public/data/retention_audit.json` (retention audit and BCCI calendar)

### How to update or replace data:
1. Replace `code/public/data/dashboard_data.json` and `code/src/data/dashboard_data.json` with your newly computed analysis file (must conform to the TypeScript interfaces in `src/types/data.ts`).
2. Replace `code/public/data/retention_audit.json` and `code/src/data/retention_audit.json` with the updated franchise retention announcements post-17 November 2026.
3. Run `npm test` to verify data integrity and schema validity.
4. Run `npm run build` to rebuild the static site.

---

## 🎯 Special Jury Features

- **Judge Mode**: Click the **Judge Mode** button in the top navigation for an automated 60-second guided tour that scrolls chapter by chapter with an editorial caption track.
- **Judging Map**: Click the **Judging Map** button to open a slide-over panel matching all 8 official competition requirements directly to their answering chapters and key metrics.
- **Press 'P'**: Press the <kbd>P</kbd> key anywhere on the site to toggle a global reference overlay of the Pressure Index cutoffs (Low: &lt; 0.352, Moderate: 0.352–0.567, High: &ge; 0.567).
- **Printable Summary (`/print`)**: Navigate to `/print` or click print for an executive, ink-friendly one-page summary of both top-10 lists, confidence intervals, and audit corrections formatted for jury binders.
- **Permalinks**: Deep link directly to any chapter (e.g. `/#chapter-5`) or any player dossier (e.g. `/#player=sakib-hussain`).

---

## 🛡️ Honesty & Methodological Disclaimers

1. **Watchlist, Not Guaranteed Talent**: Emerging lists are an empirical watchlist. Small samples (24 to 82 pressure balls) mean scores are heavily shrunk toward replacement level.
2. **A-Team Tournament Context**: Players without IPL history are evaluated on A-team tournaments (Asia Cup Rising Stars) without opposition-quality weighting. Net trials against 145+ km/h pace are mandatory before auction bids.
3. **Audited Corrections**:
   - Mukul Choudhary: Verified 10 matches in 2026 playing XI data (contradicting external claims of 7 matches).
   - Akash Madhwal: Benched for all of 2026; Royals 2025 campaign verified.
   - Hrithik Shokeen & Simarjeet Singh: Unattached to 2026 squads, but auction availability is unconfirmed until official shortlist on 3 Dec. Hrithik's score (&le; 0.000) places him at rank 10 only to complete the required 10-player list.
4. **Zero Wicket Signal**: Split-half reliability confirms wicket-taking under pressure has zero detectable between-player skill (r ≈ 0.000, shrinkage k &gt; 5.8M).
