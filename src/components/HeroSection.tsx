import { ArrowDown } from 'lucide-react';
import { MoleculeCard } from './MoleculeCard';

interface HeroSectionProps {
  scienceMode: boolean;
}

export function HeroSection({ scienceMode }: HeroSectionProps) {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="overview"
      className="pt-14 pb-20 sm:pt-20 sm:pb-24 border-b border-[#E6E3DC]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <p className="text-xs font-medium tracking-wide text-[#4F46E5] mb-4">
              Pharmacology Explainer · Interactive Science Guide
            </p>

            <h1 className="font-display text-[clamp(2.25rem,4.1vw,3.5rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[#0F172A]">
              How One Tiny Capsule Turns Off Stomach Acid
            </h1>

            <p className="mt-6 text-base sm:text-lg text-[#475569] leading-relaxed max-w-lg">
              A visual, interactive walkthrough of Omeprazole—how a clever
              shape-shifting molecule stops heartburn at the source.
            </p>

            <p className="mt-4 text-sm text-[#64748B] leading-relaxed max-w-md">
              Accurate pharmacological terminology—parietal cells, acid-activated
              prodrugs, and H⁺/K⁺ ATPase proton pumps—paired with clear,
              everyday visual metaphors.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => scrollTo('problem')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#0F172A] hover:bg-[#4F46E5] text-white text-sm font-medium transition-colors duration-200 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5]"
              >
                Explore the science
                <ArrowDown className="w-4 h-4" />
              </button>

              <a
                href="#mechanism"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('mechanism');
                }}
                className="text-sm font-medium text-[#0F172A] hover:text-[#4F46E5] underline underline-offset-4 decoration-[#CBD5E1] hover:decoration-[#4F46E5] transition-colors whitespace-nowrap"
              >
                Jump to 4-stage simulator
              </a>
            </div>
          </div>

          {/* Right Interactive Molecular Blueprint */}
          <div className="lg:col-span-7 flex">
            <MoleculeCard scienceMode={scienceMode} />
          </div>
        </div>
      </div>
    </section>
  );
}
