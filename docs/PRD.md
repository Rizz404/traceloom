# Product Requirements Document

Status di bawah diambil dari kode di branch `main`. Cara kerja teknis ada di [ARCHITECTURE.md](ARCHITECTURE.md).

## Status fitur

| ID | Fitur | Prioritas | Status | Selesai | Catatan |
|---|---|---|---|---|---|
| F1 | Akun | Tinggi | Dikerjakan | | Login dan hapus akun ada; preferensi belum sinkron antar-perangkat |
| F2 | Dashboard | Tinggi | Selesai | 2026-12-30 | |
| F3 | Roadmap dan level | Tinggi | Selesai | 2026-12-30 | |
| F4 | Teori | Tinggi | Selesai | 2026-12-30 | |
| F5 | Putaran latihan | Tinggi | Selesai | 2026-12-30 | Shortcut dan variasi nilai 2026-12-31 |
| F6 | Visualisasi eksekusi | Tinggi | Dikerjakan | | Belum ada putar otomatis, kecepatan, dan pohon rekursi |
| F7 | Label kesalahan, backlog, review | Sedang | Selesai | 2026-12-30 | |
| F8 | AI: pembuatan soal dan tutor | Sedang | Rencana | | Belum ada kode |
| F9 | Interview | Sedang | Dikerjakan | | Simulasi dan LeetCode ada; masukan AI belum |
| F10 | Impor dan ekspor | Sedang | Selesai | 2026-12-30 | |
| F11 | History dan kerjakan ulang | Sedang | Selesai | 2026-12-30 | Tanpa chat tutor |
| F12 | Admin | Rendah | Dikerjakan | | Laporan soal ada; pemakaian AI belum |
| F13 | Empat bahasa pemrograman | Tinggi | Selesai | 2026-12-31 | |
| F14 | Halaman utama dan demo | Sedang | Selesai | 2026-12-30 | Penjelasan pengunjung 2026-12-31 |
| F15 | 15 soal per level per bahasa | Sedang | Selesai | 2027-01-01 | |
| F16 | Playground dan tes penempatan | Rendah | Selesai | 2026-12-30 | |

## Masalah

- Progres latihan yang dicatat manual di Markdown rawan salah hitung.
- Kesalahan tracing punya pola: output terlewat, nilai cetak terakhir disamakan dengan nilai akhir, salah binding, salah alur `break`/`continue`, rumus tidak konsisten.
- Penjelasan teks tidak memperlihatkan perubahan state.
- Penilaian oleh AI bisa salah.

## Target pengguna

Pembuat aplikasi dan sejumlah kecil pengguna lain yang belajar DSA dari dasar atau menyiapkan interview, di laptop atau HP. Pengunjung bisa mencoba demo tanpa akun.

## Tujuan

| Tujuan | Ukuran |
|---|---|
| Penilaian dapat dipercaya | Engine cocok dengan bahasa asli pada semua soal dan corpus uji |
| Belajar bisa dilanjutkan di mana saja | Draf dan progres muncul di perangkat lain |
| Kelemahan tertangani | Kesalahan yang dikenali diberi label dan bisa dilatih ulang |
| Riwayat jujur | Skor lama tidak berubah |

## Aturan belajar

- Satu putaran berisi tepat tiga soal, ditampilkan satu per satu dan dikirim bersama. Interview berisi satu soal.
- Skor putaran adalah jumlah soal yang benar lengkap (0–3). Evaluasi muncul setelah dikirim.
- Status level: `BELUM`, `AKTIF`, `LULUS`, `DILANJUTKAN`, `DITUNDA`, `SKIP`. Semua level terbuka.
- Skor 3/3 di mode lanjut menghasilkan `LULUS`, dan level itu tetap lulus. Keputusan lain ada di tangan pengguna.
- Mode random dan kerjakan ulang tidak mengubah status level.
- Topik disarankan masuk backlog jika label yang sama muncul di dua dari lima putaran terakhir. Pengguna yang memutuskan.
- Jadwal review 1, 3, 7, lalu 14 hari; jawaban salah mengembalikannya ke 1 hari. Topik disarankan keluar setelah dua putaran 3/3 di hari berbeda.

## Kebutuhan non-fungsional

