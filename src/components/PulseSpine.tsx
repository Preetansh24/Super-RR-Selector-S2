"use client";

import React, { useEffect, useState, useMemo } from "react";
import { ExampleChaseBall } from "@/types/data";

interface PulseSpineProps {
  balls: ExampleChaseBall[];
}

export const PulseSpine: React.FC<PulseSpineProps> = ({ balls }) => {
  const [mounted, setMounted] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollHeight <= 0) return;
      const progress = Math.min(1, Math.max(0, window.scrollY / scrollHeight));
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Compute active chase ball index matching current scroll
  const currentBallIndex = useMemo(() => {
    if (!balls || balls.length === 0) return 0;
    const idx = Math.floor(scrollProgress * (balls.length - 1));
    return Math.min(balls.length - 1, Math.max(0, idx));
  }, [scrollProgress, balls]);

  const fallbackBall: ExampleChaseBall = {
    ball_idx: 1,
    over: 1,
    PI: 0.35,
    wp: 0.5,
    pcat: "Low",
    runs_needed: 160,
    balls_left: 120,
    wkts_lost: 0,
    striker_name: "Striker",
    bowler_name: "Bowler",
    bat_runs: 0,
    is_wicket: false,
  };

  const currentBall =
    balls && balls.length > 0
      ? balls[currentBallIndex] || balls[0] || fallbackBall
      : fallbackBall;

  // Generate SVG path for the ECG waveform down the page
  const pathD = useMemo(() => {
    if (!balls || balls.length === 0) return "";
    const totalPoints = balls.length;
    const height = 1000;
    const width = 32;
    const centerX = 16;

    let d = `M ${centerX} 0`;
    for (let i = 0; i < totalPoints; i++) {
      const ball = balls[i];
      const y = (i / (totalPoints - 1)) * height;
      const piNormalized = (ball.PI - 0.2) / 0.5; // roughly 0 to 1
      const isWicket = ball.is_wicket;
      const amplitude = (isWicket ? 14 : 9) * Math.max(0.1, piNormalized);
      const sign = i % 2 === 0 ? 1 : -1;
      const x = centerX + sign * amplitude;

      d += ` L ${x} ${y.toFixed(1)}`;
    }

    return d;
  }, [balls]);

  // Color according to cutoff thresholds from data:
  // Low: < 0.352 (Teal/Cyan) | Moderate: 0.352 - 0.567 (Amber) | High: >= 0.567 (RR Pink)
  const isHigh = currentBall.PI >= 0.567;
  const isLow = currentBall.PI < 0.352;
  const activeColor = isHigh ? "#EA1B86" : isLow ? "#00B4D8" : "#D97706";

  if (!mounted) {
    return (
      <aside
        aria-label="Real match Pressure Index ECG spine"
        className="fixed left-2 sm:left-4 top-24 bottom-12 w-10 sm:w-14 z-30 pointer-events-none hidden md:flex flex-col items-center justify-between opacity-0"
      />
    );
  }

  return (
    <aside
      aria-label="Real match Pressure Index ECG spine"
      className="fixed left-2 sm:left-4 top-24 bottom-12 w-10 sm:w-14 z-30 pointer-events-none hidden md:flex flex-col items-center justify-between"
    >
      {/* Top telemetry indicator */}
      <div
        className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border border-slate-200 bg-white/95 text-slate-800 shadow-md backdrop-blur pointer-events-auto transition-colors duration-300"
        style={{ borderColor: activeColor }}
        title="Real Pressure Index tracking scroll position"
      >
        PI {currentBall.PI.toFixed(2)}
      </div>

      {/* SVG Pulse Line */}
      <div className="relative w-full flex-1 my-2 overflow-hidden flex items-center justify-center">
        <svg
          viewBox="0 0 32 1000"
          preserveAspectRatio="none"
          className="w-8 h-full stroke-current transition-colors duration-300 opacity-60 hover:opacity-100"
          style={{ color: activeColor }}
        >
          {/* Background track */}
          <path
            d={pathD}
            fill="none"
            stroke="#94A3B8"
            strokeWidth="1.2"
            strokeOpacity="0.35"
          />

          {/* Active playhead indicator */}
          <line
            x1="0"
            y1={scrollProgress * 1000}
            x2="32"
            y2={scrollProgress * 1000}
            stroke={activeColor}
            strokeWidth="2"
            strokeDasharray="2,2"
          />
          <circle
            cx="16"
            cy={scrollProgress * 1000}
            r="4.5"
            fill={activeColor}
            className="animate-pulse shadow-lg"
          />
        </svg>
      </div>

      {/* Bottom status badge */}
      <div className="text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded bg-white/90 border border-slate-200 shadow-sm text-slate-600 uppercase">
        Ov {currentBall.over}
      </div>
    </aside>
  );
};
