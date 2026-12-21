import { useState } from 'react';
import { ShieldOff, Syringe, CalendarClock } from 'lucide-react';
import { HabitMicroToggle } from '../HabitMicroToggle';

type DeliveryMode = 'pill' | 'pen';

export function PenDeliverySimulator({ scienceMode }: { scienceMode: boolean }) {
  const [mode, setMode] = useState<DeliveryMode>('pen');
  const isPen = mode === 'pen';

  return (
    <section
      id="teri-delivery"
      className="py-20 sm:py-24 border-b border-[#E6E3DC] bg-white/40"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Left Copy & Toggle */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-wide text-[#0F766E] mb-3">
              02. Smart Delivery
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#0F172A]">
              Why can’t you swallow Teriparatide as a pill?
            </h2>
            <p className="mt-4 text-base text-[#475569] leading-relaxed">
              Your stomach treats a 34-amino-acid peptide the exact same way it
              treats steak or tofu—chopping it into harmless pieces before it
              can ever enter your bloodstream.
            </p>

            <div className="mt-7">
              <p className="text-xs font-medium text-[#64748B] mb-2.5">
                Compare delivery routes
              </p>
              <div className="inline-flex flex-wrap p-1 rounded-lg bg-[#F3F2EE] gap-1">
                <button
                  type="button"
                  aria-pressed={!isPen}
                  onClick={() => setMode('pill')}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md text-xs sm:text-sm font-medium cursor-pointer transition-all ${
                    !isPen
                      ? 'bg-[#F97316] text-white shadow-xs'
                      : 'text-[#64748B] hover:text-[#0F172A]'
                  }`}
                >
                  <ShieldOff className="w-4 h-4" />
                  Swallowed as a Pill
                </button>
                <button
                  type="button"
                  aria-pressed={isPen}
                  onClick={() => setMode('pen')}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md text-xs sm:text-sm font-medium cursor-pointer transition-all ${
                    isPen
                      ? 'bg-[#0D9488] text-white shadow-xs'
                      : 'text-[#64748B] hover:text-[#0F172A]'
                  }`}
                >
                  <Syringe className="w-4 h-4" />
                  Micro-Pen Injection
                </button>
              </div>
            </div>

            <div className="mt-6 flex items-start gap-3 p-4 rounded-xl bg-[#FAF9F6] border border-[#E6E3DC]">
              <CalendarClock className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" />
              <p className="text-sm text-[#475569] leading-relaxed">
                <strong className="font-semibold text-[#0F172A]">
                  Typical schedule:
                </strong>{' '}
                Once daily under the skin (thigh or abdomen) using an ultra-fine
                pre-filled pen, usually for up to 24 months.
              </p>
            </div>

            <HabitMicroToggle
              accentHex="#0D9488"
              scienceMode={scienceMode}
              onSchedulePlain="Each quick daily pulse gives your bone-building cells a predictable 1–3 hour nudge—slowly adding fresh collagen and calcium month after month."
              onScheduleScience="Daily subcutaneous pulses (20 μg) sustain a positive anabolic window where osteoblast formation markers (P1NP) exceed resorption markers (CTX)."
              missedPlain="Missing a single day will not undo the bone strength you have built! Take the missed dose later that same day if you remember, or simply continue your usual schedule tomorrow—never take two injections on the same day."
              missedScience="Trabecular remodeling operates on week-to-month timescales, so one omitted pulse has negligible clinical impact. Take within the same day if remembered; never double-dose, as prolonged exposure shifts signaling toward catabolism."
            />
          </div>

          {/* Right Digestive Breakdown SVG */}
          <div className="lg:col-span-7 bg-white border border-[#E6E3DC] shadow-[0_8px_30px_rgba(15,23,42,0.04)] rounded-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-[#E6E3DC] flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-sm font-semibold text-[#0F172A]">
                {isPen
                  ? 'Subcutaneous Micro-Pen — Peptide Arrives Intact'
                  : 'Oral Route — Digested Like Food Protein'}
              </h3>
              <span className={`text-xs font-mono font-semibold ${isPen ? 'text-[#0F766E]' : 'text-[#C2410C]'}`}>
                {isPen ? '~95% bioavailability' : '<1% survives'}
              </span>
            </div>

            <div className="p-5 sm:p-6 bg-[#FAF9F6]/60">
              <svg
                viewBox="0 0 580 250"
                className="w-full h-auto"
                role="img"
                aria-label={
                  isPen
                    ? 'Subcutaneous pen delivers intact Teriparatide peptide directly under the skin into bloodstream capillaries'
                    : 'Swallowed Teriparatide gets sliced apart by stomach acid and digestive enzymes before reaching circulation'
                }
              >
                {!isPen ? (
                  <g>
                    {/* Stomach enzyme chamber */}
                    <rect x="24" y="34" width="248" height="174" rx="18" fill="#FFF7ED" stroke="#FDBA74" strokeWidth="2" />
                    <text x="148" y="62" textAnchor="middle" fontSize="12" fontWeight="600" fill="#9A3412">
                      {scienceMode ? 'Gastric Proteolysis (Pepsin)' : 'Stomach Acid & Enzymes'}
                    </text>

                    {/* Sliced peptide fragments */}
                    <g className="anim-dissolve" style={{ transformOrigin: '148px 132px' }}>
                      <line x1="78" y1="126" x2="108" y2="118" stroke="#0D9488" strokeWidth="6" strokeLinecap="round" />
                      <line x1="126" y1="142" x2="154" y2="132" stroke="#4F46E5" strokeWidth="6" strokeLinecap="round" />
                      <line x1="176" y1="120" x2="206" y2="132" stroke="#0D9488" strokeWidth="6" strokeLinecap="round" />
                      {/* Scissor marks */}
                      <path d="M112,110 L122,138 M122,110 L112,138" stroke="#C2410C" strokeWidth="2.2" />
                      <path d="M160,114 L170,142 M170,114 L160,142" stroke="#C2410C" strokeWidth="2.2" />
                    </g>

                    <text x="148" y="186" textAnchor="middle" fontSize="11" fontWeight="600" fill="#C2410C">
                      Chain chopped into inactive bits
                    </text>

                    <path d="M282,120 L322,120 M315,114 L323,120 L315,126" fill="none" stroke="#CBD5E1" strokeWidth="2.4" strokeLinecap="round" />

                    <rect x="332" y="34" width="224" height="174" rx="18" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2" />
                    <text x="444" y="62" textAnchor="middle" fontSize="12" fontWeight="600" fill="#64748B">
                      Bloodstream
                    </text>
                    <text x="444" y="130" textAnchor="middle" fontSize="12" fill="#94A3B8">
                      No intact hormone left
                    </text>
                    <text x="444" y="186" textAnchor="middle" fontSize="11" fill="#64748B">
                      Cannot signal bone builders
                    </text>
                  </g>
                ) : (
                  <g>
                    {/* Skin layer + Subcutaneous tissue */}
                    <rect x="24" y="88" width="532" height="24" rx="6" fill="#FDE68A" opacity="0.55" />
                    <text x="40" y="104" fontSize="10.5" fontWeight="600" fill="#78350F">
                      Skin surface
                    </text>

                    <rect x="24" y="112" width="532" height="58" rx="6" fill="#F0FDFA" stroke="#5EEAD4" strokeWidth="1.5" />
                    <text x="40" y="145" fontSize="10.5" fontWeight="600" fill="#0F766E">
                      {scienceMode ? 'Subcutaneous tissue' : 'Soft layer under skin'}
                    </text>

                    {/* Ultra-fine micro-pen */}
                    <g transform="translate(278, 22)">
                      <rect x="-12" y="0" width="24" height="56" rx="6" fill="#0F172A" />
                      <rect x="-8" y="20" width="16" height="16" rx="3" fill="#0D9488" />
                      <line x1="0" y1="56" x2="0" y2="108" stroke="#475569" strokeWidth="2.5" strokeLinecap="round" />
                    </g>

                    {/* Intact 34-aa chains drifting into blood */}
                    {[256, 304, 356, 408].map((px, i) => (
                      <g key={i} className="anim-pellet-drop" style={{ animationDelay: `${i * 0.35}s` }}>
                        <path
                          d={`M${px - 10},138 Q${px},128 ${px + 10},138`}
                          fill="none"
                          stroke="#4F46E5"
                          strokeWidth="4"
                          strokeLinecap="round"
                        />
                      </g>
                    ))}

                    {/* Capillary / Bloodstream */}
                    <rect x="24" y="176" width="532" height="44" rx="12" fill="#E0E7FF" stroke="#818CF8" strokeWidth="1.8" />
                    <text x="290" y="203" textAnchor="middle" fontSize="12" fontWeight="600" fill="#3730A3">
                      Bloodstream — Intact PTH(1–34) heads straight to bone cells →
                    </text>
                  </g>
                )}
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
