"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import {
  EXPENSE_CATEGORIES,
  INCOME_CATEGORIES,
  type Transaction,
  type TransactionType,
} from "@/types";

interface Props {
  onCreated: (t: Transaction) => void;
}

export function TransactionForm({ onCreated }: Props) {
  const [type, setType] = useState<TransactionType>("expense");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState<string>(EXPENSE_CATEGORIES[0]);
  const [description, setDescription] = useState("");
  const [occurredAt, setOccurredAt] = useState<string>(
    new Date().toISOString().slice(0, 10)
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const categories =
    type === "expense" ? EXPENSE_CATEGORIES : INCOME_CATEGORIES;

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/transactions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type,
          amount,
          category,
          description,
          occurred_at: new Date(occurredAt).toISOString(),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Failed");
      onCreated(data.transaction);
      setAmount("");
      setDescription("");
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 md:grid-cols-6">
      <div className="space-y-2 md:col-span-1">
        <Label>Type</Label>
        <Select
          value={type}
          onChange={(e) => {
            const next = e.target.value as TransactionType;
            setType(next);
            setCategory(
              (next === "expense"
                ? EXPENSE_CATEGORIES
                : INCOME_CATEGORIES)[0]
            );
          }}
        >
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </Select>
      </div>
      <div className="space-y-2 md:col-span-1">
        <Label>Amount</Label>
        <Input
          type="number"
          step="0.01"
          min="0"
          required
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
      </div>
      <div className="space-y-2 md:col-span-1">
        <Label>Category</Label>
        <Select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </Select>
      </div>
      <div className="space-y-2 md:col-span-1">
        <Label>Date</Label>
        <Input
          type="date"
          value={occurredAt}
          onChange={(e) => setOccurredAt(e.target.value)}
        />
      </div>
      <div className="space-y-2 md:col-span-1">
        <Label>Description</Label>
        <Input
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Optional"
        />
      </div>
      <div className="flex items-end md:col-span-1">
        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? "Adding..." : "Add"}
        </Button>
      </div>
      {error && (
        <p className="md:col-span-6 text-sm text-destructive">{error}</p>
      )}
    </form>
  );
}
