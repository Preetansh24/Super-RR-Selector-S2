"use client";

import React, { useState, useMemo } from "react";
import { BatterData, BowlerData } from "@/types/data";
import { parsePlayerStatus } from "@/lib/statusParse";
import { formatScore, formatPercent } from "@/lib/formatters";
import { EvidenceBadge } from "../EvidenceBadge";

interface Chapter05Props {
  batters: BatterData[];
  bowlers: BowlerData[];
  onSelectPlayer: (player: BatterData | BowlerData, role: "batter" | "bowler") => void;
  isBenchmarkMode?: boolean;
}

export const Chapter05_NerveLineup: React.FC<Chapter05Props> = ({
  batters,
  bowlers,
  onSelectPlayer,
  isBenchmarkMode = false,
}) => {
  const [role, setRole] = useState<"batter" | "bowler">("batter");
  const [filterTier, setFilterTier] = useState<string>("ALL");
  const [filterStatus, setFilterStatus] = useState<string>("ALL");
  const [filterClass, setFilterClass] = useState<string>("ALL");
  const [filterSeniorT20I, setFilterSeniorT20I] = useState<boolean | null>(null);
  const [sortBy, setSortBy] = useState<"score" | "evidence" | "p_top10">("score");

  const rawList = role === "batter" ? batters : bowlers;

  // Seven audited retention players that link to Chapter 6
  const auditedNames = new Set([
    "Sakib Hussain",
    "Vipraj Nigam",
    "Akash Madhwal",
    "Mukul Choudhary",
    "Hrithik Shokeen",
    "Simarjeet Singh",
    "Ashwani Kumar",
  ]);

  // Apply filters and sorting
  const filteredList = useMemo(() => {
    let list = [...rawList];

    if (filterTier !== "ALL") {
      list = list.filter((p) => p.tier === filterTier);
    }

    if (filterStatus !== "ALL") {
      list = list.filter((p) => {
        const parsed = parsePlayerStatus(p.status, p.ipl_matches, p.name);
        return parsed.category === filterStatus;
      });
    }

    if (filterClass !== "ALL") {
      list = list.filter((p) => p.cls === filterClass);
    }

    if (filterSeniorT20I !== null) {
      list = list.filter((p) => (p.senior_t20i_squad ?? false) === filterSeniorT20I);
    }

    // Sort
    if (sortBy === "score") {
      list.sort((a, b) => b.score - a.score);
    } else if (sortBy === "evidence") {
      list.sort((a, b) => b.hp_balls - a.hp_balls);
    } else if (sortBy === "p_top10") {
      list.sort((a, b) => b.p_top10 - a.p_top10);
    }

    return list;
  }, [rawList, filterTier, filterStatus, filterClass, filterSeniorT20I, sortBy]);

  // Shared min and max scores across the active list for the continuous ribbon axis
  const { minScore, maxScore } = useMemo(() => {
    let min = -0.05;
    let max = 0.25;
    rawList.forEach((p) => {
      if (p.score_lo < min) min = p.score_lo;
      if (p.score_hi > max) max = p.score_hi;
    });
    return { minScore: min - 0.05, maxScore: max + 0.05 };
  }, [rawList]);

  const getPositionPct = (score: number) => {
    return Number(Math.max(0, Math.min(100, ((score - minScore) / (maxScore - minScore)) * 100)).toFixed(2));
  };

  // Rank numeral gradient class
  const getRankStyle = (rank: number, isBatter: boolean) => {
    if (rank === 1) return { className: "font-serif font-black text-5xl sm:text-6xl bg-gradient-to-b from-amber-400 to-amber-600 bg-clip-text text-transparent w-12 text-center" };
    if (rank === 2) return { className: "font-serif font-black text-5xl sm:text-6xl bg-gradient-to-b from-slate-400 to-slate-600 bg-clip-text text-transparent w-12 text-center" };
    if (rank === 3) return { className: "font-serif font-black text-5xl sm:text-6xl bg-gradient-to-b from-amber-600 to-amber-800 bg-clip-text text-transparent w-12 text-center" };
    return { className: "font-serif text-3xl sm:text-4xl font-black text-slate-300 w-10 text-center" };
  };

  return (
    <section
      id="chapter-5"
      className="py-24 px-4 sm:px-8 max-w-7xl mx-auto border-t border-slate-200"
      aria-label="Chapter 5: The Nerve Lineup"
    >
      {/* Chapter Title & Editorial Header */}
      <div className="mb-8">
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-pink-50 to-white border border-pink-200 text-xs font-mono font-bold tracking-widest text-[#EA1B86] uppercase shadow-sm">
          <span className="w-2 h-2 rounded-full bg-[#EA1B86] shadow-[0_0_6px_rgba(234,27,134,0.6)]" />
          Chapter 05
        </span>
        <h2 className="font-serif text-4xl sm:text-6xl font-bold italic leading-tight gradient-rr-text mt-1">
          The Nerve Lineup
        </h2>
        <p className="text-base sm:text-lg font-sans text-slate-600 mt-2 max-w-3xl leading-relaxed">
          Ten ranked players plotted as horizontal pressure ribbons on a continuous axis.
          Uncertainty is rendered directly into the visual: halo width shows 95% bootstrap
          confidence intervals, while blur encodes evidence tier.
        </p>

        {/* Mandatory Honesty Copy Banner — amber left-border style */}
        <div className="mt-5 border-l-4 border-amber-400 bg-amber-50/50 pl-5 py-4 rounded-r-2xl text-xs font-sans text-amber-900 leading-relaxed space-y-1.5">
          <p className="font-bold text-amber-950 flex items-center gap-2">
            <span className="text-base">⚠️</span>
            <span>Mandatory Scouting Honesty &amp; Limitations:</span>
          </p>
          <ul className="list-disc pl-5 space-y-1 text-amber-900/90 font-medium">
            <li>
              The emerging lists are a <strong>ranked watchlist, not proof of talent</strong>. Emerging players have small pressure samples (≈24 to 80 balls), so scores are heavily shrunk toward replacement level.
            </li>
            <li>
              Players with no IPL history are judged on A-team tournaments (Asia Cup Rising Stars, Emerging Teams Asia Cup) with <strong>no opposition-quality adjustment</strong>.
            </li>
            <li>
              <span className="text-amber-950 font-bold">
                Ranks 9 and 10 of the emerging batters have scores at or below zero (Priyansh Arya: {formatScore(batters[8]?.score ?? 0)}, Hrithik Shokeen: {formatScore(batters[9]?.score ?? -0.001)}) and only complete the list.
              </span>
            </li>
            <li>
              Pressure wicket-taking and the pressure-minus-baseline differential show <strong>no detectable stable skill</strong> (r ≈ 0 in split-half analysis; neutralized in composite scoring).
            </li>
            <li>
              Age, nationality, caps before 2022, salaries, overseas-slot status and 2027 retention lists are <strong>NOT in the data</strong> and must be verified by a human scout before any bid.
            </li>
          </ul>
        </div>
      </div>

      {/* Role Toggle: Batters (Pink) | Bowlers (Blue) */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-2 p-1 rounded-2xl bg-slate-100 border border-slate-200 font-mono text-sm shadow-xs">
          <button
            onClick={() => setRole("batter")}
            className={`px-7 py-3 rounded-xl font-bold transition-all duration-200 cursor-pointer flex items-center gap-2 ${
              role === "batter"
                ? "bg-gradient-to-r from-[#EA1B86] to-pink-500 text-white shadow-md"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <span>Batters Top 10</span>
            <span className="text-xs px-2 py-0.5 rounded-full bg-white/20 font-mono">
              {batters.length}
            </span>
          </button>
          <button
            onClick={() => setRole("bowler")}
            className={`px-7 py-3 rounded-xl font-bold transition-all duration-200 cursor-pointer flex items-center gap-2 ${
              role === "bowler"
                ? "bg-gradient-to-r from-[#0A1B3F] to-slate-700 text-white shadow-md"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <span>Bowlers Top 10</span>
            <span className="text-xs px-2 py-0.5 rounded-full bg-white/20 font-mono">
              {bowlers.length}
            </span>
          </button>
        </div>

        {/* Filter Controls Bar */}
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
          {/* Tier Filter */}
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">▤</span>
            <select
              value={filterTier}
              onChange={(e) => setFilterTier(e.target.value)}
              className="pl-7 pr-3 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 font-semibold focus:outline-none focus:border-[#EA1B86] shadow-xs cursor-pointer hover:border-slate-300 transition-colors"
              aria-label="Filter by Evidence Tier"
            >
              <option value="ALL">All Tiers (A, B, C)</option>
              <option value="A">Tier A (High Sample)</option>
              <option value="B">Tier B (Medium Sample)</option>
              <option value="C">Tier C (Low Sample)</option>
            </select>
          </div>

          {/* Status Filter */}
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">◉</span>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="pl-7 pr-3 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 font-semibold focus:outline-none focus:border-[#EA1B86] shadow-xs cursor-pointer hover:border-slate-300 transition-colors"
              aria-label="Filter by Squad Status"
            >
              <option value="ALL">All Statuses</option>
              <option value="Debutant">Debutant / Uncapped</option>
              <option value="Bench or under-used">Bench / Under-used</option>
              <option value="Released or unsigned">Released / Unsigned</option>
              <option value="Active squad">Active Squad</option>
            </select>
          </div>

          {/* Sort By */}
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">↕</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="pl-7 pr-3 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 font-semibold focus:outline-none focus:border-[#EA1B86] shadow-xs cursor-pointer hover:border-slate-300 transition-colors"
              aria-label="Sort players"
            >
              <option value="score">Sort: Net Score</option>
              <option value="evidence">Sort: Sample Size</option>
              <option value="p_top10">Sort: P(Top 10)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Axis Scale Legend — premium pill bar */}
      <div className="flex justify-between items-center px-5 py-2.5 bg-gradient-to-r from-slate-50 via-white to-slate-50 rounded-2xl text-xs font-mono font-semibold text-slate-500 mb-4 border border-slate-200 shadow-xs">
        <span className="text-slate-400">{formatScore(minScore)}</span>
        <span className="text-[#0A1B3F] flex items-center gap-2">
          <span className="inline-block w-3 h-3 rounded-full bg-[#EA1B86] opacity-80" />
          Point Estimate
          <span className="text-slate-300">|</span>
          <span className="inline-block w-6 h-2 rounded-full bg-gradient-to-r from-pink-200 to-pink-300 opacity-80" />
          95% Confidence Interval
        </span>
        <span className="text-slate-400">{formatScore(maxScore)}</span>
      </div>

      {/* Player Ribbons List */}
      <div className="space-y-3.5">
        {filteredList.map((player) => {
          const parsed = parsePlayerStatus(player.status, player.ipl_matches, player.name);
          const posPct = getPositionPct(player.score);
          const loPct = getPositionPct(player.score_lo);
          const hiPct = getPositionPct(player.score_hi);
          const haloWidth = Math.max(2, hiPct - loPct);
          const isAudited = auditedNames.has(player.name);

          // Fog-of-evidence class
          const fogClass =
            player.tier === "A" ? "fog-tier-a" : player.tier === "B" ? "fog-tier-b" : "fog-tier-c";

          const rankStyle = getRankStyle(player.rank, role === "batter");
          const borderColor = role === "batter" ? "border-l-pink-300 hover:border-l-[#EA1B86]" : "border-l-slate-400 hover:border-l-[#0A1B3F]";

          // Gradient for CI halo
          const haloGradient =
            role === "batter"
              ? "linear-gradient(90deg, rgba(234,27,134,0.15) 0%, rgba(234,27,134,0.35) 50%, rgba(234,27,134,0.15) 100%)"
              : "linear-gradient(90deg, rgba(10,27,63,0.1) 0%, rgba(10,27,63,0.28) 50%, rgba(10,27,63,0.1) 100%)";

          const haloBoxShadow =
            role === "batter"
              ? "0 0 10px rgba(234, 27, 134, 0.4)"
              : "0 0 10px rgba(10, 27, 63, 0.3)";

          // P(Top 10) gauge — larger circle r=18 circumference≈113
          const circumference = 2 * Math.PI * 18;

          return (
            <div
              key={player.name}
              onClick={() => onSelectPlayer(player, role)}
              className={`group p-4 sm:p-5 rounded-2xl bg-white border border-l-4 ${borderColor} transition-all duration-300 cursor-pointer shadow-xs hover:shadow-lg group-hover:-translate-y-0.5 ${fogClass} ${
                isAudited ? "border-pink-200 hover:border-[#EA1B86]" : "border-slate-200 hover:border-slate-300"
              }`}
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                {/* Left: Outline Numeral, Name, Tier, Status */}
                <div className="flex items-center gap-3">
                  {/* Rank Numeral */}
                  <span className={rankStyle.className}>
                    #{player.rank}
                  </span>

                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-serif text-xl sm:text-2xl font-bold text-[#0A1B3F]">
                        {player.name}
                      </span>

                      {/* Tier Badge */}
                      <span
                        className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border ${
                          player.tier === "A"
                            ? "bg-teal-50 border-teal-300 text-teal-800"
                            : player.tier === "B"
                            ? "bg-amber-50 border-amber-300 text-amber-800"
                            : "bg-pink-50 border-pink-300 text-pink-800"
                        }`}
                      >
                        Tier {player.tier}
                      </span>

                      {/* Status Chip */}
                      <span
                        className={`text-[10px] font-mono px-2 py-0.5 rounded-full border font-medium ${parsed.badgeClass}`}
                      >
                        {parsed.label}
                      </span>

                      {/* Audited Pill if in Chapter 6 */}
                      {isAudited && (
                        <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-pink-100 text-[#EA1B86] border border-pink-200">
                          Audited Target
                        </span>
                      )}
                    </div>

                    <div className="text-xs font-mono text-slate-500 mt-0.5 flex items-center gap-3">
                      <span>{player.hp_balls} HP Balls</span>
                      <span>•</span>
                      <span>
                        {role === "batter"
                          ? `SR: ${Math.round((player as any).hp_sr ?? 0)}`
                          : `Eco: ${((player as any).hp_eco ?? 0).toFixed(2)}`}
                      </span>
                      <span>•</span>
                      <span>Class: {player.cls}</span>
                    </div>
                  </div>
                </div>

                {/* Right: Net Score & P(Top 10) Mini Ring */}
                <div className="flex items-center gap-6 justify-between md:justify-end">
                  <div className="text-right font-mono">
                    <span className="text-[10px] text-slate-400 block font-sans">Net Score</span>
                    <span
                      className={`text-2xl tabular-nums font-black ${
                        player.score > 0
                          ? role === "batter"
                            ? "text-[#EA1B86]"
                            : "text-[#00B4D8]"
                          : "text-slate-500"
                      }`}
                    >
                      {formatScore(player.score)}
                    </span>
                  </div>

                  {/* P(Top 10) Circle Gauge — larger w-12 h-12, r=18 */}
                  <div className="text-center font-mono">
                    <span className="text-[10px] text-slate-400 block font-sans">P(Top 10)</span>
                    <div className="relative w-12 h-12 flex items-center justify-center">
                      <svg className="w-full h-full -rotate-90" viewBox="0 0 48 48">
                        <defs>
                          <linearGradient id={`gauge-grad-${player.name.replace(/\s+/g, "-")}`} x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor={role === "batter" ? "#EA1B86" : "#0A1B3F"} stopOpacity="0.6" />
                            <stop offset="100%" stopColor={role === "batter" ? "#ff6eb5" : "#2563eb"} stopOpacity="1" />
                          </linearGradient>
                        </defs>
                        <circle
                          cx="24"
                          cy="24"
                          r="18"
                          fill="none"
                          stroke="#E2E8F0"
                          strokeWidth="4"
                        />
                        <circle
                          cx="24"
                          cy="24"
                          r="18"
                          fill="none"
                          stroke={`url(#gauge-grad-${player.name.replace(/\s+/g, "-")})`}
                          strokeWidth="4"
                          strokeDasharray={Number(circumference.toFixed(2))}
                          strokeDashoffset={Number((circumference - circumference * player.p_top10).toFixed(2))}
                          strokeLinecap="round"
                        />
                      </svg>
                      <span className="absolute text-[9px] font-bold text-slate-700">
                        {Math.round(player.p_top10 * 100)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Horizontal Pressure Ribbon Bar on Shared Axis */}
              <div className="relative w-full h-5 bg-slate-100 rounded-full mt-3 overflow-visible pl-12 sm:pl-16">
                <div className="relative w-full h-full">
                  {/* Glowing 95% Confidence Interval Halo — gradient fill */}
                  <div
                    className="absolute top-0 bottom-0 rounded-full transition-all duration-300"
                    style={{
                      left: `${loPct}%`,
                      width: `${haloWidth}%`,
                      background: haloGradient,
                      boxShadow: haloBoxShadow,
                    }}
                    title={`95% Interval: [${formatScore(player.score_lo)} to ${formatScore(
                      player.score_hi
                    )}]`}
                  />

                  {/* Point Estimate Dot */}
                  <div
                    className={`absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full border-2 border-white shadow-md ${
                      role === "batter" ? "bg-[#EA1B86]" : "bg-[#0A1B3F]"
                    }`}
                    style={{ left: `calc(${posPct}% - 8px)` }}
                    title={`Score: ${formatScore(player.score)}`}
                  />
                </div>
              </div>

              {/* Stat summary row: Score CI range */}
              <div className="mt-1.5 pl-12 sm:pl-16 text-[10px] font-mono text-slate-400 flex items-center gap-1">
                <span>CI</span>
                <span className="text-slate-300">→</span>
                <span>[{formatScore(player.score_lo)}, {formatScore(player.score_hi)}]</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
