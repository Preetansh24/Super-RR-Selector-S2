"use client";

import React, { useState, useEffect } from "react";
import { dashboardData, retentionAudit } from "@/lib/data";
import { BatterData, BowlerData } from "@/types/data";
import { slugify } from "@/lib/slugify";

// Navigation & Global instruments
import { Navigation, Mode } from "@/components/Navigation";
import { PulseSpine } from "@/components/PulseSpine";
import { JudgingMap } from "@/components/JudgingMap";
import { JudgeMode } from "@/components/JudgeMode";
import { PressureOverlay } from "@/components/PressureOverlay";
import { PlayerDossier } from "@/components/PlayerDossier";

// Chapters 0 to 11
import { Chapter00_Pulse } from "@/components/chapters/Chapter00_Pulse";
import { Chapter01_WhatIsPressure } from "@/components/chapters/Chapter01_WhatIsPressure";
import { Chapter02_DoesItMatter } from "@/components/chapters/Chapter02_DoesItMatter";
import { Chapter03_PressureGround } from "@/components/chapters/Chapter03_PressureGround";
import { Chapter04_SignalVsNoise } from "@/components/chapters/Chapter04_SignalVsNoise";
import { Chapter05_NerveLineup } from "@/components/chapters/Chapter05_NerveLineup";
import { Chapter06_RetentionAudit } from "@/components/chapters/Chapter06_RetentionAudit";
import { Chapter07_BidBoard } from "@/components/chapters/Chapter07_BidBoard";
import { Chapter08_Robustness } from "@/components/chapters/Chapter08_Robustness";
import { Chapter09_EstablishedBenchmark } from "@/components/chapters/Chapter09_EstablishedBenchmark";
import { Chapter10_Method } from "@/components/chapters/Chapter10_Method";
import { Chapter11_Limits } from "@/components/chapters/Chapter11_Limits";

