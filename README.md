# ShieldStaff — Evidence-Verified Document Intelligence Platform

**ShieldStaff** is an evidence-first document intelligence platform and conversational copilot for security questionnaires, contract risk triage, and compliance audits. It ingests PDF, XLSX, JSON, TXT, and Markdown files into an immutable Abstract Syntax Tree (AST), runs a 7-agent review pipeline, verifies every claim against source quotes (`rapidfuzz >= 97%` and critical-entity `logprob >= 0.92`), and produces audit-ready outputs.

> **Core Guarantee:** Every answer is tied to a source quote or flagged for review. Missing, stale, or low-confidence evidence fails closed to human triage.

---

## Quick Start: Run & View the Dev Build

### 1. Start the Backend API (Port `8000`)

```bash
cd apps/api
source .venv/bin/activate
uvicorn bert.main:app --port 8000
```

- Health check: <http://localhost:8000/health>
- Persists documents, AST nodes, work items, checkpoints, and SHA-256 `AuditLog` rows in local async SQLite (`sqlite_async`).

### 2. Start the Frontend Web App (Port `5173`)

```bash
cd apps/web
npm install
npm run dev
```

Open **<http://localhost:5173>** in your browser.

---

## Offline Local Simulation Mode

ShieldStaff includes a built-in deterministic offline simulation mode in the web client (`apps/web/src/store/useBertStore.ts`). If the backend API on port `8000` is unreachable, the frontend automatically runs in **Offline Local Mode**:

- Staging and uploading real `.pdf`, `.xlsx`, `.json`, `.txt`, and `.md` files parses and previews them directly in browser state.
- Clicking **Launch Demo Dossier** / **Load demo case** loads the 4-document demo corpus (`SOC2_Type_II_2026.pdf`, `aws_iam_prod_config.json`, `Legacy_InfoSec_Policy_2023.pdf`, `Enterprise_Security_Questionnaire.xlsx`) so you can inspect `/workspace`, `/triage`, and `/results` without an external LLM or cloud dependency.
- All interactive homepage playgrounds (Verification Gate Playground, Pipeline Explorer, Risk Tiers, Triage Preview, Use Case tabs, Cryptographic Ledger Explorer) run deterministically in local state with zero backend mutation.

---

## Interactive Homepage & Visual Architecture (Tasteskill Software Archetype)

The homepage follows the **Tasteskill Software Archetype** (`figma.com` / `x.ai` bar): high-density technical typography, full-viewport section pacing (1440×900 baseline), live interactive product app-frames, and quiet hover micro-animations.

### Full-Width Docked Frosted Glass Header (`DockedGlassHeader.tsx`)
- Docked at `top-0` with `backdrop-blur-md` and hairline bottom border.
- **Left**: ShieldStaff monogram mark, wordmark, and live telemetry indicator (`7-Agent WebSocket` / `Air-Gapped Local Mode`).
- **Center**: 5 curated viewport section tabs with live scroll-spy highlight (`01 Studio`, `02 Pipeline`, `03 Gate & Triage`, `04 Ledger & Local`, `05 Specs`).
- **Right**: Global Search (`⌘K`), Theme Toggle, and tactile `Launch Workspace →` CTA.
- Provides balanced, symmetrical full-width content edges without left offset rails.

### ShapeGrid + Aurora Animated Backdrop
- **Layered Canvas (`apps/web/src/features/home/background/`)**:
  - `HomeBackdrop.tsx` & `HomeBackdropInner.tsx` render a fixed, non-blocking backdrop (`pointer-events-none`, `aria-hidden="true"`).
  - **Layer 1**: `var(--bg-canvas)` archival warm paper (`#FAF8F5` light) / midnight ledger (`#0E1117` dark).
  - **Layer 2**: `ShapeGrid` interactive geometric lattice with `clickCascade` active inside `#hero` and disabled below the fold.
  - **Layer 3**: `Aurora` WebGL2 shader scoped to the hero header with automatic static gradient fallback when WebGL2 is unavailable.
  - **Layer 4**: Theme-aware readability scrim ensuring WCAG AA (`>= 4.5:1`) text contrast across both Light and Dark themes.
  - Automatically pauses animations on `prefers-reduced-motion: reduce` and hidden browser tabs.

### 5 Curated Viewport Screens (`apps/web/src/features/home/`)
1. **Screen 1: Hero Dual-Pane Studio & Intake (`#hero`)**:
   - **Dual-Pane App-Frame (`#0B1020`)**:
     - **Left Pane**: Interactive document AST viewer supporting **PDF page + bounding box** (`Page 14 · bbox [72, 610, 512, 636]`), **JSON path** (`$.rules.wildcard-admin.action`), and **XLSX row** (`Questionnaire!A5:D5`).
     - **Right Pane**: Real-time verification engine displaying `98.4% Fuzz Match`, cryptographic `SHA-256` hash stamp, active agent telemetry, and interactive `[Accept Evidence]` / `[Flag for Triage]` buttons with instant state feedback.
   - **Integrated Intake Bar**: Drag-and-drop multi-file staging dropzone (`#landing-file-input`), `[Load demo case]`, and primary `[Launch Demo Dossier]` / `[Start Agent Review]` button wired to `useBertStore`.
