
const akunDemo = { nama: "Pengguna Demo", username: "admin", password: "admin123" };
const ambilAkunBaru = () => JSON.parse(localStorage.getItem("pengguna") || "[]");
const ambilUbahan = () => JSON.parse(localStorage.getItem("ubahanAkun") || "{}");
const ambilPengguna = () => [akunDemo, ...ambilAkunBaru()].map(p => ({ ...p, ...ambilUbahan()[p.username] }));
