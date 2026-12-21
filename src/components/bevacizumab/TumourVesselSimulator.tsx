import { useState } from 'react';
import { Circle, AlertTriangle, ShieldCheck } from 'lucide-react';

type VesselState = 'dormant' | 'growth' | 'treated';

const COPY: Record<
  VesselState,
  { tab: string; badge: string; heading: string; plain: string; science: string }
> = {
  dormant: {
    tab: 'Dormant (~1–2 mm)',
    badge: 'No dedicated blood supply',
    heading: 'Tiny cell clusters starve without supply lines',
    plain:
      'Once a tumour grows wider than a pinhead (~1–2 mm), simple diffusion can’t bring enough oxygen to its center. Without new blood pipelines, it stays stuck and dormant.',
    science:
      'Avian/mammalian solid tumours become diffusion-limited at ~1–2 mm³. Central hypoxia stabilizes HIF-1α transcription factors, priming the angiogenic switch.',
  },
  growth: {
    tab: 'Unchecked (VEGF)',
    badge: 'Leaky new vessels sprouting',
    heading: 'Distress flares hijack nearby blood vessels',
    plain:
      'To survive, the tumour broadcasts VEGF messenger flares asking nearby vessels to sprout tangled, leaky detours right into its core—fueling rapid unchecked growth.',
    science:
      'Tumour-secreted VEGF-A activates VEGFR-2 on endothelial cells, driving sprouting angiogenesis, hyperpermeable neovasculature, and metastatic spread.',
  },
  treated: {
    tab: 'With Bevacizumab',
    badge: 'Signals blocked · Vessels calm',
    heading: 'Intercepting the flare cuts off new construction',
    plain:
      'Y-shaped Bevacizumab grabs floating VEGF flares in mid-air. Sprouting stops, existing chaotic vessels shrink and straighten out, and paired chemotherapy reaches the tumour far better.',
    science:
      'Anti-VEGF blockade halts endothelial proliferation, prunes immature vessels, and temporarily normalizes vascular permeability—reducing interstitial fluid pressure.',
  },
};

