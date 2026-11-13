"use client";

import React from "react";
import { DashboardData } from "@/types/data";

interface Chapter09Props {
  data: DashboardData;
  onSwitchToBenchmark: () => void;
  isBenchmarkMode: boolean;
}

export const Chapter09_EstablishedBenchmark: React.FC<Chapter09Props> = ({
  data,
  onSwitchToBenchmark,
  isBenchmarkMode,
}) => {
  const rules = data.emerging.rules;

  return (
    <section
      id="chapter-9"
      className="py-24 px-4 sm:px-8 max-w-7xl mx-auto"
      aria-label="Chapter 9: Emerging vs Established (The Eligibility Funnel)"
    >
      {/* Premium gradient divider */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-pink-200 to-transparent mb-16" />

      <div className="mb-10">
        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-pink-50 via-white to-pink-50/50 border border-pink-200 text-xs font-mono font-bold tracking-widest text-[#EA1B86] uppercase shadow-xs">
          <span className="w-2 h-2 rounded-full bg-[#EA1B86] shadow-[0_0_8px_rgba(234,27,134,0.6)] animate-pulse" />
          Chapter 09
        </span>
        <h2 className="font-serif text-4xl sm:text-6xl font-bold text-[#0A1B3F] mt-3 leading-tight">
          Why the Emerging List Exists: <em className="italic text-[#EA1B86]">The Eligibility Funnel</em>
        </h2>
        <p className="text-base sm:text-lg font-sans text-slate-600 mt-3 max-w-3xl leading-relaxed">
          Anyone can tell Rajasthan Royals to buy Heinrich Klaasen or Sunil Narine. The real scouting
          edge is identifying uncapped, benched, or undervalued talent before the auction hammer falls.
        </p>
      </div>

      {/* Switch Banner to Benchmark Mode */}
      <div className="p-6 sm:p-8 rounded-3xl border border-pink-200/80 bg-gradient-to-r from-blue-50/70 via-white to-pink-50/80 shadow-md hover:shadow-xl transition-all duration-300 mb-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-200 bg-blue-100/70 text-[#1E40AF] text-xs font-mono font-bold uppercase tracking-wider shadow-xs">
            Unrestricted Round 1 Benchmark Mode
          </div>
          <h3 className="font-serif text-2xl font-bold text-[#0A1B3F] mt-2.5">
            Established Players: Klaasen, Narine, Pooran &amp; Bumrah
          </h3>
          <p className="text-xs sm:text-sm font-sans text-slate-600 mt-1 max-w-2xl leading-relaxed">
            These players are NOT auction scouting targets, but are ranked under the identical
            unrestricted Round 1 mathematical specification as an empirical benchmark.
          </p>
        </div>

        <button
          onClick={onSwitchToBenchmark}
          className="px-7 py-3.5 rounded-2xl bg-gradient-to-r from-[#EA1B86] to-[#D01473] hover:brightness-110 text-white font-bold font-mono text-xs shadow-lg shadow-pink-500/30 whitespace-nowrap cursor-pointer transition-all active:scale-[0.98] hover:-translate-y-0.5"
        >
          {isBenchmarkMode ? "✓ Viewing Established Mode" : "Switch to Established Ranking →"}
        </button>
      </div>

      {/* The 6-Stage Eligibility Funnel */}
      <div className="p-6 sm:p-8 rounded-3xl border border-slate-200 bg-white shadow-md hover:shadow-xl transition-all duration-300">
        <h3 className="font-serif text-2xl font-bold text-[#0A1B3F] mb-6">
          The 6-Stage Scouting Eligibility Funnel
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 font-mono text-xs">
          <div className="p-5 rounded-2xl bg-slate-50/80 border border-slate-200 border-l-4 border-l-[#00B4D8] hover:shadow-md transition-all">
            <div className="text-[#00B4D8] font-bold mb-1">Step 1 • Low IPL Caps</div>
            <div className="text-base font-black text-[#0A1B3F]">&le; 20 IPL Matches</div>
            <p className="text-[11px] font-sans text-slate-600 mt-2 leading-relaxed">
              Excludes established domestic stars; focuses on debutants, second-year players, and bench talent.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-50/80 border border-slate-200 border-l-4 border-l-[#00B4D8] hover:shadow-md transition-all">
            <div className="text-[#00B4D8] font-bold mb-1">Step 2 • Zero Senior Caps</div>
            <div className="text-base font-black text-[#0A1B3F]">0 T20I Playing XI Caps</div>
            <p className="text-[11px] font-sans text-slate-600 mt-2 leading-relaxed">
              Must not have made a senior T20I playing XI appearance (squad bench listings permitted).
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-50/80 border border-slate-200 border-l-4 border-l-[#00B4D8] hover:shadow-md transition-all">
            <div className="text-[#00B4D8] font-bold mb-1">Step 3 • Exposure Filter</div>
            <div className="text-base font-black text-[#0A1B3F]">&ge; 24 Pressure Deliveries</div>
            <p className="text-[11px] font-sans text-slate-600 mt-2 leading-relaxed">
              Minimum statistical bar to prevent single-boundary heroes from polluting rankings.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-50/80 border border-slate-200 border-l-4 border-l-[#EA1B86] hover:shadow-md transition-all">
            <div className="text-[#EA1B86] font-bold mb-1">Step 4 • Own Squad Removal</div>
            <div className="text-base font-black text-[#0A1B3F]">
              {rules.excluded.rajasthan_royals_2026_squad} Royals Players Removed
            </div>
            <p className="text-[11px] font-sans text-slate-600 mt-2 leading-relaxed">
              Rajasthan Royals&apos; existing 2026 squad members excluded; we scout external auction acquisitions.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-50/80 border border-slate-200 border-l-4 border-l-[#EA1B86] hover:shadow-md transition-all">
            <div className="text-[#EA1B86] font-bold mb-1">Step 5 • Geopolitical Filter</div>
            <div className="text-base font-black text-[#0A1B3F]">
              {rules.excluded.pakistan_a_only} Pakistan A Excluded
            </div>
            <p className="text-[11px] font-sans text-slate-600 mt-2 leading-relaxed">
              Pakistan A-only players from Emerging Asia Cup removed because IPL franchises do not bid on them.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-50/80 border border-slate-200 border-l-4 border-l-[#EA1B86] hover:shadow-md transition-all">
            <div className="text-[#EA1B86] font-bold mb-1">Step 6 • Veterans Removed</div>
            <div className="text-base font-black text-[#0A1B3F]">
              {rules.excluded.veterans_or_previously_capped.join(", ")}
            </div>
            <p className="text-[11px] font-sans text-slate-600 mt-2 leading-relaxed">
              Previously capped international veterans with few recent IPL matches manually purged.
            </p>
          </div>
        </div>

        {/* Funnel Output Summary */}
        <div className="mt-8 pt-5 border-t border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between text-xs font-mono text-slate-600">
          <span className="text-sm">
            Final Verified Eligible Scouting Pools:{" "}
            <strong className="text-[#EA1B86] font-black">{data.emerging.pool_sizes.batters} Batters</strong> &amp;{" "}
            <strong className="text-[#00B4D8] font-black">{data.emerging.pool_sizes.bowlers} Bowlers</strong>
          </span>
          <span className="text-slate-500 mt-1 sm:mt-0 font-semibold">
            From an initial universe of 958 players
          </span>
        </div>
      </div>
    </section>
  );
};
