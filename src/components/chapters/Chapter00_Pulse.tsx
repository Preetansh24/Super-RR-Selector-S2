"use client";

import React, { useMemo } from "react";
import { DashboardData } from "@/types/data";
import { formatNumber, formatPercent } from "@/lib/formatters";

interface Chapter00Props {
  data: DashboardData;
}

export const Chapter00_Pulse: React.FC<Chapter00Props> = ({ data }) => {
  const meta = data.meta;
  const deliveries = meta.data_scope.deliveries; // 200,999
  const matches = meta.data_scope.matches_total; // 883
  const highShare = data.pressure.high_share_by_competition.IPL; // ~20.1%

  // Extract first 60 balls of chase for the heroic animated ECG backdrop
  const ecgPoints = useMemo(() => {
    const balls = data.example_chase?.balls || [];
    const chase = balls.slice(0, 60);
    const width = 1200;
    const height = 280;
    const step = chase.length > 1 ? width / (chase.length - 1) : width;

    return chase.map((ball, i) => {
      const x = Number((i * step).toFixed(2));
      // Map PI (0.2 - 0.7) to y coordinates
      const normPI = (ball.PI - 0.2) / 0.55;
      const y = Number((height - normPI * (height - 40) - 20).toFixed(2));
      return { x, y, pi: ball.PI, isWicket: ball.is_wicket };
    });
  }, [data.example_chase]);

  const svgPathD = useMemo(() => {
    if (ecgPoints.length === 0) return "";
    return ecgPoints.reduce((acc, pt, i) => {
      if (i === 0) return `M ${pt.x} ${pt.y}`;
      return `${acc} L ${pt.x} ${pt.y}`;
    }, "");
  }, [ecgPoints]);

  return (
    <section
      id="chapter-0"
      className="relative min-h-[92vh] flex flex-col justify-between pt-28 pb-16 px-4 sm:px-8 max-w-7xl mx-auto overflow-hidden"
      aria-label="Chapter 0: The Pulse - Who Holds Their Nerve?"
    >
      {/* Background Animated Heartbeat / ECG Trace */}
      <div className="absolute inset-0 pointer-events-none opacity-20 flex items-center justify-center">
        <svg
          viewBox="0 0 1200 280"
          className="w-full h-80 stroke-[#EA1B86] overflow-visible"
          preserveAspectRatio="none"
        >
          <path
            d={svgPathD}
            fill="none"
            stroke="#EA1B86"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {ecgPoints
            .filter((p) => p.isWicket)
            .map((p, idx) => (
              <g key={idx}>
                <circle cx={p.x} cy={p.y} r="5.5" fill="#EA1B86" />
                <line
                  x1={p.x}
                  y1={p.y - 14}
                  x2={p.x}
                  y2={p.y + 14}
                  stroke="#EA1B86"
                  strokeWidth="2"
                />
              </g>
            ))}
        </svg>
      </div>

      {/* Top Tagline Badge */}
      <div className="z-10">
        <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-pink-200 bg-white/95 text-slate-800 text-xs font-mono uppercase tracking-widest shadow-sm">
          <span className="w-2.5 h-2.5 rounded-full bg-[#EA1B86] animate-pulse" />
          <span className="text-[#EA1B86] font-bold">RAJASTHAN ROYALS</span>
          <span className="text-slate-300">•</span>
          <span className="text-slate-600 font-medium">SupeRR Selector Season 2 • Round 1</span>
        </div>
      </div>

      {/* Hero Typography & One-Line Thesis */}
      <div className="my-auto py-10 z-10 max-w-4xl">
        <h1 className="font-serif text-5xl sm:text-7xl lg:text-8xl font-black text-[#0A1B3F] tracking-tight leading-[0.93]">
          WHO HOLDS THEIR <br />
          <span className="italic font-light text-[#EA1B86] tracking-normal drop-shadow-sm">
            NERVE?
          </span>
        </h1>

        <p className="mt-8 text-xl sm:text-2xl font-serif italic text-slate-700 leading-relaxed max-w-3xl border-l-4 border-[#EA1B86] pl-5 py-1 bg-white/60 backdrop-blur-xs rounded-r-2xl">
          &ldquo;Pressure is measurable; pressure-specific skill is faint; here is who still
          stands out once you correct for luck, context and small samples.&rdquo;
        </p>

        <p className="mt-4 text-sm sm:text-base font-sans text-slate-600 max-w-2xl leading-relaxed">
          An empirical investigation across 8 seasons of T20 cricket, calibrated with pre-ball
          in-match leverage, empirical-Bayes shrinkage, and a real-world IPL 2027 retention audit.
        </p>
      </div>

      {/* Bottom Three Counted-up Facts & Scroll Cue */}
      <div className="z-10 pt-6 flex flex-col md:flex-row items-start md:items-end justify-between gap-6 border-t border-slate-200">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 w-full md:w-auto">
          {/* Fact 1 */}
          <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-sm hover:shadow-md transition-shadow">
            <div className="text-3xl sm:text-4xl font-mono font-black text-[#0A1B3F]">
              {formatNumber(matches)}
            </div>
            <div className="text-xs font-mono uppercase tracking-wider text-slate-500 font-semibold mt-1">
              Matches Analyzed
            </div>
            <div className="text-[11px] text-slate-400 mt-0.5">8 T20 Seasons (2022–2026)</div>
          </div>

          {/* Fact 2 */}
          <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-sm hover:shadow-md transition-shadow">
            <div className="text-3xl sm:text-4xl font-mono font-black text-[#0A1B3F]">
              {formatNumber(deliveries)}
            </div>
            <div className="text-xs font-mono uppercase tracking-wider text-slate-500 font-semibold mt-1">
              Ball-by-Ball Records
            </div>
            <div className="text-[11px] text-slate-400 mt-0.5">195,219 Valid Deliveries</div>
          </div>

          {/* Fact 3 */}
          <div className="p-5 rounded-2xl bg-white border border-pink-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="text-3xl sm:text-4xl font-mono font-black text-[#EA1B86]">
              {formatPercent(highShare)}
            </div>
            <div className="text-xs font-mono uppercase tracking-wider text-pink-700 font-semibold mt-1">
              High-Pressure Balls
            </div>
            <div className="text-[11px] text-pink-500 mt-0.5">39,044 Crucible Moments</div>
          </div>
        </div>

        {/* Scroll Cue */}
        <div className="flex items-center gap-2 text-xs font-mono text-slate-500 font-semibold bg-white px-4 py-2 rounded-full border border-slate-200 shadow-sm">
          <span>Scroll to feel the pressure</span>
          <span className="text-[#EA1B86] font-bold animate-bounce">↓</span>
        </div>
      </div>
    </section>
  );
};
