# PRD — TraceLoom, Aplikasi Pembelajaran DSA

**Tanggal:** 30 Desember 2026
**Status:** Disetujui
**Nama aplikasi:** TraceLoom **[Disepakati]**; domain ditentukan nanti dan dibaca dari konfigurasi
**Sumber:** dokumen roadmap pribadi pemilik, tidak disertakan di repository

Label keputusan: **[Disepakati]** berasal dari jawaban user atau dokumen roadmap. **[Usulan]** adalah default dari penyusun dan boleh diubah.

## 1. Ringkasan

Aplikasi web untuk belajar DSA dengan TypeScript, lalu Python, Java, dan Go, dari fundamental sampai simulasi interview. Siklusnya: teori, tiga soal yang tampil satu per satu, evaluasi, lalu penguatan kelemahan.

Pembedanya: jawaban soal kode diperiksa dengan **menjalankan kode**, bukan dengan pendapat AI. Aplikasi menunjukkan langkah pertama tempat penelusuran pengguna mulai berbeda dari eksekusi sebenarnya.

## 2. Masalah

- Progres disimpan manual di Markdown dan dipindahkan antarsesi AI. Rekap manual rawan salah hitung.
- Kesalahan umum saat tracing memiliki pola: output terlewat, nilai cetak terakhir disamakan dengan nilai akhir, salah binding, salah alur `break`/`continue`, dan rumus tidak konsisten dengan hitungan.
- Penjelasan teks saja tidak memperlihatkan perubahan state.
- Penilaian AI dapat salah.

## 3. Tujuan dan ukuran keberhasilan

| Tujuan | Ukuran |
|---|---|
| Penilaian dapat dipercaya | Engine cocok dengan Node.js pada seluruh soal kode kurasi dan korpus uji |
| Belajar dapat dilanjutkan di mana saja | Draf dan progres yang tersimpan muncul di perangkat lain setelah halaman dimuat ulang |
| Kelemahan tertangani | Setiap kesalahan yang dikenali memiliki label dan dapat dilatih ulang |
| Riwayat jujur | Skor lama tidak berubah saat pengguna melanjutkan atau mengulang level |
| Biaya terkendali | Pemakaian key server tidak melewati batas bulanan |

### Bukan tujuan

- Leaderboard, XP, fitur sosial, pembayaran, dan aplikasi mobile native.
- Bahasa latihan selain TypeScript, Python, Java, dan Go untuk saat ini. JavaScript dan C++ dapat menyusul.
- Mode offline penuh.
- Menyalin soal LeetCode. Aplikasi memakai soal asli dan hanya menautkan ke LeetCode.

## 4. Pengguna

- **Pemilik:** pembuat aplikasi, dengan progres awal dari dokumen roadmap.
- **Pengguna publik:** sedikit orang, tanpa pemasaran. **[Disepakati]**
- **Pengunjung:** dapat mencoba demo tanpa akun. Hasilnya tidak disimpan dan tidak memakai AI. **[Usulan]**
- **Admin:** akun GitHub pemilik, ditentukan lewat env.

## 5. Keputusan produk

| Topik | Keputusan | Status |
|---|---|---|
| Pendaftaran | Bebas, login GitHub saja | Disepakati |
| Perangkat | Sinkron semua perangkat, web responsif | Disepakati |
| Peran AI | Membuat soal dan menjadi tutor | Disepakati |
| Biaya AI | Kuota kecil dari pemilik, atau key milik pengguna | Disepakati |
| AI server | OmniRoute di VPS yang sama, hanya model dari API key resmi | Disepakati |
| Key pengguna | OpenRouter, OpenAI, Google Gemini, dan Groq | Disepakati |
| Batas biaya AI | Maksimal US$10 per bulan untuk semua pemakaian server | Disepakati |
| Materi | Seluruh 10 fase pada rilis pertama, 6 soal kurasi per level | Disepakati |
| Tinjauan konten | Validasi otomatis untuk semua, ditambah sampel per fase oleh pemilik | Disepakati |
| Pengguna baru | Semua level terbuka, tes penempatan opsional | Disepakati |
| Bantuan sebelum kirim | Klarifikasi dan petunjuk bertahap; dicatat tanpa mengurangi skor | Disepakati |
| Pengingat review | Dashboard saja | Disepakati |
| Mode latihan | Lanjut dan random; random dapat mengikuti progress atau bebas | Disepakati |
| Efek mode random | Tidak mengubah status level; kesalahan dapat menjadi saran backlog | Disepakati |
| History | Setiap soal terkirim dapat dilihat dan dikerjakan ulang | Disepakati |
| Repository | Publik; kunci soal boleh terbuka | Disepakati |
| Lisensi | MIT untuk kode; hak cipta materi dan soal tetap dilindungi | Disepakati |
| Arah visual | Diputuskan melalui proses Impeccable | Disepakati |
| Bahasa aplikasi | Indonesia dan Inggris | Disepakati |
| Bahasa pemrograman | TypeScript, lalu Python, Java, dan Go untuk semua 10 fase | Disepakati |
| Tampilan soal | Satu soal per layar; ketiganya dikirim bersama | Disepakati |
| Halaman utama | Penjelasan untuk pengunjung; pengguna yang sudah login langsung ke dashboard | Disepakati |
| Trace table | Wajib pada topik backlog, opsional di tempat lain | Disepakati |
| Stack | Next.js dan PostgreSQL | Disepakati |
| Hosting | VPS lama dengan Docker, memakai reverse proxy yang sudah ada | Disepakati |

