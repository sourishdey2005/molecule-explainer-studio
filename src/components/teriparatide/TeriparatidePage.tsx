import { TeriparatideHero } from './TeriparatideHero';
import { BoneDensitySimulator } from './BoneDensitySimulator';
import { PenDeliverySimulator } from './PenDeliverySimulator';
import { BoneCrewMechanism } from './BoneCrewMechanism';
import { PulseParadoxSection } from './PulseParadoxSection';
import { TeriparatideQuiz } from './TeriparatideQuiz';

export function TeriparatidePage({ scienceMode }: { scienceMode: boolean }) {
  return (
    <>
      <TeriparatideHero scienceMode={scienceMode} />
      <BoneDensitySimulator scienceMode={scienceMode} />
      <PenDeliverySimulator scienceMode={scienceMode} />
      <BoneCrewMechanism scienceMode={scienceMode} />
      <PulseParadoxSection scienceMode={scienceMode} />
      <TeriparatideQuiz scienceMode={scienceMode} />
    </>
  );
}
