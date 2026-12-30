import type { Lesson } from "../types";

export const linearSearch1: Lesson = {
  level: "linear-search-1",
  sections: [
    {
      title: { id: "Mencari satu per satu", en: "Searching one by one" },
      body: {
        id: `Bayangkan kamu mencari kunci di deretan laci yang tidak diberi label. Kamu membuka laci pertama, lalu kedua, dan seterusnya, sampai kunci ketemu atau lacinya habis.

Itulah linear search. Program memeriksa elemen array satu per satu dari indeks 0 dan membandingkannya dengan target. Cara ini tidak butuh data yang urut, jadi bisa dipakai pada array apa pun.

Hasil yang umum adalah indeks tempat target ditemukan. Kalau tidak ada, function mengembalikan -1, karena -1 bukan indeks yang sah.`,
        en: `Imagine you look for a key in a row of drawers with no labels. You open the first drawer, then the second, and so on, until you find the key or run out of drawers.

That is linear search. The program checks the elements of an array one by one from index 0 and compares each with the target. It does not need sorted data, so it works on any array.

The usual result is the index where the target was found. If it is missing, the function returns -1, because -1 is not a valid index.`,
      },
    },
    {
      title: { id: "Berhenti di kecocokan pertama", en: "Stop at the first match" },
      body: {
        id: `Di program ini \`indexOf\` mencari 8. Pada \`i\` = 0 nilai 6 tidak cocok. Pada \`i\` = 1 nilai 8 cocok, jadi baris 3 menjalankan \`return\` dan loop langsung berakhir. Angka 8 kedua di indeks 3 tidak pernah dilihat.

Untuk target 5, keempat elemen diperiksa dan tidak ada yang cocok. Baru setelah loop selesai, baris 5 mengembalikan -1.

Posisi \`return -1\` sangat penting. Kalau ia ditaruh di dalam loop sebagai \`else\`, pencarian menyerah setelah elemen pertama.`,
        en: `In this program \`indexOf\` looks for 8. At \`i\` = 0 the value 6 does not match. At \`i\` = 1 the value 8 matches, so line 3 runs \`return\` and the loop ends at once. The second 8 at index 3 is never looked at.

For target 5 all four elements are checked and none matches. Only after the loop has finished does line 5 return -1.

Where \`return -1\` sits matters a lot. If it is inside the loop as an \`else\`, the search gives up after the first element.`,
      },
      code: `function indexOf(xs: number[], target: number): number {
  for (let i = 0; i < xs.length; i++) {
    if (xs[i] === target) return i;
  }
  return -1;
}
console.log(indexOf([6, 8, 1, 8], 8));
console.log(indexOf([6, 8, 1, 8], 5));`,
    },
    {
      title: { id: "Mencari yang terakhir", en: "Finding the last one" },
      body: {
        id: `Ada dua cara mendapatkan kecocokan terakhir. Cara pertama: scan dari depan tanpa berhenti, lalu timpa variabel \`found\` setiap kali cocok. Cara kedua: scan dari belakang, mulai dari \`xs.length - 1\`, lalu berhenti pada kecocokan pertama yang ditemui.

Program ini memakai cara kedua. Pada \`i\` = 3 nilainya 8, jadi hasilnya 3 setelah satu perbandingan saja. Untuk scan dari belakang, kondisinya \`i >= 0\` dan \`i\` berkurang. Kalau ditulis \`i > 0\`, elemen pertama terlewat.`,
        en: `There are two ways to get the last match. The first: scan from the front without stopping, and overwrite a variable \`found\` on every match. The second: scan from the back, starting at \`xs.length - 1\`, and stop at the first match you meet.

This program uses the second way. At \`i\` = 3 the value is 8, so the result is 3 after a single comparison. A scan from the back needs the condition \`i >= 0\` and a decreasing \`i\`. With \`i > 0\` the first element is skipped.`,
      },
      code: `const xs = [6, 8, 1, 8];
let found = -1;
for (let i = xs.length - 1; i >= 0; i--) {
  if (xs[i] === 8) {
    found = i;
    break;
  }
}
console.log(found);`,
    },
    {
      title: { id: "Berapa mahal", en: "What it costs" },
      body: {
        id: `Best case terjadi saat target ada di posisi pertama yang diperiksa: satu perbandingan, O(1). Worst case terjadi saat target ada di ujung lain atau tidak ada: \`n\` perbandingan, O(n). Memori tambahannya O(1), karena hanya butuh beberapa variabel.

Method bawaan seperti \`indexOf\` dan \`includes\` juga memeriksa satu per satu. Kodenya pendek, tetapi biayanya tetap O(n). Memanggilnya di dalam loop sepanjang \`n\` bisa menjadi O(n²).`,
        en: `The best case is a target at the first position checked: one comparison, O(1). The worst case is a target at the far end or a missing one: \`n\` comparisons, O(n). The extra memory is O(1), because only a few variables are needed.

Built-in methods such as \`indexOf\` and \`includes\` also check one by one. The code is short, but the cost is still O(n). Calling them inside a loop of length \`n\` can become O(n²).`,
      },
    },
    {
      title: { id: "Checklist", en: "Checklist" },
      body: {
        id: `Tentukan yang dicari: yang pertama, yang terakhir, atau semuanya. Tentukan hasil saat tidak ada. Uji array kosong, array satu elemen, nilai ganda, dan target di kedua ujung.`,
        en: `Decide what you are looking for: the first, the last or all of them. Decide the result when there is none. Test an empty array, a one element array, repeated values and a target at both ends.`,
      },
    },
  ],
};
