// Toko: katalog, keranjang, lalu pesanan (simulasi, tanpa pembayaran online)
let kategoriAktif = "Semua";
let pesananBaru = null;
const MAKS = 20;
const cariProduk = id => dataProduk.find(p => p.id === id);
const keranjang = () => ambil("keranjang").filter(k => cariProduk(k.id));
const subtotal = () => keranjang().reduce((t, k) => t + cariProduk(k.id).harga * k.qty, 0);
const jumlahBarang = () => keranjang().reduce((t, k) => t + k.qty, 0);

function tampilkanProduk() {
  const kata = $("cari").value.trim().toLowerCase();
  const untuk = $("untuk").value;
  const hasil = dataProduk.filter(p =>
    (kategoriAktif === "Semua" || p.kategori === kategoriAktif) &&
    (!untuk || p.untuk.includes(untuk)) &&
    (p.nama + " " + p.kategori).toLowerCase().includes(kata));

  $("jumlah").textContent = hasil.length ? `Menampilkan ${hasil.length} produk.` : "Produk tidak ditemukan.";
  $("daftarProduk").innerHTML = hasil.map(p => `
    <div class="col-6 col-md-4"><div class="kotak produk h-100">
      <div class="gambar-produk">${ikonProduk(p.kategori)}</div>
      <span class="label-kategori">${p.kategori}</span>
      <h3>${p.nama}</h3>
      <p class="small mb-1">${p.untuk} &middot; ${p.ukuran}</p>
      <strong class="harga">${rupiah(p.harga)}</strong>
      <button type="button" class="btn btn-utama btn-sm w-100" data-id="${p.id}" aria-label="Tambah ${p.nama} ke keranjang">Tambah</button>
    </div></div>`).join("");
  $("daftarProduk").querySelectorAll("button").forEach(b => b.onclick = () => ubahJumlah(Number(b.dataset.id), 1));

  $("filter").innerHTML = ["Semua", ...KATEGORI_PRODUK].map(k =>
    `<button type="button" class="chip ${k === kategoriAktif ? "aktif" : ""}" aria-pressed="${k === kategoriAktif}" data-k="${k}">${k}</button>`).join("");
  $("filter").querySelectorAll("button").forEach(b => b.onclick = () => { kategoriAktif = b.dataset.k; tampilkanProduk(); });
}

function ubahJumlah(id, selisih) {
  const isi = keranjang();
  const barang = isi.find(k => k.id === id);
  const qty = (barang ? barang.qty : 0) + selisih;
  if (qty > MAKS) {
    $("info").textContent = `Maksimal ${MAKS} buah untuk satu produk.`;
    return;
  }
  if (barang) barang.qty = qty; else isi.push({ id, qty });
  simpan("keranjang", isi.filter(k => k.qty > 0));
  $("info").textContent = selisih > 0 ? `${cariProduk(id).nama} ada di keranjang: ${qty} buah.` : "Keranjang diperbarui.";
  langkahToko(1);
  tampilkanKeranjang();
}

function tampilkanKeranjang() {
  const isi = keranjang();
  $("isiKeranjang").innerHTML = isi.length ? isi.map(k => {
    const p = cariProduk(k.id);
    return `<div class="baris-data"><div><div class="fw-bold small">${p.nama}</div><div class="small">${rupiah(p.harga * k.qty)}</div></div>
      <div class="atur-qty"><button type="button" class="btn btn-garis btn-sm" data-id="${p.id}" data-s="-1" aria-label="Kurangi ${p.nama}">-</button>
      <span>${k.qty}</span><button type="button" class="btn btn-garis btn-sm" data-id="${p.id}" data-s="1" aria-label="Tambah ${p.nama}">+</button></div></div>`;
  }).join("") : '<p class="small">Keranjang masih kosong.</p>';
  $("isiKeranjang").querySelectorAll("button").forEach(b => b.onclick = () => ubahJumlah(Number(b.dataset.id), Number(b.dataset.s)));
  $("subtotal").textContent = rupiah(subtotal());
  $("btnLanjut").disabled = isi.length === 0;
  $("jumlahKeranjang").textContent = jumlahBarang();
}

// 1 keranjang, 2 data pemesanan, 3 periksa, 4 selesai
function langkahToko(n) {
  hapusPesan();
  $("bagianKeranjang").hidden = n !== 1;
  $("formPesan").hidden = n !== 2;
  $("konfirmasi").hidden = n !== 3;
  $("selesai").hidden = n !== 4;
}

function aturMetode() {
  const kirim = $("metode").value === "kirim";
  $("kolomAlamat").hidden = !kirim;
  $("bayar").textContent = kirim ? "Bayar saat barang diterima" : "Bayar di toko saat mengambil";
  $("totalPesan").textContent = rupiah(subtotal() + (kirim ? BIAYA_KIRIM : 0));
}

$("btnLanjut").onclick = () => {
  if (!$("alamat").value) $("alamat").value = akunAktif.alamat || "";
  langkahToko(2);
  aturMetode();
};
$("metode").addEventListener("change", aturMetode);
$("btnKembali").onclick = () => langkahToko(1);
$("formPesan").addEventListener("submit", event => {
  event.preventDefault();
  const metode = $("metode").value;
  const alamat = $("alamat").value.trim();

  if (!keranjang().length) {
    langkahToko(1);
  } else if (!metode) {
    tampilPesan("Pilih cara menerima pesanan.", "warning");
  } else if (metode === "kirim" && alamat.length < 10) {
    tampilPesan("Isi alamat lengkap, minimal 10 karakter.", "danger");
  } else {
    const kirim = metode === "kirim";
    pesananBaru = {
      id: Date.now(),
      barang: keranjang().map(k => ({ nama: cariProduk(k.id).nama, qty: k.qty, harga: cariProduk(k.id).harga })),
      metode: kirim ? "Kirim ke alamat" : "Ambil di toko",
      alamat: kirim ? alamat : "",
      bayar: $("bayar").textContent,
      ongkir: kirim ? BIAYA_KIRIM : 0,
      total: subtotal() + (kirim ? BIAYA_KIRIM : 0),
      status: "Diproses"
    };
    const baris = pesananBaru.barang.map(b => [`${b.nama} x ${b.qty}`, rupiah(b.harga * b.qty)]);
    baris.push(["Penerimaan", pesananBaru.metode]);
    if (kirim) baris.push(["Alamat", alamat], ["Ongkos kirim", rupiah(BIAYA_KIRIM)]);
    baris.push(["Pembayaran", pesananBaru.bayar], ["Total", rupiah(pesananBaru.total)]);
    $("ringkasan").innerHTML = baris.map(([a, b]) => `<tr><th scope="row">${aman(a)}</th><td class="text-break">${aman(b)}</td></tr>`).join("");
    langkahToko(3);
  }
});
$("btnUbah").onclick = () => langkahToko(2);
$("btnBenar").onclick = () => {
  if (!pesananBaru) return;
  simpan("pesanan", [...ambil("pesanan"), pesananBaru]);
  simpan("keranjang", []);
  pesananBaru = null;
  $("formPesan").reset();
  tampilkanKeranjang();
  $("info").textContent = "";
  langkahToko(4);
};
$("btnBelanja").onclick = () => langkahToko(1);
$("cari").addEventListener("input", tampilkanProduk);
$("untuk").addEventListener("change", tampilkanProduk);
tampilkanProduk();
tampilkanKeranjang();
langkahToko(1);