## 6. Aturan belajar

Semua aturan ini **[Disepakati]** di dokumen roadmap, kecuali yang ditandai lain.

1. Pada mode lanjut, teori ditampilkan sebelum soal pada level baru.
2. Satu putaran berisi tepat tiga soal, ditampilkan satu per satu dan dikirim bersama. Kerjakan ulang dari history bukan putaran.
3. Evaluasi muncul setelah ketiga jawaban dikirim.
4. Putaran yang belum dikirim bukan putaran bernilai nol.
5. Skor putaran adalah jumlah soal yang benar lengkap, 0–3. Nilai subpertanyaan disimpan terpisah.
6. Pertanyaan klarifikasi tidak dihitung sebagai percobaan.
7. Pengguna yang memutuskan naik, tetap, turun, mengulang, atau melewati level. Aplikasi hanya memberi saran.
8. Melanjutkan tanpa 3/3 menghasilkan status `DILANJUTKAN` dan tidak mengubah skor.
9. Pengguna boleh meminta soal tambahan walaupun sudah lulus.
10. Brute force yang benar tetap benar. Saran optimasi ditampilkan terpisah.
11. Level yang pernah `LULUS` tetap lulus saat latihan ulang bernilai rendah, tetapi topiknya dapat masuk backlog. **[Usulan]**
12. Jika soal kurasi suatu level sudah habis, soalnya boleh muncul lagi dalam putaran baru. Putaran itu ditandai sebagai soal ulang, dan skor 3/3 tetap menghasilkan `LULUS`. **[Disepakati]**

Status level: `BELUM`, `AKTIF`, `LULUS`, `DILANJUTKAN`, `DITUNDA`, `SKIP`.

Semua level terbuka untuk pengguna baru. Aplikasi menyarankan urutan tanpa menguncinya. Tes penempatan opsional memakai soal kurasi dan hanya menyarankan titik awal; hasilnya tidak mengubah status level menjadi `LULUS`. **[Disepakati]**

## 7. Fitur

### F1. Akun

- Login dan logout dengan GitHub.
- Preferensi bahasa dan tema terang, gelap, atau mengikuti sistem.
- Ekspor seluruh data pribadi dan hapus akun beserta datanya.
- Reset progres tanpa menghapus akun: putaran, riwayat, status level, backlog, dan tanda LeetCode dihapus setelah konfirmasi. Akun, pengaturan, dan laporan soal tetap ada, dan impor dapat langsung dipakai. **[Disepakati]**

### F2. Dashboard

- Tombol utama **Lanjut** untuk melanjutkan berdasarkan progres.
- Tombol **Random** dengan pilihan sesuai progress atau bebas. Pilihan dan filter terakhir diingat. **[Usulan]**
- Posisi sekarang, skor terbaru, backlog prioritas, dan review yang jatuh tempo.
- Tidak menampilkan persentase "penguasaan DSA", karena jumlah materi selesai bukan bukti penguasaan.

### F3. Roadmap

- 10 fase dan 50 topik, dengan level, status, dan riwayat skor.
- Setiap level menampilkan teori, riwayat putaran, catatan kesalahan, dan tindakan lanjutan.
- Halaman level dan hasil putaran punya tautan ke level sebelum dan sesudahnya. Setelah lulus, tombol utamanya langsung ke level berikutnya. **[Disepakati]**

### F4. Teori

- Penjelasan rinci, analogi, contoh kode, tabel penelusuran, dan kesalahan umum.
- Contoh kode dapat dijalankan langkah demi langkah.
- Tersedia dalam bahasa Indonesia dan Inggris.

### F5. Putaran latihan

- Tiga soal, satu per layar, dengan navigasi bebas, simpan otomatis, dan satu tombol kirim. Tes penempatan memakai pola yang sama.
- Daftar soal dan tombol tetap terlihat saat digulir. Di layar lebar, kode juga tetap terlihat. **[Disepakati]**
- Shortcut keyboard: `Ctrl+Enter` untuk tombol utama (lanjut, kirim, atau jalankan kode), `Ctrl+Shift+Enter` untuk kembali, `1-9` untuk memilih jawaban, panah kiri dan kanan untuk jalan per langkah, `N` untuk level berikutnya, dan `?` untuk daftar shortcut. Shortcut satu tombol tidak aktif saat mengetik dan bisa dimatikan. **[Disepakati]**
- Peringatan jika ada jawaban kosong, dengan jalan langsung ke soal itu.
- Hasil per soal dan subpertanyaan, disertai penjelasan.
- Checklist mental dari dokumen roadmap tersedia saat mengerjakan.

