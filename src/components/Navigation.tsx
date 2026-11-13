"use client";

import React, { useState, useEffect } from "react";

export type Mode = "emerging" | "benchmark";

interface NavigationProps {
  mode: Mode;
  onModeChange: (m: Mode) => void;
  onOpenJudgingMap: () => void;
  onStartJudgeMode: () => void;
  isJudgeModeActive: boolean;
  onTogglePressureOverlay: () => void;
  isPressureOverlayActive: boolean;
}

const CHAPTERS = [
  { id: "chapter-0", label: "0. The Pulse", short: "Pulse" },
  { id: "chapter-1", label: "1. What is Pressure?", short: "Index" },
  { id: "chapter-2", label: "2. Does it Matter?", short: "Proof" },
  { id: "chapter-3", label: "3. The Pressure Ground", short: "Ground" },
  { id: "chapter-4", label: "4. Signal vs Noise", short: "Shrink" },
  { id: "chapter-5", label: "5. The Nerve Lineup", short: "Top 10" },
  { id: "chapter-6", label: "6. Retention & Audit", short: "Audit", emergingOnly: true },
  { id: "chapter-7", label: "7. The Bid Board", short: "Bid" },
  { id: "chapter-8", label: "8. Robustness Constellation", short: "Check" },
  { id: "chapter-9", label: "9. Emerging vs Established", short: "Funnel" },
  { id: "chapter-10", label: "10. Method Pipeline", short: "Pipeline" },
  { id: "chapter-11", label: "11. Limits & Trust", short: "Limits" },
];

