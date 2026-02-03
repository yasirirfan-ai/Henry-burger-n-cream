
import React from 'react';
import { Utensils, Flame, Zap, Award, Users, ShoppingBag, ArrowRight } from 'lucide-react';

const serviceList = [
  { name: 'Hand-Pressed Daily', desc: 'Every burger is hand-pressed to order. No frozen patties, ever.', icon: Flame, color: 'bg-red-100 text-red-600' },
  { name: 'Local Dairy Supply', desc: 'Our creamery uses only the freshest Alabama dairy for that velvety finish.', icon: Award, color: 'bg-amber-100 text-amber-600' },
  { name: 'The Secret Sauce', desc: 'Crafted in-house daily, our signature Henry Sauce is the heart of every bite.', icon: Zap, color: 'bg-yellow-100 text-yellow-600' },
  { name: 'Brookwood Tradition', desc: 'Proudly serving our community with the same passion since 1982.', icon: Users, color: 'bg-blue-100 text-blue-600' },
  { name: 'Quality Ingredients', desc: 'Sourced from local farms to ensure the highest quality in every tray.', icon: Utensils, color: 'bg-green-100 text-green-600' },
  { name: 'Fast Takeaway', desc: 'Order ahead and we\'ll have it hot and ready by the time you pull up.', icon: ShoppingBag, color: 'bg-stone-100 text-stone-600' },
];

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 md:py-32 bg-neutral-50">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-20 md:mb-24">
          <span className="text-diner-red font-black uppercase tracking-[0.25em] text-[11px] mb-4 block">Our Craft</span>
          <h2 className="text-5xl md:text-7xl font-black text-stone-900 mb-8 tracking-tighter uppercase">The Henry Way.</h2>
          <p className="text-neutral-500 max-w-3xl mx-auto font-medium text-lg md:text-xl leading-relaxed">
            We take pride in the details, from the sizzle on the grill to the swirl on your shake. Experience the quality that made us a legend.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {serviceList.map((service, index) => (
            <div key={index} className="group bg-white p-10 rounded-[3.5rem] shadow-sm hover:shadow-2xl transition-all duration-500 border border-neutral-100 hover:border-diner-red/10 flex flex-col items-start">
              <div className={`${service.color} p-6 rounded-[2rem] mb-10 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3 shadow-inner`}>
                <service.icon size={36} />
              </div>
              <h3 className="text-2xl font-black text-stone-900 mb-4 uppercase tracking-tight">{service.name}</h3>
              <p className="text-neutral-500 text-base leading-relaxed font-medium mb-10">
                {service.desc}
              </p>
              <a href="#menu" className="mt-auto text-diner-red font-black uppercase text-[11px] tracking-widest hover:text-red-800 transition-colors flex items-center gap-3 group/btn">
                The Menu <ArrowRight size={16} className="transform transition-transform group-hover/btn:translate-x-1" />
              </a>
            </div>
          ))}
        </div>

        <div className="mt-24 md:mt-32 p-1 bg-diner-red rounded-[4rem] shadow-2xl overflow-hidden">
          <div className="bg-white p-12 md:p-20 rounded-[3.8rem] flex flex-col lg:flex-row items-center justify-between gap-12 text-center lg:text-left">
            <div className="max-w-2xl">
              <h3 className="text-4xl md:text-5xl font-black text-stone-900 mb-6 uppercase tracking-tight">Need it in bulk?</h3>
              <p className="text-stone-500 text-lg md:text-xl font-medium opacity-80 leading-relaxed">Host your next party with Henry's. We offer bulk burgers, sides, and shakes for any occasion.</p>
            </div>
            <a href="tel:2055562555" className="bg-diner-red text-white px-12 py-6 rounded-[2rem] font-black uppercase tracking-widest text-sm hover:bg-red-800 transition-all shadow-xl active:scale-95 whitespace-nowrap">
              Order Catering
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
