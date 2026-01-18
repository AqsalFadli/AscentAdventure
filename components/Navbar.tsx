
import React, { useState, useEffect } from 'react';
import { NAV_ITEMS } from '../constants';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const id = href.replace('#', '');
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of the navbar
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setIsMenuOpen(false);
    }
  };

  const whatsappLink = "https://wa.me/6288706385897?text=Halo%20Ascent%20Adventure,%20saya%20ingin%20booking%20paket%20aktivitas.";

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      isScrolled ? 'glass py-2 shadow-lg' : 'bg-transparent py-4'
    }`}>
      <div className="container mx-auto px-6 flex items-center justify-between">
        {/* Logo Section */}
        <a 
          href="#home" 
          onClick={(e) => handleNavClick(e, '#home')}
          className="flex items-center gap-3 group"
        >
          <img 
            src="https://i.pinimg.com/736x/17/c9/da/17c9da2e64d09e82d44aa1251d56c976.jpg" 
            alt="Ascent Adventure Logo" 
            className="w-10 h-10 md:w-12 md:h-12 rounded-xl object-cover shadow-lg border border-white/20 transition-transform group-hover:scale-110"
          />
          <span className={`font-black text-lg md:text-xl tracking-tighter hidden lg:block ${isScrolled ? 'text-slate-900' : 'text-white'}`}>
            ASCENT ADVENTURE
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center bg-white/10 backdrop-blur-md px-6 py-2 rounded-full border border-white/20 gap-8">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className={`text-sm font-bold transition-all hover:text-green-400 ${
                isScrolled ? 'text-slate-700' : 'text-white'
              }`}
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Booking Button */}
        <div className="hidden md:block">
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-600 hover:bg-green-500 text-white px-8 py-3 rounded-full text-center flex flex-col items-center justify-center leading-tight transition-all transform hover:scale-105 shadow-xl shadow-green-600/20"
          >
            <span className="text-sm font-black uppercase tracking-tight">Booking</span>
            <span className="text-xs font-bold">Sekarang</span>
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-2 rounded-xl glass"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle Menu"
        >
          <svg className={`w-8 h-8 ${isScrolled ? 'text-slate-900' : 'text-white'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"} />
          </svg>
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 glass shadow-2xl py-8 px-6 flex flex-col gap-4 border-t border-slate-200 animate-in slide-in-from-top duration-300">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className="text-xl font-black text-slate-800 hover:text-green-600 py-3 border-b border-slate-100 flex items-center justify-between"
            >
              {item.label}
              <svg className="w-5 h-5 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
              </svg>
            </a>
          ))}
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 bg-green-600 text-white py-5 rounded-3xl text-center font-black text-lg shadow-2xl flex flex-col leading-tight"
          >
            <span>BOOKING</span>
            <span className="text-sm opacity-80">SEKARANG</span>
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
