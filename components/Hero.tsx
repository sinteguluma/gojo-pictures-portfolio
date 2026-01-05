
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image Placeholder */}
      <div 
        className="absolute inset-0 bg-cover bg-center transition-transform duration-[10s] hover:scale-105"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=2070')` }}
      >
        <div className="absolute inset-0 bg-stone-900/40"></div>
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-white mb-6 leading-tight">
          Timeless Art for <br/><span className="italic">Lived Moments</span>
        </h1>
        <p className="text-xl md:text-2xl text-stone-100 mb-10 font-light max-w-2xl mx-auto leading-relaxed">
          Gojo Pictures captures the raw, authentic beauty of your journey through a professional and artistic lens.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a 
            href="#contact" 
            className="px-10 py-4 bg-white text-stone-900 font-semibold rounded-sm hover:bg-stone-100 transition-all transform hover:-translate-y-1 shadow-xl uppercase tracking-widest text-xs"
          >
            Book Now
          </a>
          <a 
            href="#portfolio" 
            className="px-10 py-4 bg-transparent border border-white text-white font-semibold rounded-sm hover:bg-white/10 transition-all uppercase tracking-widest text-xs"
          >
            Explore Work
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
