import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Play, Pause, RotateCcw } from 'lucide-react';

const STEPS = [
  {
    step: 1,
    short: 'Pulse',
    titlePlain: 'The Once-Daily Pulse',
    titleScience: 'Transient Pharmacokinetic Spike (1–3 hrs)',
    metaphor: 'A brief pep talk—not a non-stop siren',
    bodyPlain:
      'A tiny injection creates a short 1-to-3-hour wave of Teriparatide in your bloodstream before your body clears it naturally. That brief pulse is the secret to building bone instead of breaking it down.',
    bodyScience:
      'Subcutaneous dosing (20 μg) peaks at ~30 minutes and clears with a t½ of ~1 hour, keeping elevated serum exposure brief enough to selectively trigger anabolic pathways.',
    boneGain: 15,
  },
  {
    step: 2,
    short: 'Wake',
    titlePlain: 'Waking the Builders',
    titleScience: 'PTH1R Activation on Osteoblasts',
    metaphor: 'Plugging the key into sleepy construction crews',
    bodyPlain:
      'Teriparatide snaps into docking ports on bone-forming cells (osteoblasts), waking them up and telling them to stay active longer and recruit backup builders.',
    bodyScience:
      'PTH(1–34) binds PTH1R on osteoblast lineage cells and osteocytes, suppressing sclerostin and activating Wnt/β-catenin & Runx2 differentiation signals.',
    boneGain: 40,
  },
  {
    step: 3,
    short: 'Build',
    titlePlain: 'Laying New Bone Matrix',
    titleScience: 'Collagen & Mineral Deposition Outpaces Resorption',
    metaphor: 'Builders laying bricks faster than demo clears old ones',
    bodyPlain:
      'Energised builder cells multiply rapidly and coat the honeycomb walls with fresh collagen framework packed with calcium—outpacing the demolition crew.',
    bodyScience:
      'Within weeks, bone formation markers (P1NP) surge well ahead of resorption markers (CTX), creating the positive “anabolic window” for net bone accrual.',
    boneGain: 72,
  },
  {
    step: 4,
    short: 'Strengthen',
    titlePlain: 'Stronger Architecture',
    titleScience: 'Increased Trabecular Mass & Connectivity',
    metaphor: 'Micro-cracks patched and bridges reinforced',
    bodyPlain:
      'Repeated month after month, those brief daily pulses repair tiny micro-cracks, thicken weakened bone struts, and cut fracture risk across the spine and skeleton.',
    bodyScience:
      'Over 18–24 months of therapy, trabecular thickness, cortical volume, and spine BMD improve markedly, reducing vertebral and non-vertebral fragility fractures.',
    boneGain: 95,
  },
];

