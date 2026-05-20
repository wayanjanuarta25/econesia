import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import ScrollReveal from '../components/ScrollReveal';
import ThreeDCard from '../components/ThreeDCard';
import { 
  Store, 
  ShoppingBag, 
  Trash2, 
  Users, 
  AlertTriangle, 
  Sparkles, 
  ArrowRight, 
  Search, 
  ShieldCheck,
  Smartphone,
  TrendingUp,
  Leaf,
  Utensils,
  Shirt,
  RefreshCw,
  Gift,
  Home as HomeIcon,
  Globe,
  Award
} from 'lucide-react';

export default function Home() {
  const featuredProducts = products.slice(0, 4);

  const stats = [
    { id: 1, val: '120+', label: 'UMKM Lokal', desc: 'Akses pasar digital merata', icon: <Store className="text-slate-800" size={20} /> },
    { id: 2, val: '1.500+', label: 'Produk Hijau', desc: 'Kurasi ramah lingkungan', icon: <ShoppingBag className="text-slate-800" size={20} /> },
    { id: 3, val: '3.2 Ton', label: 'Potensi Limbah', desc: 'Ditekan & didaur ulang', icon: <Trash2 className="text-slate-800" size={20} /> },
    { id: 4, val: '8.000+', label: 'Konsumen Aktif', desc: 'Eco-shoppers Gen-Z', icon: <Users className="text-slate-800" size={20} /> },
  ];

  const problems = [
    { title: 'Akses Pasar Digital Terbatas', desc: 'Banyak UMKM lokal memiliki produk ramah lingkungan berkualitas tinggi, namun terhambat kompetensi digital untuk bersaing di kancah nasional.' },
    { title: 'Maraknya Isu Greenwashing', desc: 'Konsumen Gen-Z yang peduli lingkungan kesulitan memverifikasi keabsahan klaim ramah lingkungan suatu produk karena minimnya transparansi rantai pasok.' },
  ];

  const solutions = [
    { title: 'Eco-Friendly Marketplace', desc: 'Econesia mewadahi pengrajin berkelanjutan dalam satu ekosistem niaga terpadu yang ramah pengguna.' },
    { title: 'Lencana Keberlanjutan Jujur', desc: 'Setiap produk dikurasi dengan indikator dampak ekologis riil (reduksi plastik & karbon) bebas klaim sepihak.' },
  ];

  const categories = [
    { name: 'Makanan Lokal', desc: 'Organik & Sehat', icon: <Utensils size={24} className="text-emerald-800" />, path: '/marketplace?category=Makanan+Lokal' },
    { name: 'Fashion Sustainable', desc: 'Serat Alam & Warna Nabati', icon: <Shirt size={24} className="text-emerald-800" />, path: '/marketplace?category=Fashion+Sustainable' },
    { name: 'Produk Daur Ulang', desc: 'Kreatif & Sirkular', icon: <RefreshCw size={24} className="text-emerald-800" />, path: '/marketplace?category=Produk+Daur+Ulang' },
    { name: 'Kerajinan Tangan', desc: 'Anyaman Tradisional', icon: <Gift size={24} className="text-emerald-800" />, path: '/marketplace?category=Kerajinan' },
    { name: 'Rumah Tangga Eco-Friendly', desc: 'Zero Waste Living', icon: <HomeIcon size={24} className="text-emerald-800" />, path: '/marketplace?category=Rumah+Tangga+Eco-Friendly' },
  ];

  const workflow = [
    { step: '01', title: 'Temukan Produk Lokal', desc: 'Jelajahi barang-barang bernilai kearifan lokal yang teruji standar hijaunya.', icon: <Search size={18} /> },
    { step: '02', title: 'Lihat Dampak Lingkungan', desc: 'Ketahui secara pasti jumlah sampah sekali pakai yang berhasil Anda cegah dari bumi.', icon: <Leaf size={18} /> },
    { step: '03', title: 'Hubungi via WhatsApp', desc: 'Rancang pesanan instan langsung menuju kontak UMKM untuk kesepakatan personal yang aman.', icon: <Smartphone size={18} /> },
    { step: '04', title: 'Sirkularitas Ekonomi', desc: 'Mendorong daya beli produk lokal demi terwujudnya sirkularitas ekonomi berkelanjutan.', icon: <TrendingUp size={18} /> },
  ];

  const [coords, setCoords] = useState({ rx: 0, ry: 0, px: 0, py: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    const container = e.currentTarget;
    const rect = container.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    const mouseX = e.clientX - rect.left - width / 2;
    const mouseY = e.clientY - rect.top - height / 2;

    const rx = -(mouseY / (height / 2)) * 12;
    const ry = (mouseX / (width / 2)) * 12;

    const px = (mouseX / (width / 2)) * 10;
    const py = (mouseY / (height / 2)) * 10;

    setCoords({ rx, ry, px, py });
  };

  const handleMouseEnter = () => setIsHovered(true);
  const handleMouseLeave = () => {
    setIsHovered(false);
    setCoords({ rx: 0, ry: 0, px: 0, py: 0 });
  };

  return (
    <div className="bg-slate-50 min-h-screen text-slate-800 bg-grid-pattern relative overflow-hidden">
      
      <div className="absolute top-20 left-10 w-96 h-96 bg-emerald-800/10 rounded-full blur-3xl animate-blob-glow z-0 pointer-events-none"></div>
      <div className="absolute top-[500px] right-20 w-80 h-80 bg-teal-800/10 rounded-full blur-3xl animate-blob-glow z-0 pointer-events-none" style={{ animationDelay: '-4s' }}></div>

      <section className="relative overflow-hidden pt-12 pb-20 sm:pb-28 border-b border-slate-200/40 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-7 space-y-6 text-left">
              <ScrollReveal direction="up" delay={100}>
                <div className="inline-flex items-center space-x-2 px-3 py-1.5 glass-glow rounded-xl text-slate-800 text-xs font-bold shadow-md shadow-slate-100/10">
                  <Sparkles size={13} className="text-amber-600 animate-pulse" />
                  <span className="tracking-wide">Digital Solutions for a Sustainable Future — SEFEST 2026</span>
                </div>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={200}>
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-slate-950 tracking-tight leading-[1.08] mb-4">
                  Belanja Produk Lokal, Dukung Kelestarian Bumi <span className="relative inline-block text-emerald-800">
                    Nusantara
                    <span className="absolute bottom-0 left-0 w-full h-1 bg-emerald-700/30 rounded-full"></span>
                  </span>
                </h1>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={300}>
                <p className="text-sm sm:text-base md:text-lg text-slate-500 max-w-xl leading-relaxed">
                  Econesia mendigitalisasi pelaku UMKM kerajinan dan organik Indonesia agar terhubung langsung dengan pasar Gen-Z, mempromosikan produksi sirkular, dan mengeliminasi sampah.
                </p>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={400}>
                <div className="flex flex-col sm:flex-row items-center gap-4 pt-4">
                  <Link
                    to="/marketplace"
                    className="w-full sm:w-auto px-8 py-3.5 bg-emerald-800 hover:bg-emerald-950 text-white font-extrabold rounded-xl text-xs tracking-wider uppercase transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg shadow-emerald-850/20 hover:shadow-emerald-950/30 transform hover:-translate-y-0.5 laser-shine-btn"
                  >
                    <span>Jelajahi Produk</span>
                    <ArrowRight size={14} />
                  </Link>
                  <Link
                    to="/dashboard"
                    className="w-full sm:w-auto px-8 py-3.5 bg-white hover:bg-slate-100 text-slate-700 font-extrabold rounded-xl border border-slate-200 text-xs tracking-wider uppercase transition-all duration-300 flex items-center justify-center shadow-md shadow-slate-100"
                  >
                    <span>Portal Seller UMKM</span>
                  </Link>
                </div>
              </ScrollReveal>
            </div>

            <div className="lg:col-span-5 h-[420px] flex items-center justify-center relative">
              <ScrollReveal direction="fade" delay={300} className="w-full h-full">
                <div 
                  onMouseMove={handleMouseMove}
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                  style={{
                    transform: `perspective(1000px) rotateX(${coords.rx}deg) rotateY(${coords.ry}deg)`,
                    transition: isHovered ? 'none' : 'transform 0.8s cubic-bezier(0.25, 1, 0.5, 1)',
                  }}
                  className="w-full h-full relative preserve-3d flex items-center justify-center cursor-pointer select-none"
                >
                  
                  <div 
                    style={{ transform: 'translateZ(-60px)' }}
                    className="absolute w-80 h-80 border-2 border-dashed border-emerald-800/10 rounded-full animate-orbit-slow flex items-center justify-center"
                  >
                    <div className="absolute top-1/2 left-0 h-4 w-4 bg-emerald-600/30 rounded-full blur-[2px] transform -translate-y-1/2"></div>
                    <div className="absolute top-0 left-1/2 h-3 w-3 bg-teal-500/40 rounded-full blur-[1px] transform -translate-x-1/2"></div>
                  </div>
                  
                  <div 
                    style={{ transform: 'translateZ(-30px)' }}
                    className="absolute w-64 h-64 border border-emerald-800/20 rounded-full animate-orbit-medium flex items-center justify-center"
                  >
                    <Leaf size={16} className="text-emerald-700/30 absolute bottom-0 left-1/2 transform -translate-x-1/2 rotate-45" />
                  </div>

                  <div 
                    style={{ transform: 'translateZ(-40px)' }}
                    className="absolute w-44 h-44 bg-gradient-to-tr from-emerald-600/25 to-teal-500/25 rounded-full blur-2xl animate-pulse"
                  ></div>

                  <div 
                    style={{ 
                      transform: 'translateZ(30px)',
                      boxShadow: isHovered 
                        ? '0 30px 50px rgba(16, 185, 129, 0.15), 0 10px 15px rgba(0,0,0,0.03)' 
                        : '0 20px 25px -5px rgba(0, 0, 0, 0.05)'
                    }}
                    className="w-64 h-72 glass-glow rounded-3xl p-6 flex flex-col justify-between items-center text-center preserve-3d transition-all duration-500"
                  >
                    <div className="flex flex-col items-center pt-4">
                      <div className="h-20 w-20 rounded-2xl bg-gradient-to-tr from-emerald-800 to-teal-600 flex items-center justify-center text-white shadow-xl shadow-emerald-950/20 transform hover:scale-105 transition-all duration-300 preserve-3d">
                        <Leaf size={38} style={{ transform: 'translateZ(20px)' }} className="text-white transform rotate-12 drop-shadow-md" />
                      </div>
                      <h3 style={{ transform: 'translateZ(15px)' }} className="text-sm font-black text-slate-900 mt-4 tracking-tight">Eco-Nusantara Project</h3>
                      <p style={{ transform: 'translateZ(10px)' }} className="text-[10px] text-slate-400 mt-1 max-w-[170px] leading-relaxed">Platform Niaga Hijau & Transparansi Karbon</p>
                    </div>

                    <div style={{ transform: 'translateZ(20px)' }} className="w-full">
                      <div className="px-3.5 py-2.5 bg-slate-900/5 border border-slate-950/5 rounded-2xl flex items-center justify-between text-left">
                        <div className="flex items-center space-x-2">
                          <Globe size={13} className="text-emerald-850 animate-spin" style={{ animationDuration: '6s' }} />
                          <span className="text-[9px] font-extrabold text-slate-900 uppercase tracking-wider">Metrik Bumi</span>
                        </div>
                        <span className="text-[9px] font-black text-emerald-850 bg-emerald-800/10 px-2 py-0.5 rounded-md">Verval 100%</span>
                      </div>
                    </div>
                  </div>

                  <div 
                    style={{ 
                      transform: `translateZ(65px) translate(-90px, -60px)`,
                      boxShadow: '0 15px 30px rgba(0,0,0,0.06)' 
                    }}
                    className="absolute w-36 glass-glow rounded-2xl p-3 flex items-center space-x-2.5 text-left transition-transform duration-300 preserve-3d"
                  >
                    <div className="bg-emerald-800/10 p-2 rounded-xl text-emerald-850 preserve-3d">
                      <Trash2 size={15} style={{ transform: 'translateZ(10px)' }} />
                    </div>
                    <div>
                      <span className="text-[8px] text-slate-400 font-extrabold uppercase tracking-wider block">Limbah</span>
                      <h4 className="text-[11px] font-black text-slate-900">-3.2 Ton</h4>
                    </div>
                  </div>

                  <div 
                    style={{ 
                      transform: `translateZ(85px) translate(95px, 60px)`,
                      boxShadow: '0 15px 30px rgba(16, 185, 129, 0.08)' 
                    }}
                    className="absolute w-38 glass-glow rounded-2xl p-3 flex items-center space-x-2.5 text-left transition-transform duration-300 preserve-3d"
                  >
                    <div className="bg-amber-50 p-2 rounded-xl text-amber-700 preserve-3d border border-amber-100">
                      <Award size={15} style={{ transform: 'translateZ(10px)' }} className="fill-amber-100" />
                    </div>
                    <div>
                      <span className="text-[8px] text-slate-400 font-extrabold uppercase tracking-wider block">Pemenang</span>
                      <h4 className="text-[11px] font-black text-emerald-850">SEFEST 2026</h4>
                    </div>
                  </div>

                </div>
              </ScrollReveal>
            </div>

          </div>
        </div>
      </section>

      <section className="relative py-12 z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat, i) => (
              <ScrollReveal key={stat.id} direction="up" delay={i * 100}>
                <ThreeDCard maxTilt={15}>
                  <div className="bg-white border border-slate-200/50 rounded-2xl p-5 text-left transition-all duration-300 preserve-3d glass-glow">
                    <div className="bg-slate-50 h-10 w-10 rounded-xl flex items-center justify-center mb-3.5 border border-slate-100 shadow-inner">
                      {stat.icon}
                    </div>
                    <h3 className="text-xl sm:text-2xl font-black text-slate-950 mb-0.5 tracking-tight">{stat.val}</h3>
                    <h4 className="text-[13px] font-extrabold text-emerald-850 mb-1">{stat.label}</h4>
                    <p className="text-[12.5px] text-slate-500 leading-relaxed font-medium">{stat.desc}</p>
                  </div>
                </ThreeDCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 border-t border-b border-slate-200/40 relative z-10 bg-slate-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <ScrollReveal direction="up">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight mb-3">
                Mendorong Produksi & Konsumsi Bertanggung Jawab
              </h2>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={150}>
              <p className="text-xs sm:text-sm text-slate-400">
                Menjembatani kerajinan lokal ramah lingkungan tradisional dengan gaya hidup sirkular modern generasi muda.
              </p>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <ScrollReveal direction="left" delay={200}>
              <ThreeDCard maxTilt={5}>
                <div className="bg-white border border-slate-200/50 rounded-2xl p-8 space-y-6 shadow-sm preserve-3d glass-glow">
                  <div className="flex items-center space-x-2 text-slate-900 border-b border-slate-100 pb-3">
                    <AlertTriangle size={18} className="text-amber-600 animate-pulse" />
                    <h3 className="text-xs font-extrabold uppercase tracking-wider">Tantangan Ekosistem</h3>
                  </div>
                  <div className="space-y-6">
                    {problems.map((prob, i) => (
                      <div key={i} className="flex gap-3">
                        <span className="text-xs font-extrabold text-slate-350">0{i+1}</span>
                        <div>
                          <h4 className="text-sm font-extrabold text-slate-950 mb-1">{prob.title}</h4>
                          <p className="text-[13px] text-slate-500 leading-relaxed">{prob.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </ThreeDCard>
            </ScrollReveal>

            <ScrollReveal direction="right" delay={200}>
              <ThreeDCard maxTilt={5}>
                <div className="bg-white border border-slate-200/50 rounded-2xl p-8 space-y-6 shadow-sm preserve-3d glass-glow">
                  <div className="flex items-center space-x-2 text-slate-900 border-b border-slate-100 pb-3">
                    <ShieldCheck size={18} className="text-emerald-800" />
                    <h3 className="text-xs font-extrabold uppercase tracking-wider">Solusi Econesia</h3>
                  </div>
                  <div className="space-y-6">
                    {solutions.map((sol, i) => (
                      <div key={i} className="flex gap-3">
                        <span className="text-xs font-extrabold text-slate-350">0{i+1}</span>
                        <div>
                          <h4 className="text-sm font-extrabold text-slate-950 mb-1">{sol.title}</h4>
                          <p className="text-[13px] text-slate-500 leading-relaxed">{sol.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </ThreeDCard>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto mb-16">
            <ScrollReveal direction="up">
              <span className="text-emerald-800 font-extrabold uppercase text-xs tracking-widest block mb-2">Kategori Kurasi</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
                Pilih Kategori Produk Hijau
              </h2>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={150}>
              <p className="text-xs sm:text-sm text-slate-400 mt-2">
                Setiap kategori diverifikasi bebas limbah kimia berlebih dan mengedepankan bahan baku terbarukan sirkular.
              </p>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 max-w-5xl mx-auto">
            {categories.map((cat, i) => (
              <ScrollReveal key={i} direction="up" delay={i * 100}>
                <ThreeDCard maxTilt={15}>
                  <Link
                    to={cat.path}
                    className="bg-white border border-slate-200/50 hover:border-emerald-600/30 rounded-2xl p-6 transition-all duration-300 flex flex-col items-center text-center justify-center hover:shadow-md transform preserve-3d h-full glass-glow"
                  >
                    <div className="bg-slate-50 h-12 w-12 rounded-xl flex items-center justify-center mb-4 border border-slate-100 shadow-inner group-hover:bg-emerald-50">
                      {cat.icon}
                    </div>
                    <h3 style={{ transform: 'translateZ(15px)' }} className="text-xs font-bold text-slate-850 mb-1">{cat.name}</h3>
                    <p style={{ transform: 'translateZ(10px)' }} className="text-[9px] text-slate-400 font-medium">{cat.desc}</p>
                  </Link>
                </ThreeDCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-550/10 border-t border-b border-slate-200/40 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-end mb-10 max-w-5xl mx-auto">
            <ScrollReveal direction="left">
              <div>
                <span className="text-emerald-800 font-extrabold uppercase text-xs tracking-widest block mb-1">Kurasi Unggulan</span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">Katalog Pilihan Hari Ini</h2>
              </div>
            </ScrollReveal>
            
            <ScrollReveal direction="right">
              <Link
                to="/marketplace"
                className="flex items-center space-x-1 text-xs font-extrabold text-emerald-800 hover:text-emerald-950 transition-colors pt-4 sm:pt-0 uppercase tracking-wider"
              >
                <span>Lihat Semua Produk</span>
                <ArrowRight size={14} />
              </Link>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {featuredProducts.map((prod, i) => (
              <ScrollReveal key={prod.id} direction="up" delay={i * 100}>
                <ProductCard product={prod} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white border-b border-slate-200/40 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto mb-16">
            <ScrollReveal direction="up">
              <span className="text-emerald-800 font-extrabold uppercase text-xs tracking-widest block mb-2">Alur Transaksi</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">Cara Kerja Econesia</h2>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={150}>
              <p className="text-xs sm:text-sm text-slate-400 mt-2">
                Siklus transaksi hijau tanpa perantara yang mengedepankan transparansi ekologi dan kemudahan akses.
              </p>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {workflow.map((item, i) => (
              <ScrollReveal key={i} direction="up" delay={i * 120}>
                <ThreeDCard maxTilt={8}>
                  <div className="bg-slate-50/50 rounded-2xl p-6 text-left border border-slate-200/50 hover:border-slate-350 transition-colors duration-300 relative overflow-hidden group preserve-3d h-full glass-glow">
                    <span className="absolute top-2 right-4 text-5xl font-black text-slate-200/20 group-hover:text-slate-250/30 transition-colors duration-300 z-0 select-none">
                      {item.step}
                    </span>
                    <div className="relative z-10 preserve-3d">
                      <div className="bg-slate-950 h-9 w-9 text-white rounded-lg flex items-center justify-center mb-5 shadow-md">
                        {item.icon}
                      </div>
                      <h3 style={{ transform: 'translateZ(15px)' }} className="text-sm font-extrabold text-slate-950 mb-1.5">{item.title}</h3>
                      <p style={{ transform: 'translateZ(8px)' }} className="text-[12.5px] text-slate-500 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </ThreeDCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-950 text-white relative overflow-hidden z-10">
        <div className="absolute -top-24 -left-24 w-80 h-80 bg-emerald-800/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-teal-800/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute inset-0 bg-grid-pattern-dark z-0 pointer-events-none opacity-40"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <ScrollReveal direction="up">
              <span className="text-emerald-450 font-extrabold uppercase text-xs tracking-widest block mb-2">Kerangka SDGs Internasional</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">Keselarasan SDGs PBB</h2>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={150}>
              <p className="text-xs sm:text-slate-400 mt-2 leading-relaxed">
                Econesia secara taktis menerjemahkan target SDGs PBB menjadi aksi nyata digitalisasi UMKM dan kelestarian iklim Indonesia.
              </p>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            <ScrollReveal direction="left" delay={200}>
              <ThreeDCard maxTilt={6}>
                <div className="bg-slate-900/40 border border-slate-900/60 rounded-2xl p-8 flex flex-col sm:flex-row gap-6 hover:border-slate-800 transition-all duration-300 preserve-3d glass-dark text-left h-full">
                  <div className="bg-emerald-800 h-12 w-12 rounded-xl flex-shrink-0 flex items-center justify-center text-xl font-black text-white shadow-lg shadow-emerald-950/40 preserve-3d">
                    <span style={{ transform: 'translateZ(10px)' }}>8</span>
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white mb-1.5">SDG 8: Decent Work & Economic Growth</h3>
                    <h4 className="text-[12.5px] text-emerald-400 font-bold mb-3">Pekerjaan Layak & Pertumbuhan Ekonomi</h4>
                    <p className="text-[13px] text-slate-300 leading-relaxed">
                      Menjembatani digitalisasi pengrajin tradisional di desa untuk merambah pasar nasional bebas biaya lisensi, menjamin kemitraan upah layak berkelanjutan (*Fair-Wage*), dan mengutamakan kesejahteraan pekerja difabel.
                    </p>
                  </div>
                </div>
              </ThreeDCard>
            </ScrollReveal>

            <ScrollReveal direction="right" delay={200}>
              <ThreeDCard maxTilt={6}>
                <div className="bg-slate-900/40 border border-slate-900/60 rounded-2xl p-8 flex flex-col sm:flex-row gap-6 hover:border-slate-800 transition-all duration-300 preserve-3d glass-dark text-left h-full">
                  <div className="bg-teal-800 h-12 w-12 rounded-xl flex-shrink-0 flex items-center justify-center text-xl font-black text-white shadow-lg shadow-teal-950/40 preserve-3d">
                    <span style={{ transform: 'translateZ(10px)' }}>12</span>
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white mb-1.5">SDG 12: Responsible Consumption</h3>
                    <h4 className="text-[12.5px] text-teal-450 font-bold mb-3">Konsumsi & Produksi Bertanggung Jawab</h4>
                    <p className="text-[13px] text-slate-300 leading-relaxed">
                      Memangkas rantai konsumsi sampah plastik dengan mempromosikan kemasan sirkular zero-waste, serta mengeliminasi perilaku greenwashing lewat penyediaan visualisasi dampak lingkungan yang jujur dan tervalidasi.
                    </p>
                  </div>
                </div>
              </ThreeDCard>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white relative z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="up" delay={100}>
            <div className="bg-slate-950 text-white rounded-3xl p-8 sm:p-12 border border-slate-900 shadow-2xl relative overflow-hidden preserve-3d text-left">
              <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-emerald-800/25 rounded-full blur-3xl animate-pulse"></div>
              
              <div className="relative z-10">
                <span className="text-emerald-400 font-extrabold uppercase text-xs tracking-widest block mb-2">Nilai Jual Utama (USP)</span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-8 tracking-tight">Kenapa Econesia Layak Memenangkan SEFEST 2026?</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-5">
                    <div className="flex gap-3">
                      <div className="h-5 w-5 bg-slate-800 rounded-full flex items-center justify-center text-[10px] font-bold flex-shrink-0 text-emerald-400 shadow-sm border border-slate-700">✓</div>
                      <div>
                        <h3 className="text-[13px] font-bold text-white mb-1.5">Aksesibilitas Teknologi UMKM Lokal</h3>
                        <p className="text-[12.5px] text-slate-400 leading-relaxed">Penyediaan portal mandiri inklusif bagi pengrajin pedesaan untuk melakukan penjualan nasional.</p>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <div className="h-5 w-5 bg-slate-800 rounded-full flex items-center justify-center text-[10px] font-bold flex-shrink-0 text-emerald-400 shadow-sm border border-slate-700">✓</div>
                      <div>
                        <h3 className="text-[13px] font-bold text-white mb-1.5">Impact Tracker Kuantitatif</h3>
                        <p className="text-[12.5px] text-slate-400 leading-relaxed">Menerjemahkan keputusan belanja menjadi kalkulasi riil reduksi botol plastik sekali pakai dan hemat air tanah.</p>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <div className="h-5 w-5 bg-slate-800 rounded-full flex items-center justify-center text-[10px] font-bold flex-shrink-0 text-emerald-400 shadow-sm border border-slate-700">✓</div>
                      <div>
                        <h3 className="text-[13px] font-bold text-white mb-1.5">Sinergi Asli Teknologi & Iklim</h3>
                        <p className="text-[12.5px] text-slate-400 leading-relaxed">Platform e-commerce ringan berorientasi transisi rendah emisi karbon yang mudah digunakan juri.</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-5">
                    <div className="flex gap-3">
                      <div className="h-5 w-5 bg-slate-800 rounded-full flex items-center justify-center text-[10px] font-bold flex-shrink-0 text-emerald-400 shadow-sm border border-slate-700">✓</div>
                      <div>
                        <h3 className="text-[13px] font-bold text-white mb-1.5">Didesain Spesifik untuk Gen-Z</h3>
                        <p className="text-[12.5px] text-slate-400 leading-relaxed">Menggunakan visualisasi riil, micro-learning ringkas, dan jalur instan WhatsApp Checkout.</p>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <div className="h-5 w-5 bg-slate-800 rounded-full flex items-center justify-center text-[10px] font-bold flex-shrink-0 text-emerald-400 shadow-sm border border-slate-700">✓</div>
                      <div>
                        <h3 className="text-[13px] font-bold text-white mb-1.5">Kepatuhan Target SDGs Nasional</h3>
                        <p className="text-[12.5px] text-slate-400 leading-relaxed">Membantu mempercepat pemenuhan komitmen aksi SDG 8 & 12 pemerintah Indonesia secara digital.</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-10 pt-8 border-t border-slate-900 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs">
                  <p className="text-[13px] text-slate-400 max-w-sm">
                    Bersama mendefinisikan masa depan niaga hijau yang mandiri, adil, dan sirkular.
                  </p>
                  <Link
                    to="/marketplace"
                    className="w-full sm:w-auto px-6 py-2.5 bg-white text-slate-950 font-extrabold rounded-xl hover:bg-slate-100 transition-all text-xs flex items-center justify-center space-x-1 shadow-md laser-shine-btn"
                  >
                    <span>Mulai Belanja</span>
                    <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

    </div>
  );
}