**Mode latihan [Disepakati]**

| Aturan | Lanjut | Random sesuai progress | Random bebas |
|---|---|---|---|
| Sumber soal | Level aktif | Level `LULUS`, `DILANJUTKAN`, `DITUNDA`, dan `AKTIF` | Seluruh 10 fase |
| Pemilihan | Mengikuti roadmap | Acak, topik backlog lebih sering muncul | Acak, dengan filter fase, topik, tipe soal, dan kesulitan |
| Mengubah status level | Ya, sesuai aturan belajar | Tidak | Tidak |
| Masuk history | Ya | Ya | Ya |
| Kesalahan menjadi saran backlog | Ya | Ya | Ya |

- Level `SKIP` dan `BELUM` tidak muncul pada random sesuai progress.
- Random bebas memberi tahu bahwa soal dapat melampaui materi yang sudah dipelajari. Tautan teori tersedia, tetapi teori tidak wajib dibuka dulu.
- Putaran random tetap berisi tiga soal dan boleh mencampur beberapa level. Fase dan topiknya baru ditampilkan setelah dikirim, kecuali pengguna memilihnya lewat filter. **[Usulan]**
- Soal yang paling jarang dikerjakan didahulukan, lalu diacak. Satu putaran tidak memuat soal yang sama dua kali. **[Disepakati]**
- Kombinasi tiga soal yang sudah pernah dikirim tidak muncul lagi selama masih ada kombinasi lain. **[Disepakati]**
- Soal predict output dan trace dapat memakai nilai baru di setiap putaran. Kuncinya dihitung engine, dan penjelasannya mengikuti nilai itu. History menyimpan nilai yang dikerjakan. **[Disepakati]**
- Editor kode memberi saran sesuai bahasa soal. Saran bisa dimatikan, dan pilihannya diingat di perangkat itu. **[Disepakati]**
- Jika filter menghasilkan kurang dari tiga soal, aplikasi meminta pengguna melonggarkannya. **[Usulan]**
- Putaran lanjut dan random yang belum dikirim disimpan terpisah, sehingga memulai random tidak menghapus putaran aktif. **[Usulan]**
- Kedua mode dapat memakai soal kurasi dan AI. Aturan skor soal AI pada F8 tetap berlaku.

| Tipe soal | Cara penilaian |
|---|---|
| Konseptual | Kunci pada soal, berbentuk pilihan atau isian terstruktur |
| Predict output | Dibandingkan per baris dengan output engine |
| Trace table | Dibandingkan per checkpoint dengan state engine |
| Complexity | Hitungan, rumus, dan pertumbuhan dinilai terpisah |
| Debugging | Perbaikan dijalankan terhadap test case |
| Implementasi | Kode dijalankan terhadap test case terlihat dan tersembunyi |
| Pattern recognition | Kunci pola; penjelasan bebas hanya mendapat masukan AI, tanpa skor |

Trace table pendamping pada topik backlog wajib diisi, tetapi tidak memengaruhi skor 0–3. Kesalahannya dicatat sebagai label dan ditampilkan di hasil. Soal bertipe trace table tetap dinilai. **[Disepakati]**

**Aturan complexity**

- Unit operasi yang dihitung ditulis jelas pada soal.
- Rumus menerima bentuk setara, misalnya `2n+1`, `2*n + 1`, dan `n+n+1`.
- Rumus diuji pada beberapa nilai `n` dan dibandingkan dengan hitungan engine serta rumus kunci.
- Jika hitungan benar tetapi rumus salah, aplikasi menunjukkan nilai `n` tempat keduanya berbeda.
- Pola pertumbuhan soal kurasi memakai kunci kurasi, karena hasil eksekusi terbatas tidak membuktikan kompleksitas asimtotik. Untuk soal AI, kode dibatasi pada bentuk loop sederhana yang rumusnya dapat diturunkan dari struktur kode, lalu dicocokkan dengan hitungan engine.

### F6. Visualisasi eksekusi

- Maju, mundur, lompat, putar otomatis, dan pilihan kecepatan.
- Baris aktif, state, scope, call stack, heap/reference, dan output.
- Tiap binding memiliki identitas sendiri, sehingga `x` luar dan `x` dalam tampil sebagai kotak berbeda.
- Tampilan khusus untuk array, string, set, hash map, linked list, stack, queue, matriks, tree, graph, heap, trie, union find, pohon rekursi, dan tabel DP.
- Pada soal, visualisasi terbuka setelah putaran dikirim. Ini penguncian antarmuka, bukan perlindungan dari kecurangan.

