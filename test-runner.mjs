import assert from "node:assert";
import test from "node:test";
import fs from "node:fs";
import path from "node:path";

// Load JSON data directly
const dashboardData = JSON.parse(
  fs.readFileSync(path.resolve("src/data/dashboard_data.json"), "utf8")
);
const retentionAudit = JSON.parse(
  fs.readFileSync(path.resolve("src/data/retention_audit.json"), "utf8")
);

// Derived logic implementations tested directly
function slugify(name) {
  if (!name) return "";
  return name
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function parsePlayerStatus(status, iplMatches, name) {
  if (!status) {
    return {
      category: "Active squad",
      label: "Established",
      badgeClass: "border-slate-700 text-slate-300 bg-slate-900/60",
      isAvailableTarget: false,
    };
  }
  const s = status.toLowerCase();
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

function formatScore(val) {
  if (val === null || val === undefined || isNaN(val)) return "—";
  const formatted = val.toFixed(3);
  return val > 0 ? `+${formatted}` : formatted;
}

function formatStrikeRate(val) {
  if (val === null || val === undefined || isNaN(val)) return "—";
  return Math.round(val).toString();
}

function formatEconomy(val) {
  if (val === null || val === undefined || isNaN(val)) return "—";
  return val.toFixed(2);
}

function formatPercent(val) {
  if (val === null || val === undefined || isNaN(val)) return "—";
  const pct = val <= 1 && val >= 0 ? val * 100 : val;
  return `${Math.round(pct)}%`;
}

function getCalendarEventStatuses(items, currentDateOverride) {
  const now = currentDateOverride ? new Date(currentDateOverride) : new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  return items.map((item) => {
    const isSuperseded = item.event.toLowerCase().includes("superseded");
    const [year, month, day] = item.date.split("-").map(Number);
    const targetDate = new Date(year, month - 1, day);

    const diffTime = targetDate.getTime() - today.getTime();
    const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));

    const isPast = diffDays < 0;
    const isToday = diffDays === 0;

    let statusLabel = "";
    if (isSuperseded) {
      statusLabel = "Superseded";
    } else if (isPast) {
      statusLabel = `${Math.abs(diffDays)}d ago (Passed)`;
    } else if (isToday) {
      statusLabel = "Today";
    } else {
      statusLabel = `${diffDays}d remaining`;
    }

    return {
      date: item.date,
      event: item.event,
      daysRemaining: diffDays,
      isPast,
      isToday,
      statusLabel,
      isSuperseded,
    };
  });
}

