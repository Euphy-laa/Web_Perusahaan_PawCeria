// Catatan kesehatan tiap hewan. Halaman ini hanya mencatat, bukan mendiagnosis.
const hewanSaya = ambil("hewan");
const pilihanHewan = hewanSaya.map(h => `<option value="${h.id}">${aman(h.nama)} (${h.jenis})</option>`).join("");
$("hewan").innerHTML = '<option value="">Pilih hewan</option>' + pilihanHewan;
$("saring").innerHTML = '<option value="">Semua hewan</option>' + pilihanHewan;
$("belumAdaHewan").hidden = hewanSaya.length > 0;
$("tanggal").max = hariIni();
$("tanggal").value = hariIni();

const awal = new URLSearchParams(window.location.search).get("hewan");
if (hewanSaya.some(h => h.id === Number(awal))) {
  $("hewan").value = awal;
  $("saring").value = awal;
}

function tampilkanKesehatan() {
  const idPilih = Number($("saring").value);
  const cocok = c => !idPilih || c.idHewan === idPilih;
  const catatan = ambil("kesehatan").filter(cocok).sort((a, b) => b.tanggal.localeCompare(a.tanggal) || b.id - a.id);

  // Ringkasan per hewan: jumlah catatan dan berat terakhir
  $("kartuKondisi").innerHTML = hewanSaya.filter(h => !idPilih || h.id === idPilih).map(h => {
    const milik = ambil("kesehatan").filter(c => c.idHewan === h.id).sort((a, b) => b.tanggal.localeCompare(a.tanggal) || b.id - a.id);
    const timbang = milik.find(c => c.berat);
    return `<div class="col-sm-6 col-lg-4"><div class="kotak h-100"><h3 class="h6 text-break">${aman(h.nama)}</h3>
      <p class="mb-0 small">Berat terakhir: <strong>${timbang ? timbang.berat.toLocaleString("id-ID") + " kg" : "belum dicatat"}</strong><br>Jumlah catatan: <strong>${milik.length}</strong></p></div></div>`;
  }).join("");

  const pengingat = daftarPengingat().filter(cocok);
  $("daftarPengingat").innerHTML = pengingat.length ? pengingat.map(c => `
    <div class="baris-data"><div><span class="pil">${c.berikut < hariIni() ? "Sudah lewat" : "Akan datang"}</span>
      <div class="fw-bold mt-1 text-break">${c.jenis} untuk ${aman(c.hewan)}</div><div class="small">${tanggalIndo(c.berikut)}</div></div></div>`).join("")
    : '<p class="mb-0">Belum ada pengingat.</p>';

  $("daftarCatatan").innerHTML = catatan.length ? catatan.map(c => `
    <div class="baris-data"><div class="text-break">
      <span class="pil">${c.jenis}</span> <span class="small">${tanggalPendek(c.tanggal)}</span>
      <div class="fw-bold mt-1">${aman(c.hewan)}${c.berat ? " &middot; " + c.berat.toLocaleString("id-ID") + " kg" : ""}</div>
      <div class="small">${aman(c.catatan || "Tanpa keterangan.")}</div></div>
      <button type="button" class="btn btn-garis btn-sm" data-id="${c.id}">Hapus</button></div>`).join("")
    : '<p class="mb-0">Belum ada catatan kesehatan.</p>';

  $("daftarCatatan").querySelectorAll("button").forEach(b => b.onclick = () => {
    if (confirm("Hapus catatan ini?")) {
      simpan("kesehatan", ambil("kesehatan").filter(c => c.id !== Number(b.dataset.id)));
      tampilPesan("Catatan dihapus.", "success");
      tampilkanKesehatan();
    }
  });
}

$("saring").addEventListener("change", tampilkanKesehatan);
$("formKesehatan").addEventListener("submit", event => {
  event.preventDefault();
  const h = hewanSaya.find(x => x.id === Number($("hewan").value));
  const jenis = $("jenis").value;
  const tanggal = $("tanggal").value;
  const berat = Number($("berat").value);
  const berikut = $("berikut").value;
  const beratDiisi = $("berat").value !== "" || $("berat").validity.badInput;

  if (!h || !jenis || !tanggal) {
    tampilPesan("Pilih hewan, jenis catatan, dan tanggal.", "warning");
  } else if (tanggal > hariIni()) {
    tampilPesan("Tanggal catatan tidak boleh di masa depan.", "danger");
  } else if (jenis === "Berat badan" && !beratDiisi) {
    tampilPesan("Isi berat badan hewan.", "warning");
  } else if (beratDiisi && !(berat > 0 && berat <= 150)) {
    tampilPesan("Berat badan harus lebih dari 0 dan paling besar 150 kg.", "danger");
  } else if (berikut && berikut < tanggal) {
    tampilPesan("Tanggal berikutnya tidak boleh sebelum tanggal catatan.", "danger");
  } else {
    simpan("kesehatan", [...ambil("kesehatan"), { id: Date.now(), idHewan: h.id, hewan: h.nama, jenis, tanggal,
      berat: beratDiisi ? berat : 0, berikut, catatan: $("keterangan").value.trim() }]);
    event.target.reset();
    $("hewan").value = h.id;
    $("tanggal").value = hariIni();
    if ($("saring").value && Number($("saring").value) !== h.id) $("saring").value = "";
    tampilPesan("Catatan kesehatan disimpan.", "success");
    tampilkanKesehatan();
  }
});
tampilkanKesehatan();
