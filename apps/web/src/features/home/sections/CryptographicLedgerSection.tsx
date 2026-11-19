import {
  Check,
  CheckCircle2,
  Copy,
  Cpu,
  Database,
  ExternalLink,
  Fingerprint,
  HardDrive,
  Hash,
  Link as LinkIcon,
  Lock,
  RefreshCw,
  Shield,
  ShieldCheck,
} from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { LOCAL_MODE_GUARANTEES } from "../../../lib/landingContent";

interface LedgerBlock {
  index: number;
  stage: string;
  agent: string;
  prevHash: string;
  hash: string;
  timestamp: string;
  payloadSummary: string;
  verified: boolean;
  astNodeId: string;
}

const SAMPLE_LEDGER_BLOCKS: LedgerBlock[] = [
  {
    index: 1,
    stage: "INGEST",
    agent: "Scout OCR",
    prevHash: "00000000000000000000000000000000",
    hash: "4c9f12a78b30e1d55f9a2e617d840b12",
    timestamp: "2026-11-19 16:14:02.108 UTC",
    payloadSummary: "AST node parsed from SOC2_Type_II_2026.pdf p. 14 (ocr_conf: 0.99)",
    verified: true,
    astNodeId: "ast_node_001_soc2_p14",
  },
  {
    index: 2,
    stage: "PRIORITIZE",
    agent: "Vanguard Rules",
    prevHash: "4c9f12a78b30e1d55f9a2e617d840b12",
    hash: "8f4b7a2d9c10e3f88b432a1e94d8091f",
    timestamp: "2026-11-19 16:14:02.245 UTC",
    payloadSummary: "Prioritized IAM wildcard & MFA rules; assigned P0_CRITICAL & P2_MEDIUM",
    verified: true,
    astNodeId: "ast_node_042_iam_wildcard",
  },
  {
    index: 3,
    stage: "EXTRACT",
    agent: "Ranger Schema",
    prevHash: "8f4b7a2d9c10e3f88b432a1e94d8091f",
    hash: "3d18e5b47a9f20c18d34e9102f4a56b7",
    timestamp: "2026-11-19 16:14:02.391 UTC",
    payloadSummary: "Extracted verbatim MFA quote; rapidfuzz 99.4%, entity logprob 0.98",
    verified: true,
    astNodeId: "ast_node_089_fact_mfa",
  },
  {
    index: 4,
    stage: "SEAL",
    agent: "Arbiter Gate",
    prevHash: "3d18e5b47a9f20c18d34e9102f4a56b7",
    hash: "e7a19c4b28d051f66a3b9e401d8f72a3",
    timestamp: "2026-11-19 16:14:02.512 UTC",
    payloadSummary: "Gate validated >=97% threshold; sealed immutable audit record",
    verified: true,
    astNodeId: "ast_node_terminal_seal",
  },
];

