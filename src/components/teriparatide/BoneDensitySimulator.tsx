import { useState } from 'react';
import { CheckCircle2, AlertTriangle, ShieldCheck } from 'lucide-react';

type BoneState = 'healthy' | 'osteoporosis' | 'treated';

const BONE_COPY: Record<
  BoneState,
  {
    tab: string;
    badge: string;
    densityPct: number;
    heading: string;
    plain: string;
    science: string;
  }
> = {
  healthy: {
    tab: 'Healthy Bone',
    badge: 'Balanced demolition & rebuilding',
    densityPct: 92,
    heading: 'Dense honeycomb struts carry load safely',
    plain:
      'Healthy bone isn’t lifeless rock—it’s living scaffolding constantly renewed by two crews. Demolition cells clear tiny worn spots while builder cells fill them right back in.',
    science:
      'Coupled remodeling maintains thick, well-connected trabecular plates and optimal mineral density via balanced osteoclast resorption and osteoblast bone formation.',
  },
  osteoporosis: {
    tab: 'Osteoporosis',
    badge: 'Thinned struts · High fracture risk',
    densityPct: 38,
    heading: 'Demolition outpaces rebuilding',
    plain:
      'In severe osteoporosis, the demolition crew works overtime while the builders fall behind. The honeycomb turns thin and brittle—leaving spine and hips vulnerable to fractures.',
    science:
      'Uncoupled resorption erodes trabecular thickness and breaks structural cross-bridges, driving low BMD (T-score ≤ −2.5) and heightened fragility fracture risk.',
  },
  treated: {
    tab: 'After Teriparatide',
    badge: 'Thickened bridges · Restored strength',
    densityPct: 76,
    heading: 'New bone bridges reconnect the honeycomb',
    plain:
      'Over months of brief daily Teriparatide pulses, builder cells wake up and lay down fresh collagen and calcium faster than bone is cleared—restoring thicker, stronger architecture.',
    science:
      'Intermittent PTH(1–34) increases osteoblast lifespan and bone formation markers (P1NP), thickening trabeculae and re-establishing microarchitectural connectivity.',
  },
};

