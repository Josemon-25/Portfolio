import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../data/portfolioConfig';
import { useActiveSection } from '../hooks/useActiveSection';
import { useScrollProgress } from '../hooks/useScrollProgress';

const TOP_NAV_ITEMS = PORTFOLIO_CONFIG.navigation.filter(
  (item) => item.id !== 'beyond-coding'
);

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { progress, isScrolled } = useScrollProgress();
  const activeSection = useActiveSection(PORTFOLIO_CONFIG.navigation.map((n) => n.id));

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navigateTo = (sectionId: string) => {
    setMobileOpen(false);
    if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#08090D]/85 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-black/30'
          : 'bg-gradient-to-b from-[#08090D]/80 to-transparent border-b border-transparent'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        {/* JJ Monogram Logo */}
        <button
          type="button"
          onClick={() => navigateTo('home')}
          aria-label="Josemon James — Return to top"
          className="group flex items-center gap-2.5 rounded-xl px-1.5 py-1 text-left transition-transform active:scale-95"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#8B5CF6]/45 bg-[#151823] font-display text-sm font-bold tracking-tight text-[#F5F5F7] shadow-sm shadow-[#8B5CF6]/20 transition-colors group-hover:border-[#3B82F6]">
            JJ
          </span>
          <span className="hidden sm:flex flex-col leading-none">
            <span className="font-display text-sm font-semibold text-[#F5F5F7]">
              Josemon James
            </span>
            <span className="mt-0.5 text-[11px] text-[#A1A1AA]">
              Software Engineer Aspirant
            </span>
          </span>
        </button>

        {/* Desktop Links */}
        <ul className="hidden lg:flex items-center gap-1">
          {TOP_NAV_ITEMS.map((item) => {
            const isActive =
              activeSection === item.id ||
              (activeSection === 'beyond-coding' && item.id === 'education');
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => navigateTo(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-[#F5F5F7] bg-white/[0.07]'
                      : 'text-[#A1A1AA] hover:text-[#F5F5F7] hover:bg-white/[0.04]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute inset-x-3 bottom-1 h-[2px] rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6]" />
                  )}
                </button>
              </li>
            );
          })}
        </ul>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#151823]/90 text-[#F5F5F7] transition-colors hover:border-[#8B5CF6]/60 lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Scroll Progress Indicator */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-white/[0.04]"
      >
        <div
          className="h-full bg-gradient-to-r from-[#8B5CF6] via-[#6366F1] to-[#3B82F6] transition-[width] duration-150 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-b border-white/10 bg-[#08090D]/95 backdrop-blur-xl lg:hidden"
        >
          <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-1.5 px-4 py-4 sm:px-6">
            {PORTFOLIO_CONFIG.navigation.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => navigateTo(item.id)}
                    className={`w-full rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition-colors ${
                      isActive
                        ? 'border border-[#8B5CF6]/50 bg-[#8B5CF6]/15 text-[#F5F5F7]'
                        : 'border border-white/5 bg-[#10121A] text-[#A1A1AA] hover:text-[#F5F5F7]'
                    }`}
                  >
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </header>
  );
}
