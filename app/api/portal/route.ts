import crypto from 'crypto';
import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { asc, desc, eq } from 'drizzle-orm';
import {
  getDb,
  jenjangKelas,
  materiKonten,
  wisataDesa,
  pengaturanKesehatan,
} from '@/db/schema';

const COOKIE_NAME = 'portal_admin_session';
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 hari

function getSigningSecret(): string {
  const user = process.env.ADMIN_USERNAME || 'admin';
  const pass = process.env.ADMIN_PASSWORD || 'kkn2026';
  return process.env.ADMIN_SESSION_SECRET || `${user}:${pass}:portal-desa-hmac-v2`;
}

function createSignedSession(username: string): string {
  const payloadObj = {
    u: username,
    exp: Date.now() + SESSION_TTL_SECONDS * 1000,
  };
  const encodedPayload = Buffer.from(JSON.stringify(payloadObj)).toString('base64url');
  const signature = crypto
    .createHmac('sha256', getSigningSecret())
    .update(encodedPayload)
    .digest('base64url');
  return `${encodedPayload}.${signature}`;
}

function verifySignedSession(token?: string | null): boolean {
  if (!token || !token.includes('.')) return false;
  const [encodedPayload, signature] = token.split('.');
  if (!encodedPayload || !signature) return false;

  const expectedSig = crypto
    .createHmac('sha256', getSigningSecret())
    .update(encodedPayload)
    .digest('base64url');

  const sigBuf = Buffer.from(signature);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length) return false;
  if (!crypto.timingSafeEqual(sigBuf, expBuf)) return false;

  try {
    const parsed = JSON.parse(Buffer.from(encodedPayload, 'base64url').toString('utf8'));
    return typeof parsed.exp === 'number' && parsed.exp > Date.now();
  } catch {
    return false;
  }
}

function isRequestAdmin(req: NextRequest): boolean {
  const cookieToken = req.cookies.get(COOKIE_NAME)?.value;
  return verifySignedSession(cookieToken);
}

const createJenjangSchema = z.object({
  kode: z.string().min(2).max(30),
  nama: z.string().min(2).max(100),
  deskripsi: z.string().min(3),
  warna: z.enum(['amber', 'blue', 'emerald', 'purple', 'rose', 'indigo']).default('blue'),
});

const createMateriSchema = z.object({
  judul: z.string().min(3).max(255),
  kategoriUtama: z.enum(['sekolah', 'desa']),
  subKategori: z.string().min(2).max(100),
  jenjangKode: z.string().default('UMUM'),
  ringkasan: z.string().min(5),
  isiKonten: z.string().min(5),
  gambarUrl: z.string().optional().nullable(),
  videoUrl: z.string().optional().nullable(),
  fileModulUrl: z.string().optional().nullable(),
  fileModulNama: z.string().optional().nullable(),
  penulis: z.string().default('Tim KKN & Admin Desa'),
});

const createWisataSchema = z.object({
  namaTempat: z.string().min(3).max(255),
  kategoriWisata: z.string().min(2).max(100),
  deskripsi: z.string().min(5),
  alamat: z.string().min(3),
  jamBuka: z.string().default('07.00 - 17.00 WITA'),
  hargaTiket: z.string().default('Gratis / Sukarela'),
  fasilitas: z.array(z.string()).default([]),
  fotoUrls: z.array(z.string()).default([]),
  videoUrl: z.string().optional().nullable(),
  mapsUrl: z.string().min(3),
});

const updateKesehatanSchema = z.object({
  namaFasilitas: z.string().min(3),
  namaPetugas: z.string().min(2),
  nomorWhatsapp: z.string().min(6),
  alamat: z.string().min(3),
  jadwalLayanan: z.string().min(3),
  mapsUrl: z.string().min(3),
});

