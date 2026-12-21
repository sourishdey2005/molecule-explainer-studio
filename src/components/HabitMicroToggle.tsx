import { useState } from 'react';
import { CalendarCheck, AlertCircle } from 'lucide-react';

interface HabitMicroToggleProps {
  accentHex: string;
  onSchedulePlain: string;
  onScheduleScience: string;
  missedPlain: string;
  missedScience: string;
  scienceMode: boolean;
}

export function HabitMicroToggle({
  accentHex,
  onSchedulePlain,
  onScheduleScience,
  missedPlain,
  missedScience,
  scienceMode,
}: HabitMicroToggleProps) {
  const [tab, setTab] = useState<'schedule' | 'missed'>('schedule');
  const isSchedule = tab === 'schedule';

  return (
    <div className="mt-5 rounded-xl border border-[#E6E3DC] bg-white p-4 shadow-[0_4px_16px_rgba(15,23,42,0.03)]">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <span className="text-xs font-semibold text-[#0F172A]">
          Real-world habit
        </span>
        <div
          role="tablist"
          aria-label="On schedule versus missed dose explanation"
          className="inline-flex p-0.5 rounded-lg bg-[#F3F2EE]"
        >
          <button
            role="tab"
            type="button"
            aria-selected={isSchedule}
            onClick={() => setTab('schedule')}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11.5px] font-medium whitespace-nowrap transition-all cursor-pointer ${
              isSchedule
                ? 'bg-white text-[#0F172A] shadow-xs'
                : 'text-[#64748B] hover:text-[#0F172A]'
            }`}
          >
            <CalendarCheck className="w-3.5 h-3.5 shrink-0" style={{ color: isSchedule ? accentHex : undefined }} />
            On Schedule
          </button>
          <button
            role="tab"
            type="button"
            aria-selected={!isSchedule}
            onClick={() => setTab('missed')}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11.5px] font-medium whitespace-nowrap transition-all cursor-pointer ${
              !isSchedule
                ? 'bg-white text-[#C2410C] shadow-xs'
                : 'text-[#64748B] hover:text-[#0F172A]'
            }`}
          >
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            What If I Miss a Dose?
          </button>
        </div>
      </div>

      <p className="text-sm text-[#475569] leading-relaxed">
        {isSchedule
          ? scienceMode
            ? onScheduleScience
            : onSchedulePlain
          : scienceMode
            ? missedScience
            : missedPlain}
      </p>
    </div>
  );
}
