import { TeriparatideHero } from './TeriparatideHero';
import { BoneDensitySimulator } from './BoneDensitySimulator';
import { PenDeliverySimulator } from './PenDeliverySimulator';
import { BoneCrewMechanism } from './BoneCrewMechanism';
import { PulseParadoxSection } from './PulseParadoxSection';
import { TakeawayCard } from '../TakeawayCard';
import { TeriparatideQuiz } from './TeriparatideQuiz';

export function TeriparatidePage({ scienceMode }: { scienceMode: boolean }) {
  return (
    <>
      <TeriparatideHero scienceMode={scienceMode} />
      <BoneDensitySimulator scienceMode={scienceMode} />
      <PenDeliverySimulator scienceMode={scienceMode} />
      <BoneCrewMechanism scienceMode={scienceMode} />
      <PulseParadoxSection scienceMode={scienceMode} />
      <TakeawayCard
        moleculeName="Teriparatide"
        drugClass="Peptide · PTH(1–34)"
        target="Osteoblast PTH1 Receptors"
        accentHex="#0D9488"
        scienceMode={scienceMode}
        sentencePlain="Teriparatide is a tiny lab-made hormone fragment delivered in brief daily pulses that wake up bone-building cells to actively rebuild fragile bone architecture."
        sentenceScience="Teriparatide is a recombinant 34-amino-acid PTH(1–34) peptide whose intermittent subcutaneous pulses activate osteoblast PTH1R to drive net anabolic bone formation."
      />
      <TeriparatideQuiz scienceMode={scienceMode} />
    </>
  );
}
