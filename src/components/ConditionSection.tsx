import { useState } from 'react';
import { CheckCircle2, AlertTriangle, ShieldCheck } from 'lucide-react';

type StomachMode = 'healthy' | 'reflux' | 'treated';

interface ConditionSectionProps {
  scienceMode: boolean;
}

const STATE_COPY: Record<
  StomachMode,
  {
    tab: string;
    badge: string;
    heading: string;
    plainBody: string;
    scienceBody: string;
    phLabel: string;
    valvePlain: string;
    valveScience: string;
    pipeNote: string;
  }
> = {
  healthy: {
    tab: 'Healthy Digestion',
    badge: 'Valve closed · Acid contained',
    heading: 'Acid stays right where it belongs',
    plainBody:
      'Your stomach is built like a heavy-duty blender filled with strong acid (pH 1.5–3.5) to break down lunch. A thick mucus shield protects the walls, and a muscular one-way door keeps acid locked down after you swallow.',
    scienceBody:
      'Gastric juice (pH 1.5–3.5) activates pepsin for protein digestion. The mucosal bicarbonate barrier protects epithelial tissue while the lower oesophageal sphincter (LES) maintains tonic closure.',
    phLabel: 'HCl · pH 1.5–3.5',
    valvePlain: 'Sealed tight after swallowing',
    valveScience: 'LES tonic closure intact',
    pipeNote: 'Delicate lining · pH ~7.0',
  },
  reflux: {
    tab: 'Acid Reflux (GERD)',
    badge: 'Valve relaxed · Acid splashing up',
    heading: 'A leaky one-way door causes the burn',
    plainBody:
      'When that muscular door relaxes at the wrong moment—or acid pressure builds—harsh fluid splashes up into the food pipe, which has no mucus armor. The result is that sharp burning feeling known as heartburn.',
    scienceBody:
      'Transient LES relaxations or reduced sphincter tone allow acidic chyme (pH < 4) to contact unprotected stratified squamous oesophageal mucosa, triggering nociceptor pain and inflammation (oesophagitis).',
    phLabel: 'Reflux · pH ~1.8',
    valvePlain: 'Weak or relaxed — leaks upward',
    valveScience: 'Transient LES relaxation',
    pipeNote: 'No mucus shield — burning pain',
  },
  treated: {
    tab: 'With Omeprazole',
    badge: 'Acid dialed down · Tissue healing',
    heading: 'Turning down the acid gives tissue room to heal',
    plainBody:
      'Omeprazole (shown in indigo) travels quietly to the stomach wall and switches off most of the acid-making pumps. With acid volume dramatically lower and far gentler, inflammation cools down and sore lining repairs itself.',
    scienceBody:
      'Omeprazole irreversibly inhibits H⁺/K⁺ ATPase in parietal cells, reducing gastric acid secretion by up to 90% and raising intragastric pH above 4—creating the optimal window for oesophageal and ulcer mucosal healing.',
    phLabel: 'Gentler · pH ~4.5+',
    valvePlain: 'Less harsh splash · Calm wall',
    valveScience: 'Acid load cut up to 90%',
    pipeNote: 'Inflammation cooling · Healing',
  },
};

