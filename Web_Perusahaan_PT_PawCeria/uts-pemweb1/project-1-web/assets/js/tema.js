// Mode gelap dan terang. File ini dimuat di <head> agar warna tidak berkedip.
const akarHalaman = document.documentElement;

function pasangTema(tema) {
  akarHalaman.setAttribute("data-bs-theme", tema);
  const tombol = document.getElementById("btnTema");
  if (tombol) {
    tombol.textContent = tema === "dark" ? "Terang" : "Gelap";
    const label = tema === "dark" ? "Ubah ke mode terang" : "Ubah ke mode gelap";
    tombol.setAttribute("aria-label", label);
    tombol.title = label;
  }
}

let temaTersimpan = "light";
try { temaTersimpan = localStorage.getItem("tema") || "light"; } catch (e) {}
pasangTema(temaTersimpan);

document.addEventListener("DOMContentLoaded", () => {
  pasangTema(akarHalaman.getAttribute("data-bs-theme"));
  document.getElementById("btnTema").addEventListener("click", () => {
    const baru = akarHalaman.getAttribute("data-bs-theme") === "dark" ? "light" : "dark";
    pasangTema(baru);
    try { localStorage.setItem("tema", baru); } catch (e) {}
  });
});
