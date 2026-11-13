"use client";

import React, { useState, useEffect, useRef } from "react";

interface JudgeStep {
  chapterId: string;
  title: string;
  caption: string;
  highlight: string;
  durationSec: number;
}

const TOUR_STEPS: JudgeStep[] = [
  {
    chapterId: "chapter-0",
    title: "1. The Scope & Mission",
    caption:
      "883 matches, 200,999 deliveries, 8 seasons. Pressure is measurable, but pressure-specific talent is faint. Here is who survives once you control for context, luck, and small-sample noise.",
    highlight: "20.1% of all balls are high-pressure",
    durationSec: 8,
  },
  {
    chapterId: "chapter-1",
    title: "2. The Pressure Index (PI)",
    caption:
      "Formula uses ONLY pre-ball state: Demand (30%), Closeness (30%), Wickets (20%), Time (20%). No outcome data leaks into the pressure definition.",
    highlight: "Cutoffs: Moderate ≥ 0.352 | High ≥ 0.567",
    durationSec: 8,
  },
  {
    chapterId: "chapter-2",
    title: "3. Proof Pressure Matters",
    caption:
      "Chasing win rate collapses from 85.2% in Low pressure to 23.6% in High pressure. Single-ball win-probability swing triples from 1.08% to 3.21%.",
    highlight: "Empirical proof of outcome severity",
    durationSec: 8,
  },
  {
    chapterId: "chapter-3",
    title: "4. The Pressure Ground",
    caption:
      "Polar cricket stadium topography: crisis lives where wickets fall early, or where late overs arrive with heavy work left to do.",
    highlight: "Real ball-by-ball empirical ground",
    durationSec: 7,
  },
  {
    chapterId: "chapter-4",
    title: "5. Signal vs Noise & Shrinkage",
    caption:
      "A 25-ball hero does NOT beat a 75-ball steady performer. Empirical-Bayes shrinkage neutralizes small-sample luck. Split-half proves pressure wicket-taking has zero detectable signal.",
    highlight: "Honest reliability: scoring r≈0.25, wickets r≈0",
    durationSec: 9,
  },
  {
    chapterId: "chapter-5",
    title: "6. The Nerve Lineups",
    caption:
      "Vipraj Nigam leads batters (+0.080); Sakib Hussain leads bowlers (+0.220). Fog-of-evidence ribbons show 95% intervals and tier uncertainty before clicking any card.",
    highlight: "10 ranked batters & 10 ranked bowlers",
    durationSec: 9,
  },
  {
    chapterId: "chapter-6",
    title: "7. Retention & Availability Reality",
    caption:
      "7 players audited against playing-XI data. Mukul Choudhary actually played 10 matches (not 7). Hrithik Shokeen & Simarjeet Singh are NOT guaranteed low-cost targets.",
    highlight: "Plan B ladders for retained targets",
    durationSec: 8,
  },
  {
    chapterId: "chapter-8",
    title: "8. Robustness & Limits",
    caption:
      "Tested across 15 referee specifications. Pressure definition is the biggest sensitivity; weights barely matter. Download both JSON files to reproduce all results.",
    highlight: "100% reproducible & audit-ready",
    durationSec: 7,
  },
];

interface JudgeModeProps {
  isActive: boolean;
  onClose: () => void;
}

export const JudgeMode: React.FC<JudgeModeProps> = ({ isActive, onClose }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [secondsRemaining, setSecondsRemaining] = useState(TOUR_STEPS[0].durationSec);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const step = TOUR_STEPS[currentStep];

  // Scroll to chapter on step change
  useEffect(() => {
    if (!isActive) return;
    const el = document.getElementById(step.chapterId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
    setSecondsRemaining(step.durationSec);
  }, [currentStep, isActive, step]);

  // Timer countdown
  useEffect(() => {
    if (!isActive || isPaused) return;

    timerRef.current = setInterval(() => {
      setSecondsRemaining((prev) => {
        if (prev <= 1) {
          if (currentStep < TOUR_STEPS.length - 1) {
            setCurrentStep((c) => c + 1);
            return TOUR_STEPS[currentStep + 1].durationSec;
          } else {
            // Tour finished
            clearInterval(timerRef.current!);
            return 0;
          }
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isActive, isPaused, currentStep]);

  if (!isActive) return null;

  const handleNext = () => {
    if (currentStep < TOUR_STEPS.length - 1) {
      setCurrentStep((c) => c + 1);
    } else {
      onClose();
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep((c) => c - 1);
    }
  };

  return (
    <div
      role="region"
      aria-label="Judge 60-Second Guided Tour Controller"
      className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:w-[480px] z-50 bg-white/95 border-2 border-[#EA1B86] rounded-2xl p-5 shadow-[0_8px_32px_rgba(234,27,134,0.25)] backdrop-blur-md animate-fade-in"
    >
      {/* Header bar */}
      <div className="flex items-center justify-between border-b border-slate-200 pb-2 mb-3">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#EA1B86] animate-ping" />
          <span className="text-xs font-mono font-bold tracking-widest uppercase text-[#EA1B86]">
            Judge Tour • Step {currentStep + 1} of {TOUR_STEPS.length}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-slate-500">
            {secondsRemaining}s remaining
          </span>
          <button
            onClick={onClose}
            className="text-xs text-slate-400 hover:text-slate-700 p-1"
            title="Exit tour"
          >
            ✕
          </button>
        </div>
      </div>

      {/* Progress track */}
      <div className="w-full bg-slate-100 h-1.5 rounded-full mb-3 overflow-hidden">
        <div
          className="bg-gradient-to-r from-[#EA1B86] to-[#00B4D8] h-full transition-all duration-300"
          style={{
            width: `${((currentStep + 1) / TOUR_STEPS.length) * 100}%`,
          }}
        />
      </div>

      {/* Caption Content */}
      <div>
        <h4 className="font-serif text-lg font-bold text-[#0A1B3F]">{step.title}</h4>
        <p className="text-xs font-sans text-slate-600 mt-1 leading-relaxed">
          {step.caption}
        </p>
        <div className="mt-2 text-[11px] font-mono text-[#00B4D8] bg-cyan-50 border border-cyan-200 px-2 py-1 rounded font-semibold">
          Key Takeaway: {step.highlight}
        </div>
      </div>

      {/* Tour Controls */}
      <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-200 text-xs font-mono">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsPaused(!isPaused)}
            className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 transition-colors"
          >
            {isPaused ? "▶ Resume" : "⏸ Pause"}
          </button>
          <button
            onClick={handlePrev}
            disabled={currentStep === 0}
            className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 disabled:opacity-40 disabled:cursor-not-allowed text-slate-700 border border-slate-200"
          >
            ← Prev
          </button>
          <button
            onClick={handleNext}
            className="px-3 py-1 rounded-lg bg-gradient-to-r from-[#EA1B86] to-[#D81577] hover:brightness-105 text-white font-bold shadow-sm shadow-pink-500/20"
          >
            {currentStep === TOUR_STEPS.length - 1 ? "Finish Tour" : "Next →"}
          </button>
        </div>
        <button
          onClick={onClose}
          className="text-slate-500 hover:text-slate-800 underline cursor-pointer"
        >
          Stop Tour
        </button>
      </div>
    </div>
  );
};
