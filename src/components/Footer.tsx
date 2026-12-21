import { ArrowUp, Mail, ExternalLink } from 'lucide-react';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#E6E3DC] bg-[#FAF9F6] py-16">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-10 border-b border-[#E6E3DC]">
          <div className="max-w-xl">
            <p className="text-xs font-medium text-[#4F46E5] mb-2">
              The takeaway
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#0F172A]">
              One acid-activated molecule. Twenty-four hours of calm.
            </h2>
            <p className="mt-3 text-sm text-[#475569] leading-relaxed">
              Protected by an enteric polymer coat, converted into its active
              sulfenamide only inside parietal cell acid, and covalently locked
              onto H⁺/K⁺ ATPase pumps—Omeprazole remains one of the smartest
              targeted drug delivery stories in modern medicine.
            </p>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#E6E3DC] bg-white hover:bg-[#F3F2EE] text-sm font-medium text-[#0F172A] transition-colors whitespace-nowrap self-start md:self-auto cursor-pointer focus-visible:outline-2 focus-visible:outline-[#4F46E5]"
          >
            Back to top
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

        {/* Creator Attribution Row */}
        <div className="py-6 border-b border-[#E6E3DC] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm">
          <p className="font-medium text-[#0F172A]">
            Made By <span className="font-display font-bold">Sourish Dey</span>
          </p>

          <div className="flex flex-wrap items-center gap-5 text-sm">
            <a
              href="mailto:sourish713321@gmail.com"
              className="inline-flex items-center gap-1.5 text-[#475569] hover:text-[#4F46E5] transition-colors"
            >
              <Mail className="w-4 h-4 shrink-0" />
              sourish713321@gmail.com
            </a>
            <a
              href="https://sourishdeyportfolio.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#4F46E5] hover:text-[#3730A3] font-medium transition-colors"
            >
              sourishdeyportfolio.vercel.app
              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#64748B]">
          <p className="max-w-2xl leading-relaxed">
            Created for educational purposes only. This interactive explainer
            simplifies pharmacology for general learning and is not medical
            advice—always consult a qualified healthcare professional before
            starting, stopping, or changing any medication.
          </p>
          <p className="font-mono whitespace-nowrap shrink-0">
            C₁₇H₁₉N₃O₃S · 345.4 g/mol
          </p>
        </div>
      </div>
    </footer>
  );
}
