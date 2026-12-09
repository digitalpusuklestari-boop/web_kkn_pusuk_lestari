import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import { pgTable, serial, varchar, text, timestamp, jsonb } from 'drizzle-orm/pg-core';

export const jenjangKelas = pgTable('jenjang_kelas', {
  id: serial('id').primaryKey(),
  kode: varchar('kode', { length: 50 }).notNull().unique(),
  nama: varchar('nama', { length: 100 }).notNull(),
  deskripsi: text('deskripsi').notNull(),
  warna: varchar('warna', { length: 30 }).notNull().default('blue'),
  createdAt: timestamp('created_at').defaultNow(),
});

export const materiKonten = pgTable('materi_konten', {
  id: serial('id').primaryKey(),
  judul: varchar('judul', { length: 255 }).notNull(),
  kategoriUtama: varchar('kategori_utama', { length: 50 }).notNull(),
  subKategori: varchar('sub_kategori', { length: 100 }).notNull(),
  jenjangKode: varchar('jenjang_kode', { length: 50 }).default('UMUM'),
  ringkasan: text('ringkasan').notNull(),
  isiKonten: text('isi_konten').notNull(),
  gambarUrl: text('gambar_url'),
  videoUrl: text('video_url'),
  fileModulUrl: text('file_modul_url'),
  fileModulNama: varchar('file_modul_nama', { length: 255 }),
  penulis: varchar('penulis', { length: 100 }).default('Tim KKN & Admin Desa'),
  createdAt: timestamp('created_at').defaultNow(),
});

export const wisataDesa = pgTable('wisata_desa', {
  id: serial('id').primaryKey(),
  namaTempat: varchar('nama_tempat', { length: 255 }).notNull(),
  kategoriWisata: varchar('kategori_wisata', { length: 100 }).notNull(),
  deskripsi: text('deskripsi').notNull(),
  alamat: text('alamat').notNull(),
  jamBuka: varchar('jam_buka', { length: 100 }).default('07.00 - 17.00 WITA'),
  hargaTiket: varchar('harga_tiket', { length: 100 }).default('Gratis / Sukarela'),
  fasilitas: jsonb('fasilitas').$type<string[]>().notNull().default([]),
  fotoUrls: jsonb('foto_urls').$type<string[]>().notNull().default([]),
  videoUrl: text('video_url'),
  mapsUrl: text('maps_url').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
});

export const pengaturanKesehatan = pgTable('pengaturan_kesehatan', {
  id: serial('id').primaryKey(),
  namaFasilitas: varchar('nama_fasilitas', { length: 255 }).notNull(),
  namaPetugas: varchar('nama_petugas', { length: 150 }).notNull(),
  nomorWhatsapp: varchar('nomor_whatsapp', { length: 30 }).notNull(),
  alamat: text('alamat').notNull(),
  jadwalLayanan: varchar('jadwal_layanan', { length: 150 }).notNull(),
  mapsUrl: text('maps_url').notNull(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export function getDb() {
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    return null;
  }
  const sql = neon(databaseUrl);
  return drizzle(sql);
}
