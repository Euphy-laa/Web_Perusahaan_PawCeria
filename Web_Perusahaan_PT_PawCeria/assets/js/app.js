// Halaman Utama: daftar informasi, pencarian, dan filter kategori
let kategoriAktif = "Semua";

function tampilkan() {
  const kata = $("cari").value.trim().toLowerCase();
  const hasil = dataInformasi.filter(i =>
    (kategoriAktif === "Semua" || i.kategori === kategoriAktif) &&
    (i.judul + " " + i.ringkasan).toLowerCase().includes(kata));

  $("jumlah").textContent = hasil.length ? `Menampilkan ${hasil.length} informasi.` : "Informasi tidak ditemukan. Coba kata lain.";
  $("daftarInformasi").innerHTML = hasil.map(i => `
    <div class="col-sm-6 col-lg-4">
      <a class="kartu-info" href="detail.html?id=${i.id}">
        <span class="label-kategori">${i.kategori}</span>
        <h3>${i.judul}</h3>
        <p>${i.ringkasan}</p>
        <strong>${i.keterangan}</strong>
        <span class="tombol-baca">Lihat detail &rarr;</span>
      </a>
    </div>`).join("");

  const semua = ["Semua", ...new Set(dataInformasi.map(i => i.kategori))];
  $("filter").innerHTML = semua.map(k =>
    `<button type="button" class="chip ${k === kategoriAktif ? "aktif" : ""}" aria-pressed="${k === kategoriAktif}" data-k="${k}">${k}</button>`).join("");
  $("filter").querySelectorAll("button").forEach(b => b.onclick = () => { kategoriAktif = b.dataset.k; tampilkan(); });
}
$("cari").addEventListener("input", tampilkan);
tampilkan();
