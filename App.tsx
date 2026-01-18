
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ActivityCard from './components/ActivityCard';
import Gallery from './components/Gallery';
import Footer from './components/Footer';
import { ACTIVITIES } from './constants';

const App: React.FC = () => {
  const whatsappLink = "https://wa.me/6288706385897?text=Halo%20Ascent%20Adventure,%20saya%20ingin%20tanya%20paket%20aktivitas.";

  return (
    <div className="min-h-screen bg-slate-50 selection:bg-green-200 selection:text-green-900">
      <Navbar />
      
      <main>
        {/* Home Section */}
        <Hero />

        {/* Stats Section */}
        <section className="relative -mt-16 z-20 pb-20">
          <div className="container mx-auto px-6">
            <div className="glass rounded-[40px] shadow-2xl p-8 md:p-12 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 border border-white/50">
              {[
                { val: '10k+', label: 'Petualang' },
                { val: '50+', label: 'Staf Ahli' },
                { val: '100%', label: 'Keamanan' },
                { val: '4.9/5', label: 'Rating' }
              ].map((stat, i) => (
                <div key={i} className="text-center group">
                  <div className="text-3xl md:text-5xl font-black text-slate-900 mb-2 group-hover:text-green-600 transition-colors">
                    {stat.val}
                  </div>
                  <div className="text-slate-500 font-bold uppercase tracking-widest text-[10px] md:text-xs">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Activities Section - One bar per row */}
        <section id="activities" className="py-24 bg-white relative overflow-hidden scroll-mt-20">
          <div className="absolute top-0 right-0 w-96 h-96 bg-green-50 rounded-full blur-[100px] -z-10 opacity-50"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-50 rounded-full blur-[100px] -z-10 opacity-50"></div>

          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <span className="text-green-600 font-black uppercase tracking-[0.3em] text-xs mb-4 block">Pilih Petualanganmu</span>
              <h2 className="text-4xl md:text-6xl font-black text-slate-900 leading-tight">
                Paket <span className="text-gradient">Outdoor</span> Terpopuler
              </h2>
              <p className="text-slate-500 font-medium max-w-xl mx-auto mt-6">
                Nikmati serunya alam Pangalengan dengan paket yang telah kami rancang khusus untuk kenyamanan dan keamanan Anda.
              </p>
            </div>

            <div className="flex flex-col items-center">
              {ACTIVITIES.map((activity) => (
                <ActivityCard key={activity.id} activity={activity} />
              ))}
            </div>
          </div>
        </section>

        {/* Gallery Section - Keep for visual appeal but removed from nav as requested */}
        <Gallery />

        {/* About Section */}
        <section id="about" className="py-24 bg-white scroll-mt-20">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="relative group">
                <div className="absolute -inset-4 bg-green-200 rounded-[60px] blur-2xl opacity-50 group-hover:opacity-75 transition-opacity"></div>
                <img 
                  src="https://images.unsplash.com/photo-1533512930330-4ac257c86793?auto=format&fit=crop&q=80&w=1000" 
                  alt="Adventure Team" 
                  className="relative rounded-[40px] w-full aspect-[4/5] object-cover shadow-2xl grayscale group-hover:grayscale-0 transition-all duration-700"
                />
                <div className="absolute -bottom-10 -right-10 bg-white p-8 rounded-[40px] shadow-2xl hidden md:block">
                  <div className="text-5xl font-black text-green-600 mb-1">9th</div>
                  <div className="text-slate-500 font-bold uppercase tracking-widest text-xs">Years Experience</div>
                </div>
              </div>

              <div className="space-y-8">
                <div>
                  <span className="text-green-600 font-black uppercase tracking-[0.3em] text-xs mb-4 block">Siapa Kami?</span>
                  <h2 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight mb-6">
                    Menciptakan Momen Petualangan Tak Terlupakan
                  </h2>
                  <div className="space-y-4 text-slate-600 font-medium leading-relaxed">
                    <p>
                      Ascent Adventure lahir dari semangat untuk mendekatkan masyarakat dengan keindahan alam Pangalengan. Kami bukan sekadar penyedia jasa, tapi partner perjalanan Anda.
                    </p>
                    <p>
                      Dengan instruktur bersertifikasi dan peralatan standar internasional, kami memastikan setiap detik petualangan Anda aman dan menyenangkan.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                   {[
                    { icon: '🛡️', title: 'Safety First', desc: 'SOP keamanan ketat untuk semua aktivitas.' },
                    { icon: '🌿', title: 'Eco Friendly', desc: 'Kami menjaga kelestarian alam Pangalengan.' }
                   ].map((item, i) => (
                     <div key={i} className="bg-slate-50 p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all">
                       <div className="text-3xl mb-4">{item.icon}</div>
                       <h4 className="font-bold text-slate-900 mb-2">{item.title}</h4>
                       <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                     </div>
                   ))}
                </div>

                <a 
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-green-600 hover:bg-green-700 text-white px-10 py-5 rounded-2xl font-black text-lg transition-all shadow-xl hover:shadow-green-500/20 w-full sm:w-auto text-center"
                >
                  Hubungi Kami Sekarang
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24">
          <div className="container mx-auto px-6">
            <div className="bg-slate-950 rounded-[60px] p-12 md:p-24 text-center relative overflow-hidden shadow-3xl">
               <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
               <div className="relative z-10">
                <h2 className="text-4xl md:text-7xl font-black text-white mb-8 leading-tight">
                  Siap untuk Petualangan<br/>Berikutnya?
                </h2>
                <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-12 font-medium">
                  Jangan lewatkan kesempatan untuk seru-seruan bareng teman, keluarga, atau rekan kerja di Pangalengan.
                </p>
                <a 
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-white text-slate-950 px-12 py-6 rounded-3xl font-black text-xl hover:scale-105 transition-all shadow-2xl hover:bg-green-400"
                >
                  BOOKING SEKARANG JUGA!
                </a>
               </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {/* Persistent Floating WhatsApp CTA */}
      <div className="fixed bottom-6 right-6 z-50">
        <a 
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-green-600 text-white h-16 w-16 md:w-auto md:px-6 rounded-full font-black text-center shadow-2xl flex items-center justify-center gap-3 active:scale-95 transition-all transform hover:scale-110 group shadow-green-600/40"
        >
          <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.414 0 .004 5.412.001 12.049c0 2.123.554 4.197 1.607 6.04L0 24l6.117-1.605a11.837 11.837 0 005.925 1.586h.005c6.631 0 12.046-5.411 12.048-12.05a11.8 11.8 0 00-3.526-8.52z"/></svg>
          </div>
          <span className="hidden md:block">WhatsApp Kami</span>
        </a>
      </div>
    </div>
  );
};

export default App;
