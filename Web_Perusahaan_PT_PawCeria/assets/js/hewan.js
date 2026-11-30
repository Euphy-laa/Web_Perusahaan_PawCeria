function tampilkanHewan() {
  const daftar = ambil("hewan");
  $("daftarHewan").innerHTML = daftar.length ? daftar.map(h => `
    <div class="col-sm-6"><div class="kotak h-100">
      <h3 class="h5 text-break">${aman(h.nama)}</h3>
      <p class="mb-1">${h.jenis} &middot; usia ${h.usia} tahun</p>
      <p class="small text-break">${aman(h.catatan || "Tidak ada catatan.")}</p>
      <a class="btn btn-utama btn-sm me-1" href="kesehatan.html?hewan=${h.id}">Kesehatan</a>
      <button type="button" class="btn btn-garis btn-sm" data-id="${h.id}">Hapus</button>
    </div></div>`).join("") : '<div class="col-12"><div class="kotak text-center">Belum ada hewan. Isi formulir untuk menambahkan.</div></div>';

  $("daftarHewan").querySelectorAll("button").forEach(b => b.onclick = () => {
    const h = daftar.find(x => x.id === Number(b.dataset.id));
    if (ambil("jadwal").some(j => j.idHewan === h.id && masihAktif(j))) {
      tampilPesan(`${h.nama} masih punya jadwal aktif. Batalkan dahulu di halaman Riwayat.`, "warning");
    } else if (confirm(`Hapus data ${h.nama} beserta catatan kesehatannya?`)) {
      simpan("hewan", daftar.filter(x => x.id !== h.id));
      simpan("kesehatan", ambil("kesehatan").filter(c => c.idHewan !== h.id));
      tampilPesan("Data hewan dihapus.", "success");
      tampilkanHewan();
    }
  });
}

$("formHewan").addEventListener("submit", event => {
  event.preventDefault();
  const nama = $("namaHewan").value.trim();
  const usia = Number($("usia").value);

  if (nama === "" || $("jenis").value === "" || $("usia").value === "") {
    tampilPesan("Nama, jenis, dan usia wajib diisi.", "warning");
  } else if (!Number.isInteger(usia) || usia < 0 || usia > 40) {
    tampilPesan("Usia harus angka bulat 0 sampai 40.", "danger");
  } else {
    simpan("hewan", [...ambil("hewan"), { id: Date.now(), nama, jenis: $("jenis").value, usia, catatan: $("catatan").value.trim() }]);
    event.target.reset();
    tampilPesan(`${nama} berhasil ditambahkan.`, "success");
    tampilkanHewan();
  }
});
tampilkanHewan();
