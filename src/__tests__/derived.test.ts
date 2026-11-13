import assert from "node:assert";
import test from "node:test";
import { slugify } from "../lib/slugify";
import { parsePlayerStatus } from "../lib/statusParse";
import { getCalendarEventStatuses } from "../lib/countdown";
import { getPlanBFallbacks } from "../lib/planB";
import {
  formatScore,
  formatStrikeRate,
  formatEconomy,
  formatPercent,
} from "../lib/formatters";
import { dashboardData, retentionAudit } from "../lib/data";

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
  assert.strictEqual(formatScore(0.0799), "+0.080");
  assert.strictEqual(formatScore(-0.0006), "-0.001");
  assert.strictEqual(formatScore(0), "0.000");
  assert.strictEqual(formatScore(null), "—");

  assert.strictEqual(formatStrikeRate(180.0), "180");
  assert.strictEqual(formatStrikeRate(154.87), "155");
  assert.strictEqual(formatStrikeRate(null), "—");

  assert.strictEqual(formatEconomy(5.5609), "5.56");
  assert.strictEqual(formatEconomy(null), "—");

  assert.strictEqual(formatPercent(0.28), "28%");
  assert.strictEqual(formatPercent(28.0), "28%");
  assert.strictEqual(formatPercent(null), "—");
});

test("countdown computes days remaining and passed milestones", () => {
  const testDate = new Date(2026, 10, 13);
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
