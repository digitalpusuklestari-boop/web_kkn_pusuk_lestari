import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Portal Edukasi, Sekolah & Wisata Desa',
  description: 'Sistem Informasi Desa, Pembelajaran Sekolah (PAUD, SD, SMP, SMA/SMK), Kesehatan UKS, dan Destinasi Wisata Desa.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="bg-slate-50 text-slate-800 antialiased">{children}</body>
    </html>
  );
}
