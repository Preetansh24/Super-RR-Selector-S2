// Type definitions for dashboard_data.json and retention_audit.json

export interface MetaDataScope {
  shapes: Record<string, [number, number]>;
  deliveries: number;
  legal: number;
  illegal: number;
  faced: number;
  matches_bbb: number;
  matches_total: number;
  matches_nobbb: number;
  batters: number;
  bowlers: number;
  map_players: number;
  teams: number;
  comps: number;
  comp_by_format: Record<string, number>;
  cg_matches: {
    IPL: number;
    "Other T20": number;
    T20I: number;
  };
  cg_deliv: {
    IPL: number;
    "Other T20": number;
    T20I: number;
  };
  wk_total: number;
  wk_bowler: number;
  wk_runout: number;
  dls_matches: number;
  so_rows: number;
  dls_deliv: number;
  valid_deliv: number;
  valid_matches: number;
  valid_cg: {
    IPL: number;
    "Other T20": number;
    T20I: number;
  };
  seasons: string[];
  players_multi: number;
  players_total: number;
  missing: Record<string, number>;
  dismissed_not_striker: number;
  sai_t20i_xi: number;
}

export interface Meta {
  title: string;
  event: string;
  date: string;
  data_scope: MetaDataScope;
}

export interface PressureCategoryProfile {
  pcat: "Low" | "Moderate" | "High";
  n: number;
  PI: number;
  wl: number;
  bl: number;
  wp: number;
  rpb: number;
  wk: number;
  bnd: number;
  dot: number;
  chase_win: number;
}

export interface LeagueHighVsOther {
  cgroup: "IPL" | "Other T20" | "T20I";
  pcat: boolean;
  sr: number;
  wk: number;
  bnd: number;
}

export interface PressureConfig {
  cutoffs: {
    low_moderate: number;
    moderate_high: number;
  };
  weights_chase: {
    demand: number;
    closeness: number;
    wickets: number;
    time: number;
  };
  weights_first_innings: {
    demand: number;
    wickets: number;
    time: number;
    scaling: number;
  };
  category_profile: PressureCategoryProfile[];
  category_counts_by_innings: {
    High: { "1": number; "2": number };
    Low: { "1": number; "2": number };
    Moderate: { "1": number; "2": number };
  };
  category_counts_by_phase: {
    High: { Death: number; Middle: number; Powerplay: number };
    Low: { Death: number; Middle: number; Powerplay: number };
    Moderate: { Death: number; Middle: number; Powerplay: number };
  };
  high_share_by_competition: {
    IPL: number;
    "Other T20": number;
    T20I: number;
  };
  league_high_vs_other: LeagueHighVsOther[];
  leverage_abs_wp_change: {
    High: number;
    Low: number;
    Moderate: number;
  };
}

export interface WinProbModelMetrics {
  n_train_balls: number;
  n_test_balls: number;
  n_train_matches: number;
  n_test_matches: number;
  brier: number;
  brier_base: number;
  logloss: number;
  auc: number;
}

export interface ModelsConfig {
  win_prob: {
    wp1: WinProbModelMetrics;
    wp2: WinProbModelMetrics;
  };
  win_prob_calibration_deciles_pred_obs: [number, number][];
  projection: {
    mae: number;
    r2: number;
  };
  expected_outcome_models: Record<
    string,
    {
      target: string;
      rmse?: number;
      rmse_base?: number;
      r2?: number;
      logloss?: number;
      logloss_base?: number;
    }
  >;
  shrinkage_k_batters: {
    A_runs: number;
    B_dismissals: number;
    C_differential: number;
    D_consistency: number;
  };
  shrinkage_k_bowlers: {
    A_runs: number;
    B_wickets: number;
    C_differential: number;
    D_consistency: number;
  };
  wicket_value_runs: number;
  split_half: {
    bat: Record<string, [number, number, number]>;
    bowl: Record<string, [number, number, number]>;
  };
  composite_weights: {
    A_scoring_or_suppression: number;
    B_dismissal_or_wicket: number;
    C_differential: number;
    D_consistency: number;
  };
}

export interface BatterData {
  name: string;
  status: string | null;
  tier: "A" | "B" | "C" | null;
  cls: string;
  ipl_matches: number | null;
  senior_t20i_squad: boolean | null;
  hp_balls: number;
  hp_innings: number;
  hp_runs: number;
  hp_sr: number;
  non_hp_sr: number | null;
  expected_hp_sr: number;
  hp_dismissals: number;
  hp_boundary_pct: number;
  hp_dot_pct: number;
  hand: "RHB" | "LHB" | null;
  share_death: number | null;
  share_middle: number | null;
  share_powerplay: number | null;
  share_chase: number | null;
  balls_ipl: number | null;
  balls_other: number | null;
  median_bat_pos: number | null;
  score: number;
  score_lo: number;
  score_hi: number;
  rank_median: number;
  p_top10: number;
  p_top3: number;
  comp_A: number;
  comp_B: number;
  comp_C: number;
  comp_D: number;
  shrunk_runs_above_exp_per_ball: number;
  raw_runs_above_exp_per_ball: number;
  rank: number;
}

