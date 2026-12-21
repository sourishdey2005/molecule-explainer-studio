import { useState } from 'react';
import { RotateCw } from 'lucide-react';

export function PulseParadoxSection({ scienceMode }: { scienceMode: boolean }) {
  // Slider 0 = Brief daily pulse (Teriparatide), 100 = Continuous high PTH
  const [exposure, setExposure] = useState<number>(12);
  const [flipped, setFlipped] = useState<Record<string, boolean>>({});

  const isContinuous = exposure >= 55;

  const flip = (id: string) => setFlipped((p) => ({ ...p, [id]: !p[id] }));

  // Build curve dynamically based on slider exposure
  const curvePts: string[] = [];
  for (let i = 0; i <= 80; i++) {
    const t = (i / 80) * 24;
    const x = 50 + (t / 24) * 530;
    const pulseVal = Math.exp(-Math.pow((t - 2) / 1.4, 2)) * 88;
    const contVal = 72 + Math.sin(t * 0.5) * 3;
    const blend = exposure / 100;
    const yVal = pulseVal * (1 - blend) + contVal * blend;
    const y = 186 - (yVal / 100) * 145;
    curvePts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)},${y.toFixed(1)}`);
  }
  const curvePath = curvePts.join(' ');

  return (
    <section
      id="teri-comparison"
      className="py-20 sm:py-24 border-b border-[#E6E3DC] bg-white/40"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-10">
        <div>
          <p className="text-xs font-medium tracking-wide text-[#0F766E] mb-3">
            04. The Pulse Paradox & Insights
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#0F172A]">
            Same hormone—opposite results depending on timing
          </h2>
        </div>

        {/* Interactive Pulse vs Continuous Slider */}
        <div className="bg-white border border-[#E6E3DC] shadow-[0_8px_30px_rgba(15,23,42,0.04)] rounded-2xl p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
            <div>
              <h3 className="font-display text-lg font-bold text-[#0F172A]">
                {isContinuous
                  ? 'Continuous High PTH — Strips Calcium Away'
                  : 'Brief Daily Pulse (Teriparatide) — Builds New Bone'}
              </h3>
              <p className="text-sm text-[#475569] mt-1">
                {isContinuous
                  ? scienceMode
                    ? 'Sustained hyperparathyroidism stimulates continuous RANKL expression, driving osteoclast-mediated catabolic bone loss.'
                    : 'When the alarm stays stuck ON all day, your body panics and raids calcium right out of your skeleton.'
                  : scienceMode
                    ? 'Intermittent 1–3 hr pulses preferentially stimulate osteoblast survival and bone formation over resorption.'
                    : 'A quick 1–3 hour nudge wakes up builder cells cleanly—then shuts off before demolition ramps up.'}
              </p>
            </div>
            <span
              className={`font-mono text-xs font-semibold px-3 py-1 rounded-lg ${
                isContinuous
                  ? 'bg-[#FFF7ED] text-[#C2410C]'
                  : 'bg-[#F0FDFA] text-[#0F766E]'
              }`}
            >
              {isContinuous ? 'Net effect: Bone LOSS' : 'Net effect: Bone GAIN'}
            </span>
          </div>

          <svg viewBox="0 0 620 215" className="w-full h-auto" role="img" aria-label="Interactive chart demonstrating the PTH Pulse Paradox">
            {[0, 50, 100].map((v) => {
              const y = 186 - (v / 100) * 145;
              return (
                <line
                  key={v}
                  x1="50"
                  y1={y}
                  x2="580"
                  y2={y}
                  stroke="#E6E3DC"
                  strokeDasharray={v === 0 ? 'none' : '4 4'}
                />
              );
            })}
            <path
              d={`${curvePath} L 580,186 L 50,186 Z`}
              fill={isContinuous ? '#F97316' : '#0D9488'}
              opacity="0.12"
            />
            <path
              d={curvePath}
              fill="none"
              stroke={isContinuous ? '#F97316' : '#0D9488'}
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            {[0, 6, 12, 18, 24].map((hr) => (
              <text
                key={hr}
                x={50 + (hr / 24) * 530}
                y="206"
                textAnchor="middle"
                fontSize="10.5"
                fill="#64748B"
                className="font-mono"
              >
                {hr}h
              </text>
            ))}
          </svg>

          <div className="mt-4 px-1">
            <div className="flex justify-between text-xs mb-2 text-[#475569]">
              <button type="button" onClick={() => setExposure(0)} className="font-medium text-[#0F766E] cursor-pointer">
                ← Brief Daily Pulse
              </button>
              <button type="button" onClick={() => setExposure(100)} className="font-medium text-[#C2410C] cursor-pointer">
                Constant High PTH →
              </button>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={exposure}
              aria-label="Slide between brief daily hormone pulse and continuous hormone exposure"
              onChange={(e) => setExposure(Number(e.target.value))}
              className="timeline-slider"
            />
          </div>
        </div>

        {/* 2 Flip Cards: Anabolic vs Antiresorptive */}
        <div className="grid md:grid-cols-2 gap-6">
          {[
            {
              id: 'anabolic',
              kicker: 'Teriparatide (Anabolic)',
              title: 'The Bricklayer: Actively Builds New Bone',
              teaser: 'Flip to see why doctors reserve it for severe osteoporosis.',
              backPlain:
                'Instead of just slowing down bone loss, Teriparatide hires extra construction workers to actively lay fresh bricks—actually adding new bone volume in fragile spines and hips.',
              backScience:
                'Anabolic agents stimulate de novo osteoblastic bone formation, improving trabecular microarchitecture rather than solely suppressing bone turnover.',
              bg: 'bg-[#0F766E] border-[#0F766E]',
              accent: 'text-[#0F766E]',
            },
            {
              id: 'bisphos',
              kicker: 'Bisphosphonates (Antiresorptive)',
              title: 'The Leak Tape: Slows Down Bone Loss',
              teaser: 'Flip to compare standard weekly osteoporosis pills.',
              backPlain:
                'Common pills like alendronate act like putting tape over a leak—they calm down the demolition crew so you stop losing bone, but they don’t actively lay large new stacks of fresh bricks.',
              backScience:
                'Bisphosphonates inhibit osteoclast farnesyl pyrophosphate synthase, decreasing resorption and preserving existing BMD, often used sequentially after Teriparatide to lock in gains.',
              bg: 'bg-[#0F172A] border-[#0F172A]',
              accent: 'text-[#4F46E5]',
            },
          ].map((c) => {
            const isF = Boolean(flipped[c.id]);
            return (
              <div key={c.id} className="flip-perspective h-[250px]">
                <button
                  type="button"
                  onClick={() => flip(c.id)}
                  className={`flip-inner w-full h-full text-left cursor-pointer rounded-2xl ${isF ? 'is-flipped' : ''}`}
                >
                  <div className="flip-face bg-white border border-[#E6E3DC] shadow-[0_8px_24px_rgba(15,23,42,0.04)] rounded-2xl p-6 flex flex-col justify-between">
                    <div>
                      <p className={`text-xs font-medium mb-2 ${c.accent}`}>{c.kicker}</p>
                      <h3 className="font-display text-xl font-bold text-[#0F172A]">{c.title}</h3>
                      <p className="text-sm text-[#475569] mt-2">{c.teaser}</p>
                    </div>
                    <span className={`inline-flex items-center gap-1.5 text-xs font-medium ${c.accent}`}>
                      Flip card <RotateCw className="w-3.5 h-3.5" />
                    </span>
                  </div>
                  <div className={`flip-face flip-back border text-white rounded-2xl p-6 flex flex-col justify-between ${c.bg}`}>
                    <p className="text-sm leading-relaxed opacity-95">
                      {scienceMode ? c.backScience : c.backPlain}
                    </p>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium opacity-85">
                      Flip back <RotateCw className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
