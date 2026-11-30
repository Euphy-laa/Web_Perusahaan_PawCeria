// Fungsi bantu yang dipakai banyak halaman
const DAFTAR_LAYANAN = [
  { kode: "dokter", nama: "Konsultasi Dokter Hewan", harga: 100000 },
  { kode: "vaksin", nama: "Vaksinasi", harga: 200000 },
  { kode: "diagnostik", nama: "Pemeriksaan Diagnostik", harga: 150000 },
  { kode: "daring", nama: "Konsultasi Daring", harga: 60000 },
  { kode: "dasar", nama: "Grooming Dasar", harga: 75000 },
  { kode: "lengkap", nama: "Grooming Lengkap", harga: 150000 },
  { kode: "titip", nama: "Pet Hotel", harga: 90000 }
];
const BIAYA_JEMPUT = 30000;
const BIAYA_KIRIM = 15000;

const $ = id => document.getElementById(id);
const rupiah = n => "Rp" + n.toLocaleString("id-ID");
// Mencegah teks ketikan pengguna dibaca sebagai kode HTML
const aman = teks => String(teks).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// Data milik pengguna yang sedang login (disimpan di localStorage)
const kunci = nama => nama + "_" + sessionStorage.getItem("userLogin");
const ambil = nama => JSON.parse(localStorage.getItem(kunci(nama)) || "[]");
const simpan = (nama, nilai) => localStorage.setItem(kunci(nama), JSON.stringify(nilai));

function hitungBiaya(kode, malam, jemput) {
  const layanan = DAFTAR_LAYANAN.find(l => l.kode === kode);
  const jumlahMalam = kode === "titip" ? malam : 1;
  return layanan.harga * jumlahMalam + (jemput ? BIAYA_JEMPUT : 0);
}

// Tanggal hari ini sesuai jam perangkat, format YYYY-MM-DD
function hariIni() {
  const t = new Date();
  return new Date(t.getTime() - t.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}
const tanggalIndo = t => new Date(t + "T00:00:00").toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
const sudahLewat = j => new Date(j.tanggal + "T" + j.jam + ":00") < new Date();
// Jadwal aktif: belum lewat dan tidak dibatalkan
const masihAktif = j => j.status !== "Dibatalkan" && !sudahLewat(j);
const tanggalPendek = t => new Date(t + "T00:00:00").toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
const waktuIndo = ms => new Date(ms).toLocaleString("id-ID", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });

function tampilPesan(teks, jenis, idKotak = "pesan") {
  const pesan = $(idKotak);
  pesan.className = "alert alert-" + jenis;
  pesan.textContent = teks;
  pesan.scrollIntoView({ block: "nearest" });
}
function hapusPesan(idKotak = "pesan") {
  $(idKotak).className = "";
  $(idKotak).textContent = "";
}

// Catatan kesehatan: pengingat diambil dari catatan terbaru tiap hewan dan jenis
function daftarPengingat() {
  const terbaru = {};
  ambil("kesehatan").slice().sort((a, b) => a.tanggal.localeCompare(b.tanggal) || a.id - b.id)
    .forEach(c => terbaru[c.idHewan + "|" + c.jenis] = c);
  return Object.values(terbaru).filter(c => c.berikut).sort((a, b) => a.berikut.localeCompare(b.berikut));
}
