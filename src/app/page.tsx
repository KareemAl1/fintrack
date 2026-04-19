"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  PiggyBank,
  Sparkles,
  Wallet,
  ShieldCheck,
  LineChart as LineChartIcon,
  Zap,
} from "lucide-react";

export default function LandingPage() {
  const router = useRouter();
  const [demoLoading, setDemoLoading] = useState(false);
  const [demoError, setDemoError] = useState<string | null>(null);

  async function tryDemo() {
    setDemoError(null);
    setDemoLoading(true);
    try {
      const res = await fetch("/api/auth/demo", { method: "POST" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Could not start demo.");
      router.push("/dashboard");
      router.refresh();
    } catch (e: any) {
      setDemoError(e.message);
      setDemoLoading(false);
    }
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-background">
      {/* Backdrop layers */}
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-60" />
      <div className="pointer-events-none absolute inset-0 bg-glow-green" />

      {/* Top nav */}
      <header className="relative z-10">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <div className="flex items-center gap-2">
            <Logo />
            <span className="text-base font-semibold tracking-tight">
              FinTrack
            </span>
          </div>
          <nav className="flex items-center gap-2 text-sm">
            <Link
              href="/login"
              className="rounded-md px-3 py-2 text-muted-foreground hover:text-foreground"
            >
              Log in
            </Link>
            <Link
              href="/signup"
              className="rounded-md bg-emerald-500 px-4 py-2 font-medium text-emerald-950 shadow-[0_0_24px_-6px_rgb(16,185,129)] hover:bg-emerald-400"
            >
              Get started
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="relative z-10 mx-auto max-w-6xl px-6 pb-20 pt-16 md:pt-24">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/5 px-3 py-1 text-xs text-emerald-300">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </span>
            Streaming AI summaries · Powered by Claude
          </span>

          <h1 className="mt-6 text-balance text-5xl font-semibold leading-[1.05] tracking-tight md:text-7xl">
            Know exactly where{" "}
            <span className="bg-gradient-to-r from-emerald-300 via-emerald-400 to-teal-300 bg-clip-text text-transparent">
              every dollar
            </span>{" "}
            goes.
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-pretty text-lg text-muted-foreground">
            FinTrack is a personal finance dashboard with live charts, category
            breakdowns, and a streaming monthly summary written by Claude using
            your real transactions.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/signup"
              className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-emerald-500 px-6 py-3 text-sm font-medium text-emerald-950 shadow-[0_0_30px_-8px_rgb(16,185,129)] hover:bg-emerald-400 sm:w-auto"
            >
              Create account
            </Link>
            <button
              onClick={tryDemo}
              disabled={demoLoading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-6 py-3 text-sm font-medium text-emerald-200 transition hover:border-emerald-400/50 hover:bg-emerald-500/20 disabled:opacity-60 sm:w-auto"
            >
              {demoLoading ? "Loading demo..." : "Try Demo"}
              <ArrowRight className="h-4 w-4" />
            </button>
            <Link
              href="/login"
              className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-border px-6 py-3 text-sm font-medium text-muted-foreground hover:bg-card hover:text-foreground sm:w-auto"
            >
              Log in
            </Link>
          </div>
          {demoError && (
            <p className="mt-4 text-sm text-rose-400">{demoError}</p>
          )}
          <p className="mt-3 text-xs text-muted-foreground">
            Demo loads instantly — no signup required.
          </p>
        </div>

        {/* Dashboard mockup */}
        <div className="relative mx-auto mt-20 max-w-5xl">
          <div className="absolute inset-x-12 -top-6 h-32 bg-emerald-400/30 blur-3xl" />
          <DashboardMockup />
        </div>
      </section>

      {/* Stats ticker */}
      <section className="relative z-10 border-y border-border/60 bg-card/30 backdrop-blur">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-px bg-border/60 px-0 md:grid-cols-4">
          <TickerCell label="This month tracked" value="$12,847.50" tone="green" />
          <TickerCell label="Transactions logged" value="24" />
          <TickerCell label="Categories" value="9" />
          <TickerCell label="Net savings rate" value="33%" tone="green" />
        </div>
      </section>

      {/* Features */}
      <section className="relative z-10 mx-auto max-w-6xl px-6 py-24">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
            Built for the way money actually moves.
          </h2>
          <p className="mt-3 text-muted-foreground">
            Three things every personal-finance app should nail. We focused on
            them and only them.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          <Feature
            icon={<LineChartIcon className="h-5 w-5" />}
            title="Live, fluid charts"
            body="A line chart for cumulative balance and a donut for category spend, both built with Recharts and re-rendered as you log transactions."
          />
          <Feature
            icon={<Sparkles className="h-5 w-5" />}
            title="Streaming AI summaries"
            body="One click sends your real transactions to Claude. The monthly summary streams back token-by-token with concrete suggestions."
          />
          <Feature
            icon={<ShieldCheck className="h-5 w-5" />}
            title="Secure by default"
            body="JWT in an httpOnly cookie, bcrypt password hashing, and every query scoped to the signed-in user against Supabase."
          />
        </div>
      </section>

      {/* Demo CTA card */}
      <section className="relative z-10 mx-auto max-w-6xl px-6 pb-24">
        <div className="relative overflow-hidden rounded-2xl border border-emerald-500/20 bg-gradient-to-br from-emerald-500/10 via-transparent to-transparent p-10 md:p-14">
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-emerald-400/20 blur-3xl" />
          <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-xl">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1 text-xs text-emerald-300">
                <Zap className="h-3 w-3" />
                Zero signup
              </div>
              <h3 className="text-2xl font-semibold tracking-tight md:text-3xl">
                See FinTrack in action in one click.
              </h3>
              <p className="mt-2 text-muted-foreground">
                The demo account is pre-loaded with a realistic month of
                income and expenses across categories. Charts, dashboard, and
                AI summary all light up immediately.
              </p>
            </div>
            <button
              onClick={tryDemo}
              disabled={demoLoading}
              className="inline-flex items-center gap-2 rounded-md bg-emerald-500 px-6 py-3 text-sm font-medium text-emerald-950 shadow-[0_0_30px_-8px_rgb(16,185,129)] hover:bg-emerald-400 disabled:opacity-60"
            >
              {demoLoading ? "Loading..." : "Try Demo"} <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      <footer className="relative z-10 border-t border-border/60">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-6 py-8 text-xs text-muted-foreground md:flex-row">
          <span>© {new Date().getFullYear()} FinTrack</span>
          <span className="text-center">
            Built to demonstrate full-stack financial data visualization and AI
            integration targeting fintech roles.
          </span>
        </div>
      </footer>
    </main>
  );
}

/* ---------- Small landing primitives ---------- */

function Logo() {
  return (
    <div className="flex h-8 w-8 items-center justify-center rounded-md bg-gradient-to-br from-emerald-400 to-teal-500 text-emerald-950 shadow-[0_0_18px_-4px_rgb(52,211,153)]">
      <Wallet className="h-4 w-4" />
    </div>
  );
}

function Feature({
  icon,
  title,
  body,
}: {
  icon: React.ReactNode;
  title: string;
  body: string;
}) {
  return (
    <div className="group relative overflow-hidden rounded-xl border border-border bg-card p-6 transition hover:border-emerald-500/30">
      <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-emerald-400/40 to-transparent opacity-0 transition group-hover:opacity-100" />
      <div className="mb-4 inline-flex h-9 w-9 items-center justify-center rounded-md bg-emerald-500/10 text-emerald-300">
        {icon}
      </div>
      <h3 className="text-base font-semibold">{title}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
        {body}
      </p>
    </div>
  );
}

function TickerCell({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone?: "green";
}) {
  return (
    <div className="bg-background px-6 py-6 text-center md:py-8">
      <div
        className={`text-ticker text-2xl font-semibold tracking-tight md:text-3xl ${
          tone === "green" ? "text-emerald-400" : "text-foreground"
        }`}
      >
        {value}
      </div>
      <div className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">
        {label}
      </div>
    </div>
  );
}

/* ---------- Inline dashboard mockup ---------- */

function DashboardMockup() {
  return (
    <div className="relative rounded-2xl border border-border bg-card/80 p-4 shadow-2xl shadow-emerald-500/10 backdrop-blur md:p-6">
      {/* Window chrome */}
      <div className="mb-4 flex items-center gap-1.5">
        <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
        <span className="ml-3 text-xs text-muted-foreground">
          fintrack.app/dashboard
        </span>
      </div>

      {/* Stat tiles */}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <MockStat
          icon={<Wallet className="h-3.5 w-3.5" />}
          label="Balance"
          value="$12,847.50"
        />
        <MockStat
          icon={<ArrowUpRight className="h-3.5 w-3.5" />}
          label="Income"
          value="$5,650.00"
          tone="positive"
        />
        <MockStat
          icon={<ArrowDownRight className="h-3.5 w-3.5" />}
          label="Expenses"
          value="$2,109.83"
          tone="negative"
        />
        <MockStat
          icon={<PiggyBank className="h-3.5 w-3.5" />}
          label="Net savings"
          value="$3,540.17"
          tone="positive"
        />
      </div>

      {/* Charts row */}
      <div className="mt-4 grid grid-cols-1 gap-3 lg:grid-cols-3">
        <div className="rounded-xl border border-border bg-background/60 p-4 lg:col-span-2">
          <div className="mb-3 flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-wider text-muted-foreground">
                Balance over time
              </p>
              <p className="text-ticker mt-0.5 text-lg font-semibold">
                +$3,540.17{" "}
                <span className="text-xs font-normal text-emerald-400">
                  ▲ 24.6%
                </span>
              </p>
            </div>
            <div className="hidden gap-1 text-xs text-muted-foreground md:flex">
              <span className="rounded bg-card px-2 py-1">1M</span>
              <span className="rounded bg-emerald-500/15 px-2 py-1 text-emerald-300">
                3M
              </span>
              <span className="rounded bg-card px-2 py-1">1Y</span>
            </div>
          </div>
          <MockLineChart />
        </div>

        <div className="rounded-xl border border-border bg-background/60 p-4">
          <p className="text-xs uppercase tracking-wider text-muted-foreground">
            Spending by category
          </p>
          <div className="mt-2 flex items-center justify-center">
            <MockDonutChart />
          </div>
          <ul className="mt-3 space-y-1.5 text-xs">
            <LegendDot color="#10b981" label="Housing" value="$1,650" />
            <LegendDot color="#34d399" label="Food" value="$284" />
            <LegendDot color="#6ee7b7" label="Transport" value="$197" />
            <LegendDot color="#a7f3d0" label="Other" value="$232" />
          </ul>
        </div>
      </div>

      {/* AI summary preview */}
      <div className="mt-4 rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4">
        <div className="mb-1 flex items-center gap-2 text-xs text-emerald-300">
          <Sparkles className="h-3.5 w-3.5" /> AI monthly summary · streaming
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground">
          You brought in <span className="text-foreground">$5,650</span> and
          spent <span className="text-foreground">$2,110</span> — a healthy
          <span className="text-emerald-400"> 33% savings rate</span>. Housing
          was your largest expense at $1,650
          <span className="ml-1 inline-block h-3 w-2 animate-pulse bg-emerald-400 align-middle" />
        </p>
      </div>
    </div>
  );
}

function MockStat({
  icon,
  label,
  value,
  tone,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  tone?: "positive" | "negative";
}) {
  return (
    <div className="rounded-xl border border-border bg-background/60 p-4">
      <div className="flex items-center justify-between text-muted-foreground">
        <span className="text-xs uppercase tracking-wider">{label}</span>
        <span>{icon}</span>
      </div>
      <p
        className={`text-ticker mt-2 text-xl font-semibold tracking-tight md:text-2xl ${
          tone === "positive"
            ? "text-emerald-400"
            : tone === "negative"
              ? "text-rose-400"
              : ""
        }`}
      >
        {value}
      </p>
    </div>
  );
}

function MockLineChart() {
  // Smooth ascending line — implies growth without claiming real data.
  const points =
    "0,90 30,82 60,84 90,72 120,76 150,60 180,58 210,46 240,40 270,30 300,22 330,18 360,12";
  return (
    <svg
      viewBox="0 0 360 110"
      className="h-32 w-full"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="lc" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#34d399" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#34d399" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[20, 50, 80].map((y) => (
        <line
          key={y}
          x1="0"
          x2="360"
          y1={y}
          y2={y}
          stroke="hsl(var(--border))"
          strokeDasharray="2 4"
          strokeWidth="0.5"
        />
      ))}
      <polygon points={`${points} 360,110 0,110`} fill="url(#lc)" />
      <polyline
        points={points}
        fill="none"
        stroke="#34d399"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="360" cy="12" r="3.5" fill="#34d399" />
      <circle cx="360" cy="12" r="7" fill="#34d399" fillOpacity="0.25" />
    </svg>
  );
}

