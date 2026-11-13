export type PlayerStatusCategory =
  | "Debutant"
  | "Bench or under-used"
  | "Released or unsigned"
  | "Active squad";

export interface ParsedStatus {
  category: PlayerStatusCategory;
  label: string;
  badgeClass: string;
  isAvailableTarget: boolean;
}

/**
 * Parses raw status string from dataset into a normalized status category.
 * Categories:
 * - Debutant: No IPL squad history (Associate or A-team tournaments)
 * - Released or unsigned: Not in any 2026 squad
 * - Bench or under-used: On squad but 0 matches played or <=10 matches
 * - Active squad: On active 2026 roster
 */
export function parsePlayerStatus(
  status: string | null,
  iplMatches?: number | null,
  name?: string
): ParsedStatus {
  if (!status) {
    return {
      category: "Active squad",
      label: "Established",
      badgeClass: "border-slate-700 text-slate-300 bg-slate-900/60",
      isAvailableTarget: false,
    };
  }

  const s = status.toLowerCase();

  // Akash Madhwal specific rule verified in audit: CSK 2026 squad bench (0 matches in 2026 playing XI)
  if (name === "Akash Madhwal" || (s.includes("squad") && s.includes("bench"))) {
    return {
      category: "Bench or under-used",
      label: "Bench / Under-used",
      badgeClass: "border-amber-500/40 text-amber-300 bg-amber-950/30",
      isAvailableTarget: true,
    };
  }

  if (s.includes("no ipl squad history")) {
    return {
      category: "Debutant",
      label: "Debutant / Uncapped",
      badgeClass: "border-teal-500/40 text-teal-300 bg-teal-950/30",
      isAvailableTarget: true,
    };
  }

  if (s.includes("not in 2026 squad")) {
    return {
      category: "Released or unsigned",
      label: "Released / Unsigned",
      badgeClass: "border-pink-500/40 text-pink-300 bg-pink-950/30",
      isAvailableTarget: true,
    };
  }

  // If in squad but very few matches or explicitly bench
  if (iplMatches !== null && iplMatches !== undefined && iplMatches <= 10) {
    return {
      category: "Bench or under-used",
      label: "Bench / Under-used",
      badgeClass: "border-amber-500/40 text-amber-300 bg-amber-950/30",
      isAvailableTarget: true,
    };
  }

  return {
    category: "Active squad",
    label: "Active Squad",
    badgeClass: "border-slate-600/50 text-slate-300 bg-slate-800/40",
    isAvailableTarget: false,
  };
}

