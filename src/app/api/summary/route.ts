import { getSession } from "@/lib/auth";
import { supabase } from "@/lib/supabase";
import { anthropic, SUMMARY_MODEL } from "@/lib/anthropic";
import { startOfMonth, endOfMonth } from "@/lib/utils";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST() {
  const session = await getSession();
  if (!session) {
    return new Response(JSON.stringify({ error: "Unauthorized" }), {
      status: 401,
      headers: { "Content-Type": "application/json" },
    });
  }

  const now = new Date();
  const from = startOfMonth(now).toISOString();
  const to = endOfMonth(now).toISOString();

  const { data: txns, error } = await supabase()
    .from("transactions")
    .select("type, amount, category, description, occurred_at")
    .eq("user_id", session.sub)
    .gte("occurred_at", from)
    .lte("occurred_at", to)
    .order("occurred_at", { ascending: true });

  if (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }

  const rows = txns ?? [];
  const income = rows
    .filter((t) => t.type === "income")
    .reduce((s, t) => s + Number(t.amount), 0);
  const expenses = rows
    .filter((t) => t.type === "expense")
    .reduce((s, t) => s + Number(t.amount), 0);
  const byCategory: Record<string, number> = {};
  for (const t of rows.filter((t) => t.type === "expense")) {
    byCategory[t.category] = (byCategory[t.category] ?? 0) + Number(t.amount);
  }

  const monthName = now.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  const prompt = [
    `You are a friendly personal finance coach. Write a concise monthly summary (about 180-240 words) for the user covering ${monthName}.`,
    `Use this data:`,
    `Total income: $${income.toFixed(2)}`,
    `Total expenses: $${expenses.toFixed(2)}`,
    `Net savings: $${(income - expenses).toFixed(2)}`,
    `Spending by category: ${JSON.stringify(byCategory)}`,
    `Individual transactions (newest last): ${JSON.stringify(
      rows.slice(-50)
    )}`,
    ``,
    `Structure:`,
    `1. One-line snapshot (income vs. expenses vs. net).`,
    `2. Top 2-3 spending categories with brief observations.`,
    `3. One strength to keep, one risk to watch.`,
    `4. Two specific, actionable suggestions for next month.`,
    ``,
    `Tone: warm, direct, non-judgmental. Use plain text, no markdown headings.`,
  ].join("\n");

  const client = anthropic();

  const stream = new ReadableStream({
    async start(controller) {
      const encoder = new TextEncoder();
      try {
        const response = await client.messages.stream({
          model: SUMMARY_MODEL,
          max_tokens: 700,
          messages: [{ role: "user", content: prompt }],
        });

        for await (const event of response) {
          if (
            event.type === "content_block_delta" &&
            event.delta.type === "text_delta"
          ) {
            controller.enqueue(encoder.encode(event.delta.text));
          }
        }
        controller.close();
      } catch (err: any) {
        controller.enqueue(
          encoder.encode(`\n\n[error generating summary: ${err.message}]`)
        );
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Accel-Buffering": "no",
    },
  });
}
