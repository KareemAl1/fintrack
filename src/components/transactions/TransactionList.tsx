"use client";

import { Trash2, Pencil, Check, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn, formatCurrency, formatDate } from "@/lib/utils";
import type { Transaction } from "@/types";

interface Props {
  transactions: Transaction[];
  onUpdated: (t: Transaction) => void;
  onDeleted: (id: string) => void;
}

export function TransactionList({ transactions, onUpdated, onDeleted }: Props) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draftAmount, setDraftAmount] = useState("");
  const [draftDescription, setDraftDescription] = useState("");

  function beginEdit(t: Transaction) {
    setEditingId(t.id);
    setDraftAmount(String(t.amount));
    setDraftDescription(t.description ?? "");
  }

  async function saveEdit(t: Transaction) {
    const res = await fetch(`/api/transactions/${t.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        amount: draftAmount,
        description: draftDescription,
      }),
    });
    const data = await res.json();
    if (res.ok) {
      onUpdated(data.transaction);
      setEditingId(null);
    }
  }

  async function remove(id: string) {
    const res = await fetch(`/api/transactions/${id}`, { method: "DELETE" });
    if (res.ok) onDeleted(id);
  }

  if (transactions.length === 0) {
    return (
      <div className="rounded-md border border-border bg-card p-8 text-center text-sm text-muted-foreground">
        No transactions yet — add your first one above.
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-md border border-border">
      <table className="w-full text-sm">
        <thead className="bg-card text-left text-xs uppercase text-muted-foreground">
          <tr>
            <th className="px-4 py-3">Date</th>
            <th className="px-4 py-3">Type</th>
            <th className="px-4 py-3">Category</th>
            <th className="px-4 py-3">Description</th>
            <th className="px-4 py-3 text-right">Amount</th>
            <th className="px-4 py-3" />
          </tr>
        </thead>
        <tbody>
          {transactions.map((t) => {
            const isEditing = editingId === t.id;
            return (
              <tr key={t.id} className="border-t border-border bg-background/50">
                <td className="px-4 py-3 text-muted-foreground">
                  {formatDate(t.occurred_at)}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={cn(
                      "rounded-full px-2 py-0.5 text-xs font-medium",
                      t.type === "income"
                        ? "bg-emerald-500/10 text-emerald-400"
                        : "bg-rose-500/10 text-rose-400"
                    )}
                  >
                    {t.type}
                  </span>
                </td>
                <td className="px-4 py-3">{t.category}</td>
                <td className="px-4 py-3">
                  {isEditing ? (
                    <Input
                      value={draftDescription}
                      onChange={(e) => setDraftDescription(e.target.value)}
                    />
                  ) : (
                    <span className="text-muted-foreground">
                      {t.description ?? "—"}
                    </span>
                  )}
                </td>
                <td className="px-4 py-3 text-right font-medium">
                  {isEditing ? (
                    <Input
                      type="number"
                      step="0.01"
                      value={draftAmount}
                      onChange={(e) => setDraftAmount(e.target.value)}
                      className="ml-auto w-28 text-right"
                    />
                  ) : (
                    <span
                      className={
                        t.type === "income"
                          ? "text-emerald-400"
                          : "text-rose-400"
                      }
                    >
                      {t.type === "income" ? "+" : "-"}
                      {formatCurrency(Number(t.amount))}
                    </span>
                  )}
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-1">
                    {isEditing ? (
                      <>
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => saveEdit(t)}
                        >
                          <Check className="h-4 w-4" />
                        </Button>
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => setEditingId(null)}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </>
                    ) : (
                      <>
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => beginEdit(t)}
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => remove(t.id)}
                        >
                          <Trash2 className="h-4 w-4 text-rose-400" />
                        </Button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