### F7. Catatan kesalahan, backlog, dan review

- Label awal: `missed-output`, `output-order`, `last-log-vs-final-value`, `wrong-binding`, `loop-boundary`, `break-continue`, `nested-accumulator`, `return-vs-output`, `formula-constant`, `formula-inconsistent`, `growth-pattern`, `off-by-one`, `edge-case`.
- Engine memberi label hanya jika polanya jelas. Label dari AI ditandai sebagai dugaan.
- Pengguna dapat mengubah label dan prioritas.
- Topik disarankan masuk backlog jika label yang sama muncul dua kali dalam lima putaran terakhir. Pengguna mengonfirmasi. **[Disepakati]**
- Topik disarankan keluar dari backlog setelah dua putaran 3/3 pada hari berbeda. Pengguna mengonfirmasi. **[Disepakati]**
- Review yang jatuh tempo hanya diingatkan di dashboard. **[Disepakati]**
- Jadwal review dimulai 1, 3, 7, lalu 14 hari. Jawaban salah mengembalikan interval ke 1 hari. **[Usulan]**
- Putaran penguatan memakai pendekatan berbeda, misalnya dua kode yang hanya berbeda posisi `log` dan `break`.

### F8. AI

**Pembuatan soal**

- Input: level, konsep yang diizinkan, label kelemahan, tipe soal, bahasa, dan contoh soal kurasi.
- Output wajib mengikuti skema. Kode harus lolos parser, batas eksekusi, dan pemeriksaan konsep.
- Kunci output dan state selalu dihitung ulang oleh engine.
- Soal AI ikut skor hanya jika kuncinya dapat dibuktikan engine. **[Disepakati]** Rinciannya **[Usulan]**:
  - Ikut skor: predict output, trace table, serta complexity yang memenuhi batas bentuk loop pada F5. Soal complexity lain menjadi latihan tanpa skor.
  - Latihan tanpa skor: konseptual, pattern recognition, debugging, dan implementasi. Engine dapat menjalankan solusi acuan AI, tetapi tidak dapat membuktikan solusi itu sesuai dengan maksud soal.
- Putaran berskor hanya berisi soal yang boleh diberi skor. Putaran latihan ditandai terpisah dan tidak mengubah status level.
- Jika dua percobaan gagal, aplikasi memakai soal kurasi. Kegagalan AI tidak boleh menghentikan latihan.

**Tutor**

- Sebelum putaran dikirim, tutor hanya menerima soal, draf jawaban, dan catatan kelemahan yang relevan. Hasil engine dan langkah berbeda pertama baru ditambahkan setelah pengiriman.
- Sebelum putaran dikirim, tutor memberi klarifikasi dan petunjuk bertahap. Kunci tidak dimasukkan ke prompt, dan tutor diarahkan untuk tidak memberi jawaban. Model tetap bisa menyimpulkannya sendiri, jadi ini bukan jaminan mutlak.
- Pemakaian petunjuk dicatat dan terlihat di hasil, tanpa mengurangi skor.
- Setelah dikirim, tutor boleh menjelaskan penuh.
- Percakapan disimpan sampai pengguna menghapusnya.
- Tutor tidak dapat mengubah skor atau progres.

**Biaya**

- Kuota server: 5 pembuatan putaran dan 20 pesan tutor per pengguna per hari. **[Disepakati]** Hari berganti pukul 00.00 WIB. **[Usulan]**
- Admin bebas dari batas harian, tetapi ikut batas bulanan. **[Disepakati]**
- Total pemakaian server maksimal US$10 per bulan. Saat habis, soal kurasi dan key pengguna tetap berfungsi.
- Biaya dihitung dari token dan daftar harga model di konfigurasi. Perkiraan biaya tertinggi dipesan sebelum request, lalu disesuaikan setelah selesai. Model tanpa harga ditolak.
- Batas belanja juga dipasang di akun provider jika tersedia, sebagai pengaman kedua.
- OmniRoute memakai key khusus aplikasi yang hanya mengizinkan model dari API resmi. Akun langganan pribadi tidak boleh melayani aplikasi ini.
- Kuota dikurangi secara atomik sebelum request, lalu dikembalikan jika provider gagal.
- Pengguna dapat menyimpan, mengganti, dan menghapus key sendiri. Key tidak pernah ditampilkan kembali.
- Provider untuk key pengguna: OpenRouter, OpenAI, Google Gemini, dan Groq. Request dikirim langsung ke provider, tidak melalui OmniRoute. URL bebas tidak diterima, karena server dapat disalahgunakan untuk mengakses jaringan internal.

### F9. Interview

- Soal campuran dengan pola yang disembunyikan.
- Simulasi berwaktu: klarifikasi, pendekatan, implementasi, edge case, dan analisis kompleksitas.
- Test case menentukan correctness. AI memberi masukan tentang reasoning, readability, dan komunikasi.
- Tersedia tautan latihan LeetCode dan pencatatan penyelesaian manual.

