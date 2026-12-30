import type { Lesson } from "../types";

export const string1: Lesson = {
  level: "string-1",
  sections: [
    {
      title: { id: "String seperti deretan kursi", en: "A string is like a row of seats" },
      body: {
        id: `Bayangkan deretan kursi bioskop yang diberi nomor. Setiap kursi diisi satu huruf. String bekerja seperti itu: deretan karakter dengan nomor urut yang disebut index.

Index dimulai dari 0, bukan 1. Pada \`"code"\`, huruf \`c\` ada di index 0 dan \`e\` ada di index 3. Kamu membacanya dengan kurung siku, misalnya \`word[0]\`.

\`length\` memberi banyaknya karakter, termasuk spasi. Karena index mulai dari 0, karakter terakhir selalu ada di \`length - 1\`. Membaca index di luar itu menghasilkan \`undefined\`.`,
        en: `Picture a row of numbered cinema seats. Each seat holds one letter. A string works like that: a row of characters with position numbers called indexes.

Indexes start at 0, not 1. In \`"code"\`, the letter \`c\` is at index 0 and \`e\` is at index 3. You read one with square brackets, for example \`word[0]\`.

\`length\` gives the number of characters, spaces included. Because indexes start at 0, the last character is always at \`length - 1\`. Reading an index outside that gives \`undefined\`.`,
      },
      code: `const word = "code";
console.log(word[0]);
console.log(word.length);
console.log(word[word.length - 1]);
console.log(word[4]);`,
    },
    {
      title: { id: "String tidak bisa diubah", en: "A string cannot be changed" },
      body: {
        id: `Setelah dibuat, isi string tidak bisa diganti per karakter. Method seperti \`toUpperCase\`, \`toLowerCase\`, dan \`slice\` tidak mengubah string asli. Mereka membuat string baru dan mengembalikannya.

Kalau hasilnya tidak kamu simpan atau cetak, hasil itu hilang. Pada program di bawah, baris 2 membuat \`"MILK"\` lalu membuangnya, jadi baris 3 masih mencetak \`milk\`.

Untuk mengganti isi variabel, assign hasilnya kembali seperti di baris 4. Variabelnya sekarang menunjuk string baru. Itu hanya bisa dilakukan dengan \`let\`.`,
        en: `Once a string exists, you cannot replace its characters one by one. Methods such as \`toUpperCase\`, \`toLowerCase\` and \`slice\` do not change the original. They create a new string and return it.

If you do not store or print the result, it is lost. In the program below, line 2 builds \`"MILK"\` and throws it away, so line 3 still prints \`milk\`.

To change what a variable holds, assign the result back as on line 4. The variable now points to a new string. That only works with \`let\`.`,
      },
      code: `let drink = "milk";
drink.toUpperCase();
console.log(drink);
drink = drink.toUpperCase();
console.log(drink);`,
    },
    {
      title: { id: "Menjelajahi karakter", en: "Walking through the characters" },
      body: {
        id: `Untuk memeriksa setiap karakter, pakai loop dengan \`i\` dari 0 selama \`i < text.length\`. Di setiap putaran, \`text[i]\` adalah karakter saat ini.

Jejaki program di bawah. Baris 2 memberi \`count\` nilai 0. Loop memeriksa \`n\`, \`o\`, \`o\`, \`n\` satu per satu. Baris 4 menaikkan \`count\` pada putaran kedua dan ketiga. Baris 6 mencetak 2.

Kesalahan umum adalah menulis \`i <= text.length\`. Putaran tambahan itu membaca \`undefined\`.`,
        en: `To check every character, loop with \`i\` from 0 while \`i < text.length\`. On each pass, \`text[i]\` is the current character.

Trace the program below. Line 2 sets \`count\` to 0. The loop checks \`n\`, \`o\`, \`o\`, \`n\` one by one. Line 4 raises \`count\` on the second and third pass. Line 6 prints 2.

A common mistake is writing \`i <= text.length\`. That extra pass reads \`undefined\`.`,
      },
      code: `const text = "noon";
let count = 0;
for (let i = 0; i < text.length; i++) {
  if (text[i] === "o") count++;
}
console.log(count);`,
    },
    {
      title: { id: "Huruf sebagai angka, dan slice", en: "Letters as numbers, and slice" },
      body: {
        id: `Komputer menyimpan setiap karakter sebagai angka. \`charCodeAt(i)\` memberi angka karakter di index \`i\`. Huruf kecil \`a\` sampai \`z\` bernilai 97 sampai 122 secara berurutan. Huruf besar \`A\` sampai \`Z\` bernilai 65 sampai 90.

Karena berurutan, \`text.charCodeAt(i) - 97\` memberi posisi huruf kecil dalam alfabet, dengan \`a\` sebagai 0. Untuk \`c\` hasilnya 2.

\`slice(start, end)\` memotong sebagian string. Karakter di \`start\` ikut, karakter di \`end\` tidak. Tanpa \`end\`, potongan berlanjut sampai akhir. Angka negatif dihitung dari belakang.`,
        en: `A computer stores each character as a number. \`charCodeAt(i)\` gives the number of the character at index \`i\`. Lowercase \`a\` to \`z\` are 97 to 122 in order. Uppercase \`A\` to \`Z\` are 65 to 90.

Because they are in order, \`text.charCodeAt(i) - 97\` gives the position of a lowercase letter in the alphabet, with \`a\` as 0. For \`c\` the result is 2.

\`slice(start, end)\` cuts out part of a string. The character at \`start\` is included, the one at \`end\` is not. Without \`end\`, the piece runs to the end. Negative numbers count from the back.`,
      },
      code: `const fruit = "mango";
console.log(fruit.charCodeAt(1));
console.log(fruit.slice(0, 3));
console.log(fruit.slice(3));
console.log(fruit.slice(-2));`,
    },
    {
      title: { id: "Ringkasan", en: "Summary" },
      body: {
        id: `Index pertama adalah 0 dan index terakhir adalah \`length - 1\`.

String tidak bisa diubah di tempat. Selalu simpan atau pakai hasil dari method.

Saat menjejaki loop, tulis \`i\` dan karakternya di setiap putaran. Periksa kondisinya: \`<\` hampir selalu yang kamu mau.

Pada \`slice\`, ingat bahwa batas akhir tidak ikut diambil.`,
        en: `The first index is 0 and the last index is \`length - 1\`.

A string cannot be changed in place. Always store or use what a method returns.

When you trace a loop, write down \`i\` and its character on each pass. Check the condition: \`<\` is almost always what you want.

With \`slice\`, remember that the end position is not included.`,
      },
    },
  ],
};
