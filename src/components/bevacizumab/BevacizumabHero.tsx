import { useState } from 'react';
import { ArrowDown } from 'lucide-react';

interface Hotspot {
  id: 'type' | 'fab' | 'humanised' | 'size';
  number: string;
  labelPlain: string;
  labelScience: string;
  tag: string;
  bodyPlain: string;
  bodyScience: string;
  accent: 'coral' | 'indigo' | 'teal';
  pinX: number;
  pinY: number;
}

const HOTSPOTS: Hotspot[] = [
  {
    id: 'type',
    number: '1',
    labelPlain: 'Targeted antibody drug',
    labelScience: 'Humanised IgG1 Monoclonal Antibody',
    tag: 'Biologic · Anti-Angiogenic',
    bodyPlain:
      'Rather than poisoning cells randomly, Bevacizumab is a precision Y-shaped immune protein crafted to block just one messenger: the signal tumours broadcast to grow blood vessels.',
    bodyScience:
      'Recombinant humanized IgG1κ monoclonal antibody directed against human Vascular Endothelial Growth Factor A (VEGF-A), expressed in CHO mammalian cells.',
    accent: 'indigo',
    pinX: 270,
    pinY: 112,
  },
  {
    id: 'fab',
    number: '2',
    labelPlain: 'The two “claw” tips',
    labelScience: 'Fab / CDR Antigen-Binding Tips',
    tag: 'Variable Regions · VEGF Grabber',
    bodyPlain:
      'Each arm of the Y ends in a custom-shaped claw that clamps onto floating VEGF distress messengers like molecular handcuffs—stopping them from reaching blood vessel walls.',
    bodyScience:
      'The complementarity-determining regions (CDRs) bind all soluble isoforms of VEGF-A with high affinity, sterically blocking interaction with VEGFR-1 and VEGFR-2.',
    accent: 'coral',
    pinX: 162,
    pinY: 50,
  },
  {
    id: 'humanised',
    number: '3',
    labelPlain: '93% human design',
    labelScience: 'Humanised IgG1 Framework (93% / 7%)',
    tag: '93% Human · 7% Murine CDRs',
    bodyPlain:
      'Scientists built 93% of this Y-shape from human antibody architecture and kept just 7% mouse tip sequence—so your immune system welcomes it as friendly instead of attacking it.',
    bodyScience:
      'CDR-grafting minimizes immunogenicity and anti-drug antibodies while retaining a human Fc domain that engages FcRn recycling for a ~20-day serum half-life.',
    accent: 'teal',
    pinX: 270,
    pinY: 184,
  },
  {
    id: 'size',
    number: '4',
    labelPlain: '430× heavier than a pill',
    labelScience: 'Mass ~149,000 Da (149 kDa Biologic)',
    tag: '149 kDa · Grown in Living Cells',
    bodyPlain:
      'Over 430× heavier than Omeprazole, Bevacizumab is too massive to assemble in a chemical beaker—it is manufactured inside carefully cultured living cells and delivered by IV drip.',
    bodyScience:
      'Molecular formula C₆₆₃₈H₁₀₁₆₀N₁₇₂₀O₂₁₀₈S₄₄ (~149 kDa), composed of two heavy and two light chains linked by disulfide bonds plus N-linked glycans.',
    accent: 'coral',
    pinX: 378,
    pinY: 50,
  },
];

const ACCENT_HEX = {
  coral: '#F97316',
  indigo: '#4F46E5',
  teal: '#0D9488',
} as const;

