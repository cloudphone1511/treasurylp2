import { HeroSection } from "@/components/home/hero-section";
import { WhoWeAre } from "@/components/home/who-we-are";
import { OurServices } from "@/components/home/our-services";
import { MarketSnapshot } from "@/components/home/market-snapshot";
import { EconomicOverview } from "@/components/home/economic-overview";
import { LatestNews } from "@/components/home/latest-news";
import { ResearchPreview } from "@/components/home/research-preview";
import { CorporateSolutions } from "@/components/home/corporate-solutions";
import { ContactCTA } from "@/components/home/contact-cta";

export default function HomePage() {
  return (
    <div className="pt-24">
      <HeroSection />
      <WhoWeAre />
      <OurServices />
      <MarketSnapshot />
      <EconomicOverview />
      <LatestNews />
      <ResearchPreview />
      <CorporateSolutions />
      <ContactCTA />
    </div>
  );
}
