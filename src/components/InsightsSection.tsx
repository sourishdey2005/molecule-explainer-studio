import { useState } from 'react';

interface InsightsSectionProps {
  scienceMode: boolean;
}

// Continuous smooth pharmacological approximation curves (0..24 hours)
function getAntacidRelief(h: number): number {
  if (h <= 0) return 0;
  if (h < 0.15) return Math.round((h / 0.15) * 90);
  if (h < 0.6) return Math.round(90 - ((h - 0.15) / 0.45) * 14);
  if (h < 2.2) return Math.round(Math.max(0, 76 * Math.exp(-(h - 0.6) * 2.1)));
  return 0;
}

function getOmeprazoleRelief(h: number): number {
  if (h <= 0) return 0;
  if (h < 0.5) return Math.round((h / 0.5) * 12);
  if (h < 2.5) return Math.round(12 + (1 - Math.exp(-(h - 0.5) * 1.45)) * 78);
  if (h <= 12) return Math.round(85 + Math.sin(((h - 2.5) / 9.5) * Math.PI) * 5);
  return Math.round(85 - ((h - 12) / 12) * 18);
}

function getAntacidStatus(h: number, scienceMode: boolean): string {
  if (h === 0) return 'Dose just taken—waiting to hit stomach acid.';
  if (h < 0.5)
    return scienceMode
      ? 'Rapid acid-base neutralization underway in gastric lumen.'
      : 'Acts like a sponge—neutralizing existing acid within minutes.';
  if (h < 1.75)
    return 'Quick relief is fading as the stomach pumps fresh acid back in.';
  return 'Effect worn off. Occasional heartburn can return easily.';
}

function getOmeprazoleStatus(h: number, scienceMode: boolean): string {
  if (h === 0) return 'Swallowed intact—heading through stomach acid.';
  if (h < 0.75)
    return scienceMode
      ? 'Protected by enteric coating during gastric transit to duodenum.'
      : 'Still traveling safely inside its acid-proof raincoat.';
  if (h < 2.5)
    return scienceMode
      ? 'Sulfenamide is covalently binding active H⁺/K⁺ ATPase pumps.'
      : 'Waking up and locking down active acid pumps after your meal.';
  if (h < 20)
    return scienceMode
      ? 'Steady suppression. Full peak effect builds after 3–4 daily doses.'
      : 'Tap turned down steadily all day and evening (peaks by day 3–4).';
  return scienceMode
    ? 'De novo proton pump synthesis gradually restoring acid output.'
    : 'Body is slowly building fresh pumps overnight for tomorrow.';
}

const formatHourLabel = (h: number) => {
  if (h === 0) return 'Dose (0h)';
  if (h < 1) return `${Math.round(h * 60)} min`;
  const whole = Math.floor(h);
  const mins = Math.round((h - whole) * 60);
  if (mins === 0) return `Hour ${whole}`;
  return `${whole}h ${mins}m`;
};

const COMPARISON_ROWS = [
  {
    aspect: 'Everyday metaphor',
    antacid: 'A sponge mopping up a spill',
    omeprazole: 'Turning off the tap at the factory',
  },
  {
    aspect: 'How it starts',
    antacid: 'Very fast (~5 minutes)',
    omeprazole: 'Gradual (~1–2 hrs; peaks in 3–4 days)',
  },
  {
    aspect: 'How long it lasts',
    antacid: 'Short (~1–2 hours)',
    omeprazole: 'Sustained (up to 24 hours)',
  },
  {
    aspect: 'Best suited for',
    antacid: 'Occasional burn after a heavy meal',
    omeprazole: 'Frequent GERD or healing stomach ulcers',
  },
];

// Map hours (0..24) to SVG X coordinates (54..586)
const mapX = (hours: number) => 54 + (hours / 24) * 532;
const mapY = (pct: number) => 204 - (pct / 100) * 168;

// Generate polyline SVG path sampled across 0..24h
function buildCurvePath(fn: (h: number) => number): string {
  const pts: string[] = [];
  for (let i = 0; i <= 96; i++) {
    const h = (i / 96) * 24;
    const x = mapX(h).toFixed(1);
    const y = mapY(fn(h)).toFixed(1);
    pts.push(`${i === 0 ? 'M' : 'L'} ${x},${y}`);
  }
  return pts.join(' ');
}

