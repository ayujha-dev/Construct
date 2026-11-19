import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  FileCheck2,
  FileSearch,
  Lock,
  RotateCcw,
  Scale,
  ShieldAlert,
  ShieldCheck,
  Sliders,
  Sparkles,
  UserCheck,
} from "lucide-react";
import { useMemo, useState } from "react";
import { VERIFICATION_GATE_PILLARS } from "../../../lib/landingContent";
import { VERIFICATION_FIXED_SOURCE, VERIFICATION_PRESETS } from "../homeData";
import {
  GATE_CITATION_THRESHOLD,
  GATE_MIN_QUOTE_CHARS,
  GATE_MIN_QUOTE_WORDS,
  evaluateVerificationGate,
} from "../verificationSim";

export function VerificationGatePlayground() {
  // Quote input state
  const [candidateQuote, setCandidateQuote] = useState<string>(VERIFICATION_PRESETS[0].quote);
  const [activePresetId, setActivePresetId] = useState<string>(VERIFICATION_PRESETS[0].id);

  // Dual threshold sliders state
  const [ocrConfidence, setOcrConfidence] = useState<number>(98); // 70 - 100
  const [fuzzRatioOverride, setFuzzRatioOverride] = useState<number>(99); // 50 - 100
  const [triageAction, setTriageAction] = useState<string | null>(null);

  const evaluated = useMemo(
    () => evaluateVerificationGate(candidateQuote, VERIFICATION_FIXED_SOURCE, GATE_CITATION_THRESHOLD),
    [candidateQuote]
  );

  // Compute overall gate status combining quote evaluation & OCR threshold
  const ocrPassed = ocrConfidence >= 90;
  const quotePassed = evaluated.status === "PASS" && fuzzRatioOverride >= 97;
  const isTrip = !ocrPassed || !quotePassed;

  const handlePresetClick = (presetId: string, quote: string, ocrVal: number, fuzzVal: number) => {
    setActivePresetId(presetId);
    setCandidateQuote(quote);
    setOcrConfidence(ocrVal);
    setFuzzRatioOverride(fuzzVal);
    setTriageAction(null);
  };

  const resetNominal = () => {
    setActivePresetId("exact-pass");
    setCandidateQuote(VERIFICATION_PRESETS[0].quote);
    setOcrConfidence(98);
    setFuzzRatioOverride(99);
    setTriageAction(null);
  };

  return (
    <section
      id="verification-gate"
      aria-label="Verification Gate & Triage Simulator"
      className="relative z-10 scroll-mt-16 py-16 sm:py-20 px-4 sm:px-6 md:px-8 lg:px-12 text-[var(--text-primary)] border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/85 backdrop-blur-sm min-h-[90vh] flex flex-col justify-center"
    >
      <span id="security-gate" className="scroll-mt-20 block h-0 w-0 overflow-hidden" aria-hidden="true" />
      <div className="w-full max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="max-w-3xl space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full text-xs font-mono border bg-[var(--bg-surface)] text-[var(--accent-brand-ink)] border-[var(--border-subtle)] shadow-2xs">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--status-verified-solid)]" aria-hidden="true" />
            <span>03 · FAIL-CLOSED VERIFICATION GATE &amp; TRIAGE SIMULATOR</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[var(--text-primary)] tracking-tight">
            Adjust OCR and fuzzy matching thresholds. Watch the fail-closed gate trip.
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            ShieldStaff enforces a strict &ge;97% quote match and &ge;0.90 OCR confidence.
            When a threshold is breached, the engine refuses to guess and escalates to human triage.
          </p>
        </div>

        {/* Interactive Simulator Grid */}
        <div
          data-testid="verification-gate-playground"
          className="rounded-2xl bg-[var(--bg-sunken)] border border-[var(--border-subtle)] p-5 sm:p-6 space-y-6 shadow-sm"
        >
          {/* Preset Buttons matching testids */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[var(--border-subtle)]">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-mono text-[var(--text-secondary)] font-semibold">
                Scenarios:
              </span>
              <button
                type="button"
                data-testid="gate-preset-exact-pass"
                onClick={() =>
                  handlePresetClick(
                    "exact-pass",
                    "Access control requires multifactor authentication for all privileged accounts across production environments.",
                    98,
                    99
                  )
                }
                className={`px-3 py-1 rounded-full text-xs font-mono font-semibold border cursor-pointer transition-all ${
                  activePresetId === "exact-pass"
                    ? "bg-emerald-700 text-white border-emerald-700 shadow-xs"
                    : "bg-[var(--bg-surface)] text-[var(--text-primary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]"
                }`}
              >
                Pass (&ge;97% &amp; OCR 0.98)
              </button>

              <button
                type="button"
                data-testid="gate-preset-weak-header"
                onClick={() =>
                  handlePresetClick("weak-header", "Section 4.2 Logical Access", 98, 98)
                }
                className={`px-3 py-1 rounded-full text-xs font-mono font-semibold border cursor-pointer transition-all ${
                  activePresetId === "weak-header"
                    ? "bg-amber-700 text-white border-amber-700 shadow-xs"
                    : "bg-[var(--bg-surface)] text-[var(--text-primary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]"
                }`}
              >
                Weak: Bare Heading
              </button>

              <button
                type="button"
                data-testid="gate-preset-fail-mismatch"
                onClick={() =>
                  handlePresetClick(
                    "fail-mismatch",
                    "Hardware security keys are optional for staging engineers on weekends.",
                    96,
                    42
                  )
                }
                className={`px-3 py-1 rounded-full text-xs font-mono font-semibold border cursor-pointer transition-all ${
                  activePresetId === "fail-mismatch"
                    ? "bg-rose-700 text-white border-rose-700 shadow-xs"
                    : "bg-[var(--bg-surface)] text-[var(--text-primary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]"
                }`}
              >
                Paraphrase Drift (42% &lt; 97%)
              </button>

              <button
                type="button"
                data-testid="gate-preset-too-short"
                onClick={() => handlePresetClick("too-short", "multifactor auth", 99, 100)}
                className={`px-3 py-1 rounded-full text-xs font-mono font-semibold border cursor-pointer transition-all ${
                  activePresetId === "too-short"
                    ? "bg-amber-700 text-white border-amber-700 shadow-xs"
                    : "bg-[var(--bg-surface)] text-[var(--text-primary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]"
                }`}
              >
                Weak: Too Short (&lt;24 chars)
              </button>
            </div>

            <button
              type="button"
              onClick={resetNominal}
              className="inline-flex items-center gap-1 text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              <RotateCcw size={12} />
              <span>Reset</span>
            </button>
          </div>

          {/* Interactive Dual Sliders Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
            {/* Slider 1: OCR Confidence */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="font-bold text-[var(--text-primary)] flex items-center gap-1.5">
                  <Sliders size={13} className="text-[var(--accent-brand-ink)]" />
                  Scout OCR Confidence Score
                </span>
                <span
                  className={`px-2 py-0.5 rounded font-bold tabular-nums ${
                    ocrConfidence >= 90
                      ? "bg-[var(--status-verified-soft)] text-[var(--status-verified-ink)]"
                      : "bg-[var(--status-danger-soft)] text-[var(--status-danger-ink)]"
                  }`}
                >
                  {(ocrConfidence / 100).toFixed(2)} {ocrConfidence < 90 && "(FAIL < 0.90)"}
                </span>
              </div>
              <input
                type="range"
                min="70"
                max="100"
                value={ocrConfidence}
                onChange={(e) => {
                  setActivePresetId("");
                  setOcrConfidence(Number(e.target.value));
                  setTriageAction(null);
                }}
                className="w-full accent-[var(--accent-brand)] cursor-pointer"
              />
              <div className="flex justify-between text-[10px] font-mono text-[var(--text-secondary)]">
                <span>0.70 (Degraded scan)</span>
                <span className="font-bold text-[var(--status-warning-ink)]">0.90 Gate</span>
                <span>1.00 (Flawless)</span>
              </div>
            </div>

            {/* Slider 2: Fuzzy Match Ratio */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="font-bold text-[var(--text-primary)] flex items-center gap-1.5">
                  <Scale size={13} className="text-[var(--accent-brand-ink)]" />
                  Arbiter Fuzzy Quote Match
                </span>
                <span
                  className={`px-2 py-0.5 rounded font-bold tabular-nums ${
                    fuzzRatioOverride >= 97
                      ? "bg-[var(--status-verified-soft)] text-[var(--status-verified-ink)]"
                      : "bg-[var(--status-danger-soft)] text-[var(--status-danger-ink)]"
                  }`}
                >
                  {fuzzRatioOverride}% {fuzzRatioOverride < 97 && "(TRIP < 97%)"}
                </span>
              </div>
              <input
                type="range"
                min="50"
                max="100"
                value={fuzzRatioOverride}
                onChange={(e) => {
                  setActivePresetId("");
                  setFuzzRatioOverride(Number(e.target.value));
                  setTriageAction(null);
                }}
                className="w-full accent-[var(--accent-brand)] cursor-pointer"
              />
              <div className="flex justify-between text-[10px] font-mono text-[var(--text-secondary)]">
                <span>50% (Hallucination)</span>
                <span className="font-bold text-[var(--status-warning-ink)]">&ge;97% Gate</span>
                <span>100% (Verbatim)</span>
              </div>
            </div>
          </div>

          {/* Interactive Source Sentence & Live Gate Result */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Left: Source & Editable Candidate */}
            <div className="lg:col-span-7 space-y-3">
              <div className="p-3.5 rounded-xl bg-[#0C1222] text-slate-100 border border-slate-800 space-y-1">
                <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-400">
                  Ground Truth AST Clause (SOC2_Type_II_2026.pdf · p. 14)
                </div>
                <p
                  data-testid="gate-source-sentence"
                  className="font-mono text-xs leading-relaxed text-slate-300"
                >
                  {VERIFICATION_FIXED_SOURCE}
                </p>
              </div>

              <div className="space-y-1">
                <label
                  htmlFor="verification-quote-input"
                  className="block text-xs font-mono font-bold uppercase tracking-wider text-[var(--text-primary)]"
                >
                  Candidate Quote Input (edit to test score)
                </label>
                <textarea
                  id="verification-quote-input"
                  data-testid="gate-quote-input"
                  rows={2}
                  value={candidateQuote}
                  onChange={(e) => {
                    setActivePresetId("");
                    setCandidateQuote(e.target.value);
                    setTriageAction(null);
                  }}
                  className="w-full rounded-xl bg-[var(--bg-surface)] border border-[var(--border-strong)] p-3 font-mono text-xs text-[var(--text-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-brand-ring)]"
                />
              </div>
            </div>

            {/* Right: Real-time Gate Reaction Card */}
            <div
              className={`lg:col-span-5 p-4 rounded-xl border flex flex-col justify-between transition-all ${
                !isTrip
                  ? "bg-[var(--status-verified-soft)]/50 border-[var(--status-verified-border)]"
                  : "bg-[var(--status-danger-soft)]/50 border-[var(--status-danger-border)]"
              }`}
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                    Gate Decision
                  </span>
                  <span
                    data-testid="gate-result-badge"
                    data-gate-status={evaluated.status}
                    className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full font-mono text-xs font-bold border ${
                      !isTrip
                        ? "bg-[var(--status-verified-soft)] text-[var(--status-verified-ink)] border-[var(--status-verified-border)]"
                        : "bg-[var(--status-danger-soft)] text-[var(--status-danger-ink)] border-[var(--status-danger-border)]"
                    }`}
                  >
                    {!isTrip ? <CheckCircle2 size={12} /> : <ShieldAlert size={12} />}
                    <span>{!isTrip ? "PASS · VERIFIED" : evaluated.statusBadge}</span>
                  </span>
                </div>

                <div className="space-y-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <span
                      data-testid="gate-score-value"
                      className="font-serif text-3xl font-semibold text-[var(--text-primary)] tabular-nums"
                    >
                      {evaluated.score.toFixed(1)}%
                    </span>
                    <span className="font-mono text-[11px] text-[var(--text-secondary)] tabular-nums">
                      vs {GATE_CITATION_THRESHOLD.toFixed(1)}% threshold
                    </span>
                  </div>

                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    {!isTrip
                      ? "Quote matches canonical AST sentence verbatim with no drift. Safe for automated executive synthesis."
                      : ocrConfidence < 90
                        ? `Scout flagged OCR confidence at ${(ocrConfidence / 100).toFixed(2)} (< 0.90). Automated verification blocked.`
                        : `Quote match calculated at ${fuzzRatioOverride}% (< 97% gate). Prevented hallucination, isolated for human triage.`}
                  </p>
                </div>

                {/* Human Triage Action Feedback */}
                {triageAction && (
                  <div className="p-2 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[11px] font-mono text-[var(--accent-brand-ink)]">
                    Action executed: <strong>{triageAction}</strong>
                  </div>
                )}
              </div>

              {/* Triage Escalation Actions */}
              <div className="pt-3 border-t border-[var(--border-subtle)] mt-3 space-y-2">
                <div className="text-[10px] font-mono uppercase tracking-wider text-[var(--text-secondary)]">
                  {isTrip ? "Available Human Triage Actions:" : "Automated Workflow Status:"}
                </div>
                {isTrip ? (
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() => setTriageAction("Manual Human Override Applied")}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[var(--status-override-soft)] text-[var(--status-override-ink)] border border-[var(--status-override-border)] text-xs font-semibold hover:opacity-90 cursor-pointer active:scale-95"
                    >
                      <UserCheck size={11} />
                      <span>Manual Override</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setTriageAction("Vision Rescue Crop Verified")}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[var(--accent-brand-soft)] text-[var(--accent-brand-ink)] border border-[var(--accent-brand-border)] text-xs font-semibold hover:opacity-90 cursor-pointer active:scale-95"
                    >
                      <FileSearch size={11} />
                      <span>Vision Rescue</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setTriageAction("Flagged to Legal Escalation Queue")}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[var(--status-warning-soft)] text-[var(--status-warning-ink)] border border-[var(--status-warning-border)] text-xs font-semibold hover:opacity-90 cursor-pointer active:scale-95"
                    >
                      <Scale size={11} />
                      <span>Flag Legal</span>
                    </button>
                  </div>
                ) : (
                  <div className="text-xs font-mono text-[var(--status-verified-ink)] flex items-center gap-1.5">
                    <CheckCircle2 size={13} />
                    <span>Certified Zero Hallucination · Stamped to Ledger</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* 3 Verification Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {VERIFICATION_GATE_PILLARS.map((pillar) => (
            <article
              key={pillar.id}
              className="rounded-2xl bg-[var(--bg-sunken)] border border-[var(--border-subtle)] p-5 sm:p-6 flex flex-col justify-between hover:-translate-y-0.5 transition-transform duration-150 shadow-2xs"
            >
              <div>
                <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold text-[var(--accent-brand-ink)]">
                  <Lock size={12} />
                  <span>{pillar.tag}</span>
                </div>
                <h3 className="font-serif text-lg font-semibold text-[var(--text-primary)] mt-2">
                  {pillar.title}
                </h3>
                <p className="text-xs text-[var(--text-secondary)] mt-2 leading-relaxed">
                  {pillar.summary}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[var(--border-subtle)] text-[11px] font-mono text-[var(--text-secondary)]">
                {pillar.contractNote}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
