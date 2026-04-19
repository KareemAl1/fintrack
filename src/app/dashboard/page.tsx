"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  PiggyBank,
  Wallet,
} from "lucide-react";
import { StatCard } from "@/components/dashboard/StatCard";
import { BalanceLineChart } from "@/components/charts/BalanceLineChart";
import { CategoryDonutChart } from "@/components/charts/CategoryDonutChart";
import { AISummary } from "@/components/summary/AISummary";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Transaction } from "@/types";
import { startOfMonth, endOfMonth } from "@/lib/utils";

export default function DashboardPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const res = await fetch("/api/transactions");
      const data = await res.json();
      setTransactions(data.transactions ?? []);
      setLoading(false);
    })();
  }, []);

  const stats = useMemo(() => {
    const from = startOfMonth();
    const to = endOfMonth();
    const thisMonth = transactions.filter((t) => {
      const d = new Date(t.occurred_at);
      return d >= from && d <= to;
    });
    const income = thisMonth
      .filter((t) => t.type === "income")
      .reduce((s, t) => s + Number(t.amount), 0);
    const expenses = thisMonth
      .filter((t) => t.type === "expense")
      .reduce((s, t) => s + Number(t.amount), 0);
    const balance = transactions.reduce(
      (s, t) => s + (t.type === "income" ? Number(t.amount) : -Number(t.amount)),
      0
    );
    return { income, expenses, net: income - expenses, balance };
  }, [transactions]);

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-semibold tracking-tight">Dashboard</h1>
        <p className="text-sm text-muted-foreground">
          Your financial picture for{" "}
          {new Date().toLocaleDateString("en-US", {
            month: "long",
            year: "numeric",
          })}
          .
        </p>
      </header>

      <section className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total Balance" value={stats.balance} icon={Wallet} />
        <StatCard
          label="Monthly Income"
          value={stats.income}
          icon={ArrowUpRight}
          tone="positive"
        />
        <StatCard
          label="Monthly Expenses"
          value={stats.expenses}
          icon={ArrowDownRight}
          tone="negative"
        />
        <StatCard
          label="Net Savings"
          value={stats.net}
          icon={PiggyBank}
          tone={stats.net >= 0 ? "positive" : "negative"}
        />
      </section>

      <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Balance over time</CardTitle>
            <CardDescription>
              Cumulative balance across all your transactions.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="h-72 animate-pulse rounded-md bg-muted" />
            ) : (
              <BalanceLineChart transactions={transactions} />
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Spending by category</CardTitle>
            <CardDescription>Where your money is going.</CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="h-72 animate-pulse rounded-md bg-muted" />
            ) : (
              <CategoryDonutChart transactions={transactions} />
            )}
          </CardContent>
        </Card>
      </section>

      <section>
        <AISummary />
      </section>
    </div>
  );
}