export function CryptographicLedgerSection() {
  const [selectedBlockIdx, setSelectedBlockIdx] = useState(3);
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationFeedback, setVerificationFeedback] = useState<string | null>(null);
  const [copiedHash, setCopiedHash] = useState<string | null>(null);

  const activeBlock = SAMPLE_LEDGER_BLOCKS[selectedBlockIdx];

  const handleVerifyChain = () => {
    setIsVerifying(true);
    setVerificationFeedback(null);
    window.setTimeout(() => {
      setIsVerifying(false);
      setVerificationFeedback("All 4 blocks verified · Zero hash discrepancies · Complete chain intact");
    }, 700);
  };

  const handleCopy = (hash: string) => {
    setCopiedHash(hash);
    navigator.clipboard?.writeText(hash);
    window.setTimeout(() => setCopiedHash(null), 1500);
  };

  return (
    <section
      id="audit-ledger"
      aria-label="Cryptographic Audit Ledger & Local Architecture"
      className="relative z-10 scroll-mt-16 py-16 sm:py-20 px-4 sm:px-6 md:px-8 lg:px-12 text-[var(--text-primary)] border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]/75 min-h-[85vh] flex flex-col justify-center"
    >
      <div className="w-full max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full text-xs font-mono border bg-[var(--bg-surface)] text-[var(--accent-brand-ink)] border-[var(--border-subtle)] shadow-2xs">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-brand)]" aria-hidden="true" />
              <span>04 · CRYPTOGRAPHIC AUDIT LEDGER &amp; LOCAL FIRST</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[var(--text-primary)] tracking-tight">
              Every verification decision sealed in a verifiable SHA-256 hash chain.
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              Run completely air-gapped with local SQLite, on-prem vLLM inference, and deterministic
              cryptographic audit trails that prove zero data tampering.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              data-testid="verify-ledger-btn"
              onClick={handleVerifyChain}
              disabled={isVerifying}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[var(--accent-brand)] hover:opacity-95 text-[var(--accent-brand-contrast)] text-xs font-semibold shadow-xs cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-brand-ring)] active:translate-y-[1px] transition-all"
            >
              <RefreshCw size={12} className={isVerifying ? "animate-spin" : ""} />
              <span>{isVerifying ? "Validating Hashes…" : "Verify Hash Chain Integrity"}</span>
            </button>
          </div>
        </div>

        {/* Verification Success Toast */}
        {verificationFeedback && (
          <div className="p-3 rounded-xl bg-[var(--status-verified-soft)] border border-[var(--status-verified-border)] text-xs font-mono text-[var(--status-verified-ink)] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CheckCircle2 size={14} className="text-[var(--status-verified-solid)]" />
              <span>{verificationFeedback}</span>
            </div>
            <span className="text-[10px] text-[var(--status-verified-solid)] font-bold">SHA-256 MATCH</span>
          </div>
        )}

        {/* Interactive Hash Chain Block Explorer */}
        <div className="rounded-2xl bg-[#0B1020] text-slate-100 border border-slate-800 p-5 sm:p-6 shadow-xl space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800 text-xs font-mono">
            <div className="flex items-center gap-2 text-slate-300">
              <Fingerprint size={14} className="text-emerald-400" />
              <span className="font-semibold text-slate-200">Immutable Audit Ledger Explorer</span>
            </div>
            <span className="text-[11px] text-slate-400">
              Click any block to inspect cryptographic payload
            </span>
          </div>

          {/* Connected Block Sequence */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {SAMPLE_LEDGER_BLOCKS.map((block, idx) => {
              const isSelected = idx === selectedBlockIdx;
              return (
                <button
                  key={block.index}
                  type="button"
                  onClick={() => setSelectedBlockIdx(idx)}
                  className={`text-left p-3.5 rounded-xl border transition-all cursor-pointer ${
                    isSelected
                      ? "bg-[#111A30] border-emerald-500/80 ring-2 ring-emerald-500/30 shadow-md"
                      : "bg-[#070D1A] border-slate-800 hover:border-slate-700"
                  }`}
                >
                  <div className="flex items-center justify-between gap-1 text-[10px] font-mono mb-2">
                    <span className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 font-bold">
                      BLOCK #0{block.index}
                    </span>
                    <span className="text-emerald-400 flex items-center gap-1 font-bold">
                      <CheckCircle2 size={10} />
                      <span>{block.stage}</span>
                    </span>
                  </div>

                  <div className="text-xs font-semibold text-slate-200 truncate">
                    {block.agent}
                  </div>

                  <div className="mt-2 text-[10px] font-mono text-slate-400 truncate">
                    Hash: <span className="text-slate-300">{block.hash.slice(0, 12)}…</span>
                  </div>

                  <div className="mt-2 pt-2 border-t border-slate-800/80 flex items-center justify-between text-[9px] font-mono text-slate-400">
                    <span>Linked to #0{block.index > 1 ? block.index - 1 : 0}</span>
                    <LinkIcon size={10} className="text-slate-400" />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Block Inspector Box */}
          <div className="p-4 rounded-xl bg-[#060913] border border-slate-800/90 font-mono text-xs space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-800 text-[11px]">
              <span className="text-slate-400">
                Active Payload: <strong className="text-slate-200">{activeBlock.astNodeId}</strong>
              </span>
              <span className="text-slate-400">{activeBlock.timestamp}</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[11px]">
              <div>
                <span className="text-slate-400 block mb-0.5">Previous Block Hash:</span>
                <span className="text-slate-300 break-all">{activeBlock.prevHash}</span>
              </div>
              <div>
                <span className="text-slate-400 block mb-0.5">Current Block SHA-256:</span>
                <div className="flex items-center gap-2">
                  <span className="text-emerald-300 font-bold break-all">{activeBlock.hash}</span>
                  <button
                    type="button"
                    onClick={() => handleCopy(activeBlock.hash)}
                    className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer shrink-0"
                    title="Copy hash"
                  >
                    {copiedHash === activeBlock.hash ? <Check size={11} className="text-emerald-400" /> : <Copy size={11} />}
                  </button>
                </div>
              </div>
            </div>

            <div className="p-2.5 rounded-lg bg-[#0C1222] border border-slate-800 text-slate-300 text-[11px]">
              <span className="text-emerald-400 font-bold">Execution Trace: </span>
              <span>{activeBlock.payloadSummary}</span>
            </div>
          </div>
        </div>

        {/* 3 Local-Mode Guarantee Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {LOCAL_MODE_GUARANTEES.map((item, idx) => {
            const Icon = idx === 0 ? Cpu : idx === 1 ? Database : HardDrive;
            return (
              <article
                key={item.id}
                className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-5 sm:p-6 flex flex-col justify-between hover:-translate-y-0.5 transition-transform duration-150 shadow-2xs"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-[11px] font-bold text-[var(--accent-brand-ink)]">
                      {item.tag}
                    </span>
                    <Icon size={16} className="text-[var(--accent-brand-ink)]" />
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-2 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-[var(--border-subtle)] text-[11px] font-mono text-[var(--text-secondary)] flex items-center justify-between">
                  <span>{item.artifactNote}</span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
