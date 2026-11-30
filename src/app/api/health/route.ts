import { hasSupabaseConfig } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

/** Uptime probes should get 200 when the app is live; DB issues are reported in the body only. */
export async function GET() {
  const body: Record<string, string | boolean> = {
    ok: true,
    service: "mentrodex-website",
  };

  if (!hasSupabaseConfig()) {
    return NextResponse.json({
      ...body,
      supabase: "not_configured",
      note:
        "Add URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY (or ANON_KEY) for DB checks.",
    });
  }

  try {
    const supabase = await createClient();
    const { error } = await supabase.from("orders").select("id").limit(1);

    if (error) {
      const message = error.message.toLowerCase();
      if (
        message.includes("does not exist") ||
        message.includes("relation") ||
        error.code === "PGRST205"
      ) {
        return NextResponse.json({
          ...body,
          supabase: "connected",
          db: "orders_missing",
          note: "Run supabase/migrations/003_orders.sql",
        });
      }
      return NextResponse.json({
        ...body,
        supabase: "degraded",
        db: "error",
        dbError: error.message,
      });
    }

    return NextResponse.json({ ...body, supabase: "connected", db: "ok" });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Unknown error";
    return NextResponse.json({
      ...body,
      supabase: "degraded",
      db: "error",
      dbError: message,
    });
  }
}