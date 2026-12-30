import type { Lesson } from "../types";

export const dynamicProgramming2: Lesson = {
  level: "dynamic-programming-2",
  sections: [
    {
      title: { id: "Peta jalan berkotak", en: "A city grid" },
      body: {
        id: `Di kota dengan jalan berbentuk kotak, kamu hanya berjalan ke timur atau ke selatan. Banyaknya rute menuju sebuah persimpangan sama dengan rute dari persimpangan di utaranya ditambah rute dari baratnya.

Satu angka tidak cukup untuk menyatakan posisi. Kamu butuh baris dan kolom, jadi tabelnya dua dimensi: \`dp[r][c]\`.

Ide yang sama berlaku setiap kali state ditentukan oleh dua hal, misalnya dua panjang teks, atau jumlah barang dan kapasitas.

Banyaknya sel sama dengan banyaknya baris dikali banyaknya kolom. Itu juga perkiraan pertama untuk waktu dan memori, selama setiap sel hanya butuh pekerjaan tetap. Grid 1000 × 1000 berarti satu juta sel, jadi ukuran input tetap perlu diperhatikan.

Sebelum menulis kode, gambar tabel kecil di kertas dan isi beberapa sel dengan tangan.`,
        en: `In a city with a grid of streets, you only walk east or south. The number of routes to a junction equals the routes from the junction to its north plus those from its west.

One number is not enough to describe the position. You need a row and a column, so the table has two dimensions: \`dp[r][c]\`.

The same idea applies whenever two things decide the state, such as two text lengths, or a number of items and a capacity.

The number of cells is the number of rows times the number of columns. That is also the first estimate for time and memory, as long as each cell needs a fixed amount of work. A 1000 × 1000 grid means a million cells, so the input size still matters.

Before writing code, draw a small table on paper and fill a few cells by hand.`,
      },
    },
    {
      title: { id: "Cara mengisinya", en: "How to fill it" },
      body: {
        id: `Pertama, ucapkan arti \`dp[r][c]\`. Kedua, isi baris pertama dan kolom pertama, karena mereka tidak punya tetangga lengkap. Ketiga, tulis transition. Keempat, pilih urutan agar tetangga yang dibaca sudah terisi.

Jika sel membaca atas dan kiri, isi baris demi baris dari kiri ke kanan.

Buat setiap baris sebagai array tersendiri. \`Array(3).fill([])\` mengisi tiga posisi dengan satu array yang sama, sehingga mengubah satu baris mengubah semuanya.`,
        en: `First, say what \`dp[r][c]\` means. Second, fill the first row and first column, because they lack some neighbors. Third, write the transition. Fourth, choose an order so the neighbors you read are already filled.

If a cell reads above and left, fill row by row from left to right.

Create each row as its own array. \`Array(3).fill([])\` puts one same array in all three places, so changing one row changes all of them.`,
      },
    },
    {
      title: { id: "Jejak: rute di grid", en: "Trace: routes in a grid" },
      body: {
        id: `Program di bawah menghitung rute pada grid 3 × 3. Baris 6 memberi 1 untuk tepi, karena hanya ada satu cara lurus ke sana. Baris 7 menjumlahkan atas dan kiri.

Baris pertama menjadi 1, 1, 1. Baris kedua menjadi 1, 2, 3. Baris ketiga menjadi 1, 3, 6. Jawaban ada di pojok kanan bawah, yaitu 6.`,
        en: `The program below counts routes on a 3 × 3 grid. Line 6 gives 1 to the edges, because there is only one straight way there. Line 7 adds above and left.

The first row becomes 1, 1, 1. The second becomes 1, 2, 3. The third becomes 1, 3, 6. The answer is in the bottom right corner, 6.`,
      },
      code: `const dp: number[][] = [];
for (let r = 0; r < 3; r++) {
  dp.push([]);
  for (let c = 0; c < 3; c++) {
    const edge = r === 0 || c === 0;
    if (edge) dp[r].push(1);
    else dp[r].push(dp[r - 1][c] + dp[r][c - 1]);
  }
}
console.log(JSON.stringify(dp));`,
    },
    {
      title: { id: "Menghemat memori", en: "Saving memory" },
      body: {
        id: `Jika sebuah baris hanya membaca baris sebelumnya dan dirinya sendiri, satu array sudah cukup. Saat kolom c akan ditimpa, \`row[c]\` masih nilai dari atas dan \`row[c - 1]\` sudah nilai dari kiri.

Waktunya tetap O(baris × kolom). Memorinya turun dari O(baris × kolom) menjadi O(kolom). Harganya, kamu tidak lagi punya seluruh tabel untuk menelusuri balik pilihan yang diambil.

Saat menjejaki dengan tangan, gambar tabelnya penuh dulu. Menghemat memori baru dilakukan setelah transition terbukti benar.`,
        en: `If a row reads only the previous row and itself, one array is enough. When column c is about to be overwritten, \`row[c]\` is still the value from above and \`row[c - 1]\` is already the value from the left.

The time stays O(rows × columns). The memory drops from O(rows × columns) to O(columns). The price is that you no longer have the whole table to walk back through the choices made.

When tracing by hand, draw the full table first. Save memory only after the transition is shown to be right.`,
      },
    },
  ],
};
