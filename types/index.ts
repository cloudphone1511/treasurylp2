export interface MarketData {
  symbol: string;
  name: string;
  value: number;
  change: number;
  changePercent: number;
  weeklyChange: number;
  monthlyChange: number;
  sparklineData: number[];
  currency?: string;
  category: "fx" | "bond" | "equity" | "commodity" | "crypto" | "rate";
  lastUpdated: string;
}

export interface EconomicIndicator {
  id: string;
  name: string;
  country: string;
  value: number;
  previousValue: number;
  unit: string;
  frequency: string;
  lastUpdated: string;
  trend: "up" | "down" | "stable";
}

export interface EconomicCalendarEvent {
  id: string;
  title: string;
  country: string;
  date: string;
  time: string;
  importance: "high" | "medium" | "low";
  previous?: number;
  forecast?: number;
  actual?: number;
  category: string;
}

export interface TreasuryPosition {
  id: string;
  type: "cash" | "placement" | "borrowing" | "call_money";
  amount: number;
  currency: string;
  rate: number;
  startDate: string;
  maturityDate: string;
  counterparty: string;
  status: "active" | "matured" | "cancelled";
}

export interface BondPortfolio {
  id: string;
  isin: string;
  series: string;
  issuer: string;
  classification: "HTM" | "AFS" | "FVTPL";
  nominal: number;
  coupon: number;
  yieldToMaturity: number;
  duration: number;
  modifiedDuration: number;
  dv01: number;
  marketValue: number;
  accruedInterest: number;
  maturityDate: string;
}

export interface LiquidityPosition {
  id: string;
  date: string;
  cashPosition: number;
  liquidityBuffer: number;
  alNcd: number;
  alDpk: number;
  lcr: number;
  nsfr: number;
  liquidityGap: number;
}

export interface FXPosition {
  id: string;
  currency: string;
  long: number;
  short: number;
  net: number;
  dailyPL: number;
  updatedAt: string;
}

export interface NewsArticle {
  id: string;
  title: string;
  summary: string;
  source: string;
  category: string;
  url: string;
  imageUrl?: string;
  publishedAt: string;
  readingTime: number;
  region: "indonesia" | "global";
}

export interface ResearchReport {
  id: string;
  title: string;
  type: "morning_brief" | "daily" | "weekly" | "monthly" | "quarterly" | "macro" | "fx" | "bond" | "liquidity";
  summary: string;
  author: string;
  publishedAt: string;
  downloadUrl?: string;
  fileType?: "pdf" | "ppt" | "xlsx";
}

export interface AIAnalysis {
  id: string;
  title: string;
  executiveSummary: string;
  marketDrivers: string[];
  risks: string[];
  opportunities: string[];
  treasuryImplication: string;
  suggestedAction: string;
  confidenceScore: number;
  generatedAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: "admin" | "treasury_head" | "dealer" | "analyst" | "sales" | "viewer";
  department: string;
  avatar?: string;
}

export interface AuditLog {
  id: string;
  userId: string;
  action: string;
  resource: string;
  details: string;
  ipAddress: string;
  timestamp: string;
}

export interface YieldCurvePoint {
  tenor: string;
  rate: number;
  date: string;
}

export interface TreasuryKPI {
  label: string;
  value: number;
  change: number;
  changePercent: number;
  target?: number;
  unit: string;
  trend: "up" | "down" | "stable";
}