function MockDonutChart() {
  // Donut wedges drawn with stroke-dasharray. Circumference = 2π·36 ≈ 226.19.
  const C = 226.19;
  const wedges = [
    { color: "#10b981", pct: 0.55 },
    { color: "#34d399", pct: 0.18 },
    { color: "#6ee7b7", pct: 0.13 },
    { color: "#a7f3d0", pct: 0.14 },
  ];
  let offset = 0;
  return (
    <svg viewBox="0 0 100 100" className="h-32 w-32 -rotate-90">
      <circle
        cx="50"
        cy="50"
        r="36"
        fill="none"
        stroke="hsl(var(--border))"
        strokeWidth="14"
      />
      {wedges.map((w, i) => {
        const len = w.pct * C;
        const dash = `${len} ${C - len}`;
        const dashOffset = -offset;
        offset += len;
        return (
          <circle
            key={i}
            cx="50"
            cy="50"
            r="36"
            fill="none"
            stroke={w.color}
            strokeWidth="14"
            strokeDasharray={dash}
            strokeDashoffset={dashOffset}
          />
        );
      })}
    </svg>
  );
}

function LegendDot({
  color,
  label,
  value,
}: {
  color: string;
  label: string;
  value: string;
}) {
  return (
    <li className="flex items-center justify-between text-muted-foreground">
      <span className="flex items-center gap-2">
        <span
          className="h-2 w-2 rounded-sm"
          style={{ backgroundColor: color }}
        />
        {label}
      </span>
      <span className="text-foreground/80">{value}</span>
    </li>
  );
}
