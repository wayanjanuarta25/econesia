import React from 'react';
import { Link } from 'react-router-dom';
import { Leaf, Mail, MapPin, Phone, Heart, Award } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-12">
          
          {/* Column 1: Brand and SDGs Focus */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center group">
              <img 
                src="/logo-econesia.png" 
                alt="Econesia Logo" 
                className="h-9 sm:h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-105" 
              />
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              Platform marketplace digital yang menghubungkan UMKM lokal dengan generasi muda peduli lingkungan demi mewujudkan ekosistem ekonomi berkelanjutan di Indonesia.
            </p>
            {/* SDGs Badges Display */}
            <div className="flex items-center space-x-3 pt-2">
              <div className="flex items-center justify-center bg-emerald-950 text-emerald-400 border border-emerald-900 rounded-lg p-2 font-bold text-xs" title="SDG 8: Decent Work & Economic Growth">
                <Award size={14} className="mr-1 text-emerald-400" />
                SDG 8
              </div>
              <div className="flex items-center justify-center bg-teal-950 text-teal-400 border border-teal-900 rounded-lg p-2 font-bold text-xs" title="SDG 12: Responsible Consumption & Production">
                <Award size={14} className="mr-1 text-teal-400" />
                SDG 12
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-base mb-4 tracking-wider uppercase">Menu Utama</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:text-emerald-400 transition-colors duration-200 block py-1">Beranda (Home)</Link>
              </li>
              <li>
                <Link to="/marketplace" className="hover:text-emerald-400 transition-colors duration-200 block py-1">Katalog Produk</Link>
              </li>
              <li>
                <Link to="/umkm" className="hover:text-emerald-400 transition-colors duration-200 block py-1">Profil Mitra UMKM</Link>
              </li>
              <li>
                <Link to="/impact" className="hover:text-emerald-400 transition-colors duration-200 block py-1">Lacak Dampak Lingkungan</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-emerald-400 transition-colors duration-200 block py-1">Tentang Econesia</Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Product Categories */}
          <div>
            <h3 className="text-white font-semibold text-base mb-4 tracking-wider uppercase">Kategori Hijau</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/marketplace?category=Makanan+Lokal" className="hover:text-emerald-400 transition-colors duration-200 block py-1">Makanan & Minuman Lokal</Link>
              </li>
              <li>
                <Link to="/marketplace?category=Fashion+Sustainable" className="hover:text-emerald-400 transition-colors duration-200 block py-1">Fashion Ramah Lingkungan</Link>
              </li>
              <li>
                <Link to="/marketplace?category=Produk+Daur+Ulang" className="hover:text-emerald-400 transition-colors duration-200 block py-1">Produk Daur Ulang Kreatif</Link>
              </li>
              <li>
                <Link to="/marketplace?category=Kerajinan" className="hover:text-emerald-400 transition-colors duration-200 block py-1">Kerajinan Tangan Tradisional</Link>
              </li>
              <li>
                <Link to="/marketplace?category=Rumah+Tangga+Eco-Friendly" className="hover:text-emerald-400 transition-colors duration-200 block py-1">Perabotan Zero-Waste</Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Competition Info */}
          <div className="space-y-3">
            <h3 className="text-white font-semibold text-base mb-4 tracking-wider uppercase">Hubungi Kami</h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-center space-x-2">
                <MapPin size={16} className="text-emerald-500 flex-shrink-0" />
                <span>Jakarta, Indonesia</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone size={16} className="text-emerald-500 flex-shrink-0" />
                <span>+62 821-3456-7890</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail size={16} className="text-emerald-500 flex-shrink-0" />
                <span>info@econesia.id</span>
              </li>
            </ul>
            <div className="mt-4 p-3 bg-slate-800/50 rounded-xl border border-slate-800 text-xs text-slate-400">
              <span className="font-bold text-emerald-400">SEFEST 2026 Project:</span>
              <p className="mt-1">Gen-Z TechPreneur: Digital Solutions for a Sustainable Future.</p>
            </div>
          </div>

        </div>

        {/* Divider */}
        <div className="border-t border-slate-800 my-8"></div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center text-xs text-slate-500 text-center space-y-4 md:space-y-0">
          <p>© {new Date().getFullYear()} Econesia. All rights reserved.</p>
          <p className="flex items-center justify-center">
            Dibuat dengan <Heart size={12} className="text-red-500 mx-1 fill-red-500 animate-pulse" /> untuk Kompetisi Web Design SEFEST 2026
          </p>
        </div>
      </div>
    </footer>
  );
}
