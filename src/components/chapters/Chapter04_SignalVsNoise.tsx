"use client";

import React, { useState, useMemo } from "react";
import { DashboardData } from "@/types/data";
import { formatScore, formatDecimals } from "@/lib/formatters";

interface Chapter04Props {
  data: DashboardData;
}

export const Chapter04_SignalVsNoise: React.FC<Chapter04Props> = ({ data }) => {
  const [shrinkageWeight, setShrinkageWeight] = useState<number>(1.0); // 0 = raw, 1 = fully shrunk
  const [selectedRole, setSelectedRole] = useState<"batters" | "bowlers">("batters");
  const [hoveredDot, setHoveredDot] = useState<any | null>(null);
  const [isShrinkAnimating, setIsShrinkAnimating] = useState<boolean>(false);

  // Auto-animate shrinkage collapse back and forth
  React.useEffect(() => {
    if (!isShrinkAnimating) return;
    let step = 0.04;
    let current = shrinkageWeight;
    const interval = setInterval(() => {
      current += step;
      if (current >= 1) {
        current = 1;
        step = -0.04;
      } else if (current <= 0) {
        current = 0;
        step = 0.04;
      }
      setShrinkageWeight(Number(current.toFixed(2)));
    }, 50);
    return () => clearInterval(interval);
  }, [isShrinkAnimating]);

  const fullPool =
    selectedRole === "batters"
      ? data.emerging.batters_full_pool
      : data.emerging.bowlers_full_pool;

  const splitHalfBat = data.models.split_half.bat;
  const splitHalfBowl = data.models.split_half.bowl;
  const wp2 = data.models.win_prob.wp2;
  const calDeciles = data.models.win_prob_calibration_deciles_pred_obs;

  // Chart dimensions for shrinkage scatter
  const chartW = 760;
  const chartH = 340;
  const padding = { top: 35, right: 35, bottom: 45, left: 60 };

  // Y domain: -0.25 to +0.35 gives 2.5x more vertical spread and prevents clumping
  const yMin = -0.25;
  const yMax = +0.35;

  const getYPos = (val: number) => {
    const clamped = Math.max(yMin, Math.min(yMax, val));
    return Number(
      (
        padding.top +
        ((yMax - clamped) / (yMax - yMin)) * (chartH - padding.top - padding.bottom)
      ).toFixed(2)
    );
  };

  const getXPos = (balls: number) => {
    return Number(
      (
        padding.left +
        ((balls - 20) / (100 - 20)) * (chartW - padding.left - padding.right)
      ).toFixed(2)
    );
  };

  // Scatter points: X = pressure balls, Y = interpolated between raw and shrunk
  const dots = useMemo(() => {
    return fullPool.map((p) => {
      const raw =
        selectedRole === "batters"
          ? (p as any).raw_runs_above_exp_per_ball
          : (p as any).raw_runs_saved_per_ball;
      const shrunk =
        selectedRole === "batters"
          ? (p as any).shrunk_runs_above_exp_per_ball
          : (p as any).shrunk_runs_saved_per_ball;

      // Linear interpolation between raw and shrunk using JSON values only
      const yVal = raw + shrinkageWeight * (shrunk - raw);

      const x = getXPos(p.hp_balls);
      const y = getYPos(yVal);

      return {
        name: p.name,
        hp_balls: p.hp_balls,
        raw,
        shrunk,
        currentY: yVal,
        x,
        y,
        score: p.score,
        tier: p.tier,
      };
    });
  }, [fullPool, selectedRole, shrinkageWeight, chartW, chartH, padding]);

  // Compute non-overlapping display labels:
  // Sort dots by balls and score, pick anchor points that are at least 55px apart horizontally
  const labeledDots = useMemo(() => {
    const sorted = [...dots].sort((a, b) => b.currentY - a.currentY);
    const placed: { name: string; x: number; y: number; textY: number; anchor: "start" | "end" | "middle" }[] = [];

    // Always include top 1 and top 2 if spaced
    for (const d of sorted) {
      // Check distance to existing placed labels
      const tooClose = placed.some(
        (p) => Math.abs(p.x - d.x) < 55 && Math.abs(p.y - d.y) < 26
      );

      if (!tooClose && placed.length < 5) {
        // Place label above if y is lower half, or below if y is upper half
        const placeAbove = d.y > chartH / 2;
        placed.push({
          name: d.name,
          x: d.x,
          y: d.y,
          textY: placeAbove ? d.y - 10 : d.y + 16,
          anchor: d.x > chartW - 100 ? "end" : d.x < 100 ? "start" : "middle",
        });
      }
    }
    return placed;
  }, [dots, chartW, chartH]);

  // Calibration curve path
  const calSvgD = useMemo(() => {
    const size = 160;
    return calDeciles.reduce((acc, [pred, obs], i) => {
      const x = Number((pred * size).toFixed(2));
      const y = Number((size - obs * size).toFixed(2));
      return i === 0 ? `M ${x} ${y}` : `${acc} L ${x} ${y}`;
    }, "");
  }, [calDeciles]);

  const zeroY = getYPos(0);

  return (
    <section
      id="chapter-4"
      className="py-24 px-4 sm:px-8 max-w-7xl mx-auto"
      aria-label="Chapter 4: Signal vs Noise (Shrinkage & Reliability)"
    >
      {/* Premium gradient divider */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-pink-200 to-transparent mb-16" />

      <div className="mb-10">
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-pink-50 to-white border border-pink-200 text-xs font-mono font-bold tracking-widest text-[#EA1B86] uppercase shadow-sm">
          <span className="w-2 h-2 rounded-full bg-[#EA1B86] shadow-[0_0_6px_rgba(234,27,134,0.6)]" />
          Chapter 04
        </span>
        <h2 className="font-serif text-4xl sm:text-6xl font-bold text-[#0A1B3F] mt-3 leading-tight">
          Pressure-Specific Skill is{" "}
          <em className="italic text-[#EA1B86]">Faint,</em> and We Say So.
        </h2>
        <p className="text-base sm:text-lg font-sans text-slate-600 mt-3 max-w-3xl leading-relaxed">
          A 25-ball hero does not beat a 75-ball steady performer. Empirical-Bayes shrinkage
          pulls small samples back toward the replacement mean so pure flukes do not top the rankings.
        </p>
      </div>

      {/* Physics Shrinkage Simulator */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-md hover:shadow-xl transition-all duration-300 mb-12">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-100 pb-4 mb-5">
          <div>
            <h3 className="font-serif text-2xl font-bold text-[#0A1B3F]">
              Shrinkage in Action: Pulling Noise Toward the Mean
            </h3>
            <p className="text-xs font-sans text-slate-500 mt-1">
              Drag the slider to watch empirical Bayes collapse small-sample extremes into honest talent estimates. Hover on any point to inspect.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setSelectedRole("batters");
                setHoveredDot(null);
              }}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer ${
                selectedRole === "batters"
                  ? "bg-[#EA1B86] text-white shadow-sm"
                  : "bg-slate-100 text-slate-600 hover:text-slate-900"
              }`}
            >
              Batters Pool ({data.emerging.batters_full_pool.length})
            </button>
            <button
              onClick={() => {
                setSelectedRole("bowlers");
                setHoveredDot(null);
              }}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer ${
                selectedRole === "bowlers"
                  ? "bg-[#0A1B3F] text-white shadow-sm"
                  : "bg-slate-100 text-slate-600 hover:text-slate-900"
              }`}
            >
              Bowlers Pool ({data.emerging.bowlers_full_pool.length})
            </button>
          </div>
        </div>

        {/* Slider & Inspector Bar */}
        <div className="py-2 space-y-3">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-slate-500 font-semibold">
              0% Raw Observed (High Noise)
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsShrinkAnimating(!isShrinkAnimating)}
                className={`px-3 py-1 rounded-lg text-[11px] font-bold font-mono transition-all cursor-pointer shadow-xs ${
                  isShrinkAnimating
                    ? "bg-[#0A1B3F] text-white shadow-sm"
                    : "bg-pink-100 text-[#EA1B86] hover:bg-pink-200"
                }`}
                title={isShrinkAnimating ? "Pause simulation" : "Auto-animate shrinkage collapse"}
              >
                {isShrinkAnimating ? "⏸ Stop Animation" : "⚡ Auto-Animate Collapse"}
              </button>
              <span className="text-[#EA1B86] font-black">
                Shrinkage: {Math.round(shrinkageWeight * 100)}%
              </span>
            </div>
            <span className="text-[#00B4D8] font-bold">
              100% Shrunk (True Signal)
            </span>
          </div>
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={shrinkageWeight}
            onChange={(e) => {
              setShrinkageWeight(Number(e.target.value));
              if (isShrinkAnimating) setIsShrinkAnimating(false);
            }}
            className="w-full accent-[#EA1B86] cursor-pointer"
            aria-label="Empirical Bayes shrinkage trust slider"
          />

          {/* Real-time Hover Inspector Pill */}
          <div className="min-h-[32px] flex items-center justify-between px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-mono">
            {hoveredDot ? (
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-bold text-[#0A1B3F]">{hoveredDot.name}</span>
                <span className="text-slate-500">•</span>
                <span className="text-slate-600">{hoveredDot.hp_balls} balls</span>
                <span className="text-slate-500">•</span>
                <span className="text-slate-600">
                  Current: <strong className={hoveredDot.currentY >= 0 ? "text-[#00B4D8]" : "text-[#EA1B86]"}>{formatScore(hoveredDot.currentY)}</strong> runs/ball
                </span>
                <span className="text-slate-500">•</span>
                <span className="text-slate-400">
                  (Raw: {formatScore(hoveredDot.raw)} → Shrunk: {formatScore(hoveredDot.shrunk)})
                </span>
              </div>
            ) : (
              <span className="text-slate-400 italic">
                Hover over any dot below to inspect player details and sample depth
              </span>
            )}
            <span className="text-[10px] text-slate-400">
              Interactive EB Simulator
            </span>
          </div>
        </div>

        {/* Scatter Canvas */}
        <div className="relative w-full h-[360px] bg-slate-50 rounded-2xl border border-slate-200 mt-4 overflow-hidden">
          <svg viewBox={`0 0 ${chartW} ${chartH}`} className="w-full h-full select-none">
            {/* Upper Zone: Positive Overperformance */}
            <rect
              x={padding.left}
              y={padding.top}
              width={chartW - padding.left - padding.right}
              height={zeroY - padding.top}
              fill="rgba(0, 180, 216, 0.03)"
            />

            {/* Lower Zone: Below Replacement */}
            <rect
              x={padding.left}
              y={zeroY}
              width={chartW - padding.left - padding.right}
              height={chartH - padding.bottom - zeroY}
              fill="rgba(10, 27, 63, 0.02)"
            />

            {/* Vertical Grid Lines (Balls) */}
            {[20, 40, 60, 80, 100].map((b) => (
              <g key={b}>
                <line
                  x1={getXPos(b)}
                  y1={padding.top}
                  x2={getXPos(b)}
                  y2={chartH - padding.bottom}
                  stroke="#E2E8F0"
                  strokeWidth="1"
                  strokeDasharray="2,2"
                />
                <text
                  x={getXPos(b)}
                  y={chartH - padding.bottom + 18}
                  textAnchor="middle"
                  fill="#64748B"
                  fontSize="10"
                  fontFamily="monospace"
                >
                  {b}b
                </text>
              </g>
            ))}

            {/* Horizontal Grid Lines */}
            {[-0.2, -0.1, 0.1, 0.2, 0.3].map((val) => (
              <g key={val}>
                <line
                  x1={padding.left}
                  y1={getYPos(val)}
                  x2={chartW - padding.right}
                  y2={getYPos(val)}
                  stroke="#E2E8F0"
                  strokeWidth="1"
                />
                <text
                  x={padding.left - 8}
                  y={getYPos(val) + 3.5}
                  textAnchor="end"
                  fill="#94A3B8"
                  fontSize="9.5"
                  fontFamily="monospace"
                >
                  {formatScore(val)}
                </text>
              </g>
            ))}

            {/* Zero Line (Replacement Level) */}
            <line
              x1={padding.left}
              y1={zeroY}
              x2={chartW - padding.right}
              y2={zeroY}
              stroke="#94A3B8"
              strokeWidth="1.5"
              strokeDasharray="4,4"
            />
            <text
              x={chartW - padding.right - 5}
              y={zeroY - 6}
              textAnchor="end"
              fill="#64748B"
              fontSize="10"
              fontFamily="monospace"
              fontWeight="bold"
            >
              Replacement Level (0.00)
            </text>

            {/* Axis Titles */}
            <text
              x={padding.left}
              y={padding.top - 12}
              fill="#0A1B3F"
              fontSize="11"
              fontFamily="monospace"
              fontWeight="bold"
            >
              Runs Above / Saved per Ball ↑
            </text>
            <text
              x={chartW - padding.right}
              y={chartH - 8}
              textAnchor="end"
              fill="#0A1B3F"
              fontSize="11"
              fontFamily="monospace"
              fontWeight="bold"
            >
              Pressure Balls Faced / Bowled →
            </text>

            {/* Dots */}
            {dots.map((d) => {
              const isHovered = hoveredDot?.name === d.name;
              return (
                <g
                  key={d.name}
                  className="transition-all duration-300 cursor-pointer"
                  onMouseEnter={() => setHoveredDot(d)}
                  onMouseLeave={() => setHoveredDot(null)}
                >
                  {/* Subtle hover pulse halo */}
                  {isHovered && (
                    <circle
                      cx={d.x}
                      cy={d.y}
                      r={14}
                      fill={selectedRole === "batters" ? "rgba(234, 27, 134, 0.2)" : "rgba(0, 180, 216, 0.2)"}
                      className="animate-ping"
                    />
                  )}

                  {/* Main Point Circle */}
                  <circle
                    cx={d.x}
                    cy={d.y}
                    r={isHovered ? 8 : d.hp_balls >= 60 ? 6 : 4.5}
                    fill={
                      selectedRole === "batters"
                        ? d.currentY > 0
                          ? "#EA1B86"
                          : "#94A3B8"
                        : d.currentY > 0
                        ? "#00B4D8"
                        : "#94A3B8"
                    }
                    stroke="#FFFFFF"
                    strokeWidth={isHovered ? 2.5 : 1.5}
                    className="shadow-sm transition-all duration-200"
                  />
                </g>
              );
            })}

            {/* Clean Staggered Non-Overlapping Anchor Labels */}
            {labeledDots.map((l) => {
              const d = dots.find((x) => x.name === l.name);
              if (!d) return null;
              const isHovered = hoveredDot?.name === d.name;

              return (
                <g key={l.name} className="pointer-events-none select-none">
                  {/* Subtle tick line from dot to label */}
                  <line
                    x1={d.x}
                    y1={d.y}
                    x2={d.x}
                    y2={l.textY > d.y ? l.textY - 9 : l.textY + 4}
                    stroke="#CBD5E1"
                    strokeWidth="1"
                    strokeDasharray="1,1"
                  />
                  <rect
                    x={l.anchor === "middle" ? d.x - 38 : l.anchor === "end" ? d.x - 80 : d.x - 4}
                    y={l.textY - 10}
                    width={84}
                    height={16}
                    rx={4}
                    fill={isHovered ? "#0A1B3F" : "rgba(255, 255, 255, 0.9)"}
                    stroke={isHovered ? "#0A1B3F" : "#E2E8F0"}
                    strokeWidth="1"
                  />
                  <text
                    x={l.anchor === "middle" ? d.x + 4 : l.anchor === "end" ? d.x - 38 : d.x + 38}
                    y={l.textY + 1.5}
                    textAnchor="middle"
                    fill={isHovered ? "#FFFFFF" : "#0A1B3F"}
                    fontSize="9.5"
                    fontFamily="monospace"
                    fontWeight="bold"
                  >
                    {d.name.split(" ")[0]} ({formatScore(d.currentY)})
                  </text>
                </g>
              );
            })}

            {/* Hover Tooltip Overlay if dot hovered */}
            {hoveredDot && (
              <g className="pointer-events-none select-none">
                <rect
                  x={Math.min(chartW - 170, Math.max(padding.left + 10, hoveredDot.x - 75))}
                  y={hoveredDot.y > 60 ? hoveredDot.y - 48 : hoveredDot.y + 16}
                  width={150}
                  height={38}
                  rx={8}
                  fill="#0A1B3F"
                  stroke="#EA1B86"
                  strokeWidth="1.5"
                  className="shadow-lg"
                />
                <text
                  x={Math.min(chartW - 95, Math.max(padding.left + 85, hoveredDot.x))}
                  y={hoveredDot.y > 60 ? hoveredDot.y - 32 : hoveredDot.y + 32}
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="11"
                  fontFamily="sans-serif"
                  fontWeight="bold"
                >
                  {hoveredDot.name}
                </text>
                <text
                  x={Math.min(chartW - 95, Math.max(padding.left + 85, hoveredDot.x))}
                  y={hoveredDot.y > 60 ? hoveredDot.y - 18 : hoveredDot.y + 46}
                  textAnchor="middle"
                  fill="#00B4D8"
                  fontSize="10"
                  fontFamily="monospace"
                  fontWeight="bold"
                >
                  {formatScore(hoveredDot.currentY)} r/ball ({hoveredDot.hp_balls}b)
                </text>
              </g>
            )}
          </svg>
        </div>
      </div>

      {/* Two Columns: Reliability Meter & Win-Prob Calibration Curve */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Split-Half Reliability Meter */}
        <div className="lg:col-span-7 p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-sm">
          <h3 className="font-serif text-xl font-bold text-[#0A1B3F] mb-2">
            Split-Half Reliability Meter: What is Persistent?
          </h3>
          <p className="text-xs font-sans text-slate-500 mb-6 leading-relaxed">
            We split each player&apos;s deliveries into odd and even halves. Scoring overperformance
            replicates with modest stability (r ≈ 0.25). Wicket-taking and differential have ZERO
            detectable signal and are neutralized in the composite.
          </p>

          <div className="space-y-4 font-mono text-xs">
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-[#0A1B3F] font-bold">
                  Batting Runs Overperformance (Comp A)
                </span>
                <span className="text-emerald-700 font-bold">
                  r = {splitHalfBat["Pressure runs overperformance (A)"][0].toFixed(3)} (Persistent)
                </span>
              </div>
              <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
                <div
                  className="bg-emerald-500 h-full rounded-full"
                  style={{
                    width: `${splitHalfBat["Pressure runs overperformance (A)"][0] * 100 * 2.5}%`,
                  }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-1">
                <span className="text-[#0A1B3F] font-bold">
                  Bowling Run Suppression (Comp A)
                </span>
                <span className="text-emerald-700 font-bold">
                  r = {splitHalfBowl["Pressure runs overperformance (A)"][0].toFixed(3)} (Persistent)
                </span>
              </div>
              <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
                <div
                  className="bg-emerald-500 h-full rounded-full"
                  style={{
                    width: `${splitHalfBowl["Pressure runs overperformance (A)"][0] * 100 * 2.5}%`,
                  }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-1">
                <span className="text-slate-600 font-semibold">
                  Bowling Wicket Overperformance (Comp B)
                </span>
                <span className="text-[#EA1B86] font-bold">
                  r = {splitHalfBowl["Pressure wicket overperformance (B)"][0].toFixed(5)} (ZERO SIGNAL)
                </span>
              </div>
              <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
                <div className="bg-[#EA1B86] h-full rounded-full" style={{ width: "2%" }} />
              </div>
              <span className="text-[10px] text-pink-700 font-sans mt-0.5 block">
                Shrinkage factor k = 5,873,807 collapses Comp B to zero. Wickets under pressure are random.
              </span>
            </div>

            <div>
              <div className="flex justify-between mb-1">
                <span className="text-slate-600 font-semibold">
                  Pressure Differential (Comp C)
                </span>
                <span className="text-slate-700 font-bold">
                  r = {splitHalfBat["Pressure differential (C)"][0].toFixed(3)} (Negative / Noise)
                </span>
              </div>
              <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
                <div className="bg-slate-400 h-full rounded-full" style={{ width: "4%" }} />
              </div>
            </div>
          </div>
        </div>

        {/* Right: Win-Prob Calibration Curve */}
        <div className="lg:col-span-5 p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-sm">
          <h3 className="font-serif text-xl font-bold text-[#0A1B3F] mb-2">
            Win Probability Calibration (2nd Innings)
          </h3>
          <p className="text-xs font-sans text-slate-500 mb-4 leading-relaxed">
            Predicted win probability deciles track observed outcomes nearly along the 45° parity
            diagonal. Brier = {wp2.brier.toFixed(3)}, AUC = {wp2.auc.toFixed(3)}.
          </p>

          <div className="flex flex-col items-center">
            <div className="w-48 h-48 bg-slate-50 rounded-2xl border border-slate-200 p-2 relative flex items-center justify-center">
              <svg viewBox="0 0 160 160" className="w-full h-full overflow-visible">
                {/* 45 Degree Diagonal */}
                <line
                  x1="0"
                  y1="160"
                  x2="160"
                  y2="0"
                  stroke="#CBD5E1"
                  strokeWidth="1.5"
                  strokeDasharray="4,4"
                />

                {/* Calibration Curve */}
                <path
                  d={calSvgD}
                  fill="none"
                  stroke="#EA1B86"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />

                {/* Decile Points */}
                {calDeciles.map(([pred, obs], idx) => (
                  <circle
                    key={idx}
                    cx={Number((pred * 160).toFixed(2))}
                    cy={Number((160 - obs * 160).toFixed(2))}
                    r="3.5"
                    fill="#0A1B3F"
                    stroke="#FFFFFF"
                    strokeWidth="1.5"
                  />
                ))}
              </svg>
            </div>

            <div className="w-full grid grid-cols-2 gap-3 mt-4 text-center font-mono text-xs">
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                <div className="text-[10px] text-slate-500 font-semibold uppercase">Brier Score</div>
                <div className="text-sm font-bold text-[#0A1B3F]">{wp2.brier.toFixed(3)}</div>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                <div className="text-[10px] text-slate-500 font-semibold uppercase">AUC-ROC</div>
                <div className="text-sm font-bold text-[#00B4D8]">{wp2.auc.toFixed(3)}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
