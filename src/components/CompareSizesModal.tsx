import { X, ArrowRight } from 'lucide-react';
import { MOLECULES, MoleculeId } from '../types';

interface CompareSizesModalProps {
  open: boolean;
  onClose: () => void;
  activeMolecule: MoleculeId;
  onSelectMolecule: (id: MoleculeId) => void;
}

export function CompareSizesModal({
  open,
  onClose,
  activeMolecule,
  onSelectMolecule,
}: CompareSizesModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-[#0F172A]/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="compare-sizes-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl bg-[#FAF9F6] border border-[#E6E3DC] shadow-[0_24px_64px_rgba(15,23,42,0.22)] rounded-2xl overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 bg-white border-b border-[#E6E3DC] flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#4F46E5] mb-1">
              Scale Perspective · Studio 5b
            </p>
            <h2
              id="compare-sizes-title"
              className="font-display text-xl sm:text-2xl font-bold text-[#0F172A]"
            >
              A pebble, a bicycle, and a cargo ship
            </h2>
            <p className="text-sm text-[#475569] mt-1">
              Molecular weight drives how each medicine is made, stored, and
              delivered into the body.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close size comparison modal"
            className="w-9 h-9 rounded-lg border border-[#E6E3DC] bg-white hover:bg-[#F3F2EE] flex items-center justify-center text-[#475569] hover:text-[#0F172A] shrink-0 cursor-pointer transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Visual Scale SVG + Cards */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* Proportional Log-Scale Visual Bar */}
          <div className="bg-white border border-[#E6E3DC] rounded-xl p-5">
            <svg
              viewBox="0 0 640 165"
              className="w-full h-auto"
              role="img"
              aria-label="Visual scale comparison of Omeprazole at 345 Da (pebble), Teriparatide at 4,118 Da (bicycle, 12x heavier), and Bevacizumab at 149,000 Da (cargo ship, 432x heavier)"
            >
              {/* Baseline */}
              <line
                x1="40"
                y1="126"
                x2="600"
                y2="126"
                stroke="#E6E3DC"
                strokeWidth="1.5"
              />

              {/* 1. Omeprazole Pebble */}
              <g transform="translate(115, 0)">
                <circle cx="0" cy="116" r="10" fill="#4F46E5" />
                <text
                  x="0"
                  y="94"
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="700"
                  fill="#4F46E5"
                  className="font-mono"
                >
                  ~345 Da
                </text>
                <text
                  x="0"
                  y="146"
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="600"
                  fill="#0F172A"
                >
                  Omeprazole
                </text>
                <text
                  x="0"
                  y="160"
                  textAnchor="middle"
                  fontSize="10.5"
                  fill="#64748B"
                >
                  Pebble · 1×
                </text>
              </g>

              {/* 2. Teriparatide Bicycle (34-aa ribbon) */}
              <g transform="translate(310, 0)">
                <path
                  d="M-34,112 C-24,96 -12,120 0,104 C12,88 22,118 34,102"
                  fill="none"
                  stroke="#0D9488"
                  strokeWidth="8"
                  strokeLinecap="round"
                />
                <text
                  x="0"
                  y="78"
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="700"
                  fill="#0F766E"
                  className="font-mono"
                >
                  ~4,118 Da
                </text>
                <text
                  x="0"
                  y="146"
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="600"
                  fill="#0F172A"
                >
                  Teriparatide
                </text>
                <text
                  x="0"
                  y="160"
                  textAnchor="middle"
                  fontSize="10.5"
                  fill="#64748B"
                >
                  Bicycle · ~12×
                </text>
              </g>

              {/* 3. Bevacizumab Cargo Ship (Large Y-shaped IgG1) */}
              <g transform="translate(515, 0)">
                <path
                  d="M0,120 L0,76 M0,76 L-30,38 M0,76 L30,38"
                  fill="none"
                  stroke="#F97316"
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M-14,120 L-14,82 L-42,46 M14,120 L14,82 L42,46"
                  fill="none"
                  stroke="#FDBA74"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <text
                  x="0"
                  y="24"
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="700"
                  fill="#C2410C"
                  className="font-mono"
                >
                  ~149,000 Da
                </text>
                <text
                  x="0"
                  y="146"
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="600"
                  fill="#0F172A"
                >
                  Bevacizumab
                </text>
                <text
                  x="0"
                  y="160"
                  textAnchor="middle"
                  fontSize="10.5"
                  fill="#64748B"
                >
                  Cargo ship · ~432×
                </text>
              </g>
            </svg>
            <p className="text-[11px] text-[#64748B] text-center mt-2">
              Visual shapes are scaled logarithmically for readability. In true mass, Bevacizumab is ~432× heavier than Omeprazole.
            </p>
          </div>

          {/* 3 Interactive Molecule Cards */}
          <div className="grid sm:grid-cols-3 gap-4">
            {MOLECULES.map((m) => {
              const isCurrent = m.id === activeMolecule;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => {
                    onSelectMolecule(m.id);
                    onClose();
                  }}
                  className={`text-left p-4 rounded-xl border transition-all cursor-pointer flex flex-col justify-between gap-3 ${
                    isCurrent
                      ? 'bg-white border-[#0F172A] shadow-xs'
                      : 'bg-white border-[#E6E3DC] hover:border-[#94A3B8]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-mono text-[#64748B]">
                        {m.index} · {m.category}
                      </span>
                    </div>
                    <h3 className="font-display text-base font-bold text-[#0F172A] mt-1">
                      {m.name}
                    </h3>
                    <p
                      className="font-mono text-sm font-semibold mt-0.5 tabular-nums"
                      style={{ color: m.accentHex }}
                    >
                      {m.weightLabel}
                    </p>
                    <p className="text-xs text-[#475569] mt-2 leading-relaxed">
                      {m.metaphor} ({m.ratioLabel})
                    </p>
                    <p className="text-xs text-[#64748B] mt-1">{m.route}</p>
                  </div>

                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#0F172A]">
                    {isCurrent ? 'Currently viewing' : 'Open explainer'}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