export interface BowlerData {
  name: string;
  status: string | null;
  tier: "A" | "B" | "C" | null;
  cls: string;
  ipl_matches: number | null;
  senior_t20i_squad: boolean | null;
  hp_balls: number;
  hp_spells: number;
  hp_runs: number;
  hp_eco: number;
  non_hp_eco: number | null;
  expected_hp_eco: number;
  hp_wickets: number;
  hp_dot_pct: number;
  hp_boundary_pct: number;
  style: string | null;
  bowling_type: string | null;
  share_death: number | null;
  share_middle: number | null;
  share_powerplay: number | null;
  share_chase: number | null;
  balls_ipl: number | null;
  balls_other: number | null;
  score: number;
  score_lo: number;
  score_hi: number;
  rank_median: number;
  p_top10: number;
  p_top3: number;
  comp_A: number;
  comp_B: number;
  comp_C: number;
  comp_D: number;
  shrunk_runs_saved_per_ball: number;
  raw_runs_saved_per_ball: number;
  rank: number;
}

export interface RobustnessSpec {
  spec: string;
  elig: number;
  rho: number;
  overlap: number;
}

export interface CoverageSeason {
  season: string;
  IPL: number;
  "Other T20": number;
  T20I: number;
}

export interface PiOverWickets {
  over: number;
  wkts_lost: number;
  mean_pi: number;
  n: number;
}

export interface ByOverItem {
  over: number;
  high_share: number;
  wicket_rate: number;
  runs_per_ball: number;
}

export interface ChaseByRrrItem {
  rb: string;
  wicket_rate: number;
  boundary_rate: number;
  n: number;
}

export interface ExampleChaseBall {
  ball_idx: number;
  over: number;
  PI: number;
  wp: number;
  pcat: "Low" | "Moderate" | "High";
  runs_needed: number;
  balls_left: number;
  wkts_lost: number;
  striker_name: string;
  bowler_name: string;
  bat_runs: number;
  is_wicket: boolean;
}

export interface ExampleChaseData {
  match_id: string | number;
  balls: ExampleChaseBall[];
}

export interface DashboardData {
  meta: Meta;
  pressure: PressureConfig;
  models: ModelsConfig;
  emerging: {
    batters: BatterData[];
    bowlers: BowlerData[];
    batters_full_pool: BatterData[];
    bowlers_full_pool: BowlerData[];
    pool_sizes: {
      batters: number;
      bowlers: number;
    };
    robustness_batters: RobustnessSpec[];
    robustness_bowlers: RobustnessSpec[];
    rules: {
      max_ipl_matches: number;
      t20i_appearances: number;
      min_pressure_balls: number;
      excluded: {
        rajasthan_royals_2026_squad: number;
        pakistan_a_only: number;
        veterans_or_previously_capped: string[];
      };
    };
  };
  benchmark_unrestricted: {
    batters: BatterData[];
    bowlers: BowlerData[];
    robustness_batters: RobustnessSpec[];
    robustness_bowlers: RobustnessSpec[];
  };
  coverage_by_season: CoverageSeason[];
  pi_hist: {
    bin_edges: number[];
    all: number[];
    innings1: number[];
    innings2: number[];
  };
  pi_over_wickets: PiOverWickets[];
  by_over: ByOverItem[];
  chase_by_rrr: ChaseByRrrItem[];
  example_chase: ExampleChaseData;
}

export interface CalendarItem {
  date: string;
  event: string;
}

export interface AuditedPlayer {
  name: string;
  lists: {
    side: "batter" | "bowler";
    rank: number;
  }[];
  franchise_2026: string | null;
  retention_risk: string;
  risk_basis: "analyst_estimate" | "verified_in_data" | "reported_external";
  verified_in_data: string[];
  reported_external?: string[];
  contradicted_by_data?: string[];
  correction?: string;
  implication: string;
}

export interface RetentionAudit {
  as_of: string;
  calendar: {
    verified_by_web_search: boolean;
    items: CalendarItem[];
    note: string;
  };
  status_legend: {
    verified_in_data: string;
    reported_external: string;
    analyst_estimate: string;
  };
  players: AuditedPlayer[];
  plan_b_logic: string;
  not_covered: string[];
}

export type EvidenceType = "DATA" | "REPORTED" | "ESTIMATE";

