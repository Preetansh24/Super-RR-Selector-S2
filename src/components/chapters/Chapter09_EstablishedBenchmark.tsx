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
      className="py-24 px-4 sm:px-8 max-w-7xl mx-auto border-t border-slate-200"
      aria-label="Chapter 9: Emerging vs Established (The Eligibility Funnel)"
    >
      <div className="mb-10">
        <span className="text-xs font-mono font-bold tracking-widest text-[#EA1B86] uppercase">
          Chapter 09
        </span>
        <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#0A1B3F] mt-1">
          Why the Emerging List Exists: The Eligibility Funnel
        </h2>
        <p className="text-base sm:text-lg font-sans text-slate-600 mt-2 max-w-3xl">
          Anyone can tell Rajasthan Royals to buy Heinrich Klaasen or Sunil Narine. The real scouting
          edge is identifying uncapped, benched, or undervalued talent before the auction hammer falls.
        </p>
      </div>

      {/* Switch Banner to Benchmark Mode */}
      <div className="p-6 rounded-2xl border border-blue-100 bg-gradient-to-r from-blue-50/90 via-white to-pink-50/90 shadow-[0_4px_25px_rgba(10,27,63,0.06)] mb-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full border border-blue-200 bg-blue-100/60 text-[#1E40AF] text-xs font-mono font-semibold uppercase">
            Unrestricted Round 1 Benchmark Mode
          </div>
          <h3 className="font-serif text-xl font-bold text-[#0A1B3F] mt-2">
            Established Players: Klaasen, Narine, Pooran &amp; Bumrah
          </h3>
          <p className="text-xs font-sans text-slate-600 mt-1 max-w-2xl leading-relaxed">
            These players are NOT auction scouting targets, but are ranked under the identical
            unrestricted Round 1 mathematical specification as an empirical benchmark.
          </p>
        </div>

        <button
          onClick={onSwitchToBenchmark}
          className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#EA1B86] to-[#D81577] hover:brightness-105 text-white font-bold font-mono text-xs shadow-md shadow-pink-500/20 whitespace-nowrap cursor-pointer transition-all active:scale-[0.98]"
        >
          {isBenchmarkMode ? "✓ Viewing Established Mode" : "Switch to Established Ranking →"}
        </button>
      </div>

      {/* The 6-Stage Eligibility Funnel */}
      <div className="p-6 rounded-2xl border border-slate-200 bg-white shadow-[0_4px_25px_rgba(10,27,63,0.06)]">
        <h3 className="font-serif text-xl font-bold text-[#0A1B3F] mb-6">
          The 6-Stage Scouting Eligibility Funnel
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 font-mono text-xs">
          <div className="p-4 rounded-xl bg-slate-50/80 border border-slate-200">
            <div className="text-[#00B4D8] font-bold mb-1">Step 1 • Low IPL Caps</div>
            <div className="text-sm font-bold text-[#0A1B3F]">&le; 20 IPL Matches</div>
            <p className="text-[11px] font-sans text-slate-600 mt-1">
              Excludes established domestic stars; focuses on debutants, second-year players, and bench talent.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50/80 border border-slate-200">
            <div className="text-[#00B4D8] font-bold mb-1">Step 2 • Zero Senior Caps</div>
            <div className="text-sm font-bold text-[#0A1B3F]">0 T20I Playing XI Caps</div>
            <p className="text-[11px] font-sans text-slate-600 mt-1">
              Must not have made a senior T20I playing XI appearance (squad bench listings permitted).
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50/80 border border-slate-200">
            <div className="text-[#00B4D8] font-bold mb-1">Step 3 • Exposure Filter</div>
            <div className="text-sm font-bold text-[#0A1B3F]">&ge; 24 Pressure Deliveries</div>
            <p className="text-[11px] font-sans text-slate-600 mt-1">
              Minimum statistical bar to prevent single-boundary heroes from polluting rankings.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50/80 border border-slate-200">
            <div className="text-[#EA1B86] font-bold mb-1">Step 4 • Own Squad Removal</div>
            <div className="text-sm font-bold text-[#0A1B3F]">
              {rules.excluded.rajasthan_royals_2026_squad} Royals Players Removed
            </div>
            <p className="text-[11px] font-sans text-slate-600 mt-1">
              Rajasthan Royals&apos; existing 2026 squad members excluded; we scout external auction acquisitions.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50/80 border border-slate-200">
            <div className="text-[#EA1B86] font-bold mb-1">Step 5 • Geopolitical Filter</div>
            <div className="text-sm font-bold text-[#0A1B3F]">
              {rules.excluded.pakistan_a_only} Pakistan A Excluded
            </div>
            <p className="text-[11px] font-sans text-slate-600 mt-1">
              Pakistan A-only players from Emerging Asia Cup removed because IPL franchises do not bid on them.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50/80 border border-slate-200">
            <div className="text-[#EA1B86] font-bold mb-1">Step 6 • Veterans Removed</div>
            <div className="text-sm font-bold text-[#0A1B3F]">
              {rules.excluded.veterans_or_previously_capped.join(", ")}
            </div>
            <p className="text-[11px] font-sans text-slate-600 mt-1">
              Previously capped international veterans with few recent IPL matches manually purged.
            </p>
          </div>
        </div>

        {/* Funnel Output Summary */}
        <div className="mt-6 pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between text-xs font-mono text-slate-600">
          <span>
            Final Verified Eligible Scouting Pools:{" "}
            <strong className="text-[#EA1B86]">{data.emerging.pool_sizes.batters} Batters</strong> &amp;{" "}
            <strong className="text-[#00B4D8]">{data.emerging.pool_sizes.bowlers} Bowlers</strong>
          </span>
          <span className="text-slate-500 mt-1 sm:mt-0">
            From an initial universe of 958 players
          </span>
        </div>
      </div>
    </section>
  );
};
