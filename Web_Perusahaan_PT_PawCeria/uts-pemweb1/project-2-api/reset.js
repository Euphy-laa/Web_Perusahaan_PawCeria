// Mengembalikan data/pawceria.json ke data awal: npm run reset
const fs = require("fs");
const path = require("path");
const folder = path.join(__dirname, "data");
fs.copyFileSync(path.join(folder, "pawceria.awal.json"), path.join(folder, "pawceria.json"));
console.log("Data berhasil dikembalikan ke data awal.");
