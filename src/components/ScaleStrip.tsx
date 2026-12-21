import { MoleculeId } from '../types';

interface ScaleStripProps {
  activeMolecule: MoleculeId;
  onSelectMolecule: (id: MoleculeId) => void;
}

const ITEMS: {
  id: MoleculeId;
  index: string;
  name: string;
  weight: string;
  metaphor: string;
  route: string;
  accentHex: string;
  activeBg: string;
  activeBorder: string;
}[] = [
  {
    id: 'omeprazole',
    index: '01',
    name: 'Omeprazole',
    weight: '~345 Da',
    metaphor: 'Marble',
    route: 'Oral Capsule',
    accentHex: '#4F46E5',
    activeBg: 'bg-[#EEF2FF]/70',
    activeBorder: 'border-[#4F46E5]',
  },
  {
    id: 'teriparatide',
    index: '02',
    name: 'Teriparatide',
    weight: '~4,118 Da',
    metaphor: 'Bicycle',
    route: 'Subcutaneous Pen',
    accentHex: '#0D9488',
    activeBg: 'bg-[#F0FDFA]/80',
    activeBorder: 'border-[#0D9488]',
  },
  {
    id: 'bevacizumab',
    index: '03',
    name: 'Bevacizumab',
    weight: '~149,000 Da',
    metaphor: 'Cargo Ship',
    route: 'IV Infusion',
    accentHex: '#F97316',
    activeBg: 'bg-[#FFF7ED]/80',
    activeBorder: 'border-[#F97316]',
  },
];

function ScaleSilhouette({ id, active }: { id: MoleculeId; active: boolean }) {
  if (id === 'omeprazole') {
    return (
      <svg
        viewBox="0 0 64 40"
        className="w-12 h-8 shrink-0"
        aria-hidden="true"
      >
        <line x1="6" y1="34" x2="58" y2="34" stroke="#E2E8F0" strokeWidth="1.5" />
        {/* Marble (tiny scaled circle) */}
        <circle
          cx="32"
          cy="26"
          r="6.5"
          fill={active ? '#4F46E5' : '#94A3B8'}
          className="transition-colors duration-200"
        />
        <circle cx="29.5" cy="23.5" r="2" fill="#FFFFFF" opacity="0.65" />
      </svg>
    );
  }

  if (id === 'teriparatide') {
    return (
      <svg
        viewBox="0 0 64 40"
        className="w-14 h-8 shrink-0"
        aria-hidden="true"
      >
        <line x1="6" y1="34" x2="58" y2="34" stroke="#E2E8F0" strokeWidth="1.5" />
        {/* Compact Bicycle silhouette */}
        <g
          fill="none"
          stroke={active ? '#0D9488' : '#94A3B8'}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="transition-colors duration-200"
        >
          <circle cx="20" cy="26" r="6.5" />
          <circle cx="44" cy="26" r="6.5" />
          <path d="M20,26 L30,15 L44,26 M30,15 L39,15 M20,26 L33,26 L39,15 M28,12 L32,12 M39,15 L39,11 L43,11" />
        </g>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 72 40"
      className="w-16 h-8 shrink-0"
      aria-hidden="true"
    >
      <line x1="4" y1="34" x2="68" y2="34" stroke="#E2E8F0" strokeWidth="1.5" />
      {/* Cargo Ship silhouette */}
      <g className="transition-colors duration-200">
        <path
          d="M8,24 L62,24 L56,33 L14,33 Z"
          fill={active ? '#F97316' : '#94A3B8'}
        />
        <rect x="14" y="16" width="11" height="8" rx="1" fill={active ? '#FB923C' : '#CBD5E1'} />
        <rect x="27" y="14" width="11" height="10" rx="1" fill={active ? '#EA580C' : '#94A3B8'} />
        <rect x="40" y="18" width="9" height="6" rx="1" fill={active ? '#FB923C' : '#CBD5E1'} />
        <rect x="50" y="10" width="7" height="14" rx="1" fill={active ? '#0F172A' : '#64748B'} />
      </g>
    </svg>
  );
}

export function ScaleStrip({ activeMolecule, onSelectMolecule }: ScaleStripProps) {
  return (
    <section
      aria-label="Size and delivery scale comparison"
      className="bg-white/75 border-b border-[#E6E3DC]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-3">
        <div className="flex flex-col md:flex-row md:items-center gap-3 md:gap-4">
          <div className="shrink-0">
            <p className="text-[11px] font-semibold tracking-wide text-[#64748B] whitespace-nowrap">
              Size &amp; Delivery Scale
            </p>
            <p className="text-[11px] text-[#94A3B8] hidden md:block whitespace-nowrap">
              Why size picks the route
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 flex-1">
            {ITEMS.map((item) => {
              const isActive = item.id === activeMolecule;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectMolecule(item.id)}
                  aria-current={isActive ? 'true' : undefined}
                  className={`flex items-center gap-3 px-3.5 py-2 rounded-xl border text-left transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5] ${
                    isActive
                      ? `${item.activeBg} ${item.activeBorder} shadow-[0_2px_10px_rgba(15,23,42,0.04)]`
                      : 'bg-[#FAF9F6] border-[#E6E3DC] hover:bg-white hover:border-[#CBD5E1]'
                  }`}
                >
                  <ScaleSilhouette id={item.id} active={isActive} />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-display text-xs font-bold text-[#0F172A] truncate">
                        {item.index}. {item.name}
                      </span>
                      <span
                        className="font-mono text-[10.5px] font-semibold tabular-nums shrink-0"
                        style={{ color: isActive ? item.accentHex : '#64748B' }}
                      >
                        {item.weight}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#475569] truncate mt-0.5">
                      {item.metaphor} · {item.route}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
