import {
  ArrowRight,
  Check,
  Command,
  FileCheck2,
  HardDrive,
  Keyboard,
  ShieldCheck,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { scrollToSection } from "../../../lib/landingContent";
import { useBertStore } from "../../../store/useBertStore";
import { LANDING_SECTION_ITEMS } from "../homeData";

interface SystemSpecsCloseSectionProps {
  onOpenCommandPalette: () => void;
}

export function SystemSpecsCloseSection({ onOpenCommandPalette }: SystemSpecsCloseSectionProps) {
  const navigate = useNavigate();
  const { loadDemo, workspaceId } = useBertStore();

  const handleLaunch = () => {
    const ws = workspaceId || "default";
    navigate(`/workspace?workspace=${encodeURIComponent(ws)}`);
  };

  const handleDemoLaunch = async () => {
    await loadDemo();
    const ws = useBertStore.getState().workspaceId || workspaceId || "default";
    navigate(`/workspace?workspace=${encodeURIComponent(ws)}`);
  };

  return (
    <section
      id="system-specs"
      aria-label="System Specifications and Actionable Close"
      className="relative z-10 scroll-mt-16 pt-16 pb-10 sm:pt-20 sm:pb-12 px-4 sm:px-6 md:px-8 lg:px-12 text-[var(--text-primary)] bg-[var(--bg-canvas)] min-h-[90vh] flex flex-col justify-between"
    >
      <div className="w-full max-w-6xl mx-auto space-y-10">
        {/* Header */}
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full text-xs font-mono border bg-[var(--bg-surface)] text-[var(--accent-brand-ink)] border-[var(--border-subtle)] shadow-2xs">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-brand)]" aria-hidden="true" />
            <span>05 · SYSTEM SPECIFICATIONS &amp; COMMAND HUB</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[var(--text-primary)] tracking-tight">
            High-throughput verification. Zero cloud dependencies.
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            Deterministic performance engineered for enterprise risk, legal, and infosec teams.
          </p>
        </div>

        {/* 4 Technical Metrics Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 sm:p-5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-1 hover:-translate-y-0.5 transition-transform duration-150 shadow-2xs">
            <div className="flex items-center justify-between text-xs font-mono text-[var(--text-secondary)]">
              <span>LATENCY</span>
              <Zap size={14} className="text-[var(--accent-brand-ink)]" />
            </div>
            <div className="font-serif text-3xl sm:text-4xl font-semibold text-[var(--text-primary)] tabular-nums">
              &lt; 50ms
            </div>
            <div className="text-[11px] font-mono text-[var(--text-secondary)]">
              Sub-50ms rapidfuzz quote verification per clause
            </div>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-1 hover:-translate-y-0.5 transition-transform duration-150 shadow-2xs">
            <div className="flex items-center justify-between text-xs font-mono text-[var(--text-secondary)]">
              <span>ACCURACY</span>
              <ShieldCheck size={14} className="text-[var(--status-verified-solid)]" />
            </div>
            <div className="font-serif text-3xl sm:text-4xl font-semibold text-[var(--status-verified-ink)] tabular-nums">
              &ge; 97.0%
            </div>
            <div className="text-[11px] font-mono text-[var(--text-secondary)]">
              Strict verbatim gate cutoff or fails closed to triage
            </div>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-1 hover:-translate-y-0.5 transition-transform duration-150 shadow-2xs">
            <div className="flex items-center justify-between text-xs font-mono text-[var(--text-secondary)]">
              <span>OFFLINE READY</span>
              <HardDrive size={14} className="text-[var(--accent-brand-ink)]" />
            </div>
            <div className="font-serif text-3xl sm:text-4xl font-semibold text-[var(--text-primary)] tabular-nums">
              100%
            </div>
            <div className="text-[11px] font-mono text-[var(--text-secondary)]">
              SQLite Async + on-prem vLLM air-gapped support
            </div>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-1 hover:-translate-y-0.5 transition-transform duration-150 shadow-2xs">
            <div className="flex items-center justify-between text-xs font-mono text-[var(--text-secondary)]">
              <span>AUDITABILITY</span>
              <FileCheck2 size={14} className="text-[var(--accent-brand-ink)]" />
            </div>
            <div className="font-serif text-3xl sm:text-4xl font-semibold text-[var(--text-primary)] tabular-nums">
              SHA-256
            </div>
            <div className="text-[11px] font-mono text-[var(--text-secondary)]">
              Every step recorded in an immutable hash chain
            </div>
          </div>
        </div>

        {/* Command Hub & Quick Action Box */}
        <div className="rounded-2xl bg-[#0B1020] text-slate-100 border border-slate-800 p-6 sm:p-8 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-3 max-w-xl text-center md:text-left">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-emerald-400">
              <Terminal size={14} />
              <span>KEYBOARD COMMAND SUITE ACTIVE</span>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-slate-100">
              Control the entire system with keyboard shortcuts.
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Press <kbd className="px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700 font-mono text-slate-200">⌘K</kbd> to
              open the command palette, navigate sections, reset simulators, or switch scenarios instantly.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full sm:w-auto">
            <button
              type="button"
              data-testid="specs-cmdk-btn"
              onClick={onOpenCommandPalette}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-slate-700 bg-slate-900 hover:bg-slate-800 text-xs font-mono font-semibold text-slate-200 cursor-pointer active:scale-95 transition-all"
            >
              <Command size={13} className="text-emerald-400" />
              <span>Open Palette</span>
              <kbd className="px-1 py-0.5 rounded bg-slate-800 text-[10px]">⌘K</kbd>
            </button>

            <button
              type="button"
              data-testid="specs-launch-cta"
              onClick={handleLaunch}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-mono font-bold shadow-lg cursor-pointer active:translate-y-[1px] transition-all"
            >
              <span>Launch ShieldStaff Workspace</span>
              <ArrowRight size={13} />
            </button>
          </div>
        </div>
      </div>

      {/* Minimalist Taste-Compliant Footer (Rule 1 & Rule 9) */}
      <footer className="mt-14 pt-8 border-t border-[var(--border-subtle)] text-[var(--text-secondary)] text-xs">
        <div className="w-full max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Col 1: Wordmark & Core Promise */}
          <div className="md:col-span-5 space-y-2">
            <div className="flex items-center gap-2">
              <ShieldCheck size={15} className="text-[var(--status-verified-solid)] shrink-0" />
              <span className="font-serif text-base font-bold text-[var(--text-primary)]">
                ShieldStaff Enterprise
              </span>
            </div>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed max-w-sm">
              Deterministic document intelligence and evidence verification. Every answer is tied
              to an immutable source quote or escalated to human review.
            </p>
            <div className="text-[11px] font-mono text-[var(--text-muted)]">
              Contact: support@shieldstaff.example · Financial District
            </div>
          </div>

          {/* Col 2: Sections Jump */}
          <div className="md:col-span-4 space-y-2">
            <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-[var(--text-primary)]">
              Navigation Anchors
            </div>
            <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs">
              {LANDING_SECTION_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className="text-[var(--text-secondary)] hover:text-[var(--accent-brand-ink)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-brand-ring)] rounded"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Col 3: Direct App Routes */}
          <div className="md:col-span-3 space-y-2">
            <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-[var(--text-primary)]">
              Application Workspaces
            </div>
            <div className="flex flex-col space-y-1 text-xs">
              <Link
                to="/workspace"
                className="text-[var(--accent-brand-ink)] hover:underline font-medium"
              >
                Workspace (Copilot &amp; Bento)
              </Link>
              <Link
                to="/triage"
                className="text-[var(--accent-brand-ink)] hover:underline font-medium"
              >
                Human Triage Queue
              </Link>
              <Link
                to="/results"
                className="text-[var(--accent-brand-ink)] hover:underline font-medium"
              >
                Executive Findings Report
              </Link>
              <Link
                to="/results?tab=audit"
                className="text-[var(--accent-brand-ink)] hover:underline font-medium"
              >
                Immutable Audit Ledger
              </Link>
            </div>
          </div>
        </div>

        {/* 1-Line Font & Licensing Credit (Taste Rule 1) */}
        <div className="w-full max-w-6xl mx-auto mt-6 pt-4 border-t border-[var(--border-subtle)]/60 text-[11px] font-mono text-[var(--text-muted)] flex flex-wrap justify-between items-center gap-2">
          <span>
            Fonts: Instrument Serif, Plus Jakarta Sans, JetBrains Mono (SIL OFL-1.1 self-hosted)
          </span>
          <span>&copy; {new Date().getFullYear()} ShieldStaff Systems. All rights reserved.</span>
        </div>
      </footer>
    </section>
  );
}
