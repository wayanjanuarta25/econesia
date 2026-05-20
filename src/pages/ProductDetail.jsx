import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getProductById, getSimilarProducts } from '../data/products';
import { getUMKMById } from '../data/umkms';
import Breadcrumbs from '../components/Breadcrumbs';
import ProductCard from '../components/ProductCard';
import { 
  Phone, 
  Store, 
  MapPin, 
  ShieldCheck, 
  Info, 
  Leaf, 
  ArrowLeft,
  ChevronRight,
  TrendingUp
} from 'lucide-react';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const product = getProductById(id);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h2 className="text-xl font-bold text-slate-800 mb-4">Produk Tidak Ditemukan</h2>
        <p className="text-xs text-slate-500 mb-8">Maaf, produk ramah lingkungan dengan ID "{id}" tidak tersedia.</p>
        <Link
          to="/marketplace"
          className="px-5 py-2.5 bg-emerald-800 text-white font-bold rounded-lg text-xs"
        >
          Kembali ke Marketplace
        </Link>
      </div>
    );
  }

  const umkm = getUMKMById(product.umkmId);
  const similarProducts = getSimilarProducts(product.category, product.id);

  const formatPrice = (num) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(num);
  };

  const getBadgeColor = (badge) => {
    switch (badge.toLowerCase()) {
      case 'recycled':
        return 'bg-blue-50 text-blue-800 border-blue-100';
      case 'handmade':
        return 'bg-amber-50 text-amber-800 border-amber-100';
      case 'eco friendly':
        return 'bg-emerald-50 text-emerald-800 border-emerald-100';
      default:
        return 'bg-teal-50 text-teal-800 border-teal-100';
    }
  };

  const waNumber = '6282134567890';
  const encodedText = encodeURIComponent(product.whatsappText);
  const waLink = `https://api.whatsapp.com/send?phone=${waNumber}&text=${encodedText}`;

  return (
    <div className="bg-slate-50 min-h-screen py-8 text-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <Breadcrumbs 
          items={[
            { name: 'Marketplace', path: '/marketplace' },
            { name: product.category, path: `/marketplace?category=${encodeURIComponent(product.category)}` },
            { name: product.name, path: '#' }
          ]} 
        />

        <button
          onClick={() => navigate(-1)}
          className="flex items-center space-x-1.5 text-xs font-bold text-slate-500 hover:text-slate-800 transition-colors mb-6"
        >
          <ArrowLeft size={13} />
          <span>Kembali</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          
          <div className="lg:col-span-5 space-y-6">
            
            <div className="h-80 sm:h-96 w-full bg-slate-100 rounded-2xl relative overflow-hidden border border-slate-200 shadow-sm">
              <img 
                src={product.imageUrl} 
                alt={product.name} 
                className="w-full h-full object-cover" 
              />
            </div>

            <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-md border border-slate-800 relative overflow-hidden">
              <div className="flex items-center space-x-2 text-emerald-400 mb-4">
                <Leaf size={16} className="fill-emerald-400/10" />
                <h3 className="text-xs font-extrabold uppercase tracking-wider">Lacak Dampak Hijau Produk</h3>
              </div>

              <div className="space-y-3">
                {product.impact.map((imp, idx) => (
                  <div key={idx} className="flex gap-3">
                    <div className="h-4.5 w-4.5 bg-slate-800 rounded flex items-center justify-center text-[10px] font-bold flex-shrink-0 mt-0.5 text-emerald-400">
                      0{idx + 1}
                    </div>
                    <p className="text-[12.5px] text-slate-300 leading-relaxed">
                      {imp}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5 pt-4 border-t border-slate-800 text-[9px] text-slate-500 font-bold uppercase tracking-wider flex items-center space-x-1">
                <TrendingUp size={11} className="text-emerald-400" />
                <span>Terverifikasi oleh Tim Keberlanjutan Econesia</span>
              </div>
            </div>

          </div>

          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/60 p-6 sm:p-8 shadow-sm flex flex-col justify-between">
            
            <div className="space-y-6">
              
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-1 bg-slate-100 text-slate-800 text-[10px] font-extrabold rounded border border-slate-200">
                  {product.category}
                </span>
                {product.badges.map((badge) => (
                  <span
                    key={badge}
                    className={`px-2.5 py-1 rounded-md text-[10px] font-extrabold uppercase border ${getBadgeColor(badge)}`}
                  >
                    {badge}
                  </span>
                ))}
              </div>

              <div>
                <h1 className="text-xl sm:text-2xl font-black text-slate-950 leading-tight mb-1.5">
                  {product.name}
                </h1>
                <div className="text-xl sm:text-2xl font-extrabold text-emerald-800">
                  {formatPrice(product.price)}
                </div>
              </div>

              {umkm && (
                <div className="flex items-center justify-between p-4 bg-slate-50 border border-slate-200/60 rounded-xl">
                  <div className="flex items-center space-x-3">
                    <img 
                      src={umkm.imageUrl} 
                      alt={umkm.name} 
                      className="h-10 w-10 rounded-lg object-cover border border-white shadow-sm flex-shrink-0" 
                    />
                    <div>
                      <h4 className="text-xs font-bold text-slate-900 flex items-center">
                        <Store size={13} className="mr-1 text-emerald-800" />
                        {umkm.name}
                      </h4>
                      <p className="text-[10px] text-slate-400 flex items-center mt-0.5">
                        <MapPin size={11} className="mr-1 text-slate-400" />
                        {umkm.location}
                      </p>
                    </div>
                  </div>
                  <Link
                    to={`/marketplace?search=${encodeURIComponent(umkm.name)}`}
                    className="text-[11px] font-extrabold text-emerald-850 hover:text-emerald-950 transition-colors flex items-center space-x-0.5"
                  >
                    <span>Kunjungi Toko</span>
                    <ChevronRight size={13} />
                  </Link>
                </div>
              )}

              <div className="space-y-2">
                <h3 className="text-xs font-extrabold text-slate-950 uppercase tracking-wider border-b border-slate-100 pb-1">Deskripsi Produk</h3>
                <p className="text-[13.5px] text-slate-500 leading-relaxed">
                  {product.description}
                </p>
              </div>

              <div className="space-y-3 pt-2">
                <h3 className="text-xs font-extrabold text-slate-950 uppercase tracking-wider flex items-center space-x-1 border-b border-slate-100 pb-1">
                  <span>Spesifikasi Teknis</span>
                </h3>
                <div className="border border-slate-200/60 rounded-lg overflow-hidden text-[11px]">
                  <table className="min-w-full divide-y divide-slate-150">
                    <tbody className="divide-y divide-slate-100 bg-white">
                      {Object.entries(product.specs).map(([key, val]) => (
                        <tr key={key}>
                          <td className="px-4 py-2.5 bg-slate-50 text-slate-500 font-bold w-1/3">{key}</td>
                          <td className="px-4 py-2.5 text-slate-800 font-medium">{val}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>

            <div className="mt-8 pt-6 border-t border-slate-100 space-y-4">
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-12 bg-emerald-800 text-white rounded-lg flex items-center justify-center font-bold text-xs uppercase tracking-wider hover:bg-emerald-950 transition-all duration-300 space-x-2 shadow-sm"
              >
                <Phone size={14} className="fill-white text-emerald-850" />
                <span>Pesan Produk via WhatsApp</span>
              </a>
              <div className="flex items-center justify-center space-x-1.5 text-[9px] text-slate-400">
                <ShieldCheck size={13} className="text-emerald-700" />
                <span>Pemesanan langsung & aman dengan transaksi sirkular terverifikasi UMKM</span>
              </div>
            </div>

          </div>

        </div>

        {similarProducts.length > 0 && (
          <div className="border-t border-slate-200/60 pt-12 mb-10">
            <h2 className="text-lg font-extrabold text-slate-950 mb-6 border-l-4 border-emerald-800 pl-3">
              Rekomendasi Produk Serupa
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {similarProducts.map((prod) => (
                <div key={prod.id}>
                  <ProductCard product={prod} />
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
