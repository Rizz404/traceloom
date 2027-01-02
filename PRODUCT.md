# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js App Router, TypeScript, PostgreSQL dengan Drizzle, Better Auth, next-intl. Di-host sendiri dengan Docker di belakang reverse proxy yang sudah ada.

## Users

Pemilik dan sejumlah kecil orang lain yang belajar data structures and algorithms dari dasar, dengan TypeScript, Python, Java, atau Go, di laptop dan HP. Mereka membaca teori, menebak apa yang dilakukan kode, dan menyiapkan technical interview. Pengunjung bisa mencoba demo tanpa akun.

## Product Purpose

TraceLoom membawa pengguna melalui satu siklus: teori, tiga soal yang tampil satu per satu, evaluasi, lalu latihan pada titik lemah. Berhasil berarti pengguna bisa mempercayai penilaiannya, melanjutkan di perangkat mana pun, dan melihat kesalahan yang berulang ditangani.

## Positioning

Jawaban soal kode diperiksa dengan menjalankan kodenya, bukan dengan pendapat AI. TraceLoom menunjukkan langkah pertama tempat penelusuran pengguna berbeda dari eksekusi sebenarnya.

## Operating Context

- Satu putaran berisi tepat tiga soal, ditampilkan satu per satu dan dikirim bersama. Hasil baru muncul setelah dikirim.
- Pengguna membandingkan penelusurannya dengan langkah engine: baris aktif, scope, binding, call stack, heap, dan output.
- Membaca teori panjang dan menelusuri kode dengan teliti dan pelan sama-sama pemakaian sehari-hari.

## Capabilities and Constraints

- 10 fase dan 50 topik. Semua level terbuka; aplikasi menyarankan urutan.
- Status level: `BELUM`, `AKTIF`, `LULUS`, `DILANJUTKAN`, `DITUNDA`, `SKIP`. Pengguna yang memutuskan kapan lanjut.
- Skor putaran 0–3 dan tidak pernah berubah setelahnya.
- Rencana, belum dibuat: AI menulis soal tambahan dan menjadi tutor. AI tidak bisa mengubah skor.
- Setiap bahasa pemrograman punya engine sendiri untuk subset bahasa itu. Tipe TypeScript dan Python diabaikan; tipe Java dan Go diperiksa.
- Tanpa leaderboard, XP, fitur sosial, atau pembayaran.
- Dashboard tidak pernah menampilkan persentase "penguasaan DSA".

## Brand Commitments

- Nama: TraceLoom.
- Bahasa antarmuka: Indonesia dan Inggris, dengan isi setara.
- Tema terang, gelap, dan mengikuti sistem.

## Evidence on Hand

- Engine yang berjalan di `src/engine`, dibandingkan dengan Node.js pada program dari seluruh 10 fase di `tests/corpus`.
- Belum ada pengguna, testimoni, benchmark, atau liputan. Jangan mengarangnya.

## Product Principles

1. Bukti sebelum pendapat: tunjukkan eksekusi yang membuktikan hasil.
2. Tunjukkan perbedaan pertama, bukan hanya jawaban yang salah.
3. Riwayat jujur: skor lama tidak pernah ditulis ulang atau diperhalus.
4. Pengguna yang memutuskan; aplikasi menyarankan.
5. Kode, state, dan output menjadi pusat perhatian selama latihan.

## Accessibility & Inclusion

WCAG 2.2 AA. Semua alur bisa dipakai dengan keyboard. Setiap langkah visualisasi punya deskripsi teks dan tidak pernah hanya mengandalkan warna. Reduced motion dihormati.
