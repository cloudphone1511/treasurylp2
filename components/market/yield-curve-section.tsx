"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const yieldData = {
  indonesia: [
    { tenor: "3M", rate: 5.85 },
    { tenor: "6M", rate: 6.05 },
    { tenor: "1Y", rate: 6.25 },
    { tenor: "2Y", rate: 6.45 },
    { tenor: "3Y", rate: 6.55 },
    { tenor: "5Y", rate: 6.68 },
    { tenor: "10Y", rate: 6.82 },
    { tenor: "15Y", rate: 7.05 },
    { tenor: "20Y", rate: 7.20 },
    { tenor: "30Y", rate: 7.35 },
  ],
  us: [
    { tenor: "3M", rate: 4.65 },
    { tenor: "6M", rate: 4.55 },
    { tenor: "1Y", rate: 4.40 },
    { tenor: "2Y", rate: 4.20 },
    { tenor: "3Y", rate: 4.15 },
    { tenor: "5Y", rate: 4.18 },
    { tenor: "10Y", rate: 4.35 },
    { tenor: "20Y", rate: 4.65 },
    { tenor: "30Y", rate: 4.72 },
  ],
};

type CurveType = "indonesia" | "us";

export function YieldCurveSection() {
  const [curve, setCurve] = useState<CurveType>("indonesia");

  const data = yieldData[curve];
  const minRate = Math.min(...data.map((d) => d.rate));
  const maxRate = Math.max(...data.map((d) => d.rate));
  const range = maxRate - minRate || 1;
  const width = 700;
  const height = 300;
  const padding = { top: 20, right: 30, bottom: 40, left: 50 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;

  const points = data.map((d, i) => ({
    x: padding.left + (i / (data.length - 1)) * chartWidth,
    y: padding.top + chartHeight - ((d.rate - minRate) / range) * chartHeight,
    ...d,
  }));

  const pathD = points.map((p, i) => `${i === 0 ? "M" : "L"}${p.x},${p.y}`).join(" ");

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="glass-card p-6 mb-12"
    >
      <div className="flex items-center justify-between mb-5">
        <h2 className="card-title">Yield Curve</h2>
        <div className="flex items-center gap-1 bg-white/5 rounded-lg p-1">
          {(["indonesia", "us"] as CurveType[]).map((c) => (
            <button
              key={c}
              onClick={() => setCurve(c)}
              className={cn(
                "px-4 py-1.5 rounded-md text-xs font-semibold transition-all",
                curve === c ? "bg-white/10 text-white" : "text-white/40 hover:text-white/70"
              )}
            >
              {c === "indonesia" ? "Indonesia" : "US Treasury"}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full min-w-[400px]"
          style={{ maxHeight: 300 }}
        >
          {/* Grid lines */}
          {Array.from({ length: 5 }).map((_, i) => {
            const y = padding.top + (chartHeight / 4) * i;
            const rate = maxRate - (range / 4) * i;
            return (
              <g key={i}>
                <line
                  x1={padding.left}
                  y1={y}
                  x2={width - padding.right}
                  y2={y}
                  stroke="rgba(255,255,255,0.05)"
                  strokeDasharray="4,4"
                />
                <text
                  x={padding.left - 8}
                  y={y + 4}
                  textAnchor="end"
                  className="text-[10px] fill-white/30"
                >
                  {rate.toFixed(1)}%
                </text>
              </g>
            );
          })}

          {/* X-axis labels */}
          {points.map((p) => (
            <text
              key={p.tenor}
              x={p.x}
              y={height - 10}
              textAnchor="middle"
              className="text-[10px] fill-white/30"
            >
              {p.tenor}
            </text>
          ))}

          {/* Gradient area fill */}
          <defs>
            <linearGradient id="yieldGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(255,193,7,0.15)" />
              <stop offset="100%" stopColor="rgba(255,193,7,0)" />
            </linearGradient>
          </defs>

          {/* Area fill */}
          <path
            d={`${pathD} L${points[points.length - 1].x},${padding.top + chartHeight} L${points[0].x},${padding.top + chartHeight} Z`}
            fill="url(#yieldGradient)"
          />

          {/* Curve line */}
          <path
            d={pathD}
            fill="none"
            stroke="#FFC107"
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Data points */}
          {points.map((p) => (
            <g key={p.tenor}>
              <circle
                cx={p.x}
                cy={p.y}
                r={4}
                fill="#0F1D33"
                stroke="#FFC107"
                strokeWidth={2}
              />
              <text
                x={p.x}
                y={p.y - 12}
                textAnchor="middle"
                className="text-[10px] font-semibold fill-white"
              >
                {p.rate}%
              </text>
            </g>
          ))}
        </svg>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mt-6">
        {data.filter((_, i) => [0, 2, 4, 6, 9].includes(i)).map((point) => (
          <div key={point.tenor} className="text-center p-2 rounded-lg bg-white/[0.03]">
            <div className="text-[10px] text-white/30 uppercase tracking-wider mb-1">{point.tenor}</div>
            <div className="text-base font-bold font-mono text-white">{point.rate}%</div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
