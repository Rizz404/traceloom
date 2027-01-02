# Studi kasus: TraceLoom

## Ringkasan

TraceLoom adalah aplikasi belajar DSA yang menilai jawaban dengan menjalankan kode. Empat bahasa dijalankan oleh interpreter subset buatan sendiri yang menghasilkan jejak eksekusi yang sama bentuknya.

## Latar belakang

Latihan tracing yang dicatat manual mudah salah hitung, dan penjelasan teks tidak memperlihatkan di baris mana pemahaman mulai meleset.

## Peranku

Solo developer: produk, engine, penilaian, antarmuka, konten, dan pipeline rilis.

## Tantangan dan solusi

### Engine harus berperilaku seperti bahasa aslinya

**Masalah:** nilai menjadi salah bila interpreter berbeda dari bahasa asli, termasuk pada hal yang memang acak seperti urutan map di Go.

**Solusi:** program uji dan soal dibandingkan dengan runtime asli. Engine Go mengulang program yang menelusuri map dengan urutan lain dan menandai output yang berubah.

**Hasil:** soal yang kuncinya bergantung pada urutan tidak tentu ditolak.

**Bukti:** `c11a162`, `23766e9`, `786ac27`; `src/engine/go/index.ts`, `tests/engine`.

### Batas eksekusi tidak boleh menghukum program yang wajar

**Masalah:** operasi seperti `push`, `pop`, dan pencarian key dihitung sebanding ukuran datanya, sehingga loop biasa bisa mencapai batas.

**Solusi:** method berwaktu konstan dikenai biaya tetap; method yang menelusuri data tetap dihitung penuh.

**Hasil:** kedua perilaku dikunci dengan tes.

**Bukti:** `b2e779f`; `tests/engine/safety.test.ts`.

### Penelusuran tidak boleh melompati baris

**Masalah:** panggilan yang tidak mengubah apa pun, misalnya menambah anggota set yang sudah ada, tidak menghasilkan langkah sehingga barisnya hilang dari penelusuran.

**Solusi:** pernyataan yang hanya berupa panggilan selalu mendapat satu langkah.

**Hasil:** urutan baris yang sama diuji untuk TypeScript, Python, dan Java.

**Bukti:** `4a9975b`; `tests/engine/calls.test.ts`.

### Slice Go hilang jejaknya setelah fungsi library

**Masalah:** setelah slice dikirim ke fungsi library, perubahan berikutnya tidak lagi terlihat di trace.

**Solusi:** saat scope ditutup, hanya variabel yang tercatat di trace yang melepas slice-nya.

**Hasil:** diuji dengan `sort.Ints`, `sort.Slice`, `slices.Reverse`, dan `slices.Contains`.

**Bukti:** `e57c0e1`; `tests/engine/go/trace.test.ts`.

## Hasil

Aplikasi memuat 85 level dengan teori dan soal dalam empat bahasa pemrograman dan dua bahasa antarmuka. Tidak ada data pengguna atau benchmark yang diklaim.

## Langkah berikutnya

Fitur AI (pembuatan soal dan tutor), putar otomatis dan pohon rekursi pada visualisasi, serta sinkron preferensi. Lihat [PRD.md](PRD.md).
