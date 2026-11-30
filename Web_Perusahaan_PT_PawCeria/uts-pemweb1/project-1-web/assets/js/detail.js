// Mengambil id dari URL, contoh: detail.html?id=4
const id = Number(new URLSearchParams(window.location.search).get("id"));
const info = dataInformasi.find(i => i.id === id);

// Paragraf dipisah baris kosong, baris berawalan "- " menjadi daftar
const formatIsi = teks => teks.split("\n\n").map(blok => {
  const baris = blok.split("\n");
  const biasa = baris.filter(b => !b.startsWith("- ")).join(" ");
  const butir = baris.filter(b => b.startsWith("- "));
  // Baris berakhiran ":" tepat sebelum daftar atau berdiri sendiri menjadi subjudul
  const subjudul = biasa.endsWith(":") && biasa.length < 60;
  return (subjudul ? `<h2 class="h5 mt-4">${biasa.slice(0, -1)}</h2>` : biasa ? `<p>${biasa}</p>` : "") + (butir.length ? `<ul class="daftar-isi">${butir.map(b => `<li>${b.slice(2)}</li>`).join("")}</ul>` : "");
}).join("");

if (info) {
  const layanan = DAFTAR_LAYANAN.find(l => l.nama === info.judul);
  $("kepalaDetail").innerHTML = `<span class="label-kategori">${info.kategori}</span><h1 class="mt-2">${info.judul}</h1><p class="mb-2">${info.ringkasan}</p><span class="pil">${info.keterangan}</span>`;
  $("isiDetail").innerHTML = formatIsi(info.isi) + `<div class="d-flex flex-wrap gap-2 mt-4">
    ${layanan ? `<a class="btn btn-utama" href="booking.html?layanan=${layanan.kode}">Booking Layanan Ini</a>` : ""}
    ${["Pet Shop", "Pakan dan Nutrisi Hewan", "Camilan, Vitamin, dan Suplemen"].includes(info.judul) ? '<a class="btn btn-utama" href="toko.html">Buka Toko</a>' : ""}
    <a class="btn btn-garis" href="index.html#informasi">Kembali ke Informasi</a></div>
    ${!sessionStorage.getItem("userLogin") ? '<p class="small mt-2 mb-0">Booking dan Toko memerlukan login.</p>' : ""}`;
  $("lainnya").innerHTML = dataInformasi.filter(i => i.kategori === info.kategori && i.id !== info.id).slice(0, 10)
    .map(i => `<a class="baris-lain" href="detail.html?id=${i.id}">${i.judul}</a>`).join("") || '<a class="baris-lain" href="index.html#informasi">Lihat semua informasi</a>';
} else {
  $("kepalaDetail").innerHTML = "<h1>Informasi tidak ditemukan</h1>";
  $("isiDetail").innerHTML = '<a class="btn btn-utama" href="index.html">Kembali ke Beranda</a>';
}
