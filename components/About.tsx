
import React from 'react';
import { Heart, Home, Star, Users } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 md:py-48 bg-white overflow-hidden">
      <div className="container mx-auto px-8">
        <div className="flex flex-col lg:flex-row items-center gap-24">
          <div className="flex-1 text-center lg:text-left">
            <span className="text-diner-red font-black uppercase tracking-[0.4em] text-xs mb-8 block">Since 1982</span>
            <h2 className="text-6xl md:text-8xl font-black text-stone-900 mb-10 tracking-tighter uppercase leading-[0.85]">Brookwood's <br /><span className="text-amber-400 font-accent capitalize tracking-normal leading-none">Go-To Spot.</span></h2>
            <p className="text-stone-500 text-xl md:text-2xl mb-12 font-bold leading-relaxed italic">
              "We didn't invent the burger, we just perfected the art of serving it with a smile and a shake."
            </p>
            <p className="text-stone-400 text-lg mb-16 leading-relaxed max-w-2xl mx-auto lg:mx-0 font-medium">
              At Henry's, we believe in the magic of a local hangout. Nestled in the heart of Brookwood, Alabama, we've been the soundtrack to Friday night wins, first dates, and Sunday family treats for over four decades.
              No gimmicks—just fresh meat, hand-scooped dairy, and the best tater tots in the county.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-10">
              <div className="flex items-start gap-4">
                <div className="bg-stone-50 p-4 rounded-2xl text-diner-red shadow-sm">
                  <Heart size={28} />
                </div>
                <div>
                  <h4 className="font-black text-stone-900 text-base uppercase mb-2">Community First</h4>
                  <p className="text-sm text-stone-400 font-medium">Always supporting local schools and teams.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-stone-50 p-4 rounded-2xl text-amber-500 shadow-sm">
                  <Star size={28} />
                </div>
                <div>
                  <h4 className="font-black text-stone-900 text-base uppercase mb-2">Fresh Daily</h4>
                  <p className="text-sm text-stone-400 font-medium">Produce and meat delivered fresh every morning.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex-1 relative w-full">
            <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl rotate-[3deg] group">
              <img 
                src="https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&q=80&w=1200" 
                alt="Inside Henry's" 
                className="w-full h-full object-cover aspect-[4/5] transition-transform duration-[5s] group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 via-transparent to-transparent" />
            </div>
            {/* Retro Badge Floating */}
            <div className="absolute -bottom-10 -left-10 bg-amber-400 text-stone-900 p-10 rounded-full shadow-2xl z-20 border-8 border-white animate-bounce-slow">
               <Users size={40} className="mb-2 mx-auto" strokeWidth={2.5} />
               <h4 className="text-xl font-black uppercase text-center leading-none">Local <br /> Legend</h4>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
