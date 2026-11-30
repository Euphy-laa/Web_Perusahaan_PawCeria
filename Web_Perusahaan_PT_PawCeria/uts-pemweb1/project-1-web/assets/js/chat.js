// Chat informasi. Balasan dibuat otomatis dari kata kunci.
const harga = kode => rupiah(DAFTAR_LAYANAN.find(l => l.kode === kode).harga);
const ATURAN = [
  // Kata darurat diperiksa paling awal
  { kata: ["darurat", "kejang", "keracunan", "racun", "sesak", "pendarahan", "berdarah", "muntah", "pingsan", "tertabrak", "kecelakaan", "lemas"],
    balas: "Ini bisa menjadi keadaan darurat. Segera bawa hewan Anda ke klinik hewan atau dokter hewan terdekat. Jangan menunggu balasan chat dan jangan memberi obat tanpa arahan dokter hewan." },
  { kata: ["vaksin", "vaksinasi"], balas: () => `Vaksinasi mulai ${harga("vaksin")}. Jenis dan jadwal vaksin ditentukan dokter hewan setelah pemeriksaan. Pemesanan ada di menu Layanan.` },
  { kata: ["grooming", "mandi", "potong bulu", "kuku"], balas: () => `Grooming Dasar ${harga("dasar")} dan Grooming Lengkap ${harga("lengkap")} per hewan.` },
  { kata: ["hotel", "titip", "penitipan"], balas: () => `Pet Hotel ${harga("titip")} per malam, maksimal 30 malam untuk satu pemesanan.` },
  { kata: ["dokter", "konsultasi", "daring", "online", "sakit", "diagnostik"], balas: () => `Konsultasi di klinik ${harga("dokter")}, konsultasi daring ${harga("daring")} per sesi, dan diagnostik mulai ${harga("diagnostik")}. Saya tidak dapat menilai kondisi hewan. Silakan pesan jadwal dengan dokter hewan.` },
  { kata: ["toko", "produk", "pakan", "makanan", "camilan", "vitamin", "pasir", "mainan", "kandang"], balas: "Pakan, camilan, vitamin, aksesori, kandang, mainan, dan pasir tersedia di menu Toko." },
  { kata: ["booking", "pesan", "jadwal", "daftar"], balas: "Buka menu Layanan, pilih hewan, layanan, tanggal, dan jam. Periksa ringkasan, lalu klik Ya, Sudah Benar. Hasilnya ada di menu Riwayat." },
  { kata: ["harga", "biaya", "tarif"], balas: () => "Daftar harga layanan: " + DAFTAR_LAYANAN.map(l => `${l.nama} ${rupiah(l.harga)}`).join(", ") + ". Sebagian harga dapat bertambah sesuai tindakan." },
  { kata: ["jam", "buka", "tutup", "operasional"], balas: "Kami melayani setiap hari pukul 09.00 sampai 17.00 WIB." },
  { kata: ["alamat", "lokasi", "kontak", "email"], balas: "Jalan Contoh Satwa No. 8, Bandung. Email: halo@pawceria.example.com (alamat contoh untuk tugas)." },
  { kata: ["terima kasih", "makasih"], balas: "Sama-sama. Semoga hewan kesayangan Anda sehat selalu." },
  { kata: ["halo", "hai", "pagi", "siang", "sore", "malam"], balas: "Halo! Silakan tanyakan jam layanan, harga, cara booking, atau produk toko." }
];

function balasan(teks) {
  const t = teks.toLowerCase();
  const cocok = ATURAN.find(a => a.kata.some(k => new RegExp("\\b" + k + "(nya|kah)?\\b").test(t)));
  if (!cocok) return "Maaf, saya belum memahami pertanyaan itu. Coba tanyakan jam layanan, harga, cara booking, atau produk toko.";
  return typeof cocok.balas === "function" ? cocok.balas() : cocok.balas;
}

function tampilkanChat() {
  const kotak = $("isiChat");
  kotak.textContent = "";
  const awal = { dari: "bot", teks: `Halo, ${akunAktif.nama}! Saya Asisten PawCeria. Balasan saya otomatis. Ada yang ingin ditanyakan?` };
  [awal, ...ambil("chat")].forEach(c => {
    const baris = document.createElement("div");
    baris.className = "balon " + (c.dari === "bot" ? "dari-bot" : "dari-saya");
    const nama = document.createElement("small");
    nama.textContent = (c.dari === "bot" ? "Asisten otomatis" : "Anda") + (c.waktu ? " · " + waktuIndo(c.waktu) : "");
    const isi = document.createElement("div");
    isi.textContent = c.teks; // textContent: ketikan pengguna tidak dibaca sebagai HTML
    baris.append(nama, isi);
    kotak.append(baris);
  });
  kotak.scrollTop = kotak.scrollHeight;
}

function kirimPesan(teks) {
  const sekarang = Date.now();
  simpan("chat", [...ambil("chat"), { dari: "saya", teks, waktu: sekarang }, { dari: "bot", teks: balasan(teks), waktu: sekarang }].slice(-60));
  tampilkanChat();
}

$("formChat").addEventListener("submit", event => {
  event.preventDefault();
  const teks = $("ketik").value.trim();
  if (teks === "") {
    tampilPesan("Ketik pertanyaan terlebih dahulu.", "warning");
  } else {
    hapusPesan();
    $("ketik").value = "";
    kirimPesan(teks.slice(0, 300));
  }
});
document.querySelectorAll("[data-tanya]").forEach(b => b.onclick = () => { hapusPesan(); kirimPesan(b.dataset.tanya); });
$("btnHapusChat").onclick = () => {
  if (confirm("Hapus semua percakapan?")) {
    simpan("chat", []);
    tampilkanChat();
  }
};
tampilkanChat();
