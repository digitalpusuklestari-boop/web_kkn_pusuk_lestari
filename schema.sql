-- Skema Database PostgreSQL (Neon) untuk Portal Edukasi, Sekolah & Wisata Desa

CREATE TABLE IF NOT EXISTS jenjang_kelas (
  id SERIAL PRIMARY KEY,
  kode VARCHAR(50) UNIQUE NOT NULL,
  nama VARCHAR(100) NOT NULL,
  deskripsi TEXT NOT NULL,
  warna VARCHAR(30) NOT NULL DEFAULT 'blue',
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS materi_konten (
  id SERIAL PRIMARY KEY,
  judul VARCHAR(255) NOT NULL,
  kategori_utama VARCHAR(50) NOT NULL,
  sub_kategori VARCHAR(100) NOT NULL,
  jenjang_kode VARCHAR(50) DEFAULT 'UMUM',
  ringkasan TEXT NOT NULL,
  isi_konten TEXT NOT NULL,
  gambar_url TEXT,
  video_url TEXT,
  file_modul_url TEXT,
  file_modul_nama VARCHAR(255),
  penulis VARCHAR(100) DEFAULT 'Tim KKN & Admin Desa',
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS wisata_desa (
  id SERIAL PRIMARY KEY,
  nama_tempat VARCHAR(255) NOT NULL,
  kategori_wisata VARCHAR(100) NOT NULL,
  deskripsi TEXT NOT NULL,
  alamat TEXT NOT NULL,
  jam_buka VARCHAR(100) DEFAULT '07.00 - 17.00 WITA',
  harga_tiket VARCHAR(100) DEFAULT 'Gratis / Sukarela',
  fasilitas JSONB NOT NULL DEFAULT '[]'::jsonb,
  foto_urls JSONB NOT NULL DEFAULT '[]'::jsonb,
  video_url TEXT,
  maps_url TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS pengaturan_kesehatan (
  id SERIAL PRIMARY KEY,
  nama_fasilitas VARCHAR(255) NOT NULL,
  nama_petugas VARCHAR(150) NOT NULL,
  nomor_whatsapp VARCHAR(30) NOT NULL,
  alamat TEXT NOT NULL,
  jadwal_layanan VARCHAR(150) NOT NULL,
  maps_url TEXT NOT NULL,
  updated_at TIMESTAMP DEFAULT NOW()
);

INSERT INTO jenjang_kelas (kode, nama, deskripsi, warna) VALUES
  ('PAUD', 'PAUD / TK', 'Pengenalan huruf, berhitung ceria, mewarnai, dan pembiasaan cuci tangan serta gosok gigi anak usia dini.', 'amber'),
  ('SD', 'SD / MI', 'Modul literasi, numerasi, sains dasar, jajanan sehat, serta edukasi kesehatan gigi dan mata.', 'blue'),
  ('SMP', 'SMP / MTs', 'Literasi digital, keamanan internet, pengenalan teknologi, dan edukasi kesehatan remaja.', 'emerald')
ON CONFLICT (kode) DO NOTHING;

INSERT INTO pengaturan_kesehatan (nama_fasilitas, nama_petugas, nomor_whatsapp, alamat, jadwal_layanan, maps_url)
SELECT
  'Poskesdes & Layanan UKS Desa',
  'Bidan Desa & Pembina UKS',
  '6281234567890',
  'Samping Kantor Kepala Desa, Jalan Poros Utama',
  'Senin - Sabtu, Pukul 08.00 - 14.00 WITA',
  'https://www.google.com/maps/search/?api=1&query=Puskesmas+Desa'
WHERE NOT EXISTS (SELECT 1 FROM pengaturan_kesehatan);

INSERT INTO materi_konten (judul, kategori_utama, sub_kategori, jenjang_kode, ringkasan, isi_konten, gambar_url, penulis)
SELECT
  '6 Langkah Cuci Tangan Pakai Sabun yang Benar',
  'sekolah',
  'Kesehatan Sekolah & UKS',
  'PAUD',
  'Panduan bergambar langkah cuci tangan memakai sabun dan air mengalir untuk mencegah kuman penyakit pada anak PAUD.',
  E'Membiasakan anak mencuci tangan sejak usia dini sangat penting untuk mencegah diare dan infeksi saluran pernapasan.\n\nUrutan 6 Langkah Cuci Tangan:\n1. Basahi tangan dan gosok kedua telapak tangan dengan sabun.\n2. Usap dan gosok punggung tangan secara bergantian.\n3. Gosok sela-sela jari tangan hingga bersih.\n4. Bersihkan ujung jari secara bergantian dengan posisi saling mengunci.\n5. Gosok dan putar kedua ibu jari secara bergantian.\n6. Letakkan ujung jari ke telapak tangan kemudian gosok perlahan lalu bilas air bersih.',
  'https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=900&q=80',
  'Tim KKN & Kader Posyandu'
WHERE NOT EXISTS (SELECT 1 FROM materi_konten WHERE judul = '6 Langkah Cuci Tangan Pakai Sabun yang Benar');

INSERT INTO materi_konten (judul, kategori_utama, sub_kategori, jenjang_kode, ringkasan, isi_konten, gambar_url, penulis)
SELECT
  'Belajar Mengenal Huruf, Angka & Warna Ceria',
  'sekolah',
  'Pembelajaran Sekolah',
  'PAUD',
  'Lembar aktivitas visual untuk melatih motorik halus dan pengenalan abjad serta angka 1-10 bagi siswa PAUD/TK.',
  E'Materi pembelajaran interaktif untuk anak PAUD di desa agar belajar sambil bermain bersama guru dan orang tua di rumah.\n\nCakupan Aktivitas:\n• Mengenal huruf vokal A, I, U, E, O melalui benda di sekitar desa.\n• Menghitung buah-buahan dan hewan ternak dari 1 sampai 10.\n• Latihan mewarnai pola dasar untuk melatih fokus dan koordinasi tangan.',
  'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=80',
  'Divisi Pendidikan KKN'
WHERE NOT EXISTS (SELECT 1 FROM materi_konten WHERE judul = 'Belajar Mengenal Huruf, Angka & Warna Ceria');

INSERT INTO materi_konten (judul, kategori_utama, sub_kategori, jenjang_kode, ringkasan, isi_konten, gambar_url, penulis)
SELECT
  'Cara Menyikat Gigi Vertikal & Memilih Jajanan Sehat',
  'sekolah',
  'Kesehatan Sekolah & UKS',
  'SD',
  'Edukasi kesehatan gigi pagi dan malam serta cara mengenali jajanan sekolah yang bebas pewarna berbahaya.',
  E'Siswa Sekolah Dasar rentan mengalami gigi berlubang akibat konsumsi makanan manis berlebihan tanpa menyikat gigi dengan tepat.\n\nPoin Utama Kesehatan SD:\n• Sikat gigi minimal 2 kali sehari: pagi setelah sarapan dan malam sebelum tidur.\n• Gunakan gerakan vertikal (dari gusi ke ujung gigi) selama 2 menit.\n• Hindari jajanan dengan warna terlalu mencolok dan pilih bekal sehat dari rumah.',
  'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=900&q=80',
  'Tim UKS & KKN Desa'
WHERE NOT EXISTS (SELECT 1 FROM materi_konten WHERE judul = 'Cara Menyikat Gigi Vertikal & Memilih Jajanan Sehat');

INSERT INTO materi_konten (judul, kategori_utama, sub_kategori, jenjang_kode, ringkasan, isi_konten, gambar_url, penulis)
SELECT
  'Modul Literasi Membaca & Matematika Praktis Sehari-hari',
  'sekolah',
  'Pembelajaran Sekolah',
  'SD',
  'Rangkuman materi berhitung pecahan, satuan panjang, serta teknik membaca pemahaman cerita rakyat nusantara.',
  E'Dirancang untuk membantu siswa kelas 4–6 SD memahami konsep matematika melalui studi kasus jual beli di pasar desa dan membaca cerita rakyat.\n\nIsi Modul:\n• Latihan soal cerita operasi hitung campuran.\n• Mengenal satuan berat dan panjang dalam kehidupan sehari-hari.\n• Ringkasan pesan moral cerita rakyat lokal.',
  'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=900&q=80',
  'Relawan Mengajar KKN'
WHERE NOT EXISTS (SELECT 1 FROM materi_konten WHERE judul = 'Modul Literasi Membaca & Matematika Praktis Sehari-hari');

INSERT INTO materi_konten (judul, kategori_utama, sub_kategori, jenjang_kode, ringkasan, isi_konten, gambar_url, penulis)
SELECT
  'Pengenalan Teknologi Informasi, Internet Sehat & AI Dasar',
  'sekolah',
  'Pembelajaran Sekolah',
  'SMP',
  'Panduan bijak menggunakan media sosial, mengenali hoaks, serta memanfaatkan teknologi digital untuk belajar.',
  E'Pelajar tingkat SMP perlu dibekali kemampuan literasi digital agar mampu memanfaatkan internet sebagai sumber belajar yang positif dan aman.\n\nMateri Pokok:\n1. Cara menjaga privasi akun dan kata sandi.\n2. Membedakan informasi valid dan berita bohong (hoaks).\n3. Pemanfaatan aplikasi perkantoran dan alat bantu belajar digital secara bertanggung jawab.',
  'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80',
  'Tim Teknologi KKN'
WHERE NOT EXISTS (SELECT 1 FROM materi_konten WHERE judul = 'Pengenalan Teknologi Informasi, Internet Sehat & AI Dasar');

INSERT INTO materi_konten (judul, kategori_utama, sub_kategori, jenjang_kode, ringkasan, isi_konten, gambar_url, penulis)
SELECT
  'Gizi Seimbang Remaja & Pencegahan Anemia di Sekolah',
  'sekolah',
  'Kesehatan Sekolah & UKS',
  'SMP',
  'Panduan pola makan bergizi isi piringku dan pentingnya tablet tambah darah bagi pelajar SMP agar fokus belajar.',
  E'Masa remaja merupakan fase pertumbuhan pesat yang membutuhkan asupan zat besi, protein, dan vitamin yang cukup.\n\nLangkah Pencegahan Anemia:\n• Biasakan sarapan bergizi sebelum berangkat ke sekolah.\n• Konsumsi sayuran hijau, kacang-kacangan, telur, ikan, dan buah.\n• Minum Tablet Tambah Darah (TTD) sesuai anjuran petugas kesehatan UKS.',
  'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=900&q=80',
  'Bidan Desa & UKS SMP'
WHERE NOT EXISTS (SELECT 1 FROM materi_konten WHERE judul = 'Gizi Seimbang Remaja & Pencegahan Anemia di Sekolah');

INSERT INTO materi_konten (judul, kategori_utama, sub_kategori, jenjang_kode, ringkasan, isi_konten, gambar_url, penulis)
SELECT
  'Profil Sejarah & Potensi Alam Desa',
  'desa',
  'Profil & Sejarah',
  'UMUM',
  'Mengenal sejarah berdirinya desa, struktur wilayah dusun, adat gotong royong, serta potensi pertanian dan kehutanan.',
  E'Desa kami memiliki bentang alam perbukitan yang subur dengan udara sejuk dan masyarakat yang menjunjung tinggi nilai gotong royong.\n\nPotensi Utama Desa:\n• Perkebunan komoditas unggulan seperti kopi, aren, pisang, dan hortikultura.\n• Kearifan lokal masyarakat dalam menjaga kelestarian sumber mata air desa.\n• Pengembangan desa wisata berbasis alam dan edukasi budaya.',
  'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80',
  'Pemerintah Desa & KKN'
WHERE NOT EXISTS (SELECT 1 FROM materi_konten WHERE judul = 'Profil Sejarah & Potensi Alam Desa');

INSERT INTO materi_konten (judul, kategori_utama, sub_kategori, jenjang_kode, ringkasan, isi_konten, gambar_url, penulis)
SELECT
  'Sentra UMKM Olahan Gula Aren & Kopi Lokal Desa',
  'desa',
  'UMKM & Potensi',
  'UMUM',
  'Produk olahan rumah tangga warga desa berupa gula aren semut organik dan kopi sangrai khas pegunungan.',
  E'Kelompok usaha mikro warga desa mengolah nira aren dan biji kopi pilihan secara higienis untuk meningkatkan nilai jual produk lokal.\n\nProduk Unggulan:\n• Gula Aren Semut & Cetak Murni tanpa campuran pengawet.\n• Kopi Bubuk Robusta & Arabika sangrai tradisional.\n• Keripik hasil kebun lokal kemasan oleh-oleh wisatawan.',
  'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80',
  'Pokdarwis & UMKM Desa'
WHERE NOT EXISTS (SELECT 1 FROM materi_konten WHERE judul = 'Sentra UMKM Olahan Gula Aren & Kopi Lokal Desa');

INSERT INTO wisata_desa (nama_tempat, kategori_wisata, deskripsi, alamat, jam_buka, harga_tiket, fasilitas, foto_urls, maps_url)
SELECT
  'Puncak Panorama & Hutan Pinus Desa',
  'Wisata Alam & Edukasi',
  'Gardu pandang berlatar perbukitan hijau dan hutan pinus yang sejuk, cocok untuk wisata keluarga, berkemah, serta edukasi konservasi alam.',
  'Dusun Atas, Jalan Utama Perbukitan Desa',
  '06.30 - 18.00 WITA',
  'Rp 5.000 / Orang',
  '["Area Parkir Luas", "Gazebo Istirahat", "Mushola", "Toilet Umum", "Spot Foto"]'::jsonb,
  '["https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=80", "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1000&q=80"]'::jsonb,
  'https://www.google.com/maps/search/?api=1&query=Wisata+Hutan+Pinus'
WHERE NOT EXISTS (SELECT 1 FROM wisata_desa WHERE nama_tempat = 'Puncak Panorama & Hutan Pinus Desa');
