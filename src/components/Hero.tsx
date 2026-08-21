import React from 'react';
import { ArrowRight } from 'lucide-react';

interface HeroProps {
  onOpenBooking: () => void;
  onExploreGallery: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking, onExploreGallery }) => {
  return (
    <section className="relative pt-24 pb-28 md:pt-32 md:pb-40 overflow-hidden min-h-[90vh] flex items-center bg-slate-950 text-white">
      {/* Full Architectural Image Background Layer */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2400&q=85" 
          alt="Modern Architectural Estate Sanctuary" 
          className="w-full h-full object-cover object-center"
        />
        {/* Layered cinematic overlays for contrast & legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/80 to-slate-950/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-slate-950/70" />
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10 w-full">
        <div className="max-w-3xl space-y-8">
          <h1 className="font-serif text-5xl sm:text-7xl lg:text-[5.5rem] leading-[1.05] tracking-tight text-white font-medium">
            Crafting <span className="italic font-light text-indigo-300">timeless</span> & sculptural sanctuaries.
          </h1>

          <p className="text-base sm:text-xl text-slate-300 font-normal max-w-2xl leading-relaxed">
            Bloom Interior Studio translates human emotion into physical architecture. We design high-end residential estates and luxury commercial spaces defined by understated minimalism, tropical materiality, and natural light.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
            <button
              onClick={onOpenBooking}
              className="inline-flex items-center justify-center px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white text-xs uppercase tracking-widest font-bold rounded-xl transition-all duration-200 shadow-lg hover:shadow-indigo-600/30 cursor-pointer group"
            >
              Schedule Consultation 
              <ArrowRight className="w-4 h-4 ml-3 text-xs group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={onExploreGallery}
              className="inline-flex items-center justify-center px-8 py-4 border border-white/30 text-white hover:bg-white/10 text-xs uppercase tracking-widest font-semibold rounded-xl transition-all duration-200 cursor-pointer bg-white/5 backdrop-blur-sm shadow-xs"
            >
              Explore Selected Works
            </button>
          </div>

          {/* Editorial Trust Markers */}
          <div className="pt-8 border-t border-white/15 grid grid-cols-3 gap-6 text-center sm:text-left max-w-xl">
            <div>
              <p className="font-serif text-2xl sm:text-3xl text-white font-bold">150+</p>
              <p className="text-xs text-slate-400 uppercase tracking-wider mt-1 font-medium">Estates & Venues</p>
            </div>
            <div>
              <p className="font-serif text-2xl sm:text-3xl text-white font-bold">12</p>
              <p className="text-xs text-slate-400 uppercase tracking-wider mt-1 font-medium">Design Awards</p>
            </div>
            <div>
              <p className="font-serif text-2xl sm:text-3xl text-white font-bold">100%</p>
              <p className="text-xs text-slate-400 uppercase tracking-wider mt-1 font-medium">Bespoke Fit-outs</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
