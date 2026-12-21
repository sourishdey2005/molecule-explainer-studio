import { useState } from 'react';
import { CheckCircle2, XCircle, Award, RotateCcw } from 'lucide-react';

const QUESTIONS = [
  {
    id: 'b1',
    question: 'Does Bevacizumab attack cancer cells directly, or block something else?',
    options: [
      { id: 'a', text: 'It directly slices DNA inside tumour cells' },
      { id: 'b', text: 'It intercepts VEGF-A messenger proteins so tumours can’t grow new blood vessels' },
      { id: 'c', text: 'It turns off stomach acid production' },
    ],
    correctId: 'b',
    plain: 'It acts like a precision roadblock—grabbing floating VEGF flares before they tell nearby blood vessels to sprout into the tumour.',
    science: 'Bevacizumab neutralizes extracellular VEGF-A ligands, preventing VEGFR-2 activation and pathological angiogenesis rather than acting directly as a cytotoxic agent.',
  },
  {
    id: 'b2',
    question: 'Why is Bevacizumab engineered to be 93% human and only 7% mouse?',
    options: [
      { id: 'a', text: 'So the patient’s immune system recognizes it as friendly and doesn’t attack it' },
      { id: 'b', text: 'So it can be swallowed as a dry tablet' },
      { id: 'c', text: 'To make it smaller than Omeprazole' },
    ],
    correctId: 'a',
    plain: 'That humanised frame prevents your immune system from rejecting it—and lets your body recycle it for ~20 days per dose!',
    science: 'CDR-grafting onto a human IgG1 scaffold minimizes immunogenicity while enabling FcRn-mediated recycling that extends serum t½ to ~20 days.',
  },
  {
    id: 'b3',
    question: 'Why is it given only once every 2–3 weeks via IV drip?',
    options: [
      { id: 'a', text: 'Because it gets stored inside stomach acid' },
      { id: 'b', text: 'It enters 100% into the bloodstream and has a long ~20-day half-life' },
      { id: 'c', text: 'Because it evaporates if given daily' },
    ],
    correctId: 'b',
    plain: 'Its massive size demands an IV drip, and your body keeps half the dose circulating for roughly three full weeks.',
    science: 'IV infusion achieves 100% bioavailability, and its ~20-day elimination half-life maintains therapeutic anti-VEGF trough concentrations on q2w or q3w schedules.',
  },
];

export function BevacizumabQuiz({ scienceMode }: { scienceMode: boolean }) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const score = QUESTIONS.reduce((s, q) => s + (answers[q.id] === q.correctId ? 1 : 0), 0);
  const done = Object.keys(answers).length === QUESTIONS.length;

  return (
    <section id="beva-quiz" className="py-20 sm:py-24 bg-white/50">
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#C2410C] mb-3">
              05. Knowledge Check · Bevacizumab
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
                    let cls = 'border-[#E6E3DC] bg-[#FAF9F6]/60 text-[#0F172A] hover:border-[#F97316]';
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
              <div className="w-12 h-12 rounded-xl bg-[#F97316] flex items-center justify-center shrink-0">
                <Award className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="font-mono text-xs text-[#FDBA74] uppercase tracking-wider">
                  Bevacizumab Complete · {score}/{QUESTIONS.length}
                </p>
                <h3 className="font-display text-xl font-bold mt-1">
                  You’ve completed all three landmark molecules!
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
