
import React from 'react';

const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-32 bg-black relative">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl">
          <h2 className="text-zinc-500 uppercase tracking-widest text-sm font-bold mb-8">Our Philosophy</h2>
          <p className="text-4xl md:text-7xl font-bold tracking-tight leading-[1.1] mb-16">
            We don't just build websites. We build <span className="text-red-600">Digital Monoliths</span> that command attention in an ocean of noise.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          <div className="p-10 bg-zinc-900 border border-white/5 hover:border-red-600 transition-all group">
            <span className="text-4xl font-black text-white/10 group-hover:text-red-600 transition-colors mb-6 block">01</span>
            <h4 className="text-xl font-bold uppercase tracking-tight mb-4">Precision Media</h4>
            <p className="text-zinc-400">Cinematic production standards applied to every frame of brand content.</p>
          </div>
          <div className="p-10 bg-zinc-900 border border-white/5 hover:border-red-600 transition-all group">
            <span className="text-4xl font-black text-white/10 group-hover:text-red-600 transition-colors mb-6 block">02</span>
            <h4 className="text-xl font-bold uppercase tracking-tight mb-4">Conversion Engineering</h4>
            <p className="text-zinc-400">Design aesthetics that aren't just pretty—they're psychologically mapped to convert.</p>
          </div>
          <div className="p-10 bg-zinc-900 border border-white/5 hover:border-red-600 transition-all group">
            <span className="text-4xl font-black text-white/10 group-hover:text-red-600 transition-colors mb-6 block">03</span>
            <h4 className="text-xl font-bold uppercase tracking-tight mb-4">Story Arcs</h4>
            <p className="text-zinc-400">Every touchpoint in your digital ecosystem is a chapter in your brand's victory.</p>
          </div>
        </div>
      </div>
      
      {/* Decorative text banner */}
      <div className="mt-32 overflow-hidden py-10 border-y border-white/10">
        <div className="whitespace-nowrap flex animate-scroll gap-20">
          {[...Array(6)].map((_, i) => (
            <span key={i} className="text-6xl md:text-9xl font-black uppercase text-transparent stroke-white/20 select-none" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.1)' }}>
              RED CUBE AGENCY • VISUAL IMPACT • STAND OUT • CONVERT • 
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
