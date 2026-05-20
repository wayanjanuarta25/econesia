import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Store } from 'lucide-react';
import ThreeDCard from './ThreeDCard';

export default function ProductCard({ product }) {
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

  return (
    <ThreeDCard className="h-full">
      <div className="group bg-white rounded-2xl overflow-hidden border border-slate-200/50 hover:border-emerald-600/30 transition-all duration-300 flex flex-col h-full preserve-3d">
        <div className="h-48 w-full relative overflow-hidden bg-slate-100 preserve-3d">
          <img 
            src={product.imageUrl} 
            alt={product.name} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          />
          
          <div 
            style={{ transform: 'translateZ(35px)' }} 
            className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10 preserve-3d"
          >
            {product.badges.slice(0, 2).map((badge) => (
              <span
                key={badge}
                className={`px-2.5 py-0.5 rounded-md text-[9px] font-extrabold tracking-wider uppercase border shadow-md ${getBadgeColor(badge)}`}
              >
                {badge}
              </span>
            ))}
          </div>

          <span 
            style={{ transform: 'translateZ(25px)' }} 
            className="absolute bottom-3 right-3 px-2.5 py-1 bg-white/95 backdrop-blur-sm text-slate-800 text-[10px] font-bold rounded-md shadow-md border border-slate-100"
          >
            {product.category}
          </span>
        </div>

        <div className="p-5 flex-grow flex flex-col preserve-3d">
          <div 
            style={{ transform: 'translateZ(15px)' }} 
            className="flex items-center space-x-1.5 text-xs text-slate-400 mb-2"
          >
            <Store size={13} className="text-emerald-700" />
            <Link
              to={`/marketplace?search=${encodeURIComponent(product.umkmName)}`}
              className="hover:text-emerald-700 hover:underline transition-colors font-semibold text-[11px]"
            >
              {product.umkmName}
            </Link>
          </div>

          <h3 
            style={{ transform: 'translateZ(22px)' }} 
            className="text-sm font-bold text-slate-900 group-hover:text-emerald-800 transition-colors line-clamp-1 mb-1.5"
          >
            {product.name}
          </h3>

          <p 
            style={{ transform: 'translateZ(10px)' }} 
            className="text-[13px] text-slate-500 line-clamp-2 mb-4 flex-grow leading-relaxed"
          >
            {product.description}
          </p>

          <div 
            style={{ transform: 'translateZ(18px)' }} 
            className="flex justify-between items-center pt-3.5 border-t border-slate-100"
          >
            <div className="flex flex-col">
              <span className="text-[9px] text-slate-400 uppercase font-extrabold tracking-wider">Harga</span>
              <span className="text-sm font-extrabold text-slate-950">{formatPrice(product.price)}</span>
            </div>
            
            <Link
              to={`/product/${product.id}`}
              className="flex items-center justify-center h-9 px-4 bg-slate-900 text-white font-extrabold rounded-lg text-xs hover:bg-emerald-800 transition-all duration-300 laser-shine-btn"
            >
              <ShoppingBag size={12} className="mr-1.5" />
              <span>Detail</span>
            </Link>
          </div>
        </div>
      </div>
    </ThreeDCard>
  );
}