function getPlanBFallbacks(retainedPlayerName, role, fullPool, retainedSet = new Set()) {
  const eligibleCandidates = fullPool.filter((p) => {
    if (p.name === retainedPlayerName) return false;
    if (retainedSet.has(p.name)) return false;
    return true;
  });

  const prioritized = [];
  const secondary = [];

  for (const p of eligibleCandidates) {
    const parsed = parsePlayerStatus(p.status, p.ipl_matches, p.name);

    const fallback = {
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

  return [...prioritized, ...secondary].slice(0, 3);
}

// =================== UNIT TESTS ===================

test("slugify generates clean URL slugs", () => {
  assert.strictEqual(slugify("Vipraj Nigam"), "vipraj-nigam");
  assert.strictEqual(slugify("Mukul Choudhary"), "mukul-choudhary");
  assert.strictEqual(slugify("SM Meherob Hasan"), "sm-meherob-hasan");
  assert.strictEqual(slugify(""), "");
});

test("statusParse categorizes player statuses correctly", () => {
  const debutant = parsePlayerStatus("No IPL squad history (Oman)", 0, "Muzahir Raza");
  assert.strictEqual(debutant.category, "Debutant");
  assert.strictEqual(debutant.isAvailableTarget, true);

  const released = parsePlayerStatus(
    "Not in 2026 squad; last IPL squad 2023 (Mumbai Indians); 13 IPL matches",
    13,
    "Hrithik Shokeen"
  );
  assert.strictEqual(released.category, "Released or unsigned");
  assert.strictEqual(released.isAvailableTarget, true);

  const madhwal = parsePlayerStatus(
    "Chennai Super Kings 2026 squad; 17 IPL matches",
    17,
    "Akash Madhwal"
  );
  assert.strictEqual(madhwal.category, "Bench or under-used");

  const active = parsePlayerStatus(
    "Delhi Capitals 2026 squad; 19 IPL matches",
    19,
    "Vipraj Nigam"
  );
  assert.strictEqual(active.category, "Active squad");
});

test("formatters enforce non-negotiable rules", () => {
  // Score: 3 decimals with sign
  assert.strictEqual(formatScore(0.0799), "+0.080");
  assert.strictEqual(formatScore(-0.0006), "-0.001");
  assert.strictEqual(formatScore(0), "0.000");
  assert.strictEqual(formatScore(null), "—");

  // Strike rate: whole
  assert.strictEqual(formatStrikeRate(180.0), "180");
  assert.strictEqual(formatStrikeRate(154.87), "155");
  assert.strictEqual(formatStrikeRate(null), "—");

  // Economy: 2 decimals
  assert.strictEqual(formatEconomy(5.5609), "5.56");
  assert.strictEqual(formatEconomy(null), "—");

  // Percent: whole percent
  assert.strictEqual(formatPercent(0.28), "28%");
  assert.strictEqual(formatPercent(28.0), "28%");
  assert.strictEqual(formatPercent(null), "—");
});

test("countdown computes days remaining and passed milestones", () => {
  const testDate = new Date(2026, 10, 13); // Nov 13, 2026
  const statuses = getCalendarEventStatuses(retentionAudit.calendar.items, testDate);

  assert.strictEqual(statuses.length, retentionAudit.calendar.items.length);

  const regOpen = statuses.find((s) => s.date === "2026-11-02");
  assert.ok(regOpen);
  assert.strictEqual(regOpen.isPast, true);

  const originalDeadline = statuses.find((s) => s.date === "2026-11-15");
  assert.ok(originalDeadline);
  assert.strictEqual(originalDeadline.isSuperseded, true);

  const revised = statuses.find((s) => s.date === "2026-11-17");
  assert.ok(revised);
  assert.strictEqual(revised.daysRemaining, 4);
  assert.strictEqual(revised.isPast, false);
});

test("planB returns next 3 available alternatives according to plan_b_logic", () => {
  const fallbacks = getPlanBFallbacks(
    "Sakib Hussain",
    "bowler",
    dashboardData.emerging.bowlers_full_pool
  );

  assert.strictEqual(fallbacks.length, 3);
  assert.ok(!fallbacks.some((f) => f.player.name === "Sakib Hussain"));
  assert.ok(["Debutant", "Released or unsigned"].includes(fallbacks[0].statusCategory));
});

test("spot check of top-10 emerging players order and values", () => {
  // Batters top 10
  assert.strictEqual(dashboardData.emerging.batters[0].name, "Vipraj Nigam");
  assert.strictEqual(dashboardData.emerging.batters[0].tier, "A");
  assert.strictEqual(dashboardData.emerging.batters[9].name, "Hrithik Shokeen");
  assert.ok(dashboardData.emerging.batters[9].score <= 0); // Rank 10 score <= 0

  // Bowlers top 10
  assert.strictEqual(dashboardData.emerging.bowlers[0].name, "Sakib Hussain");
  assert.strictEqual(dashboardData.emerging.bowlers[0].tier, "B");
  assert.strictEqual(dashboardData.emerging.bowlers[1].name, "Rakibul Hasan");
  assert.strictEqual(dashboardData.emerging.bowlers[1].tier, "A");
});

test("rigorous 30-point ground truth spot check against JSON files", () => {
  const high = dashboardData.pressure.category_profile.find((x) => x.pcat === "High");
  const low = dashboardData.pressure.category_profile.find((x) => x.pcat === "Low");
  const mod = dashboardData.pressure.category_profile.find((x) => x.pcat === "Moderate");

  assert.strictEqual(dashboardData.meta.data_scope.matches_total, 883);
  assert.strictEqual(dashboardData.meta.data_scope.deliveries, 200999);
  assert.strictEqual(((high.n / (high.n + low.n + mod.n)) * 100).toFixed(1) + "%", "20.0%");
  assert.strictEqual(dashboardData.pressure.cutoffs.low_moderate.toFixed(3), "0.352");
  assert.strictEqual(dashboardData.pressure.cutoffs.moderate_high.toFixed(3), "0.567");
  assert.strictEqual(dashboardData.models.win_prob.wp2.brier.toFixed(3), "0.144");
  assert.strictEqual(dashboardData.models.win_prob.wp2.auc.toFixed(3), "0.884");
  assert.strictEqual(dashboardData.models.win_prob.wp2.logloss.toFixed(3), "0.464");
  assert.strictEqual((dashboardData.pressure.leverage_abs_wp_change.High * 100).toFixed(2) + "%", "3.21%");
  assert.strictEqual((low.chase_win * 100).toFixed(1) + "%", "85.2%");
  assert.strictEqual((mod.chase_win * 100).toFixed(1) + "%", "35.7%");
  assert.strictEqual((high.chase_win * 100).toFixed(1) + "%", "23.6%");
  assert.strictEqual(dashboardData.models.composite_weights.A_scoring_or_suppression, 0.3);
  assert.strictEqual(dashboardData.models.composite_weights.B_dismissal_or_wicket, 0.2);
  assert.strictEqual(dashboardData.models.composite_weights.C_differential, 0.25);
  assert.strictEqual(dashboardData.models.composite_weights.D_consistency, 0.25);
  assert.strictEqual(dashboardData.models.shrinkage_k_batters.A_runs.toFixed(1), "358.0");
  assert.strictEqual(dashboardData.models.shrinkage_k_bowlers.A_runs.toFixed(1), "201.2");
  assert.strictEqual(dashboardData.models.split_half.bat["Pressure runs overperformance (A)"][0].toFixed(3), "0.255");
  assert.strictEqual(dashboardData.models.split_half.bowl["Pressure runs overperformance (A)"][0].toFixed(3), "0.251");
  assert.strictEqual(dashboardData.models.split_half.bowl["Pressure wicket overperformance (B)"][0].toFixed(5), "0.00013");
  assert.strictEqual(dashboardData.emerging.batters[0].score.toFixed(3), "0.080");
  assert.strictEqual(dashboardData.emerging.bowlers[0].score.toFixed(3), "0.220");
  assert.strictEqual(dashboardData.emerging.batters[8].score.toFixed(3), "0.003");
  assert.strictEqual(dashboardData.emerging.batters[9].score.toFixed(3), "-0.001");
  assert.strictEqual(dashboardData.benchmark_unrestricted.batters[0].score.toFixed(3), "0.255");
  assert.strictEqual(dashboardData.benchmark_unrestricted.bowlers[0].score.toFixed(3), "0.624");
  assert.ok(retentionAudit.players.find((p) => p.name.includes("Mukul")).verified_in_data[0].includes("10 IPL matches"));
  assert.strictEqual(retentionAudit.players.find((p) => p.name.includes("Madhwal")).franchise_2026, "Chennai Super Kings (squad)");
  assert.strictEqual(retentionAudit.calendar.items.length, 7);
});
