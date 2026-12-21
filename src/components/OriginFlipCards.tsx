import { useState } from 'react';
import { RotateCw } from 'lucide-react';

interface FlipCardData {
  id: string;
  kicker: string;
  frontTitle: string;
  frontTeaser: string;
  backPlain: string;
  backScience: string;
  yearOrTag: string;
  accent: 'indigo' | 'teal' | 'coral';
}

const FLIP_CARDS: FlipCardData[] = [
  {
    id: 'discovery',
    kicker: 'Origin story',
    frontTitle: 'From Lab Curiosity to Breakthrough',
    frontTeaser:
      'How a Swedish research team went hunting for the stomach’s exact acid switch in the late 1970s.',
    backPlain:
      'Scientists at Astra (now AstraZeneca) in Gothenburg, Sweden spent years hunting for the tiny molecular engine making stomach acid. Once they spotted it, they built a clever molecule that sleeps in the blood and wakes up only inside acid.',
    backScience:
      'Synthesized in 1979 by Astra/Hässle chemists led by Ivan Östholm’s team (with clinical development by Lars Olbe and colleagues), Omeprazole exploited the newly identified gastric H⁺/K⁺ ATPase enzyme.',
    yearOrTag: 'Late 1970s · Sweden',
    accent: 'indigo',
  },
  {
    id: 'surgery',
    kicker: 'Medical impact',
    frontTitle: 'Replacing Surgery with a Pill',
    frontTeaser:
      'Before 1988, stubborn ulcers often meant weeks in a hospital bed—or major abdominal surgery.',
    backPlain:
      'Before Omeprazole launched as Losec (later Prilosec) in 1988, severe stomach ulcers often forced doctors to cut the nerves telling the stomach to make acid—or remove part of the stomach entirely. One daily capsule changed that overnight.',
    backScience:
      'Following its 1988 European launch, Omeprazole—the world’s first PPI—cut vagotomy and gastrectomy rates dramatically, and paired with H. pylori eradication (2005 Nobel Prize) made peptic ulcers curable.',
    yearOrTag: '1988 · Losec / Prilosec',
    accent: 'teal',
  },
  {
    id: 'timing',
    kicker: 'Everyday science fact',
    frontTitle: 'Why Timing Before Breakfast Matters',
    frontTeaser:
      'Swallowing it at the right moment makes the exact same capsule noticeably more effective.',
    backPlain:
      'Omeprazole can only jam acid pumps that are actively running! Overnight, most pumps take a nap. Eating breakfast flips them all ON—so taking your capsule 30–60 minutes earlier lets the drug wait in your bloodstream right as they open.',
    backScience:
      'Meals stimulate maximal recruitment of H⁺/K⁺ ATPase pumps from cytoplasmic tubulovesicles into the acidic canaliculus. Peak plasma Omeprazole (~30–60 min post-dose) must coincide with active acid secretion.',
    yearOrTag: '30–60 min pre-meal',
    accent: 'coral',
  },
];

interface OriginFlipCardsProps {
  scienceMode: boolean;
}

export function OriginFlipCards({ scienceMode }: OriginFlipCardsProps) {
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});

  const toggleFlip = (id: string) => {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section className="py-20 sm:py-24 border-b border-[#E6E3DC]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-[#0F766E] mb-3">
            05. Origin Story & Fun Science Facts
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#0F172A]">
            Three stories behind the capsule
          </h2>
          <p className="mt-4 text-base text-[#475569] leading-relaxed">
            Click any card below to flip it over and reveal the discovery,
            history, and timing trick behind Omeprazole.
          </p>
        </div>

        <div className="mt-10 grid md:grid-cols-3 gap-6">
          {FLIP_CARDS.map((card) => {
            const isFlipped = Boolean(flippedIds[card.id]);
            const accentText =
              card.accent === 'indigo'
                ? 'text-[#4F46E5]'
                : card.accent === 'coral'
                  ? 'text-[#C2410C]'
                  : 'text-[#0F766E]';
            const backBg =
              card.accent === 'indigo'
                ? 'bg-[#4F46E5] text-white border-[#4F46E5]'
                : card.accent === 'coral'
                  ? 'bg-[#0F172A] text-white border-[#0F172A]'
                  : 'bg-[#0F766E] text-white border-[#0F766E]';

            return (
              <div key={card.id} className="flip-perspective h-[290px] sm:h-[305px]">
                <button
                  type="button"
                  onClick={() => toggleFlip(card.id)}
                  aria-pressed={isFlipped}
                  aria-label={`${card.frontTitle}. Click to ${isFlipped ? 'flip back' : 'read story'}`}
                  className={`flip-inner w-full h-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4F46E5] rounded-2xl ${
                    isFlipped ? 'is-flipped' : ''
                  }`}
                >
                  {/* FRONT FACE */}
                  <div className="flip-face bg-white border border-[#E6E3DC] shadow-[0_8px_30px_rgba(15,23,42,0.04)] rounded-2xl p-6 sm:p-7 flex flex-col justify-between">
                    <div>
                      <p className={`text-xs font-medium mb-3 ${accentText}`}>
                        {card.kicker}
                      </p>
                      <h3 className="font-display text-xl font-bold text-[#0F172A] leading-snug">
                        {card.frontTitle}
                      </h3>
                      <p className="text-sm text-[#475569] leading-relaxed mt-3">
                        {card.frontTeaser}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#F3F2EE] flex items-center justify-between gap-2 text-xs">
                      <span className="font-mono text-[#64748B]">
                        {card.yearOrTag}
                      </span>
                      <span className={`inline-flex items-center gap-1.5 font-medium ${accentText}`}>
                        Flip card
                        <RotateCw className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>

                  {/* BACK FACE */}
                  <div className={`flip-face flip-back border rounded-2xl p-6 sm:p-7 flex flex-col justify-between shadow-[0_12px_32px_rgba(15,23,42,0.12)] ${backBg}`}>
                    <div>
                      <p className="text-xs font-mono opacity-80 mb-3">
                        {card.yearOrTag}
                      </p>
                      <p className="text-sm leading-relaxed opacity-95">
                        {scienceMode ? card.backScience : card.backPlain}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-white/20 flex items-center justify-between text-xs opacity-90">
                      <span className="font-medium">Pharmacology note</span>
                      <span className="inline-flex items-center gap-1.5 font-medium">
                        Flip back
                        <RotateCw className="w-3.5 h-3.5" />
                      </span>
                    </div>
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
