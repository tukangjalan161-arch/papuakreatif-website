// Vercel Cron API Route — triggered daily at 06:00 WIT
// Purpose: Signal new article publish cycle for Papua Kreatif Blog
// Note: For static export, this endpoint is called by Vercel Cron
// and the next build will include fresh articles

import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const authHeader = request.headers.get("authorization");
  const token = process.env.CRON_SECRET || "papua-kreatif-cron-2026";

  // Simple auth check
  if (authHeader !== `Bearer ${token}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const now = new Date();
  const jakartaTime = new Date(now.getTime() + 7 * 60 * 60 * 1000); // UTC+7

  const result = {
    success: true,
    triggered_at: now.toISOString(),
    jakarta_time: jakartaTime.toISOString(),
    message: "Cron job executed successfully",
    next_scheduled: new Date(now.getTime() + 24 * 60 * 60 * 1000).toISOString(),
  };

  // Log to console (visible in Vercel dashboard)
  console.log("[CRON] Papua Kreatif daily publish triggered:", JSON.stringify(result));

  return NextResponse.json(result);
}

// Also handle POST for manual triggers
export async function POST(request: Request) {
  return GET(request);
}