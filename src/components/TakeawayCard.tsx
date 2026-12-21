interface TakeawayCardProps {
  moleculeName: string;
  drugClass: string;
  target: string;
  sentencePlain: string;
  sentenceScience: string;
  accentHex: string;
  scienceMode: boolean;
}

export function TakeawayCard({
  moleculeName,
  drugClass,
  target,
  sentencePlain,
  sentenceScience,
  accentHex,
  scienceMode,
}: TakeawayCardProps) {
  return (
    <section
      aria-label={`The 10-second takeaway for ${moleculeName}`}
      className="py-12 sm:py-16 bg-[#FAF9F6]"
    >
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        <div className="bg-[#0F172A] text-white rounded-2xl p-7 sm:p-10 shadow-[0_16px_48px_rgba(15,23,42,0.14)] relative overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <p
              className="font-mono text-xs font-semibold tracking-wider uppercase"
              style={{ color: accentHex === '#4F46E5' ? '#A5B4FC' : accentHex === '#0D9488' ? '#5EEAD4' : '#FDBA74' }}
            >
              The 10-Second Takeaway
            </p>
            <span className="text-xs text-slate-400 font-mono">
              {drugClass} · Target: {target}
            </span>
          </div>

          <p className="font-display text-xl sm:text-2xl lg:text-[26px] font-semibold leading-snug tracking-[-0.015em] text-white">
            {scienceMode ? sentenceScience : sentencePlain}
          </p>
        </div>
      </div>
    </section>
  );
}
