"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import type { Transaction } from "@/types";
import { formatCurrency } from "@/lib/utils";

interface Props {
  transactions: Transaction[];
}

const COLORS = [
  "#3b82f6",
  "#8b5cf6",
  "#ec4899",
  "#f97316",
  "#10b981",
  "#eab308",
  "#14b8a6",
  "#f43f5e",
  "#6366f1",
  "#84cc16",
];

export function CategoryDonutChart({ transactions }: Props) {
  const expenses = transactions.filter((t) => t.type === "expense");
  const byCategory = new Map<string, number>();
  for (const t of expenses) {
    byCategory.set(
      t.category,
      (byCategory.get(t.category) ?? 0) + Number(t.amount)
    );
  }
  const data = Array.from(byCategory.entries())
    .map(([name, value]) => ({ name, value: Number(value.toFixed(2)) }))
    .sort((a, b) => b.value - a.value);

  if (data.length === 0) {
    return (
      <div className="flex h-72 items-center justify-center text-sm text-muted-foreground">
        No expenses yet this period.
      </div>
    );
  }

  return (
    <div className="h-72 w-full">
      <ResponsiveContainer>
        <PieChart>
          <Pie
            data={data}
            innerRadius={60}
            outerRadius={100}
            paddingAngle={2}
            dataKey="value"
            nameKey="name"
            stroke="hsl(var(--background))"
          >
            {data.map((_, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              background: "hsl(var(--card))",
              border: "1px solid hsl(var(--border))",
              borderRadius: 8,
              fontSize: 12,
            }}
            formatter={(v: number, name: string) => [formatCurrency(v), name]}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
