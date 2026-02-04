
import React, { useState } from 'react';
import { generateCreativeStrategy } from '../services/geminiService';
import { StrategyResponse } from '../types';

const StrategyGenerator: React.FC = () => {
  const [industry, setIndustry] = useState('');
  const [goals, setGoals] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<StrategyResponse | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!industry || !goals) return;

    setLoading(true);
    const strategy = await generateCreativeStrategy(industry, goals);
    setResult(strategy);
    setLoading(false);
  };

  return (
    <section id="strategy" className="py-32 bg-zinc-900 border-y border-white/5">
      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-16 items-start">
        <div>
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-8 leading-none">
            Instant <span className="text-red-600">Red Cube</span> Vision
          </h2>
          <p className="text-zinc-400 text-lg mb-10 leading-relaxed">
            Curious how we'd approach your brand? Tell us your industry and core objective, and our AI-powered strategy core will generate a high-level creative direction based on our agency's design philosophy.
          </p>
          
          <form onSubmit={handleGenerate} className="space-y-6 bg-black p-8 border border-white/10 rounded-lg">
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2">Industry</label>
              <input 
                type="text" 
                placeholder="e.g. Luxury Fintech, Sustainable Fashion"
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                className="w-full bg-zinc-900 border border-white/10 p-4 focus:outline-none focus:border-red-600 transition-colors text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2">Primary Goal</label>
              <textarea 
                rows={3}
                placeholder="What is the single most important thing you want to achieve?"
                value={goals}
                onChange={(e) => setGoals(e.target.value)}
                className="w-full bg-zinc-900 border border-white/10 p-4 focus:outline-none focus:border-red-600 transition-colors text-white resize-none"
              />
            </div>
            <button 
              type="submit"
              disabled={loading}
              className={`w-full py-4 uppercase font-bold tracking-widest transition-all ${loading ? 'bg-zinc-800' : 'bg-red-600 hover:bg-red-700'}`}
            >
              {loading ? 'Consulting the Cube...' : 'Generate Strategy'}
            </button>
          </form>
        </div>

        <div className="min-h-[400px] flex items-center justify-center bg-[url('https://picsum.photos/id/10/800/800')] bg-cover bg-center rounded-lg relative overflow-hidden group">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm p-12 flex flex-col justify-center">
            {!result && !loading && (
              <div className="text-center opacity-50 group-hover:opacity-100 transition-opacity">
                <p className="text-sm uppercase tracking-widest mb-4">Awaiting Input</p>
                <div className="w-16 h-16 border-2 border-red-600 mx-auto rotate-45 animate-pulse"></div>
              </div>
            )}

            {loading && (
              <div className="text-center">
                <div className="w-12 h-12 border-4 border-red-600 border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
                <p className="text-xs font-bold uppercase tracking-widest text-red-500">Processing creative vision...</p>
              </div>
            )}

            {result && !loading && (
              <div className="animate-in fade-in slide-in-from-bottom duration-700">
                <h4 className="text-3xl font-black uppercase tracking-tight text-red-600 mb-6">{result.hook}</h4>
                <p className="text-xl text-zinc-200 mb-8 font-light italic leading-relaxed">"{result.vision}"</p>
                <div className="space-y-4">
                  <h5 className="text-xs font-bold uppercase tracking-widest text-zinc-500">Proposed Tactics</h5>
                  <ul className="grid grid-cols-1 gap-3">
                    {result.keyTactics.map((tactic, i) => (
                      <li key={i} className="flex items-start gap-4 text-zinc-300">
                        <span className="text-red-600 font-bold">0{i+1}.</span>
                        <span>{tactic}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default StrategyGenerator;