export function TumourVesselSimulator({ scienceMode }: { scienceMode: boolean }) {
  const [state, setState] = useState<VesselState>('growth');
  const info = COPY[state];

  return (
    <section
      id="beva-problem"
      className="py-20 sm:py-24 border-b border-[#E6E3DC]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-[#C2410C] mb-3">
            01. What It Treats
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#0F172A]">
            Every growing tumour needs to build its own highways
          </h2>
          <p className="mt-4 text-base text-[#475569] leading-relaxed">
            Used across metastatic colorectal, lung, kidney, ovarian cancers,
            glioblastoma—and in micro-doses for Wet AMD eye disease—Bevacizumab
            targets <strong className="text-[#0F172A]">angiogenesis</strong>:
            abnormal new blood vessel growth.
          </p>
        </div>

        <div className="mt-10 grid lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 bg-white border border-[#E6E3DC] shadow-[0_8px_30px_rgba(15,23,42,0.04)] rounded-2xl overflow-hidden flex flex-col">
            <div className="px-4 sm:px-5 py-3.5 border-b border-[#E6E3DC] flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex flex-wrap p-1 rounded-lg bg-[#F3F2EE] gap-0.5">
                <button
                  type="button"
                  onClick={() => setState('dormant')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer ${
                    state === 'dormant' ? 'bg-white text-[#0F172A] shadow-xs' : 'text-[#64748B]'
                  }`}
                >
                  <Circle className="w-3.5 h-3.5" />
                  Dormant
                </button>
                <button
                  type="button"
                  onClick={() => setState('growth')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer ${
                    state === 'growth' ? 'bg-white text-[#C2410C] shadow-xs' : 'text-[#64748B]'
                  }`}
                >
                  <AlertTriangle className="w-3.5 h-3.5" />
                  Unchecked Growth
                </button>
                <button
                  type="button"
                  onClick={() => setState('treated')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer ${
                    state === 'treated' ? 'bg-[#4F46E5] text-white shadow-xs' : 'text-[#64748B]'
                  }`}
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  With Bevacizumab
                </button>
              </div>
              <span className="text-xs font-medium text-[#64748B]">{info.badge}</span>
            </div>

            <div className="p-6 bg-[#FAF9F6]/60 flex-1 flex items-center justify-center">
              <svg viewBox="0 0 540 280" className="w-full h-auto" role="img" aria-label={`Tumour blood supply simulation showing ${info.tab}`}>
                {/* Main Healthy Blood Vessel along bottom */}
                <rect x="24" y="216" width="492" height="32" rx="16" fill="#E0E7FF" stroke="#4F46E5" strokeWidth="2.4" />
                <text x="270" y="236" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#3730A3">
                  Normal Blood Vessel
                </text>

                {/* Sprouting Leaky Tumour Vessels in Growth mode */}
                {state === 'growth' && (
                  <g fill="none" stroke="#F97316" strokeLinecap="round" className="transition-all duration-500">
                    <path d="M190,216 C188,166 226,154 246,120" strokeWidth="8" />
                    <path d="M272,216 C286,172 266,148 278,118" strokeWidth="7" />
                    <path d="M350,216 C352,164 318,150 300,118" strokeWidth="8" />
                    <path d="M222,172 L248,152" strokeWidth="4" strokeDasharray="4 4" />
                  </g>
                )}

                {/* Normalised / Shrinking Vessel in Treated mode */}
                {state === 'treated' && (
                  <g fill="none" stroke="#0D9488" strokeLinecap="round">
                    <path d="M270,216 L270,136" strokeWidth="4.5" strokeDasharray="6 6" />
                  </g>
                )}

                {/* VEGF distress signals floating down in Growth mode */}
                {state === 'growth' &&
                  [
                    [200, 148],
                    [240, 174],
                    [310, 166],
                    [340, 142],
                  ].map(([vx, vy], i) => (
                    <g key={i} className="anim-pellet-drop" style={{ animationDelay: `${i * 0.4}s` }}>
                      <circle cx={vx} cy={vy} r="7" fill="#F97316" />
                    </g>
                  ))}

                {/* Bevacizumab Y-shaped interceptors in Treated mode */}
                {state === 'treated' &&
                  [
                    [196, 166],
                    [342, 166],
                    [270, 172],
                  ].map(([bx, by], i) => (
                    <g key={i} transform={`translate(${bx}, ${by})`} className="anim-float-slow" style={{ animationDelay: `${i * 0.4}s` }}>
                      <path d="M0,10 L0,0 M0,0 L-8,-8 M0,0 L8,-8" fill="none" stroke="#4F46E5" strokeWidth="4" strokeLinecap="round" />
                      <circle cx="0" cy="-10" r="4" fill="#F97316" />
                    </g>
                  ))}

                {/* Tumour Cluster */}
                <g transform="translate(270, 92)">
                  <ellipse
                    cx="0"
                    cy="0"
                    rx={state === 'growth' ? 76 : state === 'treated' ? 48 : 28}
                    ry={state === 'growth' ? 48 : state === 'treated' ? 32 : 20}
                    fill={state === 'growth' ? '#FFF7ED' : '#F1F5F9'}
                    stroke={state === 'growth' ? '#EA580C' : state === 'treated' ? '#0D9488' : '#64748B'}
                    strokeWidth="2.5"
                    className="transition-all duration-500"
                  />
                  <text y="2" textAnchor="middle" dominantBaseline="central" fontSize="11.5" fontWeight="600" fill="#0F172A">
                    {state === 'growth' ? 'Rapidly Fed Tumour' : state === 'treated' ? 'Growth Stalled' : '1–2 mm Cluster'}
                  </text>
                </g>
              </svg>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="bg-white border border-[#E6E3DC] shadow-[0_8px_30px_rgba(15,23,42,0.04)] rounded-2xl p-6 sm:p-7">
              <p className="text-xs font-medium text-[#C2410C] mb-2">{info.tab}</p>
              <h3 className="font-display text-xl font-bold text-[#0F172A]">{info.heading}</h3>
              <p className="mt-3 text-sm text-[#475569] leading-relaxed">
                {scienceMode ? info.science : info.plain}
              </p>

              <div className="mt-6 pt-5 border-t border-[#E6E3DC]">
                <h4 className="font-display text-sm font-semibold text-[#0F172A]">
                  Also used in Eye Care (Wet AMD)
                </h4>
                <p className="mt-1.5 text-sm text-[#475569] leading-relaxed">
                  In Wet Age-Related Macular Degeneration, fragile leaky blood
                  vessels sprout behind the retina and blur vision. Specialists
                  use a tiny micro-dose directly in the eye to quiet those
                  signals.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
