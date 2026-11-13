"use client";

import React from "react";
import { DashboardData } from "@/types/data";

interface Chapter11Props {
  data: DashboardData;
}

export const Chapter11_Limits: React.FC<Chapter11Props> = ({ data }) => {
  const handleDownload = (filename: string) => {
    const a = document.createElement("a");
    a.href = `/data/${filename}`;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <section
      id="chapter-11"
      className="py-24 px-4 sm:px-8 max-w-7xl mx-auto border-t border-slate-200"
      aria-label="Chapter 11: Limits, Trust & Reproducibility"
    >
      <div className="mb-10">
        <span className="text-xs font-mono font-bold tracking-widest text-[#EA1B86] uppercase">
          Chapter 11
        </span>
        <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#0A1B3F] mt-1">
          Limits, Trust &amp; Reproducibility
        </h2>
        <p className="text-base sm:text-lg font-sans text-slate-600 mt-2 max-w-3xl">
          True rigor means stating what we cannot know. We explicitly document every blind spot,
          data boundary, and verification step required before any auction paddle is raised.
        </p>
      </div>

      {/* Six Explicit Limitations */}
      <div className="p-6 rounded-2xl border border-slate-200 bg-white shadow-[0_4px_25px_rgba(10,27,63,0.06)] mb-12">
        <h3 className="font-serif text-xl font-bold text-[#0A1B3F] mb-6">
          Explicit Model &amp; Data Limitations
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-xs font-sans">
          <div className="p-4 rounded-xl bg-slate-50/80 border border-slate-200">
            <div className="font-mono text-amber-600 font-bold mb-1">01 • Small Pressure Samples</div>
            <p className="text-slate-600 leading-relaxed">
              Emerging players have faced or bowled only 24 to 82 pressure deliveries. Even with empirical
              shrinkage, confidence intervals remain wide (e.g. Mukul Choudhary CI spans [-0.052, +0.109]).
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50/80 border border-slate-200">
            <div className="font-mono text-amber-600 font-bold mb-1">02 • Imputed Extras Recalibration</div>
            <p className="text-slate-600 leading-relaxed">
              Leg-byes (1.26 runs) and byes (1.95 runs) are imputed to assign defensive credit fairly,
              which slightly approximates true ball-tracking paths.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50/80 border border-slate-200">
            <div className="font-mono text-amber-600 font-bold mb-1">03 • Opposition Quality Variance</div>
            <p className="text-slate-600 leading-relaxed">
              Players from A-team events (Asia Cup Rising Stars) faced Associate attacks without a formal
              opponent-strength rating adjustment. Net trials are mandatory.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50/80 border border-slate-200">
            <div className="font-mono text-amber-600 font-bold mb-1">04 • Demographic Blindspots</div>
            <p className="text-slate-600 leading-relaxed">
              Age, nationality, overseas status, historical caps before 2022, and player salaries are
              absent from the dataset. Scouts must verify BCCI registration records independently.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50/80 border border-slate-200">
            <div className="font-mono text-amber-600 font-bold mb-1">05 • Small Pool Top-10 Bar</div>
            <p className="text-slate-600 leading-relaxed">
              The eligible emerging batter pool contains only 19 players; ranks 9 and 10 have negative or
              zero scores and merely fill the list to meet competition requirements.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50/80 border border-slate-200">
            <div className="font-mono text-amber-600 font-bold mb-1">06 • Retention Volatility</div>
            <p className="text-slate-600 leading-relaxed">
              The revised BCCI retention list deadline is 17 November 2026. All availability estimates
              must be refreshed once official franchise release sheets are submitted.
            </p>
          </div>
        </div>
      </div>

      {/* Reproducibility & Downloads */}
      <div className="p-6 rounded-2xl border border-slate-200 bg-gradient-to-r from-blue-50/70 via-white to-pink-50/70 shadow-[0_4px_25px_rgba(10,27,63,0.06)] mb-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <h3 className="font-serif text-xl font-bold text-[#0A1B3F]">
            Reproduce All Numbers
          </h3>
          <p className="text-xs font-sans text-slate-600 mt-1 max-w-xl leading-relaxed">
            Every chart, ribbon, and metric on this site is generated from two static JSON files.
            Download the raw analysis output and the retention audit to inspect all parameters.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => handleDownload("dashboard_data.json")}
            className="px-4 py-2.5 rounded-xl border border-cyan-200 bg-white hover:bg-cyan-50 text-[#00B4D8] font-mono text-xs font-bold cursor-pointer transition-all shadow-sm flex items-center gap-2 active:scale-95"
          >
            <span>↓ dashboard_data.json</span>
          </button>
          <button
            onClick={() => handleDownload("retention_audit.json")}
            className="px-4 py-2.5 rounded-xl border border-pink-200 bg-white hover:bg-pink-50 text-[#EA1B86] font-mono text-xs font-bold cursor-pointer transition-all shadow-sm flex items-center gap-2 active:scale-95"
          >
            <span>↓ retention_audit.json</span>
          </button>
        </div>
      </div>

      {/* Official Submission Footer */}
      <footer className="pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-mono text-slate-500">
        <div>
          <div className="text-slate-700 font-semibold">
            Prepared for Rajasthan Royals Scouting &amp; the SupeRR Selector Season 2 Jury
          </div>
          <div className="text-[11px] mt-0.5 text-slate-500">
            Lead Analytics &amp; Editorial Engineering
          </div>
        </div>

        <div className="text-right text-[11px]">
          <div>Scope: 883 Matches • 200,999 Deliveries • 8 Seasons (2022–2026)</div>
          <div className="text-slate-400">Built with Next.js static export • Zero API dependencies</div>
        </div>
      </footer>
    </section>
  );
};