export function BoneDensitySimulator({ scienceMode }: { scienceMode: boolean }) {
  const [state, setState] = useState<BoneState>('osteoporosis');
  const info = BONE_COPY[state];

  const isHealthy = state === 'healthy';
  const isOsteo = state === 'osteoporosis';
  const isTreated = state === 'treated';

  const strutWidth = isHealthy ? 16 : isOsteo ? 5 : 13;
  const strutColor = isOsteo ? '#F97316' : isTreated ? '#0D9488' : '#334155';

  return (
    <section
      id="teri-problem"
      className="py-20 sm:py-24 border-b border-[#E6E3DC]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-[#0F766E] mb-3">
            01. What It Treats
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#0F172A]">
            Bone is a living honeycomb—not solid concrete
          </h2>
          <p className="mt-4 text-base text-[#475569] leading-relaxed">
            Inside every spine vertebra and hip bone sits a sponge-like lattice
            called trabecular bone. When bone-clearing cells outpace bone
            builders, that scaffold hollows out and breaks easily.
          </p>
        </div>

        <div className="mt-10 grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Interactive Trabecular Bone SVG */}
          <div className="lg:col-span-7 bg-white border border-[#E6E3DC] shadow-[0_8px_30px_rgba(15,23,42,0.04)] rounded-2xl overflow-hidden flex flex-col">
            <div className="px-4 sm:px-5 py-3.5 border-b border-[#E6E3DC] flex flex-wrap items-center justify-between gap-3">
              <div
                role="tablist"
                aria-label="Compare trabecular bone states"
                className="inline-flex flex-wrap p-1 rounded-lg bg-[#F3F2EE] gap-0.5"
              >
                <button
                  role="tab"
                  type="button"
                  aria-selected={isHealthy}
                  onClick={() => setState('healthy')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer transition-all ${
                    isHealthy ? 'bg-white text-[#0F172A] shadow-xs' : 'text-[#64748B] hover:text-[#0F172A]'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Healthy
                </button>
                <button
                  role="tab"
                  type="button"
                  aria-selected={isOsteo}
                  onClick={() => setState('osteoporosis')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer transition-all ${
                    isOsteo ? 'bg-white text-[#C2410C] shadow-xs' : 'text-[#64748B] hover:text-[#0F172A]'
                  }`}
                >
                  <AlertTriangle className="w-3.5 h-3.5" />
                  Osteoporosis
                </button>
                <button
                  role="tab"
                  type="button"
                  aria-selected={isTreated}
                  onClick={() => setState('treated')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer transition-all ${
                    isTreated ? 'bg-[#0D9488] text-white shadow-xs' : 'text-[#64748B] hover:text-[#0F172A]'
                  }`}
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  After Therapy
                </button>
              </div>
              <span className={`text-xs font-medium ${isOsteo ? 'text-[#C2410C]' : 'text-[#0F766E]'}`}>
                {info.badge}
              </span>
            </div>

            <div className="p-6 bg-[#FAF9F6]/60 flex-1 flex items-center justify-center">
              <svg
                viewBox="0 0 520 300"
                className="w-full h-auto max-w-[520px]"
                role="img"
                aria-label={`Cross-section of trabecular bone showing ${info.tab}`}
              >
                {/* Outer Cortical Bone Ring */}
                <rect
                  x="50"
                  y="24"
                  width="420"
                  height="252"
                  rx="36"
                  fill={isOsteo ? '#FFF7ED' : isTreated ? '#F0FDFA' : '#F1F5F9'}
                  stroke="#0F172A"
                  strokeWidth={isOsteo ? '8' : '14'}
                  className="transition-all duration-500"
                />

                {/* Trabecular Honeycomb Lattice */}
                <g
                  stroke={strutColor}
                  strokeWidth={strutWidth}
                  strokeLinecap="round"
                  fill="none"
                  className="transition-all duration-500"
                >
                  <path d="M56,94 Q150,82 260,96 T464,88" />
                  <path d="M56,162 Q165,174 260,154 T464,166" />
                  <path d="M56,226 Q180,214 260,232 T464,220" />
                  <path d="M132,32 Q122,120 144,196 T128,268" />
                  <path d="M260,30 Q272,115 248,195 T262,270" />
                  <path d="M388,32 Q376,122 396,192 T382,268" />
                  {/* Cross bridges — disappear/break in osteoporosis */}
                  <path
                    d="M140,104 L250,154 M262,150 L382,94 M140,216 L252,160 M264,162 L386,216"
                    opacity={isOsteo ? 0.12 : 1}
                    strokeDasharray={isOsteo ? '12 18' : 'none'}
                    className="transition-all duration-500"
                  />
                </g>

                {/* New bone mineral highlights on Treated state */}
                {isTreated && (
                  <g fill="#4F46E5" className="anim-float-slow">
                    {[
                      [194, 128],
                      [322, 122],
                      [198, 190],
                      [324, 188],
                      [256, 96],
                      [258, 224],
                    ].map(([cx, cy], i) => (
                      <circle key={i} cx={cx} cy={cy} r="6.5" stroke="#FFFFFF" strokeWidth="2" />
                    ))}
                  </g>
                )}

                {/* Tiny micro-fracture marks in Osteoporosis */}
                {isOsteo && (
                  <g stroke="#C2410C" strokeWidth="2.5" strokeLinecap="round">
                    <path d="M196,128 L206,118 L202,134 L214,126" fill="none" />
                    <path d="M324,180 L336,192 M336,180 L324,192" />
                  </g>
                )}
              </svg>
            </div>
          </div>

          {/* Right Explanation Card */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="bg-white border border-[#E6E3DC] shadow-[0_8px_30px_rgba(15,23,42,0.04)] rounded-2xl p-6 sm:p-7">
              <p className={`text-xs font-medium mb-2 ${isOsteo ? 'text-[#C2410C]' : 'text-[#0F766E]'}`}>
                {info.tab}
              </p>
              <h3 className="font-display text-xl font-bold text-[#0F172A]">
                {info.heading}
              </h3>
              <p className="mt-3 text-sm text-[#475569] leading-relaxed">
                {scienceMode ? info.science : info.plain}
              </p>

              {/* Structural Strength Meter */}
              <div className="mt-6 pt-5 border-t border-[#E6E3DC]">
                <div className="flex items-baseline justify-between mb-2">
                  <span className="text-xs font-medium text-[#64748B]">
                    Relative honeycomb density
                  </span>
                  <span
                    className={`font-mono text-sm font-semibold tabular-nums ${
                      isOsteo ? 'text-[#C2410C]' : 'text-[#0F766E]'
                    }`}
                  >
                    {info.densityPct}%
                  </span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-[#F3F2EE] overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      isOsteo ? 'bg-[#F97316]' : 'bg-[#0D9488]'
                    }`}
                    style={{ width: `${info.densityPct}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="bg-white border border-[#E6E3DC] rounded-2xl p-5 text-sm text-[#475569] leading-relaxed">
              <p className="font-display text-xs font-semibold text-[#0F172A] mb-1">
                {scienceMode ? 'Bone Remodeling Crews' : 'The Two Bone Crews'}
              </p>
              <p>
                <strong className="text-[#C2410C]">
                  {scienceMode ? 'Osteoclasts' : 'Demolition cells'}
                </strong>{' '}
                dissolve aged bone.{' '}
                <strong className="text-[#0F766E]">
                  {scienceMode ? 'Osteoblasts' : 'Builder cells'}
                </strong>{' '}
                lay fresh mineral and collagen. Teriparatide boosts the builders.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
