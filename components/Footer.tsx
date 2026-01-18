
import React from 'react';

const Footer: React.FC = () => {
  const whatsappLink = "https://wa.me/6288706385897";

  return (
    <footer id="contact" className="bg-slate-950 text-white pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-4 mb-6">
              <img 
                src="https://i.pinimg.com/736x/17/c9/da/17c9da2e64d09e82d44aa1251d56c976.jpg" 
                className="w-14 h-14 rounded-xl object-cover" 
                alt="Logo" 
              />
              <span className="text-2xl font-black tracking-tighter">ASCENT ADVENTURE</span>
            </div>
            <p className="text-slate-400 max-w-md leading-relaxed mb-8 font-medium">
              Pusat petualangan outdoor terbaik di Pangalengan. Kami berkomitmen memberikan pengalaman yang tak terlupakan dengan standar keamanan tertinggi.
            </p>
            <div className="flex gap-4">
              {['instagram', 'facebook', 'youtube', 'tiktok'].map(social => (
                <a key={social} href="#" className="w-10 h-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center hover:bg-green-600 hover:border-green-600 transition-all duration-300">
                  <span className="sr-only">{social}</span>
                  <div className="w-5 h-5 bg-slate-600 rounded-sm"></div>
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-6 text-white">Navigasi</h4>
            <ul className="space-y-4 text-slate-400 font-medium">
              <li><a href="#home" className="hover:text-green-500 transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 bg-green-600 rounded-full"></span> Home</a></li>
              <li><a href="#activities" className="hover:text-green-500 transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 bg-green-600 rounded-full"></span> Paket Aktivitas</a></li>
              <li><a href="#gallery" className="hover:text-green-500 transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 bg-green-600 rounded-full"></span> Galeri</a></li>
              <li><a href="#about" className="hover:text-green-500 transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 bg-green-600 rounded-full"></span> Tentang Kami</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-6 text-white">Hubungi Kami</h4>
            <ul className="space-y-5 text-slate-400 font-medium">
              <li className="flex items-start gap-4">
                <span className="w-8 h-8 rounded-lg bg-green-600/10 flex items-center justify-center text-green-500 flex-shrink-0">📍</span>
                Pangalengan, Bandung, Jawa Barat
              </li>
              <li className="flex items-start gap-4">
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="hover:text-green-500 transition-colors flex items-start gap-4">
                  <span className="w-8 h-8 rounded-lg bg-green-600/10 flex items-center justify-center text-green-500 flex-shrink-0">📞</span>
                  +62 887-0638-5897
                </a>
              </li>
              <li className="flex items-start gap-4">
                <span className="w-8 h-8 rounded-lg bg-green-600/10 flex items-center justify-center text-green-500 flex-shrink-0">✉️</span>
                info@ascentadventure.id
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-900 pt-8 flex flex-col md:row items-center justify-between gap-4 text-sm text-slate-500 font-medium">
          <p>© 2026 Ascent Adventure. Crafted with passion for outdoor lovers.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
