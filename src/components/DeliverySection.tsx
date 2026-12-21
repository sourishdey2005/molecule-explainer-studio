import { useState } from 'react';
import { ShieldCheck, ShieldOff, RotateCcw, Clock, ArrowRight } from 'lucide-react';
import { HabitMicroToggle } from './HabitMicroToggle';

type TestState = 'idle' | 'uncoated' | 'coated';

interface DeliverySectionProps {
  scienceMode: boolean;
}

const TIMING_STEPS = [
  {
    time: '30–60 min before',
    titlePlain: 'Swallow capsule whole',
    titleScience: 'Administer pre-prandial',
    detailPlain:
      'Never crush or chew—keep the acid-proof micro-beads intact with a glass of water.',
    detailScience:
      'Swallow whole so the enteric polymer film remains intact through gastric transit.',
  },
  {
    time: 'Absorption',
    titlePlain: 'Slips into bloodstream',
    titleScience: 'Duodenal absorption',
    detailPlain:
      'Once past the stomach, the coating dissolves and Omeprazole enters your blood.',
    detailScience:
      'At intestinal pH ≥ 6.0, the coating dissolves and uncharged Omeprazole absorbs rapidly.',
  },
  {
    time: 'Breakfast',
    titlePlain: 'Food wakes pumps up',
    titleScience: 'Meal stimulates H⁺/K⁺ ATPase',
    detailPlain:
      'Eating activates the stomach’s acid pumps—making them open targets for locking.',
    detailScience:
      'Histamine, gastrin, and ACh drive active proton pumps into the canalicular membrane.',
  },
  {
    time: 'All day',
    titlePlain: 'Steady 24-hour calm',
    titleScience: 'Sustained acid suppression',
    detailPlain:
      'Active pumps get switched off cleanly, keeping acidity comfortable through dinner.',
    detailScience:
      'Irreversible inhibition lasts ~24 hrs until de novo pump protein synthesis restores acid.',
  },
];

