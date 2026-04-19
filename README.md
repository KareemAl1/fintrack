# FinTrack

A personal finance dashboard that lets users log income and expenses, visualize spending with interactive charts, track account balance over time, and generate streaming AI-powered monthly financial summaries using the Anthropic API.

Built to demonstrate full-stack financial data visualization and AI integration targeting fintech roles.

## What FinTrack Does

- **Track transactions**: Log income and expenses with category tags, add/edit/delete with a clean CRUD interface.
- **Dashboard overview**: See total balance, monthly income, monthly expenses, and net savings at a glance.
- **Visualize spending**: Donut chart breaks down spending by category; line chart shows account balance over time.
- **AI monthly summary**: One-click streaming summary from Claude (Anthropic API) analyzing the user's actual transaction data with personalized recommendations.
- **Secure auth**: JWT-based login/signup with bcrypt password hashing.
- **Responsive + dark mode**: Works on mobile and desktop with a professional fintech aesthetic.

## Tech Stack

- **Framework**: Next.js 14 (App Router) + TypeScript
- **Database**: PostgreSQL via Supabase
- **Styling**: Tailwind CSS + shadcn/ui
- **Charts**: Recharts
- **AI**: Anthropic API (Claude) with streaming responses
- **Auth**: JWT (jose) + bcrypt
- **Deployment**: Vercel

## Live Demo

https://fintrack-demo.vercel.app

Click **Try Demo** on the landing page to log in instantly as a pre-seeded
account — no signup needed. The demo is wiped and reseeded with a realistic
month of transactions on every click so the dashboard, charts, and AI summary
all look great immediately.

Demo credentials (if you prefer the login form):

```
email:    demo@fintrack.app
password: Demo1234
```

## Setup Instructions

### 1. Clone and install

```bash
git clone https://github.com/your-username/fintrack.git
cd fintrack
npm install
```

### 2. Configure environment variables

Copy `.env.example` to `.env.local` and fill in:

```bash
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
ANTHROPIC_API_KEY=your_anthropic_api_key
JWT_SECRET=replace_with_a_long_random_string
```

### 3. Set up the database

In your Supabase project SQL editor, run the schema from `supabase/schema.sql`. This creates the `users` and `transactions` tables with proper indexes.

### 4. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 5. Deploy to Vercel

```bash
vercel
```

Set the four environment variables in the Vercel project settings, then redeploy.

## Project Structure

```
src/
├── app/
│   ├── (auth)/login, signup     # Auth pages
│   ├── api/                     # Route handlers (auth, transactions, summary)
│   ├── dashboard/               # Main dashboard + transactions pages
│   └── layout.tsx
├── components/
│   ├── charts/                  # LineChart, DonutChart
│   ├── dashboard/               # StatCard, hero widgets
│   ├── layout/                  # Sidebar nav
│   ├── summary/                 # Streaming AI summary
│   ├── transactions/            # Form, list
│   └── ui/                      # shadcn primitives
├── lib/                         # supabase, auth, anthropic, utils
└── types/                       # shared TypeScript types
supabase/schema.sql              # Postgres schema
middleware.ts                    # JWT route protection
```

## License

MIT
