# FondTech × PetThonglor — Master Plan Web App

Interactive **React + Vite** web application presenting the **FondTech × PetThonglor** veterinary healthcare development program (`PetGuard ICU` & `Pressing Sense`).

Built for two audiences in a single app:
1. **🎓 สรุปสำหรับอาจารย์ (Advisor Brief — Default Landing Page):** A visual-first, plain-Thai **Top-Down** summary for professors and external advisors who did not author the plan, complete with an **8-slide presentation mode**.
2. **🧭 CEO Dashboard (แผนแม่บทฉบับเต็ม):** The full internal operational dashboard with interactive timelines, TRL 3–7 readiness evidence, round-based Project Stop-Loss simulation, team structure, governance rules, and Round 1–10 decision logs.

---

## Quick Start

### Prerequisites
- **Node.js** 18+ and **npm**

### Install & Run Locally

```bash
cd dashboard
npm install
npm run dev
```

Open **http://127.0.0.1:5173/** in your browser.

### Build & Preview Production Bundle

```bash
cd dashboard
npm run build
npm run preview
```

The static production bundle is generated in `dashboard/dist/` (configured with `base: './'` in `vite.config.js` for portable hosting).

---

## Pages & Key Features

### 1. 🎓 สรุปสำหรับอาจารย์ (`#advisor` — Default Page)
Structured **Top-Down** from macro strategy to execution details and advisory concerns:
- **1. Technology Roadmap (3 ปี):** Visual 3-year trajectory from Year 1 (`TRL 3 → TRL 7` 1-bed hospital demo + veterinary exhibition within `500,000 ฿` `1x` scope) → Year 2 (`10x` Commercial Prototype & standards/FDA) → Year 3 (`100x` Mass Scaling).
- **2. Monthly OKRs (`M0 → M12`):** Six time-boxed periods with clear Objectives, measurable Key Results, and TRL milestones.
- **3. Development Parts (5 ด้าน):** Visual pipeline and deliverables across Hardware & Firmware, Shared Software Platform (`100k`), Data & AI Evaluation, Field Tester/QA, and Clinical Workflow.
- **4. Current Team & P’Ping’s Role:** Dedicated spotlight on **พี่ปิ๊ง (P’Ping)**, side-by-side filled vs. open roles, and an interactive **Role × OKR Timeline Contribution Matrix** (`M0 → M12`).
- **5. Budget, The Deal & Project Stop-Loss:**
  - Interactive `500,000 ฿` stacked bar + donut chart (`450k` planned work + `50k` contingency).
  - Visual deal-flow diagram (`50:50` partnership pool with transparent spend notifications + staged build payments & optional `3x` guardrails).
  - Phase-by-phase **Project Stop-Loss** decision flowchart (`Continue · Repeat · Stop`), 4 PetGuard ICU test gates, and an interactive **😊 Happy Path vs. 🛑 Unhappy Path** walkthrough.
- **6. ตอบข้อกังวลจากการประชุม:** Collapsible category accordions addressing strategy/scaling, budget/Stop-Loss, and clinical validation, plus a Ready vs. Pre-PO Readiness snapshot and deep links into **CEO Dashboard**.
- **🎬 8-Slide Presentation Mode:** Full-screen slide deck synced to the Top-Down narrative with keyboard navigation (`←`, `→`, `Space`, `Esc`) and slide jump controls.

### 2. 🧭 CEO Dashboard (`#ceo`)
Full internal execution view preserving all master plan details:
- **Plan-on-a-Page Hero & 4 KPI Cards**
- **5 Pre-Build Gates Checklist** (click or keyboard `Enter`/`Space` toggleable)
- **12-Month Time Stone Roadmap** with lane filters (`ทุกเส้นทาง`, `PetGuard ICU`, `Pressing Sense`, `งานร่วม`) and NPD Workbook sheet mapping (`02_VOC` → `13_Gate_Review`)
- **Interactive TRL 3 → 7 Staircase SVG** & **5-Step Iterative Cycle SVG**
- **System Architecture Flow SVG** & side-by-side product track comparison cards
- **Budget Breakdown & Round-Based Project Stop-Loss Simulator** (including FondTech's internal operating cash runway bar, editable per-partner Stop-Loss limit, cumulative carry-forward, presets, and 4 ICU decision gates)
- **Team Grid, 5 Safety/Governance Rules, Searchable Round 1–10 Decision Log & Glossary**

---

## Project Structure

```text
dashboard/
├── index.html                           # Entry HTML (IBM Plex Sans Thai font)
├── package.json                         # Scripts & dependencies (React 19, Vite 6)
├── vite.config.js                       # Vite configuration
├── design.md                            # FondTech Innovation visual design tokens & rules
├── WRITING_STYLE.md                     # Visual-first Thai micro-copy & diagram rules
└── src/
    ├── main.jsx                         # React root mount
    ├── App.jsx                          # 2-page state/hash router & section deep-linking
    ├── styles/
    │   └── theme.css                    # FondTech CSS custom properties & component styles
    ├── data/
    │   ├── advisorBriefData.js          # Top-Down content, OKR matrix, Stop-Loss paths & slides
    │   └── ceoDashboardData.js          # Full master plan milestones, TRL, budget & decisions
    ├── components/
    │   ├── TopNavbar.jsx                # Sticky navbar, page switcher & contextual jump links
    │   ├── Footer.jsx                   # Shared footer with quick page toggle
    │   ├── advisor/
    │   │   ├── TopDownHeroAndRoadmap.jsx
    │   │   ├── MonthlyOkrsAndParts.jsx
    │   │   ├── CurrentTeamAndBudget.jsx
    │   │   ├── ProfessorConcerns.jsx
    │   │   ├── ReadinessAndDecoder.jsx
    │   │   └── SlideDeckOverlay.jsx
    │   └── ceo/
    │       ├── HeroOverview.jsx
    │       ├── PreBuildBlockers.jsx
    │       ├── MilestoneTimeline.jsx
    │       ├── TrlAndCycleSection.jsx
    │       ├── ArchitectureAndTracks.jsx
    │       ├── BudgetAndSimulator.jsx
    │       └── TeamRulesDecisions.jsx
    └── pages/
        ├── AdvisorBriefPage.jsx         # Default landing page (Advisor Brief)
        └── CeoDashboardPage.jsx         # Detailed internal page (CEO Dashboard)
```

---

## Updating Content & Source Alignment

All numbers, milestones, roles, and statuses are derived from the root planning documents:
- `../Development master plan.md` — Product scope, TRL 3–7 evidence map, team & clinical workflow
- `../Development budget proposal.md` — `500,000 ฿` work packages, round-based Project Stop-Loss, and operating cash assumptions
- `../Development interview.md` — Confirmed Round 1–10 decisions
- `../GLOSSARY.md` & `../docs/adr/0001-product-scope.md` — Product terminology and scope record
- `../Contexts.pdf` — Background context, P’Ping deal framework, and advisory board concerns

When updating budgets, milestones, or decisions:
1. Edit `src/data/advisorBriefData.js` and `src/data/ceoDashboardData.js` together so figures and open/confirmed statuses stay consistent across both pages and the 8-slide deck.
2. Follow [design.md](design.md) (FondTech `#FFFFFF`/`#F9FAFB` bands, `#0D9488` teal-mint, `#0F172A` dark blue) and [WRITING_STYLE.md](WRITING_STYLE.md) (lead with SVG diagrams/charts, emoji anchors, concise 1–2 line Thai micro-copy).
3. Run `npm run build` inside `dashboard/` to verify the bundle compiles cleanly.
