import { BevacizumabHero } from './BevacizumabHero';
import { TumourVesselSimulator } from './TumourVesselSimulator';
import { InfusionWalkthrough } from './InfusionWalkthrough';
import { SignalInterceptMechanism } from './SignalInterceptMechanism';
import { BevacizumabInsights } from './BevacizumabInsights';
import { TakeawayCard } from '../TakeawayCard';
import { BevacizumabQuiz } from './BevacizumabQuiz';

export function BevacizumabPage({ scienceMode }: { scienceMode: boolean }) {
  return (
    <>
      <BevacizumabHero scienceMode={scienceMode} />
      <TumourVesselSimulator scienceMode={scienceMode} />
      <InfusionWalkthrough scienceMode={scienceMode} />
      <SignalInterceptMechanism scienceMode={scienceMode} />
      <BevacizumabInsights scienceMode={scienceMode} />
      <TakeawayCard
        moleculeName="Bevacizumab"
        drugClass="Monoclonal Antibody · Biologic"
        target="Circulating VEGF-A Messengers"
        accentHex="#F97316"
        scienceMode={scienceMode}
        sentencePlain="Bevacizumab is a Y-shaped humanised antibody that patrols the bloodstream every 2–3 weeks, intercepting distress signals so tumours cannot build new blood supply lines."
        sentenceScience="Bevacizumab is a 149 kDa recombinant humanized IgG1 monoclonal antibody that sequesters soluble VEGF-A, preventing VEGFR-2 activation to halt angiogenesis and normalize tumour vasculature."
      />
      <BevacizumabQuiz scienceMode={scienceMode} />
    </>
  );
}
