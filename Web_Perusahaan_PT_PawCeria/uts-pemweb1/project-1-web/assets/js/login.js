// Validasi Login menggunakan percabangan if
function validasiLogin(event) {
  event.preventDefault();
  const username = $("username").value.trim();
  const password = $("password").value;
  const akun = ambilPengguna().find(p => p.username === username);

  if (username === "" || password === "") {
    tampilPesan("Username dan password wajib diisi.", "warning");
  } else if (!akun) {
    tampilPesan("Username belum terdaftar.", "danger");
  } else if (akun.password !== password) {
    tampilPesan("Password salah.", "danger");
  } else {
    sessionStorage.setItem("userLogin", akun.username);
    window.location.href = "menu.html"; // pindah ke Menu Utama
  }
}
$("formLogin").addEventListener("submit", validasiLogin);
$("lihatPassword").addEventListener("change", e => $("password").type = e.target.checked ? "text" : "password");
