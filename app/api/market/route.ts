import { NextRequest, NextResponse } from "next/server";
import { marketData } from "@/lib/data";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");

  let data = marketData;

  if (category) {
    data = marketData.filter((d) => d.category === category);
  }

  const response = NextResponse.json({
    success: true,
    data,
    timestamp: new Date().toISOString(),
    source: "Bank Sumut Treasury Market Data",
  });

  response.headers.set("Cache-Control", "public, s-maxage=30, stale-while-revalidate=60");

  return response;
}
