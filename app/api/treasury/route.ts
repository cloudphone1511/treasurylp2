import { NextRequest, NextResponse } from "next/server";

const treasuryData = {
  kpis: {
    totalIncome: 1850,
    fxIncome: 450,
    bondIncome: 380,
    mmIncome: 320,
    liquidityBuffer: 28500,
    lcr: 145.2,
    nsfr: 118.5,
  },
  fxPosition: {
    totalNOP: 145,
    dailyPL: 3.2,
    currencies: [
      { currency: "USD", long: 450, short: 380, net: 70, pl: 2.5 },
      { currency: "EUR", long: 120, short: 95, net: 25, pl: -1.2 },
      { currency: "JPY", long: 85, short: 110, net: -25, pl: 0.8 },
      { currency: "SGD", long: 200, short: 175, net: 25, pl: 1.5 },
    ],
  },
  bondPortfolio: {
    totalMV: 35200,
    avgYield: 6.85,
    avgDuration: 4.2,
    breakdown: {
      HTM: { nominal: 15000, mv: 15200, weight: 43.2 },
      AFS: { nominal: 12000, mv: 12300, weight: 34.9 },
      FVTPL: { nominal: 7000, mv: 7700, weight: 21.9 },
    },
  },
};

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const section = searchParams.get("section");

  const data = section && treasuryData[section as keyof typeof treasuryData]
    ? { [section]: treasuryData[section as keyof typeof treasuryData] }
    : treasuryData;

  const response = NextResponse.json({
    success: true,
    data,
    timestamp: new Date().toISOString(),
  });

  response.headers.set("Cache-Control", "private, s-maxage=30, stale-while-revalidate=60");

  return response;
}
