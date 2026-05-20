import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Sparkles, 
  Target, 
  Compass, 
  Users, 
  ArrowRight,
  ShieldCheck,
  Globe,
  Mail
} from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';
import ThreeDCard from '../components/ThreeDCard';

export default function About() {
  
  // Real-world representative Unsplash portraits for the local team members
  const team = [
    { 
      name: 'Aris Nugraha', 
      role: 'Founder & Chief Executive Officer', 
      avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80',
      bio: 'Mahasiswa TechPreneurship yang berdedikasi melestarikan kearifan lokal kerajinan Indonesia secara digital.' 
    },
    { 
      name: 'Siti Rahma', 
      role: 'Lead Frontend Engineer', 
      avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&h=150&q=80',
      bio: 'Insinyur antarmuka yang berfokus menciptakan pengalaman belanja sirkular ramah pengguna, cepat, dan inklusif.' 
    },
    { 
      name: 'Dewi Lestari', 
      role: 'Head of UI/UX Design', 
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80',
      bio: 'Desainer produk digital yang meyakini keindahan visual minimalis sanggup menyederhanakan pelacakan dampak iklim.' 
    },
    { 
      name: 'Bambang Aditya', 
      role: 'Sustainability Specialist', 
      avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80',
      bio: 'Ahli keberlanjutan yang bertanggung jawab memverifikasi koefisien reduksi plastik dan emisi karbon mitra UMKM.' 
    }
  ];

  return (
    <div className="bg-slate-50 min-h-screen py-16 text-slate-800 bg-grid-pattern relative overflow-hidden">
      
      {/* Animated Background Mesh Blobs */}
      <div className="absolute top-10 left-10 w-96 h-96 bg-emerald-800/10 rounded-full blur-3xl pointer-events-none z-0"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-teal-800/10 rounded-full blur-3xl pointer-events-none z-0" style={{ animationDelay: '-4s' }}></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <ScrollReveal direction="up">
            <span className="text-emerald-855 font-extrabold uppercase text-xs tracking-widest block mb-2">Eco-Startup Brand Story</span>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={150}>
            <h1 className="text-3xl sm:text-4xl font-black text-slate-955 tracking-tight">Menghubungkan Inovasi & Konservasi</h1>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={250}>
            <p className="text-xs sm:text-sm text-slate-400 mt-2 max-w-2xl mx-auto leading-relaxed">
              Pelajari visi besar di balik berdirinya Econesia, keselarasan SDGs kami, dan tim kreatif muda yang merancangnya untuk SEFEST 2026.
            </p>
          </ScrollReveal>
        </div>

        {/* 1. BRAND STORY & PURPOSE */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24 max-w-5xl mx-auto text-left">
          
          {/* Brand Vision text */}
          <div className="lg:col-span-6 space-y-5">
            <ScrollReveal direction="left">
              <span className="text-emerald-850 font-extrabold uppercase text-xs tracking-widest block">Latar Belakang</span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-950 leading-tight">
                Lahir dari Keberlanjutan Sirkular Nusantara
              </h2>
            </ScrollReveal>
            <ScrollReveal direction="left" delay={150}>
              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-medium">
                Econesia didirikan sebagai wujud kepedulian kami terhadap krisis iklim global serta minimnya sarana promosi digital bagi para pengrajin pedesaan tradisional Indonesia yang memproduksi barang-barang berkelanjutan tanpa bahan kimia berbahaya.
              </p>
            </ScrollReveal>
            <ScrollReveal direction="left" delay={250}>
              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-medium">
                Menggunakan teknologi cerdas, kami memotong mata rantai penjualan tengkulak yang merugikan pengrajin kecil, memberikan transparansi indikator reduksi sampah plastik, dan menyajikan literasi iklim bagi generasi muda Indonesia.
              </p>
            </ScrollReveal>
          </div>

          {/* Visi & Misi Cards Column */}
          <div className="lg:col-span-6 space-y-4">
            <ScrollReveal direction="right" delay={200}>
              <ThreeDCard maxTilt={5}>
                <div className="bg-white border border-slate-200/50 p-6 rounded-2xl shadow-sm flex items-start space-x-4 preserve-3d glass-glow">
                  <div className="bg-slate-50 h-10 w-10 rounded-xl border border-slate-100 flex items-center justify-center flex-shrink-0 shadow-inner">
                    <Target size={18} className="text-emerald-850" />
                  </div>
                  <div>
                    <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-wide mb-1">Visi Platform</h3>
                    <p className="text-[13px] text-slate-500 leading-relaxed">
                      Menjadi ekosistem niaga sirkular digital terbesar di Indonesia yang mampu mentransformasi UMKM hijau lokal agar berdaulat secara teknologi dan ekonomi nasional.
                    </p>
                  </div>
                </div>
              </ThreeDCard>
            </ScrollReveal>

            <ScrollReveal direction="right" delay={300}>
              <ThreeDCard maxTilt={5}>
                <div className="bg-white border border-slate-200/50 p-6 rounded-2xl shadow-sm flex items-start space-x-4 preserve-3d glass-glow">
                  <div className="bg-slate-50 h-10 w-10 rounded-xl border border-slate-100 flex items-center justify-center flex-shrink-0 shadow-inner">
                    <Compass size={18} className="text-emerald-850" />
                  </div>
                  <div>
                    <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-wide mb-1">Misi Operasional</h3>
                    <p className="text-[13px] text-slate-500 leading-relaxed">
                      Mendigitalisasi inventaris UMKM berkelanjutan secara inklusif, menghitung dampak lingkungan secara jujur, dan mengajak Gen-Z memilih gaya hidup zero-waste.
                    </p>
                  </div>
                </div>
              </ThreeDCard>
            </ScrollReveal>
          </div>

        </div>

        {/* 2. PREMIUM DEVELOPER TEAM SHOWCASE */}
        <div className="border-t border-slate-200/40 pt-20 mb-24 max-w-5xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <ScrollReveal direction="up">
              <span className="text-emerald-850 font-extrabold uppercase text-xs tracking-widest block mb-2">Tim Pengembang</span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-955 tracking-tight">Kreator Muda di Balik Econesia</h2>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={150}>
              <p className="text-xs sm:text-sm text-slate-400 mt-2 max-w-xl mx-auto">
                Mahasiswa dan desainer muda yang berkolaborasi mensinergikan teknologi web digital dengan komitmen aksi SDGs global.
              </p>
            </ScrollReveal>
          </div>

          {/* Team Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <ScrollReveal key={i} direction="up" delay={i * 120}>
                <ThreeDCard maxTilt={15} className="h-full">
                  <div className="bg-white border border-slate-200/50 rounded-2xl p-6 shadow-sm hover:border-emerald-600/20 transition-colors flex flex-col items-center text-center justify-between preserve-3d h-full glass-glow">
                    <div className="space-y-4 preserve-3d">
                      {/* Portrait Avatar */}
                      <div 
                        style={{ transform: 'translateZ(40px)' }}
                        className="h-20 w-20 rounded-full overflow-hidden bg-slate-100 border-2 border-white shadow-md mx-auto preserve-3d"
                      >
                        <img 
                          src={member.avatarUrl} 
                          alt={member.name} 
                          className="w-full h-full object-cover" 
                        />
                      </div>
                      
                      {/* Text Details */}
                      <div className="preserve-3d">
                        <h3 style={{ transform: 'translateZ(25px)' }} className="text-xs font-extrabold text-slate-950">{member.name}</h3>
                        <span style={{ transform: 'translateZ(18px)' }} className="text-[9px] text-emerald-850 font-extrabold block uppercase tracking-wider mt-1">{member.role}</span>
                        <p style={{ transform: 'translateZ(10px)' }} className="text-[10px] text-slate-450 leading-relaxed mt-3.5 font-medium">{member.bio}</p>
                      </div>
                    </div>

                    {/* Social media connections */}
                    <div 
                      style={{ transform: 'translateZ(12px)' }}
                      className="flex space-x-3 pt-4 border-t border-slate-100 mt-5 w-full justify-center text-slate-400 preserve-3d"
                    >
                      <button className="hover:text-emerald-850 transition-colors">
                        <Globe size={13} />
                      </button>
                      <button className="hover:text-emerald-850 transition-colors">
                        <Mail size={13} />
                      </button>
                    </div>
                  </div>
                </ThreeDCard>
              </ScrollReveal>
            ))}
          </div>

        </div>

        {/* 3. PITCH LOMBA SEFEST 2026 (Dark Minimalist Box) */}
        <div className="max-w-4xl mx-auto mb-12">
          <ScrollReveal direction="up" delay={150}>
            <div className="bg-slate-950 text-white rounded-3xl p-8 sm:p-12 border border-slate-900 shadow-2xl text-center space-y-6 relative overflow-hidden preserve-3d">
              {/* Background Glow Mesh */}
              <div className="absolute -top-24 -right-24 w-64 h-64 bg-emerald-800/20 rounded-full blur-3xl pointer-events-none"></div>
              
              <div className="relative z-10 max-w-2xl mx-auto space-y-5">
                <span className="text-emerald-400 font-extrabold uppercase text-[10px] tracking-widest block">SEFEST 2026 Web Design Competition</span>
                <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-tight">
                  Masa Depan Sirkular yang Mandiri & Adil
                </h2>
                <p className="text-[12.5px] sm:text-xs text-slate-400 leading-relaxed font-medium">
                  Econesia membuktikan bahwa inovasi web modern sanggup mendongkrak kesejahteraan UMKM di pedesaan, mereduksi berton-ton potensi limbah plastik sekali pakai, sekaligus memberdayakan generasi muda Indonesia untuk mengutamakan kearifan ekologi berkelanjutan.
                </p>
                
                <div className="pt-4 flex flex-col sm:flex-row justify-center items-center gap-4">
                  <Link
                    to="/marketplace"
                    className="w-full sm:w-auto px-8 py-3 bg-white text-slate-950 font-extrabold rounded-xl hover:bg-slate-100 transition-all text-xs flex items-center justify-center space-x-1 shadow-md laser-shine-btn"
                  >
                    <span>Buka Marketplace</span>
                    <ArrowRight size={13} />
                  </Link>
                  <Link
                    to="/impact"
                    className="w-full sm:w-auto px-8 py-3 bg-slate-900 border border-slate-800 text-white font-extrabold rounded-xl hover:bg-slate-850 transition-all text-xs shadow-inner"
                  >
                    Lihat Dampak Hijau
                  </Link>
                </div>
              </div>

            </div>
          </ScrollReveal>
        </div>

      </div>
    </div>
  );
}
