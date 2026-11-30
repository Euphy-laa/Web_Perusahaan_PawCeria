function validasiRegistrasi(event) {
  event.preventDefault();
  const nama = $("nama").value.trim();
  const username = $("username").value.trim();
  const password = $("password").value;

  if (nama === "" || username === "" || password === "") {
    tampilPesan("Semua kolom wajib diisi.", "warning");
  } else if (/\s/.test(username)) {
    tampilPesan("Username tidak boleh memakai spasi.", "danger");
  } else if (ambilPengguna().some(p => p.username === username)) {
    tampilPesan("Username sudah digunakan.", "danger");
  } else if (password.length < 6) {
    tampilPesan("Password minimal 6 karakter.", "danger");
  } else if (password !== $("konfirmasi").value) {
    tampilPesan("Konfirmasi password tidak sama.", "danger");
  } else {
    localStorage.setItem("pengguna", JSON.stringify([...ambilAkunBaru(), { nama, username, password }]));
    tampilPesan("Registrasi berhasil. Mengalihkan ke halaman Login...", "success");
    event.target.querySelector("button[type=submit]").disabled = true;
    setTimeout(() => window.location.href = "login.html", 1500);
  }
}
$("formRegister").addEventListener("submit", validasiRegistrasi);
