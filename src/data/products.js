export const products = [
  {
    id: "prod-1",
    name: "Tas Daur Ulang Nusantara",
    umkmId: "umkm-4",
    umkmName: "RecycleWorks Bandung",
    price: 185000,
    category: "Produk Daur Ulang",
    badges: ["Recycled", "Handmade", "Eco Friendly"],
    imageUrl: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=600&q=80",
    imageGradient: "from-emerald-400 to-teal-500", // Fallback
    emoji: "🎒",
    description: "Tas punggung (backpack) modular tahan air yang dijahit tangan secara presisi dari material komposit daur ulang kantong plastik sekali pakai. Menampilkan pola corak marmer abstrak alami yang unik pada setiap tasnya—tidak ada dua tas yang sama! Cocok untuk laptop 14 inci, sangat kuat, dan memiliki banyak kompartemen fungsional untuk aktivitas harian Gen-Z yang dinamis.",
    impact: [
      "Mengurangi sekitar 45 lembar kantong plastik sekali pakai dari TPA",
      "Proses produksi bebas emisi karbon tinggi (cold-press technology)",
      "100% dijahit tangan oleh penjahit lokal Bandung dengan upah yang adil"
    ],
    specs: {
      "Bahan": "Komposit Daur Ulang LDPE & Canvas Katun",
      "Ukuran": "40 x 30 x 12 cm",
      "Kapasitas": "15 Liter (Muat Laptop 14\")",
      "Fitur": "Waterproof, Kompartemen Rahasia, Slot Botol Minum"
    },
    whatsappText: "Halo RecycleWorks Bandung, saya tertarik membeli *Tas Daur Ulang Nusantara* (Rp 185.000) yang saya temukan di Econesia. Mohon informasi stok dan prosedur pengirimannya. Terima kasih!"
  },
  {
    id: "prod-2",
    name: "Sabun Herbal Lokal Kelapa & Serai",
    umkmId: "umkm-1",
    umkmName: "Bumi Craft Bali",
    price: 35000,
    category: "Rumah Tangga Eco-Friendly",
    badges: ["Eco Friendly", "Local Product", "Handmade"],
    imageUrl: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=600&q=80",
    imageGradient: "from-amber-200 to-emerald-300", // Fallback
    emoji: "🧼",
    description: "Sabun mandi batangan alami premium yang dibuat dengan metode dingin (cold-processed) menggunakan minyak kelapa murni Bali dan minyak atsiri serai organik. Bebas dari deterjen kimia sintetik (SLS/paraben) sehingga busanya sangat aman untuk ekosistem air bawah tanah. Membersihkan kulit secara lembut sekaligus memberikan efek aromaterapi relaksasi.",
    impact: [
      "Menggunakan bahan nabati lokal 100% biodegradable",
      "Kemasan kertas daur ulang bebas plastik sekali pakai",
      "Memberdayakan ibu rumah tangga di Gianyar, Bali untuk kemandirian ekonomi"
    ],
    specs: {
      "Bahan": "Virgin Coconut Oil, Serai Oil, Air Suling, Gliserin Alami",
      "Berat": "100 gram",
      "Jenis Kulit": "Semua Jenis Kulit (Termasuk Kulit Sensitif)",
      "Masa Simpan": "24 Bulan"
    },
    whatsappText: "Halo Bumi Craft Bali, saya tertarik membeli *Sabun Herbal Lokal Kelapa & Serai* (Rp 35.000) yang saya lihat di Econesia. Bagaimana cara memesannya? Terima kasih!"
  },
  {
    id: "prod-3",
    name: "Kopi Organik Desa Gayo",
    umkmId: "umkm-3",
    umkmName: "Desa Kopi Nusantara",
    price: 85000,
    category: "Makanan Lokal",
    badges: ["Local Product", "Eco Friendly"],
    imageUrl: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=600&q=80",
    imageGradient: "from-amber-700 to-amber-900", // Fallback
    emoji: "☕",
    description: "Kopi Arabika specialty grade premium yang ditanam secara organik di bawah kanopi hutan teduh Gayo, Aceh. Ditanam tanpa pestisida kimia oleh petani kecil tradisional dan diproses menggunakan metode wet-hulled klasik yang menghasilkan cita rasa kopi yang tebal (body), keasaman lembut yang seimbang, dengan sentuhan rasa rempah dan cokelat lokal.",
    impact: [
      "Pertanian agroforestri melindungi habitat satwa liar di hutan adat Gayo",
      "Sistem perdagangan adil (Fair Trade) menjamin harga jual yang layak bagi petani",
      "Kemasan zip-lock biodegradable berbahan serat jagung organik"
    ],
    specs: {
      "Varian": "100% Arabika Gayo Single Origin",
      "Bentuk": "Biji Kopi / Bubuk (Tulis di Catatan)",
      "Roast Level": "Medium Roast",
      "Berat Netto": "250 gram"
    },
    whatsappText: "Halo Desa Kopi Nusantara, saya ingin memesan *Kopi Organik Desa Gayo* (Rp 85.000) kemasan bubuk/biji dari platform Econesia. Mohon dibantu. Terima kasih!"
  },
  {
    id: "prod-4",
    name: "Totebag Kain Perca Tradisional",
    umkmId: "umkm-2",
    umkmName: "HijauKita Surabaya",
    price: 65000,
    category: "Fashion Sustainable",
    badges: ["Recycled", "Handmade", "Local Product"],
    imageUrl: "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&w=600&q=80",
    imageGradient: "from-teal-300 to-emerald-400", // Fallback
    emoji: "👜",
    description: "Totebag modis bernuansa etnik yang dijahit secara kreatif dari perpaduan sisa potongan kain perca katun motif batik tradisional dan serat bambu organik. Tas belanja kain serbaguna yang kuat ini dirancang untuk mengurangi penggunaan kantong plastik saat berbelanja. Setiap potongan kain dijahit rapi oleh penjahit difabel binaan kami di Surabaya.",
    impact: [
      "Menyelamatkan limbah potongan kain industri garmen lokal dari pembuangan akhir",
      "Membantu menciptakan lapangan kerja inklusif bagi penjahit difabel",
      "Serat bambu organik membutuhkan air 70% lebih sedikit dalam budidayanya"
    ],
    specs: {
      "Bahan": "Serat Bambu Organik & Kain Perca Katun Batik",
      "Ukuran": "38 x 35 cm (Panjang Tali 60 cm)",
      "Ketahanan": "Beban hingga 10 kg",
      "Perawatan": "Dapat dicuci berulang kali (mesin/tangan)"
    },
    whatsappText: "Halo HijauKita Surabaya, saya tertarik dengan produk *Totebag Kain Perca Tradisional* (Rp 65.000) di Econesia. Bagaimana ketersediaan stoknya? Terima kasih!"
  },
  {
    id: "prod-5",
    name: "Sedotan Bambu Alami Set",
    umkmId: "umkm-1",
    umkmName: "Bumi Craft Bali",
    price: 25000,
    category: "Rumah Tangga Eco-Friendly",
    badges: ["Eco Friendly", "Local Product", "Handmade"],
    imageUrl: "https://images.unsplash.com/photo-1592892111425-15e04305f961?auto=format&fit=crop&w=600&q=80",
    imageGradient: "from-lime-300 to-emerald-500", // Fallback
    emoji: "🎋",
    description: "Satu set sedotan ramah lingkungan isi 4 buah sedotan bambu berbagai ukuran ditambah 1 sikat pembersih serbaguna dari sabut kelapa alami, dikemas dalam pouch kain blacu premium. Dipotong dan dihaluskan secara manual oleh pengrajin bambu tradisional Bali tanpa menggunakan zat pemutih kimia berbahaya.",
    impact: [
      "Alternatif zero-waste untuk menggantikan ribuan sedotan plastik sekali pakai",
      "100% bahan organik alami, dapat terurai kembali ke tanah (compostable)",
      "Mendukung pelestarian perkebunan bambu rakyat di Bali"
    ],
    specs: {
      "Isi Paket": "4x Sedotan Bambu, 1x Sikat Pembersih Sabut Kelapa, 1x Pouch Kain Blacu",
      "Panjang": "20 cm",
      "Diameter": "Variatif antara 6 - 12 mm (Cocok untuk Boba/Juice)",
      "Finishing": "Sanding halus tanpa zat kimia / vernis sintetis"
    },
    whatsappText: "Halo Bumi Craft Bali, saya ingin membeli *Sedotan Bambu Alami Set* (Rp 25.000) lewat Econesia. Mohon info rincian ketersediaannya. Terima kasih!"
  },
  {
    id: "prod-6",
    name: "Keranjang Anyaman Serbaguna",
    umkmId: "umkm-1",
    umkmName: "Bumi Craft Bali",
    price: 120000,
    category: "Kerajinan",
    badges: ["Local Product", "Handmade"],
    imageUrl: "https://images.unsplash.com/photo-1531835551805-16d864c8d311?auto=format&fit=crop&w=600&q=80",
    imageGradient: "from-amber-300 to-yellow-600", // Fallback
    emoji: "🧺",
    description: "Keranjang penyimpanan serbaguna berbentuk estetik dengan penutup yang dianyam secara tradisional menggunakan serat daun pandan duri liar Bali. Keranjang ini sangat multifungsi—bisa digunakan sebagai wadah pakaian kotor (laundry), pot tanaman dalam ruangan (cover pot), atau wadah penyimpanan mainan anak yang mempercantik estetika ruang bergaya bohemian.",
    impact: [
      "Serat daun pandan adalah bahan terbarukan dengan siklus tumbuh sangat cepat",
      "Menghidupkan kembali tradisi menganyam kuno yang terancam punah di Bali",
      "Bebas dari bahan pengawet kimia berbahaya"
    ],
    specs: {
      "Bahan": "Serat Daun Pandan Duri Bali",
      "Ukuran": "Diameter 30 cm, Tinggi 35 cm",
      "Warna": "Natural Cokelat Daun Kering",
      "Daya Tampung": "Hingga 5 kg barang"
    },
    whatsappText: "Halo Bumi Craft Bali, saya tertarik memesan *Keranjang Anyaman Serbaguna* (Rp 120.000) yang terdaftar di Econesia. Bolehkah saya tahu ketersediaannya? Terima kasih!"
  },
  {
    id: "prod-7",
    name: "Kaos Katun Organik Minimalis",
    umkmId: "umkm-2",
    umkmName: "HijauKita Surabaya",
    price: 150000,
    category: "Fashion Sustainable",
    badges: ["Eco Friendly", "Local Product"],
    imageUrl: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=600&q=80",
    imageGradient: "from-sky-300 to-indigo-400", // Fallback
    emoji: "👕",
    description: "Kaos basic unisex dengan potongan modern minimalis yang terbuat dari 100% serat katun organik bersertifikasi. Diproduksi tanpa menggunakan pupuk kimia beracun atau pestisida berbahaya selama proses penanaman kapasnya. Sangat lembut di kulit, bersirkulasi udara baik, hipoalergenik, dan diwarnai dengan pewarna nabati non-toksik.",
    impact: [
      "Menghemat konsumsi air tanah hingga 88% dibanding kapas konvensional",
      "Pewarna alami bebas logam berat sehingga limbah pencelupan aman bagi air sungai",
      "Jaminan upah penjahit yang bermartabat sesuai standar kesejahteraan pekerja"
    ],
    specs: {
      "Bahan": "100% Organic Cotton Combed 30s",
      "Ukuran": "S, M, L, XL, XXL (Tulis di Catatan)",
      "Pilihan Warna": "Sage Green, Terracotta, Sandy Beige, Indigo Blue",
      "Instruksi Cuci": "Cuci dingin dengan detergen ramah lingkungan"
    },
    whatsappText: "Halo HijauKita Surabaya, saya ingin memesan *Kaos Katun Organik Minimalis* (Rp 150.000) lewat Econesia. Mohon info pilihan warna dan ukuran yang tersedia. Terima kasih!"
  },
  {
    id: "prod-8",
    name: "Lilin Aromaterapi Kedelai Alami",
    umkmId: "umkm-1",
    umkmName: "Bumi Craft Bali",
    price: 45000,
    category: "Rumah Tangga Eco-Friendly",
    badges: ["Eco Friendly", "Handmade"],
    imageUrl: "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=600&q=80",
    imageGradient: "from-pink-200 to-amber-200", // Fallback
    emoji: "🕯️",
    description: "Lilin aromaterapi eksklusif yang dituangkan secara manual menggunakan 100% natural soy wax (lilin kedelai alami) dan dipadukan dengan sumbu kayu yang menghasilkan bunyi gemertik merdu saat menyala. Menggunakan minyak atsiri murni melati dan cendana lokal. Lilin kedelai ini terbakar lebih bersih, tanpa jelaga hitam beracun, dan bertahan 50% lebih lama dibandingkan lilin parafin minyak bumi.",
    impact: [
      "Soy wax terbuat dari minyak kedelai terbarukan, biodegradable & non-toksik",
      "Menggunakan stoples kaca yang dapat digunakan kembali (upcycled jar)",
      "Bebas bahan kimia pengikat lilin sintetik"
    ],
    specs: {
      "Bahan": "Natural Soy Wax, Sumbu Kayu Alami, Premium Essential Oils",
      "Volume": "120 ml",
      "Waktu Bakar": "Hingga 25 Jam",
      "Aroma": "Jasmine Breeze & Sandalwood (Menenangkan)"
    },
    whatsappText: "Halo Bumi Craft Bali, saya tertarik dengan *Lilin Aromaterapi Kedelai Alami* (Rp 45.000) di Econesia. Bagaimana cara memesannya? Terima kasih!"
  }
];

export const getProductById = (id) => products.find((item) => item.id === id);
export const getProductsByUMKM = (umkmId) => products.filter((item) => item.umkmId === umkmId);
export const getSimilarProducts = (category, currentProductId) => 
  products.filter((item) => item.category === category && item.id !== currentProductId).slice(0, 3);