### F10. Impor dan ekspor

- Ekspor JSON untuk cadangan lengkap dan Markdown untuk handoff ke sesi AI lain.
- Impor JSON dengan validasi, pratinjau, dan konfirmasi. Impor tidak menimpa data secara diam-diam.
- Progres awal pemilik dikonversi sekali menjadi JSON dan diperiksa terhadap rekap di dokumen roadmap pribadi: jumlah putaran dan soal, status tiap level, serta posisi terakhir. Angkanya tidak ditulis di repository.

File progres pribadi diimpor lewat aplikasi dan tidak pernah masuk repository publik. Tiga soal dari putaran yang belum dijawab diimpor apa adanya, tanpa memperlihatkan kunci. Riwayat lama hanya memiliki skor, bukan jawaban per soal.

### F11. History soal

- Setiap soal yang pernah dikirim dapat dibuka lagi, dari mode lanjut, random, penguatan, maupun interview. **[Disepakati]**
- Detailnya memuat soal versi saat dikerjakan, jawaban, hasil per bagian, penjelasan, label kesalahan, jumlah petunjuk, visualisasi, dan chat tutor yang belum dihapus.
- Daftar dapat dicari dan difilter menurut mode, fase, topik, tipe soal, hasil, label kesalahan, dan tanggal. **[Usulan]**
- Soal dapat dikerjakan ulang satu per satu. Jawaban lama disembunyikan sampai percobaan baru dikirim. **[Disepakati untuk kerjakan ulang; penyembunyian jawaban adalah usulan]**
- Percobaan ulang disimpan terpisah dan terhubung ke soal asal. Percobaan ini tidak dihitung sebagai putaran, serta tidak mengubah skor lama atau status level.
- Percobaan lama untuk soal yang sama dapat dibandingkan.
- Putaran sebelum aplikasi dipakai hanya menampilkan skor, karena isi soal dan jawabannya tidak ada di dokumen roadmap.

### F12. Admin

- Pemakaian AI, sakelar mematikan AI server, dan daftar laporan soal.
- Pengguna dapat melaporkan soal atau terjemahan yang salah.
- Konten kurasi dikelola sebagai file di repository. Tidak ada CMS.

### F13. Bahasa pemrograman

- Urutan: Python, Java, lalu Go. Setiap bahasa dirilis terpisah setelah teori dan soal 10 fasenya lengkap dan lulus tes. **[Disepakati]**
- Pengguna memilih bahasa pemrograman terpisah dari bahasa aplikasi. Pilihan ini berlaku untuk teori, soal, dan playground. **[Usulan]**
- Progres per level berlaku untuk semua bahasa. Putaran yang sudah dimulai dan riwayat tetap memakai bahasa awalnya. **[Usulan]**
- Soal yang hanya bermakna di satu bahasa diganti dengan soal setara, bukan diterjemahkan mentah. **[Usulan]**

## 8. Cakupan materi

| Fase | Topik | Jumlah |
|---|---|---:|
| 1 | Variables, Operators, Conditional, Looping, Function, Tracing | 6 |
| 2 | Time, Space, Big O, Best/Average/Worst Case | 4 |
| 3 | Array, String, Set, Hash Map, Linked List, Stack, Queue | 7 |
| 4 | Linear, Binary, Bubble, Selection, Insertion, Merge, Quick | 7 |
| 5 | Two Pointers, Sliding Window, Prefix Sum, Frequency Counter, Fast & Slow Pointers | 5 |
| 6 | Recursion, Call Stack, Backtracking, Combination & Permutation | 4 |
| 7 | Binary Tree, BST, Graph, BFS, DFS, Topological Sort | 6 |
| 8 | Heap & Priority Queue, Trie, Union Find | 3 |
| 9 | Greedy, Memoization, Dynamic Programming, Shortest Path | 4 |
| 10 | Pattern Recognition, Mixed Problems, LeetCode, Interview Simulation | 4 |

Fase 1 mempertahankan 17 level yang ada. Topik lain mendapat 1–3 level sesuai kesulitan.

**Batas minimum konten [Disepakati]:** setiap level memiliki teori dua bahasa, satu contoh yang dapat dijalankan jika relevan, dan enam soal kurasi, yaitu dua putaran. Targetnya 15 soal per level dan bahasa, dikerjakan per fase; Fase 1 sampai 7 sudah lengkap. Dengan rata-rata dua level untuk 44 topik di Fase 2–10, perkiraannya sekitar 105 level dan 630 soal. AI menambah variasi setelah itu.

**Tinjauan konten [Disepakati]:** seluruh kunci kode divalidasi dengan eksekusi. Pemilik meninjau sampel tiap fase: satu level lengkap dan enam soal dari level lain **[Usulan]**. Jika sampel memuat kesalahan konsep, seluruh fase itu diperiksa ulang.