const ANTACID_PATH = buildCurvePath(getAntacidRelief);
const OMEPRAZOLE_PATH = buildCurvePath(getOmeprazoleRelief);

export function InsightsSection({ scienceMode }: InsightsSectionProps) {
  const [hour, setHour] = useState<number>(6);

  const antacidPct = getAntacidRelief(hour);
  const omeprazolePct = getOmeprazoleRelief(hour);
  const markerX = mapX(hour);

  return (
    <section
      id="comparison"
      className="py-20 sm:py-24 border-b border-[#E6E3DC] bg-white/40"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-[#0F766E] mb-3">
            04. 24-Hour Comparison
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#0F172A]">
            Antacid vs. Omeprazole: Sponge vs. Off-Switch
          </h2>
          <p className="mt-4 text-base text-[#475569] leading-relaxed">
            Drag the timeline slider from Hour 0 to Hour 24 to watch how quick
            antacids (like Eno or Digene) compare against a daily capsule of
            Omeprazole.
          </p>
        </div>

        {/* Interactive 24-Hour Slider & Chart Card */}
        <div className="mt-10 bg-white border border-[#E6E3DC] shadow-[0_8px_30px_rgba(15,23,42,0.04)] rounded-2xl overflow-hidden">
          <div className="p-5 sm:p-8 bg-[#FAF9F6]/60">
            {/* Legend + Quick-jump hour pills */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
              <div className="flex flex-wrap items-center gap-5 text-xs font-medium">
                <span className="inline-flex items-center gap-2 text-[#C2410C]">
                  <span className="w-4 h-[3px] bg-[#F97316] inline-block rounded-full" />
                  Antacid (sponge · ~1–2 hrs)
                </span>
                <span className="inline-flex items-center gap-2 text-[#3730A3]">
                  <span className="w-4 h-[3px] bg-[#4F46E5] inline-block rounded-full" />
                  Omeprazole (off-switch · ~24 hrs)
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {[0.25, 1, 6, 12, 24].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setHour(preset)}
                    className={`px-2.5 py-1 rounded-md text-xs font-mono tabular-nums transition-colors cursor-pointer ${
                      Math.abs(hour - preset) < 0.05
                        ? 'bg-[#0F172A] text-white'
                        : 'bg-white border border-[#E6E3DC] text-[#475569] hover:text-[#0F172A]'
                    }`}
                  >
                    {preset < 1 ? '15m' : `${preset}h`}
                  </button>
                ))}
              </div>
            </div>

            {/* Live SVG Curve Chart */}
            <svg
              viewBox="0 0 620 242"
              className="w-full h-auto"
              role="img"
              aria-label="Interactive 24-hour chart comparing antacid relief peaking within 15 minutes and fading in 1 to 2 hours against Omeprazole suppressing acid steadily for 24 hours"
            >
              {[0, 50, 100].map((val) => {
                const y = mapY(val);
                return (
                  <g key={val}>
                    <line
                      x1="54"
                      y1={y}
                      x2="586"
                      y2={y}
                      stroke="#E6E3DC"
                      strokeWidth="1"
                      strokeDasharray={val === 0 ? 'none' : '4 4'}
                    />
                    <text
                      x="44"
                      y={y + 4}
                      textAnchor="end"
                      fontSize="10.5"
                      fill="#64748B"
                      className="font-mono"
                    >
                      {val}%
                    </text>
                  </g>
                );
              })}

              {[0, 6, 12, 18, 24].map((hr) => (
                <text
                  key={hr}
                  x={mapX(hr)}
                  y="228"
                  textAnchor="middle"
                  fontSize="10.5"
                  fill="#64748B"
                  className="font-mono"
                >
                  {hr === 0 ? '0h' : `${hr}h`}
                </text>
              ))}

              {/* Shaded area under Omeprazole curve */}
              <path
                d={`${OMEPRAZOLE_PATH} L ${mapX(24)},${mapY(0)} L ${mapX(0)},${mapY(0)} Z`}
                fill="#4F46E5"
                opacity="0.08"
              />

              {/* Antacid Curve */}
              <path
                d={ANTACID_PATH}
                fill="none"
                stroke="#F97316"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Omeprazole Curve */}
              <path
                d={OMEPRAZOLE_PATH}
                fill="none"
                stroke="#4F46E5"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Vertical Scrubber Line */}
              <line
                x1={markerX}
                y1={24}
                x2={markerX}
                y2={204}
                stroke="#0F172A"
                strokeWidth="1.5"
                strokeDasharray="3 3"
                opacity="0.55"
              />

              {/* Live Dots */}
              <circle
                cx={markerX}
                cy={mapY(antacidPct)}
                r="6.5"
                fill="#F97316"
                stroke="#FFFFFF"
                strokeWidth="2.5"
              />
              <circle
                cx={markerX}
                cy={mapY(omeprazolePct)}
                r="6.5"
                fill="#4F46E5"
                stroke="#FFFFFF"
                strokeWidth="2.5"
              />

              <text
                x="14"
                y="120"
                fontSize="10"
                fill="#64748B"
                transform="rotate(-90 14 120)"
                textAnchor="middle"
              >
                Acid relief / suppression
              </text>
            </svg>

            {/* Draggable 24-Hour Time Slider */}
            <div className="mt-4 px-1">
              <div className="flex items-center justify-between text-xs mb-2">
                <label
                  htmlFor="relief-time-slider"
                  className="font-medium text-[#0F172A]"
                >
                  Drag timeline: <span className="font-mono font-semibold text-[#4F46E5] tabular-nums">{formatHourLabel(hour)}</span>
                </label>
                <span className="text-[#64748B] font-mono tabular-nums">
                  0h → 24h after dose
                </span>
              </div>
              <input
                id="relief-time-slider"
                type="range"
                min={0}
                max={24}
                step={0.25}
                value={hour}
                onChange={(e) => setHour(parseFloat(e.target.value))}
                className="timeline-slider"
              />
            </div>

            {/* Live Status Readout Cards */}
            <div className="mt-6 grid sm:grid-cols-2 gap-4 pt-5 border-t border-[#E6E3DC]">
              <div className="p-4 rounded-xl bg-white border border-[#E6E3DC]">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-xs font-semibold text-[#C2410C]">
                    Antacid relief
                  </span>
                  <span className="font-mono text-lg font-bold text-[#C2410C] tabular-nums">
                    {antacidPct}%
                  </span>
                </div>
                <p className="text-sm text-[#475569] leading-relaxed mt-1.5">
                  {getAntacidStatus(hour, scienceMode)}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-white border border-[#E6E3DC]">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-xs font-semibold text-[#4F46E5]">
                    Omeprazole effect
                  </span>
                  <span className="font-mono text-lg font-bold text-[#4F46E5] tabular-nums">
                    {omeprazolePct}%
                  </span>
                </div>
                <p className="text-sm text-[#475569] leading-relaxed mt-1.5">
                  {getOmeprazoleStatus(hour, scienceMode)}
                </p>
              </div>
            </div>
          </div>

          {/* Unboxed Hairline Comparison Table */}
          <div className="overflow-x-auto border-t border-[#E6E3DC]">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E6E3DC] bg-white text-xs font-semibold text-[#64748B]">
                  <th className="py-3.5 px-6 w-[24%]">Feature</th>
                  <th className="py-3.5 px-6 text-[#C2410C] w-[38%]">
                    Antacids (e.g. Eno / Digene)
                  </th>
                  <th className="py-3.5 px-6 text-[#4F46E5] w-[38%]">
                    Omeprazole (PPI)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F3F2EE] text-sm">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.aspect} className="hover:bg-[#FAF9F6]/70">
                    <td className="py-3.5 px-6 font-medium text-[#0F172A]">
                      {row.aspect}
                    </td>
                    <td className="py-3.5 px-6 text-[#475569]">
                      {row.antacid}
                    </td>
                    <td className="py-3.5 px-6 text-[#0F172A]">
                      {row.omeprazole}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
