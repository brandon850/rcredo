
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CaseStudyGallery from './components/CaseStudyGallery';
import AboutSection from './components/AboutSection';
import StrategyGenerator from './components/StrategyGenerator';
import ContactSection from './components/ContactSection';

const App: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main>
        <Hero />
        <CaseStudyGallery />
        <AboutSection />
        <StrategyGenerator />
        <ContactSection />
      </main>
      
      <footer className="py-20 bg-black border-t border-white/10 text-center">
        <div className="container mx-auto px-6">
          <div className="flex flex-col items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-red-600 rounded-sm"></div>
              <span className="text-xl font-black tracking-tighter uppercase">Red Cube</span>
            </div>
            <p className="text-zinc-600 text-sm">© {new Date().getFullYear()} Red Cube Media Agency. All Rights Reserved.</p>
            <div className="flex gap-8">
              <a href="#" className="text-zinc-500 hover:text-white transition-colors">Instagram</a>
              <a href="#" className="text-zinc-500 hover:text-white transition-colors">LinkedIn</a>
              <a href="#" className="text-zinc-500 hover:text-white transition-colors">Vimeo</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
