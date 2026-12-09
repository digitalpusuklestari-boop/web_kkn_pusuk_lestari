'use client';

import React, { useState, useEffect, useMemo } from 'react';
import {
  BookOpen,
  HeartPulse,
  MapPin,
  Search,
  ShieldCheck,
  LogOut,
  Plus,
  Trash2,
  Download,
  ExternalLink,
  Phone,
  Clock,
  Ticket,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Trees,
  Video,
  Image as ImageIcon,
  FileText,
  Database,
  X,
  CheckCircle2,
  Layers,
  Settings,
  Link as LinkIcon,
  Upload,
} from 'lucide-react';

interface JenjangKelas {
  id: number;
  kode: string;
  nama: string;
  deskripsi: string;
  warna: string;
}

interface MateriKonten {
  id: number;
  judul: string;
  kategoriUtama: 'sekolah' | 'desa';
  subKategori: string;
  jenjangKode: string;
  ringkasan: string;
  isiKonten: string;
  gambarUrl?: string | null;
  videoUrl?: string | null;
  fileModulUrl?: string | null;
  fileModulNama?: string | null;
  penulis?: string | null;
  createdAt?: string;
}

interface WisataDesa {
  id: number;
  namaTempat: string;
  kategoriWisata: string;
  deskripsi: string;
  alamat: string;
  jamBuka: string;
  hargaTiket: string;
  fasilitas: string[];
  fotoUrls: string[];
  videoUrl?: string | null;
  mapsUrl: string;
}

interface PengaturanKesehatan {
  id?: number;
  namaFasilitas: string;
  namaPetugas: string;
  nomorWhatsapp: string;
  alamat: string;
  jadwalLayanan: string;
  mapsUrl: string;
}

const INITIAL_JENJANG: JenjangKelas[] = [
  {
    id: 1,
    kode: 'PAUD',
    nama: 'PAUD / TK',
    deskripsi: 'Pengenalan huruf, berhitung ceria, dan pembiasaan cuci tangan & gosok gigi anak usia dini.',
    warna: 'amber',
  },
  {
    id: 2,
    kode: 'SD',
    nama: 'SD / MI',
    deskripsi: 'Modul literasi, numerasi, sains dasar, jajanan sehat, serta kesehatan gigi dan mata.',
    warna: 'blue',
  },
  {
    id: 3,
    kode: 'SMP',
    nama: 'SMP / MTs',
    deskripsi: 'Literasi digital, keamanan internet, pengenalan teknologi, dan edukasi kesehatan remaja.',
    warna: 'emerald',
  },
];

const INITIAL_MATERI: MateriKonten[] = [
  {
    id: 101,
    judul: '6 Langkah Cuci Tangan Pakai Sabun yang Benar',
    kategoriUtama: 'sekolah',
    subKategori: 'Kesehatan Sekolah & UKS',
    jenjangKode: 'PAUD',
    ringkasan: 'Panduan bergambar langkah cuci tangan memakai sabun dan air mengalir untuk mencegah kuman penyakit pada anak PAUD.',
    isiKonten:
      'Membiasakan anak mencuci tangan sejak usia dini sangat penting untuk mencegah diare dan infeksi saluran pernapasan.\n\nUrutan 6 Langkah Cuci Tangan:\n1. Basahi tangan dan gosok kedua telapak tangan dengan sabun.\n2. Usap dan gosok punggung tangan secara bergantian.\n3. Gosok sela-sela jari tangan hingga bersih.\n4. Bersihkan ujung jari secara bergantian dengan posisi saling mengunci.\n5. Gosok dan putar kedua ibu jari secara bergantian.\n6. Letakkan ujung jari ke telapak tangan kemudian gosok perlahan lalu bilas air bersih.',
    gambarUrl: 'https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=900&q=80',
    videoUrl: '',
    penulis: 'Tim KKN & Kader Posyandu',
  },
  {
    id: 102,
    judul: 'Belajar Mengenal Huruf, Angka & Warna Ceria',
    kategoriUtama: 'sekolah',
    subKategori: 'Pembelajaran Sekolah',
    jenjangKode: 'PAUD',
    ringkasan: 'Lembar aktivitas visual untuk melatih motorik halus dan pengenalan abjad serta angka 1-10 bagi siswa PAUD/TK.',
    isiKonten:
      'Materi pembelajaran interaktif untuk anak PAUD di desa agar belajar sambil bermain bersama guru dan orang tua di rumah.\n\nCakupan Aktivitas:\n• Mengenal huruf vokal A, I, U, E, O melalui benda di sekitar desa.\n• Menghitung buah-buahan dan hewan ternak dari 1 sampai 10.\n• Latihan mewarnai pola dasar untuk melatih fokus dan koordinasi tangan.',
    gambarUrl: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=80',
    videoUrl: '',
    penulis: 'Divisi Pendidikan KKN',
  },
  {
    id: 103,
    judul: 'Cara Menyikat Gigi Vertikal & Memilih Jajanan Sehat',
    kategoriUtama: 'sekolah',
    subKategori: 'Kesehatan Sekolah & UKS',
    jenjangKode: 'SD',
    ringkasan: 'Edukasi kesehatan gigi pagi dan malam serta cara mengenali jajanan sekolah yang bebas pewarna berbahaya.',
    isiKonten:
      'Siswa Sekolah Dasar rentan mengalami gigi berlubang akibat konsumsi makanan manis berlebihan tanpa menyikat gigi dengan tepat.\n\nPoin Utama Kesehatan SD:\n• Sikat gigi minimal 2 kali sehari: pagi setelah sarapan dan malam sebelum tidur.\n• Gunakan gerakan vertikal (dari gusi ke ujung gigi) selama 2 menit.\n• Hindari jajanan dengan warna terlalu mencolok dan pilih bekal sehat dari rumah.',
    gambarUrl: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=900&q=80',
    videoUrl: '',
    penulis: 'Tim UKS & KKN Desa',
  },
  {
    id: 104,
    judul: 'Modul Literasi Membaca & Matematika Praktis Sehari-hari',
    kategoriUtama: 'sekolah',
    subKategori: 'Pembelajaran Sekolah',
    jenjangKode: 'SD',
    ringkasan: 'Rangkuman materi berhitung pecahan, satuan panjang, serta teknik membaca pemahaman cerita rakyat nusantara.',
    isiKonten:
      'Dirancang untuk membantu siswa kelas 4–6 SD memahami konsep matematika melalui studi kasus jual beli di pasar desa dan membaca cerita rakyat.\n\nIsi Modul:\n• Latihan soal cerita operasi hitung campuran.\n• Mengenal satuan berat dan panjang dalam kehidupan sehari-hari.\n• Ringkasan pesan moral cerita rakyat lokal.',
    gambarUrl: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=900&q=80',
    videoUrl: '',
    penulis: 'Relawan Mengajar KKN',
  },
  {
    id: 105,
    judul: 'Pengenalan Teknologi Informasi, Internet Sehat & AI Dasar',
    kategoriUtama: 'sekolah',
    subKategori: 'Pembelajaran Sekolah',
    jenjangKode: 'SMP',
    ringkasan: 'Panduan bijak menggunakan media sosial, mengenali hoaks, serta memanfaatkan teknologi digital untuk belajar.',
    isiKonten:
      'Pelajar tingkat SMP perlu dibekali kemampuan literasi digital agar mampu memanfaatkan internet sebagai sumber belajar yang positif dan aman.\n\nMateri Pokok:\n1. Cara menjaga privasi akun dan kata sandi.\n2. Membedakan informasi valid dan berita bohong (hoaks).\n3. Pemanfaatan aplikasi perkantoran dan alat bantu belajar digital secara bertanggung jawab.',
    gambarUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80',
    videoUrl: '',
    penulis: 'Tim Teknologi KKN',
  },
  {
    id: 106,
    judul: 'Gizi Seimbang Remaja & Pencegahan Anemia di Sekolah',
    kategoriUtama: 'sekolah',
    subKategori: 'Kesehatan Sekolah & UKS',
    jenjangKode: 'SMP',
    ringkasan: 'Panduan pola makan bergizi isi piringku dan pentingnya tablet tambah darah bagi pelajar SMP agar fokus belajar.',
    isiKonten:
      'Masa remaja merupakan fase pertumbuhan pesat yang membutuhkan asupan zat besi, protein, dan vitamin yang cukup.\n\nLangkah Pencegahan Anemia:\n• Biasakan sarapan bergizi sebelum berangkat ke sekolah.\n• Konsumsi sayuran hijau, kacang-kacangan, telur, ikan, dan buah.\n• Minum Tablet Tambah Darah (TTD) sesuai anjuran petugas kesehatan UKS.',
    gambarUrl: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=900&q=80',
    videoUrl: '',
    penulis: 'Bidan Desa & UKS SMP',
  },
  {
    id: 201,
    judul: 'Profil Sejarah & Potensi Alam Desa',
    kategoriUtama: 'desa',
    subKategori: 'Profil & Sejarah',
    jenjangKode: 'UMUM',
    ringkasan: 'Mengenal sejarah berdirinya desa, struktur wilayah dusun, adat gotong royong, serta potensi pertanian dan kehutanan.',
    isiKonten:
      'Desa kami memiliki bentang alam perbukitan yang subur dengan udara sejuk dan masyarakat yang menjunjung tinggi nilai gotong royong.\n\nPotensi Utama Desa:\n• Perkebunan komoditas unggulan seperti kopi, aren, pisang, dan hortikultura.\n• Kearifan lokal masyarakat dalam menjaga kelestarian sumber mata air desa.\n• Pengembangan desa wisata berbasis alam dan edukasi budaya.',
    gambarUrl: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80',
    videoUrl: '',
    penulis: 'Pemerintah Desa & KKN',
  },
  {
    id: 202,
    judul: 'Sentra UMKM Olahan Gula Aren & Kopi Lokal Desa',
    kategoriUtama: 'desa',
    subKategori: 'UMKM & Potensi',
    jenjangKode: 'UMUM',
    ringkasan: 'Produk olahan rumah tangga warga desa berupa gula aren semut organik dan kopi sangrai khas pegunungan.',
    isiKonten:
      'Kelompok usaha mikro warga desa mengolah nira aren dan biji kopi pilihan secara higienis untuk meningkatkan nilai jual produk lokal.\n\nProduk Unggulan:\n• Gula Aren Semut & Cetak Murni tanpa campuran pengawet.\n• Kopi Bubuk Robusta & Arabika sangrai tradisional.\n• Keripik hasil kebun lokal kemasan oleh-oleh wisatawan.',
    gambarUrl: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80',
    videoUrl: '',
    penulis: 'Pokdarwis & UMKM Desa',
  },
];