| Kebutuhan | Keadaan |
|---|---|
| Kode pengguna tidak dijalankan langsung di server | Terpenuhi (interpreter) |
| Infinite loop dan recursion tanpa henti dihentikan | Terpenuhi lewat batas engine |
| Data pribadi hanya untuk pemiliknya | Query dibatasi ID sesi |
| Target WCAG 2.2 AA, keyboard, `prefers-reduced-motion` | Target; belum ada hasil audit di repository |
| Penilaian putaran di bawah 2 detik (p95) | Target; belum diukur |
| Bahasa antarmuka Indonesia dan Inggris setara | Kunci pesan diuji sama |

## Di luar cakupan

- Leaderboard, XP, fitur sosial, pembayaran, aplikasi mobile native.
- Bahasa latihan selain TypeScript, Python, Java, dan Go untuk saat ini.
- Mode offline penuh.
- Menyalin soal LeetCode; aplikasi hanya menautkannya.
- Persentase "penguasaan DSA" di dashboard.

## Kriteria keberhasilan

- Setiap soal kode menghasilkan output yang sama di engine dan di bahasa aslinya.
- Kunci setiap soal diterima oleh penilaian.
- Memilih lanjut pada skor 2/3 menghasilkan `DILANJUTKAN` tanpa mengubah skor.
- Draf yang bentrok antar-perangkat tidak menghapus jawaban.
- Pengguna A tidak bisa membaca atau mengubah data pengguna B.

## Pemeriksaan terbuka

- Tinjauan manual konten soal per fase oleh pemilik: tidak ada catatannya di repository.
- Uji pemulihan backup: tidak ada catatannya di repository.
- Pemeriksaan aksesibilitas di browser dan HP nyata.

## Keputusan yang masih terbuka

- Rancangan F8. Usulan lama: kuota kecil dari server atau API key milik pengguna, batas biaya bulanan, dan soal AI hanya berskor jika kuncinya bisa dibuktikan engine. Belum ada yang diimplementasikan.
- Halaman privasi, yang diperlukan bila fitur AI dibuat.

## Detail fitur

### F1. Akun
- **Masalah:** progres harus terikat ke pengguna.
- **Hasil:** login dan logout GitHub, reset progres, hapus akun.
- **Batasan:** bahasa pemrograman, bahasa antarmuka, dan tema tidak disimpan di database; tabel `user_settings` belum dipakai. Ekspor mencakup progres, bukan profil dan laporan soal.
- **Bukti:** `a0dab9c`, `1acc50e`; `src/lib/auth.ts`, `src/app/[locale]/data/actions.ts`.

### F2. Dashboard
- **Masalah:** pengguna perlu tahu langkah berikutnya.
- **Hasil:** tombol lanjut dan random, putaran terbuka, review jatuh tempo, lima hasil terakhir.
- **Batasan:** saran level berikutnya dihitung dari soal TypeScript.
- **Bukti:** `9d49432`; `src/app/[locale]/dashboard/page.tsx`.

### F3. Roadmap dan level
- **Masalah:** materi perlu urutan tanpa mengunci.
- **Hasil:** 10 fase, 50 topik, 85 level; status, riwayat skor, dan tautan antar-level.
- **Batasan:** topik LeetCode dan interview tidak punya level.
- **Bukti:** `d29b453`, `e2d5b3c`; `src/content/roadmap.ts`.

### F4. Teori
- **Masalah:** konsep perlu dijelaskan sebelum soal.
- **Hasil:** teori dua bahasa dengan contoh kode yang bisa dijalankan per langkah.
- **Batasan:** konten berupa file di repository; tidak ada CMS.
- **Bukti:** `2bb6b0b`, `7749e88`; `src/content/lessons`.

### F5. Putaran latihan
- **Masalah:** latihan harus dinilai jujur dan tidak hilang di tengah jalan.
- **Hasil:** tiga soal, simpan otomatis, peringatan jawaban kosong, checklist, mode lanjut dan random (filter scope, fase, topik, tingkat, tipe), trace table pendamping (wajib pada topik backlog), variasi nilai, dan shortcut keyboard.
- **Batasan:** soal yang paling jarang dikerjakan didahulukan; setelah habis, soal bisa berulang. Petunjuk bertahap tidak ada.
- **Bukti:** `d29b453`, `911c040`, `054e96a`, `3f57036`, `77a15da`; `src/rounds`, `tests/rounds.test.ts`, `tests/pick.test.ts`.

