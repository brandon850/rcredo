
import React, { useState, useEffect } from 'react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-black/90 backdrop-blur-md py-4' : 'bg-transparent py-8'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <a href="/" className="flex items-center gap-3 group">
          <img 
            src="https://redcube.co/wp-content/uploads/2023/04/RedCubeLogo_Stacked_White.svg" 
            alt="Red Cube" 
            className="h-10 md:h-12 w-auto transition-transform duration-300 group-hover:scale-110"
          />
        </a>
        
        <div className="hidden md:flex gap-10 items-center">
          <a href="#work" className="text-sm font-medium hover:text-red-500 transition-colors uppercase tracking-widest">Work</a>
          <a href="#about" className="text-sm font-medium hover:text-red-500 transition-colors uppercase tracking-widest">About</a>
          <a href="#strategy" className="text-sm font-medium hover:text-red-500 transition-colors uppercase tracking-widest">AI Strategy</a>
          <a href="#contact" className="px-6 py-2 bg-red-600 hover:bg-red-700 transition-all text-sm font-bold uppercase tracking-widest">Start Project</a>
        </div>
        
        <button className="md:hidden text-white">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path></svg>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
