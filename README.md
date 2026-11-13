<div align="center">

<!-- Hero Banner -->
<img src="https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=0B1F4D,254AA5,EA1B85&height=220&section=header&text=WHO%20HOLDS%20THEIR%20NERVE%3F&fontSize=42&fontColor=ffffff&fontAlignY=38&desc=Rajasthan%20Royals%20SupeRR%20Selector%20Season%202%20•%20Round%201%20Submission&descFontSize=18&descAlignY=62" width="100%" alt="Who Holds Their Nerve Banner" />

# WHO HOLDS THEIR NERVE?
### Identifying High-Pressure T20 Reliability for Rajasthan Royals Scouting

[![Live Website](https://img.shields.io/badge/LIVE_WEBSITE-royal--project--sable.vercel.app-EA1B85?style=for-the-badge&logo=vercel&logoColor=white)](https://royal-project-sable.vercel.app/)
[![Report](https://img.shields.io/badge/REPORT-36_Page_PDF-0B1F4D?style=for-the-badge&logo=adobeacrobatreader&logoColor=EA1B85)](SupeRR_Selector_S2_Round1_Elite_Analytics_Submission_Restyled.pdf)
[![Python](https://img.shields.io/badge/PYTHON-3.11_|_3.12_|_3.13-254AA5?style=for-the-badge&logo=python&logoColor=white)](#)
[![Dataset](https://img.shields.io/badge/DATASET-200%2C999_Balls-EA1B85?style=for-the-badge&logo=databricks&logoColor=white)](#)
[![Tests](https://img.shields.io/badge/TESTS-7_Passing-0B1F4D?style=for-the-badge&logo=vitest&logoColor=00B4D8)](#)
[![Status](https://img.shields.io/badge/STATUS-Ready_for_Jury-254AA5?style=for-the-badge&logo=checkmarx&logoColor=white)](#)

<p align="center">
  <b><a href="https://royal-project-sable.vercel.app/">🌐 Live Website</a></b> &nbsp;•&nbsp;
  <b><a href="SupeRR_Selector_S2_Round1_Elite_Analytics_Submission_Restyled.pdf">📄 Full Report (PDF)</a></b> &nbsp;•&nbsp;
  <b><a href="#-quick-start">⚡ Run Locally</a></b>
</p>

</div>

---

## ⚡ At a Glance

A one-line summary: An empirical evaluation of 8 seasons of T20 ball-by-ball records isolating genuine talent from small-sample illusion.

<div align="center">

| Matches Analysed | Deliveries Scored | Eligible Scouting Pool | Robustness Checks |
| :---: | :---: | :---: | :---: |
| **820** <br> <sub>*(883 total in dataset)*</sub> | **195,219** <br> <sub>*(200,999 raw balls)*</sub> | **19 Batters • 26 Bowlers** <br> <sub>*(from 958 players)*</sub> | **15 Specs • 400 Bootstraps** <br> <sub>*(300 Dirichlet weight draws)*</sub> |

</div>

---

## 🌐 Live Website

A one-line summary: A fully interactive, scroll-driven editorial web entry that brings every statistical model to life.

The complete analytical submission is deployed live at **[https://royal-project-sable.vercel.app/](https://royal-project-sable.vercel.app/)**. Built with Next.js and Tailwind CSS, the application features an interactive 120-ball scrubbable chase replay with automated playback, an empirical-Bayes shrinkage simulator with live animated parameter sweeps, a cricket-stadium polar ground coordinate chart, and a 2D auction bid matrix with leader lines and interactive player dossiers.

<!-- TODO: capture and embed live full-page desktop screenshot as assets/website-preview.png if desired -->

---

## 🎯 The Problem and the Idea

A one-line summary: Turning pre-ball match leverage into an objective, shrinkage-corrected scouting shortlist.

SupeRR Selector Round 1 tasks analysts with finding players who deliver most reliably when match pressure peaks, judged against their normal baseline. Rajasthan Royals' scouting brief specifically seeks emerging, uncapped, and under-used talent whom the franchise can realistically acquire at auction. We formulated a pre-ball Pressure Index (0 to 1) using strictly pre-delivery game state—run demand, wickets lost, parity closeness, and time decay—so no match outcomes pollute the pressure definition. We measured contextual performance above expectation using win-probability and par-run models across 195,219 valid deliveries. Finally, empirical-Bayes shrinkage pulls small-sample extremes back to the replacement mean, ensuring the shortlist rewards genuine skill over luck.

---

## 💡 Key Findings

A one-line summary: Core takeaways separating persistent cricket skill from random high-leverage variance.

- **Pressure skill is faint**: Batting runs overperformance replicates with modest stability ($r \approx 0.25$), but wicket-taking under pressure and the pressure-minus-baseline differential show zero detectable persistence ($r \approx 0$).
- **Vipraj Nigam (#1 Batter, #4 Bowler) is the primary target**: Accelerating to a 180 strike rate under pressure (against 148 expected) with Delhi Capitals, he provides dual-threat spin and death batting.
- **Sakib Hussain (#1 Bowler) anchors pace containment**: Conceding just 5.51 runs per over in high-pressure spells with Sunrisers Hyderabad, he saves 1.85 runs per over relative to context.
- **Ranks 9 and 10 merely complete the list**: Due to small eligible pools, ranks 9 and 10 have zero or negative net value and should only be considered as bench backups.
- **Domestic targets face retention volatility**: Five of the top domestic targets sit on IPL benches; their availability depends on the official 17 November 2026 BCCI release sheets.

---

## ⚙️ How It Works

A one-line summary: An end-to-end mathematical pipeline translating delivery records into auction ratings.

```mermaid
flowchart LR
    classDef navy fill:#0B1F4D,stroke:#EA1B85,stroke-width:2px,color:#FFFFFF;
    classDef pink fill:#EA1B85,stroke:#0B1F4D,stroke-width:2px,color:#FFFFFF;
    classDef blue fill:#254AA5,stroke:#EA1B85,stroke-width:2px,color:#FFFFFF;
    classDef light fill:#FFE3F1,stroke:#254AA5,stroke-width:1.5px,color:#0B1F4D;

    A["Raw Ball-by-Ball Data<br/>200,999 Balls / 883 Matches"]:::navy --> B["Data Scope & Cleaning<br/>195,219 Valid Deliveries"]:::blue
    B --> C["Pre-Ball Pressure Index<br/>Demand, Wickets, Closeness, Time"]:::pink
    C --> D["Context-Expected Models<br/>Innings Win-Prob & Par Curves"]:::blue
    D --> E["Empirical-Bayes Shrinkage<br/>Shrink Noise to Replacement Mean"]:::pink
    E --> F["400 Bootstrap Samples<br/>15 Alternative Referee Specs"]:::navy
    F --> G["Final Shortlist<br/>Top 10 Batters & Bowlers"]:::light
```

### The Pressure Index Formulation
Every delivery is scored prior to ball release on a scale of 0 to 1 by combining four pre-ball leverage forces:
1. **Demand ($D$)**: Ratio of required run rate to T20 par normalized across competitions (30% weight in chases).
2. **Closeness ($C$)**: Match parity distance from 50% win probability, calculated as $1 - 2|wp - 0.5|$ (30% weight).
3. **Wickets Lost ($W$)**: Batter depth remaining, compounding early collapse leverage (20% weight).
4. **Time Decay ($T$)**: Diminishing delivery horizon as death overs arrive (20% weight).
5. **1st-Innings Scaling**: Pressure is scaled by a $0.85\times$ multiplier in the first innings to reflect unanchored target uncertainty.

Deliveries are categorised into **Low** ($< 0.352$), **Moderate** ($0.352–0.567$), and **High** ($\ge 0.567$).

---

## 📊 Results

A one-line summary: The final top-10 emerging batters and bowlers ranked by composite score.

### Top 10 Emerging Batters Under Pressure

| Rank | Player | Franchise / Team Status | HP Balls | HP Strike Rate | Exp. Strike Rate | Net Score | Evidence Tier | P(Top 10) |
| :---: | :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **#1** | **Vipraj Nigam** | **Delhi Capitals (19 IPL matches)** | **75** | **180** | **148** | **+0.080** | **Tier A** | **98.5%** |
| #2 | Muzahir Raza | No IPL history (Oman) | 25 | 184 | 105 | +0.058 | Tier C | 68.5% |
| #3 | Syed Haider | No IPL history (UAE) | 24 | 158 | 126 | +0.027 | Tier C | 75.5% |
| #4 | Haider Shah | No IPL history (UAE) | 26 | 127 | 92 | +0.026 | Tier C | 95.0% |
| #5 | Mukul Choudhary | Lucknow Super Giants (10 IPL matches) | 82 | 155 | 142 | +0.025 | Tier A | 71.0% |
| #6 | SM Meherob Hasan | No IPL history (Bangladesh A) | 28 | 107 | 109 | +0.014 | Tier C | 94.0% |
| #7 | Kartik Sharma | Chennai Super Kings (11 IPL matches) | 27 | 148 | 123 | +0.010 | Tier C | 77.5% |
| #8 | Ahan Wickramasinghe | No IPL history (Sri Lanka A) | 24 | 146 | 129 | +0.008 | Tier C | 65.3% |
| #9 | Rakibul Hasan | No IPL history (Bangladesh A) | 25 | 96 | 64 | +0.003 | Tier C | 65.5% |
| #10 | Hrithik Shokeen | Released / Ex-MI (13 IPL matches) | 42 | 114 | 123 | -0.001 | Tier B | 46.3% |

### Top 10 Emerging Bowlers Under Pressure

| Rank | Player | Franchise / Team Status | HP Balls | HP Economy | Exp. Economy | Net Score | Evidence Tier | P(Top 10) |
| :---: | :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **#1** | **Sakib Hussain** | **Sunrisers Hyderabad (11 IPL matches)** | **53** | **5.51** | **7.37** | **+0.220** | **Tier B** | **98.8%** |
| #2 | Rakibul Hasan | No IPL history (Bangladesh A) | 76 | 5.51 | 7.37 | +0.126 | Tier A | 88.5% |
| #3 | SM Meherob Hasan | No IPL history (Bangladesh A) | 42 | 6.29 | 7.63 | +0.095 | Tier B | 78.8% |
| #4 | Vipraj Nigam | Delhi Capitals (19 IPL matches) | 68 | 7.41 | 8.01 | +0.084 | Tier B | 68.3% |
| #5 | Nipun Ransika | No IPL history (Sri Lanka A) | 32 | 7.50 | 8.44 | +0.083 | Tier C | 85.8% |
| #6 | Akash Madhwal | Chennai Super Kings (17 IPL matches) | 43 | 6.45 | 7.67 | +0.081 | Tier B | 74.0% |
| #7 | Bilal Sami | No IPL history (Afghanistan A) | 48 | 7.88 | 8.29 | +0.061 | Tier B | 77.8% |
| #8 | Gurjapneet Singh | Chennai Super Kings (8 IPL matches) | 67 | 7.79 | 8.21 | +0.054 | Tier A | 68.8% |
| #9 | Simarjeet Singh | Released / Ex-SRH (14 IPL matches) | 34 | 7.59 | 8.21 | +0.039 | Tier C | 51.8% |
| #10 | Milan Rathnayake | No IPL history (Sri Lanka) | 34 | 7.94 | 7.92 | +0.021 | Tier C | 47.0% |

---

## 📖 Inside the Report

A one-line summary: High-resolution page captures from the 36-page elite analytical submission.

Full report: **[Download PDF (36 pages)](SupeRR_Selector_S2_Round1_Elite_Analytics_Submission_Restyled.pdf)**

<div align="center">
<table>
  <tr>
    <td align="center" width="50%">
      <a href="SupeRR_Selector_S2_Round1_Elite_Analytics_Submission_Restyled.pdf">
        <img src="assets/report-cover.png" width="420px" alt="Report Cover Page: Who Holds Their Nerve?" />
      </a>
      <br /><b>Cover Page: Who Holds Their Nerve?</b>
    </td>
    <td align="center" width="50%">
      <a href="SupeRR_Selector_S2_Round1_Elite_Analytics_Submission_Restyled.pdf">
        <img src="assets/report-contents.png" width="420px" alt="Report Contents: Formal 11-Section Roadmap" />
      </a>
      <br /><b>Table of Contents & Structure</b>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <a href="SupeRR_Selector_S2_Round1_Elite_Analytics_Submission_Restyled.pdf">
        <img src="assets/report-executive-summary.png" width="420px" alt="Report Executive Summary: Method and Key Numbers" />
      </a>
      <br /><b>Executive Summary & Headline Proofs</b>
    </td>
    <td align="center" width="50%">
      <a href="SupeRR_Selector_S2_Round1_Elite_Analytics_Submission_Restyled.pdf">
        <img src="assets/report-pressure-index.png" width="420px" alt="Pressure Index Distribution Chart (Section 3)" />
      </a>
      <br /><b>Pressure Index Distribution & Cutoffs (Section 3)</b>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <a href="SupeRR_Selector_S2_Round1_Elite_Analytics_Submission_Restyled.pdf">
        <img src="assets/report-top10-batters.png" width="420px" alt="Top 10 Emerging Batters Ranking and Bootstrap Intervals (Section 7)" />
      </a>
      <br /><b>Top 10 Batters Ranking & Bootstrap Intervals (Section 7)</b>
    </td>
    <td align="center" width="50%">
      <a href="SupeRR_Selector_S2_Round1_Elite_Analytics_Submission_Restyled.pdf">
        <img src="assets/report-profile-cards.png" width="420px" alt="Player Profile Cards with Evidence Tiers (Section 7)" />
      </a>
      <br /><b>Player Profile Cards & Role Signals (Section 7)</b>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <a href="SupeRR_Selector_S2_Round1_Elite_Analytics_Submission_Restyled.pdf">
        <img src="assets/report-rr-gap-fit.png" width="420px" alt="Rajasthan Royals Gap Fit Analysis Chart (Section 11)" />
      </a>
      <br /><b>Rajasthan Royals Gap-Fit Analysis (Section 11)</b>
    </td>
    <td align="center" width="50%">
      <a href="SupeRR_Selector_S2_Round1_Elite_Analytics_Submission_Restyled.pdf">
        <img src="assets/report-tiers-retention.png" width="420px" alt="Tiers Callout and Retention Audit Table (Section 11)" />
      </a>
      <br /><b>Tiers Callout & Retention Audit (Section 11)</b>
    </td>
  </tr>
</table>
</div>

---

## 🛡️ Rajasthan Royals Fit

A one-line summary: Mapping shortlisted talent directly to Rajasthan Royals' measured phase deficits.

<div align="center">
  <img src="assets/figures/rr_gap_fit.png" width="800px" alt="Rajasthan Royals Value vs Par by Phase and Bowler Type" />
  <p><i>Figure 17: Rajasthan Royals value versus par by phase and bowler type in IPL 2022–2026. Pink bars represent measured performance below par.</i></p>
</div>

Every ball delivered in IPL 2022–2026 was benchmarked against the league average for the identical venue, over, and match state. Four specific holes emerge in Royals' numbers:
- **Middle-Overs Pace Deficit (-12.3 runs/100 balls)**: Patched by **Sakib Hussain** and **Akash Madhwal**, both elite controllers capable of containing boundary surges in overs 7–16.
- **Death-Overs Pace Containment (-3.0 runs/100 balls)**: Solved by **Sakib Hussain** (HP economy 5.51) and **Gurjapneet Singh** (tall left-arm angle with high release).
- **Middle-Overs Batting Against Spin (-6.2 runs/100 balls)**: Addressed by **Vipraj Nigam** (HP strike rate 180 vs 148 expected), who actively attacks spin in middle collapse scenarios.
- **Death-Overs Batting Against Pace (-3.7 runs/100 balls)**: Addressed by **Mukul Choudhary** (HP strike rate 155), an experienced left-handed death hitter.

---

## 🎯 Tiers and Retention Watch

A one-line summary: Clear operational separation between domestic bid targets and overseas watchlist players.

```mermaid
graph TD
    classDef navy fill:#0B1F4D,stroke:#EA1B85,stroke-width:2px,color:#FFFFFF;
    classDef pink fill:#EA1B85,stroke:#0B1F4D,stroke-width:2px,color:#FFFFFF;
    classDef blue fill:#254AA5,stroke:#EA1B85,stroke-width:2px,color:#FFFFFF;
    classDef light fill:#FFE3F1,stroke:#254AA5,stroke-width:1.5px,color:#0B1F4D;

    T["Eligible Emerging Talent Pool"]:::navy --> D["Priority Domestic Tier<br/>No Overseas Slot Required"]:::pink
    T --> O["Overseas Scouting Watchlist<br/>Uncapped Associate & A-Team Stars"]:::blue

    D --> D1["Vipraj Nigam (DC / Tier A)"]:::light
    D --> D2["Sakib Hussain (SRH / Tier B)"]:::light
    D --> D3["Mukul Choudhary (LSG / Tier A)"]:::light
    D --> D4["Akash Madhwal (CSK / Tier B)"]:::light
    D --> D5["Gurjapneet Singh (CSK / Tier A)"]:::light

    O --> O1["Rakibul Hasan (Ban A / Tier A)"]:::light
    O --> O2["Muzahir Raza (Oman / Tier C)"]:::light
    O --> O3["Syed Haider (UAE / Tier C)"]:::light
    O --> O4["SM Meherob Hasan (Ban A / Tier B)"]:::light
    O --> O5["Nipun Ransika (SL A / Tier C)"]:::light
```

### Franchise Retention Risk Assessment *(as of 13 November 2026)*

| Player | Current 2026 Franchise | Retention Likelihood | Action for Rajasthan Royals |
| :--- | :--- | :---: | :--- |
| **Sakib Hussain** | Sunrisers Hyderabad | High | Track 17 Nov release list; prepare bid if released |
| **Vipraj Nigam** | Delhi Capitals | High | Secondary bid target if uncapped purse permits |
| **Akash Madhwal** | Chennai Super Kings | Moderate to High | Monitor CSK retention declarations closely |
| **Mukul Choudhary** | Lucknow Super Giants | Moderate | Prime domestic target; low retention probability |
| **Gurjapneet Singh** | Chennai Super Kings | Moderate | High-value left-arm domestic target |
| **Hrithik Shokeen** | Unsigned / Ex-MI | Available (No Squad) | Direct auction target; no retention barrier |
| **Simarjeet Singh** | Unsigned / Ex-SRH | Available (No Squad) | Direct auction target; immediate pace depth |

---

## 📁 Repository Structure

A one-line summary: A clean Next.js static application and analytics documentation workspace.

<details>
<summary><b>Click to expand full repository file tree</b></summary>

```
.
├── assets/                                    # High-resolution report gallery and extracted figures
│   ├── figures/
│   │   └── rr_gap_fit.png                    # Extracted Rajasthan Royals gap-fit phase chart
│   ├── report-cover.png                       # Cover page ("Who Holds Their Nerve?")
│   ├── report-contents.png                    # Table of contents page
│   ├── report-executive-summary.png           # Executive summary and headline proofs
│   ├── report-pressure-index.png              # Pressure Index distribution and cutoffs (Section 3)
│   ├── report-top10-batters.png               # Top 10 batters ranking and bootstrap intervals (Section 7)
│   ├── report-profile-cards.png               # Player profile cards with evidence badges (Section 7)
│   ├── report-rr-gap-fit.png                  # Full page gap-fit analysis (Section 11)
│   └── report-tiers-retention.png             # Two tiers callout and retention audit (Section 11)
├── public/                                    # Public assets and master JSON datasets
│   ├── data/
│   │   ├── dashboard_data.json                # Precomputed mathematical model outputs and metrics
│   │   └── retention_audit.json               # Franchise retention audit and BCCI calendar dates
├── src/                                       # Application source code
│   ├── app/
│   │   ├── globals.css                        # Design token system, RR palette, keyframe animations
│   │   ├── layout.tsx                         # Root layout and metadata configuration
│   │   ├── page.tsx                           # Main scroll-driven editorial page
│   │   └── print/page.tsx                     # Ink-friendly printable summary page
│   ├── components/
│   │   ├── chapters/                          # 12 editorial chapters (00_Pulse to 11_Limits)
│   │   ├── Navigation.tsx                     # Frosted glass navbar with scroll depth progress bar
│   │   ├── JudgeMode.tsx                      # Automated 60-second guided judge tour modal
│   │   ├── JudgingMap.tsx                     # Official 8-requirement criteria alignment slide-over
│   │   ├── PlayerDossier.tsx                  # Full player profile inspection drawer
│   │   └── PressureOverlay.tsx                # Global Pressure Index cutoff reference overlay (P key)
│   ├── lib/                                   # Core utility functions
│   │   ├── countdown.ts                       # BCCI calendar countdown and milestone logic
│   │   ├── formatters.ts                      # Strict number formatting rules
│   │   ├── planB.ts                           # Plan B fallback candidate ranking ladder
│   │   ├── slugify.ts                         # URL permalink slug generator
│   │   └── statusParse.ts                     # Player squad status categorizer
│   └── types/
│       └── data.ts                            # Strict TypeScript interfaces for all data structures
├── competitions.csv                           # Tournament identifiers and season scopes
├── dashboard_data.json                        # Master analytics JSON file
├── matches.csv                                # Match metadata across 883 T20 matches
├── playing_eleven.csv                         # Official match playing XI lineups
├── retention_audit.json                       # Retention audit and Plan B fallbacks
├── Round 1 Problem Statement...pdf           # Official competition problem statement
├── SupeRR_Selector_S2_Round1...docx          # Original 36-page Word analytics submission
├── SupeRR_Selector_S2_Round1...pdf           # Complete 36-page PDF submission document
├── teams.csv                                  # Team identity codes and abbreviations
├── test-runner.mjs                            # Standalone test runner for 7 unit test suites
├── next.config.ts                             # Next.js configuration with single-worker build stability
├── package.json                               # Dependencies and build scripts
└── tsconfig.json                              # Strict TypeScript configuration
```

</details>

---

## 🚀 Quick Start

A one-line summary: Simple copy-paste commands to run the application and test suites locally.

### Prerequisites
- Node.js 18.17+ or Node.js 20+
- npm, pnpm, or yarn

```bash
# 1. Clone the repository
git clone https://github.com/Preetansh24/Super-RR-Selector-S2.git
cd Super-RR-Selector-S2

# 2. Install dependencies
npm install

# 3. Run the development server
npm run dev

# 4. Run unit tests
npm test

# 5. Build static export
npm run build
```

Open **[http://localhost:3000](http://localhost:3000)** to view the dashboard.

---

## ⚖️ Reproducibility and Limitations

A one-line summary: Explicitly declaring data boundaries and methodological guardrails.

- **Small pressure samples**: Emerging players have faced or bowled only 24 to 82 pressure deliveries. Even after empirical-Bayes shrinkage, confidence intervals remain wide.
- **Extras imputation**: Leg-byes (1.26 runs) and byes (1.95 runs) are imputed to assign credit fairly, slightly approximating exact ball-tracking trajectories.
- **Demographic data absent**: Age, nationality, overseas status, and historical caps prior to 2022 are not in the raw files and must be verified against official BCCI registration records.
- **No opposition rating**: Players from A-team events faced Associate attacks without a formal opponent-strength adjustment; net trials remain mandatory.

---

## 📜 Credits and License

A one-line summary: Attribution to competition organizers, data providers, and license terms.

- **Competition**: Rajasthan Royals SupeRR Selector Season 2 (Round 1: Reliability Under Pressure).
- **Data Sources**: Official competition ball-by-ball delivery records (2022–2026), BCCI match records, and franchise announcements.
- **License**: MIT License. Open for analytical reproducibility and educational review.

---

<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=EA1B85,254AA5,0B1F4D&height=120&section=footer" width="100%" alt="Footer Banner" />

<p>
  <b><a href="https://royal-project-sable.vercel.app/">🌐 Explore the Live Interactive Dashboard</a></b>
  <br />
  <sub>Designed with excellence for the Rajasthan Royals Analytics Jury • Season 2, Round 1</sub>
</p>

</div>
