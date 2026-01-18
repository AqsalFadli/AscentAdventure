
import React from 'react';

const Hero: React.FC = () => {
  const whatsappLink = "https://wa.me/6288706385897?text=Halo%20Ascent%20Adventure,%20saya%20ingin%20booking%20paket%20aktivitas.";

  const handleScrollToActivities = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.getElementById('activities');
    if (element) {
      const offset = 80; // height of the navbar
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image - Clean Mountain Landscape */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=2000" 
          alt="Beautiful Mountain Landscape" 
          className="w-full h-full object-cover scale-105 animate-[pulse_10s_ease-in-out_infinite]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-slate-50"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center text-white">
        <div className="mb-8 inline-block animate-bounce">
           <img 
            src="https://i.pinimg.com/736x/17/c9/da/17c9da2e64d09e82d44aa1251d56c976.jpg" 
            alt="Ascent Adventure Logo" 
            className="h-32 w-32 object-cover rounded-3xl mx-auto drop-shadow-2xl border-4 border-white/20"
          />
          <div className="bg-green-600/90 text-white text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-[0.2em] mx-auto w-fit mt-6">
            The Best Adventure in Pangalengan
          </div>
        </div>
        
        <h1 className="text-4xl md:text-7xl font-extrabold mb-6 leading-tight drop-shadow-lg">
          Rafting Di Pangalengan,<br/>
          <span className="text-green-400">Outbound, & Outdoor Activity</span>
        </h1>
        
        <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-100 mb-10 leading-relaxed font-medium">
          Ascent Adventure menyediakan berbagai paket Rafting Di Pangalengan, Outbound, Offroad, Camping serta Villa & Penginapan di Pangalengan Bandung.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a 
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white px-10 py-5 rounded-2xl font-black text-lg transition-all shadow-xl hover:shadow-green-500/20 transform hover:-translate-y-1"
          >
            BOOKING SEKARANG JUGA!
          </a>
          <a 
            href="#activities" 
            onClick={handleScrollToActivities}
            className="w-full sm:w-auto glass text-slate-900 px-10 py-5 rounded-2xl font-bold text-lg hover:bg-white transition-all border border-white/30"
          >
            Pelajari Paket
          </a>
        </div>
      </div>

      {/* Floating Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-2 bg-white rounded-full mt-2"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
