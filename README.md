# TraceLoom

Aplikasi web untuk belajar data structures and algorithms (DSA) dengan TypeScript, Python, Java, atau Go. Kamu menebak apa yang dilakukan sebuah program, lalu TraceLoom menjalankan kodenya di engine sendiri, menilai jawaban berdasarkan eksekusi itu, dan memutar ulang programnya baris per baris. Materi dan soal tersedia dalam bahasa Indonesia dan Inggris.

## Fitur utama

- Roadmap 10 fase dan 50 topik, dengan teori, contoh kode yang bisa dijalankan per langkah, dan 15 soal per level per bahasa.
- Putaran latihan berisi tiga soal: pilihan, predict output, trace table, complexity, dan menulis kode.
- Penelusuran program: variabel, call stack, struktur data, dan output di setiap baris.
- Mode lanjut, random dengan filter, simulasi interview berwaktu, dan tes penempatan.
- Label kesalahan, backlog topik lemah dengan jadwal review, dan history yang bisa dikerjakan ulang.
- Playground untuk menjalankan kode sendiri di browser.
- Ekspor dan impor progres.

Tidak ada fitur AI di aplikasi saat ini. Pembuatan soal dan tutor AI masih rencana.

## Tech stack

| Bagian | Teknologi |
|---|---|
| Aplikasi | Next.js 16 (App Router), React 19, TypeScript |
| Database | PostgreSQL 17, Drizzle ORM (PGlite untuk lokal dan tes) |
| Autentikasi | Better Auth dengan GitHub |
| Dua bahasa antarmuka | next-intl |
| Editor kode | CodeMirror 6 |
| Engine | Interpreter sendiri untuk empat bahasa (`@babel/parser` untuk TypeScript) |
| Tes | Vitest |
| Deployment | Docker, GitHub Actions |

## Cara kerja

```mermaid
flowchart LR
  B[Browser] --> N[Next.js server]
  B --> P[Web Worker playground]
  N --> W[Worker thread penilaian]
  W --> E[Engine interpreter]
  P --> E
  N --> E
  N --> D[(PostgreSQL)]
```

Kode tidak pernah diserahkan ke Node.js, Python, Java, atau Go asli di server. Semua dijalankan interpreter subset dengan batas langkah, waktu, dan memori. Bahasa dan konstruksi yang didukung dijelaskan di [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Memulai

### Prasyarat

Node.js 26. Untuk menjalankan aplikasi tidak perlu Docker atau PostgreSQL.

### Instalasi

1. `npm ci`
2. Salin `.env.example` ke `.env.local` lalu isi. Login memerlukan [GitHub OAuth app](https://github.com/settings/developers) dengan callback `http://localhost:3000/api/auth/callback/github`.

### Menjalankan

1. `npm run db:dev` menjalankan database lokal. Biarkan tetap jalan.
2. `npm run db:migrate`, dengan `DATABASE_URL` di-set di shell.
3. `npm run dev`

## Pengujian

```sh
npm run typecheck
npm test
npm run build
```

Tes membandingkan engine dengan bahasa aslinya, sehingga memerlukan Python 3.12+, JDK 25+, dan Go 1.26+. Rinciannya di [docs/TESTING.md](docs/TESTING.md).

## Dokumentasi

| Dokumen | Kapan dibaca |
|---|---|
| [docs/PRD.md](docs/PRD.md) | Tujuan produk, aturan belajar, dan status fitur |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | Komponen, alur, dan cara kerja engine |
| [docs/CASE-STUDY.md](docs/CASE-STUDY.md) | Ringkasan tantangan teknis |
| [docs/DECISIONS.md](docs/DECISIONS.md) | Alasan keputusan teknis utama |
| [docs/API.md](docs/API.md) | Endpoint HTTP |
| [docs/DATABASE.md](docs/DATABASE.md) | Tabel dan migrasi |
| [docs/TESTING.md](docs/TESTING.md) | Tes dan CI |
| [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) | Rilis dan rollback |
| [docs/OPERATIONS.md](docs/OPERATIONS.md) | Health check, log, dan backup |
| [DESIGN.md](DESIGN.md) dan [PRODUCT.md](PRODUCT.md) | Design system dan arah produk |
| [CHANGELOG.md](CHANGELOG.md) | Perubahan per tanggal |
| [SECURITY.md](SECURITY.md) | Melaporkan kerentanan |

## Status

Aktif dikembangkan. Alur belajar dan empat bahasa sudah ada; fitur AI belum dibuat. Engine hanya menjalankan subset tiap bahasa.

## Lisensi

Kode berlisensi [MIT](LICENSE). Materi dan soal dilindungi hak cipta.
