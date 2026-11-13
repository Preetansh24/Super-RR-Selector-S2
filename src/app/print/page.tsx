"use client";

import React from "react";
import { dashboardData, retentionAudit } from "@/lib/data";
import { formatScore, formatPercent, formatStrikeRate, formatEconomy } from "@/lib/formatters";
import { parsePlayerStatus } from "@/lib/statusParse";

export default function PrintPage() {
  const batters = dashboardData.emerging.batters;
  const bowlers = dashboardData.emerging.bowlers;

  return (
    <div className="min-h-screen bg-white text-black p-8 font-sans print:p-0">
      {/* Print Controls (hidden when printing) */}
      <div className="no-print mb-8 p-4 bg-slate-100 rounded-xl flex items-center justify-between border border-slate-300">
        <div>
          <h1 className="text-xl font-bold font-serif text-slate-900">
            Jury Print Summary • SupeRR Selector Season 2
          </h1>
          <p className="text-xs text-slate-600 mt-0.5">
            Single-sheet executive printout formatted for A4 / Letter judges&apos; binders.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <a
            href="/"
            className="px-4 py-2 rounded-lg bg-slate-200 hover:bg-slate-300 text-xs font-mono text-slate-800"
          >
            ← Back to Web App
          </a>
          <button
            onClick={() => window.print()}
            className="px-5 py-2 rounded-lg bg-black text-white text-xs font-mono font-bold hover:bg-slate-800 cursor-pointer shadow"
          >
            Print This Page (Ctrl+P)
          </button>
        </div>
      </div>

      {/* Header Document Banner */}
      <header className="border-b-2 border-black pb-4 mb-6">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="font-serif text-3xl font-black tracking-tight text-black">
              WHO HOLDS THEIR <em>NERVE?</em>
            </h1>
            <p className="text-xs font-mono uppercase tracking-widest text-slate-700 mt-1">
              Rajasthan Royals • SupeRR Selector Season 2 • Round 1 Final Rankings
            </p>
          </div>
          <div className="text-right font-mono text-xs text-slate-600">
            <div>Verified against CSV &amp; JSON ground truth</div>
            <div>Scope: 883 Matches • 200,999 Deliveries</div>
          </div>
        </div>

        {/* Mandatory Honesty Copy */}
        <div className="mt-4 p-3 bg-slate-50 border border-slate-300 rounded text-[11px] leading-relaxed text-slate-800">
          <strong>Mandatory Honesty Statement:</strong> These emerging lists are a{" "}
          <em>ranked watchlist, not proof of talent</em>. Emerging players have small pressure samples
          (≈24–80 balls); scores are heavily shrunk toward replacement level. Players with no IPL history
          are judged on A-team tournaments without opposition-quality adjustment.{" "}
          <strong>
            Ranks 9 and 10 of emerging batters have scores at or below zero (Priyansh Arya: {formatScore(batters[8].score)}, Hrithik Shokeen: {formatScore(batters[9].score)})
            and only complete the list.
          </strong>{" "}
          Pressure wicket-taking shows no detectable stable skill in split-half validation.
        </div>
      </header>

      {/* Section 1: Emerging Batters Top 10 */}
      <section className="mb-8">
        <h2 className="font-serif text-xl font-bold border-b border-slate-400 pb-1 mb-3">
          1. Emerging Batters Top 10 (Target Scouting Watchlist)
        </h2>
        <table className="w-full text-left font-mono text-[11px] border-collapse">
          <thead>
            <tr className="border-b border-black text-slate-700">
              <th className="py-1 px-2">Rank</th>
              <th className="py-1 px-2">Player Name</th>
              <th className="py-1 px-2">Status / Franchise</th>
              <th className="py-1 px-2">Tier</th>
              <th className="py-1 px-2 text-right">HP Balls</th>
              <th className="py-1 px-2 text-right">HP SR</th>
              <th className="py-1 px-2 text-right">Expected SR</th>
              <th className="py-1 px-2 text-right">Score</th>
              <th className="py-1 px-2 text-right">95% CI</th>
              <th className="py-1 px-2 text-right">P(Top 10)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {batters.map((p) => {
              const parsed = parsePlayerStatus(p.status, p.ipl_matches, p.name);
              return (
                <tr key={p.name} className="hover:bg-slate-50">
                  <td className="py-1.5 px-2 font-bold">#{p.rank}</td>
                  <td className="py-1.5 px-2 font-serif font-bold text-black">{p.name}</td>
                  <td className="py-1.5 px-2 text-slate-600 truncate max-w-[180px]">
                    {parsed.label}
                  </td>
                  <td className="py-1.5 px-2 font-bold">Tier {p.tier}</td>
                  <td className="py-1.5 px-2 text-right">{p.hp_balls}</td>
                  <td className="py-1.5 px-2 text-right">{formatStrikeRate(p.hp_sr)}</td>
                  <td className="py-1.5 px-2 text-right text-slate-500">
                    {formatStrikeRate(p.expected_hp_sr)}
                  </td>
                  <td className="py-1.5 px-2 text-right font-bold">{formatScore(p.score)}</td>
                  <td className="py-1.5 px-2 text-right text-slate-600 text-[10px]">
                    [{formatScore(p.score_lo)}, {formatScore(p.score_hi)}]
                  </td>
                  <td className="py-1.5 px-2 text-right font-bold">{formatPercent(p.p_top10)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>

      {/* Section 2: Emerging Bowlers Top 10 */}
      <section className="mb-8">
        <h2 className="font-serif text-xl font-bold border-b border-slate-400 pb-1 mb-3">
          2. Emerging Bowlers Top 10 (Target Scouting Watchlist)
        </h2>
        <table className="w-full text-left font-mono text-[11px] border-collapse">
          <thead>
            <tr className="border-b border-black text-slate-700">
              <th className="py-1 px-2">Rank</th>
              <th className="py-1 px-2">Player Name</th>
              <th className="py-1 px-2">Status / Franchise</th>
              <th className="py-1 px-2">Tier</th>
              <th className="py-1 px-2 text-right">HP Balls</th>
              <th className="py-1 px-2 text-right">HP Eco (Lower=Better)</th>
              <th className="py-1 px-2 text-right">Expected Eco</th>
              <th className="py-1 px-2 text-right">Score</th>
              <th className="py-1 px-2 text-right">95% CI</th>
              <th className="py-1 px-2 text-right">P(Top 10)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {bowlers.map((p) => {
              const parsed = parsePlayerStatus(p.status, p.ipl_matches, p.name);
              return (
                <tr key={p.name} className="hover:bg-slate-50">
                  <td className="py-1.5 px-2 font-bold">#{p.rank}</td>
                  <td className="py-1.5 px-2 font-serif font-bold text-black">{p.name}</td>
                  <td className="py-1.5 px-2 text-slate-600 truncate max-w-[180px]">
                    {parsed.label}
                  </td>
                  <td className="py-1.5 px-2 font-bold">Tier {p.tier}</td>
                  <td className="py-1.5 px-2 text-right">{p.hp_balls}</td>
                  <td className="py-1.5 px-2 text-right font-bold">{formatEconomy(p.hp_eco)}</td>
                  <td className="py-1.5 px-2 text-right text-slate-500">
                    {formatEconomy(p.expected_hp_eco)}
                  </td>
                  <td className="py-1.5 px-2 text-right font-bold">{formatScore(p.score)}</td>
                  <td className="py-1.5 px-2 text-right text-slate-600 text-[10px]">
                    [{formatScore(p.score_lo)}, {formatScore(p.score_hi)}]
                  </td>
                  <td className="py-1.5 px-2 text-right font-bold">{formatPercent(p.p_top10)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>

      {/* Section 3: Key Retention Corrections */}
      <section className="mb-6 border-t border-black pt-4">
        <h3 className="font-serif text-sm font-bold text-black uppercase tracking-wider mb-2">
          Audited Corrections &amp; Critical Scouting Reality
        </h3>
        <div className="grid grid-cols-2 gap-4 text-xs font-sans text-slate-800">
          <div className="p-2.5 bg-slate-50 rounded border border-slate-300">
            <strong>Mukul Choudhary (LSG):</strong> Supplied claim stated &ldquo;7 games in 2026&rdquo;.
            Data proves 10 matches (120 balls, 170 runs).
          </div>
          <div className="p-2.5 bg-slate-50 rounded border border-slate-300">
            <strong>Akash Madhwal (CSK):</strong> Benched for all of 2026 playing XI. Royals 2025
            campaign (4 matches) verified in data.
          </div>
          <div className="p-2.5 bg-slate-50 rounded border border-slate-300">
            <strong>Hrithik Shokeen &amp; Simarjeet Singh:</strong> Not in 2026 squad; registration &amp;
            auction shortlist unconfirmed until 3 Dec. Never call confirmed.
          </div>
          <div className="p-2.5 bg-slate-50 rounded border border-slate-300">
            <strong>BCCI Milestones:</strong> Revised retention list deadline is 17 November 2026.
            Auction on 16 December 2026 in Goa.
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-400 pt-3 text-[10px] font-mono text-slate-600 flex justify-between">
        <span>Prepared for Rajasthan Royals Scouting &amp; SupeRR Selector S2 Jury</span>
        <span>Verified against CSV &amp; JSON ground truth</span>
      </footer>
    </div>
  );
}
