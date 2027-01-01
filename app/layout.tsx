import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

const SITE_URL = 'https://www.pusuklestari.web.id';
const SITE_NAME = 'Portal Edukasi & Wisata Desa Pusuk Lestari';
const SITE_DESCRIPTION =
  'Portal resmi informasi edukasi sekolah (PAUD, SD, SMP), kesehatan UKS, profil desa, UMKM lokal, dan destinasi wisata Desa Pusuk Lestari, Kecamatan Batu Layar, Kabupaten Lombok Barat, Nusa Tenggara Barat.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | Batu Layar, Lombok Barat`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: [
    'Desa Pusuk Lestari',
    'Pusuk Lestari',
    'Batu Layar',
    'Lombok Barat',
    'Wisata Pusuk Lestari',
    'Portal Desa Pusuk Lestari',
    'Edukasi Desa Pusuk Lestari',
    'KKN Desa Pusuk Lestari',
    'KKN UNIQHBA Kelompok 9',
    'UKS Sekolah',
    'UMKM Desa Pusuk Lestari',
  ],
  authors: [
    { name: 'Tim KKN Kelompok 9 UNIQHBA Bagu & Pemerintah Desa Pusuk Lestari' },
  ],
  creator: 'KKN Kelompok 9 FST UNIQHBA Bagu',
  publisher: 'Pemerintah Desa Pusuk Lestari',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    url: `${SITE_URL}/`,
    siteName: SITE_NAME,
    title: `${SITE_NAME} | Batu Layar, Lombok Barat`,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE_NAME} | Batu Layar, Lombok Barat`,
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    alternateName: 'Desa Pusuk Lestari',
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    inLanguage: 'id-ID',
  };

  return (
    <html lang="id">
      <body className={inter.className}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}