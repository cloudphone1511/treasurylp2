import { MarketData, EconomicIndicator, EconomicCalendarEvent, NewsArticle, TreasuryKPI } from "@/types";

export const marketData: MarketData[] = [
  {
    symbol: "USDIDR", name: "USD/IDR", value: 16450, change: -25, changePercent: -0.15,
    weeklyChange: -0.35, monthlyChange: 0.8, sparklineData: [16480,16475,16460,16455,16450,16445,16450],
    currency: "IDR", category: "fx", lastUpdated: "2026-07-02T06:00:00Z"
  },
  {
    symbol: "EURIDR", name: "EUR/IDR", value: 17680, change: 45, changePercent: 0.26,
    weeklyChange: 0.5, monthlyChange: 1.2, sparklineData: [17650,17660,17655,17670,17675,17680,17680],
    currency: "IDR", category: "fx", lastUpdated: "2026-07-02T06:00:00Z"
  },
  {
    symbol: "JPYIDR", name: "JPY/IDR", value: 108.5, change: -0.3, changePercent: -0.28,
    weeklyChange: -0.5, monthlyChange: -0.8, sparklineData: [108.8,108.7,108.6,108.5,108.5,108.5,108.5],
    currency: "IDR", category: "fx", lastUpdated: "2026-07-02T06:00:00Z"
  },
  {
    symbol: "SGDIDR", name: "SGD/IDR", value: 12200, change: 15, changePercent: 0.12,
    weeklyChange: 0.3, monthlyChange: 0.6, sparklineData: [12190,12195,12200,12198,12200,12200,12200],
    currency: "IDR", category: "fx", lastUpdated: "2026-07-02T06:00:00Z"
  },
  {
    symbol: "BI_RATE", name: "BI 7-Day Reverse Repo", value: 5.75, change: 0, changePercent: 0,
    weeklyChange: 0, monthlyChange: 0, sparklineData: [5.75,5.75,5.75,5.75,5.75,5.75,5.75],
    currency: "%", category: "rate", lastUpdated: "2026-07-01T00:00:00Z"
  },
  {
    symbol: "FED_RATE", name: "Fed Funds Rate", value: 4.50, change: 0, changePercent: 0,
    weeklyChange: 0, monthlyChange: -0.25, sparklineData: [4.75,4.75,4.50,4.50,4.50,4.50,4.50],
    currency: "%", category: "rate", lastUpdated: "2026-07-01T00:00:00Z"
  },
  {
    symbol: "ID10Y", name: "Indonesia 10Y Bond", value: 6.82, change: -0.03, changePercent: -0.44,
    weeklyChange: -0.08, monthlyChange: -0.15, sparklineData: [6.88,6.86,6.85,6.84,6.83,6.82,6.82],
    currency: "%", category: "bond", lastUpdated: "2026-07-02T06:00:00Z"
  },
  {
    symbol: "UST10Y", name: "US Treasury 10Y", value: 4.35, change: 0.02, changePercent: 0.46,
    weeklyChange: 0.05, monthlyChange: 0.10, sparklineData: [4.32,4.33,4.34,4.34,4.35,4.35,4.35],
    currency: "%", category: "bond", lastUpdated: "2026-07-02T06:00:00Z"
  },
  {
    symbol: "XAU", name: "Gold (XAU/USD)", value: 2850.5, change: 12.3, changePercent: 0.43,
    weeklyChange: 1.2, monthlyChange: 3.5, sparklineData: [2840,2845,2842,2848,2850,2850,2850.5],
    currency: "USD", category: "commodity", lastUpdated: "2026-07-02T06:00:00Z"
  },
  {
    symbol: "CL", name: "Crude Oil (WTI)", value: 72.40, change: -0.85, changePercent: -1.16,
    weeklyChange: -1.5, monthlyChange: -2.8, sparklineData: [73.2,73.0,72.8,72.6,72.5,72.4,72.4],
    currency: "USD", category: "commodity", lastUpdated: "2026-07-02T06:00:00Z"
  },
  {
    symbol: "BTC", name: "Bitcoin", value: 98750, change: 1250, changePercent: 1.28,
    weeklyChange: 3.5, monthlyChange: 8.2, sparklineData: [97500,97800,98000,98200,98500,98700,98750],
    currency: "USD", category: "crypto", lastUpdated: "2026-07-02T06:00:00Z"
  },
  {
    symbol: "IHSG", name: "IHSG", value: 7350, change: 42, changePercent: 0.57,
    weeklyChange: 1.2, monthlyChange: 2.8, sparklineData: [7320,7330,7335,7340,7345,7350,7350],
    currency: null, category: "equity", lastUpdated: "2026-07-02T08:00:00Z"
  },
  {
    symbol: "SPX", name: "S&P 500", value: 6180, change: 18, changePercent: 0.29,
    weeklyChange: 0.8, monthlyChange: 2.5, sparklineData: [6160,6165,6170,6175,6180,6180,6180],
    currency: null, category: "equity", lastUpdated: "2026-07-01T20:00:00Z"
  },
  {
    symbol: "NDX", name: "Nasdaq", value: 22150, change: 95, changePercent: 0.43,
    weeklyChange: 1.5, monthlyChange: 3.2, sparklineData: [22050,22080,22100,22120,22140,22150,22150],
    currency: null, category: "equity", lastUpdated: "2026-07-01T20:00:00Z"
  },
  {
    symbol: "DJI", name: "Dow Jones", value: 44200, change: -85, changePercent: -0.19,
    weeklyChange: -0.3, monthlyChange: 1.8, sparklineData: [44300,44280,44250,44230,44210,44200,44200],
    currency: null, category: "equity", lastUpdated: "2026-07-01T20:00:00Z"
  },
];