export const Navigation: React.FC<NavigationProps> = ({
  mode,
  onModeChange,
  onOpenJudgingMap,
  onStartJudgeMode,
  isJudgeModeActive,
  onTogglePressureOverlay,
  isPressureOverlayActive,
}) => {
  const [activeChapter, setActiveChapter] = useState("chapter-0");
  const [copied, setCopied] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Track active chapter during scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveChapter(entry.target.id);
          }
        });
      },
      { threshold: 0.35 }
    );

    CHAPTERS.forEach((c) => {
      const el = document.getElementById(c.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [mode]);

  // Track scroll progress for the progress bar
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.body.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setScrollProgress(Math.min(scrollTop / docHeight, 1));
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // initial call
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToChapter = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      window.history.replaceState(null, "", `#${id}`);
    }
  };

  const handleCopyLink = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-white/85 backdrop-blur-xl border-b border-slate-200/80 px-3 sm:px-6 py-2.5 transition-all shadow-[0_4px_20px_-4px_rgba(10,27,63,0.06)]">
      {/* Scroll Progress Bar */}
      <div
        className="absolute bottom-0 left-0 h-[2px] transition-all duration-100"
        style={{
          width: `${scrollProgress * 100}%`,
          background: "linear-gradient(90deg, #EA1B86, #0A1B3F)",
        }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-4">
        {/* Wordmark with Official RR Crest */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => scrollToChapter("chapter-0")}
            className="flex items-center gap-2.5 text-left group cursor-pointer focus:outline-none"
          >
            {/* RR Shield Monogram with animated glow ring */}
            <div className="relative flex items-center justify-center">
              {/* Glow ring (animate-pulse) */}
              <span
                className="absolute w-11 h-11 rounded-xl bg-[#EA1B86] animate-pulse"
                style={{ opacity: 0.15 }}
                aria-hidden="true"
              />
              <div className="relative w-8 h-8 rounded-lg bg-gradient-to-br from-[#0A1B3F] to-[#1E40AF] p-0.5 shadow-sm flex items-center justify-center">
                <div className="w-full h-full rounded-[6px] bg-[#0A1B3F] flex items-center justify-center font-serif font-black text-xs text-[#EA1B86] tracking-tighter">
                  RR
                </div>
              </div>
            </div>

            <div>
              <span className="block font-serif text-sm sm:text-base font-extrabold tracking-tight text-[#0A1B3F] group-hover:text-[#EA1B86] transition-colors leading-tight">
                WHO HOLDS THEIR <em className="italic font-bold text-[#EA1B86]">NERVE?</em>
              </span>
              <span className="block text-[9px] font-mono tracking-widest uppercase text-slate-500 font-medium">
                Rajasthan Royals • SupeRR Selector S2
              </span>
            </div>
          </button>
        </div>

        {/* Chapter Rail - Luxury Dots with hover tooltips */}
        <nav
          aria-label="Chapter quick navigation"
          className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-100/80 border border-slate-200/90"
        >
          {CHAPTERS.filter((c) => !c.emergingOnly || mode === "emerging").map((c) => {
            const isActive = activeChapter === c.id;
            return (
              <button
                key={c.id}
                onClick={() => scrollToChapter(c.id)}
                className="group relative p-1.5 focus:outline-none"
                aria-label={c.label}
              >
                <span
                  className={`block rounded-full transition-all duration-300 ${
                    isActive
                      ? "w-2.5 h-2.5 bg-[#EA1B86] scale-[1.6] shadow-[0_0_10px_rgba(234,27,134,0.7),0_0_20px_rgba(234,27,134,0.3)]"
                      : "w-2.5 h-2.5 bg-slate-300 hover:bg-slate-500"
                  }`}
                />
                {/* Tooltip */}
                <span className="absolute top-full mt-2 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-lg bg-[#0A1B3F] border border-slate-700 text-[11px] font-mono text-white whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity shadow-xl">
                  {c.label}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2.5">
          {/* Mode Switch: Emerging (Default) | Established */}
          <div
            className="flex items-center p-0.5 rounded-xl bg-slate-100 border border-slate-200 text-xs font-mono"
            role="radiogroup"
            aria-label="Player talent cohort mode"
          >
            <button
              onClick={() => onModeChange("emerging")}
              className={`px-3 py-1 rounded-lg transition-all cursor-pointer font-semibold ${
                mode === "emerging"
                  ? "bg-[#EA1B86] text-white shadow-[0_0_12px_rgba(234,27,134,0.4)]"
                  : "text-slate-600 hover:text-slate-900"
              }`}
              role="radio"
              aria-checked={mode === "emerging"}
            >
              Emerging
            </button>
            <button
              onClick={() => onModeChange("benchmark")}
              className={`px-3 py-1 rounded-lg transition-all cursor-pointer font-semibold ${
                mode === "benchmark"
                  ? "bg-[#0A1B3F] text-white shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
              role="radio"
              aria-checked={mode === "benchmark"}
            >
              Established
            </button>
          </div>

          {/* Judging Map Modal Trigger */}
          <button
            onClick={onOpenJudgingMap}
            className="px-2.5 py-1.5 rounded-xl border border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50 text-xs font-mono font-medium text-slate-700 transition-colors cursor-pointer flex items-center gap-1.5 shadow-sm"
            title="Open official competition judging criteria map"
          >
            <span className="w-2 h-2 rounded-full bg-[#00B4D8] inline-block shadow-sm" />
            <span className="hidden sm:inline">Judging</span> Map
          </button>

          {/* Judge Mode 60s Tour */}
          <button
            onClick={onStartJudgeMode}
            className={`px-3 py-1.5 rounded-xl border text-xs font-mono font-semibold transition-all cursor-pointer flex items-center gap-1.5 shadow-sm ${
              isJudgeModeActive
                ? "bg-[#EA1B86] border-[#EA1B86] text-white shadow-[0_0_15px_rgba(234,27,134,0.4)]"
                : "border-[#EA1B86]/30 bg-pink-50 text-[#EA1B86] hover:bg-pink-100/80"
            }`}
            title="Start 60-second guided judge tour"
          >
            <svg
              className="w-3.5 h-3.5 fill-current"
              viewBox="0 0 24 24"
            >
              <polygon points="5 3 19 12 5 21 5 3" />
            </svg>
            <span className="hidden md:inline">Judge Mode</span>
          </button>

          {/* Press P Overlay button */}
          <button
            onClick={onTogglePressureOverlay}
            className={`px-2 py-1.5 rounded-xl border text-xs font-mono transition-colors hidden xl:flex items-center gap-1 shadow-sm ${
              isPressureOverlayActive
                ? "border-amber-400 bg-amber-50 text-amber-700 font-bold"
                : "border-slate-200 bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-50"
            }`}
            title="Toggle Pressure Index cutoffs overlay (Press 'P')"
          >
            <kbd className="px-1 py-0.5 rounded bg-slate-100 border border-slate-300 text-[10px] text-slate-700 font-bold">
              P
            </kbd>
            <span className="text-[11px]">Cutoffs</span>
          </button>

          {/* Copy Link */}
          <button
            onClick={handleCopyLink}
            className="p-1.5 rounded-xl border border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50 text-slate-600 hover:text-slate-900 transition-colors cursor-pointer shadow-sm"
            title="Copy permalink"
            aria-label="Copy permalink"
          >
            {copied ? (
              <span className="text-[#00B4D8] text-xs font-mono px-1 font-bold">Copied!</span>
            ) : (
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
                />
              </svg>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