export async function GET(req: NextRequest) {
  const isAdmin = isRequestAdmin(req);

  try {
    const db = getDb();
    if (!db) {
      return NextResponse.json({
        connected: false,
        isAdmin,
        message: 'DATABASE_URL belum dikonfigurasi, menggunakan mode lokal.',
      });
    }

    const [jenjangList, materiList, wisataList, kesehatanList] = await Promise.all([
      db.select().from(jenjangKelas).orderBy(asc(jenjangKelas.id)),
      db.select().from(materiKonten).orderBy(desc(materiKonten.id)),
      db.select().from(wisataDesa).orderBy(desc(wisataDesa.id)),
      db.select().from(pengaturanKesehatan).orderBy(asc(pengaturanKesehatan.id)),
    ]);

    return NextResponse.json({
      connected: true,
      isAdmin,
      jenjang: jenjangList,
      materi: materiList,
      wisata: wisataList,
      kesehatan: kesehatanList[0] || null,
    });
  } catch (error) {
    console.error('GET /api/portal error:', error);
    return NextResponse.json(
      { connected: false, isAdmin, error: 'Gagal mengambil data dari database Neon.' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const action = body?.action as string;

    if (action === 'login') {
      const validUser = process.env.ADMIN_USERNAME || 'admin';
      const validPass = process.env.ADMIN_PASSWORD || 'kkn2026';
      const inputUser = String(body?.username || '');
      const inputPass = String(body?.password || '');

      if (inputUser !== validUser || inputPass !== validPass) {
        return NextResponse.json(
          { success: false, message: 'Username atau password admin salah.' },
          { status: 401 }
        );
      }

      const token = createSignedSession(validUser);
      const response = NextResponse.json({
        success: true,
        message: 'Login admin berhasil (sesi HttpOnly aktif).',
      });
      response.cookies.set(COOKIE_NAME, token, {
        httpOnly: true,
        sameSite: 'lax',
        secure: process.env.NODE_ENV === 'production',
        path: '/',
        maxAge: SESSION_TTL_SECONDS,
      });
      return response;
    }

    if (action === 'logout') {
      const response = NextResponse.json({ success: true, message: 'Logout berhasil.' });
      response.cookies.set(COOKIE_NAME, '', {
        httpOnly: true,
        sameSite: 'lax',
        secure: process.env.NODE_ENV === 'production',
        path: '/',
        maxAge: 0,
      });
      return response;
    }

    if (!isRequestAdmin(req)) {
      return NextResponse.json(
        { success: false, message: 'Sesi admin tidak valid atau telah berakhir. Silakan login ulang.' },
        { status: 401 }
      );
    }

    const db = getDb();
    if (!db) {
      return NextResponse.json(
        { success: false, message: 'DATABASE_URL belum diatur di server.' },
        { status: 503 }
      );
    }

    if (action === 'create_jenjang') {
      const parsed = createJenjangSchema.parse(body.payload);
      const formattedKode = parsed.kode.toUpperCase().replace(/\s+/g, '_');
      const [inserted] = await db
        .insert(jenjangKelas)
        .values({
          kode: formattedKode,
          nama: parsed.nama,
          deskripsi: parsed.deskripsi,
          warna: parsed.warna,
        })
        .returning();
      return NextResponse.json({ success: true, data: inserted });
    }

    if (action === 'create_materi') {
      const parsed = createMateriSchema.parse(body.payload);
      const [inserted] = await db
        .insert(materiKonten)
        .values({
          judul: parsed.judul,
          kategoriUtama: parsed.kategoriUtama,
          subKategori: parsed.subKategori,
          jenjangKode: parsed.jenjangKode,
          ringkasan: parsed.ringkasan,
          isiKonten: parsed.isiKonten,
          gambarUrl: parsed.gambarUrl || null,
          videoUrl: parsed.videoUrl || null,
          fileModulUrl: parsed.fileModulUrl || null,
          fileModulNama: parsed.fileModulNama || null,
          penulis: parsed.penulis,
        })
        .returning();
      return NextResponse.json({ success: true, data: inserted });
    }

    if (action === 'create_wisata') {
      const parsed = createWisataSchema.parse(body.payload);
      const [inserted] = await db
        .insert(wisataDesa)
        .values({
          namaTempat: parsed.namaTempat,
          kategoriWisata: parsed.kategoriWisata,
          deskripsi: parsed.deskripsi,
          alamat: parsed.alamat,
          jamBuka: parsed.jamBuka,
          hargaTiket: parsed.hargaTiket,
          fasilitas: parsed.fasilitas,
          fotoUrls: parsed.fotoUrls,
          videoUrl: parsed.videoUrl || null,
          mapsUrl: parsed.mapsUrl,
        })
        .returning();
      return NextResponse.json({ success: true, data: inserted });
    }

    if (action === 'update_kesehatan') {
      const parsed = updateKesehatanSchema.parse(body.payload);
      const existing = await db.select().from(pengaturanKesehatan).limit(1);
      if (existing.length > 0) {
        const [updated] = await db
          .update(pengaturanKesehatan)
          .set({
            ...parsed,
            updatedAt: new Date(),
          })
          .where(eq(pengaturanKesehatan.id, existing[0].id))
          .returning();
        return NextResponse.json({ success: true, data: updated });
      } else {
        const [inserted] = await db
          .insert(pengaturanKesehatan)
          .values(parsed)
          .returning();
        return NextResponse.json({ success: true, data: inserted });
      }
    }

    return NextResponse.json({ success: false, message: 'Aksi tidak dikenali.' }, { status: 400 });
  } catch (error) {
    console.error('POST /api/portal error:', error);
    return NextResponse.json(
      { success: false, message: 'Terjadi kesalahan validasi atau server.' },
      { status: 400 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  try {
    if (!isRequestAdmin(req)) {
      return NextResponse.json(
        { success: false, message: 'Akses ditolak. Silakan login sebagai admin.' },
        { status: 401 }
      );
    }

    const db = getDb();
    if (!db) {
      return NextResponse.json(
        { success: false, message: 'DATABASE_URL belum diatur.' },
        { status: 503 }
      );
    }

    const { searchParams } = new URL(req.url);
    const type = searchParams.get('type');
    const id = Number(searchParams.get('id'));

    if (!type || Number.isNaN(id)) {
      return NextResponse.json({ success: false, message: 'Parameter tidak valid.' }, { status: 400 });
    }

    if (type === 'jenjang') {
      await db.delete(jenjangKelas).where(eq(jenjangKelas.id, id));
    } else if (type === 'materi') {
      await db.delete(materiKonten).where(eq(materiKonten.id, id));
    } else if (type === 'wisata') {
      await db.delete(wisataDesa).where(eq(wisataDesa.id, id));
    } else {
      return NextResponse.json({ success: false, message: 'Tipe data tidak dikenal.' }, { status: 400 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('DELETE /api/portal error:', error);
    return NextResponse.json({ success: false, message: 'Gagal menghapus data.' }, { status: 500 });
  }
}