Setiap soal memiliki ID dan versi. Percobaan menyimpan salinan soal yang dikerjakan, sehingga revisi konten tidak mengubah riwayat.

## 9. Halaman

1. Landing dan demo
2. Dashboard
3. Roadmap
4. Detail level dan teori
5. Putaran latihan
6. Hasil dan visualisasi
7. Backlog dan review
8. History dan detail soal
9. Playground kode
10. Interview
11. Pengaturan
12. Admin

Pada HP, kode, jawaban, dan visualisasi memakai tab. Trace table dapat diisi per langkah agar tidak memerlukan tabel lebar. Implementasi kode panjang tetap bisa dikerjakan di HP, tetapi dioptimalkan untuk laptop.

### Arah desain

Arah visual ditetapkan lewat proses Impeccable pada tahap fondasi, lalu dicatat di `PRODUCT.md` dan `DESIGN.md`. PRD ini tidak mengunci warna, font, atau gaya. Batasannya:

- Landing menjelaskan apa itu TraceLoom, untuk siapa, dan cara kerjanya, lalu mengajak pengunjung mencoba demo.
- Desain ulang kedua: pemilik memilih satu dari tiga arah yang berbeda dalam warna, tata letak, ilustrasi, dan gerak. Biru-kuning menyala dan hijau kusam tidak dipakai lagi. **[Disepakati]**
- Dashboard, latihan, dan admin mengutamakan penyelesaian tugas, konsistensi, dan keterbacaan.
- Teori mengutamakan kenyamanan membaca lama.
- Kode, state, dan output tetap menjadi pusat perhatian saat latihan. Animasi harus menjelaskan perubahan state.
- Pemilik menyetujui arah visual sebelum seluruh halaman dibangun. **[Usulan]**

## 10. Arsitektur

```text
Browser
  ├─ UI Next.js
  └─ Web Worker: engine untuk visualisasi dan playground
          │
Next.js di VPS
  ├─ Autentikasi, progres, kuota
  ├─ Worker thread: engine yang sama untuk penilaian
  ├─ Adapter AI
  │    ├─ key server ──> OmniRoute (jaringan internal) ──> API resmi
  │    └─ key pengguna ──> OpenRouter / OpenAI / Gemini / Groq
  └─ PostgreSQL
```

| Kebutuhan | Pilihan [Usulan] |
|---|---|
| Aplikasi | Next.js App Router, TypeScript, output `standalone` |
| Database | PostgreSQL dengan Drizzle |
| Autentikasi | Better Auth dengan GitHub |
| Dua bahasa | next-intl |
| Konten | MDX untuk teori, data tervalidasi untuk soal |
| Editor kode | CodeMirror |
| Pengujian | Vitest dan Playwright |

Dokumentasi Better Auth (GitHub, App Router), next-intl, dan output `standalone` Next.js sudah diperiksa. Versi pasti dikunci saat implementasi. Drizzle, CodeMirror, dan alat uji belum diperiksa ulang.

### Engine eksekusi

Satu engine dipakai di browser dan server. Engine memakai parser yang sudah ada, lalu menjalankan subset TypeScript melalui interpreter kecil tanpa `eval`, `Function`, atau akses host. Kode pengguna tidak pernah dijalankan langsung oleh Node.js server.

- **Subset:** variabel, scope, operator, conditional, loop, switch, function, closure, recursion, array, object, class dasar, destructuring, spread, `Map`, `Set`, serta method array/string/Math yang dipakai materi.
- **Tidak didukung:** modul, DOM, jaringan, timer, async, regex, dan generator. Sintaks ini ditolak dengan pesan jelas.
- **Tipe:** anotasi TypeScript dihapus, bukan diperiksa. Ini harus dijelaskan di editor.
- **Batas:** panjang kode, jumlah langkah, kedalaman call stack, ukuran output, memori state, dan waktu.
- **Keluaran:** output, event per langkah, snapshot scope/stack/heap, jumlah operasi, dan error.

Alternatif yang ditemukan:

| Proyek | Lisensi | Catatan |
|---|---|---|
| `augustoamaro/underhood` | MIT | Paling dekat dengan kebutuhan: interpreter TypeScript, snapshot, dan uji pembanding Node. Masih baru |
| `tntetsu/JSInterpreter` | MIT | Memiliki step-back dan trace table. Callback native seperti `map` tidak didukung |
| `ctnelson1997/_tutor` | GPL-3.0 | Hindari menyalin kode karena kewajiban lisensinya |

**Hasil spike [Disepakati]:** TraceLoom memakai interpreter sendiri di `src/engine`, dengan parser Babel. `underhood` cocok dengan Node.js pada 37 dari 45 program uji dari 10 fase. Sisanya ditolak karena batas ukuran atau sintaks yang belum didukung, dan kodenya juga memuat simulasi React, DOM, dan async yang tidak diperlukan.

