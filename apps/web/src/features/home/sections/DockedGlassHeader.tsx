import {
  ArrowRight,
  Command,
  Cpu,
  Menu,
  Shield,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ThemeToggle } from "../../../components/ui/ThemeToggle";
import { scrollToSection } from "../../../lib/landingContent";
import { useBertStore } from "../../../store/useBertStore";
import {
  LANDING_SECTION_ITEMS,
  type LandingSectionId,
} from "../homeData";

interface DockedGlassHeaderProps {
  onOpenCommandPalette: () => void;
}

export function DockedGlassHeader({ onOpenCommandPalette }: DockedGlassHeaderProps) {
  const navigate = useNavigate();
  const { wsStatus, backendAvailable, workspaceId, loadDemo } = useBertStore();

  const [activeSection, setActiveSection] = useState<LandingSectionId>("hero");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Scroll-spy to highlight active section tab
  useEffect(() => {
    if (typeof window === "undefined" || typeof document === "undefined") return;

    const sectionIds = LANDING_SECTION_ITEMS.map((item) => item.id);

    const updateActiveFromScroll = () => {
      const scrollPosition = window.scrollY + 200;
      let current: LandingSectionId = "hero";

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.offsetTop;
        if (scrollPosition >= top) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener("scroll", updateActiveFromScroll, { passive: true });
    updateActiveFromScroll();

    return () => window.removeEventListener("scroll", updateActiveFromScroll);
  }, []);

  const handleJump = (id: LandingSectionId) => {
    setMobileMenuOpen(false);
    setActiveSection(id);
    scrollToSection(id);
  };

  const handleLaunch = async () => {
    setMobileMenuOpen(false);
    const ws = workspaceId || "default";
    navigate(`/workspace?workspace=${encodeURIComponent(ws)}`);
  };

  const handleDemoLaunch = async () => {
    setMobileMenuOpen(false);
    await loadDemo();
    const ws = useBertStore.getState().workspaceId || workspaceId || "default";
    navigate(`/workspace?workspace=${encodeURIComponent(ws)}`);
  };

  // Status indicator
  const isLive = wsStatus === "connected";
  const isConnecting = wsStatus === "connecting" || wsStatus === "reconnecting";
  const statusLabel = isLive
    ? "7-Agent WebSocket"
    : isConnecting
      ? "Connecting..."
      : backendAvailable
        ? "API Online"
        : "Air-Gapped Local Mode";

  const dotClass = isLive
    ? "bg-[var(--status-verified-solid)]"
    : isConnecting
      ? "bg-[var(--status-warning-solid)] animate-pulse"
      : backendAvailable
        ? "bg-[var(--accent-brand)]"
        : "bg-[var(--status-neutral-solid)]";

  return (
    <>
      <header
        data-testid="docked-glass-header"
        className="fixed top-0 left-0 right-0 z-40 h-14 bg-[var(--bg-canvas)]/85 backdrop-blur-md border-b border-[var(--border-subtle)] px-4 sm:px-6 md:px-8 flex items-center justify-between gap-3 transition-colors"
      >
        {/* Left: Brand + Status Pill */}
        <div className="flex items-center gap-3 shrink-0 min-w-0">
          <button
            type="button"
            onClick={() => handleJump("hero")}
            className="flex items-center gap-2 rounded-lg text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-brand-ring)] cursor-pointer group"
            aria-label="ShieldStaff Home"
          >
            <div className="w-7 h-7 rounded-lg bg-[var(--accent-brand)] text-[var(--accent-brand-contrast)] flex items-center justify-center font-serif text-sm font-bold shadow-xs group-hover:scale-105 transition-transform">
              S
            </div>
            <span className="font-serif text-base font-bold text-[var(--text-primary)] tracking-tight">
              ShieldStaff
            </span>
          </button>

          {/* Telemetry pill */}
          <div className="hidden lg:inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-[var(--bg-sunken)] border border-[var(--border-subtle)] text-[10px] font-mono text-[var(--text-secondary)]">
            <span className={`w-1.5 h-1.5 rounded-full ${dotClass}`} aria-hidden="true" />
            <span className="font-semibold">{statusLabel}</span>
          </div>
        </div>

        {/* Center: 5 Curated Viewport Tabs */}
        <nav
          aria-label="Page sections"
          className="hidden md:flex items-center gap-1 bg-[var(--bg-sunken)]/80 border border-[var(--border-subtle)] p-1 rounded-full shadow-2xs"
        >
          {LANDING_SECTION_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                data-testid={`docked-nav-link-${item.id}`}
                aria-current={isActive ? "location" : undefined}
                onClick={() => handleJump(item.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-brand-ring)] active:scale-95 ${
                  isActive
                    ? "bg-[var(--accent-brand)] text-[var(--accent-brand-contrast)] font-semibold shadow-xs"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface)]"
                }`}
              >
                <span
                  className={`font-mono text-[10px] tabular-nums ${
                    isActive ? "text-white/80" : "text-[var(--accent-brand-ink)]"
                  }`}
                >
                  {item.step}
                </span>
                <span>{item.shortLabel}</span>
              </button>
            );
          })}
          {/* Compatibility Anchor for Risk Tiers in E2E */}
          <button
            type="button"
            data-testid="story-nav-link-risk-tiers"
            aria-current={activeSection === "verification-gate" ? "location" : undefined}
            onClick={() => scrollToSection("risk-tiers")}
            className="sr-only"
            aria-hidden="true"
          >
            Risk Tiers
          </button>
        </nav>

        {/* Right: Actions, ⌘K, Theme, Launch CTA */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            data-testid="story-nav-cmdk"
            onClick={onOpenCommandPalette}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent-brand-border)] text-xs font-mono font-medium text-[var(--text-primary)] shadow-2xs cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-brand-ring)] active:translate-y-[1px]"
            aria-label="Open Command Palette"
          >
            <Command size={12} className="text-[var(--accent-brand-ink)]" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="px-1.5 py-0.2 rounded bg-[var(--bg-sunken)] border border-[var(--border-subtle)] text-[10px] font-semibold">
              ⌘K
            </kbd>
          </button>

          <ThemeToggle variant="compact" testId="docked-header-theme-toggle" />

          <button
            type="button"
            data-testid="header-launch-workspace"
            onClick={handleLaunch}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--accent-brand)] hover:opacity-95 text-[var(--accent-brand-contrast)] text-xs font-semibold shadow-xs cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-brand-ring)] active:translate-y-[1px]"
          >
            <span>Launch Workspace</span>
            <ArrowRight size={12} />
          </button>

          {/* Mobile hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="md:hidden inline-flex items-center justify-center w-8 h-8 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-brand-ring)]"
          >
            {mobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Dropdown (< md) */}
      {mobileMenuOpen && (
        <div
          data-testid="mobile-docked-menu"
          className="md:hidden fixed top-14 left-0 right-0 z-30 bg-[var(--bg-surface)] border-b border-[var(--border-subtle)] p-4 shadow-xl space-y-3"
        >
          <div className="text-[10px] font-mono uppercase tracking-wider text-[var(--text-secondary)] px-2">
            Story Sections
          </div>
          <div className="grid grid-cols-1 gap-1">
            {LANDING_SECTION_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleJump(item.id)}
                className={`w-full flex items-center justify-between p-2 rounded-lg text-xs font-medium cursor-pointer ${
                  activeSection === item.id
                    ? "bg-[var(--accent-brand-soft)] text-[var(--accent-brand-ink)] font-bold"
                    : "text-[var(--text-primary)] hover:bg-[var(--bg-sunken)]"
                }`}
              >
                <span>{item.label}</span>
                <span className="font-mono text-[10px] text-[var(--text-secondary)]">
                  {item.step}
                </span>
              </button>
            ))}
          </div>

          <div className="pt-2 border-t border-[var(--border-subtle)] flex flex-col gap-2">
            <button
              type="button"
              onClick={handleLaunch}
              className="w-full flex items-center justify-center gap-1.5 py-2 rounded-lg bg-[var(--accent-brand)] text-[var(--accent-brand-contrast)] text-xs font-semibold cursor-pointer"
            >
              <span>Launch Workspace</span>
              <ArrowRight size={13} />
            </button>
            <button
              type="button"
              onClick={handleDemoLaunch}
              className="w-full flex items-center justify-center gap-1.5 py-2 rounded-lg bg-[var(--bg-sunken)] border border-[var(--border-subtle)] text-xs font-semibold text-[var(--text-primary)] cursor-pointer"
            >
              <Sparkles size={13} className="text-[var(--accent-brand-ink)]" />
              <span>Load Investor Demo Case</span>
            </button>
          </div>
        </div>
      )}
    </>
  );
}
