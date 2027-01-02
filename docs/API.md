# API

Hanya ada beberapa route HTTP. Operasi lain (putaran, backlog, impor, akun) memakai Next.js server actions yang bukan API publik. Tidak ada OpenAPI.

## Base URL dan autentikasi

Lokal: `http://localhost:3000`. Route pribadi memakai cookie sesi Better Auth setelah login GitHub.

| Method dan path | Akses | Hasil |
|---|---|---|
| `GET`, `POST /api/auth/*` | Publik | Endpoint Better Auth (`src/app/api/auth/[...all]/route.ts`) |
| `GET /api/health` | Publik | Status aplikasi dan database |
| `GET /api/export` | Login | Backup JSON sebagai unduhan |
| `GET /api/export/markdown?locale=id\|en` | Login | Ringkasan Markdown sebagai unduhan; default `id` |

## Format error

Route ekspor menjawab `401` dengan teks `Not signed in`.

## Contoh

```text
GET /api/health
200 {"status":"ok"}
503 {"status":"database unavailable"}
```

Backup JSON:

```json
{ "format": "traceloom", "version": 1, "levels": [], "rounds": [], "backlog": [], "leetcode": [] }
```

Skema lengkap dan validasinya ada di `src/rounds/backup.ts`. Backup memuat kunci soal yang disalin ke putaran, termasuk putaran yang belum dikirim.
