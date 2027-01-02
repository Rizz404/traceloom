# Arsitektur

## Gambaran umum

```mermaid
flowchart TB
  U[Pengguna] --> UI[Halaman Next.js]
  UI --> SA[Server actions dan route]
  UI --> PW[Web Worker playground]
  SA --> GW[Worker thread penilaian]
  GW --> EN[Engine]
  PW --> EN
  SA --> DB[(PostgreSQL)]
  SA --> GH[GitHub OAuth]
```

## Komponen

| Komponen | Tanggung jawab | Lokasi |
|---|---|---|
| Halaman dan server actions | UI, validasi input, pemeriksaan sesi | `src/app`, `src/components` |
| Putaran | Draf, pengiriman, status level, random, backlog, backup | `src/rounds` |
| Penilaian | Menilai jawaban dan memberi label kesalahan | `src/grading` |
| Engine | Parser, interpreter, trace, tampilan struktur data | `src/engine` |
| Konten | Roadmap, teori, soal | `src/content` |
| Database | Skema Drizzle dan koneksi | `src/db`, `drizzle` |
| Teks antarmuka | Bahasa Indonesia dan Inggris | `messages/id.json`, `messages/en.json` |

Aplikasi tidak membaca file Markdown saat runtime. `.dockerignore` mengeluarkan `docs` dan `*.md` dari image.

## Alur utama

**Putaran latihan.** `startLevel`, `startRandom`, atau `startInterview` memilih soal dan menyimpan salinannya di `round_question`. Draf disimpan otomatis dengan nomor revisi; jika perangkat lain menyimpan lebih dulu, pengguna diminta memilih. Saat dikirim, `submitRound` mengunci baris putaran, menilai di worker thread, menyimpan hasil, dan menandai level `LULUS` bila skor mode lanjut 3/3. Mengirim ulang mengembalikan hasil pertama.

**Yang dikirim ke browser.** `toPublic` (`src/content/public.ts`) hanya meloloskan prompt, kode, pilihan, dan test yang terlihat. ID, kunci, penjelasan, dan test tersembunyi tidak ikut.

**Penilaian** (`src/grading/index.ts`):

| Tipe | Cara nilai |
|---|---|
| `choice` | Dibandingkan dengan kunci |
| `output` | Per baris dengan output engine |
| `trace` | Per checkpoint dengan state engine; tanda kutip dan spasi diabaikan |
| `complexity` | Hitungan = jumlah baris output; rumus diuji pada n = 1 sampai 8, `n` soal, 50, dan 101; pola pertumbuhan dengan kunci |
| `code` | Test case terlihat dan tersembunyi |

Paling banyak dua worker penilaian berjalan bersamaan, masing-masing dengan batas heap 256 MB dan waktu 20 detik.

## Engine

Keempat bahasa mewarisi `Machine` (`src/engine/machine.ts`), yang mengurus batas eksekusi, scope, call stack, dan rekaman trace. Hasilnya berbentuk `Trace` yang sama (`src/engine/trace.ts`): langkah, perubahan state, output, jumlah operasi, dan error berjenis `syntax`, `unsupported`, `limit`, atau `runtime`. Penilaian dan visualisasi karena itu dipakai bersama.

| Batas bawaan | Nilai |
|---|---:|
| Karakter kode | 20.000 |
| Operasi | 1.000.000 |
| Waktu | 2.000 ms |
| Kedalaman panggilan | 400 |
| Langkah yang direkam | 10.000 |
| Perubahan yang direkam | 500.000 |
| Baris output | 1.000 |
| Karakter string atau total output | 100.000 |
| Elemen per array, map, atau set | 10.000 |

Setelah batas rekaman tercapai, program tetap berjalan tanpa direkam (`truncated`). Batas lain menghentikan program.

### Apa yang didukung

Tabel ini diringkas dari kode. Daftar ini tidak lengkap; konstruksi yang tidak dikenal ditolak dengan error, bukan ditebak.