export function BevacizumabHero({ scienceMode }: { scienceMode: boolean }) {
  const [activeId, setActiveId] = useState<Hotspot['id']>('fab');
  const active = HOTSPOTS.find((h) => h.id === activeId) ?? HOTSPOTS[0];

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="beva-overview"
      className="pt-14 pb-20 sm:pt-20 sm:pb-24 border-b border-[#E6E3DC]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Editorial */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <p className="text-xs font-medium tracking-wide text-[#C2410C] mb-4">
              Molecule 03 · Monoclonal Antibody · ~149,000 Da
            </p>
            <h1 className="font-display text-[clamp(2.25rem,4vw,3.35rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[#0F172A]">
              How a Y-Shaped Antibody Starves Tumours of Blood Supply
            </h1>
            <p className="mt-6 text-base sm:text-lg text-[#475569] leading-relaxed max-w-lg">
              A visual guide to Bevacizumab—a targeted biologic medicine that
              intercepts growth signals so tumours can’t build new blood
              vessels.
            </p>
            <p className="mt-4 text-sm text-[#64748B] leading-relaxed max-w-md">
              {scienceMode
                ? 'A 149 kDa recombinant humanized IgG1 antibody that neutralizes circulating VEGF-A, halting pathological angiogenesis and normalizing chaotic tumour vasculature.'
                : 'Like a molecular cargo ship—432× heavier than Omeprazole—it patrols the bloodstream intercepting distress flares before new supply lines can sprout.'}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => scrollTo('beva-problem')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#0F172A] hover:bg-[#F97316] text-white text-sm font-medium transition-colors whitespace-nowrap cursor-pointer"
              >
                Explore the science
                <ArrowDown className="w-4 h-4" />
              </button>
              <a
                href="#beva-mechanism"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('beva-mechanism');
                }}
                className="text-sm font-medium text-[#0F172A] hover:text-[#C2410C] underline underline-offset-4 decoration-[#CBD5E1] hover:decoration-[#F97316] transition-colors whitespace-nowrap"
              >
                Jump to 4-stage simulator
              </a>
            </div>
          </div>

          {/* Right Interactive Y-Shaped IgG1 SVG Blueprint */}
          <div className="lg:col-span-7 flex">
            <div className="bg-white border border-[#E6E3DC] shadow-[0_8px_30px_rgba(15,23,42,0.04)] rounded-2xl overflow-hidden flex flex-col justify-between w-full">
              <div className="px-6 pt-5 pb-3.5 flex flex-wrap items-baseline justify-between gap-2 border-b border-[#F3F2EE]">
                <div>
                  <h2 className="font-display text-base font-semibold text-[#0F172A]">
                    Y-Shaped IgG1 Antibody Blueprint
                  </h2>
                  <p className="text-xs text-[#64748B] mt-0.5">
                    Click any glowing hotspot to inspect its humanised structure
                  </p>
                </div>
                <span className="font-mono text-[11px] font-semibold text-[#C2410C] tabular-nums">
                  C₆₆₃₈H₁₀₁₆₀N₁₇₂₀O₂₁₀₈S₄₄
                </span>
              </div>

              <div className="px-4 pt-4 pb-2 bg-[#FAF9F6]/70">
                <svg
                  viewBox="0 0 540 242"
                  className="w-full h-auto select-none"
                  role="img"
                  aria-label="Interactive Y-shaped IgG1 monoclonal antibody diagram of Bevacizumab showing two heavy chains, two light chains, disulfide hinge, 93% human framework, and 7% mouse Fab/CDR claw tips"
                >
                  {/* Subtle Highlight Zones */}
                  <ellipse
                    cx="270"
                    cy="170"
                    rx="72"
                    ry="56"
                    fill="#0D9488"
                    opacity={activeId === 'humanised' ? 0.1 : 0}
                    className="transition-opacity duration-200"
                  />
                  <ellipse
                    cx="162"
                    cy="62"
                    rx="56"
                    ry="42"
                    fill="#F97316"
                    opacity={activeId === 'fab' ? 0.12 : 0}
                    className="transition-opacity duration-200"
                  />
                  <ellipse
                    cx="378"
                    cy="62"
                    rx="56"
                    ry="42"
                    fill="#F97316"
                    opacity={activeId === 'fab' || activeId === 'size' ? 0.12 : 0}
                    className="transition-opacity duration-200"
                  />

                  {/* Heavy Chains (93% Humanized Framework - Clinical Teal & Slate) */}
                  <g fill="none" strokeLinecap="round" strokeLinejoin="round">
                    {/* Left Heavy Chain */}
                    <path
                      d="M254,208 L254,132 L182,66"
                      stroke={activeId === 'humanised' ? '#0D9488' : '#334155'}
                      strokeWidth="16"
                      className="transition-colors duration-200"
                    />
                    {/* Right Heavy Chain */}
                    <path
                      d="M286,208 L286,132 L358,66"
                      stroke={activeId === 'humanised' ? '#0D9488' : '#334155'}
                      strokeWidth="16"
                      className="transition-colors duration-200"
                    />

                    {/* Light Chains (Outer Fab arms) */}
                    <path
                      d="M214,120 L152,64"
                      stroke="#4F46E5"
                      strokeWidth="11"
                    />
                    <path
                      d="M326,120 L388,64"
                      stroke="#4F46E5"
                      strokeWidth="11"
                    />

                    {/* Murine 7% CDR "Claw" Tips capturing VEGF */}
                    <path
                      d="M188,72 L172,56"
                      stroke="#F97316"
                      strokeWidth="16"
                    />
                    <path
                      d="M158,70 L142,54"
                      stroke="#F97316"
                      strokeWidth="11"
                    />
                    <path
                      d="M352,72 L368,56"
                      stroke="#F97316"
                      strokeWidth="16"
                    />
                    <path
                      d="M382,70 L398,54"
                      stroke="#F97316"
                      strokeWidth="11"
                    />
                  </g>

                  {/* Disulfide Hinge Bonds (S–S) */}
                  <g stroke="#0D9488" strokeWidth="3">
                    <line x1="254" y1="142" x2="286" y2="142" />
                    <line x1="254" y1="152" x2="286" y2="152" />
                  </g>

                  {/* Floating VEGF-A targets near claw tips */}
                  <g className="anim-float-slow">
                    <circle cx="136" cy="34" r="9" fill="#FED7AA" stroke="#F97316" strokeWidth="2" />
                    <text x="136" y="34.5" textAnchor="middle" dominantBaseline="central" fontSize="6.5" fontWeight="700" fill="#9A3412" className="font-mono">
                      VEGF
                    </text>
                  </g>
                  <g className="anim-float-slow" style={{ animationDelay: '0.8s' }}>
                    <circle cx="404" cy="34" r="9" fill="#FED7AA" stroke="#F97316" strokeWidth="2" />
                    <text x="404" y="34.5" textAnchor="middle" dominantBaseline="central" fontSize="6.5" fontWeight="700" fill="#9A3412" className="font-mono">
                      VEGF
                    </text>
                  </g>

                  {/* Structural Labels */}
                  <text x="270" y="232" textAnchor="middle" fontSize="11" fontWeight="600" fill="#475569">
                    Fc Stem (Human IgG1) · ~20-day half-life
                  </text>
                  <text x="90" y="96" textAnchor="middle" fontSize="10" fill="#4F46E5" fontWeight="600">
                    Light chain
                  </text>
                  <text x="450" y="96" textAnchor="middle" fontSize="10" fill="#4F46E5" fontWeight="600">
                    Light chain
                  </text>

                  {/* 4 Interactive Hotspots */}
                  {HOTSPOTS.map((spot) => {
                    const isAct = activeId === spot.id;
                    const color = ACCENT_HEX[spot.accent];
                    return (
                      <g
                        key={spot.id}
                        role="button"
                        tabIndex={0}
                        aria-label={`Hotspot ${spot.number}: ${scienceMode ? spot.labelScience : spot.labelPlain}`}
                        onClick={() => setActiveId(spot.id)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setActiveId(spot.id);
                          }
                        }}
                        className="cursor-pointer focus:outline-none"
                      >
                        <circle
                          cx={spot.pinX}
                          cy={spot.pinY}
                          r="13"
                          fill="none"
                          stroke={color}
                          strokeWidth={isAct ? '2.2' : '1.4'}
                          opacity={isAct ? 0.7 : 0.35}
                          className="anim-ring"
                        />
                        <circle
                          cx={spot.pinX}
                          cy={spot.pinY}
                          r="11.5"
                          fill={isAct ? color : '#FFFFFF'}
                          stroke={color}
                          strokeWidth="2.2"
                        />
                        <text
                          x={spot.pinX}
                          y={spot.pinY + 0.5}
                          textAnchor="middle"
                          dominantBaseline="central"
                          fontSize="11"
                          fontWeight="700"
                          className="font-mono pointer-events-none"
                          fill={isAct ? '#FFFFFF' : color}
                        >
                          {spot.number}
                        </text>
                      </g>
                    );
                  })}
                </svg>

                {/* Hotspot quick-select buttons */}
                <div className="flex flex-wrap items-center gap-1.5 mt-2 px-2 pb-2">
                  {HOTSPOTS.map((spot) => {
                    const isAct = activeId === spot.id;
                    const bg =
                      spot.accent === 'coral'
                        ? 'bg-[#F97316] text-white'
                        : spot.accent === 'indigo'
                          ? 'bg-[#4F46E5] text-white'
                          : 'bg-[#0D9488] text-white';
                    return (
                      <button
                        key={spot.id}
                        type="button"
                        onClick={() => setActiveId(spot.id)}
                        className={`px-2.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                          isAct
                            ? bg
                            : 'bg-white border border-[#E6E3DC] text-[#475569] hover:text-[#0F172A]'
                        }`}
                      >
                        <span className="font-mono mr-1 opacity-85">{spot.number}.</span>
                        {scienceMode ? spot.labelScience.split(' (')[0] : spot.labelPlain}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Active Hotspot Description */}
              <div className="px-6 py-4 border-t border-[#E6E3DC] bg-white">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-sm font-semibold text-[#0F172A]">
                    {active.number}. {scienceMode ? active.labelScience : active.labelPlain}
                  </h3>
                  <span className="text-xs font-mono text-[#64748B]">{active.tag}</span>
                </div>
                <p className="text-sm text-[#475569] leading-relaxed mt-1.5">
                  {scienceMode ? active.bodyScience : active.bodyPlain}
                </p>
              </div>

              {/* Clean Spec Row */}
              <dl className="grid grid-cols-2 sm:grid-cols-3 border-t border-[#E6E3DC] bg-[#FAF9F6] divide-x divide-[#E6E3DC]">
                <div className="px-5 py-3.5">
                  <dt className="text-xs text-[#64748B]">Molecular weight</dt>
                  <dd className="font-mono text-sm font-semibold text-[#0F172A] mt-0.5 tabular-nums">
                    ~149 kDa
                  </dd>
                </div>
                <div className="px-5 py-3.5">
                  <dt className="text-xs text-[#64748B]">Size vs. Omeprazole</dt>
                  <dd className="font-mono text-sm font-semibold text-[#C2410C] mt-0.5 tabular-nums">
                    ~432× heavier
                  </dd>
                </div>
                <div className="px-5 py-3.5 col-span-2 sm:col-span-1 border-t sm:border-t-0 border-[#E6E3DC]">
                  <dt className="text-xs text-[#64748B]">Drug class</dt>
                  <dd className="text-sm font-semibold text-[#4F46E5] mt-0.5">
                    mAb · Biologic
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
