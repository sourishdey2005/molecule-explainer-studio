import { useState } from 'react';
import { Clock, Droplets } from 'lucide-react';
import { HabitMicroToggle } from '../HabitMicroToggle';

export function InfusionWalkthrough({ scienceMode }: { scienceMode: boolean }) {
  const [doseType, setDoseType] = useState<'first' | 'later'>('first');

  // Build 21-day half-life decay curve (t1/2 ~ 20 days)
  const curvePts: string[] = [];
  for (let i = 0; i <= 60; i++) {
    const day = (i / 60) * 21;
    const x = 48 + (day / 21) * 524;
    const pct = 100 * Math.pow(0.5, day / 20);
    const y = 178 - (pct / 100) * 140;
    curvePts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)},${y.toFixed(1)}`);
  }
  const curvePath = curvePts.join(' ');

  return (
    <section
      id="beva-delivery"
      className="py-20 sm:py-24 border-b border-[#E6E3DC] bg-white/40"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-wide text-[#C2410C] mb-3">
              02. How It Is Taken
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#0F172A]">
              IV drip straight to the bloodstream—only once every 2–3 weeks
            </h2>
            <p className="mt-4 text-base text-[#475569] leading-relaxed">
              Because a 149 kDa antibody cannot survive digestion or cross the
              gut wall, it is delivered by intravenous (IV) infusion straight
              into a vein—giving 100% immediate bloodstream entry.
            </p>

            <div className="mt-6 flex flex-wrap p-1 rounded-lg bg-[#F3F2EE] gap-1 inline-flex">
              <button
                type="button"
                onClick={() => setDoseType('first')}
                className={`px-3.5 py-2 rounded-md text-xs sm:text-sm font-medium cursor-pointer transition-all ${
                  doseType === 'first' ? 'bg-[#0F172A] text-white shadow-xs' : 'text-[#64748B]'
                }`}
              >
                First Dose (~90 min)
              </button>
              <button
                type="button"
                onClick={() => setDoseType('later')}
                className={`px-3.5 py-2 rounded-md text-xs sm:text-sm font-medium cursor-pointer transition-all ${
                  doseType === 'later' ? 'bg-[#4F46E5] text-white shadow-xs' : 'text-[#64748B]'
                }`}
              >
                Later Doses (30–60 min)
              </button>
            </div>

            <div className="mt-6 space-y-3">
              <div className="flex items-start gap-3 p-4 rounded-xl bg-[#FAF9F6] border border-[#E6E3DC]">
                <Clock className="w-4 h-4 text-[#4F46E5] shrink-0 mt-0.5" />
                <p className="text-sm text-[#475569] leading-relaxed">
                  {doseType === 'first'
                    ? 'The very first IV infusion runs slowly over ~90 minutes so clinicians can verify tolerance comfortably.'
                    : 'If the first dose goes smoothly, follow-up infusions shorten to 30–60 minutes every 2 to 3 weeks.'}
                </p>
              </div>
              <div className="flex items-start gap-3 p-4 rounded-xl bg-[#FAF9F6] border border-[#E6E3DC]">
                <Droplets className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" />
                <p className="text-sm text-[#475569] leading-relaxed">
                  {scienceMode
                    ? 'FcRn receptor-mediated recycling shields IgG1 antibodies from lysosomal degradation, yielding a mean terminal t½ of ~20 days.'
                    : 'Your body recycles human-shaped antibodies automatically—keeping half of the dose circulating for roughly 20 full days!'}
                </p>
              </div>
            </div>

            <HabitMicroToggle
              accentHex="#F97316"
              scienceMode={scienceMode}
              onSchedulePlain="Infusions every 2–3 weeks keep a steady patrol of Y-shaped antibodies in your bloodstream, continuously intercepting tumour distress signals."
              onScheduleScience="Q2w or q3w IV dosing maintains therapeutic trough concentrations above VEGF-A neutralization thresholds thanks to FcRn-mediated ~20-day half-life."
              missedPlain="Because Bevacizumab stays active in your bloodstream for weeks, a short delay (for travel or a mild cold) leaves strong backup protection circulating. Contact your care team to safely reschedule—they’ll adjust your calendar without rushing a double dose."
              missedScience="With a ~20-day elimination half-life, steady-state plasma levels decline gradually over days rather than hours. Care teams simply reschedule delayed cycles to align safely with paired regimens or surgical washout windows."
            />
          </div>

          {/* Right Half-Life SVG Chart */}
          <div className="lg:col-span-7 bg-white border border-[#E6E3DC] shadow-[0_8px_30px_rgba(15,23,42,0.04)] rounded-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-[#E6E3DC] flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-sm font-semibold text-[#0F172A]">
                Why Dosing Is Every 2–3 Weeks (~20-Day Half-Life)
              </h3>
              <span className="font-mono text-xs font-semibold text-[#4F46E5]">
                100% IV Bioavailability
              </span>
            </div>
            <div className="p-5 sm:p-6 bg-[#FAF9F6]/60">
              <svg viewBox="0 0 600 220" className="w-full h-auto" role="img" aria-label="20-day half-life decay curve of Bevacizumab showing nearly half remaining at Day 20">
                {[0, 50, 100].map((v) => {
                  const y = 178 - (v / 100) * 140;
                  return (
                    <g key={v}>
                      <line x1="48" y1={y} x2="572" y2={y} stroke="#E6E3DC" strokeDasharray={v === 0 ? 'none' : '4 4'} />
                      <text x="40" y={y + 4} textAnchor="end" fontSize="10" fill="#64748B" className="font-mono">
                        {v}%
                      </text>
                    </g>
                  );
                })}
                <path d={`${curvePath} L 572,178 L 48,178 Z`} fill="#4F46E5" opacity="0.1" />
                <path d={curvePath} fill="none" stroke="#4F46E5" strokeWidth="3.2" strokeLinecap="round" />

                {/* Half-life callout dot near Day 20 */}
                <circle cx={48 + (20 / 21) * 524} cy={178 - 70} r="6.5" fill="#F97316" stroke="#FFFFFF" strokeWidth="2.5" />
                <text x={48 + (20 / 21) * 524 - 10} y={178 - 84} textAnchor="end" fontSize="11" fontWeight="600" fill="#C2410C">
                  ~50% still active at Day 20
                </text>

                {[0, 7, 14, 21].map((d) => (
                  <text key={d} x={48 + (d / 21) * 524} y="200" textAnchor="middle" fontSize="10.5" fill="#64748B" className="font-mono">
                    {d === 0 ? 'IV Day 0' : `Day ${d}`}
                  </text>
                ))}
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
