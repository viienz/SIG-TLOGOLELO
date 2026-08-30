// Konfigurasi kategori lokasi.
// "icon" berisi SVG path (viewBox 0 0 24 24, stroke-based) — dirender di dalam marker & sidebar.
// Tambah kategori baru di sini: otomatis muncul di sidebar & marker tanpa ubah file lain.
const CATEGORIES = {
  pemerintahan: {
    label: "Kantor Desa",
    warna: "#1E3A5C",
    icon: `<path d="M4 21h16M5 21V9l7-5 7 5v12M9 21v-6h6v6M9 12h.01M15 12h.01M9 9h.01M15 9h.01"/>`
  },
  pendidikan: {
    label: "Sekolah",
    warna: "#2E6F95",
    icon: `<path d="M2 9l10-5 10 5-10 5-10-5z"/><path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5"/><path d="M22 9v6"/>`
  },
  umkm: {
    label: "UMKM",
    warna: "#8B5A2B",
    icon: `<path d="M3 9l1.5-5h15L21 9"/><path d="M4 9v10h16V9"/><path d="M9 19v-5h6v5"/><path d="M3 9h18"/>`
  },
  rumah_dukuh: {
    label: "Rumah Dukuh",
    warna: "#B8722E",
    icon: `<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>`
  },
  rumah_rt_rw: {
    label: "Rumah RT/RW",
    warna: "#6B5E3C",
    icon: `<circle cx="9" cy="8" r="3"/><path d="M4 20v-1a5 5 0 015-5h0a5 5 0 015 5v1"/><circle cx="17" cy="9" r="2.4"/><path d="M14.7 20v-1a4 4 0 013-3.8"/>`
  },
  tempat_ibadah: {
    label: "Tempat Ibadah",
    warna: "#2F7A6B",
    icon: `<path d="M4 21h16M6 21v-8a6 6 0 1112 0v8"/><path d="M12 6V3"/><circle cx="12" cy="4.2" r="0.9" fill="#fff"/>`
  }
};
