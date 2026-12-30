import type { Lesson } from "../types";

export const variables2: Lesson = {
  level: "variables-2",
  sections: [
    {
      title: { id: "Setiap nilai punya tipe", en: "Every value has a type" },
      body: {
        id: `Angka 5 di kalkulator bisa dihitung. Tulisan "5" di pintu kamar hanya label. Bentuknya sama, tapi kegunaannya berbeda. Program juga membedakannya lewat tipe.

Tiga tipe yang sering kamu temui adalah \`number\` untuk angka, \`string\` untuk teks dalam tanda kutip, dan \`boolean\` untuk \`true\` atau \`false\`. Operator \`typeof\` memberi tahu tipe sebuah nilai dalam bentuk teks.

TypeScript bisa menebak tipe dari nilai awal. Ini disebut inference. Saat kamu menulis \`let age = 20;\`, TypeScript menganggap \`age\` bertipe \`number\` tanpa perlu kamu tulis. Mengisinya dengan teks nanti akan ditolak oleh pemeriksa tipe. Pemeriksaan itu terjadi sebelum program berjalan, dan tidak mengubah nilai apa pun saat program berjalan.`,
        en: `The number 5 on a calculator can be used in sums. The "5" on a room door is only a label. They look the same but serve different purposes. A program tells them apart by type.

Three types you meet often are \`number\` for numbers, \`string\` for text in quotes, and \`boolean\` for \`true\` or \`false\`. The \`typeof\` operator tells you the type of a value as a text.

TypeScript can guess the type from the first value. This is called inference. When you write \`let age = 20;\`, TypeScript treats \`age\` as a \`number\` without you writing it. Putting a text into it later is rejected by the type checker. That check happens before the program runs, and it changes no value while the program runs.`,
      },
      code: `let age = 20;
let city = "Bandung";
let ready = true;
console.log(typeof age);
console.log(typeof city);
console.log(typeof ready);`,
    },
    {
      title: { id: "Pembagian selalu bisa desimal", en: "Division can always give decimals" },
      body: {
        id: `Di beberapa bahasa, membagi dua bilangan bulat menghasilkan bilangan bulat. Di TypeScript tidak. Hanya ada satu tipe \`number\`, jadi \`7 / 2\` menghasilkan 3.5.

Kalau kamu butuh bagian bulatnya saja, pakai \`Math.trunc\`. Fungsi ini membuang angka di belakang titik. \`Math.trunc(3.5)\` menjadi 3, dan \`Math.trunc(-3.5)\` menjadi -3.

Contoh nyata: kamu punya 17 kue dan setiap kotak muat 5. Pembagian biasa memberi 3.4. Jumlah kotak yang penuh adalah \`Math.trunc(17 / 5)\`, yaitu 3.`,
        en: `In some languages, dividing two whole numbers gives a whole number. Not in TypeScript. There is only one \`number\` type, so \`7 / 2\` gives 3.5.

When you need only the whole part, use \`Math.trunc\`. It drops everything after the point. \`Math.trunc(3.5)\` is 3, and \`Math.trunc(-3.5)\` is -3.

A real example: you have 17 cookies and each box holds 5. Plain division gives 3.4. The number of full boxes is \`Math.trunc(17 / 5)\`, which is 3.`,
      },
    },
    {
      title: { id: "Tanda plus punya dua tugas", en: "The plus sign has two jobs" },
      body: {
        id: `Operator \`+\` menjumlahkan dua angka. Tapi jika salah satu sisinya \`string\`, ia menggabungkan teks. Jadi \`"4" + 2\` menghasilkan \`"42"\`. Operator \`-\`, \`*\`, dan \`/\` tidak bisa menggabungkan teks, sehingga mereka mengubah teks menjadi angka.

Urutannya dari kiri ke kanan. Di program bawah, baris 2 menghitung \`qty + 1\` dan menghasilkan teks \`41\`. Baris 3 mengubah \`qty\` menjadi angka dulu, hasilnya 5. Baris 4 menjumlahkan \`2 + 3\` menjadi 5, lalu menggabungkannya dengan \`"4"\` menjadi \`54\`.

Data dari form biasanya berupa teks. Ubah dulu dengan \`Number()\` sebelum menghitung. Sebaliknya, \`String()\` mengubah nilai menjadi teks.`,
        en: `The \`+\` operator adds two numbers. But if one side is a \`string\`, it joins text. So \`"4" + 2\` gives \`"42"\`. The operators \`-\`, \`*\` and \`/\` cannot join text, so they turn the text into a number.

The order is from left to right. In the program below, line 2 works out \`qty + 1\` and gets the text \`41\`. Line 3 turns \`qty\` into a number first, which gives 5. Line 4 adds \`2 + 3\` into 5, then joins it with \`"4"\` into \`54\`.

Data from a form is usually text. Convert it with \`Number()\` before you calculate. The other way round, \`String()\` turns a value into text.`,
      },
      code: `const qty = "4";
console.log(qty + 1);
console.log(Number(qty) + 1);
console.log(2 + 3 + qty);
console.log(qty * 2);`,
    },
    {
      title: { id: "NaN, angka yang gagal", en: "NaN, the failed number" },
      body: {
        id: `Jika \`Number()\` tidak bisa membaca teks sebagai angka, hasilnya \`NaN\`, singkatan dari Not a Number. Contohnya \`Number("ten")\` atau \`Number("12px")\`.

Anehnya, \`typeof NaN\` tetap \`number\`. Hitungan apa pun dengan \`NaN\` juga menghasilkan \`NaN\`, sehingga satu input buruk bisa merusak seluruh total.

\`NaN\` tidak sama dengan apa pun, termasuk dirinya sendiri. Karena itu jangan memeriksanya dengan \`===\`. Pakai \`Number.isNaN()\`.

Satu jebakan lagi: \`Number("")\` menghasilkan 0, bukan \`NaN\`.`,
        en: `When \`Number()\` cannot read a text as a number, the result is \`NaN\`, short for Not a Number. Examples are \`Number("ten")\` or \`Number("12px")\`.

Strangely, \`typeof NaN\` is still \`number\`. Any sum with \`NaN\` also gives \`NaN\`, so one bad input can spoil a whole total.

\`NaN\` is equal to nothing, not even itself. So do not check for it with \`===\`. Use \`Number.isNaN()\`.

One more trap: \`Number("")\` gives 0, not \`NaN\`.`,
      },
      code: `const bad = Number("ten");
console.log(bad + 1);
console.log(typeof bad);
console.log(bad === bad);
console.log(Number.isNaN(bad));
console.log(Number(""));`,
    },
    {
      title: { id: "Ringkasan", en: "Summary" },
      body: {
        id: `Sebelum menebak hasil sebuah ekspresi, tanyakan tipe setiap nilainya. Teks dalam tanda kutip tetap teks walaupun isinya angka.

Untuk \`+\`, baca dari kiri ke kanan dan perhatikan kapan teks pertama kali muncul. Untuk \`/\`, hasilnya bisa desimal, dan \`Math.trunc\` membuang desimalnya.

Konversi dengan \`Number()\` dan \`String()\` membuat nilai baru. Variabel aslinya tidak berubah kecuali kamu menyimpan hasilnya kembali.`,
        en: `Before you predict the result of an expression, ask for the type of each value. Text in quotes stays text even when it holds digits.

For \`+\`, read from left to right and note when a text first appears. For \`/\`, the result can have decimals, and \`Math.trunc\` drops them.

Converting with \`Number()\` and \`String()\` creates a new value. The original variable does not change unless you store the result back.`,
      },
    },
  ],
};
