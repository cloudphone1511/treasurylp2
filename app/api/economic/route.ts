import { NextRequest, NextResponse } from "next/server";
import { economicIndicators, economicCalendar } from "@/lib/data";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get("type");

  const response = NextResponse.json({
    success: true,
    data: {
      indicators: economicIndicators,
      calendar: economicCalendar,
    },
    timestamp: new Date().toISOString(),
  });

  response.headers.set("Cache-Control", "public, s-maxage=3600, stale-while-revalidate=86400");

  return response;
}
