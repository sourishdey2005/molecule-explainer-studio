import { useState } from 'react';

interface Hotspot {
  id: 'type' | 'trigger' | 'anchor' | 'summary';
  number: string;
  labelPlain: string;
  labelScience: string;
  chemTag: string;
  bodyPlain: string;
  bodyScience: string;
  accent: 'indigo' | 'coral' | 'teal';
  pinX: number;
  pinY: number;
}

const HOTSPOTS: Hotspot[] = [
  {
    id: 'type',
    number: '1',
    labelPlain: 'Drug type & size',
    labelScience: 'Small-molecule PPI (345.4 g/mol)',
    chemTag: 'Class: Proton Pump Inhibitor',
    bodyPlain:
      'Think of Omeprazole as a tiny, purpose-built tool—not a bulky foam blanket. Because it is so small (345.4 g/mol), your body can move it cleanly from your gut right to the stomach lining.',
    bodyScience:
      'A substituted benzimidazole small molecule (MW 345.4 g/mol, pKa ~4.0 & 8.8). Belongs to the Proton Pump Inhibitor (PPI) class targeting gastric H⁺/K⁺ ATPase.',
    accent: 'indigo',
    pinX: 496,
    pinY: 112,
  },
  {
    id: 'trigger',
    number: '2',
    labelPlain: 'The acid-sensing trigger',
    labelScience: 'Acid-sensing pyridine ring',
    chemTag: 'Pyridine Ring · pH Switch',
    bodyPlain:
      'This ring stays completely dormant while drifting through your blood. Only intense stomach acid snaps it into action—turning the medicine on strictly where acid is made.',
    bodyScience:
      'The weakly basic pyridine nitrogen gets protonated at pH < 4 inside the parietal cell canaliculus, triggering an intramolecular Smiles-like rearrangement.',
    accent: 'coral',
    pinX: 404,
    pinY: 148,
  },
  {
    id: 'anchor',
    number: '3',
    labelPlain: 'The sulphur anchor',
    labelScience: 'Sulfinyl anchor (S=O → S–S bond)',
    chemTag: 'Sulfinyl Bridge · Lock Hook',
    bodyPlain:
      'This sulphur atom is the chemical hook. Once activated, it clips permanently onto your stomach’s acid pump—like snapping a key off inside a lock so the door stays shut.',
    bodyScience:
      'Acid converts the chiral sulfoxide into a reactive cyclic sulfenamide that forms an irreversible covalent disulfide (S–S) bond with Cys813 on H⁺/K⁺ ATPase.',
    accent: 'indigo',
    pinX: 290,
    pinY: 60,
  },
  {
    id: 'summary',
    number: '4',
    labelPlain: 'Why it travels easily',
    labelScience: 'Lipophilic benzimidazole core',
    chemTag: 'Benzimidazole Chassis',
    bodyPlain:
      'This flat twin ring acts like a sleek passport. At normal blood acidity it carries zero electrical charge, letting it slip effortlessly out of the gut and across cell walls into stomach cells.',
    bodyScience:
      'At physiological pH 7.4, Omeprazole remains uncharged and lipophilic, crossing cell membranes by passive diffusion until trapped by protonation in acidic pockets.',
    accent: 'teal',
    pinX: 148,
    pinY: 148,
  },
];

interface MoleculeCardProps {
  scienceMode: boolean;
}

const ACCENT_HEX = {
  indigo: '#4F46E5',
  coral: '#F97316',
  teal: '#0D9488',
} as const;

