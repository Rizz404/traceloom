---
name: TraceLoom
description: Values are blocks that move, so a learner can see what the code does.
colors:
  # Source of truth: light-dark() pairs in src/app/globals.css. Bare name = light, -dark = dark.
  ground: "#e3eff2"
  ground-dark: "#0d1f26"
  panel: "#ffffff"
  panel-dark: "#17313b"
  bar: "#cfe4e9"
  bar-dark: "#1d3b46"
  ink: "#12303a"
  ink-dark: "#dcebee"
  muted: "#456069"
  muted-dark: "#a2bec6"
  line: "#c3d7dc"
  line-dark: "#2b4a55"
  control: "#5f7f88"
  control-dark: "#70939e"
  ahead: "#a9c7ce"
  ahead-dark: "#35545f"
  accent: "#0c5a6b"
  accent-dark: "#86cfdc"
  on-accent: "#ffffff"
  on-accent-dark: "#0b2a33"
  cursor: "#d5ecf0"
  cursor-dark: "#1b434f"
  deep: "#0c4c5b"
  deep-dark: "#123f4c"
  on-deep: "#eaf6f8"
  sky: "#a5d6e0"
  sky-dark: "#5fa3b2"
  sky-side: "#77b3c0"
  sky-side-dark: "#437f8d"
  on-sky: "#0b2a33"
  coral: "#f3a287"
  coral-dark: "#e2937a"
  coral-side: "#d47c5f"
  coral-side-dark: "#b96d55"
  on-coral: "#2b1610"
  plum: "#7c3659"
  plum-dark: "#c987a8"
  on-plum: "#ffffff"
  on-plum-dark: "#2b0f1d"
  differs: "#a13321"
  differs-dark: "#f6ad99"
  differs-wash: "#fce1d8"
  differs-wash-dark: "#4b2a22"
  literal: "#9a4227"
  literal-dark: "#f0ae97"
typography:
  display:
    fontFamily: "Gabarito, sans-serif"
    fontSize: "clamp(2.4rem, 5vw, 4.4rem)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Gabarito, sans-serif"
    fontSize: "2.6rem"
    fontWeight: 800
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Gabarito, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  subtitle:
    fontFamily: "Gabarito, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Figtree, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Figtree, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 600
    lineHeight: 1.4
  code:
    fontFamily: "Red Hat Mono, monospace"
    fontSize: "1.0625rem"
    lineHeight: 1.9
    fontFeature: "\"liga\" 0"
  drawing:
    fontFamily: "Red Hat Mono, monospace"
    fontSize: "13px"
    fontWeight: 600
rounded:
  mark: "4px"
  line: "6px"
  block: "8px"
  base: "10px"
  step: "12px"
  well: "14px"
spacing:
  xs: "0.35rem"
  sm: "0.6rem"
  md: "1rem"
  lg: "1.4rem"
  xl: "3.5rem"
components:
  button:
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.base}"
    padding: "0.55rem 1.25rem"
    height: "2.75rem"
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.base}"
    padding: "0.55rem 1.25rem"
  button-primary-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground}"
  button-primary-on-band:
    backgroundColor: "{colors.coral}"
    textColor: "{colors.on-coral}"
  choice:
    textColor: "{colors.ink}"
    rounded: "{rounded.base}"
    padding: "0.5rem 1.1rem"
    height: "2.75rem"
  choice-checked:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
  field:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.base}"
    padding: "0.55rem 0.8rem"
  band:
    backgroundColor: "{colors.deep}"
    textColor: "{colors.on-deep}"
  block:
    backgroundColor: "{colors.sky}"
    textColor: "{colors.on-sky}"
    rounded: "{rounded.block}"
  block-active:
    backgroundColor: "{colors.coral}"
    textColor: "{colors.on-coral}"
    rounded: "{rounded.block}"
  well:
    backgroundColor: "{colors.panel}"
    rounded: "{rounded.well}"
    padding: "1.4rem"
  code-line-current:
    backgroundColor: "{colors.cursor}"
    textColor: "{colors.ink}"
    rounded: "{rounded.line}"
  code-line-guess:
    backgroundColor: "{colors.differs-wash}"
    textColor: "{colors.ink}"
    rounded: "{rounded.line}"
  step-bar:
    backgroundColor: "{colors.bar}"
    textColor: "{colors.ink}"
  notice:
    backgroundColor: "{colors.differs-wash}"
    rounded: "{rounded.base}"
    padding: "0.9rem 1.1rem"
---

# Design System: TraceLoom

## Overview

**Creative North Star: "Balok"**

Balok berarti building block. Setiap nilai adalah balok padat dengan satu sisi berbayang. Balok berdiri di atas rak, bertukar tempat, menumpuk, dan mendarat di tempat yang ditentukan kode.

Warna hadir sebagai pita lebar: petrol di bagian atas halaman, latar biru pucat untuk bekerja, dan coral untuk yang sedang aktif. Halaman untuk membaca dan menjawab membatasi warna pada bar atas dan bagian-bagian kecil, supaya teori dan kode tetap tenang.

