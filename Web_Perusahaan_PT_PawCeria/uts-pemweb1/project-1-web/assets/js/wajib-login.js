// Halaman anggota hanya bisa dibuka setelah login
const userLogin = sessionStorage.getItem("userLogin");
if (!userLogin) window.location.replace("login.html");
const akunAktif = ambilPengguna().find(p => p.username === userLogin) || { nama: userLogin, username: userLogin };

document.getElementById("btnLogout").addEventListener("click", () => {
  sessionStorage.removeItem("userLogin");
  window.location.href = "login.html";
});
