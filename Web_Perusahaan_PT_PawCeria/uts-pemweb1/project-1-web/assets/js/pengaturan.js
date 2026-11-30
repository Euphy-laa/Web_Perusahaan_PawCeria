// Pengaturan: profil, password, tampilan, dan data aktivitas
function simpanUbahan(isian) {
  const semua = ambilUbahan();
  semua[userLogin] = { ...semua[userLogin], ...isian };
  localStorage.setItem("ubahanAkun", JSON.stringify(semua));
}
const akunSekarang = () => ambilPengguna().find(p => p.username === userLogin) || akunAktif;

$("nama").value = akunAktif.nama;
$("username").value = akunAktif.username;
$("hp").value = akunAktif.hp || "";
$("alamat").value = akunAktif.alamat || "";

$("formProfil").addEventListener("submit", event => {
  event.preventDefault();
  const nama = $("nama").value.trim();
  const hp = $("hp").value.trim();

  if (nama === "") {
    tampilPesan("Nama wajib diisi.", "warning", "pesanProfil");
  } else if (hp !== "" && !/^[0-9]{8,15}$/.test(hp)) {
    tampilPesan("Nomor telepon berisi 8 sampai 15 angka.", "danger", "pesanProfil");
  } else {
    simpanUbahan({ nama, hp, alamat: $("alamat").value.trim() });
    tampilPesan("Profil disimpan.", "success", "pesanProfil");
  }
});

// Password akun demo dikunci agar tetap bisa dipakai saat penilaian
const demo = userLogin === akunDemo.username;
$("infoDemo").hidden = !demo;
$("formPassword").querySelectorAll("input, button").forEach(x => x.disabled = demo);

$("formPassword").addEventListener("submit", event => {
  event.preventDefault();
  const lama = $("lama").value;
  const baru = $("baru").value;

  if (!lama || !baru || !$("ulang").value) {
    tampilPesan("Semua kolom password wajib diisi.", "warning", "pesanPassword");
  } else if (lama !== akunSekarang().password) {
    tampilPesan("Password lama salah.", "danger", "pesanPassword");
  } else if (baru.length < 6) {
    tampilPesan("Password baru minimal 6 karakter.", "danger", "pesanPassword");
  } else if (baru === lama) {
    tampilPesan("Password baru harus berbeda dari password lama.", "danger", "pesanPassword");
  } else if (baru !== $("ulang").value) {
    tampilPesan("Konfirmasi password tidak sama.", "danger", "pesanPassword");
  } else {
    simpanUbahan({ password: baru });
    event.target.reset();
    tampilPesan("Password diubah. Gunakan password baru saat login berikutnya.", "success", "pesanPassword");
  }
});

// Pilihan tema mengikuti tombol di bagian atas, begitu juga sebaliknya
function tandaiTema() {
  const tema = document.documentElement.getAttribute("data-bs-theme");
  $("tema-" + tema).checked = true;
}
document.querySelectorAll("input[name=tema]").forEach(r => r.addEventListener("change", () => {
  pasangTema(r.value);
  try { localStorage.setItem("tema", r.value); } catch (e) {}
}));
new MutationObserver(tandaiTema).observe(document.documentElement, { attributeFilter: ["data-bs-theme"] });
tandaiTema();

const DATA_AKTIVITAS = [["hewan", "Hewan"], ["kesehatan", "Catatan kesehatan"], ["jadwal", "Booking layanan"], ["pesanan", "Pesanan toko"], ["chat", "Pesan chat"]];
function tampilkanRingkasan() {
  $("dataSaya").innerHTML = DATA_AKTIVITAS.map(([k, label]) => `<tr><th scope="row">${label}</th><td>${ambil(k).length}</td></tr>`).join("");
}
$("btnHapusData").onclick = () => {
  if (confirm("Hapus semua hewan, catatan kesehatan, booking, pesanan, keranjang, dan chat? Tindakan ini tidak dapat dibatalkan.")) {
    [...DATA_AKTIVITAS.map(d => d[0]), "keranjang"].forEach(k => localStorage.removeItem(kunci(k)));
    tampilkanRingkasan();
    tampilPesan("Data aktivitas dihapus. Akun Anda tetap ada.", "success", "pesanData");
  }
};
tampilkanRingkasan();
