"use client";

import React, { useState, useMemo } from "react";
import { RetentionAudit, BatterData, BowlerData, AuditedPlayer } from "@/types/data";
import { getCalendarEventStatuses } from "@/lib/countdown";
import { getPlanBFallbacks, PlanBFallback } from "@/lib/planB";
import { formatScore, formatPercent } from "@/lib/formatters";
import { EvidenceBadge } from "../EvidenceBadge";

interface Chapter06Props {
  audit: RetentionAudit;
  battersFullPool: BatterData[];
  bowlersFullPool: BowlerData[];
}

export const Chapter06_RetentionAudit: React.FC<Chapter06Props> = ({
  audit,
  battersFullPool,
  bowlersFullPool,
}) => {
  // Calendar statuses computed consistently across SSR and client using audit.as_of
  const calendarEvents = useMemo(() => {
    return getCalendarEventStatuses(
      audit.calendar.items,
      audit.as_of ? new Date(audit.as_of) : undefined
    );
  }, [audit.calendar.items, audit.as_of]);

  // Plan B toggle state: tracks which audited players are assumed retained
  const [assumedRetained, setAssumedRetained] = useState<Record<string, boolean>>({
    "Sakib Hussain": true,
    "Vipraj Nigam": true,
  });

  const toggleAssumeRetained = (name: string) => {
    setAssumedRetained((prev) => ({
      ...prev,
      [name]: !prev[name],
    }));
  };

  // Separate players into "Active 2026 franchise" vs "No 2026 squad"
  const franchisePlayers = audit.players.filter((p) => p.franchise_2026 !== null);
  const unattachedPlayers = audit.players.filter((p) => p.franchise_2026 === null);

  // Helper: left border class based on retention_risk
  const riskBorderClass = (risk: string | null | undefined) => {
    if (risk === "High") return "border-l-4 border-red-400";
    if (risk === "Moderate") return "border-l-4 border-amber-400";
    return "border-l-4 border-teal-400";
  };

  // Helper: dot color for calendar status
  const calendarDotColor = (evt: { isPast: boolean; isSuperseded: boolean }) => {
    if (evt.isSuperseded) return "bg-slate-300";
    if (evt.isPast) return "bg-slate-400";
    return "bg-[#EA1B86]";
  };

  return (
    <section
      id="chapter-6"
      className="py-24 px-4 sm:px-8 max-w-7xl mx-auto"
      aria-label="Chapter 6: IPL 2027 Retention & Availability Audit"
    >
      {/* Gradient divider */}
      <div className="h-px w-full mb-16 bg-gradient-to-r from-transparent via-pink-200 to-transparent" />

      {/* Chapter Title & Header */}
      <div className="mb-10">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-pink-50 to-white border border-pink-200 text-xs font-mono font-bold tracking-widest text-[#EA1B86] uppercase shadow-sm">
            <span className="w-2 h-2 rounded-full bg-[#EA1B86] shadow-[0_0_6px_rgba(234,27,134,0.6)]" />
            Chapter 06
          </span>
          <span className="text-xs font-mono font-semibold px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-700 shadow-xs">
            Audit As Of: {audit.as_of}
          </span>
        </div>
        <h2 className="font-serif text-4xl sm:text-5xl font-bold text-[#0A1B3F] mt-3">
          IPL 2027 Retention &amp; Availability Audit
        </h2>
        <p className="text-base sm:text-lg font-sans text-slate-600 mt-2 max-w-3xl leading-relaxed">
          A scout cannot bid on a player who is already retained. Every audit statement below is
          badged with an evidence tier: solid DATA from the delivery records, hollow REPORTED from
          press accounts, and dashed ESTIMATES for risk judgements.
        </p>

        {/* Evidence Grade Legend */}
        <div className="mt-5 flex flex-wrap items-center gap-4 p-4 rounded-2xl border border-slate-200 bg-white text-xs font-mono shadow-xs">
          <span className="text-slate-500 font-bold uppercase">Evidence Badging Standard:</span>
          <EvidenceBadge type="DATA">Checked against supplied playing-XI CSVs</EvidenceBadge>
          <EvidenceBadge type="REPORTED">From external media reports (unverified)</EvidenceBadge>
          <EvidenceBadge type="ESTIMATE">Analyst probability judgement</EvidenceBadge>
        </div>
      </div>

      {/* Part A: The Countdown Horizontal Calendar Strip */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-sm mb-12 hover:-translate-y-0.5 hover:shadow-xl transition-all duration-300">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 pb-4 mb-6">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-slate-200 to-transparent absolute left-0 right-0" style={{ display: 'none' }} />
          <div>
            <span className="text-xs font-mono text-[#EA1B86] uppercase font-bold tracking-wide">
              Part A • Timeline
            </span>
            <h3 className="font-serif text-2xl font-bold text-[#0A1B3F]">
              Road to Goa: IPL 2027 Mini-Auction Milestones
            </h3>
          </div>
          <span className="text-xs font-mono text-slate-500 font-semibold bg-slate-100 px-3 py-1 rounded-full border border-slate-200">
            Live Auction Countdown
          </span>
        </div>
        {/* Gradient divider inside card */}
        <div className="h-px w-full mb-6 bg-gradient-to-r from-transparent via-slate-200 to-transparent" />

        {/* Horizontal Calendar Items */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {calendarEvents.map((evt) => (
            <div
              key={evt.date + evt.event}
              className={`p-4 rounded-2xl border transition-all ${
                evt.isSuperseded
                  ? "border-slate-200 bg-slate-50/60 opacity-60 line-through"
                  : evt.isPast
                  ? "border-slate-200 bg-slate-50 text-slate-600"
                  : "border-pink-200 bg-pink-50/50 shadow-xs"
              }`}
            >
              <div className="flex items-center justify-between text-xs font-mono mb-1.5">
                <div className="flex items-center gap-1.5">
                  <span className={`w-2 h-2 rounded-full ${calendarDotColor(evt)}`} />
                  <span className="font-bold text-[#0A1B3F]">{evt.date}</span>
                </div>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    evt.isSuperseded
                      ? "bg-slate-200 text-slate-500"
                      : evt.isPast
                      ? "bg-slate-200 text-slate-700"
                      : "bg-[#EA1B86] text-white"
                  }`}
                >
                  {evt.statusLabel}
                </span>
              </div>
              <div className="text-xs font-sans font-semibold text-slate-800 leading-snug">
                {evt.event}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Part B: Retention Risk Board */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-sm mb-12 hover:-translate-y-0.5 hover:shadow-xl transition-all duration-300">
        <div className="pb-4 mb-6">
          <span className="text-xs font-mono text-[#00B4D8] uppercase font-bold tracking-wide">
            Part B • Audit Roster
          </span>
          <h3 className="font-serif text-2xl font-bold text-[#0A1B3F]">
            The 7 Shortlisted Targets: Franchise &amp; Availability
          </h3>
          <p className="text-xs font-sans text-slate-500 mt-1">
            Scouting reality checks across our highest ranked emerging batters and bowlers.
          </p>
        </div>
        {/* Gradient divider inside card */}
        <div className="h-px w-full mb-6 bg-gradient-to-r from-transparent via-slate-200 to-transparent" />

        {/* Players with Franchise Contracts */}
        <div className="mb-6">
          <h4 className="text-xs font-mono font-bold uppercase text-slate-600 mb-3">
            Contracted to IPL 2026 Franchise (Retention Risk Exists)
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {franchisePlayers.map((p) => (
              <div
                key={p.name}
                className={`p-5 rounded-2xl bg-slate-50 border border-slate-200 shadow-xs space-y-3 hover:-translate-y-0.5 hover:shadow-xl transition-all duration-300 ${riskBorderClass(p.retention_risk)}`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span className="font-serif font-bold text-lg text-[#0A1B3F] block">
                      {p.name}
                    </span>
                    <span className="text-xs font-mono text-slate-600 font-semibold">
                      {p.franchise_2026}
                    </span>
                  </div>
                  <span
                    className={`text-xs font-mono font-bold px-3 py-1 rounded-full border ${
                      p.retention_risk === "High"
                        ? "bg-pink-100 border-pink-300 text-pink-800"
                        : p.retention_risk === "Moderate"
                        ? "bg-amber-100 border-amber-300 text-amber-800"
                        : "bg-teal-100 border-teal-300 text-teal-800"
                    }`}
                  >
                    {p.retention_risk} Retention Risk
                  </span>
                </div>

                <div className="space-y-1.5 text-xs font-sans">
                  {p.verified_in_data.map((stmt, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <EvidenceBadge type="DATA" className="mt-0.5" />
                      <span className="text-slate-700">{stmt}</span>
                    </div>
                  ))}
                  {p.reported_external?.map((stmt, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <EvidenceBadge type="REPORTED" className="mt-0.5" />
                      <span className="text-slate-600">{stmt}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-2 border-t border-slate-200/80 text-xs font-sans text-slate-600 italic">
                  <strong>Scouting Implication:</strong> {p.implication}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Players with No 2026 Squad */}
        <div>
          <h4 className="text-xs font-mono font-bold uppercase text-slate-600 mb-3">
            Unattached / No 2026 Squad (Open Auction Candidates)
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {unattachedPlayers.map((p) => (
              <div
                key={p.name}
                className="p-5 rounded-2xl bg-slate-50 border-l-4 border-teal-400 border border-slate-200 shadow-xs space-y-3 hover:-translate-y-0.5 hover:shadow-xl transition-all duration-300"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span className="font-serif font-bold text-lg text-[#0A1B3F] block">
                      {p.name}
                    </span>
                    <span className="text-xs font-mono text-emerald-700 font-semibold">
                      Open Auction Pool Candidate
                    </span>
                  </div>
                  <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-teal-100 border border-teal-300 text-teal-800">
                    Low Risk
                  </span>
                </div>

                <div className="space-y-1.5 text-xs font-sans">
                  {p.verified_in_data.map((stmt, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <EvidenceBadge type="DATA" className="mt-0.5" />
                      <span className="text-slate-700">{stmt}</span>
                    </div>
                  ))}
                  {p.reported_external?.map((stmt, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <EvidenceBadge type="REPORTED" className="mt-0.5" />
                      <span className="text-slate-600">{stmt}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-2 border-t border-slate-200/80 text-xs font-sans text-slate-600 italic">
                  <strong>Scouting Implication:</strong> {p.implication}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Part C: Interactive Plan B Fallback Ladder */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-sm mb-12 hover:-translate-y-0.5 hover:shadow-xl transition-all duration-300">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 pb-4 mb-6">
          <div>
            <span className="text-xs font-mono text-[#EA1B86] uppercase font-bold tracking-wide">
              Part C • Contingency Engine
            </span>
            <h3 className="font-serif text-2xl font-bold text-[#0A1B3F]">
              Interactive Plan B Fallback Ladder
            </h3>
            <p className="text-xs font-sans text-slate-500 mt-1">
              If an IPL franchise retains our target on 17 Nov, who do Royals bid on next?
            </p>
          </div>
        </div>
        {/* Gradient divider inside card */}
        <div className="h-px w-full mb-6 bg-gradient-to-r from-transparent via-slate-200 to-transparent" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Batters Plan B */}
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="font-serif font-bold text-base text-[#0A1B3F] block">
                  Target: Vipraj Nigam (Rank #1 Batter)
                </span>
                <span className="text-xs font-mono text-slate-500">
                  Status: DC 2026 Squad • Score: {formatScore(0.08)}
                </span>
              </div>
              <button
                onClick={() => toggleAssumeRetained("Vipraj Nigam")}
                className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer shadow-xs bg-gradient-to-r hover:brightness-105 ${
                  assumedRetained["Vipraj Nigam"]
                    ? "from-[#EA1B86] to-[#D81577] text-white"
                    : "from-white to-slate-50 border border-slate-300 text-slate-700"
                }`}
              >
                {assumedRetained["Vipraj Nigam"] ? "✓ Assumed Retained" : "Mark Retained"}
              </button>
            </div>

            {assumedRetained["Vipraj Nigam"] ? (
              <div className="space-y-2.5">
                <span className="text-xs font-mono text-slate-600 font-bold block uppercase tracking-wide">
                  Top 3 Fallback Targets (plan_b_logic: Debutant/Released first):
                </span>
                {getPlanBFallbacks("Vipraj Nigam", "batter", battersFullPool).map((fb, idx) => (
                  <div
                    key={fb.player.name}
                    className="p-3.5 rounded-xl bg-white border border-slate-200 flex items-center justify-between text-xs font-mono shadow-xs hover:-translate-y-0.5 hover:shadow-xl transition-all duration-300"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-[#0A1B3F]">
                          {idx + 1}. {fb.player.name}
                        </span>
                        <span className="text-[10px] px-2 py-0.5 rounded-full border border-pink-200 bg-pink-50 text-pink-700 font-bold">
                          Tier {fb.tier}
                        </span>
                        <span className="text-[10px] text-slate-500 font-sans">{fb.statusLabel}</span>
                      </div>
                      <div className="text-[10px] text-slate-500 mt-0.5">
                        P(Top 10): {formatPercent(fb.p_top10)} • Score: {formatScore(fb.score)}
                      </div>
                    </div>
                    <span className="text-[#EA1B86] font-bold">Pick #{idx + 1}</span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-4 rounded-xl bg-white border border-slate-200 text-xs font-mono text-slate-500">
                Vipraj Nigam is currently assumed available at auction.
              </div>
            )}
          </div>

          {/* Bowlers Plan B */}
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="font-serif font-bold text-base text-[#0A1B3F] block">
                  Target: Sakib Hussain (Rank #1 Bowler)
                </span>
                <span className="text-xs font-mono text-slate-500">
                  Status: KKR 2026 Squad • Score: {formatScore(0.22)}
                </span>
              </div>
              <button
                onClick={() => toggleAssumeRetained("Sakib Hussain")}
                className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer shadow-xs bg-gradient-to-r hover:brightness-105 ${
                  assumedRetained["Sakib Hussain"]
                    ? "from-[#0A1B3F] to-[#1a3268] text-white"
                    : "from-white to-slate-50 border border-slate-300 text-slate-700"
                }`}
              >
                {assumedRetained["Sakib Hussain"] ? "✓ Assumed Retained" : "Mark Retained"}
              </button>
            </div>

            {assumedRetained["Sakib Hussain"] ? (
              <div className="space-y-2.5">
                <span className="text-xs font-mono text-slate-600 font-bold block uppercase tracking-wide">
                  Top 3 Fallback Targets (plan_b_logic: Debutant/Released first):
                </span>
                {getPlanBFallbacks("Sakib Hussain", "bowler", bowlersFullPool).map((fb, idx) => (
                  <div
                    key={fb.player.name}
                    className="p-3.5 rounded-xl bg-white border border-slate-200 flex items-center justify-between text-xs font-mono shadow-xs hover:-translate-y-0.5 hover:shadow-xl transition-all duration-300"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-[#0A1B3F]">
                          {idx + 1}. {fb.player.name}
                        </span>
                        <span className="text-[10px] px-2 py-0.5 rounded-full border border-teal-200 bg-teal-50 text-teal-800 font-bold">
                          Tier {fb.tier}
                        </span>
                        <span className="text-[10px] text-slate-500 font-sans">{fb.statusLabel}</span>
                      </div>
                      <div className="text-[10px] text-slate-500 mt-0.5">
                        P(Top 10): {formatPercent(fb.p_top10)} • Score: {formatScore(fb.score)}
                      </div>
                    </div>
                    <span className="text-[#00B4D8] font-bold">Pick #{idx + 1}</span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-4 rounded-xl bg-white border border-slate-200 text-xs font-mono text-slate-500">
                Sakib Hussain is currently assumed available at auction.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Part D: Claim Check (Visible Struck-Through Corrections) */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-sm mb-12 hover:-translate-y-0.5 hover:shadow-xl transition-all duration-300">
        <div className="pb-4 mb-6">
          <span className="text-xs font-mono text-[#EA1B86] uppercase font-bold tracking-wide">
            Part D • Integrity Check
          </span>
          <h3 className="font-serif text-2xl font-bold text-[#0A1B3F]">
            External Claim Check vs Verified Data
          </h3>
          <p className="text-xs font-sans text-slate-500 mt-1">
            Auditing third-party scouting claims against ground-truth playing-XI delivery records:
          </p>
        </div>
        {/* Gradient divider inside card */}
        <div className="h-px w-full mb-6 bg-gradient-to-r from-transparent via-slate-200 to-transparent" />

        <div className="space-y-4">
          {/* Mukul Choudhary Correction */}
          <div className="p-5 rounded-2xl border-l-4 border-red-400 border border-pink-200 bg-pink-50/50 space-y-1">
            <div className="flex items-center gap-2 mb-1">
              <span className="font-serif font-bold text-base text-[#0A1B3F]">
                Mukul Choudhary (LSG Batter #5)
              </span>
              <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-pink-100 border border-pink-300 text-pink-800">
                CONTRADICTED BY DATA
              </span>
            </div>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 text-xs font-sans">
              <span className="line-through text-slate-400">
                Supplied Claim: &ldquo;Played seven games for LSG in 2026&rdquo;
              </span>
              <span className="text-emerald-700 font-bold">
                → Data Fact: Playing-XI records verify exactly 10 matches in 2026 (120 balls, 170 runs).
              </span>
            </div>
          </div>

          {/* Akash Madhwal Verification */}
          <div className="p-5 rounded-2xl border-l-4 border-teal-400 border border-slate-200 bg-slate-50 space-y-1">
            <div className="flex items-center gap-2 mb-1">
              <span className="font-serif font-bold text-base text-[#0A1B3F]">
                Akash Madhwal (CSK Bowler #6)
              </span>
              <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-teal-100 border border-teal-300 text-teal-800">
                VERIFIED IN DATA
              </span>
            </div>
            <p className="text-xs font-sans text-slate-600">
              Listed on CSK 2026 squad list, but zero playing-XI appearances recorded in 2026 (benched).
              Previous 2025 Rajasthan Royals campaign (4 matches) is verified in the dataset.
            </p>
          </div>

          {/* Hrithik Shokeen & Simarjeet Singh Pool Claim Correction */}
          <div className="p-5 rounded-2xl border-l-4 border-amber-400 border border-amber-200 bg-amber-50/50 space-y-1">
            <div className="flex items-center gap-2 mb-1">
              <span className="font-serif font-bold text-base text-[#0A1B3F]">
                Hrithik Shokeen &amp; Simarjeet Singh
              </span>
              <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-amber-100 border border-amber-300 text-amber-800">
                UNSUPPORTED EXTENSION
              </span>
            </div>
            <div className="space-y-1 text-xs font-sans">
              <div className="line-through text-slate-400">
                Supplied Claim: &ldquo;Confirmed auction pool targets and guaranteed low-cost buys&rdquo;
              </div>
              <p className="text-amber-900 font-medium">
                → Data Check: Records only establish they were not on any 2026 squad. Whether they register
                (window closes 23 Nov) and are shortlisted is unconfirmed until 3 Dec. Additionally, Hrithik&apos;s
                composite score is at or below zero (-0.001) and he fills rank 10 only to complete the list.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Part E: What This Audit Cannot Tell You */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-sm hover:-translate-y-0.5 hover:shadow-xl transition-all duration-300">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-serif text-xl font-bold text-[#0A1B3F]">
            Part E • What This Audit Cannot Tell You
          </h3>
          <span className="text-xs font-mono font-bold text-amber-700 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
            Re-run this page after 17 Nov when retention lists are public
          </span>
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-sans text-slate-600">
          {audit.not_covered.map((item, i) => (
            <li key={i} className="flex items-center gap-2 p-3 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-[#EA1B86] font-mono font-bold">✕</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