**Bahasa lain:** Python, Java, dan Go masing-masing memakai parser dan interpreter subset sendiri dengan keluaran trace yang sama, sehingga penilaian dan visualisasi dipakai bersama. Kode pengguna tetap tidak pernah dijalankan langsung di server. Batas eksekusi berlaku sama untuk semua bahasa.

## 11. Data utama

| Entitas | Isi |
|---|---|
| `user`, `session`, `account` | Dikelola library autentikasi |
| `user_settings` | Bahasa, tema, preferensi trace |
| `user_ai_key` | Provider, key terenkripsi, empat karakter terakhir |
| `level_progress` | Status, waktu, dan keputusan pengguna |
| `round` | Mode, filter random, level (kosong jika campuran), nomor, jenis, status, skor, sumber, waktu kirim |
| `round_question` | Level, salinan soal, urutan, jawaban, hasil, jumlah petunjuk, revisi draf |
| `question_retry` | Soal asal, jawaban, hasil, jumlah petunjuk, waktu kirim |
| `mistake` | Label, bukti, sumber, dan soal terkait |
| `backlog_item` | Topik, prioritas, status, jadwal review |
| `generated_question` | Isi, hasil validasi, dan status laporan |
| `tutor_message` | Percakapan per soal |
| `ai_usage` | Pengguna, jenis, model, token, biaya dipesan, biaya akhir, sumber key, waktu |
| `content_report` | Soal, alasan, dan status |

Aturan integritas:

- Pengiriman putaran bersifat idempoten. Klik ganda tidak menghasilkan dua percobaan.
- Penilaian dan pembaruan progres terjadi dalam satu transaksi.
- Jika dua perangkat mengubah draf yang sama, revisi lama ditolak dan pengguna memilih versi yang dipakai.
- Rekap dihitung dari putaran, bukan disimpan sebagai angka terpisah.

## 12. Kebutuhan nonfungsional

### Keamanan dan privasi

- Setiap query data pribadi dibatasi oleh ID pengguna dari sesi.
- Key pengguna dienkripsi dengan AES-256-GCM. Kunci enkripsi berada di env dan tidak ikut backup database.
- Key, token, dan isi header rahasia tidak masuk log.
- Rate limit berlaku pada login, eksekusi server, pengiriman, dan AI.
- Markdown dari AI disanitasi. HTML mentah tidak dirender.
- Repository publik dipindai untuk rahasia dan data pribadi. Contoh env hanya berisi nilai kosong.
- Isi soal dan pesan pengguna diperlakukan sebagai data yang tidak tepercaya dalam prompt.
- Halaman privasi menjelaskan bahwa jawaban dan chat dikirim ke provider AI saat fitur AI dipakai.

### Aksesibilitas

- Target WCAG 2.2 AA.
- Seluruh alur dapat dipakai dengan keyboard.
- Visualisasi memiliki deskripsi teks per langkah dan tidak hanya mengandalkan warna.
- `prefers-reduced-motion` dihormati.

### Performa

- Trace 5.000 langkah tetap dapat digeser tanpa membekukan halaman.
- Penilaian putaran tanpa AI selesai kurang dari 2 detik pada persentil 95 di VPS target.
- Infinite loop dihentikan dan memberi pesan yang berguna.

### Operasional

- Docker Compose untuk aplikasi dan PostgreSQL. Database tidak dibuka ke internet.
- HTTPS melalui reverse proxy yang sudah berjalan di VPS, tanpa mengganggu layanan lain.
- Sebelum deploy, periksa RAM, disk, jenis proxy, dan akses internal ke OmniRoute. Batas memori kontainer ditetapkan dari hasilnya.
- Health check, log terstruktur, dan migrasi database eksplisit saat deploy.
- `pg_dump` harian, retensi 14 hari, satu salinan di luar VPS, dan uji restore sebelum rilis. **[Usulan]**

## 13. Pengujian dan kriteria penerimaan