**Asal tema:** pemilik menolak hijau kusam, lalu biru pekat dengan kuning terang karena menyakitkan mata, lalu palet serba lavender karena monoton. Balok dipilih dari tiga mockup dalam mode terang dan gelap.

**Cakupan:** semua halaman memakai sistem ini.

**Ciri utama:**
- Pita petrol yang menyatukan bar atas dan judul halaman.
- Nilai digambar sebagai balok: array, map, tabel, list, tree, dan graph.
- Kotak terisi mengikuti program, cincin mengikuti tebakan.
- Judul tebal membulat, teks polos, kode apa adanya.
- Tema terang, gelap, dan mengikuti sistem.

## Colors

Petrol dan biru pucat menjadi dasar halaman; coral dan plum memberi kehangatan dalam bentuk padat.

### Primary
- **Petrol** (`accent`): aksi utama, pilihan yang tercentang, link, jawaban benar, penanda program, segmen langkah yang terisi. `on-accent` adalah warna teksnya.
- **Deep Petrol** (`deep`): bar atas dan pita judul. Di dalamnya `on-deep` menjadi warna teks dan coral menjadi aksi utama.

### Secondary
- **Coral** (`coral`, `coral-side`): balok aktif, nilai yang baru berubah, topik yang jatuh tempo untuk review, rak dan pita penutup di halaman utama.
- **Sky** (`sky`, `sky-side`): balok diam, soal yang sudah terisi, judul fase.

### Tertiary
- **Plum** (`plum`): langkah ketiga di halaman utama dan keyword di editor kode.
- **Brick** (`differs`, `differs-wash`): tebakan yang berbeda, jawaban salah, error atau konflik.
- **Literal** (`literal`): string, angka, boolean, dan null di editor kode.

### Neutral
- **Ground** (`ground`): latar halaman.
- **Well** (`panel`): kode, field, menu, dan panel.
- **Bar** (`bar`): step bar.
- **Ink** (`ink`) dan **Muted Ink** (`muted`): teks utama dan teks sekunder.
- **Divider** (`line`): garis antar baris.
- **Control Edge** (`control`): border kontrol dan edge pada gambar.
- **Ahead** (`ahead`): langkah yang belum dicapai.
- **Running Fill** (`cursor`): baris yang sedang berjalan.

### Named Rules
**The Say It Too Rule.** Makna tidak boleh hanya disampaikan lewat warna. Tambahkan kata, centang atau silang, border putus-putus, atau bentuk penanda yang berbeda.

**The Coral Means Now Rule.** Di halaman kerja, coral menandai yang aktif, berubah, atau jatuh tempo, selain aksi utama di dalam pita. Di sana coral bukan dekorasi.

**The Calm Work Rule.** Putaran yang belum dikirim, halaman kerjakan ulang, dan tes penempatan tidak memakai pita judul.

**The Dark Text On Blocks Rule.** Balok sky dan coral memakai teks gelap di kedua tema.

## Typography

**Display Font:** Gabarito (sans-serif)

**Body Font:** Figtree (sans-serif)

**Label/Mono Font:** Red Hat Mono (monospace)

**Karakter:** judul membulat dan tebal yang serasi dengan balok, teks yang tenang, kode polos. Semua font dimuat lewat `next/font/google`, subset Latin.

### Hierarchy
- **Display** (800, fluid sampai 4.4rem): judul halaman utama. Judul dashboard naik sampai 3.6rem.
- **Headline** (800, 2.6rem): `h1` halaman; 2rem pada lebar sampai 48rem.
- **Title** (700, 1.75rem): `h2`; 1.5rem pada lebar sampai 48rem.
- **Subtitle** (700, 1.25rem): `h3`.
- **Body** (400, 1.0625rem): teori memakai line height 1.7 dan paling lebar 68ch.
- **Label** (600): tombol, legend, dan nama field; 700 pada aksi utama.
- **Code**: setiap baris setinggi 1.9em, 2.3em di demo. 0.95rem pada lebar sampai 48rem.
- **Drawing** (600, 13px): nilai pada gambar tree dan graph; nama variabel 12px.

### Named Rules
**The No Ligature Rule.** Kode dan nilai memakai `font-variant-ligatures: none`; pengguna melihat karakter persis seperti yang akan mereka ketik.

**The Mono Means Code Rule.** Red Hat Mono hanya untuk kode, nilai, dan nama tombol keyboard.

## Layout

Satu kolom di tengah, paling lebar 88rem, dengan padding inline `clamp(1rem, 3.4vw, 3rem)`. Pita mencapai kedua tepi layar sementara isinya tetap di dalam kolom.