export function BoneCrewMechanism({ scienceMode }: { scienceMode: boolean }) {
  const [activeStep, setActiveStep] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);

  const current = STEPS[activeStep - 1];

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setActiveStep((prev) => {
        if (prev >= STEPS.length) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  return (
    <section
      id="teri-mechanism"
      className="py-20 sm:py-24 border-b border-[#E6E3DC]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-[#0F766E] mb-3">
            03. Mechanism of Action
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#0F172A]">
            The 4-stage “bone crew” simulator
          </h2>
          <p className="mt-4 text-base text-[#475569] leading-relaxed">
            Step through how a brief daily signal wakes dormant builder cells
            and restores living bone architecture.
          </p>
        </div>

        <div className="mt-10 bg-white border border-[#E6E3DC] shadow-[0_8px_30px_rgba(15,23,42,0.04)] rounded-2xl overflow-hidden">
          {/* Top Tabs + Playback */}
          <div className="border-b border-[#E6E3DC] px-4 sm:px-6 pt-2 flex flex-wrap items-end justify-between gap-4 bg-[#FAF9F6]/70">
            <div className="flex items-center gap-1 sm:gap-2 overflow-x-auto max-w-full">
              {STEPS.map((s) => {
                const sel = s.step === activeStep;
                return (
                  <button
                    key={s.step}
                    type="button"
                    onClick={() => {
                      setIsPlaying(false);
                      setActiveStep(s.step);
                    }}
                    className={`relative px-3 sm:px-4 py-3 text-xs sm:text-sm font-medium whitespace-nowrap cursor-pointer transition-colors ${
                      sel ? 'text-[#0F766E]' : 'text-[#64748B] hover:text-[#0F172A]'
                    }`}
                  >
                    <span className="font-mono mr-1.5 opacity-80">0{s.step}</span>
                    {s.short}
                    <span
                      className={`absolute bottom-0 left-0 right-0 h-[2.5px] rounded-t-full bg-[#0D9488] transition-opacity ${
                        sel ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2 pb-2.5">
              <button
                type="button"
                onClick={() => {
                  if (isPlaying) {
                    setIsPlaying(false);
                  } else {
                    if (activeStep === STEPS.length) setActiveStep(1);
                    setIsPlaying(true);
                  }
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-[#0F172A] hover:bg-[#0D9488] text-white cursor-pointer transition-colors"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                {isPlaying ? 'Pause' : activeStep === 4 ? 'Replay' : 'Play'}
              </button>
              <button
                type="button"
                aria-label="Reset bone crew simulator"
                onClick={() => {
                  setIsPlaying(false);
                  setActiveStep(1);
                }}
                className="w-8 h-8 rounded-lg border border-[#E6E3DC] bg-white hover:bg-[#F3F2EE] flex items-center justify-center text-[#475569] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="grid lg:grid-cols-12 items-stretch">
            {/* Animated Bone Surface SVG */}
            <div className="lg:col-span-7 xl:col-span-8 p-4 sm:p-6 bg-[#FAF9F6]/50 border-b lg:border-b-0 lg:border-r border-[#E6E3DC] flex items-center justify-center">
              <svg
                viewBox="0 0 640 340"
                className="w-full h-auto max-w-[660px]"
                role="img"
                aria-label={`Stage ${current.step}: ${scienceMode ? current.titleScience : current.titlePlain}`}
              >
                {/* Bloodstream top band */}
                <rect x="16" y="16" width="608" height="72" rx="14" fill="#EEF2FF" stroke="#C7D2FE" strokeWidth="1.5" />
                <text x="34" y="38" fontSize="11.5" fontWeight="600" fill="#3730A3">
                  Bloodstream
                </text>
                <text x="606" y="38" textAnchor="end" fontSize="10.5" className="font-mono" fill="#4F46E5">
                  {activeStep === 1 ? 'Brief 1–3 hr pulse active' : 'Hormone pulse clears quickly'}
                </text>

                {/* Peptide pulses in bloodstream */}
                {(activeStep === 1 || activeStep === 2) &&
                  [160, 290, 420, 520].map((px, i) => (
                    <g key={i} className="anim-float-slow" style={{ animationDelay: `${i * 0.35}s` }}>
                      <path
                        d={`M${px - 16},64 Q${px},50 ${px + 16},64`}
                        fill="none"
                        stroke="#4F46E5"
                        strokeWidth="5"
                        strokeLinecap="round"
                      />
                    </g>
                  ))}

                {/* Bone Matrix Base Slab */}
                <rect
                  x="16"
                  y={activeStep === 4 ? 196 : activeStep === 3 ? 214 : 236}
                  width="608"
                  height={activeStep === 4 ? 128 : activeStep === 3 ? 110 : 88}
                  rx="14"
                  fill={activeStep >= 3 ? '#CCFBF1' : '#F3F2EE'}
                  stroke={activeStep >= 3 ? '#0D9488' : '#CBD5E1'}
                  strokeWidth="2"
                  className="transition-all duration-500"
                />
                <text x="34" y="302" fontSize="12" fontWeight="600" fill="#0F172A">
                  {scienceMode ? 'Trabecular Bone Matrix' : 'Bone Surface (Honeycomb Strut)'}
                </text>
                <text x="606" y="302" textAnchor="end" fontSize="11" className="font-mono" fill="#0F766E">
                  {activeStep === 4
                    ? 'Thickened & reinforced'
                    : activeStep === 3
                      ? 'Fresh collagen + calcium added'
                      : 'Waiting for builder signal'}
                </text>

                {/* Osteoblast Builder Cells */}
                {[145, 295, 445].map((cx, i) => {
                  const awake = activeStep >= 2;
                  return (
                    <g key={cx}>
                      {/* Receptor socket on top of cell */}
                      <path
                        d={`M${cx - 10},${awake ? 158 : 178} L${cx - 10},${awake ? 148 : 168} L${cx + 10},${awake ? 148 : 168} L${cx + 10},${awake ? 158 : 178}`}
                        fill="none"
                        stroke={awake ? '#4F46E5' : '#94A3B8'}
                        strokeWidth="2.5"
                      />
                      {/* Docked Teriparatide ligand on stage 2 */}
                      {activeStep === 2 && (
                        <path
                          d={`M${cx - 14},140 Q${cx},126 ${cx + 14},140`}
                          fill="none"
                          stroke="#4F46E5"
                          strokeWidth="5"
                          strokeLinecap="round"
                        />
                      )}
                      {/* Builder Cell Body */}
                      <rect
                        x={cx - 48}
                        y={awake ? 158 : 178}
                        width="96"
                        height="44"
                        rx="22"
                        fill={awake ? '#0D9488' : '#E2E8F0'}
                        stroke={awake ? '#0F766E' : '#94A3B8'}
                        strokeWidth="2"
                        className="transition-all duration-500"
                      />
                      <text
                        x={cx}
                        y={awake ? 180 : 200}
                        textAnchor="middle"
                        dominantBaseline="central"
                        fontSize="10.5"
                        fontWeight="600"
                        fill={awake ? '#FFFFFF' : '#475569'}
                      >
                        {scienceMode ? 'Osteoblast' : 'Builder Cell'}
                      </text>

                      {/* Mineral bricks dropping in Stage 3 */}
                      {activeStep === 3 && (
                        <g className="anim-pellet-drop" style={{ animationDelay: `${i * 0.3}s` }}>
                          <rect x={cx - 18} y="210" width="14" height="10" rx="3" fill="#4F46E5" />
                          <rect x={cx + 4} y="214" width="14" height="10" rx="3" fill="#0F766E" />
                        </g>
                      )}
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Right Control Deck */}
            <div className="lg:col-span-5 xl:col-span-4 p-6 sm:p-7 flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-xs font-medium text-[#0F766E]">
                    Stage {current.step} of {STEPS.length}
                  </span>
                  <div className="flex gap-1.5">
                    {STEPS.map((s) => (
                      <button
                        key={s.step}
                        type="button"
                        onClick={() => {
                          setIsPlaying(false);
                          setActiveStep(s.step);
                        }}
                        className={`h-2 rounded-full transition-all cursor-pointer ${
                          s.step === activeStep
                            ? 'w-5 bg-[#0D9488]'
                            : s.step < activeStep
                              ? 'w-2 bg-[#4F46E5]'
                              : 'w-2 bg-[#E2E8F0]'
                        }`}
                      />
                    ))}
                  </div>
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0F172A]">
                  {scienceMode ? current.titleScience : current.titlePlain}
                </h3>
                <p className="text-sm font-medium text-[#64748B] mt-1 italic">
                  “{current.metaphor}”
                </p>
                <p className="text-sm text-[#334155] leading-relaxed mt-4">
                  {scienceMode ? current.bodyScience : current.bodyPlain}
                </p>
              </div>

              <div>
                <div className="pt-4 border-t border-[#E6E3DC]">
                  <div className="flex items-baseline justify-between mb-2">
                    <span className="text-xs font-medium text-[#64748B]">
                      Net bone-building momentum
                    </span>
                    <span className="font-mono text-sm font-semibold text-[#0F766E] tabular-nums">
                      {current.boneGain}%
                    </span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-[#F3F2EE] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#0D9488] transition-all duration-500"
                      style={{ width: `${current.boneGain}%` }}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 mt-5">
                  <button
                    type="button"
                    disabled={activeStep === 1}
                    onClick={() => {
                      setIsPlaying(false);
                      setActiveStep((p) => Math.max(1, p - 1));
                    }}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg border border-[#E6E3DC] bg-white text-sm font-medium text-[#0F172A] hover:bg-[#F3F2EE] disabled:opacity-40 cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    Back
                  </button>
                  <button
                    type="button"
                    disabled={activeStep === STEPS.length}
                    onClick={() => {
                      setIsPlaying(false);
                      setActiveStep((p) => Math.min(STEPS.length, p + 1));
                    }}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#0D9488] hover:bg-[#0F766E] text-sm font-medium text-white disabled:opacity-40 cursor-pointer"
                  >
                    Next
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
