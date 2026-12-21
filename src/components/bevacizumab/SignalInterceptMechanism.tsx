import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Play, Pause, RotateCcw } from 'lucide-react';

const STEPS = [
  {
    step: 1,
    short: 'Flare',
    titlePlain: 'The Tumour’s Distress Flare',
    titleScience: 'Hypoxia Drives VEGF-A Secretion',
    metaphor: 'Sending up orange signal rockets for new roads',
    bodyPlain:
      'Running low on oxygen, the growing tumour pumps out protein messengers called VEGF-A asking nearby blood vessels to build brand-new supply pipelines straight toward it.',
    bodyScience:
      'Central hypoxia stabilizes HIF-1α, upregulating VEGFA transcription and secreting soluble VEGF-A dimers into the surrounding stroma.',
    blockedPct: 0,
  },
  {
    step: 2,
    short: 'Intercept',
    titlePlain: 'The Mid-Air Intercept',
    titleScience: 'High-Affinity Binding to Circulating VEGF-A',
    metaphor: 'Molecular handcuffs snapping shut on every flare',
    bodyPlain:
      'Millions of Y-shaped Bevacizumab antibodies patrol the bloodstream and grab floating VEGF-A messengers with both claw tips—before those flares ever arrive at a vessel wall.',
    bodyScience:
      'Bevacizumab Fab CDR loops bind VEGF-A (Kd ~58 pM), forming soluble immune complexes that sequester free ligand in plasma and interstitial space.',
    blockedPct: 68,
  },
  {
    step: 3,
    short: 'Block',
    titlePlain: 'Blocking the Dock',
    titleScience: 'Steric Prevention of VEGFR-2 Activation',
    metaphor: 'Occupied keys that can no longer open the door',
    bodyPlain:
      'Because Bevacizumab wraps around the exact spots VEGF-A uses to dock, the messenger can no longer plug into receptors on nearby blood vessel walls. The “build here” switch stays off.',
    bodyScience:
      'Steric hindrance prevents VEGF-A from dimerizing and phosphorylating VEGFR-2 tyrosine kinases on vascular endothelial cells.',
    blockedPct: 92,
  },
  {
    step: 4,
    short: 'Normalise',
    titlePlain: 'Supply Cut & Vessel Normalisation',
    titleScience: 'Angiogenesis Arrest & Vascular Normalization',
    metaphor: 'Starving construction while smoothing chemo delivery',
    bodyPlain:
      'New sprouting stops cold, leaky chaotic vessels straighten out, and paired chemotherapy drugs actually reach deep into the tumour far more efficiently—slowing growth down.',
    bodyScience:
      'Anti-VEGF therapy inhibits endothelial sprouting, prunes immature vessels, lowers interstitial fluid pressure, and enhances perfusion of co-administered cytotoxic chemotherapy.',
    blockedPct: 96,
  },
];

