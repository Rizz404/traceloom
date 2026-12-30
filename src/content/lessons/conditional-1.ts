import type { Lesson } from "../types";

export const conditional1: Lesson = {
  level: "conditional-1",
  sections: [
    {
      title: { id: "Program yang bisa memilih", en: "A program that can choose" },
      body: {
        id: "Sebelum keluar rumah, kamu melihat langit. Kalau hujan, kamu membawa payung. Kalau tidak, kamu langsung berangkat. Program memilih dengan cara yang sama.\n\n`if` memeriksa sebuah kondisi. Kondisi adalah ekspresi yang hasilnya dianggap benar atau salah, misalnya `age >= 17`. Kalau benar, blok di dalam kurung kurawal berjalan. Kalau salah, blok itu dilewati.\n\n`else` adalah jalan lain yang berjalan hanya saat kondisi `if` salah. Dari blok `if` dan blok `else`, tepat satu yang berjalan. Setelah itu program lanjut ke baris di bawahnya.",
        en: "Before you leave home, you look at the sky. If it rains, you take an umbrella. If not, you just go. A program chooses in the same way.\n\n`if` checks a condition. A condition is an expression whose result counts as true or false, for example `age >= 17`. When it is true, the block inside the curly braces runs. When it is false, that block is skipped.\n\n`else` is the other path, which runs only when the `if` condition is false. Of the `if` block and the `else` block, exactly one runs. After that the program continues with the line below.",
      },
      code: `const isRaining = false;
if (isRaining) {
  console.log("Take an umbrella");
} else {
  console.log("Just go");
}
console.log("Leaving");`,
    },
    {
      title: { id: "Rantai else if", en: "The else if chain" },
      body: {
        id: "Kalau pilihannya lebih dari dua, sambung dengan `else if`. Program memeriksa kondisi satu per satu dari atas ke bawah.\n\nBegitu ada kondisi yang benar, bloknya berjalan dan seluruh sisa rantai dilewati. Kondisi di bawahnya tidak diperiksa sama sekali. `else` di akhir bersifat opsional dan berjalan kalau semua kondisi salah.\n\nPada contoh ini `score` bernilai 75. Baris 2 salah karena 75 kurang dari 90. Baris 4 benar, jadi baris 5 mencetak B. Baris 6 tidak diperiksa walaupun 75 >= 60 juga benar. Program lalu lompat ke baris 11 dan mencetak Done.",
        en: "When there are more than two choices, chain them with `else if`. The program checks the conditions one by one from top to bottom.\n\nAs soon as a condition is true, its block runs and the whole rest of the chain is skipped. The conditions below it are not checked at all. The `else` at the end is optional and runs when every condition is false.\n\nIn this example `score` is 75. Line 2 is false because 75 is below 90. Line 4 is true, so line 5 prints B. Line 6 is not checked even though 75 >= 60 is also true. The program then jumps to line 11 and prints Done.",
      },
      code: `const score = 75;
if (score >= 90) {
  console.log("A");
} else if (score >= 70) {
  console.log("B");
} else if (score >= 60) {
  console.log("C");
} else {
  console.log("D");
}
console.log("Done");`,
    },
    {
      title: { id: "Banyak if terpisah", en: "Several separate ifs" },
      body: {
        id: "Beberapa `if` tanpa `else` adalah pertanyaan yang berdiri sendiri. Semuanya diperiksa, dan lebih dari satu blok bisa berjalan.\n\nSetiap `if` memakai nilai variabel saat baris itu dijalankan. Kalau blok sebelumnya mengubah variabel, `if` berikutnya melihat nilai yang baru.\n\nPada contoh, `energy` awalnya 3. Baris 2 benar, sehingga baris 3 mengubahnya menjadi 8. Baris 5 sekarang benar, jadi Ready dicetak. Kalau baris 5 ditulis sebagai `else if`, Ready tidak akan pernah dicetak di sini.",
        en: "Several `if`s without `else` are questions that stand on their own. All of them are checked, and more than one block can run.\n\nEach `if` uses the value the variable has when that line runs. When an earlier block changes a variable, the next `if` sees the new value.\n\nIn the example, `energy` starts at 3. Line 2 is true, so line 3 changes it to 8. Line 5 is now true, so Ready is printed. If line 5 were written as `else if`, Ready would never be printed here.",
      },
      code: `let energy = 3;
if (energy < 5) {
  energy = energy + 5;
}
if (energy > 5) {
  console.log("Ready");
}
console.log(energy);`,
    },
    {
      title: { id: "Kesalahan yang sering terjadi", en: "Common mistakes" },
      body: {
        id: "Urutan kondisi itu penting. Kalau `score >= 60` ditulis sebelum `score >= 90`, nilai 95 berhenti di cabang pertama. Cabang untuk 90 tidak pernah berjalan. Taruh syarat yang paling ketat lebih dulu.\n\nPerhatikan batas. `age > 17` salah untuk umur 17, sedangkan `age >= 17` benar. Selalu coba nilai yang tepat berada di batas.\n\nJangan menulis `=` di dalam kondisi. `=` mengisi nilai, sedangkan `===` membandingkan. Jangan juga mengira baris setelah rantai ikut dilewati. Baris di luar kurung kurawal tetap berjalan, cabang mana pun yang dipilih.",
        en: "The order of the conditions matters. When `score >= 60` comes before `score >= 90`, a score of 95 stops at the first branch. The branch for 90 never runs. Put the strictest rule first.\n\nWatch the limits. `age > 17` is false for age 17, while `age >= 17` is true. Always try the value that sits exactly on the limit.\n\nDo not write `=` inside a condition. `=` assigns a value, while `===` compares. Also do not think the lines after a chain are skipped. Lines outside the curly braces still run, whichever branch was chosen.",
      },
    },
    {
      title: { id: "Ringkasan", en: "Summary" },
      body: {
        id: "Saat menelusuri percabangan, tanyakan empat hal. Apa nilai variabel sekarang? Apakah ini `if` baru atau bagian dari rantai? Kondisi mana yang pertama benar? Baris apa yang berjalan setelah blok selesai?\n\nIngat aturannya: dalam satu rantai paling banyak satu blok berjalan, sedangkan `if` yang terpisah diperiksa semuanya.",
        en: "When you trace a branch, ask four things. What is the value of the variable now? Is this a new `if` or part of a chain? Which condition is the first true one? Which line runs after the block ends?\n\nRemember the rule: in one chain at most one block runs, while separate `if`s are all checked.",
      },
    },
  ],
};
