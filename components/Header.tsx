
import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Utensils, IceCream } from 'lucide-react';

interface HeaderProps {
  activeSection: string;
}

const Header: React.FC<HeaderProps> = ({ activeSection }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'Our Story', href: '#about', id: 'about' },
    { name: 'The Grill', href: '#menu', id: 'menu' },
    { name: 'The Creamery', href: '#creamery', id: 'creamery' },
    { name: 'Find Us', href: '#contact', id: 'contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className={`bg-diner-red text-white text-[10px] py-1.5 px-8 flex justify-between items-center font-extrabold tracking-[0.2em] uppercase transition-all ${isScrolled ? 'h-0 py-0 overflow-hidden' : 'h-7'}`}>
        <span>Brookwood, AL • (205) 556-2555</span>
        <span className="hidden sm:block">Fresh Off The Grill • Cold In The Cone</span>
      </div>

      <div className="mx-4 mt-2">
        <nav className={`container mx-auto px-6 h-20 rounded-2xl border-2 border-stone-200 shadow-xl flex justify-between items-center transition-all ${isScrolled ? 'bg-white/95 backdrop-blur-md scale-95' : 'bg-white'}`}>
          <div className="flex items-center gap-3">
            <div className="bg-diner-red p-2 rounded-full text-white shadow-lg rotate-[-5deg]">
              <Utensils size={24} />
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-black text-stone-900 leading-none tracking-tighter">HENRY'S</span>
              <span className="text-[10px] font-black text-diner-red uppercase tracking-widest mt-0.5">Burgers N Cream</span>
            </div>
          </div>

          <ul className="hidden lg:flex gap-8">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  className={`text-[11px] font-black uppercase tracking-widest transition-all relative py-2 ${activeSection === (link.id === 'creamery' ? 'menu' : link.id) ? 'text-diner-red' : 'text-stone-400 hover:text-stone-900'
                    }`}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-4">
            <a
              href="tel:2055562555"
              className="hidden sm:flex items-center gap-2 bg-amber-400 text-stone-900 px-6 py-3 rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-amber-500 transition-all shadow-md active:scale-95"
            >
              <Phone size={14} /> Call In Order
            </a>
            <button className="lg:hidden p-2 text-diner-red" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 bg-stone-900 z-[60] transition-all duration-500 lg:hidden ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex justify-end p-10">
          <button onClick={() => setIsMenuOpen(false)} className="text-white p-2">
            <X size={32} />
          </button>
        </div>
        <ul className="flex flex-col items-center gap-10 mt-10 px-8 text-center">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={link.href}
                className="text-4xl font-black text-white uppercase tracking-tighter"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </a>
            </li>
          ))}
          <li className="mt-12 w-full max-w-sm">
            <a href="tel:2055562555" className="flex items-center justify-center gap-4 bg-diner-red text-white w-full py-6 rounded-2xl text-xl font-black shadow-2xl">
              <Phone size={24} /> Call Now
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
};

export default Header;
