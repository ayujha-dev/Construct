import {
  AlertTriangle,
  ArrowRight,
  Bot,
  Check,
  CheckCircle2,
  ChevronRight,
  Command,
  Copy,
  ExternalLink,
  FileJson,
  FileSpreadsheet,
  FileText,
  Fingerprint,
  Pause,
  Play,
  Plus,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Trash2,
  UploadCloud,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  extractRealFiles,
  mergeStagedFiles,
  prefersReducedMotion,
  removeStagedFileAt,
  type StagedFileItem,
} from "../../../lib/landingContent";
import { useBertStore } from "../../../store/useBertStore";
import { HERO_CLAIM_DEMOS, type HeroClaimDemo } from "../homeData";

interface HeroEvidenceSectionProps {
  onOpenCommandPalette: () => void;
}

export function HeroEvidenceSection({ onOpenCommandPalette }: HeroEvidenceSectionProps) {
  const navigate = useNavigate();
  const { uploadFiles, loadDemo, workspaceId } = useBertStore();
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Staged files state
  const [stagedFiles, setStagedFiles] = useState<StagedFileItem[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [isLaunching, setIsLaunching] = useState(false);

  // Active studio demo state
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => prefersReducedMotion());
  const [activeClaimIdx, setActiveClaimIdx] = useState(0);
  const [isAutoCycling, setIsAutoCycling] = useState<boolean>(() => !prefersReducedMotion());
  const [isHoverPaused, setIsHoverPaused] = useState(false);
  const [pulseActive, setPulseActive] = useState(false);

  // Interactive simulated actions inside the studio
  const [actionStatus, setActionStatus] = useState<"IDLE" | "ACCEPTED" | "FLAGGED">("IDLE");
  const [copiedHash, setCopiedHash] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return;
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = (matches: boolean) => {
      setReducedMotion(matches);
      if (matches) setIsAutoCycling(false);
    };
    sync(mql.matches);
    const handler = (event: MediaQueryListEvent) => sync(event.matches);
    mql.addEventListener("change", handler);
    return () => mql.removeEventListener("change", handler);
  }, []);

  // Auto-cycle through format demos unless paused
  useEffect(() => {
    if (!isAutoCycling || isHoverPaused || reducedMotion) return;
    const timer = window.setTimeout(() => {
      setActiveClaimIdx((prev) => (prev + 1) % HERO_CLAIM_DEMOS.length);
      setActionStatus("IDLE");
    }, 5200);
    return () => window.clearTimeout(timer);
  }, [activeClaimIdx, isAutoCycling, isHoverPaused, reducedMotion]);

  // Pulse animation on tab change
  useEffect(() => {
    if (reducedMotion) return;
    setPulseActive(true);
    const timer = window.setTimeout(() => setPulseActive(false), 900);
    return () => window.clearTimeout(timer);
  }, [activeClaimIdx, reducedMotion]);

  const activeClaim: HeroClaimDemo = HERO_CLAIM_DEMOS[activeClaimIdx] ?? HERO_CLAIM_DEMOS[0];

  const handleSelectTab = (idx: number) => {
    setIsAutoCycling(false);
    setActiveClaimIdx(idx);
    setActionStatus("IDLE");
  };

  const handleCopyHash = () => {
    setCopiedHash(true);
    navigator.clipboard?.writeText("sha256:8f4b7a2d9c10e3f88b432a1e94d8091f");
    window.setTimeout(() => setCopiedHash(false), 1600);
  };

  const appendRealFiles = (files: File[]) => {
    if (!files.length) return;
    setStagedFiles((prev) => mergeStagedFiles(prev, files));
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    appendRealFiles(Array.from(e.target.files || []));
    e.target.value = "";
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    appendRealFiles(Array.from(e.dataTransfer.files || []));
  };

  const handlePrimaryLaunch = async () => {
    if (isLaunching) return;
    setIsLaunching(true);
    try {
      const realFiles = extractRealFiles(stagedFiles);
      if (realFiles.length > 0) {
        await uploadFiles(realFiles);
      } else {
        await loadDemo();
      }
      const ws = useBertStore.getState().workspaceId || workspaceId || "default";
      navigate(`/workspace?workspace=${encodeURIComponent(ws)}`);
    } finally {
      setIsLaunching(false);
    }
  };

  const handleLoadDemoOnly = async () => {
    if (isLaunching) return;
    setIsLaunching(true);
    try {
      await loadDemo();
      const ws = useBertStore.getState().workspaceId || workspaceId || "default";
      navigate(`/workspace?workspace=${encodeURIComponent(ws)}`);
    } finally {
      setIsLaunching(false);
    }
  };

  const handleLaunchCopilot = () => {
    const ws = useBertStore.getState().workspaceId || workspaceId || "default";
    navigate(`/workspace?workspace=${encodeURIComponent(ws)}`);
  };

  const FormatIcon =
    activeClaim.format === "PDF"
      ? FileText
      : activeClaim.format === "JSON"
        ? FileJson
        : FileSpreadsheet;

  return (
    <section
      id="hero"
      aria-label="Overview and Dual-Pane Studio"
      className="relative z-10 pt-20 pb-12 sm:pt-24 sm:pb-16 lg:py-20 px-4 sm:px-6 md:px-8 lg:px-12 bg-transparent text-[var(--text-primary)] flex flex-col justify-between min-h-[90vh]"
    >
      <div className="w-full max-w-6xl mx-auto space-y-8">
        {/* Top Headline & Category Definition */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-mono border bg-[var(--bg-surface)] text-[var(--accent-brand-ink)] border-[var(--border-subtle)] shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-[var(--accent-brand)] animate-pulse" aria-hidden="true" />
            <span className="font-semibold tracking-wide">
              ShieldStaff · DETERMINISTIC EVIDENCE VERIFICATION
            </span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[var(--text-primary)] leading-[1.08]">
            Drop files.{" "}
            <span className="italic font-normal text-[var(--accent-brand-ink)]">
              Verify every line.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed max-w-2xl mx-auto">
            Every answer is anchored to a source quote or flagged for review. Missing, stale,
            or low-confidence evidence fails closed to human triage instead of guessing.
          </p>
        </div>

        {/* Central Dual-Pane Studio App-Frame */}
        <div
          data-testid="hero-dual-pane-studio"
          onMouseEnter={() => setIsHoverPaused(true)}
          onMouseLeave={() => setIsHoverPaused(false)}
          className="w-full rounded-2xl bg-[#0B1020] text-slate-100 border border-slate-800 shadow-2xl overflow-hidden transition-all duration-200"
        >
          {/* Studio Chrome Header */}
          <div className="h-11 bg-[#0E1528] border-b border-slate-800 px-4 flex items-center justify-between gap-3 select-none">
            {/* Window controls & Title */}
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]/80" />
              </div>
              <div className="hidden sm:flex items-center gap-2 text-xs font-mono text-slate-400 truncate">
                <span className="text-slate-200 font-semibold">ShieldStaff Studio</span>
                <span>/</span>
                <span className="text-emerald-400 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  Live AST Verification
                </span>
              </div>
            </div>

            {/* Format Presets Switcher with E2E testids */}
            <div className="flex items-center gap-1.5 shrink-0">
              <div className="flex items-center bg-[#070B16] p-1 rounded-lg border border-slate-800">
                {HERO_CLAIM_DEMOS.map((claim, idx) => {
                  const selected = idx === activeClaimIdx;
                  return (
                    <button
                      key={claim.id}
                      type="button"
                      data-testid={`hero-claim-btn-${claim.format.toLowerCase()}`}
                      aria-pressed={selected}
                      onClick={() => handleSelectTab(idx)}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono font-medium transition-all cursor-pointer ${
                        selected
                          ? "bg-slate-800 text-emerald-400 font-bold shadow-xs"
                          : "text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      <span>{claim.format}</span>
                    </button>
                  );
                })}
              </div>

              {/* Auto / Pause Toggle */}
              <button
                type="button"
                data-testid="hero-demo-cycle-toggle"
                onClick={() => setIsAutoCycling((prev) => !prev)}
                className="hidden sm:inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#070B16] border border-slate-800 text-[11px] font-mono text-slate-400 hover:text-slate-200 cursor-pointer"
                title={isAutoCycling ? "Pause auto-rotation" : "Resume auto-rotation"}
              >
                {isAutoCycling && !reducedMotion ? <Pause size={10} /> : <Play size={10} />}
                <span>{isAutoCycling ? "Auto" : "Paused"}</span>
              </button>
            </div>
          </div>

          {/* Dual-Pane Body */}
          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[340px]">
            {/* Left Pane: Source Document Excerpt */}
            <div className="lg:col-span-6 p-4 sm:p-5 border-b lg:border-b-0 lg:border-r border-slate-800 flex flex-col justify-between bg-[#080D1A]/60">
              <div className="space-y-3">
                {/* Document metadata pill with hero-source-type-chip & hero-location-label */}
                <div className="flex items-center justify-between gap-2 text-xs font-mono">
                  <div className="flex items-center gap-2 text-slate-300 truncate">
                    <span
                      data-testid="hero-source-type-chip"
                      className="px-2 py-0.5 rounded bg-slate-800 border border-slate-700 text-emerald-400 font-bold text-[11px]"
                    >
                      {activeClaim.format}
                    </span>
                    <span className="font-semibold text-slate-200 truncate">
                      {activeClaim.sourceFile}
                    </span>
                  </div>
                  <span
                    data-testid="hero-location-label"
                    className="text-[11px] text-slate-300 bg-slate-900/90 px-2 py-0.5 rounded border border-slate-800 shrink-0"
                  >
                    {activeClaim.locationLabel}
                  </span>
                </div>

                {/* Document Canvas Box */}
                <div className="rounded-xl bg-[#050811] border border-slate-800 p-3.5 font-mono text-xs text-slate-300 space-y-2.5 relative overflow-hidden">
                  <div className="absolute top-2 right-2 text-[9px] uppercase tracking-wider text-slate-400 font-mono px-1.5 py-0.5 rounded bg-slate-900/80 border border-slate-800">
                    Canonical AST Excerpt
                  </div>

                  {/* PDF Preview */}
                  {activeClaim.format === "PDF" && activeClaim.pdfPreview && (
                    <div data-testid="hero-proof-pdf" className="space-y-2 pt-1 text-slate-300">
                      <div className="text-[11px] font-bold text-slate-400 border-b border-slate-800 pb-1">
                        {activeClaim.pdfPreview.sectionHeading}
                      </div>
                      <p className="text-slate-400 text-[11px] leading-relaxed">
                        {activeClaim.pdfPreview.linesBefore}
                      </p>
                      {/* Highlighted Bounding Box Target */}
                      <div
                        className={`p-2 rounded-lg border leading-relaxed text-slate-100 transition-all ${
                          pulseActive
                            ? "bg-emerald-950/70 border-emerald-400 ring-2 ring-emerald-500/40 text-emerald-200"
                            : "bg-emerald-950/40 border-emerald-500/50 text-emerald-100"
                        }`}
                      >
                        <div className="flex items-center justify-between text-[10px] text-emerald-400 font-mono mb-1">
                          <span className="flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                            Target Locator: bbox [72, 610, 512, 636]
                          </span>
                          <span className="text-[9px] text-emerald-400/80">OCR Conf: 0.99</span>
                        </div>
                        <span className="font-serif italic text-sm text-emerald-200">
                          &ldquo;{activeClaim.pdfPreview.highlightedLine}&rdquo;
                        </span>
                      </div>
                      <p className="text-slate-400 text-[11px] leading-relaxed">
                        {activeClaim.pdfPreview.linesAfter}
                      </p>
                    </div>
                  )}

                  {/* JSON Preview */}
                  {activeClaim.format === "JSON" && activeClaim.jsonPreview && (
                    <div data-testid="hero-proof-json" className="space-y-1 pt-1 font-mono text-xs">
                      {activeClaim.jsonPreview.lines.map((line, i) => (
                        <div
                          key={i}
                          className={`px-1.5 py-0.5 rounded ${
                            line.isTarget
                              ? "bg-amber-950/60 border border-amber-500/60 text-amber-200 font-bold"
                              : "text-slate-400"
                          }`}
                        >
                          <span className="text-slate-400 select-none mr-2">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <span>{line.text}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* XLSX Preview */}
                  {activeClaim.format === "XLSX" && activeClaim.xlsxPreview && (
                    <div data-testid="hero-proof-xlsx" className="space-y-2 pt-1">
                      <div className="text-[10px] text-slate-400 font-mono">
                        Sheet: <span className="text-slate-200">{activeClaim.xlsxPreview.sheetName}</span>
                      </div>
                      <div className="border border-slate-800 rounded-lg overflow-hidden">
                        <table className="w-full text-[11px] text-left">
                          <thead className="bg-[#0C1222] text-slate-400 font-mono text-[10px] border-b border-slate-800">
                            <tr>
                              {activeClaim.xlsxPreview.headers.map((h, i) => (
                                <th key={i} className="px-2 py-1">
                                  {h}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-800/60">
                            {activeClaim.xlsxPreview.rows.map((r, i) => (
                              <tr
                                key={i}
                                className={
                                  r.isTarget
                                    ? "bg-emerald-950/40 text-emerald-200 font-medium"
                                    : "text-slate-400"
                                }
                              >
                                <td className="px-2 py-1 font-mono text-slate-400">{r.rowNum}</td>
                                {r.cells.map((c, ci) => (
                                  <td key={ci} className="px-2 py-1 truncate max-w-[120px]">
                                    {c}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Bottom clause tabs */}
              <div className="mt-3 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
                <span className="font-mono">Claim: {activeClaim.claimChip}</span>
                <span className="text-emerald-400 font-mono font-medium">
                  {activeClaim.matchBadge}
                </span>
              </div>
            </div>

            {/* Right Pane: Live Verification Engine & AST Telemetry */}
            <div className="lg:col-span-6 p-4 sm:p-5 flex flex-col justify-between bg-[#0B1020] space-y-4">
              <div className="space-y-3.5">
                {/* Telemetry Status Bar */}
                <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="font-mono text-xs font-semibold text-slate-200">
                      Vanguard AST Engine
                    </span>
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 font-mono text-xs font-bold">
                    <ShieldCheck size={12} />
                    <span>98.4% Fuzz Match</span>
                  </div>
                </div>

                {/* Parsed Claim Box */}
                <div className="space-y-1.5">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                    Extracted Verbatim Clause
                  </span>
                  <div className="p-3 rounded-xl bg-[#060A14] border border-slate-800 text-xs font-mono text-slate-200 leading-relaxed">
                    <span className="text-emerald-400 font-bold">verbatim_quote: </span>
                    <span>&ldquo;{activeClaim.claimText}&rdquo;</span>
                  </div>
                </div>

                {/* Cryptographic SHA-256 Ledger Stamp */}
                <div className="p-2.5 rounded-xl bg-[#070D1A] border border-slate-800/90 flex items-center justify-between gap-2 text-xs font-mono">
                  <div className="flex items-center gap-2 text-slate-400 truncate">
                    <Fingerprint size={14} className="text-slate-300 shrink-0" />
                    <span className="text-slate-400">SHA-256:</span>
                    <span className="text-slate-300 truncate">
                      8f4b7a2d9c10e3f88b432a1e94d8091f
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyHash}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-[10px] text-slate-300 cursor-pointer shrink-0 transition-colors"
                  >
                    {copiedHash ? <Check size={11} className="text-emerald-400" /> : <Copy size={11} />}
                    <span>{copiedHash ? "Copied" : "Copy"}</span>
                  </button>
                </div>

                {/* Simulated Verification Reaction */}
                {actionStatus !== "IDLE" && (
                  <div
                    className={`p-2.5 rounded-xl border text-xs font-mono flex items-center justify-between transition-all ${
                      actionStatus === "ACCEPTED"
                        ? "bg-emerald-950/70 border-emerald-500/70 text-emerald-200"
                        : "bg-rose-950/70 border-rose-500/70 text-rose-200"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      {actionStatus === "ACCEPTED" ? (
                        <CheckCircle2 size={14} className="text-emerald-400" />
                      ) : (
                        <ShieldAlert size={14} className="text-rose-400" />
                      )}
                      <span>
                        {actionStatus === "ACCEPTED"
                          ? "Status: VERIFIED_CANONICAL · Stamped to Audit Ledger"
                          : "Status: ESCALATED_P0 · Routed to Human Triage Queue"}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActionStatus("IDLE")}
                      className="text-slate-400 hover:text-slate-200"
                    >
                      <X size={12} />
                    </button>
                  </div>
                )}
              </div>

              {/* Action Buttons inside studio */}
              <div className="pt-3 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setActionStatus("ACCEPTED")}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-mono font-semibold transition-all cursor-pointer active:scale-95"
                  >
                    <Check size={12} />
                    <span>Accept Evidence</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActionStatus("FLAGGED")}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono font-semibold transition-all cursor-pointer active:scale-95"
                  >
                    <AlertTriangle size={12} className="text-amber-400" />
                    <span>Flag for Triage</span>
                  </button>
                </div>

                <div className="text-[10px] font-mono text-slate-400">
                  Zero hallucinations · Deterministic
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Integrated Dossier Staging & Launch Bar (Satisfies B5.6 and B5.7 tests) */}
        <div
          data-testid="landing-intake-card"
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          className={`w-full max-w-4xl mx-auto rounded-2xl bg-[var(--bg-surface)] border p-4 sm:p-5 shadow-lg transition-colors flex flex-col sm:flex-row items-center justify-between gap-4 ${
            isDragging
              ? "border-[var(--accent-brand-ring)] ring-4 ring-[var(--accent-brand-soft)]"
              : "border-[var(--border-subtle)]"
          }`}
        >
          {/* File Input with id="landing-file-input" */}
          <input
            id="landing-file-input"
            type="file"
            ref={fileInputRef}
            onChange={handleFileSelect}
            multiple
            accept=".pdf,.xlsx,.xls,.csv,.json,.txt,.md"
            className="sr-only"
            aria-label="Upload files for verification"
          />

          {/* Left: Quick Staging Dropzone / Status */}
          <div className="flex items-center gap-3 w-full sm:w-auto min-w-0">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="w-10 h-10 rounded-xl bg-[var(--accent-brand-soft)] text-[var(--accent-brand-ink)] flex items-center justify-center shrink-0 cursor-pointer hover:scale-105 transition-transform"
              title="Add documents or spreadsheets"
            >
              <UploadCloud size={18} />
            </button>
            <div className="min-w-0 text-left">
              <div className="flex items-center gap-2">
                <span data-testid="staged-files-count" className="text-xs font-bold text-[var(--text-primary)] truncate">
                  {stagedFiles.length === 0
                    ? "Drag & drop files or click to stage"
                    : `${stagedFiles.length} file${stagedFiles.length === 1 ? "" : "s"} staged`}
                </span>
                {stagedFiles.length > 0 && (
                  <button
                    type="button"
                    data-testid="clear-staged-files"
                    onClick={() => setStagedFiles([])}
                    className="text-[11px] text-[var(--status-danger-ink)] hover:underline cursor-pointer"
                  >
                    Clear
                  </button>
                )}
              </div>
              <p className="text-[11px] text-[var(--text-secondary)] truncate">
                Supports .pdf, .xlsx questionnaires, .json IAM · Max 100MB batch
              </p>
            </div>
          </div>

          {/* Right: Actions with exact testids: landing-primary-cta, landing-demo-link, landing-copilot-cta */}
          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto justify-end shrink-0">
            <button
              type="button"
              data-testid="landing-demo-link"
              onClick={handleLoadDemoOnly}
              disabled={isLaunching}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-sunken)] hover:border-[var(--accent-brand-border)] text-xs font-semibold text-[var(--text-primary)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-brand-ring)] active:scale-95 transition-all"
            >
              <Sparkles size={13} className="text-[var(--accent-brand-ink)]" />
              <span>Load demo case</span>
            </button>

            <button
              type="button"
              data-testid="landing-copilot-cta"
              onClick={handleLaunchCopilot}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-sunken)] hover:border-[var(--accent-brand-border)] text-xs font-semibold text-[var(--text-primary)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-brand-ring)] active:scale-95 transition-all"
            >
              <Bot size={13} className="text-[var(--accent-brand-ink)]" />
              <span>Launch Live Copilot</span>
            </button>

            <button
              type="button"
              data-testid="landing-primary-cta"
              onClick={handlePrimaryLaunch}
              disabled={isLaunching}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[var(--accent-brand)] hover:opacity-95 text-[var(--accent-brand-contrast)] text-xs font-semibold shadow-md cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-brand-ring)] active:translate-y-[1px] transition-all"
            >
              <span>
                {isLaunching
                  ? "Launching..."
                  : stagedFiles.length === 0
                    ? "Launch Demo Dossier"
                    : "Start Agent Review"}
              </span>
              <ArrowRight size={13} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
