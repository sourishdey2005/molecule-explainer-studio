import { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  RotateCcw,
} from 'lucide-react';

interface MechanismStep {
  step: number;
  shortTitle: string;
  titlePlain: string;
  titleScience: string;
  metaphor: string;
  bodyPlain: string;
  bodyScience: string;
  acidOutput: number;
  acidLabel: string;
}

const STEPS: MechanismStep[] = [
  {
    step: 1,
    shortTitle: 'Travel',
    titlePlain: 'Silent Travel via Bloodstream',
    titleScience: 'Systemic Distribution (Inactive Prodrug)',
    metaphor: 'Quiet courier heading to the acid factory',
    bodyPlain:
      'Omeprazole enters your bloodstream from the small intestine in a switched-off, neutral form. It drifts harmlessly past the rest of your body and slips directly into the stomach wall’s acid-making cells.',
    bodyScience:
      'At blood pH 7.4, uncharged lipophilic Omeprazole crosses the basolateral membrane of gastric parietal cells without activating or affecting non-gastric tissue.',
    acidOutput: 100,
    acidLabel: 'Full acid output',
  },
  {
    step: 2,
    shortTitle: 'Activate',
    titlePlain: 'The “Sleeper Agent” Activation',
    titleScience: 'Acid-Catalyzed Conversion to Sulfenamide',
    metaphor: 'The acid itself flips the switch ON',
    bodyPlain:
      'When Omeprazole drifts into the super-acidic pockets inside those stomach cells, the intense acid itself rearranges the molecule’s shape—waking up the “sleeper agent” right at the scene of the action.',
    bodyScience:
      'Inside the parietal cell canaliculus (pH ~1.0), protonation triggers an intramolecular rearrangement from sulfoxide prodrug into a positively charged, reactive cyclic sulfenamide.',
    acidOutput: 100,
    acidLabel: 'Acid triggers activation',
  },
  {
    step: 3,
    shortTitle: 'Jam Pumps',
    titlePlain: 'Jamming the Acid Pumps',
    titleScience: 'Irreversible Covalent Binding to H⁺/K⁺ ATPase',
    metaphor: 'Snapping a key off inside a lock',
    bodyPlain:
      'Billions of microscopic molecular doors push acid particles out into your stomach. Activated Omeprazole clips tightly onto those pumps permanently—like snapping a key off inside a padlock.',
    bodyScience:
      'The sulfenamide forms a stable covalent disulfide (S–S) bond with cysteine residues (primarily Cys813) on the luminal face of the H⁺/K⁺ ATPase proton pump.',
    acidOutput: 20,
    acidLabel: 'Pumps locking shut',
  },
  {
    step: 4,
    shortTitle: 'Reset',
    titlePlain: '24-Hour Relief & Overnight Reset',
    titleScience: 'Sustained Suppression & De Novo Pump Turnover',
    metaphor: 'Quiet time so sore tissue can rebuild',
    bodyPlain:
      'Because locked pumps cannot reopen, stomach acid production drops by up to 90%. Relief lasts roughly 24 hours—until your body naturally builds brand-new pumps overnight.',
    bodyScience:
      'Even though plasma half-life is only ~1 hour, pharmacodynamic inhibition lasts ~24 hours because restoration requires synthesis of new H⁺/K⁺ ATPase protein.',
    acidOutput: 10,
    acidLabel: 'Up to 90% reduction · ~24 hrs',
  },
];

const PUMP_X = [180, 320, 460];

interface MechanismSimulatorProps {
  scienceMode: boolean;
}

