import { PageHeader } from "@/components/ui/page-header";
import { FXPositionSummary } from "@/components/treasury/fx-position-summary";
import { MotionDiv } from "@/components/ui/motion";

const fxRates = [
  { pair: "USD/IDR", bid: 16445, ask: 16455, spread: 10, change: -25 },
  { pair: "EUR/IDR", bid: 17675, ask: 17685, spread: 10, change: 45 },
  { pair: "JPY/IDR", bid: 108.45, ask: 108.55, spread: 0.10, change: -0.3 },
  { pair: "SGD/IDR", bid: 12195, ask: 12205, spread: 10, change: 15 },
  { pair: "GBP/IDR", bid: 20750, ask: 20770, spread: 20, change: 85 },
  { pair: "AUD/IDR", bid: 10820, ask: 10840, spread: 20, change: -40 },
  { pair: "CNY/IDR", bid: 2260, ask: 2265, spread: 5, change: 3 },
  { pair: "EUR/USD", bid: 1.0745, ask: 1.0755, spread: 0.0010, change: 0.0015 },
  { pair: "USD/JPY", bid: 151.45, ask: 151.55, spread: 0.10, change: -0.25 },
];

export const metadata = {
  title: "Foreign Exchange",
  description: "Live FX rates, trading desk, and foreign exchange position management for Bank Sumut Treasury.",
};

export default function FXPage() {
  return (
    <div className="pt-28 pb-20">
      <div className="max-w-[1440px] mx-auto px-6">
        <PageHeader
          title="Foreign Exchange"
          description="Live FX rates and position management. Competitive pricing for spot, forward, swap, and option transactions."
        />

        {/* FX Rates Table */}
        <MotionDiv className="glass-card p-6 mb-8">
          <h2 className="card-title mb-4">Live FX Rates</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs text-white/30 uppercase tracking-wider">
                  <th className="pb-3 pr-4">Currency Pair</th>
                  <th className="pb-3 pr-4 text-right">Bid</th>
                  <th className="pb-3 pr-4 text-right">Ask</th>
                  <th className="pb-3 pr-4 text-right">Spread</th>
                  <th className="pb-3 pr-4 text-right">Change</th>
                </tr>
              </thead>
              <tbody>
                {fxRates.map((rate) => (
                  <tr key={rate.pair} className="border-t border-white/5 hover:bg-white/[0.02] transition-colors">
                    <td className="py-3 pr-4">
                      <span className="text-white font-semibold">{rate.pair}</span>
                    </td>
                    <td className="py-3 pr-4 text-right font-mono text-white">{rate.bid.toLocaleString()}</td>
                    <td className="py-3 pr-4 text-right font-mono text-white">{rate.ask.toLocaleString()}</td>
                    <td className="py-3 pr-4 text-right font-mono text-white/50">{rate.spread}</td>
                    <td className={`py-3 pr-4 text-right font-mono ${rate.change >= 0 ? "text-emerald-400" : "text-red-400"}`}>
                      {rate.change >= 0 ? "+" : ""}{rate.change}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </MotionDiv>

        <FXPositionSummary />
      </div>
    </div>
  );
}
