import { useState } from 'react';
import { CheckCircle2, XCircle, Award, RotateCcw } from 'lucide-react';

interface QuizQuestion {
  id: string;
  question: string;
  options: { id: string; text: string }[];
  correctId: string;
  explanationPlain: string;
  explanationScience: string;
}

const QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    question: 'Why does Omeprazole need an enteric coating on the capsule?',
    options: [
      { id: 'a', text: 'To make the pill taste sweeter when swallowing' },
      {
        id: 'b',
        text: 'To shield the medicine from being destroyed by stomach acid before it absorbs',
      },
      { id: 'c', text: 'To help it dissolve faster inside the mouth' },
    ],
    correctId: 'b',
    explanationPlain:
      'Raw stomach acid breaks Omeprazole down in minutes. The enteric coating acts like an acid-proof raincoat so the tiny beads reach your small intestine safely.',
    explanationScience:
      'Omeprazole is acid-labile. The pH-sensitive enteric polymer resists gastric acid (pH ~1.8) and releases the drug only in the duodenum (pH ≥ 6.0) for systemic absorption.',
  },
  {
    id: 'q2',
    question: 'What flips Omeprazole from “asleep” into its active form?',
    options: [
      { id: 'a', text: 'Stomach acid itself inside the acid-making cell' },
      { id: 'b', text: 'Warm water taken alongside the capsule' },
      { id: 'c', text: 'Oxygen inside your lungs' },
    ],
    correctId: 'a',
    explanationPlain:
      'That’s why it’s nicknamed a “sleeper agent.” Intense acid inside the stomach cell flips Omeprazole’s shape ON strictly where acid pumps are working.',
    explanationScience:
      'Omeprazole is an acid-activated prodrug. Inside the parietal cell’s canaliculus (pH ~1.0), protonation converts the sulfoxide into a reactive sulfenamide.',
  },
  {
    id: 'q3',
    question: 'Why is it best taken 30–60 minutes before breakfast?',
    options: [
      { id: 'a', text: 'It only works when mixed directly with coffee' },
      { id: 'b', text: 'It helps put the stomach to sleep overnight' },
      {
        id: 'c',
        text: 'Food wakes up acid pumps—and Omeprazole can only lock pumps that are ON',
      },
    ],
    correctId: 'c',
    explanationPlain:
      'Spot on! Taking it before your first meal lets Omeprazole wait in your bloodstream right as breakfast turns the stomach’s acid pumps on.',
    explanationScience:
      'Peak plasma concentration aligns with meal-stimulated activation of H⁺/K⁺ ATPase proton pumps, allowing maximal irreversible covalent binding.',
  },
];

interface QuizSectionProps {
  scienceMode: boolean;
}

export function QuizSection({ scienceMode }: QuizSectionProps) {
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const answeredCount = Object.keys(answers).length;
  const score = QUESTIONS.reduce(
    (sum, q) => sum + (answers[q.id] === q.correctId ? 1 : 0),
    0
  );
  const allComplete = answeredCount === QUESTIONS.length;

  const handleSelect = (qId: string, optionId: string) => {
    if (answers[qId]) return; // keep first answer locked for fair score
    setAnswers((prev) => ({ ...prev, [qId]: optionId }));
  };

  const resetQuiz = () => {
    setAnswers({});
  };

  return (
    <section id="quiz" className="py-20 sm:py-24 bg-white/50">
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-wide text-[#4F46E5] mb-3">
              06. Quick Check
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#0F172A]">
              Test your understanding
            </h2>
            <p className="mt-3 text-base text-[#475569] leading-relaxed">
              Three quick, zero-pressure questions to lock in how one tiny
              capsule stops heartburn at the source.
            </p>
          </div>

          <div className="text-sm font-mono font-semibold text-[#0F172A] tabular-nums">
            Score: {score} / {QUESTIONS.length}
          </div>
        </div>

        {/* Questions Stack */}
        <div className="mt-10 space-y-6">
          {QUESTIONS.map((q, idx) => {
            const chosen = answers[q.id];
            const isAnswered = Boolean(chosen);
            const isCorrect = chosen === q.correctId;

            return (
              <div
                key={q.id}
                className="bg-white border border-[#E6E3DC] shadow-[0_8px_24px_rgba(15,23,42,0.03)] rounded-2xl p-6 sm:p-7"
              >
                <p className="font-mono text-xs text-[#64748B] mb-1.5">
                  Question {idx + 1} of {QUESTIONS.length}
                </p>
                <h3 className="font-display text-lg font-semibold text-[#0F172A]">
                  {q.question}
                </h3>

                <div className="mt-4 space-y-2.5">
                  {q.options.map((opt) => {
                    const isPicked = chosen === opt.id;
                    const isRightOpt = opt.id === q.correctId;

                    let styleClass =
                      'border-[#E6E3DC] bg-[#FAF9F6]/60 text-[#0F172A] hover:border-[#4F46E5] hover:bg-white';
                    if (isAnswered) {
                      if (isRightOpt) {
                        styleClass =
                          'border-[#0D9488] bg-[#F0FDFA] text-[#0F766E] font-medium';
                      } else if (isPicked && !isRightOpt) {
                        styleClass =
                          'border-[#F97316] bg-[#FFF7ED] text-[#C2410C]';
                      } else {
                        styleClass =
                          'border-[#E6E3DC] bg-[#FAF9F6]/40 text-[#94A3B8]';
                      }
                    }

                    return (
                      <button
                        key={opt.id}
                        type="button"
                        disabled={isAnswered}
                        onClick={() => handleSelect(q.id, opt.id)}
                        className={`w-full text-left px-4 py-3 rounded-xl border text-sm flex items-center justify-between gap-3 transition-all ${
                          isAnswered ? 'cursor-default' : 'cursor-pointer'
                        } focus-visible:outline-2 focus-visible:outline-[#4F46E5] ${styleClass}`}
                      >
                        <span>{opt.text}</span>
                        {isAnswered && isRightOpt && (
                          <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0" />
                        )}
                        {isAnswered && isPicked && !isRightOpt && (
                          <XCircle className="w-4 h-4 text-[#F97316] shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Instant Feedback */}
                {isAnswered && (
                  <div
                    className={`mt-4 p-4 rounded-xl text-sm leading-relaxed ${
                      isCorrect
                        ? 'bg-[#F0FDFA] text-[#0F766E]'
                        : 'bg-[#FFF7ED] text-[#9A3412]'
                    }`}
                  >
                    <span className="font-semibold mr-1.5">
                      {isCorrect ? 'Spot on!' : 'Good try — here’s why:'}
                    </span>
                    {scienceMode ? q.explanationScience : q.explanationPlain}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Completion Badge */}
        {allComplete && (
          <div className="mt-8 bg-[#0F172A] text-white rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#0D9488] flex items-center justify-center shrink-0">
                <Award className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="font-mono text-xs text-[#5EEAD4] uppercase tracking-wider">
                  Quiz Complete · {score}/{QUESTIONS.length} Correct
                </p>
                <h3 className="font-display text-xl font-bold mt-1">
                  {score === QUESTIONS.length
                    ? 'You now know how Omeprazole works!'
                    : 'Great run—you’ve got the core science down.'}
                </h3>
                <p className="text-sm text-slate-300 mt-1">
                  {score === QUESTIONS.length
                    ? 'From enteric coating to acid-activated pump locking, you mastered every chapter.'
                    : 'Review the interactive diagrams above or retake the quiz anytime.'}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={resetQuiz}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-white text-[#0F172A] hover:bg-[#F3F2EE] text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors"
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
