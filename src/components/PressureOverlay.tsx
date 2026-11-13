"use client";

import React, { useEffect } from "react";

interface PressureOverlayProps {
  isActive?: boolean;
  isOpen?: boolean;
  onClose: () => void;
  cutoffs: {
    low_moderate: number;
    moderate_high: number;
  };
}

export const PressureOverlay: React.FC<PressureOverlayProps> = ({
  isActive,
  isOpen,
  onClose,
  cutoffs,
}) => {
  const active = isActive ?? isOpen ?? false;

  // Listen for keydown 'P' / 'p' or Esc
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      if (e.key === "Escape" && active) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [active, onClose]);

  if (!active) return null;

  return (
    <div
      role="region"
      aria-label="Pressure Index Global Cutoffs Legend"
      className="fixed bottom-6 left-6 z-50 p-4 rounded-xl border border-pink-200 bg-white/95 shadow-[0_8px_30px_rgba(10,27,63,0.12)] backdrop-blur-md max-w-sm animate-fade-in text-xs font-mono"
    >
      <div className="flex items-center justify-between border-b border-slate-200 pb-2 mb-2">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#EA1B86] animate-pulse" />
          <span className="font-bold text-[#EA1B86] uppercase tracking-wider">
            Pressure Index Reference
          </span>
        </div>
        <button
          onClick={onClose}
          className="text-slate-400 hover:text-slate-700 text-xs px-1 cursor-pointer"
          aria-label="Close cutoffs overlay"
        >
          ✕
        </button>
      </div>

      <p className="text-[11px] font-sans text-slate-600 mb-3">
        Pre-ball Pressure Index (0.0 to 1.0) divides every delivery into three objective difficulty regimes:
      </p>

      <div className="space-y-2">
        <div className="flex items-center justify-between p-2 rounded-lg bg-cyan-50 border border-cyan-200">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#00B4D8]" />
            <span className="font-bold text-[#00B4D8]">Low Pressure</span>
          </div>
          <span className="text-slate-700 font-semibold">PI &lt; {cutoffs.low_moderate.toFixed(3)}</span>
        </div>

        <div className="flex items-center justify-between p-2 rounded-lg bg-amber-50 border border-amber-200">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
            <span className="font-bold text-amber-700">Moderate Pressure</span>
          </div>
          <span className="text-slate-700 font-semibold">
            {cutoffs.low_moderate.toFixed(3)} – {cutoffs.moderate_high.toFixed(3)}
          </span>
        </div>

        <div className="flex items-center justify-between p-2 rounded-lg bg-pink-50 border border-pink-200">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#EA1B86]" />
            <span className="font-bold text-[#EA1B86]">High Pressure</span>
          </div>
          <span className="text-slate-700 font-semibold">PI &ge; {cutoffs.moderate_high.toFixed(3)}</span>
        </div>
      </div>

      <div className="mt-3 text-[10px] text-slate-500 text-center">
        Press <kbd className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200 font-mono">P</kbd> or <kbd className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200 font-mono">Esc</kbd> to dismiss overlay
      </div>
    </div>
  );
};
