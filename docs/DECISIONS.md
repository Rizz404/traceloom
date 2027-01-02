# Keputusan teknis

## D01. Interpreter sendiri untuk menjalankan kode
- Tanggal: 2026-12-30
- Status: Diterima

**Konteks:** aplikasi perlu output dan state per langkah tanpa menjalankan kode pengguna di host.

**Pilihan:** memakai proyek interpreter yang ada, atau menulis interpreter subset.

**Keputusan:** interpreter sendiri di `src/engine`; TypeScript diparse dengan `@babel/parser`.

**Alasan:** menurut catatan spike lama, kandidat terdekat cocok dengan Node.js pada 37 dari 45 program uji dan membawa simulasi yang tidak diperlukan. Angka ini tidak bisa diulang dari repository.

**Konsekuensi:** kontrol penuh atas trace dan batas; setiap fitur bahasa harus ditulis dan diuji sendiri.

**Bukti:** `b68d2f7`, `c23e9b8`.

## D02. Jawaban dinilai dengan eksekusi
- Tanggal: 2026-12-30
- Status: Diterima

**Konteks:** penilaian harus bisa dipercaya.

**Pilihan:** kunci yang ditulis tangan, penilaian AI, atau hasil eksekusi.

**Keputusan:** output, state, hitungan, dan test case berasal dari engine. Kunci kurasi dipakai untuk pilihan dan pola pertumbuhan.

**Alasan:** penilaian AI bisa salah; eksekusi terbatas tidak membuktikan kompleksitas asimtotik.

**Konsekuensi:** kunci yang salah ketahuan lewat tes; soal dibatasi pada subset engine.

**Bukti:** `fc832e2`; `src/grading/index.ts`.

## D03. Satu kontrak trace untuk empat bahasa
- Tanggal: 2026-12-31
- Status: Diterima

**Konteks:** Python, Java, dan Go ditambahkan setelah TypeScript.

**Pilihan:** alur penilaian dan visualisasi per bahasa, atau satu bentuk hasil bersama.

**Keputusan:** semua engine mewarisi `Machine` dan menghasilkan `Trace` yang sama.

**Alasan:** ditulis kemudian dari rancangan: penilaian, trace table, dan visualisasi cukup dibuat sekali.

**Konsekuensi:** batas berlaku seragam; kekhasan bahasa tetap perlu penanganan di penulisan nilai dan gambar struktur.

**Bukti:** `c11a162`; `src/engine/machine.ts`, `src/engine/trace.ts`.

## D04. Menguji engine terhadap bahasa aslinya
- Tanggal: 2026-12-31
- Status: Diterima

**Konteks:** interpreter sendiri bisa menyimpang dari bahasa asli.

**Pilihan:** hanya tes dengan output yang ditulis tangan, atau membandingkan dengan runtime asli.

**Keputusan:** corpus program dan soal dijalankan di engine dan di Node.js, Python, Java, serta Go.

**Alasan:** ditulis kemudian dari rancangan: runtime asli adalah acuan yang tidak bergantung pada penulis engine.

**Konsekuensi:** tes memerlukan empat toolchain dan hanya membuktikan program yang diuji.

**Bukti:** `tests/engine`, `tests/corpus`, `tests/content-languages.test.ts`.

## D05. Riwayat menyimpan salinan soal; total tidak disimpan
- Tanggal: 2026-12-30
- Status: Diterima

**Konteks:** konten berubah, sedangkan skor lama harus tetap.

**Pilihan:** merujuk soal lewat ID, atau menyalinnya ke putaran.

**Keputusan:** `round_question.question` menyimpan salinan; rekap dan jadwal review dihitung dari putaran.

**Alasan:** revisi konten tidak boleh mengubah riwayat.

**Konsekuensi:** baris lebih besar, dan perbaikan soal tidak mengubah hasil lama.

**Bukti:** `101199c`; `src/db/schema.ts`.

## D06. Konten kurasi sebagai file di repository
- Tanggal: 2026-12-30
- Status: Diterima

**Konteks:** ribuan soal perlu diperiksa otomatis.

**Pilihan:** CMS atau database, atau file TypeScript.

**Keputusan:** file per level di `src/content`.

**Alasan:** ditulis kemudian dari rancangan: tes bisa menjalankan semua soal pada setiap perubahan.

**Konsekuensi:** kunci soal terbuka di repository publik; memperbaiki soal perlu rilis.

**Bukti:** `5578e41`; `tests/content.test.ts`.

## D07. Migrasi dijalankan saat container mulai
- Tanggal: 2026-12-30
- Status: Diterima

**Konteks:** skema harus cocok dengan image yang dirilis.

**Pilihan:** migrasi sebagai langkah rilis terpisah, atau saat start.

**Keputusan:** `node migrate.mjs` berjalan sebelum server; server tidak mulai bila gagal.

**Alasan:** ditulis kemudian dari rancangan: image membawa migrasinya sendiri.

**Konsekuensi:** rilis sederhana; rollback image tidak mengembalikan skema.

**Bukti:** `Dockerfile`, `ops/migrate.ts`.