export default function Home() {
  const [mode, setMode] = useState<Mode>("emerging");
  const [selectedPlayer, setSelectedPlayer] = useState<(BatterData | BowlerData) | null>(null);
  const [selectedRole, setSelectedRole] = useState<"batter" | "bowler">("batter");

  // Overlays
  const [isJudgingMapOpen, setIsJudgingMapOpen] = useState(false);
  const [isJudgeModeActive, setIsJudgeModeActive] = useState(false);
  const [isPressureOverlayActive, setIsPressureOverlayActive] = useState(false);

  // Active top-10 lists based on mode
  const currentBatters =
    mode === "emerging"
      ? dashboardData.emerging.batters
      : dashboardData.benchmark_unrestricted.batters;

  const currentBowlers =
    mode === "emerging"
      ? dashboardData.emerging.bowlers
      : dashboardData.benchmark_unrestricted.bowlers;

  // Deep linking: read #player=<slug> on mount and hashchange
  useEffect(() => {
    const checkHash = () => {
      const hash = window.location.hash;
      if (hash.startsWith("#player=")) {
        const slug = hash.replace("#player=", "").trim().toLowerCase();
        const allPlayers = [
          ...dashboardData.emerging.batters,
          ...dashboardData.emerging.bowlers,
          ...dashboardData.benchmark_unrestricted.batters,
          ...dashboardData.benchmark_unrestricted.bowlers,
        ];
        const match = allPlayers.find((p) => slugify(p.name) === slug);
        if (match) {
          const isBatter =
            dashboardData.emerging.batters.some((b) => b.name === match.name) ||
            dashboardData.benchmark_unrestricted.batters.some((b) => b.name === match.name);
          setSelectedPlayer(match);
          setSelectedRole(isBatter ? "batter" : "bowler");
        }
      }
    };

    checkHash();
    window.addEventListener("hashchange", checkHash);
    return () => window.removeEventListener("hashchange", checkHash);
  }, []);

  // Global hotkey: 'P' to toggle Pressure Overlay
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement
      ) {
        return;
      }
      if (e.key === "p" || e.key === "P") {
        setIsPressureOverlayActive((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleSelectPlayer = (player: BatterData | BowlerData, role: "batter" | "bowler") => {
    setSelectedPlayer(player);
    setSelectedRole(role);
    window.history.pushState(null, "", `#player=${slugify(player.name)}`);
  };

  const handleCloseDossier = () => {
    setSelectedPlayer(null);
    if (window.location.hash.startsWith("#player=")) {
      window.history.pushState(null, "", window.location.pathname);
    }
  };

  // Dossier keyboard navigation: left / right through current list
  const currentList = selectedRole === "batter" ? currentBatters : currentBowlers;
  const currentIdx = selectedPlayer
    ? currentList.findIndex((p) => p.name === selectedPlayer.name)
    : -1;

  const handlePrevPlayer = () => {
    if (currentIdx > 0) {
      handleSelectPlayer(currentList[currentIdx - 1], selectedRole);
    }
  };

  const handleNextPlayer = () => {
    if (currentIdx >= 0 && currentIdx < currentList.length - 1) {
      handleSelectPlayer(currentList[currentIdx + 1], selectedRole);
    }
  };

  const handleJumpToChapter = (chapterId: string) => {
    const el = document.getElementById(chapterId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      window.history.replaceState(null, "", `#${chapterId}`);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#F8FAFD] text-slate-800 selection:bg-[#EA1B86] selection:text-white">
      {/* Ultra-Premium Ambient Background Lighting System */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Top-left royal blue orb */}
        <div className="absolute -top-60 -left-60 w-[800px] h-[800px] rounded-full bg-gradient-radial from-blue-100/60 via-blue-50/30 to-transparent blur-[160px]" />
        {/* Top-right magenta orb */}
        <div className="absolute -top-20 -right-60 w-[700px] h-[700px] rounded-full bg-gradient-radial from-pink-100/50 via-pink-50/25 to-transparent blur-[150px]" />
        {/* Mid-left subtle blue */}
        <div className="absolute top-[35%] -left-60 w-[600px] h-[600px] rounded-full bg-gradient-radial from-blue-50/60 via-indigo-50/20 to-transparent blur-[160px]" />
        {/* Mid-right pink accent */}
        <div className="absolute top-[55%] -right-40 w-[550px] h-[550px] rounded-full bg-gradient-radial from-pink-50/55 via-rose-50/20 to-transparent blur-[140px]" />
        {/* Bottom left finishing bloom */}
        <div className="absolute bottom-0 -left-40 w-[700px] h-[700px] rounded-full bg-gradient-radial from-blue-50/50 via-cyan-50/20 to-transparent blur-[160px]" />
        {/* Bottom right pink bloom */}
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-gradient-radial from-pink-50/50 via-rose-50/20 to-transparent blur-[130px]" />
        {/* Subtle diagonal noise texture overlay */}
        <div className="absolute inset-0 opacity-[0.015]" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")", backgroundSize: "200px" }} />
      </div>

      {/* Persistent Navigation */}
      <Navigation
        mode={mode}
        onModeChange={(m) => setMode(m)}
        onOpenJudgingMap={() => setIsJudgingMapOpen(true)}
        onStartJudgeMode={() => setIsJudgeModeActive(true)}
        isJudgeModeActive={isJudgeModeActive}
        onTogglePressureOverlay={() => setIsPressureOverlayActive((p) => !p)}
        isPressureOverlayActive={isPressureOverlayActive}
      />

      {/* Visual Heartbeat Pulse Spine (Tracking Real Chase) */}
      <PulseSpine balls={dashboardData.example_chase?.balls || []} />

      {/* Main Chapter Stream */}
      <main className="relative z-10 w-full">
        {/* Chapter 0: Hero Pulse */}
        <Chapter00_Pulse data={dashboardData} />

        {/* Chapter 1: What is Pressure? */}
        <Chapter01_WhatIsPressure data={dashboardData} />

        {/* Chapter 2: Does it Matter? (The Proof) */}
        <Chapter02_DoesItMatter data={dashboardData} />

        {/* Chapter 3: The Pressure Ground */}
        <Chapter03_PressureGround data={dashboardData} />

        {/* Chapter 4: Signal vs Noise */}
        <Chapter04_SignalVsNoise data={dashboardData} />

        {/* Chapter 5: The Nerve Lineup (Top 10 Lists) */}
        <Chapter05_NerveLineup
          batters={currentBatters}
          bowlers={currentBowlers}
          onSelectPlayer={handleSelectPlayer}
          isBenchmarkMode={mode === "benchmark"}
        />

        {/* Chapter 6: IPL 2027 Retention & Availability Audit (Hidden in Benchmark mode) */}
        {mode === "emerging" && (
          <Chapter06_RetentionAudit
            audit={retentionAudit}
            battersFullPool={dashboardData.emerging.batters_full_pool}
            bowlersFullPool={dashboardData.emerging.bowlers_full_pool}
          />
        )}

        {/* Chapter 7: The Bid Board (Matrix & Scouting Prototypes) */}
        <Chapter07_BidBoard
          batters={currentBatters}
          bowlers={currentBowlers}
          onSelectPlayer={handleSelectPlayer}
        />

        {/* Chapter 8: Robustness Constellation (15 Specifications) */}
        <Chapter08_Robustness data={dashboardData} />

        {/* Chapter 9: Emerging vs Established (The Eligibility Funnel) */}
        <Chapter09_EstablishedBenchmark
          data={dashboardData}
          onSwitchToBenchmark={() => {
            setMode("benchmark");
            const el = document.getElementById("chapter-5");
            if (el) el.scrollIntoView({ behavior: "smooth" });
          }}
          isBenchmarkMode={mode === "benchmark"}
        />

        {/* Chapter 10: Method Pipeline (8 Stages) */}
        <Chapter10_Method data={dashboardData} />

        {/* Chapter 11: Limits, Trust & Reproducibility */}
        <Chapter11_Limits data={dashboardData} />
      </main>

      {/* Slide-over Judging Map Modal */}
      <JudgingMap
        isOpen={isJudgingMapOpen}
        onClose={() => setIsJudgingMapOpen(false)}
        onJumpToChapter={(id) => {
          setIsJudgingMapOpen(false);
          handleJumpToChapter(id);
        }}
      />

      {/* Guided Judge Mode 60-Second Auto-Tour */}
      <JudgeMode
        isActive={isJudgeModeActive}
        onClose={() => setIsJudgeModeActive(false)}
      />

      {/* Pressure Index Cutoff Reference Overlay */}
      <PressureOverlay
        isOpen={isPressureOverlayActive}
        onClose={() => setIsPressureOverlayActive(false)}
        cutoffs={dashboardData.pressure.cutoffs}
      />

      {/* Full-Height Player Dossier Drawer */}
      <PlayerDossier
        player={selectedPlayer}
        role={selectedRole}
        onClose={handleCloseDossier}
        onPrev={handlePrevPlayer}
        onNext={handleNextPlayer}
      />
    </div>
  );
}
