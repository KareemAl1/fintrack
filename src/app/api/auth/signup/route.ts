import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { supabase } from "@/lib/supabase";
import { signToken, setAuthCookie } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const { name, email, password } = await req.json();
    if (!email || !password || password.length < 8) {
      return NextResponse.json(
        { error: "Email and password (min 8 chars) required." },
        { status: 400 }
      );
    }

    const db = supabase();

    const { data: existing } = await db
      .from("users")
      .select("id")
      .eq("email", email)
      .maybeSingle();

    if (existing) {
      return NextResponse.json(
        { error: "An account with that email already exists." },
        { status: 409 }
      );
    }

    const password_hash = await bcrypt.hash(password, 10);
    const { data: user, error } = await db
      .from("users")
      .insert({ email, password_hash, name: name || null })
      .select("id, email, name, created_at")
      .single();

    if (error || !user) {
      return NextResponse.json(
        { error: error?.message ?? "Signup failed." },
        { status: 500 }
      );
    }

    const token = await signToken({ sub: user.id, email: user.email });
    await setAuthCookie(token);

    return NextResponse.json({ user });
  } catch (e: any) {
    return NextResponse.json(
      { error: e.message ?? "Unexpected error" },
      { status: 500 }
    );
  }
}
