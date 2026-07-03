import { PageHeader } from "@/components/ui/page-header";
import { BondPortfolioSummary } from "@/components/treasury/bond-portfolio-summary";
import { MotionDiv } from "@/components/ui/motion";
import { YieldCurveSection } from "@/components/market/yield-curve-section";

export const metadata = {
  title: "Bonds & Fixed Income",
  description: "Government bonds, corporate bonds, sukuk, and fixed income portfolio management.",
};

const bondRates = [
  { series: "FR0096", maturity: "15 Feb 2033", coupon: 6.375, ytm: 6.82, price: 97.25, dv01: 0.078 },
  { series: "FR0100", maturity: "15 Feb 2034", coupon: 6.625, ytm: 6.90, price: 98.15, dv01: 0.085 },
  { series: "FR0098", maturity: "15 Jun 2030", coupon: 7.125, ytm: 6.75, price: 101.50, dv01: 0.065 },
  { series: "FR0095", maturity: "15 Aug 2028", coupon: 6.375, ytm: 6.55, price: 99.20, dv01: 0.052 },
  { series: "FR0101", maturity: "15 Apr 2029", coupon: 6.875, ytm: 6.68, price: 100.85, dv01: 0.058 },
  { series: "PBS038", maturity: "15 Aug 2036", coupon: 6.875, ytm: 7.05, price: 98.75, dv01: 0.095 },
  { series: "PBS037", maturity: "15 Jun 2036", coupon: 6.625, ytm: 6.98, price: 97.50, dv01: 0.092 },
  { series: "PBS032", maturity: "15 Jul 2028", coupon: 6.500, ytm: 6.58, price: 99.65, dv01: 0.055 },
];

export default function BondsPage() {
  return (
    <div className="pt-28 pb-20">
      <div className="max-w-[1440px] mx-auto px-6">
        <PageHeader
          title="Bonds & Fixed Income"
          description="Government bonds, corporate bonds, sukuk, and comprehensive fixed income portfolio management."
        />

        {/* Bond Rates Table */}
        <MotionDiv className="glass-card p-6 mb-8">
          <h2 className="card-title mb-4">Government Bond Rates</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs text-white/30 uppercase tracking-wider">
                  <th className="pb-3 pr-4">Series</th>
                  <th className="pb-3 pr-4">Maturity</th>
                  <th className="pb-3 pr-4 text-right">Coupon</th>
                  <th className="pb-3 pr-4 text-right">YTM</th>
                  <th className="pb-3 pr-4 text-right">Price</th>
                  <th className="pb-3 pr-4 text-right">DV01</th>
                </tr>
              </thead>
              <tbody>
                {bondRates.map((bond) => (
                  <tr key={bond.series} className="border-t border-white/5 hover:bg-white/[0.02] transition-colors">
                    <td className="py-3 pr-4 text-white font-semibold">{bond.series}</td>
                    <td className="py-3 pr-4 text-white/50">{bond.maturity}</td>
                    <td className="py-3 pr-4 text-right font-mono text-white/70">{bond.coupon}%</td>
                    <td className="py-3 pr-4 text-right font-mono text-gold-500 font-semibold">{bond.ytm}%</td>
                    <td className="py-3 pr-4 text-right font-mono text-white">{bond.price}</td>
                    <td className="py-3 pr-4 text-right font-mono text-white/50">{bond.dv01}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </MotionDiv>

        <BondPortfolioSummary />
        <div className="mt-8">
          <YieldCurveSection />
        </div>
      </div>
    </div>
  );
}
