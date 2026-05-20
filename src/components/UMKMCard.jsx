import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Tag, Box, ArrowRight, Award } from 'lucide-react';
import ThreeDCard from './ThreeDCard';

export default function UMKMCard({ umkm }) {
  return (
    <ThreeDCard className="h-full">
      <div className="group bg-white rounded-2xl overflow-hidden border border-slate-200/50 hover:border-emerald-600/30 transition-all duration-300 flex flex-col h-full preserve-3d">
        <div className="h-28 relative overflow-hidden bg-slate-100 preserve-3d">
          <img 
            src={umkm.bannerUrl} 
            alt={umkm.name} 
            className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
          
          <div 
            style={{ transform: 'translateZ(15px)' }}
            className="absolute top-4 right-4 bg-amber-50 border border-amber-100 text-amber-800 text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-md shadow-md flex items-center space-x-1 preserve-3d"
          >
            <Award size={12} className="text-amber-800 fill-amber-300 animate-pulse" />
            <span>{umkm.badge}</span>
          </div>
        </div>

        <div className="px-6 pb-6 pt-2 flex-grow flex flex-col preserve-3d">
          <div className="relative h-12 mb-4 preserve-3d">
            <div className="absolute -top-10 left-0 flex-shrink-0 preserve-3d">
              <img 
                style={{ transform: 'translateZ(20px)' }}
                src={umkm.imageUrl} 
                alt={umkm.name} 
                className="h-16 w-16 rounded-xl border-4 border-white shadow-lg object-cover bg-slate-100" 
              />
            </div>
            <div className="ml-20 pt-1 preserve-3d text-left">
              <div 
                style={{ transform: 'translateZ(10px)' }}
                className="preserve-3d"
              >
                <h3 className="text-base font-bold text-slate-900 group-hover:text-emerald-800 transition-colors">
                  {umkm.name}
                </h3>
                <div className="flex items-center text-[11px] text-slate-450 space-x-1 mt-0.5">
                  <MapPin size={11} className="text-emerald-700" />
                  <span>{umkm.location}</span>
                </div>
              </div>
            </div>
          </div>

          <div 
            style={{ transform: 'translateZ(8px)' }}
            className="flex flex-wrap gap-2 mb-4 preserve-3d"
          >
            <span className="flex items-center space-x-1 px-2.5 py-1 bg-slate-50 border border-slate-100 rounded-md text-[11px] text-slate-600">
              <Tag size={11} className="text-teal-650" />
              <span>{umkm.category}</span>
            </span>
            <span className="flex items-center space-x-1 px-2.5 py-1 bg-slate-50 border border-slate-100 rounded-md text-[11px] text-slate-600">
              <Box size={11} className="text-emerald-700" />
              <span>{umkm.totalProducts} Produk Aktif</span>
            </span>
          </div>

          <p 
            style={{ transform: 'translateZ(5px)' }}
            className="text-[13px] text-slate-500 leading-relaxed mb-6 flex-grow"
          >
            {umkm.story}
          </p>

          <div 
            style={{ transform: 'translateZ(8px)' }}
            className="pt-4 border-t border-slate-100 flex items-center justify-between preserve-3d"
          >
            <div className="text-left">
              <span className="text-[9px] text-slate-450 font-extrabold block uppercase tracking-wider">Metrik Utama</span>
              <span className="text-xs font-extrabold text-emerald-850">
                {umkm.impactStats.wasteReduced || umkm.impactStats.waterSaved || umkm.impactStats.plasticRecycled || umkm.impactStats.treesPreserved} Diselamatkan
              </span>
            </div>

            <Link
              to={`/marketplace?search=${encodeURIComponent(umkm.name)}`}
              className="flex items-center space-x-1 text-xs font-extrabold text-emerald-750 hover:text-emerald-900 transition-colors"
            >
              <span>Kunjungi Toko</span>
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </div>
        </div>
      </div>
    </ThreeDCard>
  );
}
