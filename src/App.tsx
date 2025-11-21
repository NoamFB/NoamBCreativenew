import { useState, useEffect } from 'react';
import ParticleField from './components/ParticleField';
import Hero from './sections/Hero';
import MyWay from './sections/MyWay';
import Skills from './sections/Skills';
import Portfolio from './sections/Portfolio';
import Clients from './sections/Clients';
import WhatIOffer from './sections/WhatIOffer';
import WhyDifferent from './sections/WhyDifferent';
import Contact from './sections/Contact';
import Terminal from './components/Terminal';
import AIAssistant from './components/AIAssistant';
import Header from './components/Header';
import { analyticsService } from './lib/supabase';

function App() {
  const [showTerminal, setShowTerminal] = useState(false);
  const [showAI, setShowAI] = useState(false);

  useEffect(() => {
    analyticsService.track('page_view', { page: 'home' });
  }, []);

  return (
    <>
      <ParticleField />
      <Header onTerminalClick={() => setShowTerminal(true)} />

      <main className="relative z-10">
        <Hero />
        <MyWay />
        <Skills />
        <WhatIOffer />
        <WhyDifferent />
        <Portfolio />
        <Clients />
        <Contact />
      </main>

      {showTerminal && (
        <Terminal onClose={() => setShowTerminal(false)} />
      )}

      <AIAssistant
        isOpen={showAI}
        onToggle={() => setShowAI(!showAI)}
      />

      <button
        onClick={() => setShowAI(!showAI)}
        className="fixed bottom-8 right-8 z-[950] btn-primary rounded-full w-16 h-16 flex items-center justify-center shadow-2xl"
        aria-label="Toggle AI Assistant"
      >
        <span className="text-2xl">✨</span>
      </button>
    </>
  );
}

export default App;
