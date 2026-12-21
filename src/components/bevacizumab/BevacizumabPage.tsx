import { BevacizumabHero } from './BevacizumabHero';
import { TumourVesselSimulator } from './TumourVesselSimulator';
import { InfusionWalkthrough } from './InfusionWalkthrough';
import { SignalInterceptMechanism } from './SignalInterceptMechanism';
import { BevacizumabInsights } from './BevacizumabInsights';
import { BevacizumabQuiz } from './BevacizumabQuiz';

export function BevacizumabPage({ scienceMode }: { scienceMode: boolean }) {
  return (
    <>
      <BevacizumabHero scienceMode={scienceMode} />
      <TumourVesselSimulator scienceMode={scienceMode} />
      <InfusionWalkthrough scienceMode={scienceMode} />
      <SignalInterceptMechanism scienceMode={scienceMode} />
      <BevacizumabInsights scienceMode={scienceMode} />
      <BevacizumabQuiz scienceMode={scienceMode} />
    </>
  );
}
