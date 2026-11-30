// Catatan: login ini hanya simulasi untuk tugas, bukan sistem yang aman
const akunDemo = { nama: "Pengguna Demo", username: "admin", password: "admin123" };
const ambilAkunBaru = () => JSON.parse(localStorage.getItem("pengguna") || "[]");
// Perubahan profil dari halaman Pengaturan disimpan terpisah per username
const ambilUbahan = () => JSON.parse(localStorage.getItem("ubahanAkun") || "{}");
const ambilPengguna = () => [akunDemo, ...ambilAkunBaru()].map(p => ({ ...p, ...ambilUbahan()[p.username] }));