export const economicIndicators: EconomicIndicator[] = [
  { id: "id-gdp", name: "GDP Growth (YoY)", country: "Indonesia", value: 5.1, previousValue: 5.0, unit: "%", frequency: "Quarterly", lastUpdated: "2026-05-05", trend: "up" },
  { id: "id-cpi", name: "Inflation (CPI)", country: "Indonesia", value: 2.5, previousValue: 2.8, unit: "%", frequency: "Monthly", lastUpdated: "2026-06-01", trend: "down" },
  { id: "id-pmi", name: "Manufacturing PMI", country: "Indonesia", value: 51.8, previousValue: 51.2, unit: "Index", frequency: "Monthly", lastUpdated: "2026-06-03", trend: "up" },
  { id: "id-tb", name: "Trade Balance", country: "Indonesia", value: 3.45, previousValue: 3.20, unit: "USD Bn", frequency: "Monthly", lastUpdated: "2026-06-15", trend: "up" },
  { id: "id-fxr", name: "Foreign Reserves", country: "Indonesia", value: 142.5, previousValue: 140.8, unit: "USD Bn", frequency: "Monthly", lastUpdated: "2026-06-07", trend: "up" },
  { id: "id-m2", name: "Money Supply (M2)", country: "Indonesia", value: 8650, previousValue: 8580, unit: "IDR Tn", frequency: "Monthly", lastUpdated: "2026-05-30", trend: "up" },
  { id: "us-gdp", name: "GDP Growth (QoQ)", country: "US", value: 2.4, previousValue: 2.6, unit: "%", frequency: "Quarterly", lastUpdated: "2026-05-30", trend: "down" },
  { id: "us-cpi", name: "Inflation (CPI)", country: "US", value: 3.1, previousValue: 3.3, unit: "%", frequency: "Monthly", lastUpdated: "2026-06-12", trend: "down" },
  { id: "us-ue", name: "Unemployment Rate", country: "US", value: 3.9, previousValue: 3.8, unit: "%", frequency: "Monthly", lastUpdated: "2026-06-07", trend: "up" },
  { id: "cn-gdp", name: "GDP Growth (YoY)", country: "China", value: 5.0, previousValue: 5.2, unit: "%", frequency: "Quarterly", lastUpdated: "2026-04-16", trend: "down" },
  { id: "eu-gdp", name: "GDP Growth (YoY)", country: "Eurozone", value: 1.2, previousValue: 1.0, unit: "%", frequency: "Quarterly", lastUpdated: "2026-05-15", trend: "up" },
  { id: "eu-cpi", name: "Inflation (HICP)", country: "Eurozone", value: 2.4, previousValue: 2.6, unit: "%", frequency: "Monthly", lastUpdated: "2026-06-18", trend: "down" },
];

export const economicCalendar: EconomicCalendarEvent[] = [
  { id: "ec1", title: "BI Board of Governors Meeting", country: "Indonesia", date: "2026-07-17", time: "14:00 WIB", importance: "high", forecast: 5.75, category: "Central Bank" },
  { id: "ec2", title: "Indonesia CPI (Jun)", country: "Indonesia", date: "2026-07-01", time: "11:00 WIB", importance: "high", previous: 2.5, forecast: 2.4, category: "Inflation" },
  { id: "ec3", title: "Indonesia Trade Balance (May)", country: "Indonesia", date: "2026-07-15", time: "11:00 WIB", importance: "medium", previous: 3.45, forecast: 3.2, category: "Trade" },
  { id: "ec4", title: "FOMC Meeting Minutes", country: "US", date: "2026-07-09", time: "01:00 WIB", importance: "high", category: "Central Bank" },
  { id: "ec5", title: "US CPI (Jun)", country: "US", date: "2026-07-11", time: "19:30 WIB", importance: "high", previous: 3.1, forecast: 3.0, category: "Inflation" },
  { id: "ec6", title: "US Non-Farm Payrolls (Jun)", country: "US", date: "2026-07-04", time: "19:30 WIB", importance: "high", previous: 180, forecast: 175, category: "Employment" },
  { id: "ec7", title: "ECB Monetary Policy Decision", country: "Eurozone", date: "2026-07-24", time: "19:15 WIB", importance: "high", forecast: 2.75, category: "Central Bank" },
  { id: "ec8", title: "China GDP (Q2)", country: "China", date: "2026-07-15", time: "09:00 WIB", importance: "high", previous: 5.0, forecast: 4.9, category: "GDP" },
  { id: "ec9", title: "China CPI (Jun)", country: "China", date: "2026-07-10", time: "08:30 WIB", importance: "medium", previous: 0.3, forecast: 0.4, category: "Inflation" },
  { id: "ec10", title: "Indonesia Retail Sales (May)", country: "Indonesia", date: "2026-07-10", time: "11:00 WIB", importance: "low", previous: 4.2, category: "Retail Sales" },
];

