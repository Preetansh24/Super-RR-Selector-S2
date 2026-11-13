"use client";

import React from "react";
import { DashboardData } from "@/types/data";

interface Chapter10Props {
  data: DashboardData;
}

export const Chapter10_Method: React.FC<Chapter10Props> = ({ data }) => {
  const PIPELINE_STAGES = [
    {
      num: "01",
      title: "Data Audit & Scope",
      stat: "200,999 Balls • 883 Matches",
      desc: "Ingestion of 8 seasons (2022–2026). Purging DLS edge-cases (34 matches) and Super Overs.",
    },
    {
      num: "02",
      title: "Extras Recalibration",
      stat: "1.26 r/leg-bye • 1.95 r/bye",
      desc: "Imputing run outcomes where extras occurred to preserve empirical credit allocation.",
    },
    {
      num: "03",
      title: "Pre-Ball Pressure Index",
      stat: "Cutoffs: 0.352 & 0.567",
      desc: "Calibrated 4-component formulation using strictly pre-ball Demand, Closeness, Wickets, and Time.",
    },
    {
      num: "04",
      title: "Win Probability Model",
      stat: "Brier 0.144 • AUC 0.884",
      desc: "XGBoost classifier predicting match outcome after every ball across 36,882 test deliveries.",
    },
    {
      num: "05",
      title: "Expected Outcome Models",
      stat: "8 Conditional Models",
      desc: "E[runs], E[dismissal], E[boundary], E[dot] conditioned on over, wickets, required rate, and phase.",
    },
    {
      num: "06",
      title: "Empirical-Bayes Shrinkage",
      stat: `k_bat=${data.models.shrinkage_k_batters.A_runs.toFixed(1)} • k_bowl=${data.models.shrinkage_k_bowlers.A_runs.toFixed(1)}`,
      desc: "Shrinking raw overperformance toward population mean to prevent small-sample illusion. Comp B bowler k=5.8M collapses wicket skill to zero.",
    },
    {
      num: "07",
      title: "Composite Scoring",
      stat: "A:30%, B:20%, C:25%, D:25%",
      desc: "Comp A (Scoring/Suppression) is the true carrier. Comps B (Wickets) and C (Diff) collapse toward zero.",
    },
    {
      num: "08",
      title: "Robustness Verification",
      stat: "400 Bootstraps • 300 Draws",
      desc: "Evaluating list stability across 15 referee specifications and alternative threshold assumptions.",
    },
  ];

  return (
    <section
      id="chapter-10"
      className="py-24 px-4 sm:px-8 max-w-7xl mx-auto border-t border-slate-200"
      aria-label="Chapter 10: Method in One Scroll"
    >
      <div className="mb-10">
        <span className="text-xs font-mono font-bold tracking-widest text-[#EA1B86] uppercase">
          Chapter 10
        </span>
        <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#0A1B3F] mt-1">
          Method in One Scroll
        </h2>
        <p className="text-base sm:text-lg font-sans text-slate-600 mt-2 max-w-3xl">
          An end-to-end transparent analytics pipeline. Every mathematical operation connects
          raw delivery rows to final auction ratings with zero invented parameters.
        </p>
      </div>

      {/* Horizontal Pipeline Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
        {PIPELINE_STAGES.map((st) => (
          <div
            key={st.num}
            className="p-5 rounded-xl border border-slate-200 bg-white shadow-sm hover:shadow-md hover:border-pink-300 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between text-xs font-mono mb-2">
                <span className="text-[#EA1B86] font-black">{st.num}</span>
                <span className="text-[#00B4D8] font-bold bg-cyan-50 px-2 py-0.5 rounded border border-cyan-200 text-[10px]">
                  {st.stat}
                </span>
              </div>
              <h3 className="font-serif text-base font-bold text-[#0A1B3F] mb-1.5">
                {st.title}
              </h3>
              <p className="text-xs font-sans text-slate-600 leading-relaxed">
                {st.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Composite Weight Allocation Callout */}
      <div className="p-6 rounded-2xl border border-slate-200 bg-white shadow-[0_4px_25px_rgba(10,27,63,0.06)]">
        <h3 className="font-serif text-xl font-bold text-[#0A1B3F] mb-2">
          Composite Weight Formulation &amp; Neutralization
        </h3>
        <p className="text-xs font-sans text-slate-600 mb-6 max-w-3xl leading-relaxed">
          The four components are structured symmetrically across batters and bowlers. However,
          empirical Bayesian shrinkage neutralizes Components B (wickets) and C (differential)
          due to the absence of persistent between-player signal:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 font-mono text-xs">
          <div className="p-4 rounded-xl bg-cyan-50/60 border border-cyan-200">
            <div className="text-[#00B4D8] font-bold text-lg">30% Weight</div>
            <div className="text-[#0A1B3F] font-semibold mt-1">Comp A • Scoring / Suppression</div>
            <p className="text-[11px] font-sans text-slate-600 mt-1">
              Runs above context-expectation. Shows genuine, persistent skill (split-half r ≈ 0.25).
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 opacity-90">
            <div className="text-slate-500 font-bold text-lg">20% Weight</div>
            <div className="text-[#0A1B3F] font-semibold mt-1">Comp B • Dismissals / Wickets</div>
            <p className="text-[11px] font-sans text-slate-600 mt-1">
              Shrinkage factor k &gt; 5.8M. Neutralized by shrinkage because wicket-taking under pressure shows zero stable signal.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 opacity-90">
            <div className="text-slate-500 font-bold text-lg">25% Weight</div>
            <div className="text-[#0A1B3F] font-semibold mt-1">Comp C • Pressure Differential</div>
            <p className="text-[11px] font-sans text-slate-600 mt-1">
              Pressure performance minus non-pressure baseline. Neutralized (shrinkage k=272M for batters).
            </p>
          </div>

          <div className="p-4 rounded-xl bg-amber-50/60 border border-amber-200">
            <div className="text-amber-600 font-bold text-lg">25% Weight</div>
            <div className="text-[#0A1B3F] font-semibold mt-1">Comp D • Match-to-Match Consistency</div>
            <p className="text-[11px] font-sans text-slate-600 mt-1">
              Stability across individual match appearances, rewarding dependable performers.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
