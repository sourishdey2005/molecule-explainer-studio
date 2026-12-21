import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ConditionSection } from './components/ConditionSection';
import { DeliverySection } from './components/DeliverySection';
import { MechanismSimulator } from './components/MechanismSimulator';
import { InsightsSection } from './components/InsightsSection';
import { OriginFlipCards } from './components/OriginFlipCards';
import { QuizSection } from './components/QuizSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#0F172A]">
      <Navbar />
      <main>
        <HeroSection scienceMode={true} />
        <ConditionSection scienceMode={true} />
        <DeliverySection scienceMode={true} />
        <MechanismSimulator scienceMode={true} />
        <InsightsSection scienceMode={true} />
        <OriginFlipCards scienceMode={true} />
        <QuizSection scienceMode={true} />
      </main>
      <Footer />
    </div>
  );
}
