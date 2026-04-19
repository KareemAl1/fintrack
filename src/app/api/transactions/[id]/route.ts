import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { supabase } from "@/lib/supabase";

export async function PATCH(
  req: Request,
  { params }: { params: { id: string } }
) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const allowed: Record<string, unknown> = {};
  for (const key of [
    "type",
    "amount",
    "category",
    "description",
    "occurred_at",
  ] as const) {
    if (body[key] !== undefined) allowed[key] = body[key];
  }
  if (allowed.amount !== undefined) {
    const n = Number(allowed.amount);
    if (!Number.isFinite(n) || n < 0) {
      return NextResponse.json({ error: "Invalid amount" }, { status: 400 });
    }
    allowed.amount = n;
  }

  const { data, error } = await supabase()
    .from("transactions")
    .update(allowed)
    .eq("id", params.id)
    .eq("user_id", session.sub)
    .select("*")
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ transaction: data });
}

export async function DELETE(
  _req: Request,
  { params }: { params: { id: string } }
) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { error } = await supabase()
    .from("transactions")
    .delete()
    .eq("id", params.id)
    .eq("user_id", session.sub);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