export function DeliverySection({ scienceMode }: DeliverySectionProps) {
  const [testState, setTestState] = useState<TestState>('coated');
  const [dropKey, setDropKey] = useState(1);

  const runTest = (next: 'uncoated' | 'coated') => {
    setTestState(next);
    setDropKey((k) => k + 1);
  };

  const resetTest = () => {
    setTestState('idle');
    setDropKey((k) => k + 1);
  };

  return (
    <section
      id="delivery"
      className="py-20 sm:py-24 border-b border-[#E6E3DC] bg-white/40"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Left Narrative & Controls */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-wide text-[#0F766E] mb-3">
              02. Smart Delivery
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#0F172A]">
              The “enteric coating” acid stress test
            </h2>
            <p className="mt-4 text-base text-[#475569] leading-relaxed">
              Here is a classic pharmacological catch: Omeprazole has to pass{' '}
              <em>through</em> strong stomach acid to reach your bloodstream—yet
              raw stomach acid destroys the acid-labile drug in minutes.
            </p>
            <p className="mt-3 text-sm text-[#475569] leading-relaxed">
              {scienceMode
                ? 'Delayed-release capsules contain hundreds of granules sealed in a pH-sensitive enteric polymer coating. It resists gastric acid (pH ~1.8) and dissolves only in the duodenum (pH ≥ 6.0).'
                : 'Each capsule packs hundreds of tiny beads wrapped in an acid-proof raincoat (enteric coating). Test dropping an uncoated pill versus a coated capsule into the stomach acid beaker.'}
            </p>

            {/* Interactive Drop Test Buttons */}
            <div className="mt-7 space-y-3">
              <p className="text-xs font-medium text-[#64748B]">
                Run the mini-simulation
              </p>
              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => runTest('uncoated')}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium whitespace-nowrap transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F97316] ${
                    testState === 'uncoated'
                      ? 'bg-[#F97316] text-white shadow-xs'
                      : 'bg-white border border-[#E6E3DC] text-[#0F172A] hover:border-[#F97316] hover:text-[#C2410C]'
                  }`}
                >
                  <ShieldOff className="w-4 h-4 shrink-0" />
                  Drop Uncoated Pill
                </button>
                <button
                  type="button"
                  onClick={() => runTest('coated')}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium whitespace-nowrap transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-[#4F46E5] ${
                    testState === 'coated'
                      ? 'bg-[#4F46E5] text-white shadow-xs'
                      : 'bg-white border border-[#E6E3DC] text-[#0F172A] hover:border-[#4F46E5] hover:text-[#3730A3]'
                  }`}
                >
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  Drop Enteric-Coated
                </button>
                {testState !== 'idle' && (
                  <button
                    type="button"
                    onClick={resetTest}
                    aria-label="Reset acid beaker test"
                    className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E6E3DC] bg-white text-[#475569] hover:text-[#0F172A] hover:bg-[#F3F2EE] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Timing Tip */}
            <div className="mt-6 flex items-start gap-3 p-4 rounded-xl bg-[#FAF9F6] border border-[#E6E3DC]">
              <Clock className="w-4 h-4 text-[#4F46E5] shrink-0 mt-0.5" />
              <p className="text-sm text-[#475569] leading-relaxed">
                <strong className="font-semibold text-[#0F172A]">
                  How it’s taken:
                </strong>{' '}
                Swallowed whole as a delayed-release capsule or tablet, 30–60
                minutes before breakfast when H⁺/K⁺ ATPase acid pumps are waking
                up.
              </p>
            </div>

            <HabitMicroToggle
              accentHex="#4F46E5"
              scienceMode={scienceMode}
              onSchedulePlain="Taking it each morning keeps roughly 70–90% of your stomach’s acid pumps gently turned off all day—so food digests comfortably without burning your food pipe."
              onScheduleScience="Steady once-daily pre-prandial dosing matches peak plasma drug levels with meal-stimulated H⁺/K⁺ ATPase recruitment, sustaining intragastric pH > 4."
              missedPlain="Don’t panic—because already-locked acid pumps stay off for ~24 hours, skipping one morning rarely causes an instant burn. Just take it as soon as you remember (before a meal), or skip it if it’s nearly time for tomorrow’s dose—never double up."
              missedScience="Because covalent disulfide binding persists beyond the ~1-hour plasma half-life, a single missed dose causes only partial acid rebound via de novo pump synthesis. Resume the next scheduled dose without doubling."
            />
          </div>

          {/* Right Interactive Beaker SVG Simulation */}
          <div className="lg:col-span-7 bg-white border border-[#E6E3DC] shadow-[0_8px_30px_rgba(15,23,42,0.04)] rounded-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-[#E6E3DC] flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-display text-sm font-semibold text-[#0F172A]">
                {testState === 'idle'
                  ? 'Stomach Acid Beaker — Ready to Test'
                  : testState === 'uncoated'
                    ? 'Result: Uncoated Pill Destroyed'
                    : 'Result: Enteric-Coated Granules Survive'}
              </h3>
              <span
                className={`text-xs font-mono font-semibold tabular-nums ${
                  testState === 'uncoated'
                    ? 'text-[#C2410C]'
                    : testState === 'coated'
                      ? 'text-[#0F766E]'
                      : 'text-[#64748B]'
                }`}
              >
                {testState === 'uncoated'
                  ? 'Survived: ~0%'
                  : testState === 'coated'
                    ? 'Survived: Intact → Absorbed'
                    : 'Stomach pH ~1.8'}
              </span>
            </div>

            <div className="p-4 sm:p-6 bg-[#FAF9F6]/60">
              <svg
                key={dropKey}
                viewBox="0 0 600 300"
                className="w-full h-auto"
                role="img"
                aria-label="Interactive beaker simulation testing an uncoated pill versus an enteric-coated Omeprazole capsule inside bubbling stomach acid"
              >
                <defs>
                  <linearGradient id="beaker-acid-fill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#FDBA74" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="#F97316" stopOpacity="0.32" />
                  </linearGradient>
                  <linearGradient id="glass-sheen" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.65" />
                    <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                  </linearGradient>
                </defs>

                {/* Drop Entry Guide Arrow */}
                <g opacity={testState === 'idle' ? 0.6 : 0.32}>
                  <line
                    x1="184"
                    y1="14"
                    x2="184"
                    y2="52"
                    stroke="#64748B"
                    strokeWidth="1.8"
                    strokeDasharray="4 4"
                  />
                  <path
                    d="M177,46 L184,54 L191,46"
                    fill="none"
                    stroke="#64748B"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>

                {/* Seamless Acid Liquid inside Beaker + Outlet Tube */}
                <path
                  d="M78,136 Q131,126 184,136 T290,136 L290,198 L368,198 L368,226 L290,226 L290,234 A18,18 0 0,1 272,252 L96,252 A18,18 0 0,1 78,234 Z"
                  fill="url(#beaker-acid-fill)"
                />
                {/* Acid meniscus wave */}
                <path
                  d="M80,136 Q131,126 184,136 T288,136"
                  fill="none"
                  stroke="#F97316"
                  strokeWidth="2.4"
                  className="anim-wave-shift"
                />

                {/* Subtle glass highlight on left wall */}
                <rect
                  x="86"
                  y="86"
                  width="14"
                  height="154"
                  rx="7"
                  fill="url(#glass-sheen)"
                  pointerEvents="none"
                />

                {/* Rising acid bubbles */}
                {[
                  { cx: 120, cy: 226, r: 4, d: '0s' },
                  { cx: 162, cy: 234, r: 3.2, d: '0.6s' },
                  { cx: 212, cy: 228, r: 4.5, d: '1.1s' },
                  { cx: 256, cy: 222, r: 3.6, d: '1.6s' },
                ].map((b, i) => (
                  <circle
                    key={i}
                    cx={b.cx}
                    cy={b.cy}
                    r={b.r}
                    fill="#FB923C"
                    className="anim-bubble-rise"
                    style={{ animationDelay: b.d }}
                  />
                ))}

                {/* Seamless Glass Beaker & Outlet Tube Outline (ZERO GAP!) */}
                <path
                  d="M64,68 L76,78 L76,236 A18,18 0 0,0 94,254 L274,254 A18,18 0 0,0 292,236 L292,226 L370,226"
                  fill="none"
                  stroke="#334155"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M304,68 L292,78 L292,198 L370,198"
                  fill="none"
                  stroke="#334155"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Crisp measurement ticks on left glass wall */}
                {[120, 152, 184, 216].map((ty, idx) => (
                  <g key={ty}>
                    <line
                      x1="84"
                      y1={ty}
                      x2={idx % 2 === 0 ? '98' : '93'}
                      y2={ty}
                      stroke="#475569"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </g>
                ))}

                {/* Flow arrow inside outlet tube */}
                <path
                  d="M312,212 L352,212 M346,207 L353,212 L346,217"
                  fill="none"
                  stroke={testState === 'coated' ? '#0F766E' : '#94A3B8'}
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity={testState === 'coated' ? 0.55 : 0.4}
                />

                <text
                  x="184"
                  y="278"
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="600"
                  fill="#9A3412"
                >
                  Stomach Acid Beaker (pH ~1.8)
                </text>

                {/* Status headline centered cleanly in upper beaker space */}
                {testState === 'idle' && (
                  <text
                    x="184"
                    y="194"
                    textAnchor="middle"
                    fontSize="12"
                    fontWeight="500"
                    fill="#9A3412"
                  >
                    Click a button to drop a pill in
                  </text>
                )}

                {/* Uncoated Pill Drop Animation (outer static translate, inner CSS animate!) */}
                {testState === 'uncoated' && (
                  <g>
                    <text
                      x="184"
                      y="98"
                      textAnchor="middle"
                      fontSize="11.5"
                      fontWeight="600"
                      fill="#C2410C"
                    >
                      Acid breaks medicine apart!
                    </text>

                    {/* Outer <g> holds fixed coordinates; inner <g> runs CSS keyframe */}
                    <g transform="translate(184, 178)">
                      <g className="anim-pill-drop">
                        <g className="anim-dissolve" style={{ transformOrigin: '0 0' }}>
                          <ellipse
                            cx="0"
                            cy="0"
                            rx="24"
                            ry="13"
                            fill="#FFFFFF"
                            stroke="#C2410C"
                            strokeWidth="2.4"
                          />
                          <line
                            x1="0"
                            y1="-12"
                            x2="0"
                            y2="12"
                            stroke="#C2410C"
                            strokeWidth="1.6"
                          />
                        </g>
                      </g>
                    </g>

                    {/* Fizzing breakdown particles */}
                    {[
                      { x: 146, y: 168, d: '0.2s' },
                      { x: 222, y: 164, d: '0.55s' },
                      { x: 162, y: 212, d: '0.9s' },
                      { x: 212, y: 204, d: '1.25s' },
                    ].map((f, i) => (
                      <g
                        key={i}
                        className="anim-dissolve"
                        style={{
                          transformOrigin: `${f.x}px ${f.y}px`,
                          animationDelay: f.d,
                        }}
                      >
                        <path
                          d={`M${f.x - 6},${f.y - 6} L${f.x + 6},${f.y + 6} M${f.x + 6},${f.y - 6} L${f.x - 6},${f.y + 6}`}
                          stroke="#C2410C"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                        />
                      </g>
                    ))}
                  </g>
                )}

                {/* Enteric-Coated Capsule Drop Animation (outer static translate, inner CSS animate!) */}
                {testState === 'coated' && (
                  <g>
                    <text
                      x="184"
                      y="98"
                      textAnchor="middle"
                      fontSize="11.5"
                      fontWeight="600"
                      fill="#0F766E"
                    >
                      Coated beads stay 100% shielded
                    </text>

                    {/* Outer <g> positions capsule cleanly inside upper acid pool */}
                    <g transform="translate(184, 158)">
                      <g className="anim-pill-drop">
                        <g transform="rotate(-10)">
                          <path
                            d="M-28,-12 L0,-12 L0,12 L-28,12 A12,12 0 0,1 -28,-12 Z"
                            fill="#4F46E5"
                          />
                          <path
                            d="M0,-12 L24,-12 A12,12 0 0,1 24,12 L0,12 Z"
                            fill="#FFFFFF"
                            stroke="#4F46E5"
                            strokeWidth="2.2"
                          />
                          {/* Micro-granules peeking inside capsule */}
                          <circle cx="8" cy="-4" r="2.8" fill="#4F46E5" />
                          <circle cx="15" cy="3" r="2.8" fill="#0D9488" />
                          <circle cx="6" cy="5" r="2.8" fill="#0D9488" />
                        </g>
                      </g>
                    </g>

                    {/* Shielded micro-granules surviving intact inside acid & flowing through outlet tube */}
                    {[
                      { cx: 142, cy: 208, d: '0.1s' },
                      { cx: 186, cy: 220, d: '0.45s' },
                      { cx: 234, cy: 212, d: '0.8s' },
                      { cx: 318, cy: 212, d: '0.2s' },
                      { cx: 348, cy: 212, d: '0.55s' },
                    ].map((gDot, i) => (
                      <g
                        key={i}
                        className="anim-float-slow"
                        style={{ animationDelay: gDot.d }}
                      >
                        <circle
                          cx={gDot.cx}
                          cy={gDot.cy}
                          r="9.5"
                          fill="#FFFFFF"
                          stroke="#0D9488"
                          strokeWidth="2.4"
                        />
                        <circle cx={gDot.cx} cy={gDot.cy} r="4.5" fill="#4F46E5" />
                      </g>
                    ))}
                  </g>
                )}

                {/* Right Chamber: Duodenum / Small Intestine */}
                <g>
                  <rect
                    x="370"
                    y="92"
                    width="212"
                    height="162"
                    rx="16"
                    fill={testState === 'coated' ? '#F0FDFA' : '#F8FAFC'}
                    stroke={testState === 'coated' ? '#0D9488' : '#CBD5E1'}
                    strokeWidth="2"
                  />
                  <text
                    x="476"
                    y="120"
                    textAnchor="middle"
                    fontSize="12"
                    fontWeight="600"
                    fill={testState === 'coated' ? '#0F766E' : '#64748B'}
                  >
                    Duodenum / Small Intestine
                  </text>
                  <text
                    x="476"
                    y="137"
                    textAnchor="middle"
                    fontSize="10.5"
                    className="font-mono"
                    fill={testState === 'coated' ? '#0D9488' : '#94A3B8'}
                  >
                    Gentle · pH ~6.8
                  </text>

                  {testState === 'coated' ? (
                    <g>
                      <circle cx="430" cy="172" r="11" fill="none" stroke="#0D9488" strokeWidth="1.7" strokeDasharray="3 3" />
                      <circle cx="430" cy="172" r="5" fill="#4F46E5" />

                      <circle cx="476" cy="168" r="11" fill="none" stroke="#0D9488" strokeWidth="1.7" strokeDasharray="3 3" />
                      <circle cx="476" cy="168" r="5" fill="#4F46E5" />

                      <circle cx="522" cy="172" r="11" fill="none" stroke="#0D9488" strokeWidth="1.7" strokeDasharray="3 3" />
                      <circle cx="522" cy="172" r="5" fill="#4F46E5" />

                      {[430, 476, 522].map((px, i) => (
                        <circle
                          key={i}
                          cx={px}
                          cy="190"
                          r="4"
                          fill="#4F46E5"
                          className="anim-pellet-drop"
                          style={{ animationDelay: `${i * 0.45}s` }}
                        />
                      ))}

                      <line
                        x1="398"
                        y1="222"
                        x2="554"
                        y2="222"
                        stroke="#4F46E5"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                      />
                      <text
                        x="476"
                        y="241"
                        textAnchor="middle"
                        fontSize="10.5"
                        fontWeight="600"
                        fill="#4F46E5"
                      >
                        Absorbed into bloodstream →
                      </text>
                    </g>
                  ) : (
                    <g>
                      <text
                        x="476"
                        y="186"
                        textAnchor="middle"
                        fontSize="11.5"
                        fill="#94A3B8"
                      >
                        {testState === 'uncoated'
                          ? 'Active medicine lost earlier'
                          : 'Waiting for capsule test'}
                      </text>
                      <line
                        x1="398"
                        y1="222"
                        x2="554"
                        y2="222"
                        stroke="#CBD5E1"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                      />
                    </g>
                  )}

                  <text
                    x="476"
                    y="278"
                    textAnchor="middle"
                    fontSize="11"
                    fill="#64748B"
                  >
                    Indigo = Omeprazole · Teal = Coating
                  </text>
                </g>
              </svg>
            </div>
          </div>
        </div>

        {/* 4-Step Timing Strip */}
        <div className="mt-14 pt-10 border-t border-[#E6E3DC]">
          <p className="text-xs font-medium text-[#64748B] mb-6">
            Why take it 30–60 minutes before breakfast?
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TIMING_STEPS.map((item, idx) => (
              <div key={item.time} className="relative flex flex-col">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="font-mono text-xs font-semibold text-[#4F46E5] tabular-nums">
                    {item.time}
                  </span>
                  {idx < TIMING_STEPS.length - 1 && (
                    <ArrowRight
                      aria-hidden="true"
                      className="hidden lg:block w-3.5 h-3.5 text-[#CBD5E1]"
                    />
                  )}
                </div>
                <h4 className="font-display text-sm font-semibold text-[#0F172A]">
                  {scienceMode ? item.titleScience : item.titlePlain}
                </h4>
                <p className="text-sm text-[#475569] leading-relaxed mt-1">
                  {scienceMode ? item.detailScience : item.detailPlain}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
