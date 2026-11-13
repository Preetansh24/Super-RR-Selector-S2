"use client";

import React, { useEffect } from "react";
import { BatterData, BowlerData } from "@/types/data";
import { parsePlayerStatus } from "@/lib/statusParse";
import {
  formatScore,
  formatStrikeRate,
  formatEconomy,
  formatPercent,
} from "@/lib/formatters";
import { EvidenceBadge } from "./EvidenceBadge";

interface PlayerDossierProps {
  player: (BatterData | BowlerData) | null;
  role: "batter" | "bowler";
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
}

export const PlayerDossier: React.FC<PlayerDossierProps> = ({
  player,
  role,
  onClose,
  onPrev,
  onNext,
}) => {
  // Keyboard listeners for Esc, Left (prev), Right (next)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && onPrev) onPrev();
      if (e.key === "ArrowRight" && onNext) onNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose, onPrev, onNext]);

  if (!player) return null;

  const isBatter = role === "batter";
  const batter = isBatter ? (player as BatterData) : null;
  const bowler = !isBatter ? (player as BowlerData) : null;

  const parsedStatus = parsePlayerStatus(player.status, player.ipl_matches, player.name);

  // Evidence tier styling
  const tierColor =
    player.tier === "A"
      ? "text-emerald-700 border-emerald-300 bg-emerald-50"
      : player.tier === "B"
      ? "text-amber-700 border-amber-300 bg-amber-50"
      : "text-pink-700 border-pink-300 bg-pink-50";

  // Competition mix
  const ballsIpl = player.balls_ipl ?? 0;
  const ballsOther = player.balls_other ?? 0;
  const totalBalls = ballsIpl + ballsOther || player.hp_balls;
  const iplPct = totalBalls > 0 ? (ballsIpl / totalBalls) * 100 : 0;
  const isAteamHeavy = iplPct < 40;

  // Dumbbell metrics:
  // Batter: HP Strike Rate vs Non-HP Strike Rate vs Expected HP Strike Rate
  // Bowler: HP Economy vs Non-HP Economy vs Expected HP Economy (LOWER IS BETTER)
  const actualVal = isBatter ? batter?.hp_sr : bowler?.hp_eco;
  const nonHpVal = isBatter ? batter?.non_hp_sr : bowler?.non_hp_eco;
  const expectedVal = isBatter ? batter?.expected_hp_sr : bowler?.expected_hp_eco;

  // Phase mix
  const deathPct = Math.round((player.share_death ?? 0) * 100);
  const middlePct = Math.round((player.share_middle ?? 0) * 100);
  const powerplayPct = Math.round((player.share_powerplay ?? 0) * 100);
  const chasePct = Math.round((player.share_chase ?? 0) * 100);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Player Dossier: ${player.name}`}
      className="fixed inset-0 z-50 flex justify-end bg-slate-900/40 backdrop-blur-sm animate-fade-in"
    >
      <div className="relative w-full max-w-2xl bg-[#F8FAFD] border-l border-slate-200 h-full flex flex-col shadow-2xl overflow-y-auto">
        {/* Top Sticky Header */}
        <div className="sticky top-0 z-10 p-6 border-b border-slate-200 bg-white/95 backdrop-blur flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span
              className={`text-2xl font-serif font-black ${
                isBatter ? "text-[#EA1B86]" : "text-[#00B4D8]"
              }`}
            >
              #{player.rank}
            </span>
            <div>
              <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#0A1B3F] leading-tight">
                {player.name}
              </h2>
              <div className="flex items-center gap-2 mt-1">
                <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${tierColor}`}>
                  Tier {player.tier || "—"} Evidence
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded border border-slate-200 bg-white text-slate-600">
                  {player.cls}
                </span>
                <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${parsedStatus.badgeClass}`}>
                  {parsedStatus.label}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {onPrev && (
              <button
                onClick={onPrev}
                className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200"
                title="Previous player (Left Arrow)"
              >
                ←
              </button>
            )}
            {onNext && (
              <button
                onClick={onNext}
                className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200"
                title="Next player (Right Arrow)"
              >
                →
              </button>
            )}
            <button
              onClick={onClose}
              className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 ml-1"
              title="Close dossier (Esc)"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Dossier Body */}
        <div className="p-6 space-y-6">
          {/* Key Score & Confidence Interval Banner */}
          <div className="p-4 rounded-xl border border-slate-200 bg-white shadow-sm flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="text-[11px] font-mono text-slate-500 uppercase tracking-wider">
                Composite Pressure Score
              </div>
              <div className="text-3xl font-mono font-bold text-[#0A1B3F] mt-0.5">
                {formatScore(player.score)}
              </div>
              <div className="text-xs font-mono text-amber-600 mt-0.5 font-semibold">
                95% CI: [{formatScore(player.score_lo)} to {formatScore(player.score_hi)}]
              </div>
            </div>

            <div className="flex items-center gap-4 text-right">
              <div>
                <div className="text-[10px] font-mono text-slate-500 uppercase">P(Top 10)</div>
                <div className="text-xl font-mono font-bold text-[#00B4D8]">
                  {formatPercent(player.p_top10)}
                </div>
              </div>
              <div>
                <div className="text-[10px] font-mono text-slate-500 uppercase">P(Top 3)</div>
                <div className="text-xl font-mono font-bold text-[#EA1B86]">
                  {formatPercent(player.p_top3)}
                </div>
              </div>
              <div>
                <div className="text-[10px] font-mono text-slate-500 uppercase">HP Balls</div>
                <div className="text-xl font-mono font-bold text-slate-800">
                  {player.hp_balls}
                </div>
              </div>
            </div>
          </div>

          {/* Dumbbell Chart: HP vs Non-HP vs Expected Context */}
          <div className="p-4 rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xs font-mono font-semibold uppercase text-slate-700">
                {isBatter
                  ? "Strike Rate: Under Pressure vs Normal vs Expected"
                  : "Economy Rate: Under Pressure vs Normal vs Expected (Lower is Better)"}
              </h3>
              {!isBatter && (
                <span className="text-[10px] font-mono text-[#00B4D8] font-bold uppercase">
                  Lower Economy = Better Suppression
                </span>
              )}
            </div>

            <div className="space-y-3 pt-2">
              {/* Pressure Value */}
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="flex items-center gap-1.5 text-[#EA1B86] font-semibold">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#EA1B86]" />
                  High Pressure Level
                </span>
                <span className="font-bold text-sm text-[#0A1B3F]">
                  {isBatter ? formatStrikeRate(actualVal) : formatEconomy(actualVal)}
                </span>
              </div>

              {/* Expected Context Baseline */}
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="flex items-center gap-1.5 text-amber-600 font-semibold">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  Context Expected Level
                </span>
                <span className="text-slate-700 font-medium">
                  {isBatter ? formatStrikeRate(expectedVal) : formatEconomy(expectedVal)}
                </span>
              </div>

              {/* Non-Pressure Baseline */}
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="flex items-center gap-1.5 text-slate-500">
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-400" />
                  Normal (Non-Pressure) Level
                </span>
                <span className="text-slate-500">
                  {isBatter ? formatStrikeRate(nonHpVal) : formatEconomy(nonHpVal)}
                </span>
              </div>

              {/* Context Overperformance Delta */}
              <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-xs font-mono flex items-center justify-between mt-2">
                <span className="text-slate-600">Shrunk Overperformance per Ball:</span>
                <span
                  className={`font-bold ${
                    (isBatter
                      ? batter?.shrunk_runs_above_exp_per_ball ?? 0
                      : bowler?.shrunk_runs_saved_per_ball ?? 0) >= 0
                      ? "text-[#00B4D8]"
                      : "text-[#EA1B86]"
                  }`}
                >
                  {formatScore(
                    isBatter
                      ? batter?.shrunk_runs_above_exp_per_ball
                      : bowler?.shrunk_runs_saved_per_ball
                  )}{" "}
                  runs/ball
                </span>
              </div>
            </div>
          </div>

          {/* Pressure Signature Radial Glyph / Phase Mix */}
          <div className="p-4 rounded-xl border border-slate-200 bg-white shadow-sm">
            <h3 className="text-xs font-mono font-semibold uppercase text-slate-700 mb-3">
              Pressure Signature: Deployment &amp; Phase Mix
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center font-mono">
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <div className="text-[10px] text-slate-500 uppercase">Death (17–20)</div>
                <div className="text-lg font-bold text-[#EA1B86] mt-1">{deathPct}%</div>
              </div>
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <div className="text-[10px] text-slate-500 uppercase">Middle (7–16)</div>
                <div className="text-lg font-bold text-amber-600 mt-1">{middlePct}%</div>
              </div>
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <div className="text-[10px] text-slate-500 uppercase">Powerplay (1–6)</div>
                <div className="text-lg font-bold text-[#00B4D8] mt-1">{powerplayPct}%</div>
              </div>
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <div className="text-[10px] text-slate-500 uppercase">Chase Share</div>
                <div className="text-lg font-bold text-[#0A1B3F] mt-1">{chasePct}%</div>
              </div>
            </div>
          </div>

          {/* The Four Component Gauges */}
          <div className="p-4 rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xs font-mono font-semibold uppercase text-slate-700">
                4-Component Breakdown (Weights A:30%, B:20%, C:25%, D:25%)
              </h3>
            </div>
            <p className="text-[11px] font-sans text-slate-500 mb-3">
              Note: Components B (wickets) and C (pressure differential) are heavily shrunk toward zero
              because split-half validation shows no stable between-player signal.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono text-xs">
              <div className="p-2.5 rounded bg-slate-50 border border-slate-200 text-center">
                <div className="text-[10px] text-slate-500">Comp A (Scoring)</div>
                <div className="font-bold text-[#0A1B3F] mt-1">{formatScore(player.comp_A)}</div>
              </div>
              <div className="p-2.5 rounded bg-slate-50 border border-slate-200 text-center">
                <div className="text-[10px] text-slate-500">Comp B (Dismissals)</div>
                <div className="font-bold text-[#0A1B3F] mt-1">{formatScore(player.comp_B)}</div>
              </div>
              <div className="p-2.5 rounded bg-slate-50 border border-slate-200 text-center">
                <div className="text-[10px] text-slate-500">Comp C (Diff)</div>
                <div className="font-bold text-[#0A1B3F] mt-1">{formatScore(player.comp_C)}</div>
              </div>
              <div className="p-2.5 rounded bg-slate-50 border border-slate-200 text-center">
                <div className="text-[10px] text-slate-500">Comp D (Consistency)</div>
                <div className="font-bold text-[#0A1B3F] mt-1">{formatScore(player.comp_D)}</div>
              </div>
            </div>
          </div>

          {/* Competition Mix Warning */}
          <div className="p-4 rounded-xl border border-slate-200 bg-white shadow-sm">
            <h3 className="text-xs font-mono font-semibold uppercase text-slate-700 mb-2">
              Competition Origin &amp; Sample Quality
            </h3>
            <div className="flex items-center justify-between text-xs font-mono mb-2">
              <span className="text-slate-500">IPL Deliveries:</span>
              <span className="font-bold text-[#0A1B3F]">
                {ballsIpl} balls ({Math.round(iplPct)}%)
              </span>
            </div>
            <div className="flex items-center justify-between text-xs font-mono mb-3">
              <span className="text-slate-500">A-Team / Associate Deliveries:</span>
              <span className="font-bold text-slate-700">{ballsOther} balls</span>
            </div>

            {isAteamHeavy && (
              <div className="p-3 rounded-lg border border-amber-300 bg-amber-50 text-amber-900 text-xs font-sans leading-relaxed">
                ⚠️ <strong>A-Team Sample Caveat:</strong> Over 60% of this player&apos;s pressure balls
                come from A-team competitions (Asia Cup Rising Stars, Emerging Teams Asia Cup)
                without opposition-quality adjustment. Must be scouted against top-tier pace before auction bids.
              </div>
            )}
          </div>

          {/* Factual Editorial Narrative */}
          <div className="p-4 rounded-xl border border-slate-200 bg-white shadow-sm">
            <h3 className="text-xs font-mono font-semibold uppercase text-slate-700 mb-2">
              Scouting Assessment &amp; Status
            </h3>
            <p className="text-xs font-sans text-slate-600 leading-relaxed">
              {player.name} ranks #{player.rank} with a composite score of {formatScore(player.score)}{" "}
              (95% CI: {formatScore(player.score_lo)} to {formatScore(player.score_hi)}). Across{" "}
              {player.hp_balls} high-pressure balls, the empirical shrinkage model reduces raw overperformance{" "}
              from {formatScore(isBatter ? batter?.raw_runs_above_exp_per_ball : bowler?.raw_runs_saved_per_ball)}{" "}
              to {formatScore(isBatter ? batter?.shrunk_runs_above_exp_per_ball : bowler?.shrunk_runs_saved_per_ball)}{" "}
              runs per ball to account for sample size.
            </p>
            <div className="mt-2 text-xs font-mono text-slate-500">
              Current squad status: {player.status || "Unrestricted benchmark"}
            </div>
          </div>

          {/* Mandatory "Verify Before Bidding" Checklist */}
          <div className="p-4 rounded-xl border border-amber-300 bg-amber-50/80">
            <div className="flex items-center gap-2 mb-2">
              <EvidenceBadge type="ESTIMATE" />
              <h3 className="text-xs font-mono font-bold uppercase text-amber-900">
                Mandatory Due-Diligence Checklist (Before Bidding)
              </h3>
            </div>
            <p className="text-[11px] font-sans text-amber-800/90 mb-3">
              Data scope limitation: Age, nationality, overseas status, and salaries are NOT present in the
              deliveries dataset. Human verification is required:
            </p>

            <ul className="space-y-2 text-xs font-sans text-slate-700">
              <li className="flex items-start gap-2">
                <span className="font-mono text-amber-700">□</span>
                <span><strong>Age &amp; Date of Birth:</strong> Verify passport and BCCI age records.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-mono text-amber-700">□</span>
                <span><strong>Nationality &amp; Overseas Slot:</strong> Confirm whether player counts against the 8-overseas cap.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-mono text-amber-700">□</span>
                <span><strong>Historical Caps:</strong> Verify any domestic/international caps prior to 2022.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-mono text-amber-700">□</span>
                <span><strong>Retention / Release Status:</strong> Confirm franchise retention list after revised 17 Nov deadline.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-mono text-amber-700">□</span>
                <span><strong>Auction Registration:</strong> Confirm player registered before 23 Nov window closes.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-mono text-amber-700">□</span>
                <span><strong>Official Auction Pool:</strong> Confirm presence in official auction sets on 3 Dec.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
