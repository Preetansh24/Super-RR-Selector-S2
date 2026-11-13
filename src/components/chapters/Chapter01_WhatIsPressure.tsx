"use client";

import React, { useState, useMemo } from "react";
import { DashboardData } from "@/types/data";
import { formatPercent } from "@/lib/formatters";

interface Chapter01Props {
  data: DashboardData;
}

export const Chapter01_WhatIsPressure: React.FC<Chapter01Props> = ({ data }) => {
  const chase = data.example_chase?.balls || [];
  const [ballIdx, setBallIdx] = useState<number>(chase.length > 50 ? 50 : 0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  // Auto-play interval for interactive chase animation
  React.useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setBallIdx((prev) => {
        if (prev >= chase.length - 1) {
          setIsPlaying(false);
          return 0;
        }
        return prev + 1;
      });
    }, 320);
    return () => clearInterval(timer);
  }, [isPlaying, chase.length]);
  const currentBall = chase[ballIdx] || chase[0] || {
    ball_idx: 1,
    over: 1,
    PI: 0.5,
    wp: 0.5,
    pcat: "Moderate",
    runs_needed: 160,
    balls_left: 120,
    wkts_lost: 0,
    striker_name: "Striker",
    bowler_name: "Bowler",
    bat_runs: 0,
    is_wicket: false,
  };

  const weightsChase = data.pressure.weights_chase; // demand 0.3, closeness 0.3, wickets 0.2, time 0.2
  const weightsFirst = data.pressure.weights_first_innings; // demand 0.5, wickets 0.4, time 0.1, scaling 0.85
  const highCutoff = data.pressure.cutoffs.moderate_high; // 0.567

  // Timeline SVG points
  const timelinePoints = useMemo(() => {
    const width = 800;
    const height = 180;
    const step = width / (chase.length - 1);

    return chase.map((b, i) => {
      const x = Number((i * step).toFixed(2));
      const normPI = (b.PI - 0.2) / 0.55;
      const y = Number((height - normPI * (height - 30) - 15).toFixed(2));
      return { x, y, pi: b.PI, isWicket: b.is_wicket, isHigh: b.PI >= highCutoff, ball: b };
    });
  }, [chase, highCutoff]);

  const timelinePathD = useMemo(() => {
    if (timelinePoints.length === 0) return "";
    return timelinePoints.reduce((acc, pt, i) => {
      if (i === 0) return `M ${pt.x} ${pt.y}`;
      return `${acc} L ${pt.x} ${pt.y}`;
    }, "");
  }, [timelinePoints]);

  const activePoint = timelinePoints[ballIdx] || timelinePoints[0];
  const winProbPct = Math.round(currentBall.wp * 100);

  return (
    <section
      id="chapter-1"
      className="py-24 px-4 sm:px-8 max-w-7xl mx-auto"
      aria-label="Chapter 1: What is Pressure?"
    >
      {/* Premium gradient divider */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-pink-200 to-transparent mb-16" />

      <div className="mb-10">
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-pink-50 to-white border border-pink-200 text-xs font-mono font-bold tracking-widest text-[#EA1B86] uppercase shadow-sm">
          <span className="w-2 h-2 rounded-full bg-[#EA1B86] shadow-[0_0_6px_rgba(234,27,134,0.6)]" />
          Chapter 01
        </span>
        <h2 className="font-serif text-4xl sm:text-6xl font-bold text-[#0A1B3F] mt-3 leading-tight">
          What is{" "}
          <em className="italic text-[#EA1B86]">Pressure?</em>
        </h2>
        <p className="text-base sm:text-lg font-sans text-slate-600 mt-3 max-w-3xl leading-relaxed">
          Pressure is defined exclusively using pre-ball game state. No results, no retrospective
          biases, no ball outcomes leak into the definition. The results appear only in validation.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column (7 cols): Scrubbable Replay of Real Chase */}
        <div className="lg:col-span-7 p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-md hover:shadow-xl transition-all duration-300 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <span className="text-xs font-mono text-[#EA1B86] uppercase font-bold tracking-wide">
                Interactive Replay • Real 120-Ball Chase
              </span>
              <h3 className="font-serif text-xl font-bold text-[#0A1B3F] mt-0.5">
                Ball {currentBall.ball_idx} of 120 (Over {currentBall.over})
              </h3>
            </div>
            <div className="text-right font-mono">
              <span className="text-xs text-slate-400 block font-sans">Striker vs Bowler</span>
              <span className="text-xs text-[#0A1B3F] font-bold">
                {currentBall.striker_name} vs {currentBall.bowler_name}
              </span>
            </div>
          </div>

          {/* Telemetry Display */}
          <div className="grid grid-cols-4 gap-3 text-center font-mono">
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 shadow-xs">
              <div className="text-[10px] text-slate-500 uppercase font-semibold">Runs Needed</div>
              <div className="text-xl sm:text-2xl font-bold text-[#0A1B3F] mt-0.5">
                {Math.round(currentBall.runs_needed)}
              </div>
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 shadow-xs">
              <div className="text-[10px] text-slate-500 uppercase font-semibold">Balls Left</div>
              <div className="text-xl sm:text-2xl font-bold text-[#0A1B3F] mt-0.5">
                {currentBall.balls_left}
              </div>
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 shadow-xs">
              <div className="text-[10px] text-slate-500 uppercase font-semibold">Wickets Lost</div>
              <div className="text-xl sm:text-2xl font-bold text-[#0A1B3F] mt-0.5">
                {currentBall.wkts_lost} / 10
              </div>
            </div>
            <div
              className={`p-3.5 rounded-2xl border transition-colors shadow-xs ${
                currentBall.PI >= highCutoff
                  ? "bg-pink-50 border-pink-200 text-[#EA1B86]"
                  : "bg-slate-50 border-slate-200/80 text-[#0A1B3F]"
              }`}
            >
              <div className="text-[10px] uppercase font-semibold opacity-75">Pressure Index</div>
              <div className="text-xl sm:text-2xl font-black mt-0.5">
                {currentBall.PI.toFixed(3)}
              </div>
            </div>
          </div>

          {/* Win Probability Breathing Ring & Status */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="relative w-14 h-14 flex items-center justify-center">
                <svg className="w-full h-full -rotate-90">
                  <circle
                    cx="28"
                    cy="28"
                    r="24"
                    fill="none"
                    stroke="#E2E8F0"
                    strokeWidth="4"
                  />
                  <circle
                    cx="28"
                    cy="28"
                    r="24"
                    fill="none"
                    stroke={currentBall.PI >= highCutoff ? "#EA1B86" : "#00B4D8"}
                    strokeWidth="4"
                    strokeDasharray="150"
                    strokeDashoffset={150 - (150 * winProbPct) / 100}
                    strokeLinecap="round"
                    className="transition-all duration-300"
                  />
                </svg>
                <span className="absolute font-mono font-black text-xs text-[#0A1B3F]">
                  {winProbPct}%
                </span>
              </div>
              <div>
                <span className="text-xs font-mono font-bold text-slate-500 uppercase">
                  Chaser Win Probability
                </span>
                <div className="text-sm font-sans font-semibold text-[#0A1B3F]">
                  {winProbPct >= 50
                    ? `Chaser Ahead by ${winProbPct - 50}%`
                    : `Defending Team Favored (${100 - winProbPct}%)`}
                </div>
              </div>
            </div>

            <div className="text-right font-mono">
              <span
                className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${
                  currentBall.pcat === "High"
                    ? "bg-pink-100 text-[#EA1B86] border border-pink-200"
                    : currentBall.pcat === "Moderate"
                    ? "bg-amber-100 text-amber-800 border border-amber-200"
                    : "bg-teal-100 text-teal-800 border border-teal-200"
                }`}
              >
                {currentBall.pcat} Pressure
              </span>
            </div>
          </div>

          {/* Replay Scrubbing Timeline Canvas */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs font-mono text-slate-500">
              <span>Over 1 (Ball 1)</span>
              <span className="text-[#EA1B86] font-semibold">
                Threshold: High Pressure (PI &ge; 0.567)
              </span>
              <span>Over 20 (Ball 120)</span>
            </div>

            <div className="relative w-full h-44 bg-slate-50 rounded-2xl border border-slate-200 overflow-hidden p-2">
              <svg viewBox="0 0 800 180" className="w-full h-full overflow-visible">
                {/* High Pressure Cutoff Line */}
                <line
                  x1="0"
                  y1={180 - ((highCutoff - 0.2) / 0.55) * 150 - 15}
                  x2="800"
                  y2={180 - ((highCutoff - 0.2) / 0.55) * 150 - 15}
                  stroke="#EA1B86"
                  strokeWidth="1.5"
                  strokeDasharray="4,4"
                  opacity="0.6"
                />

                {/* Pressure Index Waveform Path */}
                <path
                  d={timelinePathD}
                  fill="none"
                  stroke="#CBD5E1"
                  strokeWidth="2"
                  strokeLinecap="round"
                />

                {/* Data Points */}
                {timelinePoints.map((pt, i) => (
                  <circle
                    key={i}
                    cx={pt.x}
                    cy={pt.y}
                    r={pt.isWicket ? 4 : 2}
                    fill={pt.isWicket ? "#EA1B86" : pt.isHigh ? "#EA1B86" : "#94A3B8"}
                    stroke={pt.isWicket ? "#FFFFFF" : "none"}
                    strokeWidth={pt.isWicket ? 1.5 : 0}
                  />
                ))}

                {/* Playhead Vertical Line */}
                <line
                  x1={activePoint.x}
                  y1="0"
                  x2={activePoint.x}
                  y2="180"
                  stroke="#0A1B3F"
                  strokeWidth="2"
                />

                {/* Playhead Outer Pulse Halo */}
                <circle
                  cx={activePoint.x}
                  cy={activePoint.y}
                  r="14"
                  fill="none"
                  stroke="#EA1B86"
                  strokeWidth="1.5"
                  opacity="0.4"
                  className="animate-ping"
                />

                {/* Playhead Dot */}
                <circle
                  cx={activePoint.x}
                  cy={activePoint.y}
                  r="7"
                  fill="#EA1B86"
                  stroke="#FFFFFF"
                  strokeWidth="2.5"
                  className="shadow-lg"
                />
              </svg>
            </div>

            {/* Controls: Play/Pause button + Scrubber Range Input */}
            <div className="pt-2 flex items-center gap-3">
              <button
                type="button"
                onClick={() => setIsPlaying(!isPlaying)}
                className={`px-4 py-2 rounded-xl font-mono text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-sm ${
                  isPlaying
                    ? "bg-[#0A1B3F] text-white shadow-md shadow-blue-900/30"
                    : "bg-gradient-to-r from-[#EA1B86] to-[#D01473] text-white shadow-md shadow-pink-500/20 hover:brightness-105"
                }`}
                title={isPlaying ? "Pause playback" : "Auto-replay the 120-ball chase"}
              >
                <span>{isPlaying ? "⏸ Pause" : "▶ Play Chase"}</span>
              </button>

              <input
                type="range"
                min="0"
                max={chase.length - 1}
                value={ballIdx}
                onChange={(e) => {
                  setBallIdx(Number(e.target.value));
                  if (isPlaying) setIsPlaying(false);
                }}
                className="w-full accent-[#EA1B86] cursor-pointer"
                aria-label="Chase ball scrubber"
              />
            </div>
          </div>
        </div>

        {/* Right Column (5 cols): Typographic Explainer of 5 Components */}
        <div className="lg:col-span-5 p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-md hover:shadow-xl transition-all duration-300 space-y-6">
          <div>
            <span className="text-xs font-mono text-[#00B4D8] uppercase font-bold tracking-wide">
              Analytical Formulation
            </span>
            <h3 className="font-serif text-2xl font-bold text-[#0A1B3F] mt-1">
              Five Pre-Ball Components
            </h3>
            <p className="text-xs font-sans text-slate-500 mt-1 leading-relaxed">
              Every delivery is scored prior to release by combining four real-time leverage
              forces, scaled in first innings.
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs font-mono mb-1">
                <span className="text-[#0A1B3F] font-bold">1. Demand (Required Run Rate)</span>
                <span className="text-[#EA1B86] font-black">
                  {formatPercent(weightsChase.demand)}
                </span>
              </div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div
                  className="bg-[#EA1B86] h-full rounded-full"
                  style={{ width: `${weightsChase.demand * 100}%` }}
                />
              </div>
              <p className="text-[11px] font-sans text-slate-500 mt-1">
                Ratio of runs needed to balls left normalized against T20 par.
              </p>
            </div>

            <div>
              <div className="flex justify-between text-xs font-mono mb-1">
                <span className="text-[#0A1B3F] font-bold">2. Closeness (Parity)</span>
                <span className="text-[#00B4D8] font-black">
                  {formatPercent(weightsChase.closeness)}
                </span>
              </div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div
                  className="bg-[#00B4D8] h-full rounded-full"
                  style={{ width: `${weightsChase.closeness * 100}%` }}
                />
              </div>
              <p className="text-[11px] font-sans text-slate-500 mt-1">
                Proximity to 50% win probability (1 - 2|wp - 0.5|).
              </p>
            </div>

            <div>
              <div className="flex justify-between text-xs font-mono mb-1">
                <span className="text-[#0A1B3F] font-bold">3. Wickets Lost (Exposure)</span>
                <span className="text-amber-600 font-black">
                  {formatPercent(weightsChase.wickets)}
                </span>
              </div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div
                  className="bg-amber-500 h-full rounded-full"
                  style={{ width: `${weightsChase.wickets * 100}%` }}
                />
              </div>
              <p className="text-[11px] font-sans text-slate-500 mt-1">
                Batter depth remaining; early collapses spike leverage.
              </p>
            </div>

            <div>
              <div className="flex justify-between text-xs font-mono mb-1">
                <span className="text-[#0A1B3F] font-bold">4. Time Decay (Balls Left)</span>
                <span className="text-slate-700 font-black">
                  {formatPercent(weightsChase.time)}
                </span>
              </div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div
                  className="bg-slate-700 h-full rounded-full"
                  style={{ width: `${weightsChase.time * 100}%` }}
                />
              </div>
              <p className="text-[11px] font-sans text-slate-500 mt-1">
                Finite horizon effect as death overs (17–20) arrive.
              </p>
            </div>

            <div className="pt-3 border-t border-slate-100">
              <div className="flex justify-between text-xs font-mono text-slate-600">
                <span className="font-bold">5. 1st-Innings Scaling:</span>
                <span className="font-bold text-[#0A1B3F]">
                  {weightsFirst.scaling}x multiplier
                </span>
              </div>
              <p className="text-[11px] font-sans text-slate-500 mt-1">
                First innings lacks a fixed target; pressure is damped by 15% to reflect unanchored chase uncertainty.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
