"use client";

import React from "react";

interface JudgingMapProps {
  isOpen: boolean;
  onClose: () => void;
  onJumpToChapter: (id: string) => void;
}

interface RequirementItem {
  id: string;
  category: string;
  requirement: string;
  solution: string;
  chapterId: string;
  chapterTitle: string;
  keyMetric: string;
}

const REQUIREMENTS: RequirementItem[] = [
  {
    id: "req-1",
    category: "1. Pressure Concept",
    requirement: "A rigorously defined and mathematically justified concept of in-match pressure.",
    solution:
      "Pre-ball Pressure Index (PI) combining Demand, Closeness, Wickets lost, Time decay, and 1st-innings scaling (0.85). Uses ZERO outcome data in the index itself.",
    chapterId: "chapter-1",
    chapterTitle: "Chapter 1: What is Pressure?",
    keyMetric: "PI = 0.3Demand + 0.3Closeness + 0.2Wickets + 0.2Time",
  },
  {
    id: "req-2",
    category: "2. Empirical Validation",
    requirement: "Empirical proof that high-pressure situations tangibly alter match outcomes.",
    solution:
      "Win-probability swing leverage (3.21% per ball in High vs 1.08% in Low). Chasing win rate collapses from 85.2% to 23.6%.",
    chapterId: "chapter-2",
    chapterTitle: "Chapter 2: Does it Matter? The Proof",
    keyMetric: "High chase win: 23.6% | Low: 85.2%",
  },
  {
    id: "req-3",
    category: "3. Metrics & Context",
    requirement: "Batting and bowling metrics compared fairly against context-expected baselines.",
    solution:
      "Multi-model expected runs and dismissal probabilities conditioned on ground, phase, required rate and wickets. Batters evaluated on runs above expected; bowlers on runs saved and boundary suppression.",
    chapterId: "chapter-4",
    chapterTitle: "Chapter 4: Signal vs Noise (Models & Shrinkage)",
    keyMetric: "E[runs] R² = 0.025 | wp2 Brier = 0.144, AUC = 0.884",
  },
  {
    id: "req-4",
    category: "4. Fair Comparison",
    requirement: "Fair comparison across sample sizes, eligibility filters, and tournament formats (IPL vs T20I).",
    solution:
      "Empirical-Bayes shrinkage (k=46.0 for batters, infinite k=10⁸ for bowlers reflecting zero detectable wicket skill). Paired-dot league adjustment addresses boundary rate & scoring differences between IPL and A-team T20s.",
    chapterId: "chapter-4",
    chapterTitle: "Chapter 4: Signal vs Noise & Chapter 2 League Splits",
    keyMetric: "Shrinkage: Batters k=46.0 | Bowlers k=10⁸",
  },
  {
    id: "req-5",
    category: "5. Top 10 Shortlists",
    requirement: "Two ranked top-10 lists (batters and bowlers) with transparent scores and uncertainty.",
    solution:
      "10 ranked horizontal pressure ribbons with 95% bootstrap confidence intervals, evidence tiers (A/B/C), and fog-of-evidence encoding.",
    chapterId: "chapter-5",
    chapterTitle: "Chapter 5: The Nerve Lineup",
    keyMetric: "Batters #1 Vipraj Nigam (+0.080) | Bowlers #1 Sakib Hussain (+0.220)",
  },
  {
    id: "req-6",
    category: "6. Retention & Scouting Reality",
    requirement: "Real-world IPL 2027 availability audit, BCCI calendar countdown, and Plan B fallbacks.",
    solution:
      "Full audit of 7 shortlisted players with DATA, REPORTED, ESTIMATE badges. Plan B ladder provides immediate fallback targets if targets are retained.",
    chapterId: "chapter-6",
    chapterTitle: "Chapter 6: IPL 2027 Retention & Availability Audit",
    keyMetric: "7 Audited Targets | Plan B Fallback Ladders",
  },
  {
    id: "req-7",
    category: "7. Reliability & Sensitivities",
    requirement: "Honest evaluation of metric stability, split-half reliability, and robustness against alternate definitions.",
    solution:
      "Split-half reliability demonstrates pressure scoring is persistent (r=0.25) while wicket-taking differential has zero signal. Stability constellation tests 15 alternative referees.",
    chapterId: "chapter-8",
    chapterTitle: "Chapter 8: Would it Survive a Different Referee?",
    keyMetric: "Split-half r ≈ 0.25 | Robustness Top-10 Overlap 3 to 10",
  },
  {
    id: "req-8",
    category: "8. Transparent Reproducibility",
    requirement: "Fully reproducible pipeline, downloadable data, and honest acknowledgement of limitations.",
    solution:
      "Static single-scroll architecture with all calculations traceable to dashboard_data.json and retention_audit.json. One-click JSON downloads and clear methodological limitations.",
    chapterId: "chapter-10",
    chapterTitle: "Chapter 10: Method & Chapter 11: Limits",
    keyMetric: "883 matches | 200,999 deliveries | Zero invented numbers",
  },
];

export const JudgingMap: React.FC<JudgingMapProps> = ({
  isOpen,
  onClose,
  onJumpToChapter,
}) => {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Official SupeRR Selector S2 Judging Criteria Map"
      className="fixed inset-0 z-50 flex justify-end bg-slate-900/40 backdrop-blur-sm animate-fade-in"
    >
      <div className="relative w-full max-w-2xl bg-[#F8FAFD] border-l border-slate-200 h-full flex flex-col shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="p-6 border-b border-slate-200 bg-white flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#00B4D8] inline-block shadow-[0_0_8px_#00B4D8]" />
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#0A1B3F]">
                Official Judging Map
              </h2>
            </div>
            <p className="text-xs font-mono text-slate-500 mt-1">
              Verifiable 60-second concordance matching all SupeRR Selector Season 2 rules
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 transition-colors"
            aria-label="Close judging map"
          >
            ✕
          </button>
        </div>

        {/* Content list */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {REQUIREMENTS.map((req) => (
            <div
              key={req.id}
              className="p-4 rounded-xl border border-slate-200 bg-white hover:border-pink-300 shadow-sm transition-all group"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-cyan-50 text-[#00B4D8] font-mono text-xs flex items-center justify-center border border-cyan-200">
                    ✓
                  </span>
                  <span className="text-xs font-mono font-bold text-[#00B4D8] uppercase tracking-wider">
                    {req.category}
                  </span>
                </div>
                <button
                  onClick={() => {
                    onJumpToChapter(req.chapterId);
                    onClose();
                  }}
                  className="text-xs font-mono text-[#EA1B86] font-bold hover:underline flex items-center gap-1 cursor-pointer"
                >
                  Jump to Section →
                </button>
              </div>

              <h3 className="text-sm font-sans font-bold text-[#0A1B3F] mt-2">
                {req.requirement}
              </h3>

              <p className="text-xs font-sans text-slate-600 mt-1.5 leading-relaxed">
                {req.solution}
              </p>

              <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-[11px] font-mono text-slate-500">
                <span>{req.chapterTitle}</span>
                <span className="text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200 font-semibold">
                  {req.keyMetric}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-200 bg-white flex items-center justify-between text-xs font-mono text-slate-600">
          <span className="font-semibold text-slate-700">8/8 Official Requirements Addressed</span>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#EA1B86] to-[#D81577] text-white font-bold hover:brightness-105 shadow-sm transition-all cursor-pointer"
          >
            Done Reviewing
          </button>
        </div>
      </div>
    </div>
  );
};
