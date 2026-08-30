# 🗺️ SIG QR Maps — Desa Tlogolelo

Sistem Informasi Geografis berbasis QR Code untuk Desa Tlogolelo, Hargomulyo, Kokap,
Kabupaten Kulon Progo. Program ini memadukan papan informasi desa konvensional dengan
teknologi digital, sehingga warga maupun pengunjung dapat mengakses informasi lokasi
penting dan petunjuk arah cukup dengan memindai QR code.

Proyek ini merupakan program kerja individu Kuliah Kerja Nyata (KKN) Universitas Islam
Indonesia di Desa Tlogolelo.

## ✨ Fitur

- Peta interaktif berbasis web, menampilkan seluruh lokasi penting desa
- Marker dikelompokkan per kategori: Kantor Desa, Sekolah, UMKM, Rumah Dukuh,
  Rumah RT/RW, dan Tempat Ibadah
- Klik marker untuk melihat detail lokasi (nama, alamat, keterangan)
- Tombol rute langsung terhubung ke Google Maps dari lokasi pengguna
- Marker yang berdekatan otomatis mengelompok (clustering) agar peta tetap rapi
- Sidebar filter kategori, bisa dibuka/tutup lewat tombol menu
- Responsif — bisa diakses dari HP maupun desktop
- Desain terinspirasi motif Batik Geblek Renteng, identitas khas Kulon Progo

## 🛠️ Teknologi

- HTML, CSS, JavaScript (vanilla, tanpa framework)
- [Leaflet.js](https://leafletjs.com/) — peta interaktif berbasis OpenStreetMap
- [Leaflet.markercluster](https://github.com/Leaflet/Leaflet.markercluster) — pengelompokan marker
- Data lokasi disimpan statis dalam format JSON

## 📁 Struktur Folder
```
sig-qrmaps-desa/
├── index.html          -> halaman utama
├── css/style.css        -> semua styling
├── js/categories.js     -> daftar kategori (warna, label, ikon)
├── js/script.js          -> logic peta, marker, filter, panel detail
├── data/data.json        -> DATA LOKASI (ini yang perlu kamu ganti dengan data asli)
└── assets/                -> taruh foto lokasi di sini kalau nanti mau ditambahkan
```

## 🚀 Menjalankan di Lokal

Karena data dimuat lewat `fetch()`, project ini perlu dibuka lewat local server
(bukan langsung membuka file index.html):

```bash
# Opsi 1: pakai extension Live Server di VS Code
# klik kanan index.html → "Open with Live Server"

# Opsi 2: pakai Python
python -m http.server 8000
# lalu buka http://localhost:8000
```

## 🌐 Menambah/Mengubah Data Lokasi

Edit file `data/data.json`. Setiap lokasi punya format:

```json
{
  "id": 1,
  "nama": "Nama Lokasi",
  "kategori": "umkm",
  "alamat": "Alamat lengkap",
  "deskripsi": "Keterangan singkat lokasi",
  "lat": -7.8123,
  "lng": 110.1456
}
```

Kategori yang tersedia terdaftar di `js/categories.js` — tambahkan kategori baru di
file itu jika diperlukan, dan otomatis akan muncul di sidebar serta marker.

## 📄 Lisensi

Proyek ini dibuat untuk keperluan program KKN dan dapat digunakan/dikembangkan lebih
lanjut oleh Pemerintah Desa Tlogolelo maupun pihak lain untuk kepentingan masyarakat.

---
Dibuat sebagai bagian dari program kerja individu KKN — Desa Tlogolelo, Hargomulyo,
Kokap, Kulon Progo.