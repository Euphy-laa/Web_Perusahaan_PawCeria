// Data dummy perusahaan (sama dengan data awal API di Project 2)
const dataInformasi = [
  {
    "id": 1,
    "judul": "Profil PT PawCeria Indonesia",
    "kategori": "Perusahaan",
    "keterangan": "Berdiri 2021 · Bandung",
    "ringkasan": "Identitas, latar belakang, bidang usaha, dan pelanggan kami.",
    "isi": "PT PawCeria Indonesia adalah perusahaan petcare (perawatan hewan peliharaan), yaitu bisnis yang bergerak di bidang penyediaan produk, layanan kesehatan, dan perawatan kebutuhan sehari-hari hewan peliharaan seperti kucing dan anjing.\n\nIdentitas perusahaan:\n- Nama perusahaan: PT PawCeria Indonesia.\n- Merek dan website: PawCeria.\n- Slogan: Rawat, sehat, dan ceria bersama.\n- Jenis usaha: petcare.\n- Tahun berdiri: 2021.\n- Kantor pusat: Bandung, Jawa Barat.\n- Hewan yang dilayani: kucing dan anjing.\n\nLatar belakang:\n\nPawCeria berawal dari layanan grooming di Bandung. Pemilik hewan sering harus mendatangi beberapa tempat untuk membeli pakan, memeriksakan kesehatan, dan merawat bulu. Karena itu perusahaan berkembang agar kebutuhan tersebut tersedia dalam satu lokasi.\n\nNama PawCeria menggambarkan tujuan kami, yaitu hewan peliharaan yang terawat dan ceria.\n\nBidang usaha utama:\n- Makanan dan nutrisi: memproduksi dan menjual pakan harian, makanan basah dan kering, camilan, serta vitamin atau suplemen khusus hewan.\n- Kesehatan veteriner: klinik hewan, layanan dokter hewan, vaksinasi, diagnostik, dan konsultasi daring.\n- Perawatan dan ritel: mandi, potong bulu, pembersihan telinga dan kuku, pet hotel, serta pet shop.\n\nPelanggan kami:\n- Pemilik kucing dan anjing, baik yang baru pertama memelihara maupun yang sudah berpengalaman.\n- Pemilik yang membutuhkan tempat penitipan saat bepergian.\n- Pemilik yang ingin mencatat dan memantau perawatan hewannya."
  },
  {
    "id": 2,
    "judul": "Visi, Misi, dan Nilai",
    "kategori": "Perusahaan",
    "keterangan": "Komitmen kami",
    "ringkasan": "Arah, tujuan, sasaran, dan nilai kerja perusahaan.",
    "isi": "Visi: menjadi perusahaan petcare tepercaya yang membantu pemilik merawat hewan peliharaannya dengan baik.\n\nMisi:\n- Menyediakan produk kebutuhan hewan dengan keterangan yang jelas.\n- Memberikan layanan kesehatan dan perawatan yang bersih serta ramah hewan.\n- Menjelaskan biaya sebelum layanan dimulai.\n- Membagikan edukasi perawatan hewan kepada pemilik.\n- Membangun lingkungan kerja yang aman bagi tim dan hewan.\n\nSasaran kerja:\n- Setiap pemilik menerima penjelasan layanan dan perkiraan biaya.\n- Setiap hewan yang datang dicatat kondisinya sebelum ditangani.\n- Informasi layanan dan produk mudah ditemukan di website.\n\nNilai kerja:\n- Sayang hewan: hewan ditangani dengan sabar.\n- Jujur: kondisi, pilihan, dan biaya disampaikan apa adanya.\n- Bersih: ruang dan alat dibersihkan secara rutin.\n- Peduli: pemilik mendapat kabar tentang hewannya."
  },
  {
    "id": 3,
    "judul": "Perjalanan Perusahaan",
    "kategori": "Perusahaan",
    "keterangan": "2021 sampai sekarang",
    "ringkasan": "Perkembangan usaha PawCeria dari tahun ke tahun.",
    "isi": "PawCeria berkembang bertahap mengikuti kebutuhan pemilik kucing dan anjing.\n\n2021: awal berdiri:\n- PT PawCeria Indonesia berdiri di Bandung.\n- Layanan pertama adalah grooming kucing dan anjing.\n\n2022: toko dan penitipan:\n- Pet shop dibuka untuk kebutuhan harian hewan.\n- Pet hotel dibuka dengan area kucing dan anjing yang terpisah.\n\n2023: klinik hewan:\n- Klinik hewan mulai melayani konsultasi dokter hewan dan vaksinasi.\n\n2024: lini nutrisi:\n- Pakan dan camilan bermerek PawCeria diluncurkan.\n\n2025: layanan lanjutan:\n- Pemeriksaan diagnostik dan konsultasi daring ditambahkan.\n\n2026: layanan digital:\n- Website PawCeria menghadirkan catatan kesehatan, toko, chat informasi, dan riwayat."
  },
  {
    "id": 4,
    "judul": "Struktur Organisasi",
    "kategori": "Perusahaan",
    "keterangan": "5 divisi",
    "ringkasan": "Susunan kepemimpinan dan pembagian tugas.",
    "isi": "Perusahaan dipimpin Direktur Utama. Direktur Utama membawahi lima divisi, masing-masing dipimpin seorang kepala divisi.\n\nDirektur Utama:\n- Menentukan arah perusahaan.\n- Mengawasi mutu layanan seluruh divisi.\n\nDivisi Nutrisi:\n- Mengelola pengembangan dan produksi pakan.\n- Memeriksa keterangan dan masa kedaluwarsa produk.\n\nDivisi Klinik Veteriner:\n- Dipimpin dokter hewan.\n- Menangani konsultasi, vaksinasi, diagnostik, dan konsultasi daring.\n\nDivisi Perawatan:\n- Menangani grooming dan pet hotel.\n\nDivisi Ritel:\n- Mengelola pet shop, stok, dan pesanan pelanggan.\n\nDivisi Umum dan Layanan Pelanggan:\n- Mengurus administrasi, keuangan, dan informasi pelanggan."
  },
  {
    "id": 5,
    "judul": "Fasilitas",
    "kategori": "Perusahaan",
    "keterangan": "Satu lokasi terpadu",
    "ringkasan": "Ruang klinik, perawatan, penitipan, dan toko.",
    "isi": "Kantor, klinik, area perawatan, dan toko berada dalam satu lokasi di Bandung.\n\nArea kesehatan:\n- Ruang konsultasi dan tindakan dokter hewan.\n- Ruang pemeriksaan diagnostik.\n\nArea perawatan:\n- Ruang grooming dengan meja dan tempat mandi.\n- Pet hotel dengan area kucing dan anjing yang terpisah.\n\nArea pelanggan:\n- Pet shop.\n- Ruang tunggu untuk pemilik.\n- Meja layanan pelanggan untuk informasi dan pembayaran di tempat."
  },
  {
    "id": 6,
    "judul": "Pakan dan Nutrisi Hewan",
    "kategori": "Nutrisi",
    "keterangan": "Pakan kering dan basah",
    "ringkasan": "Pakan harian untuk kucing dan anjing.",
    "isi": "Bidang makanan dan nutrisi memproduksi dan menjual pakan harian bermerek PawCeria. Produk tersedia di pet shop dan menu Toko.\n\nYang kami sediakan:\n- Pakan kering untuk kucing dan anjing.\n- Pakan basah dalam kaleng atau saset.\n- Pilihan sesuai jenis hewan dan tahap usia.\n\nSaat mengganti pakan, lakukan secara bertahap. Hewan dengan kondisi kesehatan khusus sebaiknya dikonsultasikan dahulu kepada dokter hewan."
  },
  {
    "id": 7,
    "judul": "Camilan, Vitamin, dan Suplemen",
    "kategori": "Nutrisi",
    "keterangan": "Pelengkap pakan harian",
    "ringkasan": "Camilan serta vitamin dan suplemen khusus hewan.",
    "isi": "Camilan, vitamin, dan suplemen melengkapi pakan utama dan tidak menggantikannya.\n\nHal yang perlu diperhatikan:\n- Pilih produk khusus hewan sesuai jenisnya.\n- Baca aturan pakai pada kemasan.\n- Jangan memberi suplemen manusia kepada hewan.\n- Tanyakan kebutuhan suplemen kepada dokter hewan.\n\nToko PawCeria tidak menjual obat resep."
  },
  {
    "id": 8,
    "judul": "Konsultasi Dokter Hewan",
    "kategori": "Kesehatan",
    "keterangan": "Rp100.000 per kunjungan",
    "ringkasan": "Pemeriksaan langsung oleh dokter hewan di klinik.",
    "isi": "Klinik hewan PawCeria melayani konsultasi tatap muka untuk kucing dan anjing.\n\nAlur kunjungan:\n- Pilih jadwal pada menu Layanan.\n- Ceritakan keluhan dan kebiasaan hewan.\n- Dokter hewan memeriksa hewan.\n- Dokter menjelaskan hasil dan pilihan tindakan beserta perkiraan biaya.\n\nBiaya konsultasi belum termasuk obat atau tindakan. Untuk keadaan darurat, segera datang ke klinik hewan terdekat tanpa menunggu jadwal online."
  },
  {
    "id": 9,
    "judul": "Vaksinasi",
    "kategori": "Kesehatan",
    "keterangan": "Mulai Rp200.000",
    "ringkasan": "Vaksinasi kucing dan anjing setelah pemeriksaan.",
    "isi": "Hewan diperiksa dahulu oleh dokter hewan sebelum divaksin.\n\nPersiapan:\n- Bawa catatan vaksin sebelumnya jika ada.\n- Sampaikan bila hewan sedang sakit atau dalam pengobatan.\n- Amati kondisi hewan setelah vaksinasi.\n\nJenis dan jadwal vaksin ditentukan dokter hewan sesuai usia dan kondisi hewan. Tanggal vaksin dapat dicatat pada menu Kesehatan."
  },
  {
    "id": 10,
    "judul": "Pemeriksaan Diagnostik",
    "kategori": "Kesehatan",
    "keterangan": "Mulai Rp150.000",
    "ringkasan": "Pemeriksaan penunjang atas saran dokter hewan.",
    "isi": "Diagnostik membantu dokter hewan memahami kondisi hewan.\n\nContoh pemeriksaan penunjang:\n- Pemeriksaan sampel darah.\n- Pemeriksaan sampel feses.\n- Pemeriksaan kulit dan bulu.\n\nHarga awal dapat bertambah sesuai jenis pemeriksaan. Biaya dijelaskan dan disetujui pemilik sebelum pemeriksaan dilakukan."
  },
  {
    "id": 11,
    "judul": "Konsultasi Daring",
    "kategori": "Kesehatan",
    "keterangan": "Rp60.000 per sesi",
    "ringkasan": "Telekonsultasi dengan dokter hewan sesuai jadwal.",
    "isi": "Konsultasi daring cocok untuk bertanya tentang perawatan, pakan, dan tindak lanjut ringan.\n\nBatasan layanan:\n- Tidak untuk keadaan darurat.\n- Tidak menggantikan pemeriksaan fisik.\n- Dokter hewan dapat menyarankan kunjungan ke klinik.\n\nFitur Chat di website ini adalah balasan otomatis untuk informasi umum, bukan konsultasi dengan dokter hewan."
  },
  {
    "id": 12,
    "judul": "Grooming Dasar",
    "kategori": "Perawatan",
    "keterangan": "Rp75.000 per hewan",
    "ringkasan": "Mandi, pengeringan, sisir, dan perawatan kuku.",
    "isi": "Perawatan rutin agar hewan bersih dan rapi.\n\nYang termasuk:\n- Mandi dan pengeringan.\n- Menyisir bulu.\n- Memotong kuku.\n- Membersihkan bagian luar telinga."
  },
  {
    "id": 13,
    "judul": "Grooming Lengkap",
    "kategori": "Perawatan",
    "keterangan": "Rp150.000 per hewan",
    "ringkasan": "Grooming dasar ditambah potong dan perapian bulu.",
    "isi": "Paket perawatan menyeluruh untuk hewan yang bulunya perlu dirapikan.\n\nYang termasuk:\n- Semua layanan Grooming Dasar.\n- Potong dan rapikan bulu.\n- Perapian bulu di area kaki.\n- Catatan kondisi kulit dan bulu untuk pemilik."
  },
  {
    "id": 14,
    "judul": "Pet Hotel",
    "kategori": "Perawatan",
    "keterangan": "Rp90.000 per malam",
    "ringkasan": "Penitipan kucing dan anjing dengan area terpisah.",
    "isi": "Tempat menitipkan hewan saat pemilik bepergian.\n\nKetentuan:\n- Hewan dalam keadaan sehat.\n- Beri tahu kebiasaan makan dan alergi hewan.\n- Bawa pakan yang biasa dikonsumsi bila memiliki pantangan.\n- Maksimal 30 malam untuk satu pemesanan."
  },
  {
    "id": 15,
    "judul": "Pet Shop",
    "kategori": "Perawatan",
    "keterangan": "Aksesori dan perlengkapan",
    "ringkasan": "Aksesori, kandang, mainan, dan pasir hewan.",
    "isi": "Pet shop PawCeria melengkapi kebutuhan harian hewan peliharaan. Katalog dapat dilihat pada menu Toko setelah login.\n\nKelompok produk:\n- Pakan, camilan, vitamin, dan suplemen.\n- Aksesori.\n- Kandang dan tas bawa.\n- Mainan.\n- Pasir hewan."
  },
  {
    "id": 16,
    "judul": "Tips Memilih Pakan",
    "kategori": "Tips",
    "keterangan": "Edukasi nutrisi",
    "ringkasan": "Hal yang diperhatikan saat memilih pakan.",
    "isi": "Pakan yang sesuai membantu memenuhi kebutuhan harian hewan.\n\nTips:\n- Pilih pakan sesuai jenis dan usia hewan.\n- Ikuti takaran pada kemasan atau saran dokter hewan.\n- Sediakan air minum bersih.\n- Perhatikan tanggal kedaluwarsa.\n- Ganti jenis pakan secara bertahap."
  },
  {
    "id": 17,
    "judul": "Tips Menjaga Kesehatan Hewan",
    "kategori": "Tips",
    "keterangan": "Edukasi kesehatan",
    "ringkasan": "Kebiasaan sederhana untuk memantau kesehatan.",
    "isi": "Perubahan kecil lebih mudah dikenali jika hewan diperhatikan secara rutin.\n\nTips:\n- Amati nafsu makan, minum, dan aktivitas.\n- Timbang berat badan secara berkala.\n- Simpan catatan vaksin dan pemeriksaan.\n- Hubungi dokter hewan bila ada perubahan yang mengkhawatirkan."
  },
  {
    "id": 18,
    "judul": "Tips Merawat Bulu",
    "kategori": "Tips",
    "keterangan": "Edukasi perawatan",
    "ringkasan": "Cara menjaga bulu hewan di rumah.",
    "isi": "Perawatan di rumah melengkapi grooming berkala.\n\nTips:\n- Sisir bulu secara rutin.\n- Gunakan sampo khusus hewan.\n- Keringkan bulu sampai tuntas setelah mandi.\n- Periksa kulit saat menyisir."
  },
  {
    "id": 19,
    "judul": "Kontak dan Jam Operasional",
    "kategori": "Kontak",
    "keterangan": "Setiap hari 09.00-17.00",
    "ringkasan": "Alamat, jam layanan, dan cara menghubungi kami.",
    "isi": "Kantor pusat dan tempat layanan PT PawCeria Indonesia berada di Bandung.\n\nInformasi kontak:\n- Alamat: Jalan Contoh Satwa No. 8, Bandung, Jawa Barat.\n- Email: halo@pawceria.example.com.\n- Jam operasional: setiap hari, 09.00 sampai 17.00 WIB.\n- Informasi umum: menu Chat setelah login.\n\nAlamat dan email ini contoh fiktif untuk tugas kuliah."
  },
  {
    "id": 20,
    "judul": "Tim dan Tenaga Profesional",
    "kategori": "Perusahaan",
    "keterangan": "4 kelompok tim",
    "ringkasan": "Peran orang yang menangani hewan dan pelanggan.",
    "isi": "Setiap pekerjaan ditangani sesuai peran masing-masing.\n\nDokter hewan:\n- Memeriksa hewan dan menentukan tindakan medis.\n- Menentukan jenis dan jadwal vaksin.\n\nParamedik veteriner:\n- Membantu dokter hewan sesuai kewenangannya.\n\nGroomer dan perawat pet hotel:\n- Merawat kebersihan hewan.\n- Mengamati kondisi hewan dan melaporkan perubahan kepada pemilik.\n\nStaf toko dan layanan pelanggan:\n- Membantu pemesanan dan menyampaikan informasi umum.\n- Tidak memberikan diagnosis atau resep."
  },
  {
    "id": 21,
    "judul": "Standar Layanan dan Keselamatan Hewan",
    "kategori": "Perusahaan",
    "keterangan": "Prosedur kerja",
    "ringkasan": "Langkah menjaga keamanan dan kenyamanan hewan.",
    "isi": "Standar ini menjadi pegangan tim saat menangani hewan.\n\nSebelum layanan:\n- Data dan kondisi hewan dicatat.\n- Pemilik menyampaikan riwayat sakit, alergi, dan perilaku hewan.\n- Perkiraan biaya dijelaskan.\n\nSelama layanan:\n- Hewan ditangani dengan sabar tanpa kekerasan.\n- Alat dibersihkan sebelum dipakai untuk hewan berikutnya.\n- Layanan dihentikan bila hewan tampak sangat tertekan atau sakit.\n\nSesudah layanan:\n- Pemilik mendapat kabar tentang kondisi hewan.\n- Tindak lanjut medis ditentukan dokter hewan."
  },
  {
    "id": 22,
    "judul": "Kebijakan Privasi dan Ketentuan Layanan",
    "kategori": "Perusahaan",
    "keterangan": "Berlaku untuk website",
    "ringkasan": "Cara data dipakai dan batasan layanan website.",
    "isi": "Website PawCeria ini dibuat sebagai simulasi tugas kuliah.\n\nPrivasi data:\n- Akun, data hewan, catatan, booking, pesanan, dan chat disimpan di browser pengguna.\n- Data tersebut tidak dikirim ke server perusahaan.\n- Website tidak meminta data pembayaran.\n- Data aktivitas dapat dihapus melalui menu Pengaturan.\n- Jangan memakai password asli Anda pada website simulasi ini.\n\nKetentuan layanan:\n- Harga yang tampil adalah perkiraan dan contoh.\n- Booking dapat dibatalkan sebelum waktu jadwal.\n- Pesanan toko tidak benar-benar dikirim.\n- Catatan kesehatan dan chat bukan diagnosis dokter hewan."
  },
  {
    "id": 23,
    "judul": "Tanggung Jawab Sosial",
    "kategori": "Perusahaan",
    "keterangan": "Program edukasi",
    "ringkasan": "Kegiatan edukasi untuk pemilik hewan.",
    "isi": "Perusahaan ingin pemilik hewan memiliki bekal merawat hewan dengan baik.\n\nRencana program:\n- Membagikan tips perawatan melalui website.\n- Mengajak pemilik merawat hewan dengan penuh tanggung jawab dan tidak menelantarkannya.\n- Mendorong pemilik berkonsultasi dengan dokter hewan tentang vaksinasi dan sterilisasi.\n- Mengelola sampah kemasan dan limbah perawatan secara tertib."
  },
  {
    "id": 24,
    "judul": "Lowongan Magang Perawatan Hewan",
    "kategori": "Karier",
    "keterangan": "Contoh lowongan magang",
    "ringkasan": "Kesempatan belajar di bidang grooming dan layanan pelanggan.",
    "isi": "Posisi: peserta magang perawatan hewan. Durasi: tiga bulan di Bandung.\n\nKualifikasi:\n- Menyukai hewan dan sabar.\n- Teliti serta mau mengikuti prosedur keselamatan.\n- Dapat bekerja dalam tim.\n\nCara melamar:\n- Kirim daftar riwayat hidup ke karier@pawceria.example.com.\n- Proses lamaran tidak dipungut biaya.\n\nLowongan dan alamat email ini fiktif untuk tugas kuliah."
  },
  {
    "id": 25,
    "judul": "Kabar: Layanan Digital PawCeria",
    "kategori": "Kabar",
    "keterangan": "November 2026",
    "ringkasan": "Website kini memuat catatan kesehatan, toko, dan riwayat.",
    "isi": "PawCeria memperkenalkan fitur digital untuk membantu pemilik mengatur kebutuhan hewannya.\n\nYang dapat dilakukan:\n- Mencatat kesehatan dan berat badan hewan.\n- Memesan jadwal layanan.\n- Melihat produk di Toko.\n- Bertanya informasi umum melalui chat otomatis.\n- Melihat kembali riwayat."
  }
];
