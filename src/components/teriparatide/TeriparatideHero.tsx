import { useState } from 'react';
import { ArrowDown } from 'lucide-react';

interface Hotspot {
  id: 'type' | 'key' | 'dock' | 'size';
  number: string;
  labelPlain: string;
  labelScience: string;
  tag: string;
  bodyPlain: string;
  bodyScience: string;
  accent: 'teal' | 'indigo' | 'coral';
  pinX: number;
  pinY: number;
}

const HOTSPOTS: Hotspot[] = [
  {
    id: 'type',
    number: '1',
    labelPlain: 'Hormone copy',
    labelScience: 'Synthetic PTH (1–34) Peptide',
    tag: 'Polypeptide · 34 Amino Acids',
    bodyPlain:
      'Instead of a tiny synthetic speck, Teriparatide is a lab-made copy of the first 34 links of a natural human hormone that tells your body when to build bone.',
    bodyScience:
      'Recombinant human parathyroid hormone fragment PTH(1–34), formula C₁₈₁H₂₉₁N₅₅O₅₁S₂, retaining the full anabolic signaling domain of intact 84-aa PTH.',
    accent: 'teal',
    pinX: 90,
    pinY: 56,
  },
  {
    id: 'key',
    number: '2',
    labelPlain: 'The active key',
    labelScience: 'N-Terminus (AA 1–14)',
    tag: 'Residues 1–14 · Activation',
    bodyPlain:
      'This front half of the chain is the “business end.” It plugs right into receptors on sleeping bone-building cells and flips their growth switch on.',
    bodyScience:
      'The N-terminal domain (Ser1–His14) inserts into the transmembrane bundle of PTH1R to trigger Gs/cAMP and Gq/PLC signaling cascades in osteoblasts.',
    accent: 'indigo',
    pinX: 162,
    pinY: 118,
  },
  {
    id: 'dock',
    number: '3',
    labelPlain: 'The docking stabiliser',
    labelScience: 'C-Terminal Anchor (AA 15–34)',
    tag: 'Residues 15–34 · Binding',
    bodyPlain:
      'This helical tail holds the chain steady on the outside of the bone cell—like resting your hand on a doorknob while turning the key.',
    bodyScience:
      'The amphipathic α-helix (Leu15–Phe34) binds with high affinity to the extracellular domain (ECD) of PTH1R, stabilizing the receptor-ligand complex.',
    accent: 'teal',
    pinX: 378,
    pinY: 118,
  },
  {
    id: 'size',
    number: '4',
    labelPlain: '12× bigger than a pill',
    labelScience: 'Mass ~4,118 Da (Protease-Labile)',
    tag: 'Peptide Fragility · Injection',
    bodyPlain:
      'About 12× heavier than Omeprazole, this delicate string of amino acids would be chopped up like food protein by stomach acid—so it uses a tiny daily pen instead.',
    bodyScience:
      'At ~4.1 kDa, enzymatic proteolysis (pepsin, trypsin) and poor intestinal permeability yield <1% oral bioavailability, necessitating subcutaneous delivery.',
    accent: 'coral',
    pinX: 472,
    pinY: 66,
  },
];

// Generate 34 amino-acid bead coordinates along a smooth alpha-helix S-curve
const AMINO_ACIDS = Array.from({ length: 34 }, (_, i) => {
  const num = i + 1;
  const x = 44 + i * 13.7;
  const y = 118 + Math.sin(i * 0.58) * 32;
  const isActiveDomain = num <= 14;
  return { num, x, y, isActiveDomain };
});

const ACCENT_HEX = {
  teal: '#0D9488',
  indigo: '#4F46E5',
  coral: '#F97316',
} as const;

interface TeriparatideHeroProps {
  scienceMode: boolean;
}

