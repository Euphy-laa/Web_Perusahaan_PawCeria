// Riwayat layanan, belanja, dan kesehatan dalam satu halaman
const JENIS = ["Semua", "Layanan", "Belanja", "Kesehatan"];
const asal = new URLSearchParams(window.location.search).get("jenis");
let jenisAktif = JENIS.includes(asal) ? asal : "Semua";

function semuaRiwayat() {
  const layanan = ambil("jadwal").map(j => {
    const status = j.status === "Dibatalkan" ? "Dibatalkan" : sudahLewat(j) ? "Sudah lewat" : "Akan datang";
    return { jenis: "Layanan", id: j.id, waktu: j.id, status, batal: status === "Akan datang",
      judul: `${j.layanan} untuk ${j.hewan}`,
      rincian: [`Jadwal: ${tanggalIndo(j.tanggal)}, pukul ${j.jam} WIB`,
        (j.malam ? j.malam + " malam. " : "") + (j.jemput ? "Dengan antar jemput. " : "") + "Perkiraan biaya " + rupiah(j.total)] };
  });
  const belanja = ambil("pesanan").map(p => ({ jenis: "Belanja", id: p.id, waktu: p.id, status: p.status, batal: p.status === "Diproses",
    judul: `Pesanan toko, total ${rupiah(p.total)}`,
    rincian: [p.barang.map(b => `${b.nama} x ${b.qty}`).join(", "), `${p.metode}${p.alamat ? ": " + p.alamat : ""}. ${p.bayar}.`] }));
  const sehat = ambil("kesehatan").map(c => ({ jenis: "Kesehatan", id: c.id, waktu: c.id, status: "Tercatat", batal: false,
    judul: `${c.jenis} untuk ${c.hewan}`,
    rincian: [`Tanggal: ${tanggalIndo(c.tanggal)}`, (c.berat ? `Berat ${c.berat.toLocaleString("id-ID")} kg. ` : "") + (c.catatan || "Tanpa keterangan.")] }));
  return [...layanan, ...belanja, ...sehat].sort((a, b) => b.waktu - a.waktu);
}

function tampilkanRiwayat() {
  const daftar = semuaRiwayat().filter(r => jenisAktif === "Semua" || r.jenis === jenisAktif);
  $("filter").innerHTML = JENIS.map(k =>
    `<button type="button" class="chip ${k === jenisAktif ? "aktif" : ""}" aria-pressed="${k === jenisAktif}" data-k="${k}">${k}</button>`).join("");
  $("filter").querySelectorAll("button").forEach(b => b.onclick = () => { jenisAktif = b.dataset.k; hapusPesan(); tampilkanRiwayat(); });

  $("daftarRiwayat").innerHTML = daftar.length ? daftar.map(r => `
    <div class="kotak tiket mb-3 jenis-${r.jenis.toLowerCase()}${r.status === "Dibatalkan" ? " dibatalkan" : ""}">
      <div class="text-break">
        <span class="label-kategori">${r.jenis}</span> <span class="pil">${r.status}</span>
        <h2 class="h5 mt-2">${aman(r.judul)}</h2>
        ${r.rincian.map(x => `<p class="mb-1">${aman(x)}</p>`).join("")}
        <p class="small mb-0">Dicatat ${waktuIndo(r.waktu)}</p>
      </div>
      ${r.batal ? `<button type="button" class="btn btn-garis btn-sm" data-id="${r.id}" data-j="${r.jenis}">Batalkan</button>` : ""}
    </div>`).join("") : '<div class="kotak text-center"><p>Belum ada riwayat.</p><a class="btn btn-utama me-1" href="booking.html">Pesan Layanan</a> <a class="btn btn-garis" href="toko.html">Buka Toko</a></div>';

  $("daftarRiwayat").querySelectorAll("button").forEach(b => b.onclick = () => {
    const nama = b.dataset.j === "Layanan" ? "jadwal" : "pesanan";
    if (confirm("Yakin ingin membatalkan?")) {
      // Data tidak dihapus agar tetap terlihat di riwayat
      simpan(nama, ambil(nama).map(x => x.id === Number(b.dataset.id) ? { ...x, status: "Dibatalkan" } : x));
      tampilPesan("Berhasil dibatalkan.", "success");
      tampilkanRiwayat();
    }
  });
}
tampilkanRiwayat();