### F6. Visualisasi eksekusi
- **Masalah:** teks tidak memperlihatkan perubahan state.
- **Hasil:** maju, mundur, lompat; variabel, panggilan, struktur data, dan output.
- **Batasan:** tanpa putar otomatis, pilihan kecepatan, dan pohon rekursi.
- **Bukti:** `2bb6b0b`, `a1d2503`; `src/components/code-stepper.tsx`, `src/engine/structures.ts`.

### F7. Label kesalahan, backlog, review
- **Masalah:** kesalahan yang berulang perlu dilatih.
- **Hasil:** label otomatis bila polanya jelas, bisa diubah pengguna; backlog berprioritas dengan jadwal review.
- **Batasan:** sebagian label hanya bisa dipilih manual. Pengingat hanya di aplikasi.
- **Bukti:** `471e193`, `b9508b7`; `src/grading/labels.ts`, `src/rounds/backlog.ts`.

### F8. AI
- **Masalah:** variasi soal dan bantuan saat buntu.
- **Hasil:** belum dibuat. Kriteria selesai: soal berskor hanya bila kuncinya dibuktikan engine, tutor tidak bisa mengubah skor, dan ada batas biaya.
- **Batasan:** latihan harus tetap berjalan tanpa AI.
- **Bukti:** tidak ada.

### F9. Interview
- **Masalah:** perlu latihan di bawah waktu dengan pola tersembunyi.
- **Hasil:** satu soal kode, 25, 35, atau 45 menit, catatan per tahap, tautan LeetCode dengan tanda selesai.
- **Batasan:** tanpa masukan AI; catatan dari dua perangkat saling menimpa.
- **Bukti:** `2733c48`; `src/app/[locale]/interview`, `tests/interview.test.ts`.

### F10. Impor dan ekspor
- **Masalah:** progres perlu bisa dicadangkan dan dipindahkan.
- **Hasil:** ekspor JSON dan Markdown; impor JSON dengan validasi, pratinjau, dan konfirmasi.
- **Batasan:** impor hanya ke akun tanpa progres; ukuran dibatasi 8 MB.
- **Bukti:** `b117de4`, `054e96a`; `src/rounds/backup.ts`, `tests/backup.test.ts`.

### F11. History dan kerjakan ulang
- **Masalah:** jawaban lama perlu bisa ditinjau.
- **Hasil:** daftar dengan pencarian dan filter; soal tersimpan sebagaimana dikerjakan; percobaan ulang terpisah.
- **Batasan:** putaran impor dari sebelum aplikasi hanya punya skor.
- **Bukti:** `911c040`, `054e96a`; `src/rounds/retry.ts`, `src/rounds/filter.ts`.

### F12. Admin
- **Masalah:** soal yang salah perlu dilaporkan.
- **Hasil:** laporan soal oleh pengguna dan daftar di `/admin`.
- **Batasan:** 200 laporan teratas.
- **Bukti:** `a1d2503`; `src/rounds/report.ts`, `tests/report.test.ts`.

### F13. Empat bahasa pemrograman
- **Masalah:** pengguna belajar dengan bahasa yang berbeda.
- **Hasil:** engine, teori, dan soal TypeScript, Python, Java, dan Go. Putaran memakai bahasa saat dimulai.
- **Batasan:** tiap engine hanya subset.
- **Bukti:** `c11a162`, `b7c9e46`, `23766e9`, `74b2282`, `786ac27`, `815d9fa`.

### F14. Halaman utama dan demo
- **Masalah:** pengunjung perlu memahami produk sebelum mendaftar.
- **Hasil:** penjelasan dan satu tebakan interaktif; pengguna yang sudah login diarahkan ke dashboard.
- **Batasan:** demo tidak menyimpan hasil.
- **Bukti:** `0adaa2e`, `1acc50e`; `src/app/[locale]/page.tsx`.

### F15. 15 soal per level per bahasa
- **Masalah:** enam soal per level cepat berulang.
- **Hasil:** 85 level, masing-masing 15 soal per bahasa.
- **Batasan:** kebenaran penjelasan tidak bisa dibuktikan tes.
- **Bukti:** `ad1ecde`, `162199e`, `7345dbf`, `4b5b2e0`; `tests/variants.ts`.

### F16. Playground dan tes penempatan
- **Masalah:** perlu mencoba kode sendiri dan mencari titik mulai.
- **Hasil:** playground di browser; tes penempatan dari sepuluh topik yang menyarankan level awal.
- **Batasan:** tes penempatan tidak mengubah status level.
- **Bukti:** `054e96a`; `src/rounds/placement.ts`.
