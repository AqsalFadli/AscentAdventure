
import React, { useState } from 'react';
import { GALLERY_ITEMS } from '../constants';
import { GalleryItem } from '../types';

const Gallery: React.FC = () => {
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  return (
    <section id="gallery" className="py-24 bg-slate-50 relative overflow-hidden scroll-mt-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-green-600 font-black uppercase tracking-[0.3em] text-xs mb-4 block">Our Moments</span>
          <h2 className="text-4xl md:text-6xl font-black text-slate-900 leading-tight">
            Galeri <span className="text-gradient">Petualangan</span>
          </h2>
          <p className="text-slate-500 font-medium max-w-2xl mx-auto mt-4">
            Lihat keseruan para petualang yang telah mencoba berbagai aktivitas menarik bersama Ascent Adventure.
          </p>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {GALLERY_ITEMS.map((item) => (
            <div 
              key={item.id} 
              className="relative group cursor-pointer overflow-hidden rounded-3xl bg-slate-200 break-inside-avoid shadow-sm hover:shadow-2xl transition-all duration-500"
              onClick={() => setSelectedItem(item)}
            >
              <img 
                src={item.image} 
                alt={item.title} 
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
              />
              
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <div className="flex items-center gap-2 mb-2">
                    {item.type === 'video' ? (
                      <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                        <svg className="w-4 h-4 text-white fill-current" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                    ) : (
                      <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-md">
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      </div>
                    )}
                    <span className="text-white font-black text-sm uppercase tracking-widest">{item.type}</span>
                  </div>
                  <h3 className="text-white text-2xl font-black mb-2">{item.title}</h3>
                  <p className="text-slate-300 text-sm font-medium line-clamp-2">{item.description}</p>
                </div>
              </div>

              {/* Play icon for video type (always visible but small) */}
              {item.type === 'video' && (
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-white/30 backdrop-blur-md rounded-full flex items-center justify-center border border-white/50 group-hover:scale-110 transition-transform">
                  <svg className="w-8 h-8 text-white fill-current" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox / Modal */}
      {selectedItem && (
        <div 
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 md:p-10 bg-slate-950/95 backdrop-blur-sm transition-opacity duration-300"
          onClick={() => setSelectedItem(null)}
        >
          <button 
            className="absolute top-6 right-6 text-white hover:text-green-500 transition-colors z-[70]"
            onClick={() => setSelectedItem(null)}
          >
            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <div 
            className="relative max-w-5xl w-full bg-white rounded-[40px] overflow-hidden shadow-2xl transform transition-all animate-in fade-in zoom-in duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col md:flex-row h-full">
              <div className="md:w-2/3 bg-black flex items-center justify-center">
                {selectedItem.type === 'video' ? (
                  <div className="relative w-full aspect-video flex items-center justify-center bg-slate-900 group">
                    <img 
                      src={selectedItem.image} 
                      className="absolute inset-0 w-full h-full object-cover opacity-60"
                      alt="video thumbnail"
                    />
                    <div className="relative z-10 text-center text-white px-6">
                      <div className="w-20 h-20 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-2xl cursor-pointer hover:scale-110 transition-transform">
                        <svg className="w-10 h-10 text-white fill-current translate-x-1" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                      <p className="font-black text-xl">Klik untuk memutar video</p>
                      <p className="text-slate-400 text-sm mt-2">Video akan dibuka di tab baru</p>
                    </div>
                  </div>
                ) : (
                  <img src={selectedItem.image} className="max-h-[80vh] w-full object-contain" alt={selectedItem.title} />
                )}
              </div>
              <div className="md:w-1/3 p-10 flex flex-col justify-center">
                <span className="text-green-600 font-black uppercase tracking-[0.2em] text-[10px] mb-4 block">Ascent Adventure Gallery</span>
                <h3 className="text-3xl font-black text-slate-900 mb-4">{selectedItem.title}</h3>
                <p className="text-slate-600 leading-relaxed font-medium mb-8">
                  {selectedItem.description}
                </p>
                <div className="pt-8 border-t border-slate-100">
                  <button className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-green-600 transition-colors">
                    Bagikan Momen
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Gallery;
