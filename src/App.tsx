import { useState } from 'react';
import { MoleculeId } from './types';
import { Navbar } from './components/Navbar';
import { ScaleStrip } from './components/ScaleStrip';
import { CompareSizesModal } from './components/CompareSizesModal';
import { TakeawayCard } from './components/TakeawayCard';
import { HeroSection } from './components/HeroSection';
import { ConditionSection } from './components/ConditionSection';
import { DeliverySection } from './components/DeliverySection';
import { MechanismSimulator } from './components/MechanismSimulator';
import { InsightsSection } from './components/InsightsSection';
import { OriginFlipCards } from './components/OriginFlipCards';
import { QuizSection } from './components/QuizSection';
import { TeriparatidePage } from './components/teriparatide/TeriparatidePage';
import { BevacizumabPage } from './components/bevacizumab/BevacizumabPage';
import { Footer } from './components/Footer';

export default function App() {
  const [activeMolecule, setActiveMolecule] = useState<MoleculeId>('omeprazole');
  const [scienceMode, setScienceMode] = useState<boolean>(true);
  const [compareOpen, setCompareOpen] = useState<boolean>(false);

  const handleSelectMolecule = (id: MoleculeId) => {
    setActiveMolecule(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="top" className="min-h-screen bg-[#FAF9F6] text-[#0F172A]">
      <Navbar
        activeMolecule={activeMolecule}
        onSelectMolecule={handleSelectMolecule}
        scienceMode={scienceMode}
        onToggleScienceMode={setScienceMode}
        onOpenCompare={() => setCompareOpen(true)}
      />

      <ScaleStrip
        activeMolecule={activeMolecule}
        onSelectMolecule={handleSelectMolecule}
      />

      <CompareSizesModal
        open={compareOpen}
        onClose={() => setCompareOpen(false)}
        activeMolecule={activeMolecule}
        onSelectMolecule={handleSelectMolecule}
      />

      <main key={activeMolecule}>
        {activeMolecule === 'omeprazole' && (
          <>
            <HeroSection scienceMode={scienceMode} />
            <ConditionSection scienceMode={scienceMode} />
            <DeliverySection scienceMode={scienceMode} />
            <MechanismSimulator scienceMode={scienceMode} />
            <InsightsSection scienceMode={scienceMode} />
            <OriginFlipCards scienceMode={scienceMode} />
            <TakeawayCard
              moleculeName="Omeprazole"
              drugClass="Small Molecule · PPI"
              target="H⁺/K⁺ ATPase Proton Pumps"
              accentHex="#4F46E5"
              scienceMode={scienceMode}
              sentencePlain="Omeprazole is a tiny acid-activated pill that sneaks past digestion, wakes up only inside stomach acid cells, and jams the acid pumps shut for 24 hours of calm."
              sentenceScience="Omeprazole is an enteric-protected small-molecule prodrug that converts into sulfenamide inside parietal cell acid and irreversibly locks H⁺/K⁺ ATPase pumps for ~24 hours."
            />
            <QuizSection scienceMode={scienceMode} />
          </>
        )}

        {activeMolecule === 'teriparatide' && (
          <TeriparatidePage scienceMode={scienceMode} />
        )}

        {activeMolecule === 'bevacizumab' && (
          <BevacizumabPage scienceMode={scienceMode} />
        )}
      </main>

      <Footer
        activeMolecule={activeMolecule}
        onSelectMolecule={handleSelectMolecule}
      />
    </div>
  );
}
