import { PrismaClient } from "@prisma/client";
import { hash } from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  // Create admin user
  const adminPassword = await hash("Admin@2026!", 12);
  const admin = await prisma.user.upsert({
    where: { email: "admin@banksumut.co.id" },
    update: {},
    create: {
      name: "Admin Treasury",
      email: "admin@banksumut.co.id",
      password: adminPassword,
      role: "ADMIN",
      department: "Treasury",
      isActive: true,
    },
  });

  console.log(`Created admin user: ${admin.email}`);

  // Create demo users
  const viewerPassword = await hash("Viewer@2026!", 12);
  const viewer = await prisma.user.upsert({
    where: { email: "viewer@banksumut.co.id" },
    update: {},
    create: {
      name: "Demo Viewer",
      email: "viewer@banksumut.co.id",
      password: viewerPassword,
      role: "VIEWER",
      department: "Treasury",
      isActive: true,
    },
  });

  console.log(`Created viewer user: ${viewer.email}`);

  // Seed market data
  const marketDataItems = [
    { symbol: "USDIDR", name: "USD/IDR", value: 16450, change: -25, changePercent: -0.15, weeklyChange: -0.35, monthlyChange: 0.8, sparklineData: [16480,16475,16460,16455,16450], category: "fx", lastUpdated: new Date() },
    { symbol: "EURIDR", name: "EUR/IDR", value: 17680, change: 45, changePercent: 0.26, weeklyChange: 0.5, monthlyChange: 1.2, sparklineData: [17650,17660,17655,17670,17680], category: "fx", lastUpdated: new Date() },
    { symbol: "BI_RATE", name: "BI Rate", value: 5.75, change: 0, changePercent: 0, weeklyChange: 0, monthlyChange: 0, sparklineData: [5.75,5.75,5.75,5.75,5.75], category: "rate", lastUpdated: new Date() },
    { symbol: "ID10Y", name: "Indonesia 10Y", value: 6.82, change: -0.03, changePercent: -0.44, weeklyChange: -0.08, monthlyChange: -0.15, sparklineData: [6.88,6.86,6.85,6.83,6.82], category: "bond", lastUpdated: new Date() },
    { symbol: "IHSG", name: "IHSG", value: 7350, change: 42, changePercent: 0.57, weeklyChange: 1.2, monthlyChange: 2.8, sparklineData: [7320,7330,7340,7345,7350], category: "equity", lastUpdated: new Date() },
  ];

  for (const item of marketDataItems) {
    await prisma.marketData.upsert({
      where: { symbol: item.symbol },
      update: item,
      create: item,
    });
  }

  console.log(`Seeded ${marketDataItems.length} market data items`);

  // Seed economic indicators
  const indicators = [
    { name: "GDP Growth (YoY)", country: "Indonesia", value: 5.1, previousValue: 5.0, unit: "%", frequency: "Quarterly", lastUpdated: new Date("2026-05-05"), trend: "up" },
    { name: "Inflation (CPI)", country: "Indonesia", value: 2.5, previousValue: 2.8, unit: "%", frequency: "Monthly", lastUpdated: new Date("2026-06-01"), trend: "down" },
    { name: "GDP Growth (QoQ)", country: "US", value: 2.4, previousValue: 2.6, unit: "%", frequency: "Quarterly", lastUpdated: new Date("2026-05-30"), trend: "down" },
  ];

  for (const indicator of indicators) {
    await prisma.economicIndicator.create({
      data: indicator,
    });
  }

  console.log(`Seeded ${indicators.length} economic indicators`);

  // Seed economic calendar events
  const events = [
    { title: "BI Board of Governors Meeting", country: "Indonesia", date: new Date("2026-07-17"), time: "14:00 WIB", importance: "high", forecast: 5.75, category: "Central Bank" },
    { title: "FOMC Meeting Minutes", country: "US", date: new Date("2026-07-09"), time: "01:00 WIB", importance: "high", category: "Central Bank" },
    { title: "Indonesia CPI (Jun)", country: "Indonesia", date: new Date("2026-07-01"), time: "11:00 WIB", importance: "high", previous: 2.5, forecast: 2.4, category: "Inflation" },
  ];

  for (const event of events) {
    await prisma.economicCalendarEvent.create({
      data: event,
    });
  }

  console.log(`Seeded ${events.length} economic calendar events`);
  console.log("Database seeding completed!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
