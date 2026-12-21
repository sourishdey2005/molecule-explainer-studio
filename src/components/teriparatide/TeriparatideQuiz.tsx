import { useState } from 'react';
import { CheckCircle2, XCircle, Award, RotateCcw } from 'lucide-react';

const QUESTIONS = [
  {
    id: 't1',
    question: 'Why must Teriparatide be injected rather than swallowed as a tablet?',
    options: [
      { id: 'a', text: 'Because pills cannot enter bones at all' },
      { id: 'b', text: 'Stomach acid and enzymes would chop this 34-amino-acid chain up like food protein' },
      { id: 'c', text: 'Because it needs sunlight under the skin to turn on' },
    ],
    correctId: 'b',
    plain: 'As a peptide roughly 12× heavier than Omeprazole, digestive enzymes break it down into tiny pieces before it can ever reach your blood.',
    science: 'Gastric and intestinal proteases rapidly hydrolyze PTH(1–34), resulting in <1% oral bioavailability without parenteral delivery.',
  },
  {
    id: 't2',
    question: 'Why does a brief daily pulse build bone while constant high PTH removes it?',
    options: [
      { id: 'a', text: 'Brief spikes wake bone builders without keeping demolition cells stuck ON' },
      { id: 'b', text: 'Constant PTH dissolves bone because it stops blood flow' },
      { id: 'c', text: 'Daily pulses contain extra dietary calcium' },
    ],
    correctId: 'a',
    plain: 'That’s the Pulse Paradox! A short 1–3 hour nudge stimulates construction crews while avoiding the non-stop alarm that strips calcium.',
    science: 'Intermittent PTH(1–34) produces net anabolic osteoblast signaling; sustained elevation favors catabolic RANKL-driven osteoclast resorption.',
  },
  {
    id: 't3',
    question: 'How is Teriparatide different from standard osteoporosis pills like bisphosphonates?',
    options: [
      { id: 'a', text: 'It only slows down bone loss' },
      { id: 'b', text: 'It actively builds new bone (anabolic) rather than just slowing loss' },
      { id: 'c', text: 'It is a small molecule like Omeprazole' },
    ],
    correctId: 'b',
    plain: 'Standard pills put tape over the leak; Teriparatide actually lays down new bricks to reinforce weakened bone.',
    science: 'Teriparatide is an anabolic osteoblast stimulator, whereas bisphosphonates are antiresorptive agents targeting osteoclasts.',
  },
];

export function TeriparatideQuiz({ scienceMode }: { scienceMode: boolean }) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const score = QUESTIONS.reduce((s, q) => s + (answers[q.id] === q.correctId ? 1 : 0), 0);
  const done = Object.keys(answers).length === QUESTIONS.length;

  return (
    <section id="teri-quiz" className="py-20 sm:py-24 bg-white/50">
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#0F766E] mb-3">
              05. Knowledge Check · Teriparatide
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0F172A]">
              Quick 3-question check
            </h2>
          </div>
          <div className="text-sm font-mono font-semibold text-[#0F172A] tabular-nums">
            Score: {score} / {QUESTIONS.length}
          </div>
        </div>

        <div className="mt-10 space-y-6">
          {QUESTIONS.map((q, idx) => {
            const chosen = answers[q.id];
            const isAns = Boolean(chosen);
            const isRight = chosen === q.correctId;
            return (
              <div key={q.id} className="bg-white border border-[#E6E3DC] rounded-2xl p-6">
                <p className="font-mono text-xs text-[#64748B] mb-1">Question {idx + 1}</p>
                <h3 className="font-display text-lg font-semibold text-[#0F172A]">{q.question}</h3>
                <div className="mt-4 space-y-2.5">
                  {q.options.map((opt) => {
                    const isPicked = chosen === opt.id;
                    const rightOpt = opt.id === q.correctId;
                    let cls = 'border-[#E6E3DC] bg-[#FAF9F6]/60 text-[#0F172A] hover:border-[#0D9488]';
                    if (isAns) {
                      cls = rightOpt
                        ? 'border-[#0D9488] bg-[#F0FDFA] text-[#0F766E] font-medium'
                        : isPicked
                          ? 'border-[#F97316] bg-[#FFF7ED] text-[#C2410C]'
                          : 'border-[#E6E3DC] bg-[#FAF9F6]/40 text-[#94A3B8]';
                    }
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        disabled={isAns}
                        onClick={() => setAnswers((p) => ({ ...p, [q.id]: opt.id }))}
                        className={`w-full text-left px-4 py-3 rounded-xl border text-sm flex items-center justify-between gap-3 transition-all ${isAns ? 'cursor-default' : 'cursor-pointer'} ${cls}`}
                      >
                        <span>{opt.text}</span>
                        {isAns && rightOpt && <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0" />}
                        {isAns && isPicked && !rightOpt && <XCircle className="w-4 h-4 text-[#F97316] shrink-0" />}
                      </button>
                    );
                  })}
                </div>
                {isAns && (
                  <p className={`mt-4 p-4 rounded-xl text-sm ${isRight ? 'bg-[#F0FDFA] text-[#0F766E]' : 'bg-[#FFF7ED] text-[#9A3412]'}`}>
                    <strong className="mr-1.5">{isRight ? 'Spot on!' : 'Good try:'}</strong>
                    {scienceMode ? q.science : q.plain}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {done && (
          <div className="mt-8 bg-[#0F172A] text-white rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#0D9488] flex items-center justify-center shrink-0">
                <Award className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="font-mono text-xs text-[#5EEAD4] uppercase tracking-wider">
                  Teriparatide Complete · {score}/{QUESTIONS.length}
                </p>
                <h3 className="font-display text-xl font-bold mt-1">
                  You’ve mastered the Pulse Paradox!
                </h3>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setAnswers({})}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white text-[#0F172A] text-sm font-medium cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              Retake Quiz
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