export const newsArticles: NewsArticle[] = [
  { id: "n1", title: "Bank Indonesia Holds Rate at 5.75% Amid Global Uncertainty", summary: "BI maintains benchmark rate for fourth consecutive meeting, citing stable inflation and robust economic growth.", source: "Reuters", category: "Central Bank", url: "#", imageUrl: "/images/news/bi-meeting.jpg", publishedAt: "2026-07-01T08:30:00Z", readingTime: 4, region: "indonesia" },
  { id: "n2", title: "Rupiah Strengthens on Strong Trade Data", summary: "IDR gains 0.3% against USD as Indonesia reports trade surplus above expectations for May.", source: "Bloomberg", category: "FX", url: "#", publishedAt: "2026-07-01T07:00:00Z", readingTime: 3, region: "indonesia" },
  { id: "n3", title: "Indonesia 10Y Yield Drops to 6.82%, Lowest in 3 Months", summary: "Government bond yields decline as foreign inflows return to Indonesian debt market.", source: "CNBC Indonesia", category: "Bond", url: "#", publishedAt: "2026-07-01T06:15:00Z", readingTime: 5, region: "indonesia" },
  { id: "n4", title: "IHSG Hits All-Time High on Banking Sector Rally", summary: "Jakarta Composite Index breaks through 7,350 level led by strong earnings from major banks.", source: "Kontan", category: "Equity", url: "#", imageUrl: "/images/news/ihsg-rally.jpg", publishedAt: "2026-07-01T05:00:00Z", readingTime: 4, region: "indonesia" },
  { id: "n5", title: "Fed Signals Potential Rate Cut in September", summary: "Federal Reserve minutes show growing consensus for easing as inflation continues to moderate.", source: "Financial Times", category: "Central Bank", url: "#", publishedAt: "2026-07-01T04:00:00Z", readingTime: 6, region: "global" },
  { id: "n6", title: "Oil Prices Drop on OPEC+ Supply Increase", summary: "WTI crude falls below $73 as OPEC+ announces gradual production increase plan.", source: "Reuters", category: "Commodity", url: "#", publishedAt: "2026-07-01T03:00:00Z", readingTime: 3, region: "global" },
  { id: "n7", title: "Gold Hits New Record Above $2,850 on Rate Cut Bets", summary: "Precious metal rallies as markets price in multiple Fed rate cuts through year-end.", source: "Bloomberg", category: "Commodity", url: "#", imageUrl: "/images/news/gold-record.jpg", publishedAt: "2026-07-01T02:00:00Z", readingTime: 4, region: "global" },
  { id: "n8", title: "Asian Currencies Rally on China Stimulus Hopes", summary: "Regional currencies strengthen as China signals additional fiscal measures to boost growth.", source: "Nikkei Asia", category: "FX", url: "#", publishedAt: "2026-06-30T09:00:00Z", readingTime: 4, region: "global" },
];

export const treasuryKPIs: TreasuryKPI[] = [
  { label: "Treasury Income", value: 1.85, change: 0.12, changePercent: 6.9, target: 2.0, unit: "IDR Tn", trend: "up" },
  { label: "FX Trading Income", value: 245.8, change: 18.5, changePercent: 8.1, target: 260, unit: "IDR Bn", trend: "up" },
  { label: "Bond Portfolio Return", value: 6.85, change: 0.15, changePercent: 2.2, target: 7.0, unit: "%", trend: "up" },
  { label: "LCR", value: 145.2, change: 3.5, changePercent: 2.5, target: 140, unit: "%", trend: "up" },
  { label: "NSFR", value: 118.5, change: -1.2, changePercent: -1.0, target: 120, unit: "%", trend: "down" },
  { label: "AL/NCD Ratio", value: 82.5, change: -2.5, changePercent: -2.9, target: 85, unit: "%", trend: "down" },
  { label: "NOP Limit Utilization", value: 15.8, change: -2.1, changePercent: -11.7, target: 20, unit: "%", trend: "down" },
  { label: "Liquidity Buffer", value: 28.5, change: 1.5, changePercent: 5.6, target: 30, unit: "IDR Tn", trend: "up" },
];
