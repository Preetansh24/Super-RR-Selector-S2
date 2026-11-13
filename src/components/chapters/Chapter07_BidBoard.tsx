"use client";

import React, { useState, useMemo } from "react";
import { BatterData, BowlerData } from "@/types/data";
import { formatScore, formatPercent } from "@/lib/formatters";

interface Chapter07Props {
  batters: BatterData[];
  bowlers: BowlerData[];
  onSelectPlayer: (player: BatterData | BowlerData, role: "batter" | "bowler") => void;
}

export const Chapter07_BidBoard: React.FC<Chapter07Props> = ({
  batters,
  bowlers,
  onSelectPlayer,
}) => {
  const [activeTab, setActiveTab] = useState<"batters" | "bowlers">("batters");
  const [hoveredPlayer, setHoveredPlayer] = useState<(BatterData | BowlerData) | null>(null);

  const currentPool = useMemo(() => {
    const bList = batters.map((p) => ({ ...p, role: "batter" as const }));
    const wList = bowlers.map((p) => ({ ...p, role: "bowler" as const }));
    let list = [...bList, ...wList];

    if (activeTab === "batters") list = bList;
    if (activeTab === "bowlers") list = wList;

    return list;
  }, [batters, bowlers, activeTab]);

  // Chart coordinates
  const width = 760;
  const height = 440;
  const pad = { top: 35, right: 40, bottom: 50, left: 60 };

  // X range: 20 to 90 balls
  // Y range: -0.06 to +0.26 score
  const getX = (balls: number) => {
    return Number((pad.left + ((balls - 20) / (90 - 20)) * (width - pad.left - pad.right)).toFixed(2));
  };

  const getY = (score: number) => {
    return Number((pad.top + ((0.26 - score) / (0.26 - -0.06)) * (height - pad.top - pad.bottom)).toFixed(2));
  };

  // Compute collision-free label placements for each player
  const playerNodes = useMemo(() => {
    // Calculate raw positions
    const nodes = currentPool.map((p) => ({
      player: p,
      cx: getX(p.hp_balls),
      cy: getY(p.score),
      name: p.name.split(" ")[0],
      scoreStr: formatScore(p.score),
    }));

    // Group close points by x-proximity
    // Points with balls <= 32 tend to cluster around x ~ 100
    const assigned: Array<{
      player: typeof nodes[0]["player"];
      name: string;
      scoreStr: string;
      cx: number;
      cy: number;
      labelX: number;
      labelY: number;
      anchor: "start" | "end" | "middle";
      line?: { x1: number; y1: number; x2: number; y2: number };
    }> = [];

    // Sort by y descending (highest score to lowest score)
    const sorted = [...nodes].sort((a, b) => b.cy - a.cy);

    // Multi-position offsets to guarantee no overlaps
    const offsets = [
      { dx: 12, dy: 3.5, anchor: "start" as const, hasLine: false },
      { dx: 0, dy: -14, anchor: "middle" as const, hasLine: true },
      { dx: 0, dy: 18, anchor: "middle" as const, hasLine: true },
      { dx: -12, dy: 3.5, anchor: "end" as const, hasLine: false },
      { dx: 14, dy: -12, anchor: "start" as const, hasLine: true },
      { dx: -14, dy: 16, anchor: "end" as const, hasLine: true },
    ];

    sorted.forEach((n, idx) => {
      // Find a collision-free offset
      let bestOffset = offsets[0];

      for (let o of offsets) {
        const candidateX = n.cx + o.dx;
        const candidateY = n.cy + o.dy;

        // Check if candidate label overlaps any previously assigned label
        const overlaps = assigned.some((a) => {
          const dx = Math.abs(a.labelX - candidateX);
          const dy = Math.abs(a.labelY - candidateY);
          return dx < 60 && dy < 16;
        });

        if (!overlaps) {
          bestOffset = o;
          break;
        }
      }

      // If all candidate offsets had mild collisions, assign systematically based on rank
      if (!bestOffset) {
        bestOffset = offsets[idx % offsets.length];
      }

      assigned.push({
        player: n.player,
        name: n.name,
        scoreStr: n.scoreStr,
        cx: n.cx,
        cy: n.cy,
        labelX: n.cx + bestOffset.dx,
        labelY: n.cy + bestOffset.dy,
        anchor: bestOffset.anchor,
        line: bestOffset.hasLine
          ? {
              x1: n.cx,
              y1: n.cy,
              x2: n.cx + bestOffset.dx,
              y2: bestOffset.dy < 0 ? n.cy + bestOffset.dy + 8 : n.cy + bestOffset.dy - 8,
            }
          : undefined,
      });
    });

    return assigned;
  }, [currentPool, width, height, pad]);

  return (
    <section
      id="chapter-7"
      className="py-24 px-4 sm:px-8 max-w-7xl mx-auto border-t border-slate-200"
      aria-label="Chapter 7: The Bid Board"
    >
      <div className="mb-10">
        {/* Chapter header pill */}
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-pink-50 to-white border border-pink-200 text-xs font-mono font-bold tracking-widest text-[#EA1B86] uppercase shadow-sm">
          <span className="w-2 h-2 rounded-full bg-[#EA1B86] shadow-[0_0_6px_rgba(234,27,134,0.6)]" />
          Chapter 07
        </span>
        <h2 className="font-serif text-4xl sm:text-6xl font-bold italic leading-tight gradient-rr-text mt-1">
          The Bid Board
        </h2>
        <p className="text-base sm:text-lg font-sans text-slate-600 mt-2 max-w-3xl leading-relaxed">
          A 2D decision landscape synthesizing sample evidence and performance. Quadrants separate
          immediate auction priorities from players who need opposition-quality verification.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column (8 cols): 2D Scatter Plot with Threshold Regions */}
        <div className="lg:col-span-8 p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-sm">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-slate-100 pb-4 mb-4">
            <div className="text-xs font-mono text-slate-500 font-semibold">
              X = Evidence Depth (Balls) &nbsp;|&nbsp; Y = Net Score (Context-Expected)
            </div>

            {/* Premium tab switcher */}
            <div className="flex items-center gap-1 p-1 rounded-2xl bg-slate-100 border border-slate-200">
              <button
                onClick={() => {
                  setActiveTab("batters");
                  setHoveredPlayer(null);
                }}
                className={`px-4 py-2 rounded-xl font-mono text-xs font-bold transition-all duration-200 cursor-pointer ${
                  activeTab === "batters"
                    ? "bg-gradient-to-r from-[#EA1B86] to-pink-500 text-white shadow-md"
                    : "text-slate-600 hover:text-slate-900 hover:bg-white/60"
                }`}
              >
                Batters ({batters.length})
              </button>
              <button
                onClick={() => {
                  setActiveTab("bowlers");
                  setHoveredPlayer(null);
                }}
                className={`px-4 py-2 rounded-xl font-mono text-xs font-bold transition-all duration-200 cursor-pointer ${
                  activeTab === "bowlers"
                    ? "bg-gradient-to-r from-[#0A1B3F] to-slate-700 text-white shadow-md"
                    : "text-slate-600 hover:text-slate-900 hover:bg-white/60"
                }`}
              >
                Bowlers ({bowlers.length})
              </button>
            </div>
          </div>

          {/* Real-time Hover Inspector Banner — premium gradient style */}
          <div className={`min-h-[42px] flex items-center justify-between px-4 py-2.5 rounded-xl mb-3 text-xs font-mono transition-all duration-300 ${
            hoveredPlayer
              ? "bg-gradient-to-r from-[#0A1B3F]/5 to-pink-50/60 border border-pink-200 shadow-xs"
              : "bg-slate-50 border border-slate-200"
          }`}>
            {hoveredPlayer ? (
              <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                <span className="font-black text-[#0A1B3F] text-sm">{hoveredPlayer.name}</span>
                <span className="text-slate-300">•</span>
                <span className="font-bold text-[#EA1B86] text-sm">Score: {formatScore(hoveredPlayer.score)}</span>
                <span className="text-slate-300">•</span>
                <span className="text-slate-600 font-semibold">{hoveredPlayer.hp_balls} balls</span>
                <span className="text-slate-300">•</span>
                <span className="text-slate-500 text-[11px]">CI: [{formatScore(hoveredPlayer.score_lo)} to {formatScore(hoveredPlayer.score_hi)}]</span>
              </div>
            ) : (
              <span className="text-slate-400 italic">
                Hover or click any player point to inspect quadrant placement &amp; open dossier
              </span>
            )}
            <span className="text-[10px] text-[#EA1B86] font-bold tracking-wide ml-3">
              Click dot for full dossier →
            </span>
          </div>

          {/* SVG 2D Scatter Matrix */}
          <div className="relative w-full h-[420px] bg-slate-50 rounded-2xl border border-slate-200 p-2 overflow-hidden select-none">
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full overflow-visible">
              <defs>
                {/* Q1 top-right "Star" gradient — subtle pink */}
                <linearGradient id="q1-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#EA1B86" stopOpacity="0.04" />
                  <stop offset="100%" stopColor="#EA1B86" stopOpacity="0.09" />
                </linearGradient>
                {/* Q3 bottom-left "Pass" gradient — slate */}
                <linearGradient id="q3-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#64748B" stopOpacity="0.04" />
                  <stop offset="100%" stopColor="#64748B" stopOpacity="0.02" />
                </linearGradient>
                {/* Radial gradient for batter dots */}
                <radialGradient id="dot-batter" cx="35%" cy="35%" r="65%">
                  <stop offset="0%" stopColor="#ff6eb5" />
                  <stop offset="100%" stopColor="#EA1B86" />
                </radialGradient>
                {/* Radial gradient for bowler dots */}
                <radialGradient id="dot-bowler" cx="35%" cy="35%" r="65%">
                  <stop offset="0%" stopColor="#2563eb" />
                  <stop offset="100%" stopColor="#0A1B3F" />
                </radialGradient>
              </defs>

              {/* Quadrant Regions */}
              {/* Q1: High Evidence, High Score (Top Right) — pink gradient */}
              <rect
                x={getX(55)}
                y={getY(0.26)}
                width={width - pad.right - getX(55)}
                height={getY(0.06) - getY(0.26)}
                fill="url(#q1-grad)"
              />
              <g className="pointer-events-none">
                <rect
                  x={width - pad.right - 220}
                  y={getY(0.26) + 12}
                  width={210}
                  height={22}
                  rx={6}
                  fill="rgba(234, 27, 134, 0.12)"
                />
                <text
                  x={width - pad.right - 15}
                  y={getY(0.26) + 27}
                  textAnchor="end"
                  fill="#EA1B86"
                  fontSize="10"
                  fontFamily="monospace"
                  fontWeight="bold"
                >
                  Q1: IMMEDIATE PRIORITY TARGETS
                </text>
              </g>

              {/* Q2: Low Evidence, High Score (Top Left) */}
              <rect
                x={pad.left}
                y={getY(0.26)}
                width={getX(55) - pad.left}
                height={getY(0.06) - getY(0.26)}
                fill="rgba(0, 180, 216, 0.04)"
              />
              <g className="pointer-events-none">
                <rect
                  x={pad.left + 10}
                  y={getY(0.26) + 12}
                  width={220}
                  height={22}
                  rx={6}
                  fill="rgba(0, 180, 216, 0.12)"
                />
                <text
                  x={pad.left + 20}
                  y={getY(0.26) + 27}
                  fill="#00B4D8"
                  fontSize="10"
                  fontFamily="monospace"
                  fontWeight="bold"
                >
                  Q2: HIGH-UPSIDE / VERIFY QUALITY
                </text>
              </g>

              {/* Q3: Low Evidence, Low Score (Bottom Left) — slate gradient */}
              <rect
                x={pad.left}
                y={getY(0.06)}
                width={getX(55) - pad.left}
                height={height - pad.bottom - getY(0.06)}
                fill="url(#q3-grad)"
              />

              {/* Q4: High Evidence, Low Score (Bottom Right) */}
              <rect
                x={getX(55)}
                y={getY(0.06)}
                width={width - pad.right - getX(55)}
                height={height - pad.bottom - getY(0.06)}
                fill="rgba(245, 158, 11, 0.02)"
              />

              {/* Grid Lines (Balls) */}
              {[20, 35, 50, 65, 80].map((b) => (
                <g key={b}>
                  <line
                    x1={getX(b)}
                    y1={pad.top}
                    x2={getX(b)}
                    y2={height - pad.bottom}
                    stroke="#E2E8F0"
                    strokeWidth="1"
                    strokeDasharray="2,2"
                  />
                  <text
                    x={getX(b)}
                    y={height - pad.bottom + 18}
                    textAnchor="middle"
                    fill="#64748B"
                    fontSize="10"
                    fontFamily="monospace"
                  >
                    {b}b
                  </text>
                </g>
              ))}

              {/* Grid Lines (Score) */}
              {[-0.05, 0.0, 0.1, 0.2].map((s) => (
                <g key={s}>
                  <line
                    x1={pad.left}
                    y1={getY(s)}
                    x2={width - pad.right}
                    y2={getY(s)}
                    stroke="#E2E8F0"
                    strokeWidth="1"
                  />
                  <text
                    x={pad.left - 8}
                    y={getY(s) + 4}
                    textAnchor="end"
                    fill="#64748B"
                    fontSize="10"
                    fontFamily="monospace"
                  >
                    {formatScore(s)}
                  </text>
                </g>
              ))}

              {/* Threshold Lines */}
              {/* Evidence Bar: 55 balls */}
              <line
                x1={getX(55)}
                y1={pad.top}
                x2={getX(55)}
                y2={height - pad.bottom}
                stroke="#94A3B8"
                strokeWidth="1.5"
                strokeDasharray="4,4"
              />
              <g className="pointer-events-none">
                <rect
                  x={getX(55) + 6}
                  y={height - pad.bottom - 24}
                  width={140}
                  height={18}
                  rx={4}
                  fill="rgba(255, 255, 255, 0.9)"
                  stroke="#CBD5E1"
                />
                <text
                  x={getX(55) + 12}
                  y={height - pad.bottom - 11}
                  fill="#64748B"
                  fontSize="9.5"
                  fontFamily="monospace"
                  fontWeight="bold"
                >
                  55b Sample Divider
                </text>
              </g>

              {/* Score Bar: +0.060 */}
              <line
                x1={pad.left}
                y1={getY(0.06)}
                x2={width - pad.right}
                y2={getY(0.06)}
                stroke="#94A3B8"
                strokeWidth="1.5"
                strokeDasharray="4,4"
              />
              <g className="pointer-events-none">
                <rect
                  x={pad.left + 8}
                  y={getY(0.06) - 20}
                  width={130}
                  height={18}
                  rx={4}
                  fill="rgba(255, 255, 255, 0.9)"
                  stroke="#CBD5E1"
                />
                <text
                  x={pad.left + 14}
                  y={getY(0.06) - 7}
                  fill="#64748B"
                  fontSize="9.5"
                  fontFamily="monospace"
                  fontWeight="bold"
                >
                  +0.060 Score Target
                </text>
              </g>

              {/* Scatter Points & Connectors */}
              {playerNodes.map((n) => {
                const isBatter = n.player.role === "batter";
                const isHovered = hoveredPlayer?.name === n.player.name;

                return (
                  <g
                    key={n.player.name}
                    className="cursor-pointer transition-transform"
                    onMouseEnter={() => setHoveredPlayer(n.player)}
                    onMouseLeave={() => setHoveredPlayer(null)}
                    onClick={() => onSelectPlayer(n.player, n.player.role)}
                  >
                    {/* Confidence Ellipse Shadow */}
                    <ellipse
                      cx={n.cx}
                      cy={n.cy}
                      rx={Math.max(6, n.player.hp_balls / 5)}
                      ry={Math.max(5, (n.player.score_hi - n.player.score_lo) * 120)}
                      fill={isBatter ? "rgba(234, 27, 134, 0.12)" : "rgba(0, 180, 216, 0.12)"}
                    />

                    {/* Pulse ring on hover */}
                    {isHovered && (
                      <>
                        <circle
                          cx={n.cx}
                          cy={n.cy}
                          r={18}
                          fill="none"
                          stroke={isBatter ? "rgba(234, 27, 134, 0.2)" : "rgba(10, 27, 63, 0.2)"}
                          strokeWidth="2"
                          className="animate-ping"
                        />
                        <circle
                          cx={n.cx}
                          cy={n.cy}
                          r={14}
                          fill={isBatter ? "rgba(234, 27, 134, 0.25)" : "rgba(0, 180, 216, 0.25)"}
                        />
                      </>
                    )}

                    {/* Main Dot — radial gradient fill */}
                    <circle
                      cx={n.cx}
                      cy={n.cy}
                      r={isHovered ? 9 : 6}
                      fill={isBatter ? "url(#dot-batter)" : "url(#dot-bowler)"}
                      stroke="#FFFFFF"
                      strokeWidth={2}
                      className="shadow-sm transition-all duration-200"
                    />

                    {/* Optional leader line if offset */}
                    {n.line && (
                      <line
                        x1={n.line.x1}
                        y1={n.line.y1}
                        x2={n.line.x2}
                        y2={n.line.y2}
                        stroke="#94A3B8"
                        strokeWidth="1"
                        strokeDasharray="2,2"
                        className="pointer-events-none"
                      />
                    )}

                    {/* Staggered Non-Overlapping Label Pill */}
                    <g className="pointer-events-none select-none">
                      <rect
                        x={
                          n.anchor === "middle"
                            ? n.labelX - 38
                            : n.anchor === "end"
                            ? n.labelX - 78
                            : n.labelX - 2
                        }
                        y={n.labelY - 10}
                        width={78}
                        height={16}
                        rx={4}
                        fill={isHovered ? "#0A1B3F" : "rgba(255, 255, 255, 0.92)"}
                        stroke={isHovered ? "#0A1B3F" : "#E2E8F0"}
                        strokeWidth="1"
                      />
                      <text
                        x={
                          n.anchor === "middle"
                            ? n.labelX + 1
                            : n.anchor === "end"
                            ? n.labelX - 39
                            : n.labelX + 37
                        }
                        y={n.labelY + 2}
                        textAnchor="middle"
                        fill={isHovered ? "#FFFFFF" : "#0A1B3F"}
                        fontSize="9.5"
                        fontFamily="monospace"
                        fontWeight="bold"
                      >
                        {n.name} ({n.scoreStr})
                      </text>
                    </g>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Right Column (4 cols): Scouting Action Protocols */}
        <div className="lg:col-span-4 p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
          <div>
            <span className="text-xs font-mono text-[#EA1B86] uppercase font-bold tracking-wide">
              Scouting Guidelines
            </span>
            <h3 className="font-serif text-2xl font-bold text-[#0A1B3F] mt-1">
              Auction Room Action Protocols
            </h3>
            <p className="text-xs font-sans text-slate-500 mt-1 leading-relaxed">
              Decisions mapped by quadrant for the Rajasthan Royals table.
            </p>
          </div>

          <div className="space-y-4 text-xs font-sans">
            <div className="p-4 rounded-2xl bg-pink-50/70 border border-pink-200 space-y-1">
              <span className="font-mono font-bold text-[#EA1B86] uppercase block">
                Top-Right • Primary Targets
              </span>
              <p className="text-slate-700 font-medium leading-relaxed">
                High sample evidence (&ge; 55 balls) + positive score (&ge; +0.060). Bid aggressively
                as primary emerging targets.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-200 space-y-1">
              <span className="font-mono font-bold text-[#0A1B3F] uppercase block">
                Top-Left • High-Ceiling Trials
              </span>
              <p className="text-slate-700 font-medium leading-relaxed">
                Elite score but smaller sample (&lt; 55 balls, e.g. Sakib Hussain). Target for pre-auction
                trials against top-tier pace bowling.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
              <span className="font-mono font-bold text-slate-600 uppercase block">
                Lower-Half • Complete Lists
              </span>
              <p className="text-slate-600 leading-relaxed">
                Near-zero or negative score (Ranks 9 &amp; 10). Placed on reserve watchlist only; do
                not commit auction purse.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
