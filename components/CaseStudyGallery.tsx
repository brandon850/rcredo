
import React, { useRef } from 'react';
import { CASE_STUDIES } from '../constants';

const CaseStudyGallery: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -400, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 400, behavior: 'smooth' });
    }
  };

  return (
    <section id="work" className="py-32 bg-zinc-950 overflow-hidden">
      <div className="container mx-auto px-6 mb-16 flex justify-between items-end">
        <div>
          <h2 className="text-zinc-500 uppercase tracking-widest text-sm font-bold mb-4">Selected Work</h2>
          <h3 className="text-4xl md:text-6xl font-black uppercase tracking-tighter">Digital <span className="text-red-600">Artifacts</span></h3>
        </div>
        <div className="flex gap-4 mb-2">
          <button onClick={scrollLeft} className="p-4 rounded-full border border-white/10 hover:border-red-600 hover:text-red-600 transition-all">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
          </button>
          <button onClick={scrollRight} className="p-4 rounded-full border border-white/10 hover:border-red-600 hover:text-red-600 transition-all">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
          </button>
        </div>
      </div>

      <div 
        ref={scrollRef}
        className="flex gap-8 px-6 overflow-x-auto hide-scrollbar cursor-grab active:cursor-grabbing snap-x snap-mandatory"
      >
        {CASE_STUDIES.map((study) => (
          <div key={study.id} className="min-w-[85vw] md:min-w-[60vw] lg:min-w-[45vw] snap-center group">
            <div className="relative aspect-[16/10] overflow-hidden mb-6">
              <img 
                src={study.image} 
                alt={study.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-colors duration-500"></div>
              <div className="absolute bottom-8 left-8">
                 <span className="px-3 py-1 bg-red-600 text-xs font-bold uppercase tracking-widest mb-2 inline-block">{study.category}</span>
              </div>
            </div>
            <h4 className="text-2xl md:text-3xl font-bold mb-3 group-hover:text-red-600 transition-colors">{study.title}</h4>
            <p className="text-zinc-400 max-w-lg">{study.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CaseStudyGallery;
