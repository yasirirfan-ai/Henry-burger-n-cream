
import React, { useState } from 'react';
import { Star, Flame, IceCream, Utensils, Zap } from 'lucide-react';

const grillItems = [
  {
    name: 'The Big Henry Burger',
    desc: 'Double 1/4lb hand-pressed patties, triple American cheese, secret "Henry Sauce", and crisp pickles.',
    price: '$9.95',
    img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=600',
    tag: 'Bestseller'
  },
  {
    name: 'Jumbo Chili Dog',
    desc: 'Deep-fried jumbo beef frank topped with our house-made spicy chili and shredded cheddar.',
    price: '$6.50',
    img: 'https://images.unsplash.com/photo-1541214113241-21578d2d9b62?auto=format&fit=crop&q=80&w=600',
    tag: 'Fire'
  },
  {
    name: 'Bacon Ranch Tots',
    desc: 'A mountain of crispy golden tater tots smothered in ranch dressing and applewood smoked bacon.',
    price: '$7.25',
    img: 'https://images.unsplash.com/photo-1623238913973-21e45cced554?auto=format&fit=crop&q=80&w=600'
  },
  {
    name: 'Grilled Chicken Club',
    desc: 'Seasoned chicken breast, avocado, bacon, lettuce, tomato on a toasted brioche bun.',
    price: '$8.95',
    img: 'https://images.unsplash.com/photo-1525059696034-4967a8e1dca2?auto=format&fit=crop&q=80&w=600'
  },
];

const creameryItems = [
  {
    name: 'Old-Fashioned Shake',
    desc: 'Hand-spun with premium vanilla ice cream. Choice of Chocolate, Strawberry, or Peanut Butter.',
    price: '$5.50',
    img: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&q=80&w=600',
    tag: 'Classic'
  },
  {
    name: 'The Mega Sundae',
    desc: 'Three scoops, hot fudge, caramel, whipped cream, and a literal handful of crushed Oreos.',
    price: '$7.95',
    img: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&q=80&w=600',
    tag: 'Indulgent'
  },
  {
    name: 'Banana Split',
    desc: 'Traditional split banana with vanilla, chocolate, and strawberry scoops. Topped with everything.',
    price: '$8.50',
    img: 'https://www.cookefast.com/wp-content/uploads/2025/01/banana-split-sundae.png'
  },
  {
    name: 'Root Beer Float',
    desc: 'Frosty mug of Barq’s Root Beer with two giant scoops of velvety vanilla bean ice cream.',
    price: '$4.95',
    img: 'https://www.cravingsofalunatic.com/wp-content/uploads/2016/07/Chocolate-Hot-Fudge-Root-Beer-Float-6-683x1024.jpg'
  },
];

const Menu: React.FC = () => {
  return (
    <section id="menu" className="py-24 md:py-32 vintage-diner-bg relative">
      <div className="container mx-auto px-8 relative z-10">
        <div className="flex flex-col items-center text-center mb-24">
          <span className="bg-diner-red text-white px-6 py-2 rounded-full font-black uppercase tracking-[0.4em] text-[10px] mb-8 shadow-xl">The Main Event</span>
          <h2 className="text-6xl md:text-8xl font-black text-stone-900 tracking-tighter uppercase mb-6 drop-shadow-sm">Burgers <span className="text-diner-red">N</span> Cream.</h2>
          <p className="text-stone-500 text-xl font-bold max-w-2xl">Step up to the counter and choose your favorite. Hand-pressed on the grill, hand-scooped at the counter.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* THE GRILL */}
          <div className="space-y-12">
            <div className="flex items-center gap-4 border-b-4 border-diner-red pb-6 mb-12">
              <div className="bg-diner-red p-4 rounded-2xl text-white shadow-lg">
                <Utensils size={32} />
              </div>
              <h3 className="text-4xl font-black uppercase tracking-tight">The Grill</h3>
            </div>

            <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-8">
              {grillItems.map((item, idx) => (
                <div key={idx} className="bg-white p-8 rounded-[2.5rem] shadow-xl border-2 border-stone-100 flex flex-col group hover:-translate-y-2 transition-all duration-500">
                  <div className="aspect-video rounded-3xl overflow-hidden mb-6 relative">
                    <img src={item.img} alt={item.name} className="w-full h-full object-cover transition-transform duration-[4s] group-hover:scale-110" />
                    {item.tag && <span className="absolute top-4 left-4 bg-diner-red text-white text-[9px] font-black uppercase px-4 py-1.5 rounded-full shadow-lg">{item.tag}</span>}
                  </div>
                  <div className="flex justify-between items-start mb-4">
                    <h4 className="text-xl font-black text-stone-900 uppercase leading-none">{item.name}</h4>
                    <span className="text-diner-red font-black text-lg">{item.price}</span>
                  </div>
                  <p className="text-stone-400 text-sm font-medium leading-relaxed flex-grow">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* THE CREAMERY */}
          <div id="creamery" className="space-y-12">
            <div className="flex items-center gap-4 border-b-4 border-amber-400 pb-6 mb-12">
              <div className="bg-amber-400 p-4 rounded-2xl text-stone-900 shadow-lg">
                <IceCream size={32} />
              </div>
              <h3 className="text-4xl font-black uppercase tracking-tight">The Creamery</h3>
            </div>

            <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-8">
              {creameryItems.map((item, idx) => (
                <div key={idx} className="bg-white p-8 rounded-[2.5rem] shadow-xl border-2 border-stone-100 flex flex-col group hover:-translate-y-2 transition-all duration-500">
                  <div className="aspect-video rounded-3xl overflow-hidden mb-6 relative">
                    <img src={item.img} alt={item.name} className="w-full h-full object-cover transition-transform duration-[4s] group-hover:scale-110" />
                    {item.tag && <span className="absolute top-4 left-4 bg-amber-400 text-stone-900 text-[9px] font-black uppercase px-4 py-1.5 rounded-full shadow-lg">{item.tag}</span>}
                  </div>
                  <div className="flex justify-between items-start mb-4">
                    <h4 className="text-xl font-black text-stone-900 uppercase leading-none">{item.name}</h4>
                    <span className="text-amber-500 font-black text-lg">{item.price}</span>
                  </div>
                  <p className="text-stone-400 text-sm font-medium leading-relaxed flex-grow">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Combos callout */}
        <div className="mt-32 p-1 bg-diner-red rounded-[3.5rem] shadow-2xl">
          <div className="bg-white p-12 md:p-20 rounded-[3.3rem] flex flex-col lg:flex-row items-center justify-between gap-12 text-center lg:text-left">
            <div className="flex-1">
              <div className="inline-flex items-center gap-2 text-amber-500 mb-6">
                <Zap size={24} fill="currentColor" />
                <span className="text-[11px] font-black uppercase tracking-[0.3em]">Henry's Value Combo</span>
              </div>
              <h3 className="text-4xl md:text-6xl font-black text-stone-900 uppercase tracking-tighter mb-8 leading-none">The Brookwood <br />Special.</h3>
              <p className="text-stone-500 text-xl font-bold italic">Any Signature Burger + Large Tots + Small Shake for only <span className="text-diner-red text-3xl not-italic ml-2">$14.99</span></p>
            </div>
            <a href="tel:2055562555" className="bg-stone-900 text-white px-14 py-7 rounded-2xl font-black uppercase tracking-[0.2em] text-sm hover:bg-diner-red transition-all shadow-2xl active:scale-95 inline-block text-center">
              Make it a Combo
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Menu;
