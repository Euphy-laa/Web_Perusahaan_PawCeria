// Booking layanan: isi pilihan, periksa ringkasan, lalu simpan
const hewanSaya = ambil("hewan");
let pesanan = null;

$("hewan").innerHTML = '<option value="">Pilih hewan</option>' + hewanSaya.map(h => `<option value="${h.id}">${aman(h.nama)} (${h.jenis})</option>`).join("");
$("layanan").innerHTML = '<option value="">Pilih layanan</option>' + DAFTAR_LAYANAN.map(l => `<option value="${l.kode}">${l.nama} - ${rupiah(l.harga)}${l.kode === "titip" ? " per malam" : ""}</option>`).join("");
$("jam").innerHTML = '<option value="">Pilih jam</option>' + ["09:00", "10:00", "11:00", "13:00", "14:00", "15:00", "16:00"].map(j => `<option>${j}</option>`).join("");
$("tanggal").min = hariIni();
$("belumAdaHewan").hidden = hewanSaya.length > 0;

const awal = new URLSearchParams(window.location.search).get("layanan");
if (DAFTAR_LAYANAN.some(l => l.kode === awal)) $("layanan").value = awal;
// Perkiraan biaya langsung terlihat saat pilihan diubah
function aturPilihan() {
  const kode = $("layanan").value;
  $("kolomMalam").hidden = kode !== "titip";
  $("kolomJemput").hidden = kode === "daring";
  if (kode === "daring") $("jemput").checked = false;
  const malam = Number($("malam").value);
  const bisaHitung = kode && (kode !== "titip" || (Number.isInteger(malam) && malam >= 1 && malam <= 30));
  $("perkiraan").textContent = bisaHitung ? rupiah(hitungBiaya(kode, malam, $("jemput").checked)) : "-";
}
["layanan", "malam", "jemput"].forEach(i => $(i).addEventListener("input", aturPilihan));
aturPilihan();

function langkah(n) {
  $("formBooking").hidden = n !== 1;
  $("konfirmasi").hidden = n !== 2;
  $("selesai").hidden = n !== 3;
  document.querySelectorAll(".langkah li").forEach((li, i) => li.classList.toggle("aktif", i < n));
}

$("formBooking").addEventListener("submit", event => {
  event.preventDefault();
  const h = hewanSaya.find(x => x.id === Number($("hewan").value));
  const layanan = DAFTAR_LAYANAN.find(l => l.kode === $("layanan").value);
  const malam = Number($("malam").value);
  const jadwal = { tanggal: $("tanggal").value, jam: $("jam").value };

  if (!h || !layanan || !jadwal.tanggal || !jadwal.jam) {
    tampilPesan("Pilih hewan, layanan, tanggal, dan jam.", "warning");
  } else if (sudahLewat(jadwal)) {
    tampilPesan("Waktu yang dipilih sudah lewat. Pilih waktu lain.", "danger");
  } else if (layanan.kode === "titip" && (!Number.isInteger(malam) || malam < 1 || malam > 30)) {
    tampilPesan("Lama penitipan harus 1 sampai 30 malam.", "danger");
  } else if (ambil("jadwal").some(j => j.status !== "Dibatalkan" && j.idHewan === h.id && j.tanggal === jadwal.tanggal && j.jam === jadwal.jam)) {
    tampilPesan("Hewan ini sudah punya jadwal pada waktu tersebut.", "danger");
  } else {
    const jemput = $("jemput").checked;
    pesanan = { id: Date.now(), idHewan: h.id, hewan: h.nama, layanan: layanan.nama, ...jadwal,
      malam: layanan.kode === "titip" ? malam : 0, jemput, total: hitungBiaya(layanan.kode, malam, jemput), status: "Terjadwal" };
    const baris = [["Hewan", pesanan.hewan], ["Layanan", pesanan.layanan], ["Tanggal", tanggalIndo(pesanan.tanggal)], ["Jam", pesanan.jam + " WIB"]];
    if (pesanan.malam) baris.push(["Lama menginap", pesanan.malam + " malam"]);
    baris.push(["Antar jemput", jemput ? "Ya" : "Tidak"], ["Total perkiraan", rupiah(pesanan.total)]);
    $("ringkasan").innerHTML = baris.map(([a, b]) => `<tr><th scope="row">${a}</th><td class="text-break">${aman(b)}</td></tr>`).join("");
    hapusPesan();
    langkah(2);
  }
});
$("btnUbah").onclick = () => langkah(1);
$("btnBenar").onclick = () => {
  if (!pesanan) return;
  simpan("jadwal", [...ambil("jadwal"), pesanan]);
  pesanan = null;
  langkah(3);
};
langkah(1);
