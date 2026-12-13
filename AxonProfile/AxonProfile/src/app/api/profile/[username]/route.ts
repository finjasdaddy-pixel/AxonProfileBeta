import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(_request: Request, context: { params: Promise<{ username: string }> }) {
  const { username } = await context.params;
  const supabase = await createClient();
  if (!supabase) return NextResponse.json({ error: "Supabase is not configured" }, { status: 503 });
  const { data, error } = await supabase
    .from("profiles")
    .select("username, display_name, bio, avatar_url, banner_url, theme, created_at")
    .eq("username", username.toLowerCase())
    .eq("is_public", true)
    .maybeSingle();
  if (error) return NextResponse.json({ error: "Could not load profile" }, { status: 500 });
  if (!data) return NextResponse.json({ error: "Profile not found" }, { status: 404 });
  return NextResponse.json(data, { headers: { "Cache-Control": "public, max-age=30, s-maxage=60" } });
}
