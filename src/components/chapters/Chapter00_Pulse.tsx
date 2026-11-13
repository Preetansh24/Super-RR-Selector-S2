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
      {/* Radial gradient background overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(234,27,134,0.04) 0%, transparent 70%), radial-gradient(ellipse 60% 40% at 100% 100%, rgba(10,27,63,0.04) 0%, transparent 60%)",
        }}
      />

      {/* Large semi-transparent RR watermark */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden"
        aria-hidden="true"
      >
        <span
          className="font-serif font-black text-[#0A1B3F] animate-spin-slow"
          style={{
            fontSize: "25vw",
            color: "rgba(10,27,63,0.03)",
            lineHeight: 1,
            userSelect: "none",
          }}
        >
          RR
        </span>
      </div>

      {/* Background Animated Heartbeat / ECG Trace */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center" style={{ opacity: 0.35 }}>
        <svg
          viewBox="0 0 1200 280"
          className="w-full h-80 stroke-[#EA1B86] overflow-visible"
          preserveAspectRatio="none"
        >
          <defs>
            <filter id="ecg-glow">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <path
            d={svgPathD}
            fill="none"
            stroke="#EA1B86"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="animate-draw-line"
            strokeDasharray="1000"
            strokeDashoffset="0"
            filter="url(#ecg-glow)"
          />
          {ecgPoints
            .filter((p) => p.isWicket)
            .map((p, idx) => (
              <g key={idx} filter="url(#ecg-glow)">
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
        <div
          className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-pink-300 text-slate-800 text-xs font-mono uppercase tracking-widest shadow-md"
          style={{
            background: "linear-gradient(135deg, #FDF2F8 0%, #FFFFFF 100%)",
          }}
        >
          <span className="relative flex items-center justify-center">
            {/* Glow ring */}
            <span
              className="absolute w-5 h-5 rounded-full"
              style={{
                background: "rgba(234,27,134,0.2)",
                animation: "pulse-glow 2s ease-in-out infinite",
              }}
            />
            <span className="w-2.5 h-2.5 rounded-full bg-[#EA1B86] animate-pulse relative z-10" />
          </span>
          <span className="text-[#EA1B86] font-bold">RAJASTHAN ROYALS</span>
          <span className="text-slate-300">•</span>
          <span className="text-slate-600 font-medium">SupeRR Selector Season 2 • Round 1</span>
        </div>
      </div>

      {/* Hero Typography & One-Line Thesis */}
      <div className="my-auto py-10 z-10 max-w-4xl">
        <h1
          className="font-serif text-6xl sm:text-8xl lg:text-[7vw] font-black text-[#0A1B3F] tracking-tight leading-[0.93] animate-slide-up"
        >
          WHO HOLDS THEIR <br />
          <span
            className="italic font-light tracking-normal"
            style={{
              background: "linear-gradient(135deg, #EA1B86 0%, #D01473 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              filter: "drop-shadow(0 2px 8px rgba(234,27,134,0.25))",
            }}
          >
            NERVE?
          </span>
        </h1>

        <p
          className="mt-8 text-xl sm:text-2xl font-serif italic text-slate-700 leading-relaxed max-w-3xl border-l-[5px] pl-5 py-2 bg-white/60 backdrop-blur-xs rounded-r-2xl animate-fade-in"
          style={{
            borderLeftColor: "#EA1B86",
            boxShadow: "0 4px 24px -4px rgba(234,27,134,0.1), inset 4px 0 0 rgba(234,27,134,0.08)",
            animationDelay: "0.2s",
          }}
        >
          &ldquo;Pressure is measurable; pressure-specific skill is faint; here is who still
          stands out once you correct for luck, context and small samples.&rdquo;
        </p>

        <p
          className="mt-4 text-sm sm:text-base font-sans text-slate-600 max-w-2xl leading-relaxed animate-fade-in"
          style={{ animationDelay: "0.35s" }}
        >
          An empirical investigation across 8 seasons of T20 cricket, calibrated with pre-ball
          in-match leverage, empirical-Bayes shrinkage, and a real-world IPL 2027 retention audit.
        </p>
      </div>

      {/* Bottom Three Counted-up Facts & Scroll Cue */}
      <div className="z-10 pt-6 flex flex-col md:flex-row items-start md:items-end justify-between gap-6 border-t border-slate-200">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 w-full md:w-auto">
          {/* Fact 1 — Matches */}
          <div
            className="stat-card p-5 animate-slide-up"
            style={{ animationDelay: "0.1s" }}
          >
            {/* Colored top strip already via .stat-card::before */}
            <div className="flex items-start justify-between">
              <div>
                <div className="text-3xl sm:text-4xl font-mono font-black text-[#0A1B3F]">
                  {formatNumber(matches)}
                </div>
                <div className="text-xs font-mono uppercase tracking-wider text-slate-500 font-semibold mt-1">
                  Matches Analyzed
                </div>
                <div className="text-[11px] text-slate-400 mt-0.5">8 T20 Seasons (2022–2026)</div>
              </div>
              {/* Icon */}
              <div className="mt-1 ml-3 flex-shrink-0">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="text-[#EA1B86] opacity-70">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M12 7v5l3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
          </div>

          {/* Fact 2 — Deliveries */}
          <div
            className="stat-card p-5 animate-slide-up"
            style={{ animationDelay: "0.2s" }}
          >
            <div className="flex items-start justify-between">
              <div>
                <div className="text-3xl sm:text-4xl font-mono font-black text-[#0A1B3F]">
                  {formatNumber(deliveries)}
                </div>
                <div className="text-xs font-mono uppercase tracking-wider text-slate-500 font-semibold mt-1">
                  Ball-by-Ball Records
                </div>
                <div className="text-[11px] text-slate-400 mt-0.5">195,219 Valid Deliveries</div>
              </div>
              {/* Icon */}
              <div className="mt-1 ml-3 flex-shrink-0">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="text-[#0A1B3F] opacity-60">
                  <ellipse cx="12" cy="12" rx="4" ry="11" stroke="currentColor" strokeWidth="1.5" />
                  <ellipse cx="12" cy="12" rx="11" ry="4" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </div>
            </div>
          </div>

          {/* Fact 3 — High Pressure */}
          <div
            className="stat-card p-5 animate-slide-up"
            style={{
              animationDelay: "0.3s",
              // Override the pink top strip to make it even more prominent
            }}
          >
            <div className="flex items-start justify-between">
              <div>
                <div className="text-3xl sm:text-4xl font-mono font-black text-[#EA1B86]">
                  {formatPercent(highShare)}
                </div>
                <div className="text-xs font-mono uppercase tracking-wider text-pink-700 font-semibold mt-1">
                  High-Pressure Balls
                </div>
                <div className="text-[11px] text-pink-500 mt-0.5">39,044 Crucible Moments</div>
              </div>
              {/* Icon */}
              <div className="mt-1 ml-3 flex-shrink-0">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="text-[#EA1B86] opacity-70">
                  <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Cue — premium animated chevron pill */}
        <div className="flex items-center gap-2.5 text-xs font-mono text-slate-500 font-semibold bg-white px-4 py-2.5 rounded-full border border-slate-200 shadow-md glow-blue animate-float">
          <span>Scroll to feel the pressure</span>
          <span className="flex flex-col items-center gap-0.5 text-[#EA1B86]">
            <svg
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ animation: "float 1.2s ease-in-out infinite alternate" }}
            >
              <polyline points="2 4 6 8 10 4" />
            </svg>
            <svg
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ animation: "float 1.2s ease-in-out 0.3s infinite alternate", opacity: 0.5 }}
            >
              <polyline points="2 4 6 8 10 4" />
            </svg>
          </span>
        </div>
      </div>
    </section>
  );
};
