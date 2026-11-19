# ShieldStaff must-know operations

## Startup commands

```bash
cd apps/api
source .venv/bin/activate
uvicorn bert.main:app --reload --port 8000

# another terminal
cd apps/web
npm run dev
```

The API starts with SQLite and permissive CORS. The web frontend also features an infallible deterministic local simulator fallback if the backend is offline.

## Frontend UI/UX Architecture (Tasteskill Software Archetype + Attio Precision)

The frontend features a high-craft daylight-first editorial canvas with dark precision studio frames and an Attio-inspired application workspace:

### 1. Dual Navigation Modes
- **Landing / Intake (`/`) — Full-Width Docked Frosted Glass Header (`DockedGlassHeader.tsx`)**:
  - Full-width `top-0` frosted glass header (`backdrop-blur-md`) with hairline bottom border.
  - Left: ShieldStaff monogram brand mark, wordmark, and live telemetry status pill (`7-Agent WebSocket` / `Air-Gapped Local Mode`).
  - Center: 5 curated viewport section tabs with live scroll-spy highlight (`01 Studio`, `02 Pipeline`, `03 Gate & Triage`, `04 Ledger & Local`, `05 Specs`).
  - Right: Quick Search trigger (`⌘K`), Theme Toggle, and `Launch Workspace →` CTA.
  - Symmetrical full-width layout with equal margins (no asymmetric icon rail on landing).
- **Application (`/workspace` & `/results`) — Attio Structured Sidebar (`w-60`)**:
  - `AttioSidebar` with workspace header, action buttons (`+ Upload Document or Sheet` and `⚡ Load Investor Demo Case`), route links with live badge counts, an **Active Corpus** section with colored squircle badges (Blue PDF, Emerald XLS, Amber JSN, Rose SCN), and bottom live review progress tracker.

### 2. Page Hierarchy
- **Page 1 (`/`) — Landing & Intake (Tasteskill Software Archetype)**:
  - **Screen 1 (`#hero`) — Dual-Pane Document-to-Evidence Studio & Intake**:
    - Central midnight-navy studio app-frame (`#0B1020`).
    - Left Pane: Interactive document viewer supporting PDF (`SOC2_Type_II_2026.pdf` with glowing `bbox [72, 610, 512, 636]`), JSON (`aws_iam_prod_config.json` with JSONPath `$.rules.wildcard-admin.action`), and XLSX (`Enterprise_Security_Questionnaire.xlsx` with row coordinates).
    - Right Pane: Real-time verification engine displaying `98.4% Fuzz Match`, cryptographic `SHA-256` hash stamp, active agent telemetry, and interactive `[Accept Evidence]` and `[Flag for Triage]` response triggers.
    - Integrated Staging Bar: Multi-file drag & drop intake (`#landing-file-input`), `[Load demo case]`, and primary `[Launch Demo Dossier]` / `[Start Agent Review]` CTA wired to `useBertStore`.
  - **Screen 2 (`#pipeline`) — 7-Agent Verification Pipeline**:
    - Horizontal agent flow (`Scout` → `Quartermaster` → `Chronos` → `Vanguard` → `Ranger` → `Arbiter` → `Envoy`).
    - Animated emerald signal pulse trail, keyboard-operable stage buttons (`Arrow keys`), full run simulator button, and detailed contract inspector.
  - **Screen 3 (`#verification-gate`) — Verification Gate & Triage Simulator**:
    - Live editable quote tester against fixed source AST sentence with rapidfuzz gate (`>=97%`).
    - Interactive dual sliders: **Scout OCR Confidence** (0.70–1.00, 0.90 gate) and **Arbiter Fuzzy Match** (50%–100%, 97% gate).
    - Dynamic fail-closed tripping to `FAIL CLOSED · P0 ESCALATION` when thresholds breach, surfacing human resolution actions (`Manual Override`, `Vision Rescue`, `Flag Legal`).
  - **Interactive Sandboxes**:
    - `RiskTierExplorerSection` (`#risk-tiers`): Clickable P0/P1/P2/P3 tabs detailing SLA and deterministic routing.
    - `TriagePreviewSection` (`#triage-preview`): Local triage queue with keyboard shortcuts (`A`/`O`/`L`/`N`) and transactional single-click `Undo`.
    - `UseCasesTabsSection` (`#use-cases`): Multi-format capability showcases.
  - **Screen 4 (`#audit-ledger`) — Cryptographic Audit Ledger & Local Architecture (`#local-mode`)**:
    - Interactive 4-block SHA-256 hash chain explorer linking previous to current block digests with live verification validation button.
    - 3 local-first air-gap architecture guarantee cards (Local SQLite Async, On-prem vLLM / Simulator, Zero Data Loss).
  - **Screen 5 (`#system-specs`) — System Specifications, Command Hub & Actionable Close**:
    - Performance metrics matrix (<50ms latency, >=97% accuracy, 100% offline, SHA-256 integrity).
    - `⌘K` command palette suite hub with large `Launch ShieldStaff Workspace` button.
    - Minimalist taste-compliant footer with contact details and 1-line self-hosted font licensing credit.
  - **Global Command Palette (`⌘K`)**:
    - Fast section navigation, 1-click investor demo loading, route switching, and light/dark theme toggle.
- **Page 2 (`/workspace`) — Conversational Copilot & Bento Canvas**:
  - **Top Context Bar**: Active project breadcrumb, Replit-style `Copilot Stream | Bento Canvas` segmented mode toggle, real-time agent telemetry pill with inline `[Pause Agent]` / `[Resume]`, and live caution counters.
  - **Mode A (Copilot Stream)**: Attio prompt hub greeting, central prompt composer box with steering controls, 5 quick workflow squircles (`Auto-Answer .XLSX`, `Flag Critical Risks`, `Verify Scan Readability`, `Check Policy Conflicts`, `Generate Executive Summary`), live agent activity cards, safe checkpoint banners, and human escalation cards with 3 resolution actions (`Manual Override`, `Accept Vision Rescue`, `Flag for Legal`).
  - **Mode B (Bento Canvas)**: Dot-grid canvas with 4 grouped intelligence Bento cards (`Corpus Architecture`, `Critical Risks & Contradictions`, `Human Action Queue`, `Verified Evidence Clauses`), floating bottom-left chat dock, and floating action pill.
  - **Right Inspector Drawer (`w-96`)**: Verified quotes, AST nodes, visual viewer (PDF with bounding-box highlights, Excel sheet, JSON tree), and SHA-256 audit hashes.
- **Page 3 (`/results`) — Executive Results & Report Builder**:
  - Top header bar with SHA-256 Zero-Data-Loss Verified badge, `Reset Filters`, `Export Answered .XLSX`, and `Download Summary Report`.
  - Top category legend bar with colored square indicators (Attio style).
  - Envoy executive summary callout card.
  - Stacked visual breakdown bar chart with hover tooltips.
  - Contributing findings table with inline editor and quote citations.
  - Right Configuration & Insight sidebar (`w-80`) with data source filter, grouping, segmentation, and blue pill toggle switches.

## Processing Contract & 7-Agent Pipeline

```text
Scout → Quartermaster → Chronos → Vanguard → Ranger → Arbiter → Envoy
```

`rapidfuzz.fuzz.partial_ratio` must reach ≥97%. Low-confidence/stamped nodes (<0.90 OCR) or unanswerable evidence hard-fail to `INSUFFICIENT_EVIDENCE` and `P0_CRITICAL` for human review.

## Verification & Build Checks

```bash
cd apps/api && .venv/bin/pytest tests/ -q
cd ../web && npm run build
node tests/test_interactive_home_e2e.js
```
