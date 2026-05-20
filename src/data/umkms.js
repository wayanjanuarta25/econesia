export const umkms = [
  {
    id: "umkm-1",
    name: "Bumi Craft Bali",
    location: "Gianyar, Bali",
    category: "Kerajinan & Rumah Tangga",
    totalProducts: 12,
    story: "Bumi Craft Bali lahir dari keresahan pemuda lokal Gianyar melihat limbah bambu dan batok kelapa pasca upacara adat. Didirikan pada tahun 2021, kami memberdayakan 15 ibu rumah tangga setempat untuk menyulap bahan alami sisa menjadi kerajinan anyaman bernilai seni tinggi. Dengan membeli produk kami, Anda berkontribusi langsung pada upah layak pengrajin wanita di pedesaan Bali.",
    badge: "Local Hero",
    bannerUrl: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80",
    imageUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80",
    bannerGradient: "from-emerald-500 to-teal-600", // Fallback
    impactStats: {
      wasteReduced: "850 kg/bulan",
      artisansSupported: 15,
      fairWageScale: "100% Layak"
    }
  },
  {
    id: "umkm-2",
    name: "HijauKita Surabaya",
    location: "Surabaya, Jawa Timur",
    category: "Fashion Sustainable",
    totalProducts: 8,
    story: "Di tengah gempuran industri tekstil cepat (fast fashion) yang merusak lingkungan, HijauKita hadir dengan konsep pakaian ramah lingkungan berbasis serat bambu organik dan pewarna alami dari ekstrak tanaman lokal. Kami bekerja sama dengan penjahit difabel di Surabaya untuk menciptakan sandang berkualitas premium yang nyaman dipakai sekaligus menjaga keasrian bumi.",
    badge: "Eco Champion",
    bannerUrl: "https://images.unsplash.com/photo-1509319117193-57bab727e09d?auto=format&fit=crop&w=800&q=80",
    imageUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
    bannerGradient: "from-teal-500 to-cyan-600", // Fallback
    impactStats: {
      waterSaved: "12,000 Liter",
      artisansSupported: 8,
      fairWageScale: "100% Layak"
    }
  },
  {
    id: "umkm-3",
    name: "Desa Kopi Nusantara",
    location: "Gayo, Aceh",
    category: "Makanan & Minuman Lokal",
    totalProducts: 5,
    story: "Mengusung sistem pertanian agroforestri di pegunungan Gayo, Desa Kopi Nusantara melestarikan hutan adat dengan menanam kopi arabika organik di bawah naungan pohon hutan lindung. Langkah ini mencegah longsor sekaligus melestarikan habitat burung lokal. Kopi dipanen manual oleh petani tradisional secara adil (fair trade) untuk menjamin kesejahteraan ekonomi mereka.",
    badge: "Forest Keeper",
    bannerUrl: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=800&q=80",
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
    bannerGradient: "from-emerald-600 to-green-700", // Fallback
    impactStats: {
      treesPreserved: "120 Pohon",
      artisansSupported: 30,
      fairWageScale: "100% Layak"
    }
  },
  {
    id: "umkm-4",
    name: "RecycleWorks Bandung",
    location: "Bandung, Jawa Barat",
    category: "Produk Daur Ulang",
    totalProducts: 15,
    story: "RecycleWorks adalah inisiatif sirkular anak muda Bandung untuk memerangi darurat sampah plastik perkotaan. Menggunakan teknologi daur ulang termal skala mikro, kami mengubah limbah kantong kresek dan botol plastik sekali pakai menjadi lembaran material komposit yang kuat, yang kemudian dijahit menjadi tas, dompet, dan produk rumah tangga estetik berdaya tahan puluhan tahun.",
    badge: "Zero Waste Hero",
    bannerUrl: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=800&q=80",
    imageUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80",
    bannerGradient: "from-teal-600 to-emerald-700", // Fallback
    impactStats: {
      plasticRecycled: "1.2 Ton",
      artisansSupported: 10,
      fairWageScale: "100% Layak"
    }
  }
];

export const getUMKMById = (id) => umkms.find((item) => item.id === id);
