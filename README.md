# MARKET-ADVISOR-AI

A Next.js starter application for a multi-market AI trading command center.

## Current status

This ZIP is a **starter application**, not a finished or production trading system.

Included:
- Responsive dashboard shell
- Market watch with clearly labeled placeholder/demo values
- Setup checklist for liquidity sweep → structure break → FVG → retest
- AI chat interface and server-side OpenAI API route
- Basic safety messaging and no broker order execution

Not yet included:
- Verified live market data feeds
- TradingView webhook receiver or Pine alert script
- Supabase authentication/database/trade journal
- Voice/realtime assistant
- Vest Markets account connection or order execution
- Backtesting, monitoring, security review, or production deployment

Vest Markets' public developer documentation previously marked API documentation as coming soon. Do not automate browser login or share broker credentials. Only add execution after a supported, approved integration is confirmed.

## Requirements

- Node.js 20.9 or newer
- npm
- Git

## Run locally or in GitHub Codespaces

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

To enable the AI route, add your OpenAI API key to `.env.local`:

```env
OPENAI_API_KEY=your_private_key_here
```

Never commit `.env.local` or expose the key in client-side code. The `.gitignore` excludes `.env*`.

## Build check

```bash
npm run build
```

## Push to GitHub

```bash
git add .
git commit -m "Add MARKET ADVISOR AI starter dashboard"
git push
```

## Next milestones

1. Connect authenticated Supabase storage and trade journal.
2. Add verified market-data adapters and timestamps.
3. Add TradingView alert webhook validation, replay protection, and event logging.
4. Implement and test deterministic setup detection.
5. Add AI chart explanation grounded in actual market data.
6. Add voice interaction.
7. Add risk controls, paper/simulation testing, and security review.
8. Evaluate approved Vest Markets execution connectivity before enabling any order routing.

Do not use demo values for trading decisions.
