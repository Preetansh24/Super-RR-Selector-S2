import { BatterData, BowlerData } from "../types/data";
import { parsePlayerStatus } from "./statusParse";

export interface PlanBFallback {
  player: BatterData | BowlerData;
  score: number;
  tier: "A" | "B" | "C" | "—";
  statusCategory: string;
  statusLabel: string;
  p_top10: number;
  rank: number;
  role: "batter" | "bowler";
}

export function getPlanBFallbacks(
  retainedPlayerName: string,
  role: "batter" | "bowler",
  fullPool: (BatterData | BowlerData)[],
  retainedSet: Set<string> = new Set()
): PlanBFallback[] {
  const eligibleCandidates = fullPool.filter((p) => {
    if (p.name === retainedPlayerName) return false;
    if (retainedSet.has(p.name)) return false;
    return true;
  });

  const prioritized: PlanBFallback[] = [];
  const secondary: PlanBFallback[] = [];

  for (const p of eligibleCandidates) {
    const parsed = parsePlayerStatus(p.status, p.ipl_matches, p.name);

    const fallback: PlanBFallback = {
      player: p,
      score: p.score,
      tier: p.tier || "—",
      statusCategory: parsed.category,
      statusLabel: parsed.label,
      p_top10: p.p_top10,
      rank: p.rank,
      role,
    };

    if (parsed.category === "Debutant" || parsed.category === "Released or unsigned") {
      prioritized.push(fallback);
    } else if (parsed.category === "Bench or under-used") {
      secondary.push(fallback);
    }
  }

  const combined = [...prioritized, ...secondary];
  return combined.slice(0, 3);
}
