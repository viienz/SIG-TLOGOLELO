// ====== KONFIGURASI DASAR ======
// Titik tengah peta: ganti dengan koordinat tengah wilayah desamu.
const PUSAT_PETA = [-7.866682, 110.056395];
const ZOOM_AWAL = 16;

let map;
let markersLayer;
let semuaData = [];
let kategoriAktif = null; // null = tampilkan semua

// ====== INISIALISASI PETA ======
function initMap() {
  map = L.map("map", { zoomControl: false }).setView(PUSAT_PETA, ZOOM_AWAL);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
  }).addTo(map);

  L.control.zoom({ position: "bottomright" }).addTo(map);

  markersLayer = L.markerClusterGroup({
    showCoverageOnHover: false,
    spiderfyOnMaxZoom: true,
    maxClusterRadius: 50,
    iconCreateFunction: buatIconCluster
  }).addTo(map);
}

// ====== MARKER CUSTOM: teardrop + loop "renteng" (simbol rentengan/berkaitan) ======
function buatIcon(kategoriKey) {
  const kat = CATEGORIES[kategoriKey] || { warna: "#444", icon: "" };
  const skala = window.innerWidth <= 640 ? 0.86 : 1;
  const w = Math.round(38 * skala);
  const h = Math.round(50 * skala);

  const svg = `
    <svg width="${w}" height="${h}" viewBox="0 0 38 50" xmlns="http://www.w3.org/2000/svg" class="pin-svg">
      <circle cx="19" cy="8" r="6" fill="none" stroke="${kat.warna}" stroke-width="3"/>
      <path d="M19 12
               C9 12 3 20 3 28
               C3 38 19 48 19 48
               C19 48 35 38 35 28
               C35 20 29 12 19 12 Z"
            fill="${kat.warna}"/>
      <g transform="translate(7,11)" stroke="#fff" stroke-width="1.7" fill="none"
         stroke-linecap="round" stroke-linejoin="round">
        ${kat.icon}
      </g>
    </svg>`;

  return L.divIcon({
    className: "pin-wrap",
    html: svg,
    iconSize: [w, h],
    iconAnchor: [w / 2, h - 2],
    popupAnchor: [0, -(h - 2)]
  });
}

// ====== ICON UNTUK CLUSTER (kumpulan marker yang berdekatan) ======
function buatIconCluster(cluster) {
  const jumlah = cluster.getChildCount();
  return L.divIcon({
    html: `<div class="cluster-pin">${jumlah}</div>`,
    className: "cluster-wrap",
    iconSize: [40, 40]
  });
}

// ====== RENDER MARKER SESUAI DATA + FILTER ======
function renderMarkers() {
  markersLayer.clearLayers();

  const dataTampil = kategoriAktif
    ? semuaData.filter(d => d.kategori === kategoriAktif)
    : semuaData;

  dataTampil.forEach(lokasi => {
    const marker = L.marker([lokasi.lat, lokasi.lng], {
      icon: buatIcon(lokasi.kategori)
    });
    marker.on("click", () => bukaDetail(lokasi));
    marker.addTo(markersLayer);
  });
}

// ====== PANEL DETAIL — slide-in dari kanan ======
function bukaDetail(lokasi) {
  const kat = CATEGORIES[lokasi.kategori] || { label: "Lokasi", warna: "#444" };

  document.getElementById("detailBadge").textContent = kat.label;
  document.getElementById("detailBadge").style.background = kat.warna;
  document.getElementById("detailNama").textContent = lokasi.nama;
  document.getElementById("detailAlamat").textContent = lokasi.alamat || "-";
  document.getElementById("detailDeskripsi").textContent = lokasi.deskripsi || "-";

  const urlRute = `https://www.google.com/maps/dir/?api=1&destination=${lokasi.lat},${lokasi.lng}`;
  document.getElementById("detailRoute").href = urlRute;

  document.getElementById("detailPanel").classList.add("terbuka");
  document.getElementById("detailScrim").classList.add("terbuka");

  // geser peta sedikit ke kiri di layar besar supaya lokasi tidak ketutup panel
  if (window.innerWidth > 900) {
    map.panBy([160, 0], { animate: true });
  }
}

function tutupDetail() {
  document.getElementById("detailPanel").classList.remove("terbuka");
  document.getElementById("detailScrim").classList.remove("terbuka");
}

// ====== SIDEBAR KATEGORI (drawer, toggle via titik-tiga) ======
function renderSidebarKategori() {
  const list = document.getElementById("categoryList");
  list.innerHTML = "";

  const btnSemua = document.createElement("button");
  btnSemua.className = "category-item aktif";
  btnSemua.innerHTML = `<span class="cat-icon-wrap"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M2 12h4M18 12h4M4.9 19.1l2.8-2.8M16.3 7.7l2.8-2.8"/></svg></span>Semua Lokasi`;
  btnSemua.onclick = () => pilihKategori(null, btnSemua);
  list.appendChild(btnSemua);

  Object.entries(CATEGORIES).forEach(([key, kat]) => {
    const btn = document.createElement("button");
    btn.className = "category-item";
    btn.innerHTML = `<span class="cat-icon-wrap" style="color:${kat.warna}"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${kat.icon}</svg></span>${kat.label}`;
    btn.onclick = () => pilihKategori(key, btn);
    list.appendChild(btn);
  });
}

function pilihKategori(key, btnDiklik) {
  kategoriAktif = key;
  document.querySelectorAll(".category-item").forEach(b => b.classList.remove("aktif"));
  btnDiklik.classList.add("aktif");
  renderMarkers();

  if (window.innerWidth <= 900) {
    tutupSidebar();
  }
}

function bukaSidebar() {
  document.getElementById("sidebar").classList.add("terbuka");
  document.getElementById("sidebarScrim").classList.add("terbuka");
}
function tutupSidebar() {
  document.getElementById("sidebar").classList.remove("terbuka");
  document.getElementById("sidebarScrim").classList.remove("terbuka");
}
function toggleSidebar() {
  const sudahTerbuka = document.getElementById("sidebar").classList.contains("terbuka");
  sudahTerbuka ? tutupSidebar() : bukaSidebar();
}

// ====== MUAT DATA ======
async function muatData() {
  const res = await fetch("data/data.json");
  semuaData = await res.json();
  renderMarkers();
}

// ====== EVENT LISTENERS ======
document.getElementById("detailClose").addEventListener("click", tutupDetail);
document.getElementById("detailScrim").addEventListener("click", tutupDetail);
document.getElementById("sidebarToggle").addEventListener("click", toggleSidebar);
document.getElementById("sidebarScrim").addEventListener("click", tutupSidebar);

// ====== UKUR TINGGI HEADER (dinamis karena notch/safe-area di HP) ======
function updateHeaderHeight() {
  const tinggi = document.querySelector(".app-header").offsetHeight;
  document.documentElement.style.setProperty("--header-h", tinggi + "px");
}
window.addEventListener("resize", updateHeaderHeight);
window.addEventListener("orientationchange", () => setTimeout(updateHeaderHeight, 150));

let resizeTimer;
window.addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    if (semuaData.length) renderMarkers();
  }, 200);
});

// ====== START ======
updateHeaderHeight();
initMap();
renderSidebarKategori();
muatData();