export function ConditionSection({ scienceMode }: ConditionSectionProps) {
  const [mode, setMode] = useState<StomachMode>('reflux');
  const info = STATE_COPY[mode];
  const isReflux = mode === 'reflux';
  const isTreated = mode === 'treated';

  return (
    <section
      id="problem"
      className="py-20 sm:py-24 border-b border-[#E6E3DC]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Heading */}
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-[#0F766E] mb-3">
            01. What It Treats
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#0F172A]">
            Strong acid belongs in your stomach—not upstairs
          </h2>
          <p className="mt-4 text-base text-[#475569] leading-relaxed">
            Your stomach needs strong acid (pH 1.5–3.5) to digest food,
            shielded by a thick mucus blanket. Trouble starts when acid splashes
            upward into the unprotected food pipe or wears down the stomach wall.
          </p>
        </div>

        <div className="mt-12 grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: 3-State Anatomy SVG Card */}
          <div className="lg:col-span-7 bg-white border border-[#E6E3DC] shadow-[0_8px_30px_rgba(15,23,42,0.04)] rounded-2xl overflow-hidden flex flex-col">
            {/* 3-State Tabs */}
            <div className="px-4 sm:px-5 py-3.5 border-b border-[#E6E3DC] flex flex-wrap items-center justify-between gap-3">
              <div
                role="tablist"
                aria-label="Compare healthy digestion, acid reflux, and Omeprazole treatment"
                className="inline-flex flex-wrap p-1 rounded-lg bg-[#F3F2EE] gap-0.5"
              >
                <button
                  role="tab"
                  type="button"
                  aria-selected={mode === 'healthy'}
                  onClick={() => setMode('healthy')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0D9488] ${
                    mode === 'healthy'
                      ? 'bg-white text-[#0F766E] shadow-xs'
                      : 'text-[#64748B] hover:text-[#0F172A]'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  Healthy
                </button>
                <button
                  role="tab"
                  type="button"
                  aria-selected={mode === 'reflux'}
                  onClick={() => setMode('reflux')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F97316] ${
                    mode === 'reflux'
                      ? 'bg-white text-[#C2410C] shadow-xs'
                      : 'text-[#64748B] hover:text-[#0F172A]'
                  }`}
                >
                  <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                  Acid Reflux
                </button>
                <button
                  role="tab"
                  type="button"
                  aria-selected={mode === 'treated'}
                  onClick={() => setMode('treated')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-[#4F46E5] ${
                    mode === 'treated'
                      ? 'bg-[#4F46E5] text-white shadow-xs'
                      : 'text-[#64748B] hover:text-[#0F172A]'
                  }`}
                >
                  <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                  With Omeprazole
                </button>
              </div>

              <span
                className={`text-xs font-medium whitespace-nowrap ${
                  isReflux
                    ? 'text-[#C2410C]'
                    : isTreated
                      ? 'text-[#4F46E5]'
                      : 'text-[#0F766E]'
                }`}
              >
                {info.badge}
              </span>
            </div>

            {/* Animated SVG Diagram */}
            <div className="p-4 sm:p-6 bg-[#FAF9F6]/60 flex-1 flex items-center justify-center">
              <svg
                viewBox="0 0 540 340"
                className="w-full h-auto max-w-[540px]"
                role="img"
                aria-label={`Stomach anatomy diagram showing ${info.tab}: ${info.badge}`}
              >
                <defs>
                  <linearGradient id="acid-grad-v2" x1="0" y1="0" x2="0" y2="1">
                    <stop
                      offset="0%"
                      stopColor={isTreated ? '#5EEAD4' : '#FB923C'}
                      stopOpacity={isTreated ? '0.6' : '0.88'}
                    />
                    <stop
                      offset="100%"
                      stopColor={isTreated ? '#0D9488' : '#EA580C'}
                      stopOpacity={isTreated ? '0.72' : '0.96'}
                    />
                  </linearGradient>
                  <linearGradient id="irritate-grad-v2" x1="0" y1="1" x2="0" y2="0">
                    <stop offset="0%" stopColor="#F97316" stopOpacity="0.34" />
                    <stop offset="100%" stopColor="#F97316" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient id="calm-heal-grad" x1="0" y1="1" x2="0" y2="0">
                    <stop offset="0%" stopColor="#0D9488" stopOpacity="0.2" />
                    <stop offset="100%" stopColor="#0D9488" stopOpacity="0" />
                  </linearGradient>
                </defs>

                {/* Diaphragm dashed guide */}
                <line
                  x1="60"
                  y1="142"
                  x2="395"
                  y2="142"
                  stroke="#CBD5E1"
                  strokeWidth="1.2"
                  strokeDasharray="5 5"
                />
                <text x="62" y="134" fontSize="11" fill="#64748B">
                  Diaphragm
                </text>

                {/* Digestive Tract Outline */}
                <path
                  d="M214,22 L254,22 L254,134 C298,142 326,174 334,200 C344,208 362,210 388,212 L388,248 C362,246 346,248 336,262 C320,298 278,318 224,318 C164,318 122,282 124,232 C126,178 168,142 214,134 Z"
                  fill="#FFFFFF"
                  stroke={isTreated ? '#0F766E' : '#334155'}
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                  className="transition-colors duration-300"
                />

                {/* Protective inner mucus lining */}
                <path
                  d="M219,144 C174,150 134,183 134,232 C134,278 172,308 224,308 C274,308 310,284 326,248"
                  fill="none"
                  stroke="#0D9488"
                  strokeWidth={isTreated ? '6' : '4.5'}
                  strokeLinecap="round"
                  opacity={isTreated ? '0.58' : '0.38'}
                  className="transition-all duration-300"
                />

                {/* Oesophagus glow (coral for reflux, calm teal for treated) */}
                <rect
                  x="216"
                  y="32"
                  width="36"
                  height="112"
                  rx="4"
                  fill={isTreated ? 'url(#calm-heal-grad)' : 'url(#irritate-grad-v2)'}
                  opacity={isReflux || isTreated ? 1 : 0}
                  className="transition-opacity duration-300"
                />

                {/* Fluid Pool inside Stomach */}
                <g>
                  <path
                    d={
                      isReflux
                        ? 'M127,224 Q178,212 234,224 T329,222 C324,280 282,314 224,314 C166,314 126,280 127,224 Z'
                        : isTreated
                          ? 'M140,276 Q184,272 228,276 T306,276 C296,302 266,314 224,314 C180,314 150,302 140,276 Z'
                          : 'M131,246 Q180,238 232,246 T321,246 C312,288 274,314 224,314 C172,314 134,286 131,246 Z'
                    }
                    fill="url(#acid-grad-v2)"
                    className="transition-all duration-500 ease-out"
                  />

                  <path
                    d={
                      isReflux
                        ? 'M134,225 Q182,214 232,225 T322,223'
                        : isTreated
                          ? 'M148,277 Q186,273 228,277 T300,277'
                          : 'M138,247 Q184,239 232,247 T316,247'
                    }
                    fill="none"
                    stroke={isTreated ? '#CCFBF1' : '#FED7AA'}
                    strokeWidth="2"
                    strokeLinecap="round"
                    className="anim-wave-shift"
                  />

                  {/* Acid bubbles (hidden or calm in treated mode) */}
                  {!isTreated && (
                    <>
                      <circle
                        cx="182"
                        cy="272"
                        r="4"
                        fill="#FFEDD5"
                        className="anim-bubble-rise"
                        style={{ animationDelay: '0s' }}
                      />
                      <circle
                        cx="228"
                        cy="280"
                        r="3.2"
                        fill="#FFEDD5"
                        className="anim-bubble-rise"
                        style={{ animationDelay: '0.9s' }}
                      />
                      <circle
                        cx="274"
                        cy="268"
                        r="4.5"
                        fill="#FFEDD5"
                        className="anim-bubble-rise"
                        style={{ animationDelay: '1.6s' }}
                      />
                    </>
                  )}
                </g>

                {/* Indigo Omeprazole molecules calming the stomach wall in Treated mode */}
                {isTreated && (
                  <g aria-hidden="true">
                    {[
                      { cx: 152, cy: 204, d: '0s' },
                      { cx: 184, cy: 178, d: '0.5s' },
                      { cx: 268, cy: 178, d: '0.9s' },
                      { cx: 300, cy: 212, d: '1.3s' },
                      { cx: 224, cy: 218, d: '0.3s' },
                    ].map((dot, i) => (
                      <g
                        key={i}
                        className="anim-float-slow"
                        style={{ animationDelay: dot.d }}
                      >
                        <circle
                          cx={dot.cx}
                          cy={dot.cy}
                          r="7"
                          fill="#4F46E5"
                          stroke="#FFFFFF"
                          strokeWidth="1.5"
                        />
                        <text
                          x={dot.cx}
                          y={dot.cy + 0.5}
                          textAnchor="middle"
                          dominantBaseline="central"
                          fontSize="6"
                          fontWeight="700"
                          fill="#FFFFFF"
                          className="font-mono"
                        >
                          OM
                        </text>
                      </g>
                    ))}
                  </g>
                )}

                {/* Upward Acid Splash droplets (Reflux mode only) */}
                {isReflux && (
                  <g aria-hidden="true">
                    <circle
                      cx="230"
                      cy="195"
                      r="5"
                      fill="#F97316"
                      className="anim-reflux-splash"
                      style={{ animationDelay: '0s' }}
                    />
                    <circle
                      cx="239"
                      cy="185"
                      r="4"
                      fill="#FB923C"
                      className="anim-reflux-splash"
                      style={{ animationDelay: '0.55s' }}
                    />
                    <circle
                      cx="226"
                      cy="176"
                      r="3.5"
                      fill="#EA580C"
                      className="anim-reflux-splash"
                      style={{ animationDelay: '1.15s' }}
                    />
                    <path
                      d="M234,126 L234,62 M226,72 L234,60 L242,72"
                      fill="none"
                      stroke="#C2410C"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </g>
                )}

                {/* Muscular One-Way Valve */}
                <g>
                  <rect
                    x={isReflux ? '209' : '212'}
                    y="134"
                    width={isReflux ? '11' : '21'}
                    height="12"
                    rx="6"
                    fill={isReflux ? '#F97316' : '#0D9488'}
                    className="transition-all duration-300"
                  />
                  <rect
                    x={isReflux ? '248' : '235'}
                    y="134"
                    width={isReflux ? '11' : '21'}
                    height="12"
                    rx="6"
                    fill={isReflux ? '#F97316' : '#0D9488'}
                    className="transition-all duration-300"
                  />
                </g>

                {/* Labels */}
                <g className="font-sans" fontSize="12" fill="#0F172A">
                  <line x1="258" y1="68" x2="310" y2="68" stroke="#94A3B8" strokeWidth="1.2" />
                  <text x="316" y="65" fontWeight="600">
                    {scienceMode ? 'Oesophagus' : 'Food pipe'}
                  </text>
                  <text
                    x="316"
                    y="81"
                    fontSize="11"
                    fill={isReflux ? '#C2410C' : isTreated ? '#0F766E' : '#64748B'}
                  >
                    {info.pipeNote}
                  </text>

                  <line x1="262" y1="140" x2="310" y2="140" stroke="#94A3B8" strokeWidth="1.2" />
                  <text x="316" y="137" fontWeight="600">
                    {scienceMode ? 'LES Valve' : 'One-way valve'}
                  </text>
                  <text
                    x="316"
                    y="153"
                    fontSize="11"
                    fill={isReflux ? '#C2410C' : '#0F766E'}
                  >
                    {scienceMode ? info.valveScience : info.valvePlain}
                  </text>

                  <text
                    x="224"
                    y={isTreated ? '294' : '278'}
                    textAnchor="middle"
                    fontWeight="600"
                    fill="#FFFFFF"
                    fontSize="11.5"
                    className="transition-all duration-500"
                  >
                    {isTreated ? 'Acid Calmed' : 'Stomach Acid'}
                  </text>
                  <text
                    x="224"
                    y={isTreated ? '307' : '293'}
                    textAnchor="middle"
                    fill={isTreated ? '#CCFBF1' : '#FFEDD5'}
                    fontSize="10"
                    className="font-mono transition-all duration-500"
                  >
                    {info.phLabel}
                  </text>

                  <line x1="142" y1="205" x2="108" y2="205" stroke="#0D9488" strokeWidth="1.2" opacity="0.7" />
                  <text x="102" y="201" textAnchor="end" fontWeight="600" fontSize="11.5" fill="#0F766E">
                    {scienceMode ? 'Mucus barrier' : 'Mucus shield'}
                  </text>
                  <text x="102" y="216" textAnchor="end" fontSize="10.5" fill="#64748B">
                    {isTreated ? 'Actively healing' : 'Protects wall'}
                  </text>

                  <text x="394" y="232" fontWeight="500" fontSize="11.5" fill="#475569">
                    To small
                  </text>
                  <text x="394" y="246" fontWeight="500" fontSize="11.5" fill="#475569">
                    intestine →
                  </text>
                </g>
              </svg>
            </div>
          </div>

          {/* Right Explanation Panel */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="bg-white border border-[#E6E3DC] shadow-[0_8px_30px_rgba(15,23,42,0.04)] rounded-2xl p-6 sm:p-7">
              <p
                className={`text-xs font-medium tracking-wide mb-2 ${
                  isReflux
                    ? 'text-[#C2410C]'
                    : isTreated
                      ? 'text-[#4F46E5]'
                      : 'text-[#0F766E]'
                }`}
              >
                {info.tab}
              </p>
              <h3 className="font-display text-xl font-semibold text-[#0F172A]">
                {info.heading}
              </h3>
              <p className="mt-3 text-sm text-[#475569] leading-relaxed">
                {scienceMode ? info.scienceBody : info.plainBody}
              </p>

              <div className="mt-6 pt-5 border-t border-[#E6E3DC]">
                <h4 className="font-display text-sm font-semibold text-[#0F172A]">
                  {scienceMode
                    ? 'Peptic & Gastric Ulcers'
                    : 'What about Stomach Ulcers?'}
                </h4>
                <p className="mt-1.5 text-sm text-[#475569] leading-relaxed">
                  {scienceMode
                    ? 'When mucosal defense weakens (often via H. pylori infection or NSAID use), gastric acid erodes the submucosa, forming an ulcer. Acid suppression with Omeprazole allows re-epithelialization.'
                    : 'If the protective mucus blanket wears thin (often from certain bacteria or frequent painkillers like ibuprofen), acid irritates the raw wall beneath—creating a painful sore called an ulcer. Quieting acid lets it heal.'}
                </p>
              </div>
            </div>

            {/* Everyday pH Scale */}
            <div className="bg-white border border-[#E6E3DC] shadow-[0_8px_30px_rgba(15,23,42,0.04)] rounded-2xl p-6">
              <div className="flex items-baseline justify-between gap-2 mb-4">
                <h4 className="font-display text-sm font-semibold text-[#0F172A]">
                  How strong is stomach acid?
                </h4>
                <span className="text-xs font-mono text-[#64748B] tabular-nums">
                  pH 1.5 → 7.0
                </span>
              </div>
              <div className="relative h-3 rounded-full bg-gradient-to-r from-[#EA580C] via-[#F59E0B] to-[#0D9488]" />
              <div className="grid grid-cols-4 gap-2 mt-3 text-xs">
                <div>
                  <span className="font-mono font-semibold text-[#C2410C] tabular-nums block">
                    pH 1.5
                  </span>
                  <span className="text-[#475569]">Empty stomach</span>
                </div>
                <div>
                  <span className="font-mono font-semibold text-[#EA580C] tabular-nums block">
                    pH 2.2
                  </span>
                  <span className="text-[#475569]">Lemon juice</span>
                </div>
                <div>
                  <span className="font-mono font-semibold text-[#64748B] tabular-nums block">
                    pH 5.0
                  </span>
                  <span className="text-[#475569]">Black coffee</span>
                </div>
                <div className="text-right">
                  <span className="font-mono font-semibold text-[#0F766E] tabular-nums block">
                    pH 7.0
                  </span>
                  <span className="text-[#475569]">Food pipe</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