1. Setiap soal kode kurasi dijalankan di engine dan Node.js. Outputnya harus sama.
2. Seluruh kunci konten lolos validasi otomatis, termasuk rumus pada beberapa nilai `n`.
3. Kedua bahasa memiliki kunci terjemahan dan ID konten yang sama.
4. Tiga soal Time Complexity dari putaran yang diimpor dapat dikerjakan, dikirim sekaligus, dan dinilai per bagian A/B/C.
5. Jawaban `n²` untuk loop `3 × n` ditandai salah dengan contoh nilai pembanding.
6. Soal shadowing memperlihatkan dua binding berbeda dan menunjukkan langkah pertama yang salah.
7. Memilih lanjut pada skor 2/3 menghasilkan `DILANJUTKAN`; skor tetap 2/3.
8. Trace table wajib muncul pada topik backlog dan opsional pada topik lain.
9. Draf dari laptop dapat dilanjutkan di HP. Konflik draf tidak menghapus jawaban.
10. Pengguna A tidak dapat membaca atau mengubah data pengguna B.
11. Kuota harian dan batas US$10 tidak terlewati oleh request paralel, termasuk dari akun admin.
12. Saat provider AI mati, putaran kurasi, penilaian, dan visualisasi tetap berjalan.
13. Impor progres awal menghasilkan tepat angka pada rekap roadmap pribadi.
14. Infinite loop dan recursion tanpa base case tidak menghentikan browser atau server.
15. Backup dapat dipulihkan ke database kosong.
16. Putaran latihan AI tanpa skor tidak mengubah status level.
17. Backlog hanya berubah setelah pengguna mengonfirmasi saran.
18. Key OmniRoute aplikasi ditolak saat meminta model di luar daftar API resmi.
19. Tes penempatan dapat dilewati dan tidak menghasilkan status `LULUS`.
20. Random sesuai progress tidak pernah memuat level `BELUM` atau `SKIP`.
21. Random bebas dapat memuat level `BELUM` dan selalu mematuhi filter.
22. Skor random berapa pun tidak mengubah status level, tetapi kesalahannya tercatat.
23. Memulai putaran random tidak menghapus draf mode lanjut.
24. History menampilkan soal versi saat dikerjakan, walaupun konten kurasinya sudah direvisi.
25. Kerjakan ulang membuat percobaan baru tanpa mengubah skor, hasil lama, atau jumlah putaran.
26. Setelah reset progres, akun tetap ada, impor cadangan berhasil, dan data pengguna lain tidak berubah.
27. Kode kurasi Python, Java, dan Go menghasilkan output yang sama di engine dan di bahasa aslinya.
28. Putaran yang dimulai dalam satu bahasa tetap memakai bahasa itu setelah pengguna mengganti pilihan.

## 14. Urutan pengerjaan

Semua tahap termasuk rilis pertama. Urutan ini mengurangi risiko, bukan membagi produk menjadi MVP.

1. **Spike engine:** pilih adaptasi atau interpreter sendiri. Keputusan ini harus selesai sebelum UI latihan.
2. **Fondasi:** proyek, database, login, dua bahasa, arah visual Impeccable, dan design system.
3. **Engine dan penilaian:** seluruh tipe soal beserta uji pembanding.
4. **Alur belajar:** roadmap, teori, tes penempatan, mode lanjut dan random, hasil, visualisasi, history, dan impor progres.
5. **Penguatan:** label kesalahan, backlog, dan review.
6. **AI:** pembuatan soal, tutor, kuota, dan key pengguna.
7. **Konten:** Fase 1–10, dikerjakan per fase dengan validasi otomatis.
8. **Interview, admin, dan ekspor.**
9. **Pengerasan:** keamanan, aksesibilitas, performa, backup, dan persiapan deploy.

Konten Fase 1–2 dibuat bersama tahap 4 agar aplikasi dapat langsung dipakai belajar selama tahap berikutnya berjalan.

**Pembaruan 31 Desember 2026 [Disepakati]**, satu PR per tahap:

1. Alur: halaman utama, tampilan setelah login, soal satu per satu, dan reset progres.
2. Desain: tiga contoh arah, pilihan pemilik, lalu penerapan ke semua halaman.
3. Python, kemudian Java, kemudian Go: engine, uji pembanding, teori, dan soal 10 fase.

## 15. Risiko

| Risiko | Dampak | Penanganan |
|---|---|---|
| Engine berbeda dari JavaScript asli | Nilai salah | Subset ketat dan uji pembanding Node |
| Engine Python, Java, atau Go berbeda dari bahasa aslinya | Nilai salah | Subset ketat dan uji pembanding dengan runtime asli |
| Konten dua bahasa sangat banyak | Rilis lama atau mutu turun | Skema konten, validasi otomatis, dan tinjauan per fase |
| Penjelasan AI keliru | Salah konsep | Hasil engine menjadi acuan, soal kurasi, dan tombol lapor |
| Pendaftaran bebas disalahgunakan | Biaya dan beban server | Rate limit, kuota, batas bulanan, dan sakelar AI |
| Key pengguna bocor | Kerugian pengguna | Enkripsi, log bersih, dan opsi hapus |
| VPS gagal | Data hilang | Backup di luar VPS dan uji restore |
| OmniRoute memakai akun langganan untuk publik | Akun diblokir provider | Key khusus dan daftar model dari API resmi |
| Kunci soal terbuka di repo publik | Pengguna dapat mencontek | Diterima, karena aplikasi tidak memiliki ranking |

## 16. Hal yang ditunda

Tidak ada yang menghambat uji engine.

| Hal | Diputuskan paling lambat |
|---|---|
| Model AI dan daftar harganya | Sebelum tahap AI |
| Domain, termasuk cek ketersediaan di registrar | Sebelum deploy |
| Kapasitas VPS dan detail proxy | Sebelum deploy |
| Batas delivery: lokal, commit, push, PR, atau deploy | Saat implementasi dimulai |