- **Halaman utama:** judul dan balok pengurutan di atas satu rak, tiga langkah berbentuk tangga, pita `panel` tentang target pengguna, demo, lalu pita coral untuk login.
- **Dashboard:** putaran yang belum dikirim berdiri di dalam pita sebagai tumpukan, soal pertama di bawah. Di bawah pita ada topik jatuh tempo dan skor terbaru.
- **Soal:** deretan balok soal, lalu kode di samping jawaban.
- **Teori dan roadmap:** index sticky selebar 15rem di samping isi.
- **Menjawab:** tombol menempel di bawah pada bar selebar layar. Deretan soal menempel di atas hanya bila soalnya paling banyak tiga. Di layar lebar, program juga menempel. Di layar yang sangat pendek, tidak ada yang menempel.
- **Program yang bisa dijalankan:** kode di atas kontrol, state di kanan.
- **Lebar sampai 64rem:** satu kolom, tangga menjadi daftar, index menjadi strip yang digeser ke samping.
- **Lebar sampai 48rem:** link halaman mendapat baris sendiri, pengaturan menjadi ikon, dan pilihan di demo tersusun ke bawah.

Kode, tabel lebar, dan gambar bergulir di dalam kotaknya sendiri. Halaman tidak pernah bergulir ke samping.

## Elevation & Depth

Tanpa drop shadow. Kedalaman berasal dari sisi kanan balok yang lebih gelap, digambar dengan inset shadow tanpa blur, dan dari perbedaan antara ground, well, dan pita.

## Shapes

Persegi padat dengan sudut lembut: 4px pada mark, 6px pada baris kode, 8px pada balok, 10px pada kontrol, 14px pada well. Sel array, node gambar, dan thumb step bar memakai 5px; menu dan anak tangga 12px. Balok yang berdiri di atas rak beralas rata. Border kontrol 2px. Border putus-putus berarti kosong atau tebakan.

## Components

### Buttons
Default berupa outline dengan border `control` 2px, tinggi minimal 2.75rem. **Primary** berwarna petrol, atau coral di dalam pita. Hover mengubah border atau isi menjadi `ink`. Saat ditekan mengecil ke 0.96. Disabled memakai opacity 50%.

### Choices
Label berbingkai yang mengelilingi radio button. Yang tercentang terisi petrol dan menampilkan titik. Fokus keyboard memberi outline pada seluruh label.

### Blocks
Sky saat diam, coral saat aktif atau baru berubah, dengan sisi kanan lebih gelap. Sel array selebar sama supaya nilai bisa meluncur ke index barunya. Nilai yang berpindah meluncur dari tempat lamanya dalam 420ms; nilai baru mendarat dalam 320ms. Melompat ke langkah yang jauh tidak menampilkan gerak.

### Drawn structures
List, tree, dan graph memakai balok yang sama, dihubungkan edge 2px. Node yang ditunjuk variabel berwarna coral dengan nama variabel di bawahnya.

### Code listing
Baris yang berjalan berlatar `cursor` dengan teks lebih tebal. Di demo, kotak menandai program dan cincin menandai tebakan; keduanya meluncur dalam 320ms dan berpisah di perbedaan pertama. Baris tebakan juga punya label, yang di layar kecil digantikan cincin pada legenda.

### Step bar
Range native dengan satu segmen per langkah: petrol sampai langkah saat ini, brick pada perbedaan pertama, thumb berupa outline. Back, Next, dan hitungan langkah ada di bawahnya.

### Question blocks
Satu balok per soal dengan statusnya dalam kata-kata. Yang terisi berwarna sky, yang sedang dibuka petrol dan terangkat 0.35rem. Soal baru meluncur 1rem searah perpindahan dalam 220ms.

### Score blocks
Satu balok per soal: balok petrol bercentang bila benar, bingkai kosong bila tidak, selalu di samping skor dalam kata-kata. Di halaman hasil, balok bercentang mendarat satu per satu.

### Result tables
Baris yang salah berlatar brick dan diberi kata salah. Pada soal output dan trace, baris salah pertama disebut sebagai perbedaan pertama.

### Navigation
Pita petrol. Halaman saat ini tebal dengan garis bawah 3px. Menu berupa popover native dengan warna halaman.

### Fields
Isi `panel` (putih pada tema terang) dengan border `control` 2px. Editor kode memakai border dan warna yang sama.

### Focus
Outline 3px dengan offset 2px: `ink` di halaman, putih di pita, dan `on-coral` di pita coral halaman utama.

## Do's and Don'ts

### Do:
- **Do** pakai custom properties `light-dark()` supaya kedua tema ikut.
- **Do** gambar nilai sebagai balok sebelum menciptakan bentuk lain.
- **Do** biarkan gerak menunjukkan apa yang dilakukan kode, dan semua kontrol tetap bisa dipakai selama gerak berjalan.
- **Do** matikan gerak pada `prefers-reduced-motion`.
- **Do** pasangkan setiap makna warna dengan kata, bentuk, atau gaya border.

### Don't:
- **Don't** pasang pita warna di belakang teks teori atau soal yang sedang dikerjakan.
- **Don't** pakai coral atau brick sebagai dekorasi di halaman kerja.
- **Don't** aktifkan ligature pada kode atau nilai.
- **Don't** tulis prosa atau judul dengan font mono.
- **Don't** tambahkan drop shadow atau gradient dekoratif.
- **Don't** kembalikan hijau kusam, biru pekat dengan kuning, atau halaman serba lavender.
