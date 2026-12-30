import type { Lesson } from "../types";

export const tracing1: Lesson = {
  level: "tracing-1",
  sections: [
    {
      title: { id: "Kamu yang jadi komputer", en: "You are the computer" },
      body: {
        id: `Bayangkan kamu kasir yang mencatat belanjaan di kertas. Setiap ada barang, kamu lihat total terakhir, hitung total baru, lalu coret yang lama. Kamu tidak menebak total dari ingatan.

Tracing atau dry run bekerja seperti itu. Kamu menjalankan program dengan tangan, satu instruksi demi satu instruksi, sambil mencatat nilai setiap variabel. Semua yang sudah kamu pelajari bertemu di sini: variabel, kondisi, loop, dan function.

Siapkan dua tempat catatan yang terpisah. Tempat pertama berisi state, yaitu nilai variabel saat ini. Tempat kedua berisi output, yaitu teks yang sudah dicetak. State bisa berubah berkali-kali tanpa mencetak apa pun. Sebaliknya, baris yang sudah tercetak tidak berubah walaupun variabelnya berubah.`,
        en: `Imagine you are a cashier who notes purchases on paper. For every item you look at the latest total, work out the new total and cross out the old one. You do not guess the total from memory.

Tracing, or a dry run, works the same way. You run the program by hand, one instruction at a time, and note the value of every variable. Everything you have learned meets here: variables, conditions, loops and functions.

Keep two separate places for your notes. The first holds the state, which is the current value of the variables. The second holds the output, which is the text printed so far. The state can change many times without printing anything. A printed line, however, does not change even when the variable changes.`,
      },
    },
    {
      title: { id: "Rutinitas enam langkah", en: "The six step routine" },
      body: {
        id: `Pakai urutan yang sama untuk setiap instruksi. Pertama, cari instruksi yang sedang aktif. Kedua, baca state terbaru, bukan nilai awal.

Ketiga, hitung ekspresinya, misalnya sisi kanan assignment atau sebuah kondisi. Keempat, kalau ada assignment, tulis nilai baru dan coret nilai lama.

Kelima, catat output hanya jika instruksi itu menjalankan console.log. return, assignment, dan kondisi tidak mencetak apa pun. Keenam, tentukan instruksi berikutnya. Jangan langsung turun satu baris: if bisa melompati blok, loop bisa kembali ke atas, dan return keluar dari function.`,
        en: `Use the same order for every instruction. First, find the active instruction. Second, read the latest state, not the starting values.

Third, evaluate the expression, such as the right side of an assignment or a condition. Fourth, if there is an assignment, write the new value and cross out the old one.

Fifth, record output only if that instruction runs console.log. return, assignments and conditions print nothing. Sixth, find the next instruction. Do not just move one line down: an if can skip a block, a loop can go back to the top, and return leaves the function.`,
      },
    },
    {
      title: { id: "Contoh: loop dan kondisi", en: "Example: a loop and a condition" },
      body: {
        id: `State awal setelah baris 1 dan 2: \`coins\` bernilai 10 dan \`day\` bernilai 1. Baris 3 memeriksa 1 <= 3, hasilnya true, jadi masuk ke loop.

Hari ke-1: kondisi di baris 4 salah karena 1 bukan 2. Baris 7 mengubah \`coins\` menjadi 15. Baris 9 mencetak "1 15". Lalu \`day\` naik menjadi 2.

Hari ke-2: kondisi di baris 4 benar, jadi baris 5 mengubah \`coins\` menjadi 12. Baris 7 dilewati. Baris 9 mencetak "2 12".

Hari ke-3: baris 7 mengubah \`coins\` menjadi 17 dan baris 9 mencetak "3 17". Setelah itu \`day\` menjadi 4, kondisi loop salah, dan baris 12 mencetak 17.`,
        en: `The starting state after lines 1 and 2: \`coins\` is 10 and \`day\` is 1. Line 3 checks 1 <= 3, which is true, so the loop body runs.

Day 1: the condition on line 4 is false because 1 is not 2. Line 7 changes \`coins\` to 15. Line 9 prints "1 15". Then \`day\` goes up to 2.

Day 2: the condition on line 4 is true, so line 5 changes \`coins\` to 12. Line 7 is skipped. Line 9 prints "2 12".

Day 3: line 7 changes \`coins\` to 17 and line 9 prints "3 17". After that \`day\` becomes 4, the loop condition is false, and line 12 prints 17.`,
      },
      code: `let coins = 10;
let day = 1;
while (day <= 3) {
  if (day === 2) {
    coins -= 3;
  } else {
    coins += 5;
  }
  console.log(day, coins);
  day++;
}
console.log(coins);`,
    },
    {
      title: { id: "Saat function dipanggil", en: "When a function is called" },
      body: {
        id: `Function punya catatan sendiri. Saat baris 6 memanggil \`double\`, tandai dulu posisimu di baris itu. Buat catatan baru berisi parameter \`x\` dengan nilai 4.

Baris 2 mengubah \`x\` menjadi 8. Baris 3 mengembalikan 8. Sekarang buang catatan function, kembali ke baris 6, dan simpan 8 ke \`result\`.

Variabel \`x\` di luar tetap 4, karena parameter adalah binding yang berbeda. Jadi baris 7 mencetak "4 8".`,
        en: `A function has its own notes. When line 6 calls \`double\`, first mark your place on that line. Start a new note with the parameter \`x\` set to 4.

Line 2 changes \`x\` to 8. Line 3 returns 8. Now throw away the function note, go back to line 6 and store 8 in \`result\`.

The outer \`x\` is still 4, because the parameter is a different binding. So line 7 prints "4 8".`,
      },
      code: `function double(x: number): number {
  x = x * 2;
  return x;
}
let x = 4;
const result = double(x);
console.log(x, result);`,
    },
    {
      title: { id: "Kesalahan umum dan checklist", en: "Common mistakes and checklist" },
      body: {
        id: `Kesalahan yang sering muncul: menganggap angka terakhir yang dicetak sama dengan nilai akhir variabel, menganggap return mencetak sesuatu, lupa bagian update pada \`for\` setelah \`continue\`, dan tertukar antara variabel luar dengan parameter yang namanya sama.

Periksa juga batas loop. Uji putaran pertama dan putaran terakhir dengan teliti, termasuk pemeriksaan kondisi yang akhirnya bernilai false.

Checklist: baris mana yang aktif, apa state terbarunya, apa hasil evaluasinya, variabel mana yang berubah, apakah ada console.log, dan ke mana langkah berikutnya.`,
        en: `Common mistakes: assuming the last printed number equals the final value of a variable, assuming return prints something, forgetting the update part of a \`for\` after \`continue\`, and mixing up an outer variable with a parameter of the same name.

Also check the loop limits. Test the first turn and the last turn with care, including the condition check that finally becomes false.

Checklist: which line is active, what is the latest state, what does it evaluate to, which variable changes, is there a console.log, and where do you go next.`,
      },
    },
  ],
};
