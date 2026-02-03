
import React from 'react';
import { Phone, MapPin, Clock, ExternalLink, Calendar } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 md:py-32 bg-stone-950 text-white overflow-hidden relative">
      <div className="absolute inset-0 opacity-10 checkerboard grayscale pointer-events-none" />
      
      <div className="container mx-auto px-8 relative z-10">
        <div className="flex flex-col lg:flex-row gap-20 items-stretch">
          <div className="lg:w-1/2 flex flex-col">
            <span className="text-diner-red font-black uppercase tracking-[0.4em] text-xs mb-8 block">Come On By</span>
            <h2 className="text-6xl md:text-8xl font-black text-white mb-14 tracking-tighter uppercase leading-[0.85]">Pull Into <br /><span className="text-amber-400 font-accent capitalize tracking-normal leading-none">Henry's.</span></h2>
            
            <div className="grid sm:grid-cols-2 gap-12 mb-16">
              <div className="flex flex-col items-start gap-6 group">
                <div className="bg-white/10 p-6 rounded-3xl text-diner-red h-fit border border-white/10 shadow-xl transition-all group-hover:bg-diner-red group-hover:text-white">
                  <MapPin size={32} />
                </div>
                <div>
                  <h4 className="font-black text-white mb-3 uppercase text-[10px] tracking-widest">Our Counter</h4>
                  <p className="text-stone-300 text-xl leading-relaxed font-bold italic">15682 AL-216<br />Brookwood, AL 35444</p>
                  <a href="https://maps.google.com/?q=Henry's+Burgers+N+Cream+Brookwood+AL" target="_blank" rel="noopener noreferrer" className="text-amber-400 text-[11px] font-black uppercase tracking-widest mt-6 flex items-center gap-3 hover:underline">Open in Maps <ExternalLink size={16} /></a>
                </div>
              </div>

              <div className="flex flex-col items-start gap-6 group">
                <div className="bg-white/10 p-6 rounded-3xl text-amber-500 h-fit border border-white/10 shadow-xl transition-all group-hover:bg-amber-400 group-hover:text-stone-900">
                  <Phone size={32} />
                </div>
                <div>
                  <h4 className="font-black text-white mb-3 uppercase text-[10px] tracking-widest">Order Ahead</h4>
                  <a href="tel:2055562555" className="text-white text-3xl font-black block hover:text-diner-red transition-colors tracking-tighter leading-none mb-2">(205) 556-2555</a>
                  <p className="text-stone-500 text-[10px] font-black uppercase tracking-widest mt-3 italic">Fast Service • Local Delivery</p>
                </div>
              </div>
            </div>

            <div className="bg-white text-stone-900 p-16 rounded-[4rem] shadow-2xl relative overflow-hidden mt-auto border-b-[12px] border-diner-red">
              <h4 className="text-3xl font-black mb-12 uppercase tracking-tight flex items-center gap-5">
                <Clock size={40} className="text-diner-red" /> Counter Hours
              </h4>
              <div className="space-y-6">
                {[
                  { day: 'Mon - Thu', hours: '10:00 AM - 9:00 PM' },
                  { day: 'Fri - Sat', hours: '10:00 AM - 10:00 PM' },
                  { day: 'Sunday', hours: '11:00 AM - 9:00 PM' }
                ].map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center py-4 border-b border-stone-100 last:border-0">
                    <span className="font-black text-stone-400 uppercase tracking-widest text-[11px]">{item.day}</span>
                    <span className="font-black text-xl tracking-tighter">{item.hours}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:w-1/2 h-[500px] lg:h-auto">
            <div className="h-full rounded-[4rem] overflow-hidden shadow-2xl relative border-[12px] border-white/10 transition-all duration-1000 group">
               <iframe 
                 src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3345.34789!2d-87.317!3d33.257!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x888916368d189f7f%3A0x67347900b84f3f0!2s15682%20AL-216%2C%20Brookwood%2C%20AL%2035444!5e0!3m2!1sen!2sus!4v1234567890" 
                 width="100%" 
                 height="100%" 
                 style={{ border: 0 }} 
                 allowFullScreen 
                 loading="lazy"
                 title="Henry's Location"
                 className="w-full h-full grayscale invert opacity-80 group-hover:grayscale-0 group-hover:invert-0 group-hover:opacity-100 transition-all duration-1000"
               ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