export function MoleculeCard({ scienceMode }: MoleculeCardProps) {
  const [activeId, setActiveId] = useState<Hotspot['id']>('trigger');
  const activeHotspot = HOTSPOTS.find((h) => h.id === activeId) ?? HOTSPOTS[0];

  const isActive = (id: Hotspot['id']) => activeId === id;

  return (
    <div className="bg-white border border-[#E6E3DC] shadow-[0_8px_30px_rgba(15,23,42,0.04)] rounded-2xl overflow-hidden flex flex-col justify-between h-full w-full">
      {/* Top quiet header */}
      <div className="px-6 pt-5 pb-3.5 flex items-baseline justify-between gap-4 border-b border-[#F3F2EE]">
        <div>
          <h2 className="font-display text-base font-semibold text-[#0F172A]">
            {scienceMode
              ? 'Omeprazole · 2D Skeletal Blueprint'
              : 'Interactive Molecular Blueprint'}
          </h2>
          <p className="text-xs text-[#64748B] mt-0.5">
            Click any glowing hotspot (1–4) to inspect this shape-shifting molecule
          </p>
        </div>
        <span className="font-mono text-sm font-semibold text-[#4F46E5] tabular-nums shrink-0">
          C₁₇H₁₉N₃O₃S
        </span>
      </div>

      {/* Interactive 2D Chemical Structure SVG */}
      <div className="relative px-4 pt-4 pb-2 bg-[#FAF9F6]/70">
        <svg
          viewBox="0 0 540 238"
          className="w-full h-auto select-none"
          role="img"
          aria-label="Interactive 2D skeletal chemical structure of Omeprazole with 4 clickable hotspots explaining its drug class, acid-sensing pyridine trigger, sulphur anchor, and benzimidazole core"
        >
          {/* Subtle region highlights behind active functional groups */}
          <g className="transition-opacity duration-300">
            <ellipse
              cx="166"
              cy="148"
              rx="78"
              ry="58"
              fill="#0D9488"
              opacity={isActive('summary') ? 0.11 : 0}
              className="transition-opacity duration-200"
            />
            <ellipse
              cx="290"
              cy="126"
              rx="42"
              ry="52"
              fill="#4F46E5"
              opacity={isActive('anchor') ? 0.11 : 0}
              className="transition-opacity duration-200"
            />
            <ellipse
              cx="404"
              cy="148"
              rx="58"
              ry="54"
              fill="#F97316"
              opacity={isActive('trigger') ? 0.11 : 0}
              className="transition-opacity duration-200"
            />
            <ellipse
              cx="275"
              cy="138"
              rx="238"
              ry="84"
              fill="#4F46E5"
              opacity={isActive('type') ? 0.05 : 0}
              className="transition-opacity duration-200"
            />
          </g>

          {/* Chemical Bonds */}
          <g
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            strokeWidth="2.4"
          >
            {/* Benzene Ring */}
            <path
              d="M115,129 L148,110 L181,129 L181,167 L148,186 L115,167 Z"
              stroke={isActive('summary') ? '#0D9488' : '#334155'}
              className="transition-colors duration-200"
            />
            <line
              x1="122"
              y1="133"
              x2="148"
              y2="118"
              stroke={isActive('summary') ? '#0D9488' : '#334155'}
              strokeWidth="1.9"
            />
            <line
              x1="173"
              y1="134"
              x2="173"
              y2="162"
              stroke={isActive('summary') ? '#0D9488' : '#334155'}
              strokeWidth="1.9"
            />
            <line
              x1="122"
              y1="163"
              x2="148"
              y2="178"
              stroke={isActive('summary') ? '#0D9488' : '#334155'}
              strokeWidth="1.9"
            />

            {/* Imidazole 5-membered ring */}
            <line
              x1="181"
              y1="129"
              x2="212"
              y2="119"
              stroke={isActive('summary') ? '#0D9488' : '#334155'}
            />
            <line
              x1="224"
              y1="127"
              x2="239"
              y2="148"
              stroke={isActive('summary') ? '#0D9488' : '#334155'}
            />
            <line
              x1="219"
              y1="130"
              x2="232"
              y2="148"
              stroke={isActive('summary') ? '#0D9488' : '#334155'}
              strokeWidth="1.8"
            />
            <line
              x1="239"
              y1="148"
              x2="225"
              y2="168"
              stroke={isActive('summary') ? '#0D9488' : '#334155'}
            />
            <line
              x1="208"
              y1="176"
              x2="181"
              y2="167"
              stroke={isActive('summary') ? '#0D9488' : '#334155'}
            />

            {/* Left Methoxy (-OCH3) */}
            <line
              x1="115"
              y1="129"
              x2="88"
              y2="113"
              stroke={isActive('summary') ? '#0D9488' : '#334155'}
            />
            <line
              x1="72"
              y1="113"
              x2="49"
              y2="127"
              stroke={isActive('summary') ? '#0D9488' : '#334155'}
            />

            {/* Bridge: C2 — S(=O) — CH2 — Pyridine */}
            <line
              x1="239"
              y1="148"
              x2="278"
              y2="148"
              stroke={isActive('anchor') ? '#4F46E5' : '#334155'}
            />
            <line
              x1="286.5"
              y1="136"
              x2="286.5"
              y2="103"
              stroke={isActive('anchor') ? '#4F46E5' : '#334155'}
            />
            <line
              x1="293.5"
              y1="136"
              x2="293.5"
              y2="103"
              stroke={isActive('anchor') ? '#4F46E5' : '#334155'}
            />
            <line
              x1="302"
              y1="154"
              x2="328"
              y2="170"
              stroke={isActive('anchor') ? '#4F46E5' : '#334155'}
            />
            <line
              x1="328"
              y1="170"
              x2="366"
              y2="148"
              stroke={isActive('trigger') || isActive('anchor') ? '#F97316' : '#334155'}
            />

            {/* Pyridine Ring */}
            <line
              x1="366"
              y1="148"
              x2="385"
              y2="115"
              stroke={isActive('trigger') ? '#F97316' : '#334155'}
            />
            <line
              x1="385"
              y1="115"
              x2="423"
              y2="115"
              stroke={isActive('trigger') ? '#F97316' : '#334155'}
            />
            <line
              x1="423"
              y1="115"
              x2="442"
              y2="148"
              stroke={isActive('trigger') ? '#F97316' : '#334155'}
            />
            <line
              x1="442"
              y1="148"
              x2="423"
              y2="181"
              stroke={isActive('trigger') ? '#F97316' : '#334155'}
            />
            <line
              x1="414"
              y1="181"
              x2="393"
              y2="181"
              stroke={isActive('trigger') ? '#F97316' : '#334155'}
            />
            <line
              x1="378"
              y1="171"
              x2="366"
              y2="148"
              stroke={isActive('trigger') ? '#F97316' : '#334155'}
            />
            <line
              x1="374"
              y1="148"
              x2="389"
              y2="122"
              stroke={isActive('trigger') ? '#F97316' : '#334155'}
              strokeWidth="1.9"
            />
            <line
              x1="420"
              y1="122"
              x2="434"
              y2="148"
              stroke={isActive('trigger') ? '#F97316' : '#334155'}
              strokeWidth="1.9"
            />
            <line
              x1="418"
              y1="174"
              x2="395"
              y2="174"
              stroke={isActive('trigger') ? '#F97316' : '#334155'}
              strokeWidth="1.9"
            />

            {/* Pyridine substituents */}
            <line
              x1="385"
              y1="115"
              x2="368"
              y2="86"
              stroke={isActive('trigger') ? '#F97316' : '#334155'}
            />
            <line
              x1="423"
              y1="115"
              x2="440"
              y2="86"
              stroke={isActive('type') ? '#4F46E5' : '#334155'}
            />
            <line
              x1="454"
              y1="77"
              x2="482"
              y2="77"
              stroke={isActive('type') ? '#4F46E5' : '#334155'}
            />
            <line
              x1="442"
              y1="148"
              x2="478"
              y2="148"
              stroke={isActive('trigger') ? '#F97316' : '#334155'}
            />
          </g>

          {/* Atom Labels */}
          <g className="font-mono font-semibold" textAnchor="middle" dominantBaseline="central">
            <text x="80" y="108" fontSize="14" fill={isActive('summary') ? '#0F766E' : '#0F172A'}>
              O
            </text>
            <text x="31" y="131" fontSize="12" fill={isActive('summary') ? '#0F766E' : '#475569'}>
              H₃C
            </text>

            <text x="217" y="116" fontSize="14" fill={isActive('summary') ? '#0F766E' : '#0F172A'}>
              N
            </text>
            <text x="217" y="181" fontSize="14" fill={isActive('summary') ? '#0F766E' : '#0F172A'}>
              N
            </text>
            <text x="217" y="196" fontSize="11.5" fill={isActive('summary') ? '#0F766E' : '#475569'}>
              H
            </text>

            <text x="290" y="148" fontSize="16" fill={isActive('anchor') ? '#4F46E5' : '#0F172A'}>
              S
            </text>
            <text x="290" y="91" fontSize="14" fill={isActive('anchor') ? '#4F46E5' : '#0F172A'}>
              O
            </text>

            <text x="385" y="181" fontSize="14" fill={isActive('trigger') ? '#C2410C' : '#0F172A'}>
              N
            </text>

            <text x="362" y="75" fontSize="12" fill="#475569">
              CH₃
            </text>
            <text x="445" y="77" fontSize="14" fill={isActive('type') ? '#4F46E5' : '#0F172A'}>
              O
            </text>
            <text x="499" y="77" fontSize="12" fill={isActive('type') ? '#4F46E5' : '#475569'}>
              CH₃
            </text>
            <text x="496" y="148" fontSize="12" fill="#475569">
              CH₃
            </text>
          </g>

          {/* 4 Glowing Interactive Hotspots */}
          {HOTSPOTS.map((spot) => {
            const active = isActive(spot.id);
            const ringColor = ACCENT_HEX[spot.accent];
            return (
              <g
                key={spot.id}
                role="button"
                tabIndex={0}
                aria-label={`Hotspot ${spot.number}: ${scienceMode ? spot.labelScience : spot.labelPlain}`}
                aria-pressed={active}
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
                  stroke={ringColor}
                  strokeWidth={active ? '2.2' : '1.4'}
                  opacity={active ? 0.7 : 0.35}
                  className="anim-ring"
                />
                <circle
                  cx={spot.pinX}
                  cy={spot.pinY}
                  r="11.5"
                  fill={active ? ringColor : '#FFFFFF'}
                  stroke={ringColor}
                  strokeWidth="2.2"
                  className="transition-colors duration-200"
                />
                <text
                  x={spot.pinX}
                  y={spot.pinY + 0.5}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize="11"
                  fontWeight="700"
                  className="font-mono pointer-events-none"
                  fill={active ? '#FFFFFF' : ringColor}
                >
                  {spot.number}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Hotspot selector buttons */}
        <div className="flex flex-wrap items-center gap-1.5 mt-2 px-2 pb-2">
          {HOTSPOTS.map((spot) => {
            const active = isActive(spot.id);
            const activeBg =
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
                className={`px-2.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#4F46E5] ${
                  active
                    ? activeBg
                    : 'bg-white border border-[#E6E3DC] text-[#475569] hover:text-[#0F172A] hover:border-[#CBD5E1]'
                }`}
              >
                <span className="font-mono mr-1 opacity-85">{spot.number}.</span>
                {scienceMode ? spot.labelScience.split(' (')[0] : spot.labelPlain}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Hotspot Info Card */}
      <div className="px-6 py-4 border-t border-[#E6E3DC] bg-white">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="font-display text-sm font-semibold text-[#0F172A]">
            {activeHotspot.number}.{' '}
            {scienceMode ? activeHotspot.labelScience : activeHotspot.labelPlain}
          </h3>
          <span className="text-xs font-mono text-[#64748B]">
            {activeHotspot.chemTag}
          </span>
        </div>
        <p className="text-sm text-[#475569] leading-relaxed mt-1.5">
          {scienceMode ? activeHotspot.bodyScience : activeHotspot.bodyPlain}
        </p>
      </div>

      {/* Clean Spec Row */}
      <dl className="grid grid-cols-2 sm:grid-cols-3 border-t border-[#E6E3DC] bg-[#FAF9F6] divide-x divide-[#E6E3DC]">
        <div className="px-5 py-3.5">
          <dt className="text-xs text-[#64748B]">Formula</dt>
          <dd className="font-mono text-sm font-semibold text-[#0F172A] mt-0.5 tabular-nums">
            C₁₇H₁₉N₃O₃S
          </dd>
        </div>
        <div className="px-5 py-3.5">
          <dt className="text-xs text-[#64748B]">Molecular weight</dt>
          <dd className="font-mono text-sm font-semibold text-[#0F172A] mt-0.5 tabular-nums">
            345.4 g/mol
          </dd>
        </div>
        <div className="px-5 py-3.5 col-span-2 sm:col-span-1 border-t sm:border-t-0 border-[#E6E3DC]">
          <dt className="text-xs text-[#64748B]">Drug class</dt>
          <dd className="text-sm font-semibold text-[#4F46E5] mt-0.5">
            {scienceMode ? 'Small-molecule PPI' : 'Proton Pump Inhibitor'}
          </dd>
        </div>
      </dl>
    </div>
  );
}
