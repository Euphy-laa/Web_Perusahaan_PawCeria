// Pengunjung yang sudah login melihat tombol Menu Utama
if (sessionStorage.getItem("userLogin")) {
  document.getElementById("navAkun").innerHTML = '<a class="btn btn-utama btn-sm" href="menu.html">Menu Utama</a>';
}