export function MechanismSimulator({ scienceMode }: MechanismSimulatorProps) {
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

  const handleStepSelect = (stepNum: number) => {
    setIsPlaying(false);
    setActiveStep(stepNum);
  };

  const handleTogglePlay = () => {
    if (isPlaying) {
      setIsPlaying(false);
    } else {
      if (activeStep === STEPS.length) setActiveStep(1);
      setIsPlaying(true);
    }
  };

  const isCalm = activeStep === 4;
  const pumpsLocked = activeStep >= 3;
  const isActivating = activeStep === 2;

  return (
    <section
      id="mechanism"
      className="py-20 sm:py-24 border-b border-[#E6E3DC]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Heading */}
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-[#4F46E5] mb-3">
            03. How It Works
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#0F172A]">
            Four steps inside a single stomach cell
          </h2>
          <p className="mt-4 text-base text-[#475569] leading-relaxed">
            Follow one Omeprazole molecule (in indigo) from your bloodstream
            until it locks down the acid pumps lining your stomach wall.
          </p>
        </div>

        {/* Interactive Stage Card */}
        <div className="mt-10 bg-white border border-[#E6E3DC] shadow-[0_8px_30px_rgba(15,23,42,0.04)] rounded-2xl overflow-hidden">
          {/* Top Bar: Step Tabs + Progress Dots + Auto-play */}
          <div className="border-b border-[#E6E3DC] px-4 sm:px-6 pt-2 pb-0 flex flex-wrap items-end justify-between gap-4 bg-[#FAF9F6]/70">
            <div
              role="tablist"
              aria-label="Cellular mechanism stages"
              className="flex items-center gap-1 sm:gap-2 overflow-x-auto max-w-full"
            >
              {STEPS.map((s) => {
                const selected = s.step === activeStep;
                return (
                  <button
                    key={s.step}
                    role="tab"
                    type="button"
                    aria-selected={selected}
                    onClick={() => handleStepSelect(s.step)}
                    className={`relative px-3 sm:px-4 py-3 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#4F46E5] ${
                      selected
                        ? 'text-[#4F46E5]'
                        : 'text-[#64748B] hover:text-[#0F172A]'
                    }`}
                  >
                    <span className="font-mono mr-1.5 opacity-80">
                      0{s.step}
                    </span>
                    {s.shortTitle}
                    <span
                      aria-hidden="true"
                      className={`absolute bottom-0 left-0 right-0 h-[2.5px] rounded-t-full bg-[#4F46E5] transition-opacity duration-200 ${
                        selected ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2 pb-2.5 shrink-0">
              <button
                type="button"
                onClick={handleTogglePlay}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-[#0F172A] hover:bg-[#4F46E5] text-white transition-colors whitespace-nowrap cursor-pointer"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-3.5 h-3.5" />
                    Pause
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" />
                    {activeStep === STEPS.length ? 'Replay' : 'Play'}
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setActiveStep(1);
                }}
                aria-label="Reset simulation to stage 1"
                className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-[#E6E3DC] bg-white text-[#475569] hover:text-[#0F172A] hover:bg-[#F3F2EE] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="grid lg:grid-cols-12 items-stretch">
            {/* Animated Cellular Cross-Section SVG */}
            <div className="lg:col-span-7 xl:col-span-8 p-4 sm:p-6 bg-[#FAF9F6]/50 border-b lg:border-b-0 lg:border-r border-[#E6E3DC] flex items-center justify-center">
              <svg
                viewBox="0 0 640 380"
                className="w-full h-auto max-w-[680px] select-none"
                role="img"
                aria-label={`Stage ${current.step} of 4: ${scienceMode ? current.titleScience : current.titlePlain}`}
              >
                {/* TOP: STOMACH INTERIOR */}
                <rect
                  x="16"
                  y="16"
                  width="608"
                  height="98"
                  rx="14"
                  fill={isCalm ? '#CCFBF1' : pumpsLocked ? '#FEF3C7' : '#FFEDD5'}
                  className="transition-colors duration-500"
                />
                <text
                  x="34"
                  y="40"
                  fontSize="12"
                  fontWeight="600"
                  fill={isCalm ? '#0F766E' : '#9A3412'}
                >
                  {scienceMode ? 'Gastric Lumen' : 'Stomach Interior'}
                </text>
                <text
                  x="606"
                  y="40"
                  textAnchor="end"
                  fontSize="11"
                  className="font-mono"
                  fill={isCalm ? '#0F766E' : '#C2410C'}
                >
                  {isCalm
                    ? 'Calm · ~10% acid'
                    : pumpsLocked
                      ? 'Acid dropping sharply'
                      : 'Strong acid · pH ~1.8'}
                </text>

                <rect
                  x="28"
                  y="102"
                  width="584"
                  height="10"
                  rx="5"
                  fill="#0D9488"
                  opacity={isCalm ? 0.45 : 0}
                  className="transition-opacity duration-500"
                />
                {isCalm && (
                  <text
                    x="320"
                    y="80"
                    textAnchor="middle"
                    fontSize="13"
                    fontWeight="600"
                    fill="#0F766E"
                  >
                    Tissue recovering — up to 24 hours of calm
                  </text>
                )}

                {/* MIDDLE: PARIETAL CELL (ACID FACTORY) */}
                <rect
                  x="16"
                  y="114"
                  width="608"
                  height="174"
                  rx="12"
                  fill="#FFFFFF"
                  stroke={isCalm ? '#5EEAD4' : '#CBD5E1'}
                  strokeWidth="2"
                  className="transition-colors duration-500"
                />

                {/* Canaliculus pocket highlight in stage 2 */}
                <rect
                  x="110"
                  y="134"
                  width="420"
                  height="96"
                  rx="48"
                  fill={isActivating ? '#FFF7ED' : '#FAF9F6'}
                  stroke={isActivating ? '#F97316' : '#E6E3DC'}
                  strokeWidth={isActivating ? '2' : '1'}
                  strokeDasharray={isActivating ? '6 4' : 'none'}
                  className="transition-all duration-300"
                />
                <text x="34" y="272" fontSize="11.5" fontWeight="600" fill="#334155">
                  {scienceMode
                    ? 'Parietal Cell (Acid Factory)'
                    : 'Acid Factory Cell (Stomach wall)'}
                </text>
                <text
                  x="606"
                  y="272"
                  textAnchor="end"
                  fontSize="10.5"
                  className="font-mono"
                  fill="#64748B"
                >
                  {isActivating
                    ? scienceMode
                      ? 'Canaliculus · pH ~1.0'
                      : 'Super-acidic pocket · pH ~1.0'
                    : 'Cell interior · pH ~7.2'}
                </text>

                {/* BOTTOM: BLOODSTREAM */}
                <rect
                  x="16"
                  y="302"
                  width="608"
                  height="64"
                  rx="14"
                  fill="#F1F5F9"
                  stroke="#CBD5E1"
                  strokeWidth="1.5"
                />
                <text x="34" y="324" fontSize="11.5" fontWeight="600" fill="#334155">
                  Bloodstream
                </text>
                <text
                  x="606"
                  y="324"
                  textAnchor="end"
                  fontSize="10.5"
                  className="font-mono"
                  fill="#64748B"
                >
                  Neutral · pH ~7.4
                </text>

                {[0, 1, 2, 3].map((idx) => (
                  <g
                    key={idx}
                    className="anim-blood-drift"
                    style={{ animationDelay: `${idx * 1.05}s` }}
                  >
                    <ellipse
                      cx="120"
                      cy="344"
                      rx="14"
                      ry="8"
                      fill="#E2E8F0"
                      stroke="#94A3B8"
                      strokeWidth="1.5"
                    />
                  </g>
                ))}

                {/* PROTON PUMPS */}
                {PUMP_X.map((px, idx) => (
                  <g key={px}>
                    <rect
                      x={px - 28}
                      y="100"
                      width="20"
                      height="30"
                      rx="5"
                      fill={pumpsLocked ? '#3730A3' : '#334155'}
                      className="transition-colors duration-300"
                    />
                    <rect
                      x={px + 8}
                      y="100"
                      width="20"
                      height="30"
                      rx="5"
                      fill={pumpsLocked ? '#3730A3' : '#334155'}
                      className="transition-colors duration-300"
                    />

                    {!pumpsLocked && (
                      <g>
                        <g
                          className="anim-proton-up"
                          style={{ animationDelay: `${idx * 0.45}s` }}
                        >
                          <circle cx={px} cy="108" r="10" fill="#F97316" />
                          <text
                            x={px}
                            y="108.5"
                            textAnchor="middle"
                            dominantBaseline="central"
                            fontSize="9"
                            fontWeight="700"
                            fill="#FFFFFF"
                            className="font-mono"
                          >
                            H⁺
                          </text>
                        </g>

                        <g
                          className="anim-potassium-down"
                          style={{ animationDelay: `${idx * 0.45 + 0.8}s` }}
                        >
                          <circle
                            cx={px}
                            cy="92"
                            r="8"
                            fill="#FFFFFF"
                            stroke="#64748B"
                            strokeWidth="1.4"
                          />
                          <text
                            x={px}
                            y="92.5"
                            textAnchor="middle"
                            dominantBaseline="central"
                            fontSize="8.5"
                            fontWeight="600"
                            fill="#475569"
                            className="font-mono"
                          >
                            K⁺
                          </text>
                        </g>
                      </g>
                    )}

                    {idx === 1 && !pumpsLocked && (
                      <text
                        x={px}
                        y="148"
                        textAnchor="middle"
                        fontSize="10"
                        fontWeight="600"
                        fill="#475569"
                        className="font-mono"
                      >
                        {scienceMode ? 'H⁺/K⁺ ATPase Pump' : 'Acid Pump Door'}
                      </text>
                    )}

                    {/* Locked active indigo drug key */}
                    {pumpsLocked && (
                      <g
                        className="anim-key-lock"
                        style={{ animationDelay: `${idx * 120}ms` }}
                      >
                        <rect
                          x={px - 10}
                          y="105"
                          width="20"
                          height="24"
                          rx="4"
                          fill={isCalm ? '#0D9488' : '#4F46E5'}
                        />
                        <circle
                          cx={px}
                          cy="137"
                          r="11.5"
                          fill={isCalm ? '#0D9488' : '#4F46E5'}
                          stroke="#FFFFFF"
                          strokeWidth="2"
                        />
                        <text
                          x={px}
                          y="137.5"
                          textAnchor="middle"
                          dominantBaseline="central"
                          fontSize="8.5"
                          fontWeight="700"
                          fill="#FFFFFF"
                          className="font-mono"
                        >
                          {scienceMode ? 'S–S' : 'OFF'}
                        </text>
                        {idx === 1 && (
                          <text
                            x={px}
                            y="164"
                            textAnchor="middle"
                            fontSize="10.5"
                            fontWeight="600"
                            fill={isCalm ? '#0F766E' : '#3730A3'}
                          >
                            {scienceMode
                              ? 'Covalent disulfide bond locked'
                              : 'Key snapped inside lock'}
                          </text>
                        )}
                      </g>
                    )}
                  </g>
                ))}

                {/* STAGE 1: Inactive drug drifting up from blood */}
                {activeStep === 1 && (
                  <g>
                    {[190, 320, 450].map((mx, i) => (
                      <g key={mx}>
                        <path
                          d={`M${mx},310 L${mx},252 M${mx - 6},260 L${mx},250 L${mx + 6},260`}
                          fill="none"
                          stroke="#4F46E5"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          opacity="0.65"
                        />
                        <g
                          className="anim-float-slow"
                          style={{ animationDelay: `${i * 0.5}s` }}
                        >
                          <polygon
                            points={`${mx},${204 - 16} ${mx + 14},${204 - 8} ${mx + 14},${204 + 8} ${mx},${204 + 16} ${mx - 14},${204 + 8} ${mx - 14},${204 - 8}`}
                            fill="#FFFFFF"
                            stroke="#4F46E5"
                            strokeWidth="2.4"
                          />
                          <text
                            x={mx}
                            y="204.5"
                            textAnchor="middle"
                            dominantBaseline="central"
                            fontSize="9"
                            fontWeight="700"
                            fill="#4F46E5"
                            className="font-mono"
                          >
                            OM
                          </text>
                        </g>
                      </g>
                    ))}
                    <text
                      x="320"
                      y="242"
                      textAnchor="middle"
                      fontSize="11.5"
                      fontWeight="600"
                      fill="#3730A3"
                    >
                      {scienceMode
                        ? 'Neutral prodrug diffuses silently into parietal cell'
                        : 'Asleep Omeprazole arrives safely from bloodstream'}
                    </text>
                  </g>
                )}

                {/* STAGE 2: Acid rearranges prodrug into active indigo sulfenamide */}
                {isActivating && (
                  <g>
                    <g transform="translate(200, 185)">
                      <polygon
                        points="0,-20 18,-10 18,10 0,20 -18,10 -18,-10"
                        fill="#FFFFFF"
                        stroke="#4F46E5"
                        strokeWidth="2.5"
                      />
                      <text
                        y="1"
                        textAnchor="middle"
                        dominantBaseline="central"
                        fontSize="10"
                        fontWeight="700"
                        fill="#4F46E5"
                        className="font-mono"
                      >
                        OM
                      </text>
                      <text
                        y="36"
                        textAnchor="middle"
                        fontSize="10.5"
                        fontWeight="500"
                        fill="#475569"
                      >
                        {scienceMode ? 'Prodrug (inactive)' : 'Sleeper Agent (off)'}
                      </text>
                    </g>

                    <g>
                      <line
                        x1="234"
                        y1="185"
                        x2="394"
                        y2="185"
                        stroke="#F97316"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      />
                      <path
                        d="M386,177 L396,185 L386,193"
                        fill="none"
                        stroke="#F97316"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <rect x="262" y="164" width="114" height="20" rx="6" fill="#F97316" />
                      <text
                        x="319"
                        y="174.5"
                        textAnchor="middle"
                        dominantBaseline="central"
                        fontSize="10"
                        fontWeight="600"
                        fill="#FFFFFF"
                        className="font-mono"
                      >
                        + H⁺ Acid Trigger
                      </text>
                    </g>

                    <g transform="translate(442, 185)" className="anim-float-slow">
                      <circle r="22" fill="#4F46E5" />
                      <rect x="-5" y="-34" width="10" height="16" rx="3" fill="#4F46E5" />
                      <text
                        y="1"
                        textAnchor="middle"
                        dominantBaseline="central"
                        fontSize="10"
                        fontWeight="700"
                        fill="#FFFFFF"
                        className="font-mono"
                      >
                        ON
                      </text>
                      <text
                        y="38"
                        textAnchor="middle"
                        fontSize="10.5"
                        fontWeight="600"
                        fill="#3730A3"
                      >
                        {scienceMode ? 'Active sulfenamide' : 'Active lock-key shape'}
                      </text>
                    </g>
                  </g>
                )}

                {activeStep === 3 && (
                  <g>
                    {PUMP_X.map((px) => (
                      <line
                        key={px}
                        x1={px}
                        y1="196"
                        x2={px}
                        y2="155"
                        stroke="#4F46E5"
                        strokeWidth="1.6"
                        strokeDasharray="3 3"
                        opacity="0.6"
                      />
                    ))}
                    <text
                      x="320"
                      y="214"
                      textAnchor="middle"
                      fontSize="11.5"
                      fontWeight="600"
                      fill="#3730A3"
                    >
                      Acid pumps jammed shut — H⁺ ions blocked inside
                    </text>
                  </g>
                )}

                {isCalm && (
                  <g>
                    <text
                      x="320"
                      y="206"
                      textAnchor="middle"
                      fontSize="12"
                      fontWeight="500"
                      fill="#0F766E"
                    >
                      Gentle acid remains for digestion · Up to 90% drop achieved
                    </text>
                    <text x="320" y="224" textAnchor="middle" fontSize="10.5" fill="#64748B">
                      Body naturally builds brand-new pumps overnight (~24 hrs)
                    </text>
                  </g>
                )}
              </svg>
            </div>

            {/* Right Control & Explanation Deck */}
            <div className="lg:col-span-5 xl:col-span-4 p-6 sm:p-7 flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="font-mono text-xs font-medium text-[#4F46E5]">
                    Stage {current.step} of {STEPS.length}
                  </span>
                  {/* Progress Dots */}
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    {STEPS.map((s) => (
                      <button
                        key={s.step}
                        type="button"
                        onClick={() => handleStepSelect(s.step)}
                        className={`h-2 rounded-full transition-all cursor-pointer ${
                          s.step === activeStep
                            ? 'w-5 bg-[#4F46E5]'
                            : s.step < activeStep
                              ? 'w-2 bg-[#0D9488]'
                              : 'w-2 bg-[#E2E8F0]'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0F172A] mt-1">
                  {scienceMode ? current.titleScience : current.titlePlain}
                </h3>
                <p className="text-sm font-medium text-[#64748B] mt-1 italic">
                  “{current.metaphor}”
                </p>

                <p className="text-sm sm:text-[15px] text-[#334155] leading-relaxed mt-4">
                  {scienceMode ? current.bodyScience : current.bodyPlain}
                </p>
              </div>

              {/* Acid Output Bar + Back / Next Buttons */}
              <div>
                <div className="pt-4 border-t border-[#E6E3DC]">
                  <div className="flex items-baseline justify-between gap-2 mb-2">
                    <span className="text-xs font-medium text-[#64748B]">
                      Acid production level
                    </span>
                    <span
                      className={`font-mono text-sm font-semibold tabular-nums ${
                        current.acidOutput <= 25
                          ? 'text-[#0F766E]'
                          : 'text-[#C2410C]'
                      }`}
                    >
                      {current.acidOutput}%
                    </span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-[#F3F2EE] overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ease-out ${
                        current.acidOutput <= 25
                          ? 'bg-[#0D9488]'
                          : 'bg-[#F97316]'
                      }`}
                      style={{ width: `${current.acidOutput}%` }}
                    />
                  </div>
                  <p className="text-xs text-[#64748B] mt-1.5">
                    {current.acidLabel}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 mt-5">
                  <button
                    type="button"
                    onClick={() => {
                      setIsPlaying(false);
                      setActiveStep((p) => Math.max(1, p - 1));
                    }}
                    disabled={activeStep === 1}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg border border-[#E6E3DC] bg-white text-sm font-medium text-[#0F172A] hover:bg-[#F3F2EE] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsPlaying(false);
                      setActiveStep((p) => Math.min(STEPS.length, p + 1));
                    }}
                    disabled={activeStep === STEPS.length}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#4F46E5] hover:bg-[#3730A3] disabled:opacity-40 disabled:cursor-not-allowed text-sm font-medium text-white transition-colors cursor-pointer"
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
