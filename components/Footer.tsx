
import React from 'react';
import { Facebook, Instagram, Utensils, Heart } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-stone-100 pt-24 pb-12 overflow-hidden relative border-t-2 border-stone-200">
      <div className="container mx-auto px-8 relative z-10">
        <div className="grid md:grid-cols-4 gap-16 mb-20">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-3 mb-8">
               <div className="bg-diner-red p-2.5 rounded-xl shadow-lg rotate-[-5deg]">
                 <Utensils size={24} className="text-white" />
               </div>
               <span className="text-2xl font-black text-stone-900 leading-none tracking-tighter">HENRY'S</span>
            </div>
            <p className="text-stone-400 text-sm leading-relaxed font-bold mb-8">
              Serving Brookwood's best burgers and hand-scooped shakes since 1982. A family tradition on AL-216.
            </p>
            <div className="flex gap-4">
              {[Facebook, Instagram].map((Icon, idx) => (
                <a key={idx} href="#" className="bg-white p-4 rounded-2xl text-diner-red hover:text-white hover:bg-diner-red transition-all shadow-md">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-black text-[10px] uppercase tracking-widest mb-8 text-diner-red">The Menu</h4>
            <ul className="space-y-4 text-xs font-black text-stone-500 uppercase tracking-widest">
              <li><a href="#menu" className="hover:text-stone-900 transition-colors">Burgers & Dogs</a></li>
              <li><a href="#menu" className="hover:text-stone-900 transition-colors">Sandwiches</a></li>
              <li><a href="#creamery" className="hover:text-stone-900 transition-colors">Shakes & Cones</a></li>
              <li><a href="#menu" className="hover:text-stone-900 transition-colors">Sides & Drinks</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-black text-[10px] uppercase tracking-widest mb-8 text-diner-red">Quick Info</h4>
            <ul className="space-y-4 text-xs font-black text-stone-500 uppercase tracking-widest">
              <li>(205) 556-2555</li>
              <li>15682 AL-216</li>
              <li>Brookwood, AL 35444</li>
              <li>Open 7 Days A Week</li>
            </ul>
          </div>

          <div className="bg-stone-900 p-10 rounded-3xl shadow-2xl relative overflow-hidden group border-t-4 border-amber-400">
            <h4 className="font-black text-xl mb-4 uppercase tracking-tight text-white">Milkshake Club</h4>
            <p className="text-[10px] text-stone-400 mb-6 leading-relaxed font-black uppercase tracking-widest">Get our "Milkshake of the Month" alerts and special deals.</p>
            <form className="flex flex-col gap-3">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="bg-white/10 border-white/10 rounded-xl px-4 py-4 text-xs font-black text-white focus:ring-2 focus:ring-amber-400 outline-none w-full"
              />
              <button className="bg-amber-400 text-stone-900 px-4 py-4 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all shadow-xl hover:bg-white">
                Join The Crew
              </button>
            </form>
          </div>
        </div>

        <div className="pt-10 border-t border-stone-200 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-[10px] font-black text-stone-400 uppercase tracking-widest italic">© 2024 Henry's Burgers N Cream. Brookwood, AL. All Rights Reserved.</p>
          <div className="flex items-center gap-3 text-stone-300">
             <Heart size={18} className="text-diner-red" fill="currentColor" />
             <span className="text-[10px] font-black uppercase tracking-widest">Brookwood's Finest</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
