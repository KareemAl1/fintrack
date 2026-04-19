"use client";

import { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { TransactionForm } from "@/components/transactions/TransactionForm";
import { TransactionList } from "@/components/transactions/TransactionList";
import type { Transaction } from "@/types";

export default function TransactionsPage() {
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

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-semibold tracking-tight">Transactions</h1>
        <p className="text-sm text-muted-foreground">
          Log income and expenses, then edit or remove them anytime.
        </p>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>Add transaction</CardTitle>
          <CardDescription>One entry per income or expense.</CardDescription>
        </CardHeader>
        <CardContent>
          <TransactionForm
            onCreated={(t) => setTransactions((prev) => [t, ...prev])}
          />
        </CardContent>
      </Card>

      {loading ? (
        <div className="h-40 animate-pulse rounded-md bg-muted" />
      ) : (
        <TransactionList
          transactions={transactions}
          onUpdated={(t) =>
            setTransactions((prev) =>
              prev.map((p) => (p.id === t.id ? t : p))
            )
          }
          onDeleted={(id) =>
            setTransactions((prev) => prev.filter((p) => p.id !== id))
          }
        />
      )}
    </div>
  );
}