export function SignalInterceptMechanism({ scienceMode }: { scienceMode: boolean }) {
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
      id="beva-mechanism"
      className="py-20 sm:py-24 border-b border-[#E6E3DC]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-[#C2410C] mb-3">
            03. Mechanism of Action
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#0F172A]">
            The 4-stage signal interception simulator
          </h2>
          <p className="mt-4 text-base text-[#475569] leading-relaxed">
            Watch how Bevacizumab intercepts VEGF-A messengers before they ever
            reach the blood vessel receptors.
          </p>
        </div>

        <div className="mt-10 bg-white border border-[#E6E3DC] shadow-[0_8px_30px_rgba(15,23,42,0.04)] rounded-2xl overflow-hidden">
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
                      sel ? 'text-[#C2410C]' : 'text-[#64748B] hover:text-[#0F172A]'
                    }`}
                  >
                    <span className="font-mono mr-1.5 opacity-80">0{s.step}</span>
                    {s.short}
                    <span
                      className={`absolute bottom-0 left-0 right-0 h-[2.5px] rounded-t-full bg-[#F97316] transition-opacity ${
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
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-[#0F172A] hover:bg-[#F97316] text-white cursor-pointer"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                {isPlaying ? 'Pause' : activeStep === 4 ? 'Replay' : 'Play'}
              </button>
              <button
                type="button"
                aria-label="Reset interception simulator"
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
            <div className="lg:col-span-7 xl:col-span-8 p-4 sm:p-6 bg-[#FAF9F6]/50 border-b lg:border-b-0 lg:border-r border-[#E6E3DC] flex items-center justify-center">
              <svg viewBox="0 0 640 340" className="w-full h-auto max-w-[660px]" role="img" aria-label={`Stage ${current.step}: ${scienceMode ? current.titleScience : current.titlePlain}`}>
                {/* TOP: HYPOXIC TUMOUR */}
                <rect x="16" y="16" width="608" height="78" rx="14" fill={activeStep === 4 ? '#F1F5F9' : '#FFF7ED'} stroke={activeStep === 4 ? '#94A3B8' : '#FDBA74'} strokeWidth="2" />
                <text x="34" y="46" fontSize="12" fontWeight="600" fill={activeStep === 4 ? '#334155' : '#9A3412'}>
                  {scienceMode ? 'Hypoxic Tumour Tissue' : 'Oxygen-Starved Tumour'}
                </text>
                <text x="606" y="46" textAnchor="end" fontSize="11" className="font-mono" fill={activeStep === 4 ? '#0F766E' : '#C2410C'}>
                  {activeStep === 4 ? 'Supply lines slowed' : 'Broadcasting VEGF-A flares'}
                </text>

                {/* BOTTOM: BLOOD VESSEL WALL WITH VEGFR RECEPTORS */}
                <rect x="16" y="246" width="608" height="78" rx="14" fill="#E0E7FF" stroke="#4F46E5" strokeWidth="2" />
                <text x="34" y="294" fontSize="12" fontWeight="600" fill="#3730A3">
                  {scienceMode ? 'Endothelial Blood Vessel Wall' : 'Nearby Blood Vessel Wall'}
                </text>

                {/* 3 VEGFR-2 Receptors */}
                {[180, 320, 460].map((rx) => (
                  <g key={rx}>
                    <path
                      d={`M${rx - 14},246 L${rx - 14},230 L${rx + 14},230 L${rx + 14},246`}
                      fill="none"
                      stroke={activeStep === 1 ? '#F97316' : '#0D9488'}
                      strokeWidth="3.5"
                    />
                    <text x={rx} y="266" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#475569" className="font-mono">
                      {scienceMode ? 'VEGFR-2' : 'Dock'}
                    </text>
                  </g>
                ))}

                {/* STAGE 1: Unblocked VEGF flares dropping toward receptors */}
                {activeStep === 1 &&
                  [180, 320, 460].map((vx, i) => (
                    <g key={vx} className="anim-pellet-drop" style={{ animationDelay: `${i * 0.4}s` }}>
                      <circle cx={vx} cy="150" r="13" fill="#F97316" />
                      <text x={vx} y="150.5" textAnchor="middle" dominantBaseline="central" fontSize="8" fontWeight="700" fill="#FFFFFF" className="font-mono">
                        VEGF
                      </text>
                    </g>
                  ))}

                {/* STAGE 2 & 3: Y-shaped Bevacizumab grabbing VEGF mid-air */}
                {(activeStep === 2 || activeStep === 3) &&
                  [180, 320, 460].map((bx, i) => (
                    <g key={bx} transform={`translate(${bx}, ${activeStep === 3 ? 176 : 156})`} className="anim-float-slow" style={{ animationDelay: `${i * 0.35}s` }}>
                      <path d="M0,26 L0,4 M0,4 L-18,-14 M0,4 L18,-14" fill="none" stroke="#4F46E5" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
                      <circle cx="-18" cy="-18" r="10" fill="#F97316" stroke="#FFFFFF" strokeWidth="2" />
                      <circle cx="18" cy="-18" r="10" fill="#F97316" stroke="#FFFFFF" strokeWidth="2" />
                      {activeStep === 3 && (
                        <text y="46" textAnchor="middle" fontSize="10" fontWeight="600" fill="#0F766E">
                          Dock stays empty
                        </text>
                      )}
                    </g>
                  ))}

                {/* STAGE 4: Calm vessel normalization & chemo arrows */}
                {activeStep === 4 && (
                  <g>
                    <rect x="88" y="138" width="464" height="58" rx="14" fill="#CCFBF1" stroke="#0D9488" strokeWidth="2" />
                    <text x="320" y="164" textAnchor="middle" fontSize="13" fontWeight="600" fill="#0F766E">
                      Chaotic sprouting halted · Vessels calmed & normalised
                    </text>
                    <text x="320" y="182" textAnchor="middle" fontSize="11" fill="#334155">
                      Paired chemotherapy now penetrates the tumour more effectively
                    </text>
                  </g>
                )}
              </svg>
            </div>

            <div className="lg:col-span-5 xl:col-span-4 p-6 sm:p-7 flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-xs font-medium text-[#C2410C]">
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
                            ? 'w-5 bg-[#F97316]'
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
                      VEGF-A signal intercepted
                    </span>
                    <span className="font-mono text-sm font-semibold text-[#4F46E5] tabular-nums">
                      {current.blockedPct}%
                    </span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-[#F3F2EE] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#4F46E5] transition-all duration-500"
                      style={{ width: `${current.blockedPct}%` }}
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
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#0F172A] hover:bg-[#F97316] text-sm font-medium text-white disabled:opacity-40 cursor-pointer"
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
