$("sapaan").textContent = `Halo, ${akunAktif.nama}!`;
const mendatang = ambil("jadwal").filter(masihAktif).sort((a, b) => (a.tanggal + a.jam).localeCompare(b.tanggal + b.jam));
const pengingat = daftarPengingat();

$("jmlHewan").textContent = ambil("hewan").length;
$("jmlJadwal").textContent = mendatang.length;
$("jmlPesanan").textContent = ambil("pesanan").filter(p => p.status === "Diproses").length;
$("jmlPengingat").textContent = pengingat.length;
$("terdekat").textContent = mendatang.length
  ? `${mendatang[0].layanan} untuk ${mendatang[0].hewan}, ${tanggalIndo(mendatang[0].tanggal)} pukul ${mendatang[0].jam} WIB.`
  : "Belum ada jadwal. Tambahkan hewan, lalu pesan layanan.";
$("pengingatDekat").textContent = pengingat.length
  ? `${pengingat[0].jenis} untuk ${pengingat[0].hewan}, ${tanggalIndo(pengingat[0].berikut)}${pengingat[0].berikut < hariIni() ? " (sudah lewat)" : ""}.`
  : "Belum ada pengingat. Isi tanggal berikutnya pada catatan kesehatan.";
