import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Package, 
  BarChart3, 
  Lightbulb, 
  Plus, 
  Trash2, 
  Edit3, 
  Eye, 
  ShoppingBag,
  TrendingUp,
  Leaf,
  PlusCircle,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';
import ThreeDCard from '../components/ThreeDCard';

export default function DashboardUMKM() {
  const [activeTab, setActiveTab] = useState('summary');

  // Sidebar Menu Items
  const menuItems = [
    { id: 'summary', name: 'Ringkasan', icon: <LayoutDashboard size={16} /> },
    { id: 'products', name: 'Produk Saya', icon: <Package size={16} /> },
    { id: 'impact', name: 'Analisis Dampak', icon: <BarChart3 size={16} /> },
    { id: 'tips', name: 'Tips Penjualan', icon: <Lightbulb size={16} /> },
  ];

  // Dummy Initial Products of Bumi Craft Bali
  const [vendorProducts, setVendorProducts] = useState([
    { id: 'v-1', name: 'Sabun Herbal Kelapa & Serai', price: 35000, category: 'Rumah Tangga Eco-Friendly', badge: 'Eco Friendly', sales: 24 },
    { id: 'v-2', name: 'Sedotan Bambu Alami Set', price: 25000, category: 'Rumah Tangga Eco-Friendly', badge: 'Recycled', sales: 52 },
    { id: 'v-3', name: 'Keranjang Anyaman Serbaguna', price: 120000, category: 'Kerajinan', badge: 'Handmade', sales: 12 },
    { id: 'v-4', name: 'Lilin Aromaterapi Kedelai', price: 45000, category: 'Rumah Tangga Eco-Friendly', badge: 'Eco Friendly', sales: 30 }
  ]);

  // Form State for Adding Product
  const [newProdName, setNewProdName] = useState('');
  const [newProdPrice, setNewProdPrice] = useState('');
  const [newProdCategory, setNewProdCategory] = useState('Rumah Tangga Eco-Friendly');
  const [newProdBadge, setNewProdBadge] = useState('Eco Friendly');
  const [showSuccessToast, setShowSuccessToast] = useState(false);

  // Handle Adding Product dynamically to local state list
  const handleAddProduct = (e) => {
    e.preventDefault();
    if (!newProdName || !newProdPrice) return;

    const newProduct = {
      id: `v-${Date.now()}`,
      name: newProdName,
      price: parseFloat(newProdPrice),
      category: newProdCategory,
      badge: newProdBadge,
      sales: 0
    };

    setVendorProducts([newProduct, ...vendorProducts]);
    
    // Clear Form inputs
    setNewProdName('');
    setNewProdPrice('');
    
    // Trigger Success Notification Toast
    setShowSuccessToast(true);
    setTimeout(() => setShowSuccessToast(false), 4000);
  };

  // Delete Product
  const handleDeleteProduct = (id) => {
    setVendorProducts(vendorProducts.filter(p => p.id !== id));
  };

  // Format price helper
  const formatPrice = (num) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(num);
  };

  // Render Stats Row
  const stats = [
    { name: 'Total Produk', val: vendorProducts.length, change: '+1 baru', icon: <Package size={16} className="text-emerald-850" /> },
    { name: 'Total Pesanan', val: vendorProducts.reduce((sum, p) => sum + p.sales, 0) + 12, change: '+15% minggu ini', icon: <ShoppingBag size={16} className="text-teal-800" /> },
    { name: 'Total Pengunjung', val: '1,420', change: '+24% bulan ini', icon: <Eye size={16} className="text-blue-800" /> },
    { name: 'Estimasi Dampak Lingkungan', val: `${(vendorProducts.length * 75).toFixed(0)} kg`, change: 'Kontribusi Hijau', icon: <Leaf size={16} className="text-emerald-850" /> },
  ];

  return (
    <div className="bg-slate-50 min-h-screen py-12 text-slate-800 bg-grid-pattern relative overflow-hidden">
      
      {/* Animated Glow Blobs */}
      <div className="absolute top-10 left-10 w-96 h-96 bg-emerald-800/10 rounded-full blur-3xl pointer-events-none z-0"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-teal-800/10 rounded-full blur-3xl pointer-events-none z-0" style={{ animationDelay: '-5s' }}></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Toast success notification */}
        {showSuccessToast && (
          <div className="fixed top-24 right-4 z-50 text-white px-6 py-4 rounded-xl shadow-2xl flex items-center space-x-3.5 border-l-4 border-l-emerald-500 animate-fade-in glass-dark">
            <div className="p-1.5 bg-emerald-500/20 rounded-lg flex items-center justify-center">
              <Sparkles size={16} className="text-emerald-400 animate-pulse" />
            </div>
            <div className="flex flex-col text-left">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-400">Sukses</span>
              <span className="text-xs font-bold text-slate-100">Produk Baru Berhasil Ditambahkan ke Katalog!</span>
            </div>
          </div>
        )}


        {/* Dashboard Title */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-slate-200/40 pb-6 mb-10 gap-4 text-left">
          <ScrollReveal direction="left">
            <div>
              <div className="flex items-center space-x-2.5 mb-1.5">
                <span className="px-2 py-0.5 bg-slate-200 text-slate-800 text-[9px] font-extrabold uppercase rounded border border-slate-300">
                  Mitra Verified
                </span>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Portal Pengelola Seller</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">
                Bumi Craft Bali Dashboard
              </h1>
            </div>
          </ScrollReveal>
          
          <ScrollReveal direction="right">
            <div className="bg-white border border-slate-200/50 rounded-xl px-4 py-2 shadow-sm text-xs flex items-center space-x-2.5 glass-glow">
              <div className="h-2 w-2 rounded-full bg-emerald-700 animate-pulse"></div>
              <span className="font-extrabold text-slate-700 uppercase tracking-wide">Toko Terverifikasi</span>
            </div>
          </ScrollReveal>
        </div>

        {/* Layout Grid: Sidebar + Main Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* 1. LEFT SIDEBAR PANEL */}
          <div className="lg:col-span-3 space-y-5">
            <ScrollReveal direction="left" delay={150}>
              <div className="bg-white rounded-2xl border border-slate-200/50 p-4 shadow-sm glass-glow text-left">
                <span className="text-[9px] text-slate-400 font-extrabold block uppercase tracking-widest px-3 mb-3">Navigasi Panel</span>
                <div className="space-y-1">
                  {menuItems.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => setActiveTab(item.id)}
                      className={`w-full flex items-center space-x-3 px-3.5 py-2.5 rounded-xl text-xs font-extrabold transition-all duration-300 ${
                        activeTab === item.id
                          ? 'bg-slate-100 text-slate-950 shadow-inner'
                          : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
                      }`}
                    >
                      {item.icon}
                      <span>{item.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            {/* In-app advertisement to boost local brand */}
            <ScrollReveal direction="left" delay={250}>
              <div className="bg-slate-950 text-white rounded-2xl p-5 border border-slate-900 shadow-md relative overflow-hidden text-left">
                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-800/10 rounded-full blur-2xl"></div>
                <Sparkles className="text-emerald-450 mb-3 animate-pulse" size={20} />
                <h4 className="text-white font-extrabold text-xs mb-1 uppercase tracking-wide">Tingkatkan Eksposur Toko</h4>
                <p className="text-[10px] text-slate-400 leading-relaxed mb-4">
                  Sertakan QR Code Econesia pada kemasan produk ramah lingkungan Anda untuk melacak dampak sirkular konsumen secara otomatis!
                </p>
                <button className="flex items-center space-x-1 text-[9px] font-extrabold text-white hover:text-slate-200 transition-colors uppercase tracking-widest">
                  <span>Unduh Material</span>
                  <ArrowRight size={10} />
                </button>
              </div>
            </ScrollReveal>
          </div>

          {/* 2. RIGHT MAIN CONTENT PANEL */}
          <div className="lg:col-span-9 space-y-6">
            
            {/* RENDER VIEW: SUMMARY (RINGKASAN) */}
            {activeTab === 'summary' && (
              <div className="space-y-6">
                
                {/* Stats Row grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {stats.map((stat, i) => (
                    <ScrollReveal key={i} direction="up" delay={i * 100}>
                      <ThreeDCard maxTilt={10}>
                        <div className="bg-white border border-slate-200/50 rounded-2xl p-5 shadow-sm preserve-3d glass-glow text-left h-full">
                          <div className="h-9 w-9 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-center mb-3.5 shadow-inner">
                            {stat.icon}
                          </div>
                          <span style={{ transform: 'translateZ(10px)' }} className="text-[9px] text-slate-450 font-extrabold block uppercase tracking-widest">{stat.name}</span>
                          <h3 style={{ transform: 'translateZ(20px)' }} className="text-xl font-black text-slate-950 mt-1 mb-1 tracking-tight">{stat.val}</h3>
                          <span style={{ transform: 'translateZ(12px)' }} className="text-[9px] text-emerald-850 font-extrabold">{stat.change}</span>
                        </div>
                      </ThreeDCard>
                    </ScrollReveal>
                  ))}
                </div>

                {/* Grid: Double Panel (CRUD Table on Left, Progress Tracker on Right) */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  
                  {/* Left Middle: Form Add */}
                  <div className="lg:col-span-7 space-y-6 text-left">
                    <ScrollReveal direction="up" delay={200}>
                      <div className="bg-white rounded-2xl border border-slate-200/50 p-6 shadow-sm glass-glow">
                        <div className="flex items-center space-x-1.5 mb-4 border-b border-slate-100 pb-2">
                          <PlusCircle size={16} className="text-emerald-800" />
                          <h3 className="text-xs font-extrabold text-slate-950 uppercase tracking-widest">Tambah Produk Baru</h3>
                        </div>
                        <form onSubmit={handleAddProduct} className="space-y-4">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-[9px] text-slate-450 font-extrabold uppercase tracking-widest mb-1.5">Nama Produk</label>
                              <input
                                type="text"
                                required
                                value={newProdName}
                                onChange={(e) => setNewProdName(e.target.value)}
                                placeholder="Contoh: Tas Bambu Bali"
                                className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-xs placeholder-slate-400 font-semibold focus:outline-none focus:ring-1 focus:ring-emerald-800 focus:border-emerald-800 shadow-inner"
                              />
                            </div>
                            <div>
                              <label className="block text-[9px] text-slate-455 font-extrabold uppercase tracking-widest mb-1.5">Harga (Rupiah)</label>
                              <input
                                type="number"
                                required
                                value={newProdPrice}
                                onChange={(e) => setNewProdPrice(e.target.value)}
                                placeholder="Contoh: 125000"
                                className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-xs placeholder-slate-400 font-semibold focus:outline-none focus:ring-1 focus:ring-emerald-800 focus:border-emerald-800 shadow-inner"
                              />
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-[9px] text-slate-450 font-extrabold uppercase tracking-widest mb-1.5">Kategori</label>
                              <select
                                value={newProdCategory}
                                onChange={(e) => setNewProdCategory(e.target.value)}
                                className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-xs bg-white font-semibold focus:outline-none focus:ring-1 focus:ring-emerald-800 focus:border-emerald-800 shadow-inner"
                              >
                                <option value="Rumah Tangga Eco-Friendly">Rumah Tangga Eco-Friendly</option>
                                <option value="Fashion Sustainable">Fashion Sustainable</option>
                                <option value="Produk Daur Ulang">Produk Daur Ulang</option>
                                <option value="Kerajinan">Kerajinan Tangan</option>
                                <option value="Makanan Lokal">Makanan Lokal</option>
                              </select>
                            </div>
                            <div>
                              <label className="block text-[9px] text-slate-450 font-extrabold uppercase tracking-widest mb-1.5">Lencana Lingkungan</label>
                              <select
                                value={newProdBadge}
                                onChange={(e) => setNewProdBadge(e.target.value)}
                                className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-xs bg-white font-semibold focus:outline-none focus:ring-1 focus:ring-emerald-800 focus:border-emerald-800 shadow-inner"
                              >
                                <option value="Eco Friendly">Eco Friendly</option>
                                <option value="Local Product">Local Product</option>
                                <option value="Recycled">Recycled Material</option>
                                <option value="Handmade">Handmade Craft</option>
                              </select>
                            </div>
                          </div>

                          <button
                            type="submit"
                            className="w-full py-3 bg-slate-950 hover:bg-slate-900 text-white text-xs font-extrabold rounded-xl transition-all flex items-center justify-center space-x-1 shadow-md laser-shine-btn"
                          >
                            <Plus size={14} />
                            <span>Publikasikan ke Marketplace</span>
                          </button>
                        </form>
                      </div>
                    </ScrollReveal>
                  </div>

                  {/* Right Middle: Progress Impact Indicators */}
                  <div className="lg:col-span-5 space-y-6 text-left">
                    <ScrollReveal direction="up" delay={300}>
                      <div className="bg-white rounded-2xl border border-slate-200/50 p-6 shadow-sm space-y-5 glass-glow">
                        <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                          <h3 className="text-xs font-extrabold text-slate-950 uppercase tracking-widest flex items-center space-x-1.5">
                            <TrendingUp size={14} className="text-emerald-800" />
                            <span>Metrik Ekologis Toko</span>
                          </h3>
                          <span className="text-[9px] font-extrabold text-slate-400">Kuartal II</span>
                        </div>

                        {/* Waste Target Progress Bar */}
                        <div className="space-y-2">
                          <div className="flex justify-between text-[11px] font-extrabold">
                            <span className="text-slate-650">Material Sirkular Digunakan</span>
                            <span className="text-emerald-850">85%</span>
                          </div>
                          <div className="w-full bg-slate-100 rounded-full h-1.5 shadow-inner">
                            <div className="bg-emerald-800 h-1.5 rounded-full transition-all duration-500" style={{ width: '85%' }}></div>
                          </div>
                          <p className="text-[9px] text-slate-450 font-medium">Target: 1,000 kg terpakai kembali (Tercapai: 850 kg)</p>
                        </div>

                        {/* Water Savings Progress */}
                        <div className="space-y-2">
                          <div className="flex justify-between text-[11px] font-extrabold">
                            <span className="text-slate-650">Limbah Cair Zero-Toxin</span>
                            <span className="text-emerald-850">92%</span>
                          </div>
                          <div className="w-full bg-slate-100 rounded-full h-1.5 shadow-inner">
                            <div className="bg-emerald-800 h-1.5 rounded-full transition-all duration-500" style={{ width: '92%' }}></div>
                          </div>
                          <p className="text-[9px] text-slate-455 font-medium">Telah tersertifikasi uji lab bebas residu deterjen kimia.</p>
                        </div>

                        {/* Wage Scale Index */}
                        <div className="space-y-2">
                          <div className="flex justify-between text-[11px] font-extrabold">
                            <span className="text-slate-650">Fair-Wage Index</span>
                            <span className="text-emerald-855">100%</span>
                          </div>
                          <div className="w-full bg-slate-100 rounded-full h-1.5 shadow-inner">
                            <div className="bg-emerald-850 h-1.5 rounded-full transition-all duration-500" style={{ width: '100%' }}></div>
                          </div>
                          <p className="text-[9px] text-slate-450 font-medium">Menjamin kesejahteraan upah 15 pengrajin mitra daerah.</p>
                        </div>

                      </div>
                    </ScrollReveal>
                  </div>

                </div>

                {/* Table of Products list */}
                <ScrollReveal direction="up" delay={350}>
                  <div className="bg-white rounded-2xl border border-slate-200/50 p-6 shadow-sm glass-glow text-left">
                    <div className="flex justify-between items-center mb-5 border-b border-slate-100 pb-2">
                      <h3 className="text-xs font-extrabold text-slate-950 uppercase tracking-widest flex items-center space-x-1.5">
                        <Package size={14} className="text-emerald-800" />
                        <span>Inventaris Produk Terdaftar ({vendorProducts.length})</span>
                      </h3>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr className="border-b border-slate-100 text-slate-400 uppercase font-extrabold text-[9px] tracking-widest">
                            <th className="py-2.5 px-4">Nama Produk</th>
                            <th className="py-2.5 px-4">Kategori</th>
                            <th className="py-2.5 px-4">Harga</th>
                            <th className="py-2.5 px-4">Lencana</th>
                            <th className="py-2.5 px-4 text-center">Penjualan</th>
                            <th className="py-2.5 px-4 text-right">Aksi</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                          {vendorProducts.map((prod) => (
                            <tr key={prod.id} className="hover:bg-slate-50/50 transition-colors">
                              <td className="py-3 px-4 font-bold text-slate-950">{prod.name}</td>
                              <td className="py-3 px-4 text-slate-500 font-medium">{prod.category}</td>
                              <td className="py-3 px-4 font-extrabold text-slate-800">{formatPrice(prod.price)}</td>
                              <td className="py-3 px-4">
                                <span className="px-2 py-0.5 bg-slate-50 border border-slate-200 text-slate-700 rounded-md text-[9px] font-extrabold uppercase">
                                  {prod.badge}
                                </span>
                              </td>
                              <td className="py-3 px-4 text-center font-extrabold text-slate-650">{prod.sales} unit</td>
                              <td className="py-3 px-4 text-right space-x-2">
                                <button className="text-slate-450 hover:text-slate-950 transition-colors p-1" title="Edit">
                                  <Edit3 size={13} />
                                </button>
                                <button 
                                  onClick={() => handleDeleteProduct(prod.id)}
                                  className="text-slate-450 hover:text-red-750 transition-colors p-1" 
                                  title="Hapus"
                                >
                                  <Trash2 size={13} />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </ScrollReveal>

              </div>
            )}

            {/* RENDER VIEW: PRODUCTS CATALOG */}
            {activeTab === 'products' && (
              <ScrollReveal direction="fade">
                <div className="bg-white rounded-2xl border border-slate-200/50 p-6 shadow-sm space-y-6 glass-glow text-left">
                  <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                    <h3 className="text-xs font-extrabold text-slate-955 uppercase tracking-widest">Katalog Produk Toko</h3>
                    <button
                      onClick={() => setActiveTab('summary')}
                      className="flex items-center space-x-1 px-3.5 py-2 bg-slate-950 text-white rounded-xl text-xs font-extrabold hover:bg-slate-900 shadow-md transition-all laser-shine-btn"
                    >
                      <Plus size={12} />
                      <span>Tambah Produk</span>
                    </button>
                  </div>
                  
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="border-b border-slate-100 text-slate-400 uppercase font-extrabold text-[9px] tracking-widest">
                          <th className="py-2.5 px-4">Nama Produk</th>
                          <th className="py-2.5 px-4">Kategori</th>
                          <th className="py-2.5 px-4">Harga</th>
                          <th className="py-2.5 px-4">Lencana</th>
                          <th className="py-2.5 px-4 text-center">Penjualan</th>
                          <th className="py-2.5 px-4 text-right">Aksi</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-50">
                        {vendorProducts.map((prod) => (
                          <tr key={prod.id} className="hover:bg-slate-50/50 transition-colors">
                            <td className="py-3 px-4 font-bold text-slate-950">{prod.name}</td>
                            <td className="py-3 px-4 text-slate-550 font-medium">{prod.category}</td>
                            <td className="py-3 px-4 font-extrabold text-slate-800">{formatPrice(prod.price)}</td>
                            <td className="py-3 px-4">
                              <span className="px-2 py-0.5 bg-slate-50 border border-slate-200 text-slate-700 rounded-md text-[9px] font-extrabold uppercase">
                                {prod.badge}
                              </span>
                            </td>
                            <td className="py-3 px-4 text-center font-extrabold text-slate-650">{prod.sales} unit</td>
                            <td className="py-3 px-4 text-right space-x-2">
                              <button className="text-slate-450 hover:text-slate-950 transition-colors p-1" title="Edit">
                                <Edit3 size={13} />
                              </button>
                              <button 
                                onClick={() => handleDeleteProduct(prod.id)}
                                className="text-slate-450 hover:text-red-750 transition-colors p-1" 
                                title="Hapus"
                              >
                                <Trash2 size={13} />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </ScrollReveal>
            )}

            {/* RENDER VIEW: ANALISIS DAMPAK */}
            {activeTab === 'impact' && (
              <ScrollReveal direction="fade">
                <div className="bg-white rounded-2xl border border-slate-200/50 p-6 sm:p-8 shadow-sm space-y-6 glass-glow text-left">
                  <div className="border-b border-slate-100 pb-3">
                    <h3 className="text-sm font-extrabold text-slate-950 mb-1">Metrik Analisis Dampak Sirkular</h3>
                    <p className="text-[11px] text-slate-400 leading-relaxed">
                      Kuantifikasi sumbangsih ekologis penjualan barang hijau Anda ke pasar digital Indonesia.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                    <div className="bg-slate-50 border border-slate-200/50 p-5 rounded-2xl">
                      <span className="text-[9px] text-slate-450 font-extrabold block uppercase tracking-widest">Pengurangan Plastik</span>
                      <h4 className="text-xl font-black text-emerald-850 mt-2 mb-1">850 kg</h4>
                      <p className="text-[10px] text-slate-450 leading-relaxed font-semibold">Bahan anyaman daur ulang pandan.</p>
                    </div>
                    <div className="bg-slate-50 border border-slate-200/50 p-5 rounded-2xl">
                      <span className="text-[9px] text-slate-455 font-extrabold block uppercase tracking-widest">Mitigasi Emisi CO2</span>
                      <h4 className="text-xl font-black text-emerald-850 mt-2 mb-1">1.2 Ton</h4>
                      <p className="text-[10px] text-slate-450 leading-relaxed font-semibold">Dari konsumsi logistik lokal.</p>
                    </div>
                    <div className="bg-slate-50 border border-slate-200/50 p-5 rounded-2xl">
                      <span className="text-[9px] text-slate-450 font-extrabold block uppercase tracking-widest">Upah Layak</span>
                      <h4 className="text-xl font-black text-emerald-855 mt-2 mb-1">100% Layak</h4>
                      <p className="text-[10px] text-slate-450 leading-relaxed font-semibold">Terdistribusi ke pengrajin daerah.</p>
                    </div>
                  </div>

                  <div className="p-4 bg-slate-50 border border-slate-200/50 rounded-2xl text-xs space-y-2">
                    <h4 className="font-extrabold text-slate-950 flex items-center uppercase tracking-wide text-[10px]">
                      <span>Metodologi Perhitungan Hijau Econesia</span>
                    </h4>
                    <p className="text-[11px] text-slate-500 leading-relaxed font-semibold">
                      Kami menganalisis koefisien bahan baku setiap produk terdaftar. Contohnya, 1 set Sedotan Bambu yang terjual mengurangi potensi konsumsi 365 sedotan plastik per tahun. Kami mengalikan jumlah penjualan Anda dengan indikator lingkungan tersebut.
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            )}

            {/* RENDER VIEW: TIPS PENJUALAN */}
            {activeTab === 'tips' && (
              <ScrollReveal direction="fade">
                <div className="bg-white rounded-2xl border border-slate-200/50 p-6 sm:p-8 shadow-sm space-y-6 glass-glow text-left">
                  <div className="border-b border-slate-100 pb-3">
                    <h3 className="text-sm font-extrabold text-slate-950 mb-1">Panduan Penjualan Sukses Hijau</h3>
                    <p className="text-[11px] text-slate-400">Taktik branding sirkular khusus untuk menarik minat beli konsumen Gen-Z.</p>
                  </div>

                  <div className="space-y-4">
                    {/* Tip 1 */}
                    <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200/50">
                      <h4 className="text-xs font-extrabold text-slate-950 mb-2 flex items-center">
                        <span className="h-5 w-5 rounded-lg bg-emerald-50 text-emerald-850 flex items-center justify-center text-[10px] font-bold mr-2 shadow-sm border border-emerald-100">01</span>
                        Gunakan Kemasan Bebas Plastik (Zero-Waste Packaging)
                      </h4>
                      <p className="text-[11px] text-slate-500 leading-relaxed">
                        Konsumen Gen-Z sangat teliti dengan kemasan. Hindari plastik bubble wrap sekali pakai. Gunakan besek bambu tradisional, kardus daur ulang, atau shredded paper koran bekas untuk mengukuhkan identitas keberlanjutan brand Anda.
                      </p>
                    </div>

                    {/* Tip 2 */}
                    <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200/50">
                      <h4 className="text-xs font-extrabold text-slate-955 mb-2 flex items-center">
                        <span className="h-5 w-5 rounded-lg bg-emerald-50 text-emerald-855 flex items-center justify-center text-[10px] font-bold mr-2 shadow-sm border border-emerald-100">02</span>
                        Tekankan Storytelling Kearifan Lokal
                      </h4>
                      <p className="text-[11px] text-slate-500 leading-relaxed">
                        Gen-Z gemar membeli kisah kebaikan ekologis di balik sebutir produk. Jelaskan asal usul serat bambu, biodata singkat pengrajin lokal yang merajutnya, serta proses pengeringan alami tanpa pestisida kimia di deskripsi produk.
                      </p>
                    </div>

                    {/* Tip 3 */}
                    <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200/50">
                      <h4 className="text-xs font-extrabold text-slate-950 mb-2 flex items-center">
                        <span className="h-5 w-5 rounded-lg bg-emerald-50 text-emerald-850 flex items-center justify-center text-[10px] font-bold mr-2 shadow-sm border border-emerald-100">03</span>
                        Visual Foto Minimalis & Alami
                      </h4>
                      <p className="text-[11px] text-slate-500 leading-relaxed">
                        Foto produk dengan background bersih berwarna pastel atau kayu natural yang disinari cahaya matahari alami (*natural daylight*) terbukti mendongkrak minat interaksi digital hingga 40% lebih tinggi.
                      </p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            )}

          </div>

        </div>

      </div>
    </div>
  );
}
