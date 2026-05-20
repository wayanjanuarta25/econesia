import React from 'react';
import { 
  Leaf, 
  Trash2, 
  Droplet, 
  TrendingUp, 
  Sparkles, 
  Globe, 
  ArrowRight,
  BookOpen,
  Calendar,
  User,
  ShieldAlert
} from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';
import ThreeDCard from '../components/ThreeDCard';

export default function Impact() {
  
  // Macro Impact Metrics
  const macroStats = [
    { 
      id: 1, 
      label: 'Limbah Plastik Dikurangi', 
      val: '3,240 kg', 
      desc: 'Mencegah ribuan botol & kresek menumpuk di TPA.', 
      icon: <Trash2 size={20} className="text-emerald-850" /> 
    },
    { 
      id: 2, 
      label: 'Emisi Karbon Ditekan', 
      val: '4.8 Ton', 
      desc: 'Transisi logistik terpusat lokal & zero-chemical.', 
      icon: <Globe size={20} className="text-teal-800" /> 
    },
    { 
      id: 3, 
      label: 'Konservasi Air Bersih', 
      val: '48,000 L', 
      desc: 'Dari penggunaan pewarna alami sandang ramah lingkungan.', 
      icon: <Droplet size={20} className="text-blue-800" /> 
    },
    { 
      id: 4, 
      label: 'Pohon Hutan Terjaga', 
      val: '480 Pohon', 
      desc: 'Hasil budidaya kebun kopi teduh agroforestri Gayo.', 
      icon: <Leaf size={20} className="text-green-800" /> 
    },
  ];

  // Articles inside Gen-Z Edu-Hub
  const articles = [
    {
      id: 1,
      title: 'Mengenal Greenwashing: Cara Cerdas Gen-Z Mendeteksi Klaim Palsu Ramah Lingkungan',
      excerpt: 'Banyak brand mengklaim produk mereka ramah lingkungan hanya demi citra pasar. Simak panduan mendeteksi indikator keaslian ekologi secara komprehensif...',
      date: '15 Mei 2026',
      author: 'Dewi Lestari',
      readTime: '4 Menit Baca',
      imageUrl: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 2,
      title: 'Panduan Transisi Zero-Waste Living: Langkah Kecil untuk Perubahan Besar Bumi',
      excerpt: 'Memulai gaya hidup sirkular bebas plastik sekali pakai tidak sesulit yang dibayangkan. Mulai dari sedotan bambu hingga sabun kelapa batangan lokal...',
      date: '10 Mei 2026',
      author: 'Bambang Aditya',
      readTime: '5 Menit Baca',
      imageUrl: 'https://images.unsplash.com/photo-1591189863430-ab87e120f312?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 3,
      title: 'Mengapa Perekonomian Hijau (Green Economy) adalah Masa Depan UMKM Indonesia',
      excerpt: 'Bagaimana integrasi antara prinsip SDG 8 (ekonomi layak) dan SDG 12 (produksi bertanggung jawab) sanggup mendongkrak kesejahteraan pengrajin kecil lokal...',
      date: '05 Mei 2026',
      author: 'Aris Nugraha',
      readTime: '6 Menit Baca',
      imageUrl: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=600&q=80'
    }
  ];

  return (
    <div className="bg-slate-50 min-h-screen py-16 text-slate-800 bg-grid-pattern relative overflow-hidden">
      
      {/* 3D Animated Background blobs */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-emerald-800/10 rounded-full blur-3xl pointer-events-none z-0"></div>
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-teal-800/10 rounded-full blur-3xl pointer-events-none z-0" style={{ animationDelay: '-3.5s' }}></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <ScrollReveal direction="up">
            <span className="text-emerald-850 font-extrabold uppercase text-xs tracking-widest block mb-2">Impact & Edu-Hub</span>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={150}>
            <h1 className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight">Kalkulator Dampak & Edukasi Sirkular</h1>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={250}>
            <p className="text-xs sm:text-sm text-slate-400 mt-2 max-w-2xl mx-auto leading-relaxed">
              Transparansi kontribusi nyata Econesia. Kami menghitung dampak sirkular makro secara real-time dan mengedukasi generasi muda mengenai transisi ekonomi hijau.
            </p>
          </ScrollReveal>
        </div>

        {/* 1. ECOLOGICAL IMPACT DASHBOARD ROW */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-20 max-w-5xl mx-auto">
          {macroStats.map((stat, i) => (
            <ScrollReveal key={stat.id} direction="up" delay={i * 100}>
              <ThreeDCard maxTilt={15}>
                <div className="bg-white border border-slate-200/50 rounded-2xl p-6 shadow-sm hover:border-slate-300 transition-colors preserve-3d h-full glass-glow text-left">
                  <div className="h-10 w-10 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-center mb-5 shadow-inner">
                    {stat.icon}
                  </div>
                  <span style={{ transform: 'translateZ(10px)' }} className="text-[9px] text-slate-450 font-extrabold block uppercase tracking-widest">{stat.label}</span>
                  <h3 style={{ transform: 'translateZ(25px)' }} className="text-2xl font-black text-emerald-850 mt-1 mb-1.5 tracking-tight">{stat.val}</h3>
                  <p style={{ transform: 'translateZ(15px)' }} className="text-[10px] text-slate-450 leading-relaxed">{stat.desc}</p>
                </div>
              </ThreeDCard>
            </ScrollReveal>
          ))}
        </div>

        {/* 2. THEORETICAL SDGs BREAKDOWN */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24 max-w-5xl mx-auto">
          
          <div className="lg:col-span-5 space-y-5 text-left">
            <ScrollReveal direction="left">
              <span className="text-emerald-850 font-extrabold uppercase text-xs tracking-widest block">Keselarasan Misi</span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight leading-tight">
                Kontribusi Nyata Terhadap SDGs PBB
              </h2>
            </ScrollReveal>
            <ScrollReveal direction="left" delay={150}>
              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                Econesia tidak memandang komersialisasi produk sebagai tujuan akhir. Kami menerjemahkan pilar-pilar Pembangunan Berkelanjutan menjadi kode visual dan kemitraan riil di tanah air.
              </p>
            </ScrollReveal>
            <ScrollReveal direction="left" delay={250}>
              <div className="p-4 bg-white border border-slate-200/50 rounded-2xl flex items-center space-x-3.5 shadow-sm glass-glow">
                <div className="bg-slate-950 h-10 w-10 rounded-xl flex items-center justify-center text-emerald-400 text-xs font-black flex-shrink-0 shadow-inner">
                  100%
                </div>
                <div>
                  <h4 className="text-[11px] font-extrabold text-slate-900 uppercase tracking-wide">Kurasi Hijau Terpercaya</h4>
                  <p className="text-[10px] text-slate-400 mt-0.5">Seluruh parameter dihitung berdasarkan audit rantai bahan baku.</p>
                </div>
              </div>
            </ScrollReveal>
          </div>

          <div className="lg:col-span-7">
            <ScrollReveal direction="right" delay={200}>
              <ThreeDCard maxTilt={5}>
                <div className="bg-white border border-slate-200/50 rounded-2xl p-8 shadow-sm space-y-6 preserve-3d glass-glow text-left">
                  
                  {/* SDG 8 Breakdown */}
                  <div className="flex gap-5 preserve-3d">
                    <div className="bg-emerald-850 h-11 w-11 rounded-xl text-white flex items-center justify-center text-base font-black flex-shrink-0 shadow-md shadow-emerald-800/20 preserve-3d">
                      <span style={{ transform: 'translateZ(10px)' }}>8</span>
                    </div>
                    <div>
                      <h4 className="text-xs font-extrabold text-slate-950 uppercase tracking-wide">Mendukung SDG 8 (Pekerjaan Layak & Pertumbuhan Ekonomi)</h4>
                      <p className="text-[13px] text-slate-450 leading-relaxed mt-2 font-medium">
                        Kami merangkul kelompok inklusi, ibu rumah tangga, dan pemuda di Gianyar, Surabaya, Bandung, dan Gayo demi mewujudkan kedaulatan ekonomi daerah berbasis upah bermartabat (*Fair Trade*).
                      </p>
                    </div>
                  </div>

                  {/* SDG 12 Breakdown */}
                  <div className="flex gap-5 pt-6 border-t border-slate-100 preserve-3d">
                    <div className="bg-slate-950 h-11 w-11 rounded-xl text-white flex items-center justify-center text-base font-black flex-shrink-0 shadow-md preserve-3d">
                      <span style={{ transform: 'translateZ(10px)' }}>12</span>
                    </div>
                    <div>
                      <h4 className="text-xs font-extrabold text-slate-950 uppercase tracking-wide">Mendukung SDG 12 (Konsumsi & Produksi yang Bertanggung Jawab)</h4>
                      <p className="text-[13px] text-slate-450 leading-relaxed mt-2 font-medium">
                        Mengkampanyekan sirkularitas produk—di mana limbah kain garmen dan botol plastik sekali pakai diolah kembali menjadi produk fungsional estetik yang berdaya guna puluhan tahun.
                      </p>
                    </div>
                  </div>

                </div>
              </ThreeDCard>
            </ScrollReveal>
          </div>

        </div>

        {/* 3. GEN-Z EDU-HUB ARTICLES SECTION */}
        <div className="border-t border-slate-200/40 pt-20 mb-12">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-10 max-w-5xl mx-auto">
            <ScrollReveal direction="left">
              <div>
                <span className="text-emerald-850 font-extrabold uppercase text-xs tracking-widest block mb-1">Pusat Edukasi</span>
                <h2 className="text-2xl font-black text-slate-950 tracking-tight">Gen-Z Edu-Hub</h2>
              </div>
            </ScrollReveal>
            <ScrollReveal direction="right">
              <div className="flex items-center space-x-1.5 text-slate-400 text-xs font-extrabold uppercase tracking-widest pt-3 sm:pt-0">
                <BookOpen size={14} className="text-emerald-800 animate-pulse" />
                <span>Publikasi Mingguan</span>
              </div>
            </ScrollReveal>
          </div>

          {/* Articles Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {articles.map((art, i) => (
              <ScrollReveal key={art.id} direction="up" delay={i * 120}>
                <ThreeDCard maxTilt={10} className="h-full">
                  <article className="group bg-white rounded-2xl border border-slate-200/50 overflow-hidden hover:border-emerald-600/30 transition-all duration-300 flex flex-col h-full preserve-3d">
                    {/* Article Image Container */}
                    <div className="h-44 w-full relative overflow-hidden bg-slate-100 preserve-3d">
                      <img 
                        src={art.imageUrl} 
                        alt={art.title} 
                        className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500 ease-out" 
                      />
                      <span 
                        style={{ transform: 'translateZ(25px)' }}
                        className="absolute bottom-3 right-3 px-2.5 py-1 bg-white/95 backdrop-blur-sm text-slate-800 text-[9px] font-extrabold rounded-md shadow-md border border-slate-100"
                      >
                        {art.readTime}
                      </span>
                    </div>

                    {/* Article Contents */}
                    <div className="p-5 flex-grow flex flex-col justify-between preserve-3d text-left">
                      <div className="space-y-3">
                        <div 
                          style={{ transform: 'translateZ(10px)' }}
                          className="flex items-center space-x-3 text-[10px] text-slate-400 font-bold"
                        >
                          <span className="flex items-center space-x-1">
                            <Calendar size={11} />
                            <span>{art.date}</span>
                          </span>
                          <span className="flex items-center space-x-1">
                            <User size={11} />
                            <span>{art.author}</span>
                          </span>
                        </div>
                        <h3 
                          style={{ transform: 'translateZ(20px)' }}
                          className="text-xs font-bold text-slate-900 group-hover:text-emerald-800 transition-colors line-clamp-2 leading-snug"
                        >
                          {art.title}
                        </h3>
                        <p 
                          style={{ transform: 'translateZ(15px)' }}
                          className="text-[10px] text-slate-450 line-clamp-3 leading-relaxed"
                        >
                          {art.excerpt}
                        </p>
                      </div>
                      
                      <button 
                        style={{ transform: 'translateZ(15px)' }}
                        className="flex items-center space-x-1.5 text-[10px] font-extrabold text-emerald-850 hover:text-emerald-950 uppercase tracking-widest pt-4 border-t border-slate-100 mt-5 w-full text-left"
                      >
                        <span>Baca Selengkapnya</span>
                        <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </article>
                </ThreeDCard>
              </ScrollReveal>
            ))}
          </div>

        </div>

      </div>
    </div>
  );
}
