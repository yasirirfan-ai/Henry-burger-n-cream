
import React from 'react';
import { ChevronRight, Flame, IceCream } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div className="relative h-screen flex items-center justify-center overflow-hidden bg-stone-100">
      {/* Split Background Images */}
      <div className="absolute inset-0 flex flex-col md:flex-row">
        <div className="w-full h-1/2 md:h-full md:w-1/2 relative overflow-hidden group">
          <img 
            src="https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&q=80&w=1200" 
            alt="Signature Burger" 
            className="w-full h-full object-cover transition-transform duration-[10s] group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-diner-red/30 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-r from-stone-950/60 to-transparent" />
        </div>
        <div className="w-full h-1/2 md:h-full md:w-1/2 relative overflow-hidden group">
          <img 
            src="https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&q=80&w=1200" 
            alt="Hand-spun Milkshake" 
            className="w-full h-full object-cover transition-transform duration-[10s] group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-amber-400/20 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-l from-stone-950/60 to-transparent" />
        </div>
      </div>

      <div className="container mx-auto px-8 relative z-10 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-3 mb-8 bg-white/90 backdrop-blur-md px-6 py-2.5 rounded-full shadow-2xl">
            <Flame size={18} className="text-diner-red" />
            <span className="text-stone-900 font-black uppercase tracking-[0.3em] text-[11px]">Voted Brookwood's Best Burger</span>
            <IceCream size={18} className="text-amber-500" />
          </div>
          
          <h1 className="text-6xl md:text-9xl font-black mb-8 leading-[0.85] tracking-tighter text-white uppercase drop-shadow-[0_5px_15px_rgba(0,0,0,0.5)]">
            Grill Meets <br />
            <span className="text-amber-400 font-accent capitalize tracking-normal leading-tight block -mt-2">Chill.</span>
          </h1>
          
          <p className="text-lg md:text-2xl mb-12 text-white leading-relaxed font-bold max-w-2xl mx-auto drop-shadow-md">
            The legendary spot for thick burgers, golden tots, and the creamiest hand-scooped shakes in Alabama.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a 
              href="#menu" 
              className="bg-diner-red text-white px-14 py-6 rounded-full font-black uppercase tracking-widest text-xs transition-all shadow-2xl hover:scale-105 active:scale-95 flex items-center justify-center gap-3"
            >
              The Grill <ChevronRight size={18} />
            </a>
            <a 
              href="#creamery" 
              className="bg-amber-400 text-stone-900 px-14 py-6 rounded-full font-black uppercase tracking-widest text-xs transition-all shadow-2xl hover:scale-105 active:scale-95 flex items-center justify-center gap-3"
            >
              The Creamery <IceCream size={18} />
            </a>
          </div>
        </div>
      </div>

      {/* Diagonal Divider line */}
      <div className="absolute top-0 bottom-0 left-1/2 w-1 bg-white/30 hidden md:block backdrop-blur-sm -skew-x-[15deg] transform translate-x-[-50%]" />
    </div>
  );
};

export default Hero;
