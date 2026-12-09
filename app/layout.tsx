import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://desapusuklestari.vercel.app'),
  title: {
    default: 'Portal Edukasi & Wisata Desa Pusuk Lestari | Batu Layar, Lombok Barat',
    template: '%s | Desa Pusuk Lestari',
  },
  description:
    'Website resmi informasi pendidikan sekolah (PAUD, SD, SMP), kesehatan UKS, profil desa, dan destinasi wisata Desa Pusuk Lestari, Kecamatan Batu Layar, Lombok Barat.',
  keywords: [
    'Desa Pusuk Lestari',
    'Pusuk Lestari',
    'Wisata Pusuk Lestari',
    'Pusuk Lombok Barat',
    'Kecamatan Batu Layar',
    'Portal Desa Pusuk Lestari',
    'Edukasi Sekolah Desa',
    'UKS Desa Pusuk Lestari',
  ],
  verification: {
    google: 'tga4pdFI7FscOjMEqZGKm_rixN1IFzaUplFn9r82epk',
  },
  alternates: {
    canonical: 'https://desapusuklestari.vercel.app',
  },
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    url: 'https://desapusuklestari.vercel.app',
    siteName: 'Portal Edukasi & Wisata Desa Pusuk Lestari',
    title: 'Portal Edukasi & Wisata Desa Pusuk Lestari | Batu Layar, Lombok Barat',
    description:
      'Akses materi pelajaran per jenjang (PAUD, SD, SMP), panduan kesehatan UKS sekolah, profil potensi desa, dan paket wisata lengkap dengan rute Google Maps.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className="scroll-smooth">
      <body className="antialiased bg-slate-50 text-slate-900">
        {children}
      </body>
    </html>
  );
}