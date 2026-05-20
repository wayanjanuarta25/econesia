import React, { useState } from 'react';
import { umkms } from '../data/umkms';
import UMKMCard from '../components/UMKMCard';
import ScrollReveal from '../components/ScrollReveal';
import { Search, Store, Sparkles, MapPin } from 'lucide-react';

export default function UMKM() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredUMKMs = umkms.filter(umkm => 
    umkm.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    umkm.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
    umkm.story.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="bg-slate-50 min-h-screen py-16 text-slate-800 bg-grid-pattern relative overflow-hidden">
      
      <div className="absolute top-10 left-1/4 w-96 h-96 bg-emerald-800/10 rounded-full blur-3xl z-0 pointer-events-none"></div>
      <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-teal-800/10 rounded-full blur-3xl z-0 pointer-events-none" style={{ animationDelay: '-3s' }}></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-12">
          <ScrollReveal direction="up">
            <span className="text-emerald-850 font-extrabold uppercase text-xs tracking-widest block mb-2">Direktori Pengrajin</span>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={150}>
            <h1 className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight">Mitra Lokal Hero Econesia</h1>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={250}>
            <p className="text-xs sm:text-sm text-slate-400 mt-2 max-w-2xl mx-auto leading-relaxed">
              Kenali pahlawan lokal penggerak kebaikan iklim. Kami memberdayakan kelompok marginal, pengrajin anyaman bambu Bali, difabel Surabaya, hingga petani agroforestri kopi Aceh.
            </p>
          </ScrollReveal>
        </div>

        <ScrollReveal direction="up" delay={300}>
          <div className="bg-white rounded-2xl border border-slate-200/50 p-5 shadow-md shadow-slate-100/40 mb-14 max-w-3xl mx-auto glass-glow">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-emerald-800" />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari nama pengrajin, lokasi kota, cerita latar belakang..."
                className="block w-full pl-11 pr-4 py-3 border border-slate-200 rounded-xl bg-slate-50/50 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-emerald-800 focus:border-emerald-800 focus:bg-white transition-all text-xs font-semibold shadow-inner"
              />
            </div>
          </div>
        </ScrollReveal>

        {filteredUMKMs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {filteredUMKMs.map((umkm, i) => (
              <ScrollReveal key={umkm.id} direction="up" delay={i * 120}>
                <UMKMCard umkm={umkm} />
              </ScrollReveal>
            ))}
          </div>
        ) : (
          <ScrollReveal direction="fade">
            <div className="bg-white rounded-2xl border border-slate-200/50 p-12 text-center max-w-xl mx-auto shadow-md glass-glow">
              <div className="h-12 w-12 bg-slate-50 text-slate-400 rounded-xl flex items-center justify-center mx-auto mb-5 border border-slate-100 shadow-inner">
                <Store size={22} className="text-slate-400" />
              </div>
              <h3 className="text-sm font-extrabold text-slate-900 mb-2">UMKM Tidak Ditemukan</h3>
              <p className="text-[13px] text-slate-500 leading-relaxed">
                Kami tidak menemukan mitra UMKM yang cocok dengan kata pencarian <span className="font-extrabold text-emerald-800">"{searchQuery}"</span>. Coba masukkan lokasi kota seperti "Bali", "Surabaya", atau kategori kerajinan lainnya.
              </p>
            </div>
          </ScrollReveal>
        )}

      </div>
    </div>
  );
}
