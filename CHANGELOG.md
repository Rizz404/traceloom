# Changelog

Belum ada versi atau tag rilis, sehingga perubahan dikelompokkan per tanggal.

## 2027-01-01

### Ditambahkan
- Sembilan soal baru di setiap level fase 5 sampai 10, sehingga semua level kini punya 15 soal per bahasa.

### Diperbaiki
- Penelusuran Go tetap mengikuti isi slice setelah slice itu dipakai fungsi library.

## 2026-12-31

### Ditambahkan
- Python, Java, dan Go: engine, teori, dan soal untuk setiap level.
- Sembilan soal baru di setiap level fase 1 sampai 4.
- Shortcut keyboard beserta daftarnya, saran kode di editor, urutan putaran acak, dan variasi nilai soal.
- Reset progres tanpa menghapus akun.

### Diubah
- Semua halaman didesain ulang dengan blok yang bergerak.
- Halaman utama menjelaskan aplikasi; soal tampil satu per satu; soal tetap terlihat saat digulir dan antar-level saling tertaut.

### Diperbaiki
- Baris yang hanya memanggil sesuatu tanpa mengubah state tidak lagi terlewat saat penelusuran.

## 2026-12-30

### Ditambahkan
- Aplikasi pertama: login GitHub, dua bahasa antarmuka, tema, dan demo.
- Roadmap, teori dan soal fase 1 sampai 10, putaran tiga soal, penilaian dengan menjalankan kode.
- Dashboard, mode random, history, kerjakan ulang, trace table, tes penempatan, dan playground.
- Label kesalahan, backlog dengan jadwal review, interview berwaktu, tautan LeetCode.
- Gambar struktur data, editor kode, dan laporan soal.
- Ekspor dan impor progres.
- Container Docker dan pipeline rilis.

### Diperbaiki
- `push`, `pop`, dan pencarian key tidak lagi menghabiskan batas operasi sebanding ukuran data.
- Navigasi, tabel, dan pilihan tetap terbaca di HP.

### Keamanan
- Response header keamanan dan batas permintaan penilaian.
