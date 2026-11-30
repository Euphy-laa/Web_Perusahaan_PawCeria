// CRUD API PT PawCeria Indonesia. Data disimpan di data/pawceria.json
const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const FILE = path.join(__dirname, "data", "pawceria.json");
const KOLOM = ["judul", "kategori", "keterangan", "ringkasan", "isi"];

// Body diterima sebagai raw JSON, raw Text berisi JSON, atau x-www-form-urlencoded
app.use(express.json({ type: ["application/json", "application/javascript", "text/*"] }));
app.use(express.urlencoded({ extended: false }));
app.use((req, res, next) => {
  if (["POST", "PUT", "PATCH"].includes(req.method) && req.is("multipart/form-data")) {
    return res.status(400).json({ message: "form-data tidak didukung. Pilih Body > raw > JSON" });
  }
  next();
});

const baca = () => JSON.parse(fs.readFileSync(FILE, "utf8"));
const simpan = data => fs.writeFileSync(FILE, JSON.stringify(data, null, 2) + "\n");
const cariIndex = (data, id) => data.findIndex(d => d.id === Number(id));
const tidakAda = res => res.status(404).json({ message: "Data tidak ditemukan" });
const teksTerisi = nilai => typeof nilai === "string" && nilai.trim() !== "";
const rapikan = (body, kolom) => Object.fromEntries(kolom.map(k => [k, body[k].trim()]));

// POST dan PUT: semua kolom wajib berupa teks yang tidak kosong
function validasiLengkap(req, res, next) {
  const salah = KOLOM.filter(k => !teksTerisi(req.body?.[k]));
  if (salah.length) {
    return res.status(400).json({ message: "Kolom wajib diisi: " + salah.join(", ") });
  }
  req.isian = rapikan(req.body, KOLOM);
  next();
}

// PATCH: cukup kolom yang ingin diubah, minimal satu
function validasiSebagian(req, res, next) {
  const dikirim = KOLOM.filter(k => req.body?.[k] !== undefined);
  if (!dikirim.length) {
    return res.status(400).json({ message: "Kirim minimal satu kolom: " + KOLOM.join(", ") });
  }
  const salah = dikirim.filter(k => !teksTerisi(req.body[k]));
  if (salah.length) {
    return res.status(400).json({ message: "Kolom harus berupa teks yang tidak kosong: " + salah.join(", ") });
  }
  req.isian = rapikan(req.body, dikirim);
  next();
}

// Halaman awal: daftar endpoint
app.get("/", (req, res) => res.json({
  nama: "API PT PawCeria Indonesia",
  endpoint: [
    "GET /api/pawceria",
    "GET /api/pawceria/:id",
    "POST /api/pawceria",
    "PUT /api/pawceria/:id",
    "PATCH /api/pawceria/:id",
    "DELETE /api/pawceria/:id"
  ]
}));

// READ semua data
app.get("/api/pawceria", (req, res) => res.json(baca()));

// READ satu data
app.get("/api/pawceria/:id", (req, res) => {
  const data = baca();
  const i = cariIndex(data, req.params.id);
  if (i === -1) return tidakAda(res);
  res.json(data[i]);
});

// CREATE
app.post("/api/pawceria", validasiLengkap, (req, res) => {
  const data = baca();
  const baru = { id: Math.max(0, ...data.map(d => d.id)) + 1, ...req.isian };
  data.push(baru);
  simpan(data);
  res.status(201).json(baru);
});

// UPDATE seluruh data
app.put("/api/pawceria/:id", validasiLengkap, (req, res) => {
  const data = baca();
  const i = cariIndex(data, req.params.id);
  if (i === -1) return tidakAda(res);
  data[i] = { id: data[i].id, ...req.isian };
  simpan(data);
  res.json(data[i]);
});

// UPDATE sebagian data
app.patch("/api/pawceria/:id", validasiSebagian, (req, res) => {
  const data = baca();
  const i = cariIndex(data, req.params.id);
  if (i === -1) return tidakAda(res);
  data[i] = { ...data[i], ...req.isian };
  simpan(data);
  res.json(data[i]);
});

// DELETE
app.delete("/api/pawceria/:id", (req, res) => {
  const data = baca();
  const i = cariIndex(data, req.params.id);
  if (i === -1) return tidakAda(res);
  const [terhapus] = data.splice(i, 1);
  simpan(data);
  res.json({ message: "Data berhasil dihapus", data: terhapus });
});

// Alamat yang tidak tersedia: jelaskan apa yang diterima dan cara membetulkannya
app.use((req, res) => {
  const jalur = req.path.replace(/\/+$/, "").toLowerCase();
  let saran = "Periksa ejaan URL. Alamat yang benar: /api/pawceria";
  if (jalur === "/api/pawceria" && ["PUT", "PATCH", "DELETE"].includes(req.method)) {
    saran = `${req.method} butuh id di akhir URL, contoh: /api/pawceria/20. Jika memakai {{idBaru}}, jalankan request 3 (POST) dahulu.`;
  } else if (req.method === "POST" && /^\/api\/pawceria\/[^/]+$/.test(jalur)) {
    saran = "POST tidak memakai id. Gunakan URL: /api/pawceria";
  }
  res.status(404).json({ message: "Endpoint tidak ditemukan", diterima: `${req.method} ${req.originalUrl}`, saran });
});

// Penanganan error, misalnya format JSON pada body salah
app.use((err, req, res, next) => {
  console.error(err.message);
  const status = err.status || 500;
  res.status(status).json({ message: status === 400 ? "Format JSON tidak valid" : "Terjadi kesalahan server" });
});

app.listen(PORT, () => console.log(`API berjalan di http://localhost:${PORT}/api/pawceria`));
