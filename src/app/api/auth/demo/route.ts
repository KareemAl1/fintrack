import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { supabase } from "@/lib/supabase";
import { signToken, setAuthCookie } from "@/lib/auth";
import {
  DEMO_EMAIL,
  DEMO_NAME,
  DEMO_PASSWORD,
  generateDemoTransactions,
} from "@/lib/demo";

// One-click demo: creates (or reuses) a shared demo account and reseeds
// transactions so every visitor sees a fresh, realistic month.
export async function POST() {
  try {
    const db = supabase();

    let { data: user } = await db
      .from("users")
      .select("id, email, name")
      .eq("email", DEMO_EMAIL)
      .maybeSingle();

    if (!user) {
      const password_hash = await bcrypt.hash(DEMO_PASSWORD, 10);
      const { data: created, error } = await db
        .from("users")
        .insert({
          email: DEMO_EMAIL,
          password_hash,
          name: DEMO_NAME,
        })
        .select("id, email, name")
        .single();
      if (error || !created) {
        return NextResponse.json(
          { error: error?.message ?? "Failed to provision demo account." },
          { status: 500 }
        );
      }
      user = created;
    }

    // Reseed the demo account so the dashboard always looks polished.
    await db.from("transactions").delete().eq("user_id", user.id);
    const rows = generateDemoTransactions(user.id);
    const { error: seedError } = await db.from("transactions").insert(rows);
    if (seedError) {
      return NextResponse.json(
        { error: seedError.message },
        { status: 500 }
      );
    }

    const token = await signToken({ sub: user.id, email: user.email });
    await setAuthCookie(token);

    return NextResponse.json({ user, demo: true });
  } catch (e: any) {
    return NextResponse.json(
      { error: e.message ?? "Unexpected error" },
      { status: 500 }
    );
  }
}
