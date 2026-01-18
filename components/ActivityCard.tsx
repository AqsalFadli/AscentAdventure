
import React from 'react';
import { Activity } from '../types';

interface ActivityCardProps {
  activity: Activity;
}

const ActivityCard: React.FC<ActivityCardProps> = ({ activity }) => {
  const whatsappLink = `https://wa.me/6288706385897?text=Halo%20Ascent%20Adventure,%20saya%20ingin%20booking%20paket%20${encodeURIComponent(activity.title)}.`;

  return (
    <div className="group bg-white rounded-[40px] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-slate-100 flex flex-col lg:flex-row w-full mb-12">
      {/* Image Container - One side on desktop */}
      <div className="relative lg:w-2/5 h-64 lg:h-auto overflow-hidden">
        <img 
          src={activity.image} 
          alt={activity.title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute top-6 left-6">
          <div className="bg-green-600 text-white text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest shadow-lg">
            Best Package
          </div>
        </div>
      </div>
      
      {/* Content Container - Other side on desktop */}
      <div className="p-8 lg:p-12 lg:w-3/5 flex flex-col justify-center">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <h3 className="text-slate-900 font-black text-3xl md:text-4xl mb-2">{activity.title}</h3>
            <div className="text-slate-500 text-sm font-semibold uppercase tracking-widest">Aktivitas Terfavorit</div>
          </div>
          <div className="text-left md:text-right">
            <div className="text-4xl font-black text-green-600">{activity.price}</div>
            <div className="text-slate-400 text-xs font-bold uppercase">{activity.priceDetails}</div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-10">
          <div>
            <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
              Fasilitas Utama
            </h4>
            <div className="flex flex-wrap gap-2">
              {activity.facilities.map((item, idx) => (
                <span key={idx} className="bg-green-50 text-green-700 px-4 py-2 rounded-xl text-xs font-bold border border-green-100">
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
              Paket Termasuk
            </h4>
            <ul className="grid grid-cols-1 gap-y-2.5">
              {activity.includes.map((item, idx) => (
                <li key={idx} className="text-xs text-slate-600 flex items-center gap-3 font-semibold">
                  <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-3 h-3 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex gap-4">
          <a 
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-slate-900 hover:bg-green-600 text-white px-10 py-5 rounded-2xl font-black transition-all flex items-center justify-center gap-3 transform hover:-translate-y-1 shadow-xl hover:shadow-green-500/20"
          >
            Booking Sekarang
            <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
};

export default ActivityCard;
