// Data dummy produk toko. Gambar produk dibuat dengan SVG sederhana.
const KATEGORI_PRODUK = ["Pakan Kering", "Pakan Basah", "Camilan", "Vitamin dan Suplemen", "Aksesori", "Kandang", "Mainan", "Pasir Hewan"];
const dataProduk = [
  { id: 1, nama: "PawCeria Pakan Kering Kucing", kategori: "Pakan Kering", untuk: "Kucing", ukuran: "1 kg", harga: 65000 },
  { id: 2, nama: "PawCeria Pakan Kering Anjing", kategori: "Pakan Kering", untuk: "Anjing", ukuran: "1,5 kg", harga: 95000 },
  { id: 3, nama: "PawCeria Pakan Basah Kucing", kategori: "Pakan Basah", untuk: "Kucing", ukuran: "85 g", harga: 12000 },
  { id: 4, nama: "PawCeria Pakan Basah Anjing", kategori: "Pakan Basah", untuk: "Anjing", ukuran: "400 g", harga: 32000 },
  { id: 5, nama: "Camilan Lembut Kucing", kategori: "Camilan", untuk: "Kucing", ukuran: "4 saset", harga: 22000 },
  { id: 6, nama: "Biskuit Camilan Anjing", kategori: "Camilan", untuk: "Anjing", ukuran: "200 g", harga: 28000 },
  { id: 7, nama: "Multivitamin Hewan", kategori: "Vitamin dan Suplemen", untuk: "Kucing dan Anjing", ukuran: "60 ml", harga: 55000 },
  { id: 8, nama: "Suplemen Bulu Hewan", kategori: "Vitamin dan Suplemen", untuk: "Kucing dan Anjing", ukuran: "30 tablet", harga: 70000 },
  { id: 9, nama: "Kalung dengan Lonceng", kategori: "Aksesori", untuk: "Kucing", ukuran: "Bisa disetel", harga: 25000 },
  { id: 10, nama: "Tali Tuntun Anjing", kategori: "Aksesori", untuk: "Anjing", ukuran: "120 cm", harga: 48000 },
  { id: 11, nama: "Tas Kandang Bawa", kategori: "Kandang", untuk: "Kucing dan Anjing", ukuran: "Ukuran sedang", harga: 185000 },
  { id: 12, nama: "Bola Mainan Berbunyi", kategori: "Mainan", untuk: "Anjing", ukuran: "Diameter 7 cm", harga: 20000 },
  { id: 13, nama: "Tongkat Mainan Bulu", kategori: "Mainan", untuk: "Kucing", ukuran: "40 cm", harga: 18000 },
  { id: 14, nama: "Pasir Gumpal Kucing", kategori: "Pasir Hewan", untuk: "Kucing", ukuran: "5 liter", harga: 45000 }
];

const IKON_PRODUK = {
  "Pakan Kering": '<path class="i2" d="M20 16h40l-4 8 6 46H18l6-46z"/><rect class="i1" x="20" y="10" width="40" height="8" rx="3"/><ellipse class="i3" cx="40" cy="47" rx="14" ry="12"/><path class="i1" d="M32 47q8-9 17 0-9 9-17 0l-5 5V42z"/>',
  "Pakan Basah": '<path class="i2" d="M16 28h48v34c0 12-48 12-48 0z"/><ellipse class="i3" cx="40" cy="28" rx="24" ry="9"/><path class="i1" d="M16 40c12 7 36 7 48 0v16c-12 7-36 7-48 0z"/><path class="i3" d="M30 53q9-9 19 0-10 9-19 0l-6 5v-10z"/>',
  "Camilan": '<g transform="rotate(-25 40 40)"><path class="i2" d="M25 34h30c1-12 18-11 16 0q-1 4-5 6 4 2 5 6c2 11-15 12-16 0H25c-1 12-18 11-16 0q1-4 5-6-4-2-5-6c-2-11 15-12 16 0z"/><path class="i4" d="M29 40h22"/></g>',
  "Vitamin dan Suplemen": '<rect class="i1" x="28" y="10" width="24" height="12" rx="3"/><rect class="i2" x="20" y="21" width="40" height="49" rx="10"/><rect class="i3" x="20" y="36" width="40" height="20"/><path class="i1" d="M36 39h8v5h5v8h-5v-1h-8v1h-5v-8h5z"/>',
  "Aksesori": '<ellipse class="i4 tebal" cx="40" cy="34" rx="27" ry="18"/><circle class="i2" cx="40" cy="60" r="12"/><path class="i4" d="M31 61h18M40 62v8"/>',
  "Kandang": '<path class="i4 tebal" d="M28 26q12-24 24 0"/><rect class="i2" x="10" y="24" width="60" height="46" rx="14"/><rect class="i3" x="22" y="34" width="36" height="28" rx="8"/><path class="i4" d="M31 35v26M40 35v26M49 35v26"/>',
  "Mainan": '<circle class="i2" cx="40" cy="42" r="28"/><path class="i3" d="M17 26q23 12 46 0l4 7q-27 18-54 0z"/><path class="i1" d="M13 49q27 18 54 0l-4 10q-23 16-46 0z"/>',
  "Pasir Hewan": '<path class="i2" d="M12 38h56l-7 32H19z"/><rect class="i1" x="9" y="31" width="62" height="10" rx="4"/><circle class="i3" cx="28" cy="54" r="4"/><circle class="i3" cx="42" cy="61" r="3"/><circle class="i3" cx="51" cy="50" r="5"/><path class="i4 tebal" d="M46 30l17-20"/>'
};
const ikonProduk = kategori => `<svg class="ikon-produk" viewBox="0 0 80 80" aria-hidden="true">${IKON_PRODUK[kategori]}</svg>`;
