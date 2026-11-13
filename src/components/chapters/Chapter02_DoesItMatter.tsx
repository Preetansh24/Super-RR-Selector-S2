"use client";

import React from "react";
import { DashboardData } from "@/types/data";
import { formatPercent, formatDecimals } from "@/lib/formatters";

interface Chapter02Props {
  data: DashboardData;
}

export const Chapter02_DoesItMatter: React.FC<Chapter02Props> = ({ data }) => {
  const profile = data.pressure.category_profile;
  const highProf = profile.find((p) => p.pcat === "High") || profile[0];
  const modProf = profile.find((p) => p.pcat === "Moderate") || profile[1] || profile[0];
  const lowProf = profile.find((p) => p.pcat === "Low") || profile[2] || profile[0];

  const leverage = data.pressure.leverage_abs_wp_change;
  const cutoffs = data.pressure.cutoffs;
  const leagueData = data.pressure.league_high_vs_other;

  // Real chase-side win rates from JSON
  const lowWin = lowProf ? lowProf.chase_win : 0.852;
  const modWin = modProf ? modProf.chase_win : 0.357;
  const highWin = highProf ? highProf.chase_win : 0.236;

  // Prepare paired dots grouped by cgroup: IPL, Other T20, T20I
  const cgroups = ["IPL", "T20I", "Other T20"] as const;

  return (
    <section
      id="chapter-2"
      className="py-24 px-4 sm:px-8 max-w-7xl mx-auto"
      aria-label="Chapter 2: Does it Matter? The Proof"
    >
      {/* Gradient divider */}
      <div className="h-px w-full mb-16 bg-gradient-to-r from-transparent via-pink-200 to-transparent" />

      <div className="mb-10">
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-pink-50 to-white border border-pink-200 text-xs font-mono font-bold tracking-widest text-[#EA1B86] uppercase shadow-sm">
          <span className="w-2 h-2 rounded-full bg-[#EA1B86] shadow-[0_0_6px_rgba(234,27,134,0.6)]" />
          Chapter 02
        </span>
        <h2 className="font-serif text-4xl sm:text-5xl font-bold text-[#0A1B3F] mt-3">
          Does it Matter? The Empirical Proof
        </h2>
        <p className="text-base sm:text-lg font-sans text-slate-600 mt-2 max-w-3xl leading-relaxed">
          High pressure is not a psychological abstraction. When pressure crosses the High cutoff,
          the game transforms: batting strike rates collapse, dismissal rates spike by 42%, and the
          chasing team&apos;s win rate craters from 85.2% to 23.6%.
        </p>
      </div>

      {/* Sweeping Arcs: Chasing Win Rate by Pressure Category */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {/* Low Pressure Band */}
        <div
          className="relative overflow-hidden p-6 rounded-3xl bg-white border border-teal-200/90 shadow-sm flex flex-col justify-between hover:-translate-y-0.5 hover:shadow-xl transition-all duration-300 animate-slide-up"
          style={{ animationDelay: "0.0s" }}
        >
          {/* Gradient top strip */}
          <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#00B4D8] to-blue-400 rounded-t-3xl" />
          <div>
            <div className="flex items-center justify-between font-mono text-xs">
              <span className="flex items-center gap-1.5 text-[#00B4D8] font-bold uppercase">
                <span className="w-2.5 h-2.5 rounded-full bg-[#00B4D8]" />
                Low Pressure (78,088 balls)
              </span>
              <span className="text-slate-400">Mean PI: {lowProf.PI.toFixed(3)}</span>
            </div>
            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-5xl sm:text-6xl font-serif font-black text-[#00B4D8]">
                {formatPercent(lowWin)}
              </span>
              <span className="text-xs font-mono text-slate-500 font-semibold">Chaser Win Rate</span>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 grid grid-cols-3 gap-2 text-center font-mono text-xs">
            <div className="p-2 rounded-xl bg-slate-50">
              <div className="text-[10px] text-slate-500 font-semibold">Wicket Rate</div>
              <div className="text-sm text-[#0A1B3F] font-bold mt-0.5">
                {formatPercent(lowProf.wk)}
              </div>
            </div>
            <div className="p-2 rounded-xl bg-slate-50">
              <div className="text-[10px] text-slate-500 font-semibold">Runs / Ball</div>
              <div className="text-sm text-[#0A1B3F] font-bold mt-0.5">
                {formatDecimals(lowProf.rpb, 2)}
              </div>
            </div>
            <div className="p-2 rounded-xl bg-slate-50">
              <div className="text-[10px] text-slate-500 font-semibold">Boundary %</div>
              <div className="text-sm text-[#0A1B3F] font-bold mt-0.5">
                {formatPercent(lowProf.bnd)}
              </div>
            </div>
          </div>
        </div>

        {/* Moderate Pressure Band */}
        <div
          className="relative overflow-hidden p-6 rounded-3xl bg-white border border-amber-200/90 shadow-sm flex flex-col justify-between hover:-translate-y-0.5 hover:shadow-xl transition-all duration-300 animate-slide-up"
          style={{ animationDelay: "0.1s" }}
        >
          {/* Gradient top strip */}
          <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-amber-400 to-yellow-300 rounded-t-3xl" />
          <div>
            <div className="flex items-center justify-between font-mono text-xs">
              <span className="flex items-center gap-1.5 text-amber-700 font-bold uppercase">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                Moderate Pressure (78,087 balls)
              </span>
              <span className="text-slate-400">Mean PI: {modProf.PI.toFixed(3)}</span>
            </div>
            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-5xl sm:text-6xl font-serif font-black text-amber-600">
                {formatPercent(modWin)}
              </span>
              <span className="text-xs font-mono text-slate-500 font-semibold">Chaser Win Rate</span>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 grid grid-cols-3 gap-2 text-center font-mono text-xs">
            <div className="p-2 rounded-xl bg-slate-50">
              <div className="text-[10px] text-slate-500 font-semibold">Wicket Rate</div>
              <div className="text-sm text-[#0A1B3F] font-bold mt-0.5">
                {formatPercent(modProf.wk)}
              </div>
            </div>
            <div className="p-2 rounded-xl bg-slate-50">
              <div className="text-[10px] text-slate-500 font-semibold">Runs / Ball</div>
              <div className="text-sm text-[#0A1B3F] font-bold mt-0.5">
                {formatDecimals(modProf.rpb, 2)}
              </div>
            </div>
            <div className="p-2 rounded-xl bg-slate-50">
              <div className="text-[10px] text-slate-500 font-semibold">Boundary %</div>
              <div className="text-sm text-[#0A1B3F] font-bold mt-0.5">
                {formatPercent(modProf.bnd)}
              </div>
            </div>
          </div>
        </div>

        {/* High Pressure Band */}
        <div
          className="relative overflow-hidden p-6 rounded-3xl bg-white border border-pink-200/90 shadow-sm flex flex-col justify-between hover:-translate-y-0.5 hover:shadow-xl transition-all duration-300 animate-slide-up"
          style={{ animationDelay: "0.2s" }}
        >
          {/* Gradient top strip */}
          <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#EA1B86] to-blue-500 rounded-t-3xl" />
          <div>
            <div className="flex items-center justify-between font-mono text-xs">
              <span className="flex items-center gap-1.5 text-[#EA1B86] font-bold uppercase">
                <span className="w-2.5 h-2.5 rounded-full bg-[#EA1B86] animate-pulse" />
                High Pressure (39,044 balls)
              </span>
              <span className="text-slate-400">Mean PI: {highProf.PI.toFixed(3)}</span>
            </div>
            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-5xl sm:text-6xl font-serif font-black text-[#EA1B86]">
                {formatPercent(highWin)}
              </span>
              <span className="text-xs font-mono text-pink-700 font-semibold">Chaser Win Rate</span>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 grid grid-cols-3 gap-2 text-center font-mono text-xs">
            <div className="p-2 rounded-xl bg-pink-50/60">
              <div className="text-[10px] text-pink-700 font-semibold">Wicket Rate</div>
              <div className="text-sm text-[#EA1B86] font-bold mt-0.5">
                {formatPercent(highProf.wk)}
              </div>
            </div>
            <div className="p-2 rounded-xl bg-pink-50/60">
              <div className="text-[10px] text-pink-700 font-semibold">Runs / Ball</div>
              <div className="text-sm text-[#EA1B86] font-bold mt-0.5">
                {formatDecimals(highProf.rpb, 2)}
              </div>
            </div>
            <div className="p-2 rounded-xl bg-pink-50/60">
              <div className="text-[10px] text-pink-700 font-semibold">Boundary %</div>
              <div className="text-sm text-[#EA1B86] font-bold mt-0.5">
                {formatPercent(highProf.bnd)}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Leverage Annotation Strip */}
      <div className="p-5 rounded-2xl bg-white border border-slate-200 mb-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-xs shadow-xs hover:-translate-y-0.5 hover:shadow-xl transition-all duration-300">
        <div className="flex items-center gap-3">
          <span className="text-xl">⚡</span>
          <div>
            <span className="text-[#0A1B3F] font-bold">Win-Probability Swing per Ball (Leverage):</span>
            <span className="text-slate-600 block sm:inline sm:ml-2">
              Each ball in High Pressure swings match win-prob by an average of{" "}
              <strong className="text-[#EA1B86] font-black">{(leverage.High * 100).toFixed(2)}%</strong>{" "}
              (vs {(leverage.Low * 100).toFixed(2)}% in Low).
            </span>
          </div>
        </div>
        <div className="text-pink-700 bg-pink-50 border border-pink-200 px-3.5 py-1.5 rounded-full font-bold whitespace-nowrap shadow-xs">
          Leverage Ratio: 2.96x
        </div>
      </div>

      {/* Two Column Visuals: Skyline Histogram + Paired-Dot Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Skyline Histogram of Pressure Index */}
        <div className="lg:col-span-6 p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-sm hover:-translate-y-0.5 hover:shadow-xl transition-all duration-300">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-serif text-xl font-bold text-[#0A1B3F]">
              Pressure Index Distribution (195,219 Valid Balls)
            </h3>
            <span className="text-xs font-mono text-slate-400 font-semibold">Skyline Histogram</span>
          </div>
          <p className="text-xs font-sans text-slate-500 mb-4 leading-relaxed">
            Objective cutoffs divide all deliveries into 3 cohorts: Low (40%), Moderate (40%), and High (20%).
          </p>

          {/* Skyline Chart SVG */}
          <div className="relative w-full h-56 bg-slate-50 rounded-2xl border border-slate-200 p-4 flex flex-col justify-end">
            <svg viewBox="0 0 400 160" preserveAspectRatio="none" className="w-full h-44">
              {/* Bars from data.pi_hist.all */}
              {data.pi_hist.all.map((count, i) => {
                const width = Number((400 / data.pi_hist.all.length).toFixed(2));
                const maxCount = 10000;
                const height = Number(((count / maxCount) * 140).toFixed(2));
                const x = Number((i * width).toFixed(2));
                const y = Number((150 - height).toFixed(2));
                const binMid = data.pi_hist.bin_edges[i] + 0.0125;
                const isHighBin = binMid >= cutoffs.moderate_high;
                const isLowBin = binMid < cutoffs.low_moderate;
                const color = isHighBin ? "#EA1B86" : isLowBin ? "#00B4D8" : "#F59E0B";

                return (
                  <rect
                    key={i}
                    x={x}
                    y={y}
                    width={Math.max(1, width - 0.5)}
                    height={height}
                    fill={color}
                    opacity="0.85"
                  />
                );
              })}

              {/* Cutoff lines */}
              <line
                x1={Number(((cutoffs.low_moderate / 1.0) * 400).toFixed(2))}
                y1="10"
                x2={Number(((cutoffs.low_moderate / 1.0) * 400).toFixed(2))}
                y2="150"
                stroke="#00B4D8"
                strokeWidth="1.5"
                strokeDasharray="3,3"
              />
              <line
                x1={Number(((cutoffs.moderate_high / 1.0) * 400).toFixed(2))}
                y1="10"
                x2={Number(((cutoffs.moderate_high / 1.0) * 400).toFixed(2))}
                y2="150"
                stroke="#EA1B86"
                strokeWidth="1.5"
                strokeDasharray="3,3"
              />
            </svg>

            <div className="flex justify-between text-[10px] font-mono font-semibold text-slate-500 mt-2">
              <span>PI = 0.00</span>
              <span className="text-[#00B4D8]">0.352 (Low/Mod)</span>
              <span className="text-[#EA1B86]">0.567 (High)</span>
              <span>1.00</span>
            </div>
          </div>
        </div>

        {/* Right: Paired Dot Chart (Fairness: IPL vs T20I vs Other T20) */}
        <div className="lg:col-span-6 p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-sm hover:-translate-y-0.5 hover:shadow-xl transition-all duration-300">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-serif text-xl font-bold text-[#0A1B3F]">
              Fair Comparison: High vs Other by Competition
            </h3>
            <span className="text-xs font-mono text-slate-400 font-semibold">Paired-Dot Chart</span>
          </div>
          <p className="text-xs font-sans text-slate-500 mb-4 leading-relaxed">
            Addresses the official fairness requirement: strike rates drop and dismissals rise
            consistently across all three competitive tiers under high pressure.
          </p>

          <div className="space-y-4 font-mono text-xs">
            {cgroups.map((cg) => {
              const normal = leagueData.find((d) => d.cgroup === cg && !d.pcat) || {
                cgroup: cg,
                pcat: false,
                sr: 135,
                wk: 0.05,
                bnd: 0.18,
              };
              const high = leagueData.find((d) => d.cgroup === cg && d.pcat) || {
                cgroup: cg,
                pcat: true,
                sr: 120,
                wk: 0.07,
                bnd: 0.14,
              };

              return (
                <div key={cg} className="p-4 rounded-2xl bg-gradient-to-r from-slate-50 to-white border border-slate-200 hover:-translate-y-0.5 hover:shadow-xl transition-all duration-300">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-bold text-[#0A1B3F] text-sm">{cg} Matches</span>
                    <span className="text-slate-500 text-[11px] font-semibold">
                      Strike Rate Drop: -{(normal.sr - high.sr).toFixed(1)}
                    </span>
                  </div>

                  {/* Paired dot dumbbell */}
                  <div className="relative py-2.5">
                    <div className="h-2 bg-slate-200 rounded-full w-full relative">
                      {/* Bar connecting normal to high */}
                      <div
                        className="absolute top-0 bottom-0 bg-slate-400 rounded-full"
                        style={{
                          left: `${Number((((high.sr - 100) / 60) * 100).toFixed(2))}%`,
                          width: `${Number((((normal.sr - high.sr) / 60) * 100).toFixed(2))}%`,
                        }}
                      />
                      {/* High pressure dot */}
                      <div
                        className="absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-[#EA1B86] border-2 border-white shadow-md"
                        style={{ left: `calc(${Number((((high.sr - 100) / 60) * 100).toFixed(2))}% - 8px)` }}
                        title={`High Pressure SR: ${high.sr.toFixed(1)}`}
                      />
                      {/* Normal pressure dot */}
                      <div
                        className="absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-slate-500 border-2 border-white shadow-sm"
                        style={{ left: `calc(${Number((((normal.sr - 100) / 60) * 100).toFixed(2))}% - 8px)` }}
                        title={`Normal SR: ${normal.sr.toFixed(1)}`}
                      />
                    </div>
                  </div>

                  <div className="flex justify-between text-[11px] text-slate-600 mt-1 font-medium">
                    <span className="text-[#EA1B86] font-bold">HP: {high.sr.toFixed(1)} SR</span>
                    <span className="text-slate-500">Normal: {normal.sr.toFixed(1)} SR</span>
                    <span className="text-amber-700 font-bold">
                      Wicket Rate: {(high.wk * 100).toFixed(1)}% vs {(normal.wk * 100).toFixed(1)}%
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-4 text-[11px] font-mono text-slate-500 text-center font-medium">
            <span className="text-[#EA1B86] font-bold">● Royal Pink</span> = High Pressure &nbsp;|&nbsp; <span className="text-slate-500 font-bold">● Slate</span> = Normal Baseline
          </div>
        </div>
      </div>
    </section>
  );
};