| Bahasa | Didukung | Berhenti di |
|---|---|---|
| **TypeScript** | `let`, `const`, `var`, semua loop umum, `switch`, function, closure, recursion, class dan inheritance, destructuring, spread, optional chaining, `try`/`throw`; `console`, `Math`, `JSON`, `Object`, `Array`, `Map`, `Set`, `Number`, `String`, `Boolean`, error bawaan. Anotasi tipe **dibuang, tidak diperiksa** | `import`/`export`, `async`/`await`, generator, regex, BigInt, `#private`, `enum`, `namespace`, getter/setter di object literal, tagged template, `eval`, `Date`, `Promise`, `Symbol`, `WeakMap`, typed array, DOM, timer, jaringan |
| **Python** | `def`, `lambda`, class dengan satu induk, comprehension, walrus, `match`, `try`, `global`/`nonlocal`, `del`, `assert`; modul `collections`, `collections.abc`, `typing`, `__future__`, `heapq`, `math`, `functools`, `itertools`. Anotasi tipe tidak diperiksa | Modul lain, `yield`, `async`, `with`, multiple inheritance, `input`, `open`, `eval`, `exec`, bytes, complex, mapping dan class pattern pada `match` |
| **Java** | `void main()` atau class; class, interface, enum, record, sealed, inner dan anonymous class, generic, lambda, exception, pattern; sebagian `java.lang`, `java.util`, `java.util.function`, `java.util.stream`. Ketidakcocokan tipe dilaporkan seperti error kompilasi | `package`, `import static`, thread dan `synchronized`, file dan jaringan, `Scanner`, `BigInteger`, `BigDecimal`, regex lewat `Pattern`/`Matcher`, try-with-resources, class literal, annotation buatan sendiri |
| **Go** | `package main`; type checking termasuk variabel dan import yang tidak dipakai; struct, interface, generic, closure, `defer`/`panic`/`recover`; paket `cmp`, `errors`, `fmt`, `strings`, `strconv`, `sort`, `slices`, `maps`, `math`, `math/bits`, `unicode`, `unicode/utf8`, `container/heap`, `container/list`, serta `iter`, `io`, `runtime` | Goroutine, channel, `select`, `goto`, complex, `func init`, `print`/`println` bawaan, struct tag, dot import, paket lain |

Urutan map di Go acak. Bila program menelusuri map, engine Go menjalankannya dua kali lagi dengan urutan lain; jika output berubah, trace ditandai `unstable` dan tidak dipakai sebagai kunci.

### Visualisasi

Penelusuran menampilkan baris aktif, variabel per scope, tumpukan panggilan, output, dan struktur data (deret sel, pasangan key-value, tabel 2D, serta node untuk linked list, tree, graph, heap, trie, dan parent array). Sebagian bentuk dipilih dari nama variabel, misalnya `heap`, `graph`, atau `parent`. Playground menjalankan engine di Web Worker dengan batas 8 detik dan 1.000 langkah tampil. Halaman level, hasil, dan demo menghitung trace di server.

## Struktur folder

```text
src/app        halaman, server actions, route API
src/components komponen bersama
src/content    roadmap, teori, soal (TypeScript; folder python, java, go)
src/engine     engine (TypeScript di root folder; python, java, go)
src/grading    penilaian
src/rounds     aturan putaran dan progres
src/db         skema
drizzle        migrasi SQL
ops            skrip migrasi untuk container
tests          tes Vitest dan corpus program
```

## Data dan penyimpanan

Progres disimpan di PostgreSQL ([DATABASE.md](DATABASE.md)). Bahasa pemrograman disimpan di cookie `language`; tema, shortcut satu tombol, dan saran kode di `localStorage`. Ketiganya berlaku per perangkat.

## Layanan eksternal

GitHub OAuth adalah satu-satunya layanan eksternal yang dipanggil saat dipakai. Tanpa GitHub, login baru tidak bisa; roadmap, demo, dan teori tetap bisa dibuka. Link LeetCode hanya tautan biasa.

## Keamanan

- Query data pribadi dibatasi dengan ID pengguna dari sesi (`currentUser`).
- Kode pengguna hanya dijalankan interpreter, tanpa akses host.
- Rate limit penilaian (20 per menit) dan laporan soal (10 per menit) disimpan di memori proses; rate limit autentikasi di database.
- Response header keamanan di `next.config.ts`.
- `/admin` hanya untuk akun GitHub di `ADMIN_GITHUB_ID`; yang lain mendapat 404.

## Batasan yang diketahui

- Engine adalah subset; kecocokan hanya dibuktikan untuk program yang diuji.
- Rate limit di memori tidak terbagi antar-instance.
- History dimuat dan difilter seluruhnya di memori.
- Catatan interview: perangkat terakhir yang menyimpan menang.
- Tabel `user_settings` ada tetapi belum dipakai.

## Menjaga dokumen tetap sinkron

| Perubahan | Perbarui |
|---|---|
| Dukungan bahasa atau batas engine | Dokumen ini, teks `playground.limits` di `messages` |
| Fitur | [PRD.md](PRD.md), [CHANGELOG.md](../CHANGELOG.md) |
| Skema atau migrasi | [DATABASE.md](DATABASE.md) |
| Route HTTP | [API.md](API.md) |
| Workflow atau compose | [DEPLOYMENT.md](DEPLOYMENT.md), [OPERATIONS.md](OPERATIONS.md) |
