import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import { Search, Filter, RotateCcw, HelpCircle, Check } from 'lucide-react';

export default function Marketplace() {
  const [searchParams, setSearchParams] = useSearchParams();
  
  // State for search and filters
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [selectedBadges, setSelectedBadges] = useState([]);

  // Extract query params from URL
  useEffect(() => {
    const urlSearch = searchParams.get('search');
    const urlCategory = searchParams.get('category');
    
    if (urlSearch) {
      setSearchQuery(urlSearch);
    }
    if (urlCategory) {
      setSelectedCategory(urlCategory);
    }
  }, [searchParams]);

  const categories = [
    'Semua',
    'Makanan Lokal',
    'Fashion Sustainable',
    'Produk Daur Ulang',
    'Kerajinan',
    'Rumah Tangga Eco-Friendly'
  ];

  const sustainabilityBadges = [
    'Eco Friendly',
    'Local Product',
    'Recycled',
    'Handmade'
  ];

  // Toggle sustainability badges in filter
  const handleBadgeToggle = (badge) => {
    if (selectedBadges.includes(badge)) {
      setSelectedBadges(selectedBadges.filter(b => b !== badge));
    } else {
      setSelectedBadges([...selectedBadges, badge]);
    }
  };

  // Reset all filters to default
  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('Semua');
    setSelectedBadges([]);
    setSearchParams({});
  };

  // Filter products based on search, category, and multiple badges
  const filteredProducts = products.filter(product => {
    const matchesSearch = 
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.umkmName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = 
      selectedCategory === 'Semua' || 
      product.category === selectedCategory;

    const matchesBadges = 
      selectedBadges.length === 0 || 
      selectedBadges.every(badge => 
        product.badges.some(b => b.toLowerCase() === badge.toLowerCase())
      );

    return matchesSearch && matchesCategory && matchesBadges;
  });

  return (
    <div className="bg-slate-50 min-h-screen py-10 text-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-emerald-800 font-extrabold uppercase text-xs tracking-widest block mb-2">Econesia Marketplace</span>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">Katalog Produk Berkelanjutan</h1>
          <p className="text-xs text-slate-400 mt-2">
            Beli produk ramah lingkungan terkurasi dari mitra pengrajin lokal Indonesia. Setiap transaksi mendukung keadilan upah dan mereduksi sampah.
          </p>
        </div>

        {/* Filters and Search Bar Container */}
        <div className="bg-white rounded-2xl border border-slate-200/60 p-6 shadow-sm mb-8 space-y-6">
          
          {/* Row 1: Search Input */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-4.5 w-4.5 text-slate-400" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari sabun herbal, tas daur ulang, kopi arabika, nama UMKM..."
              className="block w-full pl-11 pr-4 py-3 border border-slate-200 rounded-lg bg-slate-50/50 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-slate-950 focus:border-slate-950 focus:bg-white transition-all text-xs"
            />
          </div>

          {/* Row 2: Category Tabs */}
          <div>
            <span className="text-[9px] font-extrabold text-slate-400 block uppercase tracking-widest mb-3">Pilih Kategori</span>
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all duration-300 ${
                    selectedCategory === cat
                      ? 'bg-slate-900 text-white shadow-sm'
                      : 'bg-slate-50 text-slate-600 border border-slate-100 hover:bg-slate-100 hover:text-slate-850'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Row 3: Sustainability Badges */}
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 pt-4 border-t border-slate-100">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
              <span className="text-[9px] font-extrabold text-slate-400 block uppercase tracking-widest flex items-center space-x-1">
                <Filter size={12} className="text-slate-400" />
                <span>Filter Lencana Keberlanjutan:</span>
              </span>
              <div className="flex flex-wrap gap-2">
                {sustainabilityBadges.map((badge) => {
                  const isChecked = selectedBadges.includes(badge);
                  return (
                    <button
                      key={badge}
                      onClick={() => handleBadgeToggle(badge)}
                      className={`flex items-center space-x-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-semibold transition-all duration-205 ${
                        isChecked
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-800 font-bold'
                          : 'bg-white border-slate-200 text-slate-600 hover:border-slate-350'
                      }`}
                    >
                      <div className={`h-3 w-3 rounded border flex items-center justify-center ${
                        isChecked ? 'bg-emerald-800 border-emerald-800 text-white' : 'border-slate-300 bg-white'
                      }`}>
                        {isChecked && <Check size={8} strokeWidth={4} />}
                      </div>
                      <span className="text-[11px] font-bold">{badge}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Reset Button */}
            {(searchQuery || selectedCategory !== 'Semua' || selectedBadges.length > 0) && (
              <button
                onClick={handleResetFilters}
                className="flex items-center space-x-1 text-xs font-bold text-red-650 hover:text-red-800 transition-colors py-1.5"
              >
                <RotateCcw size={12} />
                <span>Reset Filter</span>
              </button>
            )}
          </div>

        </div>

        {/* Results Counter */}
        <div className="flex justify-between items-center mb-6 px-1">
          <p className="text-[11px] text-slate-400 font-bold">
            Menampilkan <span className="font-extrabold text-slate-700">{filteredProducts.length}</span> produk hijau terverifikasi
          </p>
        </div>

        {/* Product Grid / Empty State */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <div key={product.id} className="animate-fade-in">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="bg-white rounded-2xl border border-slate-200/60 p-12 text-center max-w-xl mx-auto shadow-sm animate-fade-in">
            <div className="h-12 w-12 bg-slate-50 text-slate-400 rounded-lg flex items-center justify-center mx-auto mb-5 border border-slate-100">
              <HelpCircle size={24} />
            </div>
            <h3 className="text-sm font-extrabold text-slate-900 mb-2">Produk Tidak Ditemukan</h3>
            <p className="text-[11px] text-slate-400 leading-relaxed mb-6">
              Maaf, kami tidak menemukan barang hijau yang cocok dengan kata kunci "{searchQuery}" atau kriteria filter aktif Anda.
            </p>
            <button
              onClick={handleResetFilters}
              className="px-5 py-2.5 bg-slate-950 hover:bg-slate-900 text-white font-bold rounded-lg transition-all text-xs inline-flex items-center space-x-1"
            >
              <RotateCcw size={12} />
              <span>Kembalikan Katalog</span>
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
