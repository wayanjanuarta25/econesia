# Econesia - Digitalisasi UMKM & Pelacak Dampak Keberlanjutan

Econesia adalah platform *E-Commerce Hijau* modern yang dirancang khusus untuk mendigitalisasi pelaku UMKM (Usaha Mikro, Kecil, dan Menengah) kerajinan tangan lokal dan produk organik di Indonesia. Platform ini bertujuan menghubungkan langsung para produsen ramah lingkungan dengan konsumen generasi muda (Gen-Z) sekaligus memberikan transparansi ekologis melalui sistem pelacakan dampak keberlanjutan secara kuantitatif (*Eco-Impact Tracker*).

Platform ini dikembangkan sebagai solusi taktis yang selaras dengan target **Sustainable Development Goals (SDGs) PBB**, khususnya **SDG 8 (Pekerjaan Layak & Pertumbuhan Ekonomi)** dan **SDG 12 (Konsumsi & Produksi yang Bertanggung Jawab)**.

---

## 🚀 Fitur Utama Platform

1. **Eco-Impact Tracker (Pelacak Dampak Keberlanjutan)**
   Menghitung secara langsung dampak positif setiap produk terhadap lingkungan, seperti jumlah botol plastik sekali pakai yang dikurangi, air tanah yang dihemat, atau emisi karbon yang ditekan.

2. **Direktori & Profil UMKM "Lokal Hero"**
   Halaman khusus yang memuat cerita latar belakang perjuangan sosial para pengrajin lokal (termasuk kelompok marginal dan penyandang disabilitas) untuk meningkatkan *value* dan keterikatan emosional produk.

3. **Curated Green Marketplace**
   Katalog produk ramah lingkungan terkurasi yang terbagi dalam kategori makanan sehat lokal, *fashion sustainable*, produk daur ulang kreatif, kerajinan anyaman tradisional, dan perlengkapan rumah tangga *zero-waste*.

4. **WhatsApp Instant Checkout**
   Memotong alur transaksi rumit dengan menghubungkan pembeli secara langsung ke WhatsApp pelaku UMKM, memudahkan negosiasi, pengiriman lokal, dan pembayaran yang aman serta inklusif bagi pengrajin pedesaan.

5. **Premium 3D & Glassmorphic User Interface**
   Desain antarmuka berkelas premium dengan efek *glassmorphism* modern, animasi *scroll reveal* yang halus, serta kartu visual interaktif 3D yang merespons pergerakan *mouse* secara real-time.

---

## 🛠️ Spesifikasi Teknologi (Tech Stack)

Aplikasi ini dibangun menggunakan arsitektur frontend modern berbasis komponen berkinerja tinggi:

