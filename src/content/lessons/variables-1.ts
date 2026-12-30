import type { Lesson } from "../types";

export const variables1: Lesson = {
  level: "variables-1",
  sections: [
    {
      title: { id: "Variabel itu kotak berlabel", en: "A variable is a labelled box" },
      body: {
        id: `Bayangkan sebuah kotak penyimpanan dengan label di luarnya. Labelnya adalah nama variabel, dan isinya adalah nilai. Saat kamu butuh isinya, kamu cukup menyebut labelnya.

Di TypeScript, kamu membuat kotak dengan \`let\` lalu mengisinya dengan tanda \`=\`. Membuat kotak disebut declaration. Mengisinya disebut assignment. Keduanya sering ditulis dalam satu baris, misalnya \`let age = 20;\`.

Satu kotak hanya memuat satu nilai pada satu waktu. Kalau kamu memasukkan nilai baru, nilai lama hilang. Kotak itu tidak menyimpan riwayat. Jika kamu masih butuh nilai lama, simpan dulu di kotak lain sebelum menimpanya.

Saat menulis assignment ulang, jangan pakai \`let\` lagi. Cukup tulis nama variabelnya, tanda \`=\`, lalu nilai barunya.`,
        en: `Picture a storage box with a label on the outside. The label is the variable name, and the content is the value. When you need the content, you just say the label.

In TypeScript you create a box with \`let\` and fill it with the \`=\` sign. Creating the box is called a declaration. Filling it is called an assignment. Both are often written on one line, for example \`let age = 20;\`.

One box holds only one value at a time. When you put in a new value, the old one is gone. The box keeps no history. If you still need the old value, save it in another box before you overwrite it.

When you assign again, do not write \`let\` again. Just write the variable name, the \`=\` sign and the new value.`,
      },
    },
    {
      title: { id: "Kanan dulu, baru kiri", en: "Right side first, then left" },
      body: {
        id: `Tanda \`=\` bukan berarti "sama dengan" seperti di matematika. Artinya: hitung bagian kanan, lalu simpan hasilnya ke nama di bagian kiri.

Karena itu \`coins = coins + 5\` masuk akal. Program membaca nilai \`coins\` yang sekarang, menambah 5, lalu menaruh hasilnya kembali ke \`coins\`.

Program berjalan dari atas ke bawah. Setiap baris memakai nilai terbaru pada saat baris itu dijalankan. Pada program di bawah, baris 2 mencetak 10. Baris 3 mengubah \`coins\` menjadi 15. Baris 4 mencetak 15. Output baris 2 yang sudah tercetak tidak ikut berubah.`,
        en: `The \`=\` sign does not mean "equals" as in maths. It means: work out the right side, then store the result under the name on the left.

That is why \`coins = coins + 5\` makes sense. The program reads the current value of \`coins\`, adds 5 and puts the result back into \`coins\`.

A program runs from top to bottom. Each line uses the newest value at the moment it runs. In the program below, line 2 prints 10. Line 3 changes \`coins\` to 15. Line 4 prints 15. What line 2 already printed does not change.`,
      },
      code: `let coins = 10;
console.log(coins);
coins = coins + 5;
console.log(coins);`,
    },
    {
      title: { id: "Menyalin nilai tidak membuat ikatan", en: "Copying a value creates no link" },
      body: {
        id: `Saat kamu menulis \`let b = a;\`, program membaca isi \`a\` lalu menyalinnya ke kotak baru \`b\`. Untuk angka, teks, dan boolean, salinan itu berdiri sendiri.

Lihat jejak program ini. Baris 1 membuat \`a\` berisi 3. Baris 2 membuat \`b\` berisi 3. Baris 3 mengganti isi \`a\` menjadi 8. \`b\` tidak tahu apa-apa soal perubahan itu, jadi baris 4 mencetak \`8 3\`.

Kesalahan yang sering terjadi adalah menganggap \`b\` akan selalu mengikuti \`a\`. Tidak. \`=\` hanya bekerja sekali, pada saat baris itu dijalankan. Hal yang sama berlaku untuk hasil hitungan. Jika \`total = a + 1\`, mengubah \`a\` belakangan tidak mengubah \`total\`.`,
        en: `When you write \`let b = a;\`, the program reads the content of \`a\` and copies it into a new box \`b\`. For numbers, texts and booleans, that copy stands on its own.

Follow this program. Line 1 creates \`a\` with 3. Line 2 creates \`b\` with 3. Line 3 replaces the content of \`a\` with 8. \`b\` knows nothing about that change, so line 4 prints \`8 3\`.

A common mistake is to think that \`b\` will always follow \`a\`. It will not. \`=\` works only once, when the line runs. The same is true for calculated results. If \`total = a + 1\`, changing \`a\` later does not change \`total\`.`,
      },
      code: `let a = 3;
let b = a;
a = 8;
console.log(a, b);`,
    },
    {
      title: { id: "Menukar dua nilai", en: "Swapping two values" },
      body: {
        id: `Kamu punya dua gelas berisi jus berbeda dan ingin menukar isinya. Kalau langsung dituang, jusnya tercampur. Kamu butuh gelas ketiga yang kosong.

Di program, masalahnya mirip. Kalau kamu menulis \`x = y;\` lalu \`y = x;\`, nilai lama \`x\` sudah hilang di langkah pertama. Kedua variabel akan berisi nilai \`y\`.

Cara pertama memakai variabel sementara. Di program bawah, \`temp\` menyimpan 1, \`x\` menjadi 2, lalu \`y\` mengambil 1 dari \`temp\`. Baris 6 mencetak \`2 1\`.

Cara kedua adalah destructuring: \`[x, y] = [y, x];\`. Bagian kanan membaca kedua nilai lebih dulu, baru keduanya diisikan. Baris 7 menukar lagi, sehingga baris 8 mencetak \`1 2\`.`,
        en: `You have two glasses with different juice and want to swap them. If you pour one straight into the other, they mix. You need a third, empty glass.

A program has a similar problem. If you write \`x = y;\` and then \`y = x;\`, the old value of \`x\` is already gone after the first step. Both variables end up with the value of \`y\`.

The first way uses a temporary variable. In the program below, \`temp\` saves 1, \`x\` becomes 2, then \`y\` takes 1 from \`temp\`. Line 6 prints \`2 1\`.

The second way is destructuring: \`[x, y] = [y, x];\`. The right side reads both values first, and only then are both assigned. Line 7 swaps again, so line 8 prints \`1 2\`.`,
      },
      code: `let x = 1;
let y = 2;
let temp = x;
x = y;
y = temp;
console.log(x, y);
[x, y] = [y, x];
console.log(x, y);`,
    },
    {
      title: { id: "Checklist sebelum menebak output", en: "Checklist before you predict output" },
      body: {
        id: `Buat tabel kecil dengan satu kolom per variabel. Jalankan program baris demi baris, dan perbarui hanya kolom yang ada di sebelah kiri \`=\`.

Hitung bagian kanan memakai isi tabel saat itu. Jangan memakai nilai dari baris yang belum dijalankan.

Saat ada \`console.log\`, tulis nilai yang berlaku pada saat itu, bukan nilai terakhir di akhir program.

Ingat bahwa salinan angka tidak terhubung dengan aslinya. Untuk menukar nilai, pastikan nilai lama disimpan sebelum ditimpa.`,
        en: `Draw a small table with one column per variable. Run the program line by line, and update only the column that is on the left of \`=\`.

Work out the right side with what the table holds at that moment. Do not use values from lines that have not run yet.

At a \`console.log\`, write down the value at that moment, not the final value at the end of the program.

Remember that a copy of a number is not linked to the original. To swap values, make sure the old value is saved before it is overwritten.`,
      },
    },
  ],
};
