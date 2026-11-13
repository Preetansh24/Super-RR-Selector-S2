"use client";

import React, { useState } from "react";
import { DashboardData, RobustnessSpec } from "@/types/data";
import { formatPercent } from "@/lib/formatters";

interface Chapter08Props {
  data: DashboardData;
}

export const Chapter08_Robustness: React.FC<Chapter08Props> = ({ data }) => {
  const [activeRole, setActiveRole] = useState<"batters" | "bowlers">("batters");
  const specs: RobustnessSpec[] =
    activeRole === "batters"
      ? data.emerging.robustness_batters
      : data.emerging.robustness_bowlers;

  const top10List =
    activeRole === "batters" ? data.emerging.batters : data.emerging.bowlers;

  return (
    <section
      id="chapter-8"
      className="py-24 px-4 sm:px-8 max-w-7xl mx-auto border-t border-slate-200"
      aria-label="Chapter 8: Robustness Constellation"
    >
      <div className="mb-10">
        <span className="text-xs font-mono font-bold tracking-widest text-[#EA1B86] uppercase">
          Chapter 08
        </span>
        <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#0A1B3F] mt-1">
          Would it Survive a Different Referee?
        </h2>
        <p className="text-base sm:text-lg font-sans text-slate-600 mt-2 max-w-3xl leading-relaxed">
          We stressed our top-10 rankings across 15 alternative referee specifications: different
          pressure thresholds, alternate rule-based definitions, shrinkage multipliers, and weighting
          schemes.
        </p>
      </div>

      {/* Role Toggle & Biggest Sensitivity Callout */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div className="flex items-center gap-2 p-1 rounded-2xl bg-slate-100 border border-slate-200 font-mono text-xs shadow-xs">
          <button
            onClick={() => setActiveRole("batters")}
            className={`px-4 py-2 rounded-xl font-bold transition-all cursor-pointer ${
              activeRole === "batters"
                ? "bg-[#EA1B86] text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Batters Sensitivity ({data.emerging.robustness_batters.length} Specs)
          </button>
          <button
            onClick={() => setActiveRole("bowlers")}
            className={`px-4 py-2 rounded-xl font-bold transition-all cursor-pointer ${
              activeRole === "bowlers"
                ? "bg-[#0A1B3F] text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Bowlers Sensitivity ({data.emerging.robustness_bowlers.length} Specs)
          </button>
        </div>

        <div className="text-xs font-mono text-amber-900 bg-amber-50 border border-amber-300 px-4 py-2 rounded-2xl max-w-md shadow-xs leading-relaxed">
          <strong>Key Sensitivity Insight:</strong> Changing the pressure definition causes overlap to drop to 3–5 out of 10.
          Weights and shrinkage barely alter the list (overlap 9–10).
        </div>
      </div>

      {/* Stability Table / Constellation Spokes */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-sm mb-12 overflow-x-auto">
        <h3 className="font-serif text-2xl font-bold text-[#0A1B3F] mb-4">
          15-Specification Sensitivity Matrix ({activeRole.toUpperCase()})
        </h3>

        <table className="w-full text-left font-mono text-xs">
          <thead>
            <tr className="border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider">
              <th className="py-3 px-4">Specification Name</th>
              <th className="py-3 px-4">Eligible Pool</th>
              <th className="py-3 px-4">Rank Correlation (Rho)</th>
              <th className="py-3 px-4">Top-10 Overlap / 10</th>
              <th className="py-3 px-4">Stability Visual Spoke</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {specs.map((s, idx) => {
              const overlap = s.overlap;
              const isLowOverlap = overlap <= 5;
              const barColor = isLowOverlap
                ? "#EA1B86"
                : s.rho >= 0.95
                ? "#00B4D8"
                : "#F59E0B";

              return (
                <tr key={idx} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3 px-4 font-bold text-[#0A1B3F]">
                    {s.spec}
                  </td>
                  <td className="py-3 px-4 text-slate-600 font-semibold">{s.elig} players</td>
                  <td className="py-3 px-4 font-black text-slate-900">{s.rho.toFixed(3)}</td>
                  <td className="py-3 px-4">
                    <span
                      className={`font-black px-2.5 py-0.5 rounded-full ${
                        isLowOverlap
                          ? "bg-pink-100 text-[#EA1B86]"
                          : "bg-teal-100 text-teal-800"
                      }`}
                    >
                      {s.overlap} / 10
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="w-32 bg-slate-100 h-2 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${(s.overlap / 10) * 100}%`,
                          backgroundColor: barColor,
                        }}
                      />
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Per-Player P(Top 10) Stability Strip */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-sm">
        <h3 className="font-serif text-xl font-bold text-[#0A1B3F] mb-2">
          Per-Player Stability Across Bootstrap Resampling
        </h3>
        <p className="text-xs font-sans text-slate-500 mb-6">
          Probability that each ranked player remains inside the top 10 under 400 bootstrap draws:
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 font-mono text-xs">
          {top10List.map((p) => (
            <div
              key={p.name}
              className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-center space-y-1 shadow-xs"
            >
              <div className="text-[11px] font-bold text-[#0A1B3F] truncate">{p.name}</div>
              <div className="text-base font-black text-[#EA1B86]">
                {formatPercent(p.p_top10)}
              </div>
              <div className="text-[10px] text-slate-500 font-medium">Rank #{p.rank} • Tier {p.tier}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
