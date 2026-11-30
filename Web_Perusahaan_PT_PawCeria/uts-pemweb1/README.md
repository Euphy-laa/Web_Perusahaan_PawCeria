# UTS Pemrograman Web 1 - PawCeria (PT PawCeria Indonesia)


NPM     : 24552011214 
Nama    : LAILA RAMADANISA
Kelas   : TIF RP 24 CID B 
Dosen   : Nova Agustina, S.T., M.Kom. 

> PT PawCeria Indonesia beserta seluruh data, produk, alamat, dan harganya adalah contoh fiktif. Login, data hewan, booking, pesanan, dan chat hanya simulasi yang tersimpan di browser.

## Tentang Perusahaan
PT PawCeria Indonesia adalah perusahaan petcare di Bandung dengan tiga bidang usaha: **makanan dan nutrisi**, **kesehatan veteriner**, serta **perawatan dan ritel** (grooming, pet hotel, pet shop).

## Project 1: Website (Bootstrap 5)
Buka `project-1-web/index.html`. Akun demo: `admin` / `admin123`.

Fitur:
- Profil perusahaan, bidang usaha, kontak, serta pencarian dan filter 25 informasi
- Detail informasi, registrasi, login dengan validasi percabangan `if`, dan Menu Utama
- Hewan Saya dan Kesehatan Hewan (catatan, berat badan, pengingat)
- Pesan layanan: dokter hewan, vaksinasi, diagnostik, konsultasi daring, grooming, pet hotel
- Toko: katalog, keranjang, dan pesanan (tanpa pembayaran online)
- Chat dengan balasan otomatis
- Riwayat layanan, belanja, dan kesehatan
- Pengaturan profil, password, tema, dan data
- Mode gelap/terang dan maskot beranimasi

## Screenshot Project 1
### Halaman Utama
![Halaman Utama](screenshots/01-halaman-utama.png)

### Detail Informasi
![Detail Informasi](screenshots/02-detail.png)

### Login
![Login](screenshots/03-login.png)

### Registrasi
![Registrasi](screenshots/04-registrasi.png)

### Menu Utama
![Menu Utama](screenshots/05-menu-utama.png)

### Hewan Saya
![Hewan Saya](screenshots/06-hewan.png)

### Kesehatan Hewan
![Kesehatan Hewan](screenshots/07-kesehatan.png)

### Pesan Layanan
![Pesan Layanan](screenshots/08-layanan.png)

### Toko
![Toko](screenshots/09-toko.png)

### Chat
![Chat](screenshots/10-chat.png)

### Riwayat
![Riwayat](screenshots/11-riwayat.png)

### Pengaturan
![Pengaturan](screenshots/12-pengaturan.png)

### Mode Gelap
![Mode Gelap](screenshots/13-mode-gelap.png)

## Project 2: CRUD API PT PawCeria Indonesia (JSON)
```
cd project-2-api
npm install
npm start
```
Alamat: `http://localhost:3000/api/pawceria`. Data tersimpan di `project-2-api/data/pawceria.json`. Website membaca `data.js` (isi awalnya sama) dan belum terhubung ke API.

| Method | Endpoint | Fungsi | Status berhasil |
|---|---|---|---|
| GET | /api/pawceria | Ambil semua data | 200 |
| GET | /api/pawceria/:id | Ambil satu data | 200 |
| POST | /api/pawceria | Tambah data (semua kolom wajib) | 201 |
| PUT | /api/pawceria/:id | Ubah seluruh data (semua kolom wajib) | 200 |
| PATCH | /api/pawceria/:id | Ubah sebagian data (minimal satu kolom) | 200 |
| DELETE | /api/pawceria/:id | Hapus data | 200 |

Kolom: `judul`, `kategori`, `keterangan`, `ringkasan`, `isi`. Data tidak valid menghasilkan 400, data tidak ditemukan 404. Body dapat dikirim sebagai raw JSON, raw Text berisi JSON, atau x-www-form-urlencoded.

Mengembalikan data ke kondisi awal: `npm run reset`

Koleksi uji: `project-2-api/postman/PawCeria.postman_collection.json` (13 request, termasuk uji kesalahan)

## Hasil Uji Postman
### GET semua data
![GET semua data](screenshots/postman-1-get-all.png)

### GET by id
![GET by id](screenshots/postman-2-get-id.png)

### POST tambah
![POST tambah](screenshots/postman-3-post.png)

### PUT ubah seluruh data
![PUT ubah seluruh data](screenshots/postman-4-put.png)

### PATCH ubah sebagian
![PATCH ubah sebagian](screenshots/postman-5-patch.png)

### DELETE hapus
![DELETE hapus](screenshots/postman-6-delete.png)

### GET setelah dihapus (404)
![GET setelah dihapus (404)](screenshots/postman-7-404.png)

### POST data tidak lengkap (400)
![POST data tidak lengkap (400)](screenshots/postman-8-400.png)

