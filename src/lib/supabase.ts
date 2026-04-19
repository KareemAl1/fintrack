import { createClient, SupabaseClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

if (!url || !anon) {
  // We avoid throwing at import time in dev to keep the Next build alive.
  // Route handlers will error loudly if keys are missing.
  // eslint-disable-next-line no-console
  console.warn("[fintrack] Supabase env vars are not set.");
}

let _client: SupabaseClient | null = null;

export function supabase(): SupabaseClient {
  if (_client) return _client;
  _client = createClient(url, anon, {
    auth: { persistSession: false },
  });
  return _client;
}