const INITIAL_WISATA: WisataDesa[] = [
  {
    id: 301,
    namaTempat: 'Puncak Panorama & Hutan Pinus Desa',
    kategoriWisata: 'Wisata Alam & Edukasi',
    deskripsi:
      'Gardu pandang berlatar perbukitan hijau dan hutan pinus yang sejuk, cocok untuk wisata keluarga, berkemah, serta edukasi konservasi alam.',
    alamat: 'Dusun Atas, Jalan Utama Perbukitan Desa',
    jamBuka: '06.30 - 18.00 WITA',
    hargaTiket: 'Rp 5.000 / Orang',
    fasilitas: ['Area Parkir Luas', 'Gazebo Istirahat', 'Mushola', 'Toilet Umum', 'Spot Foto'],
    fotoUrls: [
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1000&q=80',
    ],
    videoUrl: '',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Wisata+Hutan+Pinus',
  },
  {
    id: 302,
    namaTempat: 'Air Terjun & Pemandian Mata Air Alami',
    kategoriWisata: 'Wisata Tirta & Alam',
    deskripsi:
      'Aliran air terjun jernih langsung dari mata air pegunungan dengan kolam alami yang aman untuk bersantai di akhir pekan.',
    alamat: 'Kawasan Lembah Hijau Desa',
    jamBuka: '07.30 - 17.00 WITA',
    hargaTiket: 'Rp 5.000 / Orang',
    fasilitas: ['Ruang Ganti', 'Warung Kuliner Warga', 'Area Parkir', 'Jalur Setapak'],
    fotoUrls: [
      'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1000&q=80',
    ],
    videoUrl: '',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Air+Terjun+Wisata+Desa',
  },
];

const INITIAL_KESEHATAN: PengaturanKesehatan = {
  namaFasilitas: 'Poskesdes & Layanan UKS Desa',
  namaPetugas: 'Bidan Desa & Pembina UKS',
  nomorWhatsapp: '6281234567890',
  alamat: 'Samping Kantor Kepala Desa, Jalan Poros Utama',
  jadwalLayanan: 'Senin - Sabtu, Pukul 08.00 - 14.00 WITA',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Puskesmas+Desa',
};

function getBadgeStyle(warna: string): string {
  switch (warna) {
    case 'amber':
      return 'bg-amber-100 text-amber-800 border-amber-200';
    case 'emerald':
      return 'bg-emerald-100 text-emerald-800 border-emerald-200';
    case 'purple':
      return 'bg-purple-100 text-purple-800 border-purple-200';
    case 'rose':
      return 'bg-rose-100 text-rose-800 border-rose-200';
    case 'indigo':
      return 'bg-indigo-100 text-indigo-800 border-indigo-200';
    default:
      return 'bg-blue-100 text-blue-800 border-blue-200';
  }
}

