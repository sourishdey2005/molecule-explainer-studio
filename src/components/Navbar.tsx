import { useEffect, useState } from 'react';
import { Menu, X, Scale } from 'lucide-react';
import { MOLECULES, MoleculeId } from '../types';

interface NavbarProps {
  activeMolecule: MoleculeId;
  onSelectMolecule: (id: MoleculeId) => void;
  scienceMode: boolean;
  onToggleScienceMode: (next: boolean) => void;
  onOpenCompare: () => void;
}

export function Navbar({
  activeMolecule,
  onSelectMolecule,
  scienceMode,
  onToggleScienceMode,
  onOpenCompare,
}: NavbarProps) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      setScrollProgress(progress);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [activeMolecule]);

  const activeMeta =
    MOLECULES.find((m) => m.id === activeMolecule) ?? MOLECULES[0];

  const handleSwitch = (id: MoleculeId) => {
    setMobileOpen(false);
    onSelectMolecule(id);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#FAF9F6]/88 backdrop-blur-md border-b border-[#E6E3DC]">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4 lg:gap-6">
        {/* Zone 1: Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="font-display text-base sm:text-lg font-bold tracking-tight text-[#0F172A] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4F46E5] rounded-sm"
        >
          Molecular Guide
        </a>

        {/* Zone 2: Sleek Molecule Switcher Tabs */}
        <nav
          aria-label="Molecule selector"
          className="hidden lg:flex items-center p-1 rounded-xl bg-[#ECEAE4] border border-[#E2DFD7] shrink-0"
        >
          {MOLECULES.map((m) => {
            const selected = m.id === activeMolecule;
            return (
              <button
                key={m.id}
                type="button"
                aria-current={selected ? 'page' : undefined}
                onClick={() => handleSwitch(m.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#4F46E5] ${
                  selected
                    ? 'bg-white text-[#0F172A] shadow-xs'
                    : 'text-[#64748B] hover:text-[#0F172A]'
                }`}
              >
                <span
                  className="font-mono mr-1.5 font-semibold"
                  style={{ color: selected ? m.accentHex : undefined }}
                >
                  {m.index}.
                </span>
                {m.name}
                <span className="hidden xl:inline text-[11px] font-normal text-[#64748B] ml-1">
                  ({m.category})
                </span>
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Compare Sizes + Plain/Science Mode Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenCompare}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E6E3DC] bg-white hover:bg-[#F3F2EE] text-xs font-medium text-[#0F172A] whitespace-nowrap transition-colors cursor-pointer"
          >
            <Scale className="w-3.5 h-3.5 text-[#4F46E5]" />
            Compare Sizes
          </button>

          <div
            role="group"
            aria-label="Reading depth"
            className="hidden md:inline-flex items-center p-1 rounded-lg bg-[#ECEAE4] border border-[#E2DFD7]"
          >
            <button
              type="button"
              aria-pressed={!scienceMode}
              onClick={() => onToggleScienceMode(false)}
              className={`px-2 py-1 rounded-md text-[11px] font-medium whitespace-nowrap transition-all cursor-pointer ${
                !scienceMode
                  ? 'bg-white text-[#0F172A] shadow-xs'
                  : 'text-[#64748B] hover:text-[#0F172A]'
              }`}
            >
              Plain
            </button>
            <button
              type="button"
              aria-pressed={scienceMode}
              onClick={() => onToggleScienceMode(true)}
              className={`px-2 py-1 rounded-md text-[11px] font-medium whitespace-nowrap transition-all cursor-pointer ${
                scienceMode
                  ? 'bg-[#0F172A] text-white shadow-xs'
                  : 'text-[#64748B] hover:text-[#0F172A]'
              }`}
            >
              Science
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#0F172A] hover:bg-[#F3F2EE] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Live Scroll Progress Bar colored by active molecule */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-transparent overflow-hidden"
      >
        <div
          className="h-full transition-[width] duration-100 ease-out"
          style={{
            width: `${scrollProgress}%`,
            backgroundColor: activeMeta.accentHex,
          }}
        />
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#E6E3DC] bg-[#FAF9F6] px-4 py-4 space-y-4">
          <div className="space-y-1.5">
            <p className="text-[11px] font-medium text-[#64748B] px-1">
              Switch molecule
            </p>
            {MOLECULES.map((m) => {
              const selected = m.id === activeMolecule;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => handleSwitch(m.id)}
                  className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium flex items-center justify-between transition-colors ${
                    selected
                      ? 'bg-white border border-[#E6E3DC] text-[#0F172A]'
                      : 'text-[#475569] hover:bg-[#F3F2EE]'
                  }`}
                >
                  <span>
                    <span
                      className="font-mono mr-2 font-semibold"
                      style={{ color: m.accentHex }}
                    >
                      {m.index}.
                    </span>
                    {m.name} ({m.category})
                  </span>
                  <span className="font-mono text-xs text-[#64748B]">
                    {m.weightLabel}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between gap-3 pt-3 border-t border-[#E6E3DC]">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenCompare();
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#E6E3DC] bg-white text-xs font-medium text-[#0F172A]"
            >
              <Scale className="w-3.5 h-3.5 text-[#4F46E5]" />
              Compare Sizes
            </button>

            <div className="inline-flex p-1 rounded-lg bg-[#ECEAE4]">
              <button
                type="button"
                onClick={() => onToggleScienceMode(false)}
                className={`px-2.5 py-1 rounded-md text-xs font-medium ${
                  !scienceMode ? 'bg-white text-[#0F172A] shadow-xs' : 'text-[#64748B]'
                }`}
              >
                Plain
              </button>
              <button
                type="button"
                onClick={() => onToggleScienceMode(true)}
                className={`px-2.5 py-1 rounded-md text-xs font-medium ${
                  scienceMode ? 'bg-[#0F172A] text-white shadow-xs' : 'text-[#64748B]'
                }`}
              >
                Science
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
