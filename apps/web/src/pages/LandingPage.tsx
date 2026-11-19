import { useEffect, useState } from "react";
import { CommandPaletteModal } from "../features/home/CommandPaletteModal";
import { HomeBackdrop } from "../features/home/background/HomeBackdrop";
import { CryptographicLedgerSection } from "../features/home/sections/CryptographicLedgerSection";
import { DockedGlassHeader } from "../features/home/sections/DockedGlassHeader";
import { HeroEvidenceSection } from "../features/home/sections/HeroEvidenceSection";
import { PipelineExplorerSection } from "../features/home/sections/PipelineExplorerSection";
import { RiskTierExplorerSection } from "../features/home/sections/RiskTierExplorerSection";
import { SystemSpecsCloseSection } from "../features/home/sections/SystemSpecsCloseSection";
import { TriagePreviewSection } from "../features/home/sections/TriagePreviewSection";
import { UseCasesTabsSection } from "../features/home/sections/UseCasesTabsSection";
import { VerificationGatePlayground } from "../features/home/sections/VerificationGatePlayground";

export function LandingPage() {
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);

  // Global ⌘K / Ctrl+K keyboard shortcut listener
  useEffect(() => {
    if (typeof window === "undefined") return;
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className="relative w-full overflow-x-clip bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      {/* Docked Frosted Glass Header */}
      <DockedGlassHeader onOpenCommandPalette={() => setCommandPaletteOpen(true)} />

      {/* Atmospheric Canvas Backdrop */}
      <HomeBackdrop />

      {/* Screen 1: Hero Dual-Pane Studio & Staging Intake */}
      <HeroEvidenceSection onOpenCommandPalette={() => setCommandPaletteOpen(true)} />

      {/* Screen 2: 7-Agent Verification Pipeline */}
      <PipelineExplorerSection />

      {/* Screen 3: Verification Gate & Fail-Closed Triage Simulator */}
      <VerificationGatePlayground />

      {/* Interactive Risk Tier Matrix & SLA Routing */}
      <RiskTierExplorerSection />

      {/* Interactive Human Triage Sandbox (Keyboard shortcuts A/O/L/N + Transactional Undo) */}
      <TriagePreviewSection />

      {/* Multi-Format Corpus Use Cases (.PDF, .XLSX, JSON, Scout OCR) */}
      <UseCasesTabsSection />

      {/* Screen 4: Cryptographic Audit Ledger & Local Architecture */}
      <CryptographicLedgerSection />

      {/* Screen 5: System Specifications, Command Hub & Actionable Close */}
      <SystemSpecsCloseSection onOpenCommandPalette={() => setCommandPaletteOpen(true)} />

      {/* ⌘K Command Palette Modal */}
      <CommandPaletteModal
        open={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
      />
    </div>
  );
}
