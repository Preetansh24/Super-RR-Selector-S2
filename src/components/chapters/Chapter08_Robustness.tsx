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
      className="py-24 px-4 sm:px-8 max-w-7xl mx-auto"
      aria-label="Chapter 8: Robustness Constellation"
    >
      {/* Premium gradient divider */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-pink-200 to-transparent mb-16" />

      <div className="mb-10">
        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-pink-50 via-white to-pink-50/50 border border-pink-200 text-xs font-mono font-bold tracking-widest text-[#EA1B86] uppercase shadow-xs">
          <span className="w-2 h-2 rounded-full bg-[#EA1B86] shadow-[0_0_8px_rgba(234,27,134,0.6)] animate-pulse" />
          Chapter 08
        </span>
        <h2 className="font-serif text-4xl sm:text-6xl font-bold text-[#0A1B3F] mt-3 leading-tight">
          Would it Survive a <em className="italic text-[#EA1B86]">Different Referee?</em>
        </h2>
        <p className="text-base sm:text-lg font-sans text-slate-600 mt-3 max-w-3xl leading-relaxed">
          We stressed our top-10 rankings across 15 alternative referee specifications: different
          pressure thresholds, alternate rule-based definitions, shrinkage multipliers, and weighting
          schemes.
        </p>
      </div>

      {/* Role Toggle & Biggest Sensitivity Callout */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-slate-100 border border-slate-200 font-mono text-xs shadow-xs">
          <button
            onClick={() => setActiveRole("batters")}
            className={`px-5 py-2.5 rounded-xl font-bold transition-all cursor-pointer ${
              activeRole === "batters"
                ? "bg-[#EA1B86] text-white shadow-md shadow-pink-500/20"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Batters Sensitivity ({data.emerging.robustness_batters.length} Specs)
          </button>
          <button
            onClick={() => setActiveRole("bowlers")}
            className={`px-5 py-2.5 rounded-xl font-bold transition-all cursor-pointer ${
              activeRole === "bowlers"
                ? "bg-[#0A1B3F] text-white shadow-md shadow-slate-900/20"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Bowlers Sensitivity ({data.emerging.robustness_bowlers.length} Specs)
          </button>
        </div>

        <div className="text-xs font-mono text-amber-900 bg-amber-50/80 border-l-4 border-amber-400 border-y border-r border-amber-200 px-5 py-3 rounded-r-2xl max-w-md shadow-xs leading-relaxed">
          <strong className="text-amber-950 flex items-center gap-1.5 mb-0.5">
            <span>⚡</span> Key Sensitivity Insight:
          </strong>
          Changing the pressure definition causes overlap to drop to 3–5 out of 10.
          Weights and shrinkage barely alter the list (overlap 9–10).
        </div>
      </div>

      {/* Stability Table / Constellation Spokes */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-md hover:shadow-xl transition-all duration-300 mb-12 overflow-x-auto">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-serif text-2xl font-bold text-[#0A1B3F]">
            15-Specification Sensitivity Matrix ({activeRole.toUpperCase()})
          </h3>
          <span className="text-xs font-mono px-3 py-1 rounded-full bg-slate-100 text-slate-600 font-semibold">
            {specs.length} Evaluated Robustness Specs
          </span>
        </div>

        <table className="w-full text-left font-mono text-xs">
          <thead>
            <tr className="border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider bg-slate-50/50">
              <th className="py-3.5 px-4 rounded-l-xl">Specification Name</th>
              <th className="py-3.5 px-4">Eligible Pool</th>
              <th className="py-3.5 px-4">Rank Correlation (&rho;)</th>
              <th className="py-3.5 px-4">Top-10 Overlap</th>
              <th className="py-3.5 px-4 rounded-r-xl">Stability Visual Spoke</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {specs.map((s, idx) => {
              const overlap = s.overlap;
              const isLowOverlap = overlap <= 5;
              const barColor = isLowOverlap
                ? "linear-gradient(90deg, #EA1B86, #D01473)"
                : s.rho >= 0.95
                ? "linear-gradient(90deg, #00B4D8, #0A1B3F)"
                : "linear-gradient(90deg, #F59E0B, #D97706)";

              return (
                <tr key={idx} className="hover:bg-slate-50/80 transition-colors group">
                  <td className="py-3 px-4 font-bold text-[#0A1B3F] group-hover:text-[#EA1B86] transition-colors">
                    {s.spec}
                  </td>
                  <td className="py-3 px-4 text-slate-600 font-semibold">{s.elig} players</td>
                  <td className="py-3 px-4 font-black text-slate-900">{s.rho.toFixed(3)}</td>
                  <td className="py-3 px-4">
                    <span
                      className={`font-black px-2.5 py-0.5 rounded-full border text-[11px] ${
                        isLowOverlap
                          ? "bg-pink-50 border-pink-200 text-[#EA1B86]"
                          : "bg-teal-50 border-teal-200 text-teal-800"
                      }`}
                    >
                      {s.overlap} / 10
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="w-36 bg-slate-100 h-2.5 rounded-full overflow-hidden p-0.5 border border-slate-200/50">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${(s.overlap / 10) * 100}%`,
                          background: barColor,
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
      <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-md hover:shadow-xl transition-all duration-300">
        <h3 className="font-serif text-2xl font-bold text-[#0A1B3F] mb-1">
          Per-Player Stability Across Bootstrap Resampling
        </h3>
        <p className="text-xs font-sans text-slate-500 mb-6">
          Probability that each ranked player remains inside the top 10 under 400 bootstrap draws:
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3.5 font-mono text-xs">
          {top10List.map((p) => (
            <div
              key={p.name}
              className="p-4 rounded-2xl bg-gradient-to-b from-white to-slate-50/70 border border-slate-200 hover:border-pink-300 text-center space-y-1.5 shadow-xs hover:shadow-md hover:-translate-y-1 transition-all duration-300 cursor-pointer group"
            >
              <div className="text-[11px] font-bold text-[#0A1B3F] truncate group-hover:text-[#EA1B86] transition-colors">{p.name}</div>
              <div className="text-xl font-black text-[#EA1B86] tabular-nums">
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