*   **Framework Utama**: [React 19](https://react.dev/) (Single Page Application yang cepat dan interaktif)
*   **Build Tool**: [Vite 8](https://vite.dev/) (Penyusun aset web super cepat generasi terbaru)
*   **Utility Styling**: [Tailwind CSS v3](https://tailwindcss.com/) (Sistem penataan berbasis utilitas yang responsif)
*   **Routing**: [React Router v7](https://reactrouter.com/) (Navigasi halaman tunggal yang lancar tanpa *reload*)
*   **Aset & Ikon**: [Lucide React](https://lucide.dev/) (Paket ikon vektor minimalis beresolusi tinggi)
*   **Desain Animasi**: Custom Tailwind Keyframes (Animasi *smooth blob glow*, *laser shine button*, dan grid sirkular)

---

## 📂 Struktur Direktori Proyek

Berikut adalah gambaran ringkas struktur folder utama di dalam direktori `src/`:

```bash
src/
├── assets/          # Aset media (logo, ikon SVG, dan ilustrasi dasar)
├── components/      # Komponen global (Navbar, Footer, ProductCard, UMKMCard, ThreeDCard, ScrollReveal, dll.)
├── data/            # Penyimpanan data statik terstruktur (produk hijau dan profil UMKM)
│   ├── products.js  # Database produk lokal beserta indikator dampak ekologisnya
│   └── umkms.js     # Profil, cerita, dan statistik dampak pelaku UMKM
├── pages/           # Halaman utama aplikasi
│   ├── Home.jsx           # Landing page utama (Stats, Cara Kerja, SDGs, USP)
│   ├── Marketplace.jsx    # Fitur pencarian, penyaringan kategori, dan katalog produk
│   ├── ProductDetail.jsx  # Halaman spesifikasi teknis, info vendor, dan pelacak dampak
│   ├── UMKM.jsx           # Direktori pengrajin lokal "Lokal Hero"
│   ├── About.jsx          # Visi, misi, dan latar belakang Econesia
│   ├── Impact.jsx         # Detail kontribusi nyata Econesia terhadap SDGs PBB
│   └── DashboardUMKM.jsx  # Simulasi portal seller inklusif bagi mitra UMKM
├── App.jsx          # Titik konfigurasi rute halaman (React Router)
├── index.css        # Konfigurasi basis desain, variabel warna, dan utilitas custom
└── main.jsx         # Entry point render DOM utama React
```

---

## 💻 Cara Mengklon (Clone) & Menjalankan Proyek di Lokal

Ikuti langkah-langkah berikut untuk mengunduh kode dari GitHub dan menjalankannya di lingkungan pengembangan lokal Anda:

### Prasyarat
Pastikan Anda sudah menginstal [Node.js](https://nodejs.org/) (versi 18 ke atas sangat direkomendasikan) dan [Git](https://git-scm.com/) di komputer Anda.

### Langkah-Langkah:

1. **Kloning Repositori**
   Buka Terminal / Command Prompt Anda, tentukan folder kerja Anda, lalu jalankan perintah:
   ```bash
   git clone https://github.com/wayanjanuarta25/econesia.git
   ```

2. **Masuk ke Direktori Proyek**
   ```bash
   cd econesia
   ```

3. **Instalasi Dependensi**
   Unduh dan pasang seluruh pustaka (library) pendukung proyek dengan menjalankan perintah:
   ```bash
   npm install
   ```

4. **Jalankan Dev Server**
   Mulai server pengembangan lokal menggunakan Vite:
   ```bash
   npm run dev
   ```

5. **Akses Aplikasi di Browser**
   Setelah server berjalan, buka browser Anda dan kunjungi tautan:
   ```text
   http://localhost:5173/
   ```

### 🔄 Cara Mengambil Pembaruan Terbaru (Pull)
Jika terdapat perubahan atau pembaruan kode terbaru di repositori GitHub, Anda dapat menarik (*pull*) pembaruan tersebut ke lokal Anda dengan menjalankan perintah berikut di dalam folder proyek:
```bash
git pull origin main
```

---

## 📦 Cara Membangun Bundel Produksi (Build & Deploy)

Jika Anda ingin mengompilasi aplikasi ini untuk diunggah ke hosting publik (seperti Hostinger, Niagahoster, atau VPS):

1. **Jalankan Perintah Build**:
   ```bash
   npm run build
   ```
   Perintah ini akan menghasilkan folder **`dist/`** yang berisi seluruh berkas HTML, CSS, dan Javascript yang sudah dioptimasi, dikompresi, dan siap dijalankan oleh server web.

2. **Routing Server Apache (Hostinger)**:
   Di dalam folder `dist/` sudah tersemat berkas **`.htaccess`** dengan aturan penulisan ulang (*URL Rewrite Rules*):
   ```apache
   <IfModule mod_rewrite.c>
     RewriteEngine On
     RewriteBase /
     RewriteRule ^index\.html$ - [L]
     RewriteCond %{REQUEST_FILENAME} !-f
     RewriteCond %{REQUEST_FILENAME} !-d
     RewriteCond %{REQUEST_FILENAME} !-l
     RewriteRule . /index.html [L]
   </IfModule>
   ```
   Aturan ini berfungsi mencegah terjadinya error **404 Not Found** ketika pengunjung melakukan *refresh* atau mengakses rute sub-halaman (seperti `/marketplace` atau `/umkm`) secara langsung di server web Hostinger Anda.

---

## 🏆 Kepatuhan Lomba & Pengembangan
Platform Econesia dikembangkan dengan standar kode pemrograman yang bersih (*clean code*), terstruktur secara modular, responsif terhadap perangkat *mobile*, serta menerapkan praktik keterbacaan tipografi dan kontras warna tingkat tinggi demi kenyamanan seluruh pengguna.
