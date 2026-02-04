
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-black">
      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <video 
          autoPlay 
          muted 
          loop 
          playsInline 
          className="w-full h-full object-cover opacity-60"
        >
          <source src="https://redcube.co/wp-content/uploads/2023/05/RC_Home_Hero_Video_v2.mp4" type="video/mp4" />
        </video>
        {/* Gradients to blend video and ensure text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/40"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <h1 className="text-5xl md:text-8xl lg:text-[10rem] font-black leading-none tracking-tighter uppercase mb-6">
          Stand <span className="text-red-600 italic">Out</span>
        </h1>
        <p className="text-lg md:text-2xl font-light text-zinc-100 max-w-3xl mx-auto mb-10 tracking-tight leading-relaxed drop-shadow-md">
          We help industry leaders dominate their space with bespoke media production and high-conversion digital experiences.
        </p>
        <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
          <button className="px-10 py-5 bg-red-600 hover:bg-red-700 text-white font-bold uppercase tracking-widest transition-all hover:scale-105 active:scale-95 shadow-xl shadow-red-600/20">
            View Case Studies
          </button>
          <button className="px-10 py-5 border border-white/20 hover:border-red-600 transition-all font-bold uppercase tracking-widest bg-white/5 backdrop-blur-md">
            Our Philosophy
          </button>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-50">
        <div className="w-[1px] h-12 bg-white"></div>
      </div>
    </section>
  );
};

export default Hero;
