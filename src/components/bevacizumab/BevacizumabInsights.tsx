import { useState } from 'react';
import { RotateCw } from 'lucide-react';

const COMP_ROWS = [
  {
    aspect: 'Everyday metaphor',
    chemo: 'Broad storm sweeping through fast-growing cells',
    beva: 'Precision roadblock cutting off the supply highway',
  },
  {
    aspect: 'Primary target',
    chemo: 'DNA / division machinery (cancer, hair, gut lining)',
    beva: 'Floating VEGF-A signal outside the cell',
  },
  {
    aspect: 'Why pair both?',
    chemo: 'Shrinks tumour cells directly',
    beva: 'Normalises leaky vessels so chemo penetrates deeper',
  },
];

export function BevacizumabInsights({ scienceMode }: { scienceMode: boolean }) {
  const [flipped, setFlipped] = useState<Record<string, boolean>>({});
  const toggle = (id: string) => setFlipped((p) => ({ ...p, [id]: !p[id] }));

  return (
    <section
      id="beva-comparison"
      className="py-20 sm:py-24 border-b border-[#E6E3DC] bg-white/40"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-10">
        <div>
          <p className="text-xs font-medium tracking-wide text-[#C2410C] mb-3">
            04. Insights & Discovery Story
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#0F172A]">
            Precision roadblock vs. broad storm
          </h2>
        </div>

        {/* Comparison Table Card */}
        <div className="bg-white border border-[#E6E3DC] shadow-[0_8px_30px_rgba(15,23,42,0.04)] rounded-2xl overflow-hidden">
          <div className="p-6 border-b border-[#E6E3DC]">
            <h3 className="font-display text-lg font-bold text-[#0F172A]">
              Targeted Anti-Angiogenic vs. Traditional Chemotherapy
            </h3>
            <p className="text-sm text-[#475569] mt-1">
              Combining both often works better than either alone because
              calming chaotic vessels helps chemotherapy arrive right where it’s
              needed.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E6E3DC] bg-[#FAF9F6] text-xs font-semibold text-[#64748B]">
                  <th className="py-3.5 px-6 w-[24%]">Dimension</th>
                  <th className="py-3.5 px-6 text-[#C2410C] w-[38%]">Traditional Chemo</th>
                  <th className="py-3.5 px-6 text-[#4F46E5] w-[38%]">Bevacizumab (Anti-VEGF)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F3F2EE] text-sm">
                {COMP_ROWS.map((r) => (
                  <tr key={r.aspect}>
                    <td className="py-3.5 px-6 font-medium text-[#0F172A]">{r.aspect}</td>
                    <td className="py-3.5 px-6 text-[#475569]">{r.chemo}</td>
                    <td className="py-3.5 px-6 text-[#0F172A]">{r.beva}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 2 Flip Cards: Judah Folkman's Story */}
        <div className="grid md:grid-cols-2 gap-6">
          {[
            {
              id: 'folkman',
              kicker: '1971 Hypothesis',
              title: 'Judah Folkman’s “Starve the Tumour” Idea',
              teaser: 'A daring idea initially doubted by peers for nearly two decades.',
              backPlain:
                'In 1971, surgeon Dr. Judah Folkman proposed that tumours cannot grow without recruiting fresh blood vessels. Many skeptics dismissed it—until Napoleone Ferrara’s team isolated VEGF in 1989 and proved him right.',
              backScience:
                'Folkman’s 1971 NEJM angiogenesis hypothesis predicted tumours secrete diffusible angiogenic factors. Cloning VEGF-A (1989) enabled development of the humanized anti-VEGF antibody rhuMAb VEGF.',
              bg: 'bg-[#0F172A] border-[#0F172A]',
              accent: 'text-[#C2410C]',
            },
            {
              id: 'approval',
              kicker: '2004 Milestone',
              title: 'First Anti-Angiogenesis Therapy Approved',
              teaser: 'How a lab concept became a pillar of modern oncology.',
              backPlain:
                'In 2004, Bevacizumab became the very first medicine approved specifically to block a tumour’s blood supply—opening an entirely new era of targeted cancer biologics and sight-saving eye treatments.',
              backScience:
                'FDA approval in February 2004 for metastatic colorectal cancer validated anti-angiogenic therapy clinically, later expanding to lung, renal, ovarian, glioblastoma, and off-label intravitreal Wet AMD.',
              bg: 'bg-[#4F46E5] border-[#4F46E5]',
              accent: 'text-[#4F46E5]',
            },
          ].map((c) => {
            const isF = Boolean(flipped[c.id]);
            return (
              <div key={c.id} className="flip-perspective h-[250px]">
                <button
                  type="button"
                  onClick={() => toggle(c.id)}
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