2. **Screen 2: 7-Agent Pipeline Explorer (`#pipeline` / `#pipeline-explorer`)**:
   - Sequential flow (`Scout` → `Quartermaster` → `Chronos` → `Vanguard` → `Ranger` → `Arbiter` → `Envoy`).
   - Animated emerald pulse signal trail across stages, keyboard navigation (`Arrow keys`), and stage detail inspector (Input Contract, Output AST Artifact, Hard Failure Trigger).
   - **Simulate Full Pipeline** button that steps a sample dossier through `pending -> running -> done`.
3. **Screen 3: Verification Gate & Fail-Closed Triage Simulator (`#verification-gate` / `#security-gate`)**:
   - Live editable candidate quote tester against fixed source AST sentence.
   - Interactive dual sliders: **Scout OCR Confidence** (0.70–1.00, 0.90 gate) and **Arbiter Fuzzy Match** (50%–100%, 97% gate).
   - Dynamic fail-closed tripping to `FAIL CLOSED · P0 ESCALATION` when thresholds breach, surfacing human resolution actions (`Manual Override`, `Vision Rescue`, `Flag Legal`).
   - 4 quick scenarios (`Pass`, `Degraded Scan`, `Paraphrase Drift`, `Bare Heading`).
4. **Interactive Capability Sandboxes**:
   - **Risk Tier Explorer (`#risk-tiers`)**: Clickable `P0_CRITICAL`, `P1_HIGH`, `P2_MEDIUM`, and `P3_LOW` tabs detailing score bands, SLAs, deterministic routing, and sample findings.
   - **Human Triage Preview (`#triage-preview`)**: Local-state sandbox with three escalations, keyboard shortcuts (`A`/`O`/`L`/`N`), and single-click `Undo` toast.
   - **Use Cases Tabs (`#use-cases`)**: Interactive mini-demos for **Security Questionnaire** (`.xlsx`), **Contract Risk Triage** (`Chronos` + `Vanguard`), and **Degraded Scans** (`Scout` OCR threshold `0.90` + Vision Rescue).
5. **Screen 4: Cryptographic Audit Ledger & Local Architecture (`#audit-ledger` / `#local-mode`)**:
   - Interactive 4-block SHA-256 hash chain explorer linking previous to current block digests with live verification validation button.
   - 3 local-first air-gap architecture guarantee cards (Local SQLite Async, On-prem vLLM / Simulator, Zero Data Loss Protocol).
6. **Screen 5: System Specifications, Command Hub & Actionable Close (`#system-specs`)**:
   - High-throughput performance metrics matrix (<50ms latency, >=97% accuracy, 100% offline, SHA-256 integrity).
   - `⌘K` command suite hub with large `Launch ShieldStaff Workspace` CTA.
   - Minimalist taste-compliant footer with contact info and 1-line self-hosted font licensing credit.
7. **Global Command Palette (`⌘K`)**:
   - Accessible via keyboard (`⌘K` / `Ctrl+K`) or button trigger, supporting instant section jumps, 1-click investor demo loading, route navigation, and theme toggling.

---

## 7-Agent Review Pipeline

```text
Scout → Quartermaster → Chronos → Vanguard → Ranger → Arbiter → Envoy
```

1. **Scout (`Qwen2.5-VL-7B`):** Detects low-confidence (`ocr_confidence < 0.90`) scan crops, stamps, and handwriting and queues Vision Rescue bounding boxes for human verification.
2. **Quartermaster (`Qwen2.5-14B`):** Classifies AST nodes into compliance domains (Access Control, IAM, Data Retention, Liability) while preserving exact source locators.
3. **Chronos (`Qwen2.5-14B`):** Ranks policy versions by effective date and builds `superseded_by` lineage edges across years.
4. **Vanguard (`Qwen2.5-14B` + Deterministic Rules):** Computes `0–100` risk scores and assigns priority tiers (`P0_CRITICAL` to `P3_LOW`) for wildcards (`s3:*`), uncapped liability, and weak OCR.
5. **Ranger (`Qwen2.5-14B` + Instructor):** Extracts strict JSON `ExtractedFact` payloads paired with verbatim source quotes and token logprobs.
6. **Arbiter (`Qwen2.5-14B`):** Cross-checks governing vs. superseded documents and surfaces explicit `TEMPORAL_CONFLICT` items.
7. **Envoy (`Qwen2.5-14B`):** Synthesizes answers, executive summaries, and `.XLSX` exports strictly from gate-passed facts—or fails closed to `/triage` with `INSUFFICIENT_EVIDENCE`.

---

## Application Routes

- **`/`** — ShieldStaff interactive landing page, dual-pane studio, multi-file intake, and showcase playgrounds.
- **`/workspace`** — Conversational Copilot Stream & Bento Document Canvas with live Pause/Resume telemetry and Right Inspector Drawer (PDF bounding-box viewer, JSON tree, Spreadsheet grid, and SHA-256 AST checksums).
- **`/triage`** — Two-pane Human Triage Queue (`P0`–`P3`) with evidence-visibility gating, `J/K/A/O/L/N` keyboard shortcuts, bulk resolution, and transactional Undo.
- **`/results`** — Executive Results dashboard, category breakdown, `.XLSX` export, and SHA-256 Audit Ledger (`/results?tab=audit`).

---

## Verification & Testing

```bash
# 1. Frontend TypeScript check + production Vite bundle (must exit 0)
cd apps/web && npm run build

# 2. End-to-End headless Chrome test suite (verifies all interactive features)
node tests/test_interactive_home_e2e.js

# 3. Backend pytest suite
cd apps/api && .venv/bin/pytest tests/ -q

# 4. Phase 8 design system unit tests
cd apps/web && npx jiti src/tests/phase8_design_system_unit.ts
```