export function TeriparatideHero({ scienceMode }: TeriparatideHeroProps) {
  const [activeId, setActiveId] = useState<Hotspot['id']>('key');
  const active = HOTSPOTS.find((h) => h.id === activeId) ?? HOTSPOTS[0];

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="teri-overview"
      className="pt-14 pb-20 sm:pt-20 sm:pb-24 border-b border-[#E6E3DC]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Editorial */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <p className="text-xs font-medium tracking-wide text-[#0F766E] mb-4">
              Molecule 02 · Synthetic Peptide · ~4,118 Da
            </p>
            <h1 className="font-display text-[clamp(2.25rem,4vw,3.35rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[#0F172A]">
              How a Tiny Protein Fragment Rebuilds Fragile Bones
            </h1>
            <p className="mt-6 text-base sm:text-lg text-[#475569] leading-relaxed max-w-lg">
              A visual guide to Teriparatide—a lab-made copy of a natural human
              hormone fragment that wakes up dormant bone-building cells.
            </p>
            <p className="mt-4 text-sm text-[#64748B] leading-relaxed max-w-md">
              {scienceMode
                ? 'PTH(1–34) acts as an anabolic agonist on osteoblast PTH1 receptors, stimulating net trabecular and cortical bone formation when given in intermittent daily pulses.'
                : 'About 12× larger than Omeprazole, Teriparatide trades an oral capsule for a quick, nearly painless daily pen—unlocking genuine new bone growth.'}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => scrollTo('teri-problem')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#0D9488] hover:bg-[#0F766E] text-white text-sm font-medium transition-colors whitespace-nowrap cursor-pointer"
              >
                See how it rebuilds bone
                <ArrowDown className="w-4 h-4" />
              </button>
              <a
                href="#teri-mechanism"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('teri-mechanism');
                }}
                className="text-sm font-medium text-[#0F172A] hover:text-[#0F766E] underline underline-offset-4 decoration-[#CBD5E1] hover:decoration-[#0D9488] transition-colors whitespace-nowrap"
              >
                Jump to 4-stage simulator
              </a>
            </div>
          </div>

          {/* Right Interactive 34-Amino-Acid Chain Card */}
          <div className="lg:col-span-7 flex">
            <div className="bg-white border border-[#E6E3DC] shadow-[0_8px_30px_rgba(15,23,42,0.04)] rounded-2xl overflow-hidden flex flex-col justify-between w-full">
              <div className="px-6 pt-5 pb-3.5 flex flex-wrap items-baseline justify-between gap-2 border-b border-[#F3F2EE]">
                <div>
                  <h2 className="font-display text-base font-semibold text-[#0F172A]">
                    34-Amino-Acid Chain Blueprint
                  </h2>
                  <p className="text-xs text-[#64748B] mt-0.5">
                    Click any glowing hotspot to explore the PTH(1–34) domains
                  </p>
                </div>
                <span className="font-mono text-xs font-semibold text-[#0F766E] tabular-nums">
                  C₁₈₁H₂₉₁N₅₅O₅₁S₂
                </span>
              </div>

              <div className="px-4 pt-4 pb-2 bg-[#FAF9F6]/70">
                <svg
                  viewBox="0 0 540 225"
                  className="w-full h-auto select-none"
                  role="img"
                  aria-label="Interactive 34-amino-acid ribbon diagram of Teriparatide showing the N-terminal activation key (residues 1-14) and C-terminal docking stabilizer (residues 15-34)"
                >
                  {/* Domain background brackets */}
                  <rect
                    x="32"
                    y="68"
                    width="196"
                    height="100"
                    rx="16"
                    fill="#4F46E5"
                    opacity={activeId === 'key' ? 0.09 : 0.03}
                    className="transition-opacity duration-200"
                  />
                  <rect
                    x="232"
                    y="68"
                    width="278"
                    height="100"
                    rx="16"
                    fill="#0D9488"
                    opacity={activeId === 'dock' ? 0.1 : 0.03}
                    className="transition-opacity duration-200"
                  />

                  {/* Connecting peptide backbone */}
                  <path
                    d={`M ${AMINO_ACIDS.map((a) => `${a.x.toFixed(1)},${a.y.toFixed(1)}`).join(' L ')}`}
                    fill="none"
                    stroke="#CBD5E1"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  {/* Active Key segment (AA 1-14) */}
                  <path
                    d={`M ${AMINO_ACIDS.slice(0, 14)
                      .map((a) => `${a.x.toFixed(1)},${a.y.toFixed(1)}`)
                      .join(' L ')}`}
                    fill="none"
                    stroke="#4F46E5"
                    strokeWidth={activeId === 'key' ? '6.5' : '4'}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    opacity={activeId === 'dock' ? 0.45 : 1}
                    className="transition-all duration-200"
                  />

                  {/* Docking Stabiliser segment (AA 15-34) */}
                  <path
                    d={`M ${AMINO_ACIDS.slice(13)
                      .map((a) => `${a.x.toFixed(1)},${a.y.toFixed(1)}`)
                      .join(' L ')}`}
                    fill="none"
                    stroke="#0D9488"
                    strokeWidth={activeId === 'dock' ? '6.5' : '4'}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    opacity={activeId === 'key' ? 0.45 : 1}
                    className="transition-all duration-200"
                  />

                  {/* 34 Amino-Acid beads */}
                  {AMINO_ACIDS.map((aa) => (
                    <circle
                      key={aa.num}
                      cx={aa.x}
                      cy={aa.y}
                      r={aa.num === 1 || aa.num === 14 || aa.num === 34 ? '6.2' : '4.2'}
                      fill={aa.isActiveDomain ? '#4F46E5' : '#0D9488'}
                      stroke="#FFFFFF"
                      strokeWidth="1.4"
                    />
                  ))}

                  {/* Domain labels beneath */}
                  <text
                    x="130"
                    y="188"
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="600"
                    fill="#3730A3"
                  >
                    N-Terminus (AA 1–14) · Active Key
                  </text>
                  <text
                    x="371"
                    y="188"
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="600"
                    fill="#0F766E"
                  >
                    C-Terminus (AA 15–34) · Docking Stabiliser
                  </text>

                  {/* End markers */}
                  <text
                    x="44"
                    y="100"
                    textAnchor="middle"
                    fontSize="9.5"
                    fontWeight="700"
                    fill="#4F46E5"
                    className="font-mono"
                  >
                    #1
                  </text>
                  <text
                    x="496"
                    y="156"
                    textAnchor="middle"
                    fontSize="9.5"
                    fontWeight="700"
                    fill="#0F766E"
                    className="font-mono"
                  >
                    #34
                  </text>

                  {/* 4 Interactive Hotspot Pins */}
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
                      spot.accent === 'indigo'
                        ? 'bg-[#4F46E5] text-white'
                        : spot.accent === 'coral'
                          ? 'bg-[#F97316] text-white'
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
                    ~4,118 Da
                  </dd>
                </div>
                <div className="px-5 py-3.5">
                  <dt className="text-xs text-[#64748B]">Size vs. Omeprazole</dt>
                  <dd className="font-mono text-sm font-semibold text-[#0F766E] mt-0.5 tabular-nums">
                    ~12× heavier
                  </dd>
                </div>
                <div className="px-5 py-3.5 col-span-2 sm:col-span-1 border-t sm:border-t-0 border-[#E6E3DC]">
                  <dt className="text-xs text-[#64748B]">Drug class</dt>
                  <dd className="text-sm font-semibold text-[#4F46E5] mt-0.5">
                    Polypeptide · PTH(1–34)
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
