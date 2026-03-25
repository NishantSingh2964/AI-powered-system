import Hero from './components/Hero';
import CoreFeatures from './components/CoreFeatures';
import VoiceInteraction from './components/VoiceInteraction';
import SystemFlow from './components/SystemFlow';
import UseCases from './components/UseCases';
import Footer from './components/Footer';

export default function Home() {
  return (
    <main className="w-full min-h-screen bg-black text-white selection:bg-[#00f0ff] selection:text-black font-sans relative">
      <Hero />
      <CoreFeatures />
      <VoiceInteraction />
      <SystemFlow />
      <UseCases />
      <Footer />
    </main>
  );
}
