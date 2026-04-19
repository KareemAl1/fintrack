"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function AISummary() {
  const [text, setText] = useState("");
  const [streaming, setStreaming] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function generate() {
    setText("");
    setError(null);
    setStreaming(true);
    try {
      const res = await fetch("/api/summary", { method: "POST" });
      if (!res.ok || !res.body) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error ?? "Failed to start summary stream.");
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        setText((prev) => prev + decoder.decode(value, { stream: true }));
      }
    } catch (e: any) {
      setError(e.message);
    } finally {
      setStreaming(false);
    }
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-start justify-between gap-4">
        <div>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-primary" /> AI monthly summary
          </CardTitle>
          <CardDescription>
            A streaming summary of your current month, written by Claude using
            your real transactions.
          </CardDescription>
        </div>
        <Button onClick={generate} disabled={streaming}>
          {streaming ? "Generating..." : "Generate"}
        </Button>
      </CardHeader>
      <CardContent>
        {error && (
          <p className="mb-3 text-sm text-destructive">{error}</p>
        )}
        <div className="min-h-[8rem] whitespace-pre-wrap rounded-md border border-border bg-background p-4 text-sm leading-relaxed">
          {text || (
            <span className="text-muted-foreground">
              Click <span className="font-medium">Generate</span> to stream a
              personalized summary.
            </span>
          )}
          {streaming && <span className="ml-1 animate-pulse">▍</span>}
        </div>
      </CardContent>
    </Card>
  );
}