function getYouTubeEmbedUrl(url?: string | null): string | null {
  if (!url) return null;
  const trimmed = url.trim();
  const watchMatch = trimmed.match(/[?&]v=([^&#]+)/);
  if (watchMatch) return `https://www.youtube.com/embed/${watchMatch[1]}`;
  const shortMatch = trimmed.match(/youtu\.be\/([^?&#]+)/);
  if (shortMatch) return `https://www.youtube.com/embed/${shortMatch[1]}`;
  const shortsMatch = trimmed.match(/youtube\.com\/shorts\/([^?&#]+)/);
  if (shortsMatch) return `https://www.youtube.com/embed/${shortsMatch[1]}`;
  if (trimmed.includes('youtube.com/embed/')) return trimmed;
  return null;
}

function getGoogleMapsEmbedUrl(mapsUrl: string, fallbackQuery: string): string {
  const clean = (mapsUrl || '').trim();
  if (clean.includes('/maps/embed')) return clean;
  const coordMatch = clean.match(/(-?\d+\.\d+)\s*,\s*(-?\d+\.\d+)/);
  if (coordMatch) {
    return `https://maps.google.com/maps?q=${coordMatch[1]},${coordMatch[2]}&z=15&output=embed`;
  }
  const qMatch = clean.match(/[?&]query=([^&#]+)/) || clean.match(/[?&]q=([^&#]+)/);
  if (qMatch) {
    return `https://maps.google.com/maps?q=${qMatch[1]}&z=15&output=embed`;
  }
  return `https://maps.google.com/maps?q=${encodeURIComponent(fallbackQuery || 'Desa Wisata')}&z=14&output=embed`;
}

async function compressImage(file: File, maxWidth = 960, quality = 0.78): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;
        if (width > maxWidth) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        }
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(event.target?.result as string);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.onerror = reject;
      img.src = event.target?.result as string;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export default function PortalDesaPage() {
  const [dbConnected, setDbConnected] = useState<boolean | null>(null);
  const [loadingData, setLoadingData] = useState<boolean>(true);

  const [jenjangList, setJenjangList] = useState<JenjangKelas[]>(INITIAL_JENJANG);
  const [materiList, setMateriList] = useState<MateriKonten[]>(INITIAL_MATERI);
  const [wisataList, setWisataList] = useState<WisataDesa[]>(INITIAL_WISATA);
  const [kesehatanConfig, setKesehatanConfig] = useState<PengaturanKesehatan>(INITIAL_KESEHATAN);

  // Filter & Search States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedJenjang, setSelectedJenjang] = useState<string>('SEMUA');
  const [selectedSekolahJenis, setSelectedSekolahJenis] = useState<string>('SEMUA');
  const [selectedDesaKategori, setSelectedDesaKategori] = useState<string>('SEMUA');
  const [wisataPhotoIdx, setWisataPhotoIdx] = useState<Record<number, number>>({});

  // Detail Modals
  const [activeMateri, setActiveMateri] = useState<MateriKonten | null>(null);
  const [activeWisata, setActiveWisata] = useState<WisataDesa | null>(null);
  const [modalPhotoIdx, setModalPhotoIdx] = useState<number>(0);

  // Admin Auth States (Sesi disimpan di Cookie HttpOnly server)
  const [isAdmin, setIsAdmin] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [loginInputUser, setLoginInputUser] = useState('');
  const [loginInputPass, setLoginInputPass] = useState('');
  const [loginError, setLoginError] = useState('');
  const [showAdminPanel, setShowAdminPanel] = useState(false);
  const [adminTab, setAdminTab] = useState<'materi' | 'jenjang' | 'wisata' | 'kelola'>('materi');
  const [submitting, setSubmitting] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Form States: Materi (Mendukung Upload File maupun Input Link URL hemat Neon)
  const [mJudul, setMJudul] = useState('');
  const [mKategoriUtama, setMKategoriUtama] = useState<'sekolah' | 'desa'>('sekolah');
  const [mSubKategori, setMSubKategori] = useState('Pembelajaran Sekolah');
  const [mJenjangKode, setMJenjangKode] = useState('PAUD');
  const [mRingkasan, setMRingkasan] = useState('');
  const [mIsiKonten, setMIsiKonten] = useState('');
  const [mGambarMode, setMGambarMode] = useState<'upload' | 'url'>('upload');
  const [mGambarUrl, setMGambarUrl] = useState('');
  const [mVideoUrl, setMVideoUrl] = useState('');
  const [mModulMode, setMModulMode] = useState<'url' | 'upload'>('url');
  const [mFileModulUrl, setMFileModulUrl] = useState('');
  const [mFileModulNama, setMFileModulNama] = useState('');
  const [mPenulis, setMPenulis] = useState('Tim KKN & Admin Desa');

  // Form States: Jenjang
  const [jKode, setJKode] = useState('');
  const [jNama, setJNama] = useState('');
  const [jDeskripsi, setJDeskripsi] = useState('');
  const [jWarna, setJWarna] = useState<'amber' | 'blue' | 'emerald' | 'purple' | 'rose' | 'indigo'>('purple');

  // Form States: Wisata (Mendukung Multi-Upload + Input Link URL Foto)
  const [wNama, setWNama] = useState('');
  const [wKategori, setWKategori] = useState('Wisata Alam & Edukasi');
  const [wDeskripsi, setWDeskripsi] = useState('');
  const [wAlamat, setWAlamat] = useState('');
  const [wJamBuka, setWJamBuka] = useState('07.00 - 17.00 WITA');
  const [wTiket, setWTiket] = useState('Rp 5.000 / Orang');
  const [wFasilitasText, setWFasilitasText] = useState('Area Parkir, Mushola, Toilet, Spot Foto');
  const [wFotoUrls, setWFotoUrls] = useState<string[]>([]);
  const [wFotoLinkInput, setWFotoLinkInput] = useState('');
  const [wVideoUrl, setWVideoUrl] = useState('');
  const [wMapsUrl, setWMapsUrl] = useState('');

  // Form States: Kesehatan UKS
  const [kNamaFasilitas, setKNamaFasilitas] = useState(INITIAL_KESEHATAN.namaFasilitas);
  const [kNamaPetugas, setKNamaPetugas] = useState(INITIAL_KESEHATAN.namaPetugas);
  const [kWhatsapp, setKWhatsapp] = useState(INITIAL_KESEHATAN.nomorWhatsapp);
  const [kAlamat, setKAlamat] = useState(INITIAL_KESEHATAN.alamat);
  const [kJadwal, setKJadwal] = useState(INITIAL_KESEHATAN.jadwalLayanan);
  const [kMaps, setKMaps] = useState(INITIAL_KESEHATAN.mapsUrl);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  const fetchPortalData = async () => {
    try {
      setLoadingData(true);
      const res = await fetch('/api/portal', { credentials: 'include' });
      const data = await res.json();

      if (typeof data.isAdmin === 'boolean') {
        setIsAdmin(data.isAdmin);
      }

      if (data.connected) {
        setDbConnected(true);
        if (Array.isArray(data.jenjang) && data.jenjang.length > 0) setJenjangList(data.jenjang);
        if (Array.isArray(data.materi) && data.materi.length > 0) setMateriList(data.materi);
        if (Array.isArray(data.wisata) && data.wisata.length > 0) setWisataList(data.wisata);
        if (data.kesehatan) {
          setKesehatanConfig(data.kesehatan);
          setKNamaFasilitas(data.kesehatan.namaFasilitas);
          setKNamaPetugas(data.kesehatan.namaPetugas);
          setKWhatsapp(data.kesehatan.nomorWhatsapp);
          setKAlamat(data.kesehatan.alamat);
          setKJadwal(data.kesehatan.jadwalLayanan);
          setKMaps(data.kesehatan.mapsUrl);
        }
      } else {
        setDbConnected(false);
        const savedLocal = localStorage.getItem('portal_desa_backup_v2');
        if (savedLocal) {
          const parsed = JSON.parse(savedLocal);
          if (parsed.jenjang) setJenjangList(parsed.jenjang);
          if (parsed.materi) setMateriList(parsed.materi);
          if (parsed.wisata) setWisataList(parsed.wisata);
          if (parsed.kesehatan) {
            setKesehatanConfig(parsed.kesehatan);
            setKNamaFasilitas(parsed.kesehatan.namaFasilitas);
            setKNamaPetugas(parsed.kesehatan.namaPetugas);
            setKWhatsapp(parsed.kesehatan.nomorWhatsapp);
            setKAlamat(parsed.kesehatan.alamat);
            setKJadwal(parsed.kesehatan.jadwalLayanan);
            setKMaps(parsed.kesehatan.mapsUrl);
          }
        }
      }
    } catch {
      setDbConnected(false);
    } finally {
      setLoadingData(false);
    }
  };

  useEffect(() => {
    fetchPortalData();
  }, []);

  useEffect(() => {
    if (dbConnected === false) {
      try {
        localStorage.setItem(
          'portal_desa_backup_v2',
          JSON.stringify({
            jenjang: jenjangList,
            materi: materiList,
            wisata: wisataList,
            kesehatan: kesehatanConfig,
          })
        );
      } catch {
        // Ignore storage quota warning
      }
    }
  }, [dbConnected, jenjangList, materiList, wisataList, kesehatanConfig]);

  const activeJenjangObj = useMemo(
    () => jenjangList.find((j) => j.kode === selectedJenjang) || null,
    [jenjangList, selectedJenjang]
  );

  const filteredSekolahMateri = useMemo(() => {
    return materiList.filter((item) => {
      if (item.kategoriUtama !== 'sekolah') return false;
      if (selectedJenjang !== 'SEMUA' && item.jenjangKode !== selectedJenjang) return false;
      if (selectedSekolahJenis !== 'SEMUA' && item.subKategori !== selectedSekolahJenis) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          item.judul.toLowerCase().includes(q) ||
          item.ringkasan.toLowerCase().includes(q) ||
          item.jenjangKode.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [materiList, selectedJenjang, selectedSekolahJenis, searchQuery]);

  const filteredDesaMateri = useMemo(() => {
    return materiList.filter((item) => {
      if (item.kategoriUtama !== 'desa') return false;
      if (selectedDesaKategori !== 'SEMUA' && item.subKategori !== selectedDesaKategori) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return item.judul.toLowerCase().includes(q) || item.ringkasan.toLowerCase().includes(q);
      }
      return true;
    });
  }, [materiList, selectedDesaKategori, searchQuery]);

  const filteredWisata = useMemo(() => {
    if (!searchQuery.trim()) return wisataList;
    const q = searchQuery.toLowerCase();
    return wisataList.filter(
      (w) =>
        w.namaTempat.toLowerCase().includes(q) ||
        w.deskripsi.toLowerCase().includes(q) ||
        w.alamat.toLowerCase().includes(q)
    );
  }, [wisataList, searchQuery]);

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    try {
      const res = await fetch('/api/portal', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'login',
          username: loginInputUser,
          password: loginInputPass,
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setIsAdmin(true);
        setLoginInputUser('');
        setLoginInputPass('');
        setShowLoginModal(false);
        setShowAdminPanel(true);
        showToast('Berhasil masuk sebagai Admin (Sesi HttpOnly aktif)');
      } else {
        setLoginError(data.message || 'Username atau password salah.');
      }
    } catch {
      setLoginError('Gagal terhubung ke server autentikasi.');
    }
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/portal', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'logout' }),
      });
    } catch {
      // Ignore network error on logout
    }
    setIsAdmin(false);
    setShowAdminPanel(false);
    showToast('Sesi Admin telah diakhiri.');
  };

  const handleMateriImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const compressed = await compressImage(file);
      setMGambarUrl(compressed);
      showToast('Foto sampul berhasil dikompresi & siap diunggah.');
    } catch {
      showToast('Gagal memproses foto.');
    }
  };

  const handleMateriModulUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      showToast('Untuk file di atas 2 MB, gunakan opsi Link Google Drive agar database Neon tetap hemat.');
      return;
    }
    try {
      const dataUrl = await fileToDataUrl(file);
      setMFileModulUrl(dataUrl);
      setMFileModulNama(file.name);
      showToast(`File "${file.name}" siap diunggah.`);
    } catch {
      showToast('Gagal membaca file modul.');
    }
  };

  const handleWisataFotosUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    try {
      const compressedList = await Promise.all(files.slice(0, 6).map((f) => compressImage(f)));
      setWFotoUrls((prev) => [...prev, ...compressedList]);
      showToast(`${compressedList.length} foto wisata berhasil dikompresi & ditambahkan.`);
    } catch {
      showToast('Gagal memproses foto wisata.');
    }
  };

  const handleAddWisataFotoLink = () => {
    const clean = wFotoLinkInput.trim();
    if (!clean) return;
    setWFotoUrls((prev) => [...prev, clean]);
    setWFotoLinkInput('');
    showToast('Tautan foto wisata ditambahkan.');
  };

  const handleAddMateri = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!mJudul.trim() || !mRingkasan.trim() || !mIsiKonten.trim()) return;
    setSubmitting(true);

    const payload = {
      judul: mJudul.trim(),
      kategoriUtama: mKategoriUtama,
      subKategori: mSubKategori,
      jenjangKode: mKategoriUtama === 'sekolah' ? mJenjangKode : 'UMUM',
      ringkasan: mRingkasan.trim(),
      isiKonten: mIsiKonten.trim(),
      gambarUrl: mGambarUrl.trim() || null,
      videoUrl: mVideoUrl.trim() || null,
      fileModulUrl: mFileModulUrl.trim() || null,
      fileModulNama: mFileModulNama.trim() || (mFileModulUrl.trim() ? 'Buka Dokumen / Modul' : null),
      penulis: mPenulis.trim() || 'Tim KKN & Admin Desa',
    };

    try {
      if (dbConnected) {
        const res = await fetch('/api/portal', {
          method: 'POST',
          credentials: 'include',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: 'create_materi', payload }),
        });
        const data = await res.json();
        if (!res.ok || !data.success) throw new Error(data.message);
        setMateriList((prev) => [data.data, ...prev]);
      } else {
        setMateriList((prev) => [{ id: Date.now(), ...payload }, ...prev]);
      }
      setMJudul('');
      setMRingkasan('');
      setMIsiKonten('');
      setMGambarUrl('');
      setMVideoUrl('');
      setMFileModulUrl('');
      setMFileModulNama('');
      showToast('Konten materi berhasil dipublikasikan!');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Gagal menyimpan materi.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleAddJenjang = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!jKode.trim() || !jNama.trim()) return;
    setSubmitting(true);

    const payload = {
      kode: jKode.trim().toUpperCase().replace(/\s+/g, '_'),
      nama: jNama.trim(),
      deskripsi: jDeskripsi.trim() || `Materi pembelajaran dan kesehatan untuk jenjang ${jNama.trim()}.`,
      warna: jWarna,
    };

    try {
      if (dbConnected) {
        const res = await fetch('/api/portal', {
          method: 'POST',
          credentials: 'include',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: 'create_jenjang', payload }),
        });
        const data = await res.json();
        if (!res.ok || !data.success) throw new Error(data.message);
        setJenjangList((prev) => [...prev, data.data]);
      } else {
        if (jenjangList.some((j) => j.kode === payload.kode)) {
          throw new Error('Kode jenjang sudah ada.');
        }
        setJenjangList((prev) => [...prev, { id: Date.now(), ...payload }]);
      }
      setJKode('');
      setJNama('');
      setJDeskripsi('');
      showToast(`Jenjang ${payload.nama} berhasil ditambahkan!`);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Gagal menambah jenjang.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleAddWisata = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!wNama.trim() || !wDeskripsi.trim() || !wMapsUrl.trim()) return;
    setSubmitting(true);

    const payload = {
      namaTempat: wNama.trim(),
      kategoriWisata: wKategori.trim(),
      deskripsi: wDeskripsi.trim(),
      alamat: wAlamat.trim() || 'Wilayah Desa',
      jamBuka: wJamBuka.trim() || '07.00 - 17.00 WITA',
      hargaTiket: wTiket.trim() || 'Gratis / Sukarela',
      fasilitas: wFasilitasText
        .split(',')
        .map((f) => f.trim())
        .filter(Boolean),
      fotoUrls:
        wFotoUrls.length > 0
          ? wFotoUrls
          : ['https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=80'],
      videoUrl: wVideoUrl.trim() || null,
      mapsUrl: wMapsUrl.trim(),
    };

    try {
      if (dbConnected) {
        const res = await fetch('/api/portal', {
          method: 'POST',
          credentials: 'include',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: 'create_wisata', payload }),
        });
        const data = await res.json();
        if (!res.ok || !data.success) throw new Error(data.message);
        setWisataList((prev) => [data.data, ...prev]);
      } else {
        setWisataList((prev) => [{ id: Date.now(), ...payload }, ...prev]);
      }
      setWNama('');
      setWDeskripsi('');
      setWAlamat('');
      setWFotoUrls([]);
      setWFotoLinkInput('');
      setWVideoUrl('');
      setWMapsUrl('');
      showToast('Destinasi wisata & rute Maps berhasil ditambahkan!');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Gagal menambah destinasi wisata.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleSaveKesehatan = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const payload: PengaturanKesehatan = {
      namaFasilitas: kNamaFasilitas.trim(),
      namaPetugas: kNamaPetugas.trim(),
      nomorWhatsapp: kWhatsapp.replace(/[^0-9]/g, ''),
      alamat: kAlamat.trim(),
      jadwalLayanan: kJadwal.trim(),
      mapsUrl: kMaps.trim(),
    };

    try {
      if (dbConnected) {
        const res = await fetch('/api/portal', {
          method: 'POST',
          credentials: 'include',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: 'update_kesehatan', payload }),
        });
        const data = await res.json();
        if (!res.ok || !data.success) throw new Error(data.message);
        setKesehatanConfig(data.data);
      } else {
        setKesehatanConfig(payload);
      }
      showToast('Pengaturan layanan kesehatan & UKS berhasil diperbarui!');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Gagal memperbarui layanan kesehatan.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteItem = async (type: 'jenjang' | 'materi' | 'wisata', id: number) => {
    if (!window.confirm('Yakin ingin menghapus data ini?')) return;
    try {
      if (dbConnected) {
        const res = await fetch(`/api/portal?type=${type}&id=${id}`, {
          method: 'DELETE',
          credentials: 'include',
        });
        const data = await res.json();
        if (!res.ok || !data.success) throw new Error(data.message);
      }
      if (type === 'jenjang') {
        setJenjangList((prev) => prev.filter((item) => item.id !== id));
      } else if (type === 'materi') {
        setMateriList((prev) => prev.filter((item) => item.id !== id));
      } else if (type === 'wisata') {
        setWisataList((prev) => prev.filter((item) => item.id !== id));
      }
      showToast('Data berhasil dihapus.');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Gagal menghapus data.');
    }
  };

  const nextWisataPhoto = (id: number, total: number) => {
    setWisataPhotoIdx((prev) => ({
      ...prev,
      [id]: ((prev[id] || 0) + 1) % total,
    }));
  };

  const prevWisataPhoto = (id: number, total: number) => {
    setWisataPhotoIdx((prev) => ({
      ...prev,
      [id]: ((prev[id] || 0) - 1 + total) % total,
    }));
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-xl border border-slate-700 text-sm font-medium">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Navbar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold shadow-sm">
              <Trees className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-bold text-slate-900 text-base sm:text-lg leading-tight">
                Portal Edukasi & Wisata Desa
              </h1>
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <Database className="w-3 h-3" />
                <span>
                  {loadingData
                    ? 'Memeriksa database...'
                    : dbConnected
                    ? 'Database Neon PostgreSQL Aktif'
                    : 'Mode Lokal (Siap Dihubungkan ke Neon)'}
                </span>
              </div>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <a href="#pojok-sekolah" className="hover:text-emerald-600 transition">
              Sekolah & UKS
            </a>
            <a href="#info-desa" className="hover:text-emerald-600 transition">
              Informasi Desa
            </a>
            <a href="#wisata-desa" className="hover:text-emerald-600 transition">
              Destinasi Wisata
            </a>
          </nav>

          <div className="flex items-center gap-2">
            {!isAdmin ? (
              <button
                onClick={() => {
                  setLoginError('');
                  setShowLoginModal(true);
                }}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold transition shadow-sm"
              >
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Login Admin</span>
              </button>
            ) : (
              <>
                <button
                  onClick={() => setShowAdminPanel((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-semibold transition shadow-sm"
                >
                  <Plus className="w-4 h-4" />
                  <span>{showAdminPanel ? 'Tutup Dasbor' : 'Dasbor Admin'}</span>
                </button>
                <button
                  onClick={handleLogout}
                  title="Keluar Admin"
                  className="p-2 rounded-xl border border-slate-200 hover:bg-rose-50 hover:text-rose-600 text-slate-600 transition"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Admin Dashboard Panel */}
      {isAdmin && showAdminPanel && (
        <section className="bg-slate-900 text-slate-100 border-b border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-400 bg-emerald-950/80 border border-emerald-800 px-2.5 py-1 rounded-full mb-2">
                  <ShieldCheck className="w-3.5 h-3.5" /> Sesi Admin Terproteksi (HttpOnly Cookie)
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-white">
                  Dasbor Upload & Manajemen Konten
                </h2>
              </div>
              <button
                onClick={() => setShowAdminPanel(false)}
                className="self-start sm:self-auto inline-flex items-center gap-1.5 text-xs text-slate-300 hover:text-white bg-slate-800 px-3 py-2 rounded-lg"
              >
                <X className="w-4 h-4" /> Sembunyikan Dasbor
              </button>
            </div>

            {/* Admin Navigation Tabs */}
            <div className="flex flex-wrap gap-2 mb-6 border-b border-slate-800 pb-4">
              <button
                onClick={() => setAdminTab('materi')}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition ${
                  adminTab === 'materi'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                <BookOpen className="w-4 h-4" /> 1. Upload Materi Sekolah / UKS / Desa
              </button>
              <button
                onClick={() => setAdminTab('jenjang')}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition ${
                  adminTab === 'jenjang'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                <Layers className="w-4 h-4" /> 2. Tambah Jenjang / Kelas
              </button>
              <button
                onClick={() => setAdminTab('wisata')}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition ${
                  adminTab === 'wisata'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                <MapPin className="w-4 h-4" /> 3. Upload Wisata & Rute Maps
              </button>
              <button
                onClick={() => setAdminTab('kelola')}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition ${
                  adminTab === 'kelola'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                <Settings className="w-4 h-4" /> 4. Kelola Data & Pengaturan UKS
              </button>
            </div>

            {/* TAB 1: UPLOAD MATERI */}
            {adminTab === 'materi' && (
              <form onSubmit={handleAddMateri} className="bg-slate-800/80 border border-slate-700 rounded-2xl p-6 space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Bagian Website Tujuan
                    </label>
                    <select
                      value={mKategoriUtama}
                      onChange={(e) => {
                        const val = e.target.value as 'sekolah' | 'desa';
                        setMKategoriUtama(val);
                        setMSubKategori(val === 'sekolah' ? 'Pembelajaran Sekolah' : 'Profil & Sejarah');
                      }}
                      className="w-full rounded-xl bg-slate-900 border border-slate-700 px-3.5 py-2.5 text-sm text-white"
                    >
                      <option value="sekolah">Pojok Sekolah & Kesehatan UKS</option>
                      <option value="desa">Informasi & Potensi Desa</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Kategori Materi
                    </label>
                    {mKategoriUtama === 'sekolah' ? (
                      <select
                        value={mSubKategori}
                        onChange={(e) => setMSubKategori(e.target.value)}
                        className="w-full rounded-xl bg-slate-900 border border-slate-700 px-3.5 py-2.5 text-sm text-white"
                      >
                        <option value="Pembelajaran Sekolah">Pembelajaran Sekolah</option>
                        <option value="Kesehatan Sekolah & UKS">Kesehatan Sekolah & UKS</option>
                      </select>
                    ) : (
                      <select
                        value={mSubKategori}
                        onChange={(e) => setMSubKategori(e.target.value)}
                        className="w-full rounded-xl bg-slate-900 border border-slate-700 px-3.5 py-2.5 text-sm text-white"
                      >
                        <option value="Profil & Sejarah">Profil & Sejarah Desa</option>
                        <option value="UMKM & Potensi">UMKM & Potensi Lokal</option>
                        <option value="Lingkungan & Pertanian">Lingkungan & Pertanian</option>
                      </select>
                    )}
                  </div>

                  {mKategoriUtama === 'sekolah' && (
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                        Jenjang / Kelas Pendidikan
                      </label>
                      <select
                        value={mJenjangKode}
                        onChange={(e) => setMJenjangKode(e.target.value)}
                        className="w-full rounded-xl bg-slate-900 border border-slate-700 px-3.5 py-2.5 text-sm text-white"
                      >
                        {jenjangList.map((j) => (
                          <option key={j.kode} value={j.kode}>
                            {j.nama} ({j.kode})
                          </option>
                        ))}
                      </select>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Judul Materi / Artikel *
                    </label>
                    <input
                      type="text"
                      required
                      value={mJudul}
                      onChange={(e) => setMJudul(e.target.value)}
                      placeholder="Contoh: Modul Berhitung Cepat Kelas 3 SD"
                      className="w-full rounded-xl bg-slate-900 border border-slate-700 px-3.5 py-2.5 text-sm text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Nama Penulis / Penyusun
                    </label>
                    <input
                      type="text"
                      value={mPenulis}
                      onChange={(e) => setMPenulis(e.target.value)}
                      placeholder="Tim KKN & Admin Desa"
                      className="w-full rounded-xl bg-slate-900 border border-slate-700 px-3.5 py-2.5 text-sm text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Ringkasan Singkat (Tampil di Kartu) *
                  </label>
                  <input
                    type="text"
                    required
                    value={mRingkasan}
                    onChange={(e) => setMRingkasan(e.target.value)}
                    placeholder="Penjelasan singkat 1-2 kalimat tentang isi materi..."
                    className="w-full rounded-xl bg-slate-900 border border-slate-700 px-3.5 py-2.5 text-sm text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Isi Lengkap Materi / Penjelasan *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={mIsiKonten}
                    onChange={(e) => setMIsiKonten(e.target.value)}
                    placeholder="Tuliskan materi pelajaran, langkah kesehatan UKS, atau informasi desa secara lengkap..."
                    className="w-full rounded-xl bg-slate-900 border border-slate-700 px-3.5 py-2.5 text-sm text-white"
                  />
                </div>

                {/* Media & Modul Inputs (Opsi Upload maupun Link URL hemat database) */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 border-t border-slate-700">
                  <div className="bg-slate-900/70 p-3.5 rounded-xl border border-slate-700 space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-semibold text-slate-300">
                        Foto / Poster Edukasi
                      </label>
                      <div className="flex gap-1 text-[11px]">
                        <button
                          type="button"
                          onClick={() => setMGambarMode('upload')}
                          className={`px-2 py-0.5 rounded ${
                            mGambarMode === 'upload' ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-slate-400'
                          }`}
                        >
                          Upload
                        </button>
                        <button
                          type="button"
                          onClick={() => setMGambarMode('url')}
                          className={`px-2 py-0.5 rounded ${
                            mGambarMode === 'url' ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-slate-400'
                          }`}
                        >
                          Link URL
                        </button>
                      </div>
                    </div>
                    {mGambarMode === 'upload' ? (
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleMateriImageUpload}
                        className="w-full text-xs text-slate-300 file:mr-2 file:py-1.5 file:px-2.5 file:rounded-lg file:border-0 file:bg-emerald-600 file:text-white file:font-semibold"
                      />
                    ) : (
                      <input
                        type="url"
                        value={mGambarUrl}
                        onChange={(e) => setMGambarUrl(e.target.value)}
                        placeholder="https://... (Link Gambar)"
                        className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-1.5 text-xs text-white"
                      />
                    )}
                    {mGambarUrl && (
                      <p className="text-[11px] text-emerald-400 truncate">Foto sampul siap digunakan.</p>
                    )}
                  </div>

                  <div className="bg-slate-900/70 p-3.5 rounded-xl border border-slate-700 space-y-2">
                    <label className="block text-xs font-semibold text-slate-300">
                      Link Video (YouTube / MP4)
                    </label>
                    <input
                      type="url"
                      value={mVideoUrl}
                      onChange={(e) => setMVideoUrl(e.target.value)}
                      placeholder="https://www.youtube.com/watch?v=..."
                      className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2 text-xs text-white"
                    />
                    <p className="text-[11px] text-slate-400">
                      Gunakan tautan YouTube agar database Neon tetap ringan.
                    </p>
                  </div>

                  <div className="bg-slate-900/70 p-3.5 rounded-xl border border-slate-700 space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-semibold text-slate-300">
                        Modul PDF / Google Drive
                      </label>
                      <div className="flex gap-1 text-[11px]">
                        <button
                          type="button"
                          onClick={() => setMModulMode('url')}
                          className={`px-2 py-0.5 rounded ${
                            mModulMode === 'url' ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-400'
                          }`}
                        >
                          Link Drive
                        </button>
                        <button
                          type="button"
                          onClick={() => setMModulMode('upload')}
                          className={`px-2 py-0.5 rounded ${
                            mModulMode === 'upload' ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-400'
                          }`}
                        >
                          Upload
                        </button>
                      </div>
                    </div>
                    {mModulMode === 'url' ? (
                      <div className="space-y-1.5">
                        <input
                          type="url"
                          value={mFileModulUrl}
                          onChange={(e) => setMFileModulUrl(e.target.value)}
                          placeholder="https://drive.google.com/file/d/..."
                          className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-1.5 text-xs text-white"
                        />
                        <input
                          type="text"
                          value={mFileModulNama}
                          onChange={(e) => setMFileModulNama(e.target.value)}
                          placeholder="Label tombol (misal: Modul IPA SD.pdf)"
                          className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-1.5 text-xs text-white"
                        />
                      </div>
                    ) : (
                      <input
                        type="file"
                        accept=".pdf,.doc,.docx,image/*"
                        onChange={handleMateriModulUpload}
                        className="w-full text-xs text-slate-300 file:mr-2 file:py-1.5 file:px-2.5 file:rounded-lg file:border-0 file:bg-blue-600 file:text-white file:font-semibold"
                      />
                    )}
                    {mFileModulNama && mModulMode === 'upload' && (
                      <p className="text-[11px] text-blue-400 truncate">File: {mFileModulNama}</p>
                    )}
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-semibold text-sm transition"
                  >
                    <Plus className="w-4 h-4" />
                    <span>{submitting ? 'Menyimpan...' : 'Publikasikan Materi Sekarang'}</span>
                  </button>
                </div>
              </form>
            )}

            {/* TAB 2: KELOLA JENJANG / KELAS */}
            {adminTab === 'jenjang' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <form onSubmit={handleAddJenjang} className="bg-slate-800/80 border border-slate-700 rounded-2xl p-6 space-y-4">
                  <h3 className="font-bold text-lg text-white">Tambah Jenjang / Kelas Baru</h3>
                  <p className="text-xs text-slate-400">
                    Tambahkan kategori khusus seperti SMA, SMK, Madrasah, atau Paket Belajar agar materi terpisah rapi sesuai jenjang siswa.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                        Kode Singkat *
                      </label>
                      <input
                        type="text"
                        required
                        value={jKode}
                        onChange={(e) => setJKode(e.target.value)}
                        placeholder="Contoh: SMA atau SMK"
                        className="w-full rounded-xl bg-slate-900 border border-slate-700 px-3.5 py-2.5 text-sm text-white uppercase"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                        Nama Jenjang Lengkap *
                      </label>
                      <input
                        type="text"
                        required
                        value={jNama}
                        onChange={(e) => setJNama(e.target.value)}
                        placeholder="Contoh: SMA / MA Sederajat"
                        className="w-full rounded-xl bg-slate-900 border border-slate-700 px-3.5 py-2.5 text-sm text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Warna Label Jenjang
                    </label>
                    <select
                      value={jWarna}
                      onChange={(e) =>
                        setJWarna(e.target.value as 'amber' | 'blue' | 'emerald' | 'purple' | 'rose' | 'indigo')
                      }
                      className="w-full rounded-xl bg-slate-900 border border-slate-700 px-3.5 py-2.5 text-sm text-white"
                    >
                      <option value="purple">Ungu (Purple)</option>
                      <option value="rose">Merah Muda (Rose)</option>
                      <option value="indigo">Biru Tua (Indigo)</option>
                      <option value="amber">Kuning Emas (Amber)</option>
                      <option value="blue">Biru (Blue)</option>
                      <option value="emerald">Hijau (Emerald)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Keterangan / Fokus Pembelajaran
                    </label>
                    <textarea
                      rows={2}
                      value={jDeskripsi}
                      onChange={(e) => setJDeskripsi(e.target.value)}
                      placeholder="Contoh: Modul persiapan kuliah, kewirausahaan, dan kesehatan reproduksi remaja."
                      className="w-full rounded-xl bg-slate-900 border border-slate-700 px-3.5 py-2.5 text-sm text-white"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm transition"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Simpan Jenjang Baru</span>
                  </button>
                </form>

                <div className="bg-slate-800/80 border border-slate-700 rounded-2xl p-6">
                  <h3 className="font-bold text-lg text-white mb-4">Daftar Jenjang Terdaftar</h3>
                  <div className="space-y-3">
                    {jenjangList.map((j) => (
                      <div
                        key={j.id}
                        className="flex items-start justify-between gap-3 p-3.5 rounded-xl bg-slate-900 border border-slate-700"
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${getBadgeStyle(j.warna)}`}>
                              {j.kode}
                            </span>
                            <span className="font-semibold text-white text-sm">{j.nama}</span>
                          </div>
                          <p className="text-xs text-slate-400 mt-1">{j.deskripsi}</p>
                        </div>
                        <button
                          onClick={() => handleDeleteItem('jenjang', j.id)}
                          className="p-2 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-800"
                          title="Hapus Jenjang"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: UPLOAD WISATA */}
            {adminTab === 'wisata' && (
              <form onSubmit={handleAddWisata} className="bg-slate-800/80 border border-slate-700 rounded-2xl p-6 space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Nama Destinasi Wisata *
                    </label>
                    <input
                      type="text"
                      required
                      value={wNama}
                      onChange={(e) => setWNama(e.target.value)}
                      placeholder="Contoh: Bukit Sunset & Kebun Kopi Desa"
                      className="w-full rounded-xl bg-slate-900 border border-slate-700 px-3.5 py-2.5 text-sm text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Kategori Wisata
                    </label>
                    <input
                      type="text"
                      value={wKategori}
                      onChange={(e) => setWKategori(e.target.value)}
                      placeholder="Wisata Alam / Edukasi / Kuliner / Budaya"
                      className="w-full rounded-xl bg-slate-900 border border-slate-700 px-3.5 py-2.5 text-sm text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Deskripsi & Daya Tarik Wisata *
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={wDeskripsi}
                    onChange={(e) => setWDeskripsi(e.target.value)}
                    placeholder="Ceritakan keindahan lokasi, aktivitas yang bisa dilakukan pengunjung, dll..."
                    className="w-full rounded-xl bg-slate-900 border border-slate-700 px-3.5 py-2.5 text-sm text-white"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Alamat / Dusun Lokasi *
                    </label>
                    <input
                      type="text"
                      required
                      value={wAlamat}
                      onChange={(e) => setWAlamat(e.target.value)}
                      placeholder="Dusun Utara, Desa..."
                      className="w-full rounded-xl bg-slate-900 border border-slate-700 px-3.5 py-2.5 text-sm text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Jam Operasional
                    </label>
                    <input
                      type="text"
                      value={wJamBuka}
                      onChange={(e) => setWJamBuka(e.target.value)}
                      className="w-full rounded-xl bg-slate-900 border border-slate-700 px-3.5 py-2.5 text-sm text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Harga Tiket / Retribusi
                    </label>
                    <input
                      type="text"
                      value={wTiket}
                      onChange={(e) => setWTiket(e.target.value)}
                      className="w-full rounded-xl bg-slate-900 border border-slate-700 px-3.5 py-2.5 text-sm text-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Link Rute Google Maps (URL atau Titik Koordinat) *
                    </label>
                    <input
                      type="text"
                      required
                      value={wMapsUrl}
                      onChange={(e) => setWMapsUrl(e.target.value)}
                      placeholder="Tempel link Share Google Maps (https://maps.app.goo.gl/... atau -8.5123, 116.1234)"
                      className="w-full rounded-xl bg-slate-900 border border-slate-700 px-3.5 py-2.5 text-sm text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Tautan Video Wisata (YouTube / MP4)
                    </label>
                    <input
                      type="url"
                      value={wVideoUrl}
                      onChange={(e) => setWVideoUrl(e.target.value)}
                      placeholder="https://www.youtube.com/watch?v=..."
                      className="w-full rounded-xl bg-slate-900 border border-slate-700 px-3.5 py-2.5 text-sm text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Fasilitas Tersedia (Pisahkan dengan koma)
                  </label>
                  <input
                    type="text"
                    value={wFasilitasText}
                    onChange={(e) => setWFasilitasText(e.target.value)}
                    className="w-full rounded-xl bg-slate-900 border border-slate-700 px-3.5 py-2.5 text-sm text-white"
                  />
                </div>

                {/* Galeri Foto Wisata: Upload File & Link URL */}
                <div className="bg-slate-900/70 p-4 rounded-xl border border-slate-700 space-y-3">
                  <label className="block text-xs font-semibold text-slate-300">
                    Galeri Foto Wisata ({wFotoUrls.length} foto terpilih — bisa upload file atau tempel link URL)
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div>
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handleWisataFotosUpload}
                        className="w-full text-xs text-slate-300 file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:bg-emerald-600 file:text-white file:font-semibold"
                      />
                    </div>
                    <div className="flex gap-2">
                      <input
                        type="url"
                        value={wFotoLinkInput}
                        onChange={(e) => setWFotoLinkInput(e.target.value)}
                        placeholder="Atau tempel link URL foto (https://...)"
                        className="flex-1 rounded-lg bg-slate-950 border border-slate-700 px-3 py-1.5 text-xs text-white"
                      />
                      <button
                        type="button"
                        onClick={handleAddWisataFotoLink}
                        className="px-3 py-1.5 rounded-lg bg-slate-700 hover:bg-slate-600 text-xs font-semibold text-white shrink-0"
                      >
                        + Link
                      </button>
                    </div>
                  </div>

                  {wFotoUrls.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-1">
                      {wFotoUrls.map((url, i) => (
                        <div key={i} className="relative w-16 h-12 rounded-lg overflow-hidden border border-slate-600">
                          <img src={url} alt="" className="w-full h-full object-cover" />
                          <button
                            type="button"
                            onClick={() => setWFotoUrls((prev) => prev.filter((_, idx) => idx !== i))}
                            className="absolute top-0.5 right-0.5 bg-black/75 text-white rounded-full p-0.5"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm transition"
                >
                  <MapPin className="w-4 h-4" />
                  <span>{submitting ? 'Menyimpan...' : 'Publikasikan Destinasi Wisata'}</span>
                </button>
              </form>
            )}

            {/* TAB 4: KELOLA DATA & PENGATURAN UKS */}
            {adminTab === 'kelola' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <form onSubmit={handleSaveKesehatan} className="bg-slate-800/80 border border-slate-700 rounded-2xl p-6 space-y-4">
                  <h3 className="font-bold text-lg text-white">Pengaturan Layanan Kesehatan & UKS Desa</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">
                        Nama Poskesdes / Puskesmas
                      </label>
                      <input
                        type="text"
                        required
                        value={kNamaFasilitas}
                        onChange={(e) => setKNamaFasilitas(e.target.value)}
                        className="w-full rounded-xl bg-slate-900 border border-slate-700 px-3 py-2 text-sm text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">
                        Nama Bidan / Koordinator UKS
                      </label>
                      <input
                        type="text"
                        required
                        value={kNamaPetugas}
                        onChange={(e) => setKNamaPetugas(e.target.value)}
                        className="w-full rounded-xl bg-slate-900 border border-slate-700 px-3 py-2 text-sm text-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">
                        Nomor WhatsApp (Awali 62)
                      </label>
                      <input
                        type="text"
                        required
                        value={kWhatsapp}
                        onChange={(e) => setKWhatsapp(e.target.value)}
                        placeholder="6281234567890"
                        className="w-full rounded-xl bg-slate-900 border border-slate-700 px-3 py-2 text-sm text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">
                        Jadwal Layanan
                      </label>
                      <input
                        type="text"
                        required
                        value={kJadwal}
                        onChange={(e) => setKJadwal(e.target.value)}
                        className="w-full rounded-xl bg-slate-900 border border-slate-700 px-3 py-2 text-sm text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Alamat Fasilitas Kesehatan
                    </label>
                    <input
                      type="text"
                      required
                      value={kAlamat}
                      onChange={(e) => setKAlamat(e.target.value)}
                      className="w-full rounded-xl bg-slate-900 border border-slate-700 px-3 py-2 text-sm text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Link Rute Google Maps Kesehatan
                    </label>
                    <input
                      type="text"
                      required
                      value={kMaps}
                      onChange={(e) => setKMaps(e.target.value)}
                      className="w-full rounded-xl bg-slate-900 border border-slate-700 px-3 py-2 text-sm text-white"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm transition"
                  >
                    Simpan Pengaturan UKS
                  </button>
                </form>

                <div className="bg-slate-800/80 border border-slate-700 rounded-2xl p-6 space-y-4 max-h-[520px] overflow-y-auto">
                  <h3 className="font-bold text-lg text-white">Kelola & Hapus Konten Terpublikasi</h3>
                  <div className="space-y-2.5">
                    <p className="text-xs font-semibold uppercase text-slate-400">Materi & Info Desa ({materiList.length})</p>
                    {materiList.map((m) => (
                      <div
                        key={m.id}
                        className="flex items-center justify-between gap-3 p-3 rounded-xl bg-slate-900 border border-slate-700"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-white truncate">{m.judul}</p>
                          <p className="text-xs text-slate-400">
                            {m.subKategori} • {m.jenjangKode}
                          </p>
                        </div>
                        <button
                          onClick={() => handleDeleteItem('materi', m.id)}
                          className="p-2 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-800 shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-2.5 pt-3 border-t border-slate-700">
                    <p className="text-xs font-semibold uppercase text-slate-400">Destinasi Wisata ({wisataList.length})</p>
                    {wisataList.map((w) => (
                      <div
                        key={w.id}
                        className="flex items-center justify-between gap-3 p-3 rounded-xl bg-slate-900 border border-slate-700"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-white truncate">{w.namaTempat}</p>
                          <p className="text-xs text-slate-400">{w.alamat}</p>
                        </div>
                        <button
                          onClick={() => handleDeleteItem('wisata', w.id)}
                          className="p-2 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-800 shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-emerald-800 via-emerald-700 to-teal-800 text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-emerald-100 text-xs font-semibold mb-4">
              <GraduationCap className="w-4 h-4" /> Sistem Informasi Edukasi, Sekolah & Wisata Desa
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight mb-4">
              Belajar Bersama, Sehat di Sekolah & Jelajahi Pesona Desa
            </h2>
            <p className="text-emerald-100 text-base sm:text-lg leading-relaxed mb-8">
              Akses materi pelajaran per jenjang (PAUD, SD, SMP, hingga SMA/SMK), panduan kesehatan UKS sekolah, profil potensi desa, serta galeri wisata lengkap dengan rute Google Maps.
            </p>

            {/* Search Bar */}
            <div className="relative max-w-xl">
              <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari materi PAUD/SD/SMP, kesehatan UKS, UMKM, atau wisata..."
                className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-white text-slate-900 placeholder:text-slate-400 shadow-lg focus:outline-none focus:ring-2 focus:ring-emerald-300 text-sm sm:text-base"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-20">
        {/* SECTION 1: POJOK PEMBELAJARAN & KESEHATAN SEKOLAH PER JENJANG */}
        <section id="pojok-sekolah" className="scroll-mt-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <div className="inline-flex items-center gap-2 text-emerald-700 font-bold text-xs uppercase tracking-wider mb-1">
                <BookOpen className="w-4 h-4" /> Pojok Pendidikan & UKS Sekolah
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                Materi Pembelajaran & Kesehatan Per Jenjang Kelas
              </h3>
            </div>
          </div>

          {/* Filter Jenjang Dinamis */}
          <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-sm mb-8 space-y-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5">
                1. Pilih Jenjang / Kelas Pendidikan:
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setSelectedJenjang('SEMUA')}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition border ${
                    selectedJenjang === 'SEMUA'
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  Semua Jenjang
                </button>
                {jenjangList.map((j) => (
                  <button
                    key={j.kode}
                    onClick={() => setSelectedJenjang(j.kode)}
                    className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition border ${
                      selectedJenjang === j.kode
                        ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-emerald-300'
                    }`}
                  >
                    {j.nama}
                  </button>
                ))}
              </div>
            </div>

            {activeJenjangObj && (
              <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs sm:text-sm">
                <strong>Fokus Jenjang {activeJenjangObj.nama}:</strong> {activeJenjangObj.deskripsi}
              </div>
            )}

            <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 mr-2">
                2. Jenis Materi:
              </span>
              {['SEMUA', 'Pembelajaran Sekolah', 'Kesehatan Sekolah & UKS'].map((jenis) => (
                <button
                  key={jenis}
                  onClick={() => setSelectedSekolahJenis(jenis)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition ${
                    selectedSekolahJenis === jenis
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {jenis === 'SEMUA' ? 'Semua Kategori' : jenis}
                </button>
              ))}
            </div>
          </div>

          {/* Grid Kartu Materi Sekolah */}
          {filteredSekolahMateri.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-slate-300">
              <p className="text-slate-500 text-sm">
                Belum ada materi untuk filter jenjang ini. Admin dapat menambahkannya melalui Dasbor Admin.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredSekolahMateri.map((item) => {
                const jenjangMeta = jenjangList.find((j) => j.kode === item.jenjangKode);
                const isHealth = item.subKategori.toLowerCase().includes('kesehatan');
                const isExternalModul = item.fileModulUrl?.startsWith('http');
                return (
                  <article
                    key={item.id}
                    className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition flex flex-col"
                  >
                    <div className="relative h-48 bg-slate-100">
                      <img
                        src={
                          item.gambarUrl ||
                          'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=80'
                        }
                        alt={item.judul}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                        <span
                          className={`text-xs font-extrabold px-2.5 py-1 rounded-lg border shadow-sm ${getBadgeStyle(
                            jenjangMeta?.warna || 'blue'
                          )}`}
                        >
                          {item.jenjangKode}
                        </span>
                        <span
                          className={`text-xs font-semibold px-2.5 py-1 rounded-lg shadow-sm ${
                            isHealth ? 'bg-rose-600 text-white' : 'bg-blue-600 text-white'
                          }`}
                        >
                          {isHealth ? 'Kesehatan UKS' : 'Pembelajaran'}
                        </span>
                      </div>
                    </div>

                    <div className="p-5 flex-1 flex flex-col">
                      <h4 className="font-bold text-slate-900 text-lg leading-snug mb-2">
                        {item.judul}
                      </h4>
                      <p className="text-slate-600 text-sm line-clamp-3 mb-4 flex-1">
                        {item.ringkasan}
                      </p>

                      <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-slate-100">
                        <button
                          onClick={() => setActiveMateri(item)}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition"
                        >
                          {item.videoUrl ? <Video className="w-3.5 h-3.5 text-emerald-400" /> : <FileText className="w-3.5 h-3.5" />}
                          <span>Baca & Tonton</span>
                        </button>

                        {item.fileModulUrl && (
                          <a
                            href={item.fileModulUrl}
                            target={isExternalModul ? '_blank' : undefined}
                            rel={isExternalModul ? 'noopener noreferrer' : undefined}
                            download={!isExternalModul ? item.fileModulNama || `${item.judul}.pdf` : undefined}
                            className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 text-xs font-semibold transition"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>Modul</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* Panel Rujukan Kesehatan Sekolah (UKS & Bidan Desa) */}
          <div className="mt-10 bg-gradient-to-r from-rose-50 to-amber-50 border border-rose-200 rounded-3xl p-6 sm:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-7 space-y-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-100 text-rose-700 text-xs font-bold">
                  <HeartPulse className="w-4 h-4" /> Layanan Rujukan UKS & Kesehatan Desa
                </div>
                <h4 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                  {kesehatanConfig.namaFasilitas}
                </h4>
                <p className="text-sm text-slate-600">
                  Kontak cepat bagi guru, pengelola UKS sekolah, dan orang tua apabila membutuhkan konsultasi gizi, imunisasi, atau pertolongan pertama.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs sm:text-sm text-slate-700">
                  <div className="bg-white/80 p-3 rounded-xl border border-rose-100">
                    <span className="block text-slate-400 text-xs">Petugas / Penanggung Jawab</span>
                    <strong>{kesehatanConfig.namaPetugas}</strong>
                  </div>
                  <div className="bg-white/80 p-3 rounded-xl border border-rose-100">
                    <span className="block text-slate-400 text-xs">Jadwal Layanan</span>
                    <strong>{kesehatanConfig.jadwalLayanan}</strong>
                  </div>
                  <div className="sm:col-span-2 bg-white/80 p-3 rounded-xl border border-rose-100">
                    <span className="block text-slate-400 text-xs">Alamat Lokasi</span>
                    <strong>{kesehatanConfig.alamat}</strong>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={`https://wa.me/${kesehatanConfig.nomorWhatsapp}?text=${encodeURIComponent(
                      'Halo, saya ingin berkonsultasi terkait layanan kesehatan sekolah / UKS desa.'
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold shadow-sm transition"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Hubungi Bidan / UKS (WhatsApp)</span>
                  </a>
                  <a
                    href={kesehatanConfig.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 text-xs sm:text-sm font-bold transition"
                  >
                    <MapPin className="w-4 h-4 text-rose-600" />
                    <span>Buka Rute Maps Kesehatan</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-2xl overflow-hidden border border-rose-200 shadow-sm h-64 bg-white">
                  <iframe
                    title="Peta Layanan Kesehatan Desa"
                    src={getGoogleMapsEmbedUrl(kesehatanConfig.mapsUrl, kesehatanConfig.namaFasilitas)}
                    className="w-full h-full border-0"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: INFORMASI & POTENSI DESA */}
        <section id="info-desa" className="scroll-mt-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <div className="inline-flex items-center gap-2 text-emerald-700 font-bold text-xs uppercase tracking-wider mb-1">
                <FileText className="w-4 h-4" /> Profil, Sejarah & UMKM Warga
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                Informasi & Potensi Unggulan Desa
              </h3>
            </div>

            <div className="flex flex-wrap gap-2">
              {['SEMUA', 'Profil & Sejarah', 'UMKM & Potensi', 'Lingkungan & Pertanian'].map((kat) => (
                <button
                  key={kat}
                  onClick={() => setSelectedDesaKategori(kat)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition border ${
                    selectedDesaKategori === kat
                      ? 'bg-emerald-600 text-white border-emerald-600'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {kat === 'SEMUA' ? 'Semua Informasi' : kat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDesaMateri.map((item) => (
              <article
                key={item.id}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition flex flex-col"
              >
                <div className="relative h-48 bg-slate-100">
                  <img
                    src={
                      item.gambarUrl ||
                      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80'
                    }
                    alt={item.judul}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-3 left-3 text-xs font-bold px-2.5 py-1 rounded-lg bg-emerald-700 text-white shadow-sm">
                    {item.subKategori}
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <h4 className="font-bold text-slate-900 text-lg leading-snug mb-2">{item.judul}</h4>
                  <p className="text-slate-600 text-sm line-clamp-3 mb-4 flex-1">{item.ringkasan}</p>
                  <button
                    onClick={() => setActiveMateri(item)}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition"
                  >
                    <span>Baca Selengkapnya</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* SECTION 3: DESTINASI WISATA DESA & RUTE GOOGLE MAPS */}
        <section id="wisata-desa" className="scroll-mt-24">
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 text-emerald-700 font-bold text-xs uppercase tracking-wider mb-1">
              <MapPin className="w-4 h-4" /> Pesona Wisata & Panduan Rute Jalan
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Destinasi Wisata Desa & Navigasi Lokasi
            </h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filteredWisata.map((w) => {
              const currentIdx = wisataPhotoIdx[w.id] || 0;
              const photos =
                w.fotoUrls && w.fotoUrls.length > 0
                  ? w.fotoUrls
                  : ['https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=80'];
              return (
                <article
                  key={w.id}
                  className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition flex flex-col"
                >
                  <div className="relative h-64 sm:h-72 bg-slate-900">
                    <img
                      src={photos[currentIdx % photos.length]}
                      alt={w.namaTempat}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-slate-900/80 text-white text-xs font-bold backdrop-blur">
                      {w.kategoriWisata}
                    </span>

                    {photos.length > 1 && (
                      <>
                        <button
                          onClick={() => prevWisataPhoto(w.id, photos.length)}
                          className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/85 hover:bg-white text-slate-900 shadow"
                          aria-label="Foto sebelumnya"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => nextWisataPhoto(w.id, photos.length)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/85 hover:bg-white text-slate-900 shadow"
                          aria-label="Foto berikutnya"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                        <span className="absolute bottom-3 right-4 px-2.5 py-1 rounded-full bg-black/65 text-white text-xs">
                          Foto {(currentIdx % photos.length) + 1} / {photos.length}
                        </span>
                      </>
                    )}
                  </div>

                  <div className="p-6 space-y-4 flex-1 flex flex-col">
                    <div>
                      <h4 className="text-xl font-extrabold text-slate-900">{w.namaTempat}</h4>
                      <p className="text-xs text-slate-500 flex items-center gap-1 mt-1">
                        <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>{w.alamat}</span>
                      </p>
                    </div>

                    <p className="text-sm text-slate-600 leading-relaxed">{w.deskripsi}</p>

                    <div className="flex flex-wrap gap-3 text-xs text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-100">
                      <span className="inline-flex items-center gap-1.5 font-medium">
                        <Clock className="w-3.5 h-3.5 text-emerald-600" /> {w.jamBuka}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-medium">
                        <Ticket className="w-3.5 h-3.5 text-amber-600" /> {w.hargaTiket}
                      </span>
                    </div>

                    {w.fasilitas && w.fasilitas.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {w.fasilitas.map((f, idx) => (
                          <span
                            key={idx}
                            className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 text-xs font-medium border border-emerald-100"
                          >
                            {f}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="rounded-2xl overflow-hidden border border-slate-200 h-44">
                      <iframe
                        title={`Peta ${w.namaTempat}`}
                        src={getGoogleMapsEmbedUrl(w.mapsUrl, `${w.namaTempat} ${w.alamat}`)}
                        className="w-full h-full border-0"
                        loading="lazy"
                      />
                    </div>

                    <div className="flex flex-wrap gap-3 pt-2 mt-auto">
                      <a
                        href={w.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold shadow-sm transition"
                      >
                        <MapPin className="w-4 h-4" />
                        <span>Buka Rute Jalan (Google Maps)</span>
                      </a>
                      <button
                        onClick={() => {
                          setActiveWisata(w);
                          setModalPhotoIdx(0);
                        }}
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs sm:text-sm font-bold transition"
                      >
                        <ImageIcon className="w-4 h-4" />
                        <span>Galeri & Video</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-10 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm">
          <div>
            <p className="font-bold text-white">Portal Edukasi, Sekolah & Wisata Desa</p>
            <p className="text-slate-400 mt-0.5">
              Program Kerja KKN & Pemerintah Desa — Layanan Informasi Publik Terpadu
            </p>
          </div>
          <p className="text-slate-500">
            Dibangun dengan Next.js, TypeScript, Tailwind CSS & Neon PostgreSQL
          </p>
        </div>
      </footer>

      {/* MODAL LOGIN ADMIN */}
      {showLoginModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-lg">Login Khusus Admin</h3>
                  <p className="text-xs text-slate-500">Sesi HttpOnly Terenkripsi (Tetap Aktif Saat Refresh)</p>
                </div>
              </div>
              <button
                onClick={() => setShowLoginModal(false)}
                className="p-2 rounded-xl hover:bg-slate-100 text-slate-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAdminLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Username Admin</label>
                <input
                  type="text"
                  required
                  value={loginInputUser}
                  onChange={(e) => setLoginInputUser(e.target.value)}
                  placeholder="Masukkan username admin"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Password</label>
                <input
                  type="password"
                  required
                  value={loginInputPass}
                  onChange={(e) => setLoginInputPass(e.target.value)}
                  placeholder="Masukkan password"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              {loginError && (
                <p className="text-xs font-medium text-rose-600 bg-rose-50 border border-rose-200 p-2.5 rounded-xl">
                  {loginError}
                </p>
              )}

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm transition shadow-sm"
              >
                Masuk ke Dasbor Admin
              </button>
            </form>
          </div>
        </div>
      )}

      {/* MODAL DETAIL MATERI */}
      {activeMateri && (
        <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200">
            <div className="sticky top-0 bg-white/95 backdrop-blur px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4 z-10">
              <div className="flex items-center gap-2">
                {activeMateri.jenjangKode !== 'UMUM' && (
                  <span className="px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-800 text-xs font-extrabold">
                    {activeMateri.jenjangKode}
                  </span>
                )}
                <span className="text-xs font-semibold text-slate-500">{activeMateri.subKategori}</span>
              </div>
              <button
                onClick={() => setActiveMateri(null)}
                className="p-2 rounded-xl hover:bg-slate-100 text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <h3 className="text-2xl font-extrabold text-slate-900 leading-snug">
                  {activeMateri.judul}
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Disusun oleh: <strong>{activeMateri.penulis || 'Tim KKN & Admin Desa'}</strong>
                </p>
              </div>

              {activeMateri.videoUrl ? (
                <div className="rounded-2xl overflow-hidden bg-black aspect-video">
                  {getYouTubeEmbedUrl(activeMateri.videoUrl) ? (
                    <iframe
                      title={activeMateri.judul}
                      src={getYouTubeEmbedUrl(activeMateri.videoUrl) || ''}
                      className="w-full h-full border-0"
                      allowFullScreen
                    />
                  ) : (
                    <video src={activeMateri.videoUrl} controls className="w-full h-full" />
                  )}
                </div>
              ) : activeMateri.gambarUrl ? (
                <img
                  src={activeMateri.gambarUrl}
                  alt={activeMateri.judul}
                  className="w-full max-h-80 object-cover rounded-2xl"
                />
              ) : null}

              <div className="prose prose-slate max-w-none text-sm sm:text-base text-slate-700 whitespace-pre-line leading-relaxed">
                {activeMateri.isiKonten}
              </div>

              {activeMateri.fileModulUrl && (
                <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-bold text-emerald-900">Lampiran Modul / Lembar Kerja</p>
                    <p className="text-xs text-emerald-700">{activeMateri.fileModulNama || 'Dokumen Materi'}</p>
                  </div>
                  <a
                    href={activeMateri.fileModulUrl}
                    target={activeMateri.fileModulUrl.startsWith('http') ? '_blank' : undefined}
                    rel={activeMateri.fileModulUrl.startsWith('http') ? 'noopener noreferrer' : undefined}
                    download={
                      !activeMateri.fileModulUrl.startsWith('http')
                        ? activeMateri.fileModulNama || `${activeMateri.judul}.pdf`
                        : undefined
                    }
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold"
                  >
                    <Download className="w-4 h-4" />
                    <span>Buka / Download Modul</span>
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* MODAL DETAIL WISATA */}
      {activeWisata && (
        <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200">
            <div className="sticky top-0 bg-white/95 backdrop-blur px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4 z-10">
              <span className="text-xs font-bold text-emerald-700 uppercase">
                {activeWisata.kategoriWisata}
              </span>
              <button
                onClick={() => setActiveWisata(null)}
                className="p-2 rounded-xl hover:bg-slate-100 text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <h3 className="text-2xl font-extrabold text-slate-900">{activeWisata.namaTempat}</h3>
                <p className="text-xs text-slate-500 mt-1">{activeWisata.alamat}</p>
              </div>

              {activeWisata.fotoUrls && activeWisata.fotoUrls.length > 0 && (
                <div className="space-y-3">
                  <div className="rounded-2xl overflow-hidden bg-slate-900 h-72 sm:h-80">
                    <img
                      src={activeWisata.fotoUrls[modalPhotoIdx % activeWisata.fotoUrls.length]}
                      alt={activeWisata.namaTempat}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  {activeWisata.fotoUrls.length > 1 && (
                    <div className="flex gap-2 overflow-x-auto pb-1">
                      {activeWisata.fotoUrls.map((url, idx) => (
                        <button
                          key={idx}
                          onClick={() => setModalPhotoIdx(idx)}
                          className={`w-16 h-12 rounded-lg overflow-hidden border-2 shrink-0 ${
                            modalPhotoIdx === idx ? 'border-emerald-600' : 'border-transparent opacity-70'
                          }`}
                        >
                          <img src={url} alt="" className="w-full h-full object-cover" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {activeWisata.videoUrl && (
                <div className="space-y-2">
                  <h4 className="text-sm font-bold text-slate-900">Video Dokumentasi Wisata</h4>
                  <div className="rounded-2xl overflow-hidden bg-black aspect-video">
                    {getYouTubeEmbedUrl(activeWisata.videoUrl) ? (
                      <iframe
                        title={activeWisata.namaTempat}
                        src={getYouTubeEmbedUrl(activeWisata.videoUrl) || ''}
                        className="w-full h-full border-0"
                        allowFullScreen
                      />
                    ) : (
                      <video src={activeWisata.videoUrl} controls className="w-full h-full" />
                    )}
                  </div>
                </div>
              )}

              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                {activeWisata.deskripsi}
              </p>

              <div className="rounded-2xl overflow-hidden border border-slate-200 h-60">
                <iframe
                  title={`Rute ${activeWisata.namaTempat}`}
                  src={getGoogleMapsEmbedUrl(
                    activeWisata.mapsUrl,
                    `${activeWisata.namaTempat} ${activeWisata.alamat}`
                  )}
                  className="w-full h-full border-0"
                  loading="lazy"
                />
              </div>

              <a
                href={activeWisata.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-sm transition"
              >
                <MapPin className="w-4 h-4" />
                <span>Mulai Navigasi Rute Jalan di Google Maps</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
