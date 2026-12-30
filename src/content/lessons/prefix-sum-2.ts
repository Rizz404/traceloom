import type { Lesson } from "../types";

export const prefixSum2: Lesson = {
  level: "prefix-sum-2",
  sections: [
    {
      title: { id: "Mencari selisih yang pas", en: "Looking for the right difference" },
      body: {
        id: "Kamu mencatat total tabungan setiap hari. Hari ini totalnya 50. Kamu ingin tahu kapan kamu menabung tepat 20 sampai hari ini. Jawabannya: cari hari saat totalnya 30.\n\nItu inti prefix sum dengan hash map. Jumlah sebuah subarray adalah total sekarang dikurangi total lama. Supaya hasilnya `k`, total lama harus sama dengan `sum - k`.\n\nDaripada memeriksa semua total lama satu per satu, simpan mereka di `Map`. Pencarian di `Map` O(1) rata-rata.",
        en: "You write down your total savings every day. Today the total is 50. You want to know since when you have saved exactly 20. The answer: find a day when the total was 30.\n\nThat is the core of prefix sum with a hash map. The sum of a subarray is the current total minus an earlier total. For the result to be `k`, the earlier total must equal `sum - k`.\n\nInstead of checking every earlier total one by one, store them in a `Map`. A `Map` lookup is O(1) on average.",
      },
    },
    {
      title: { id: "Apa yang disimpan", en: "What to store" },
      body: {
        id: "Kalau soal meminta banyaknya subarray, simpan berapa kali tiap total muncul. Mulai dengan total 0 muncul 1 kali, karena sebelum elemen pertama totalnya 0.\n\nKalau soal meminta subarray terpanjang, simpan index pertama tiap total. Mulai dengan total 0 di index -1. Jangan menimpa index yang sudah ada, karena yang paling awal memberi jarak terjauh.\n\nUrutan di setiap putaran: tambahkan elemen ke `sum`, cari `sum - k`, baru catat `sum`.",
        en: "When the problem asks how many subarrays, store how often each total appeared. Start with total 0 seen once, because the total before the first element is 0.\n\nWhen it asks for the longest subarray, store the first index of each total. Start with total 0 at index -1. Do not overwrite an existing index, because the earliest one gives the longest distance.\n\nThe order in every turn: add the element to `sum`, look up `sum - k`, then record `sum`.",
      },
    },
    {
      title: { id: "Telusuri satu program", en: "Trace one program" },
      body: {
        id: "Program ini menghitung subarray berjumlah 5. Pada putaran pertama `sum` = 2 dan tidak ada total -3, jadi `count` tetap 0.\n\nPada putaran kedua `sum` = 5. Total 0 ada sekali, jadi `count` = 1. Itu subarray `[2, 3]`.\n\nPada putaran ketiga `sum` = 3 dan total -2 tidak ada. Pada putaran keempat `sum` = 10. Total 5 ada sekali, jadi `count` = 2. Itu subarray `[-2, 7]`. Program mencetak 2.",
        en: "This program counts subarrays with sum 5. In the first turn `sum` = 2 and there is no total -3, so `count` stays 0.\n\nIn the second turn `sum` = 5. Total 0 was seen once, so `count` = 1. That is the subarray `[2, 3]`.\n\nIn the third turn `sum` = 3 and there is no total -2. In the fourth turn `sum` = 10. Total 5 was seen once, so `count` = 2. That is the subarray `[-2, 7]`. The program prints 2.",
      },
      code: `const nums = [2, 3, -2, 7];
const seen = new Map([[0, 1]]);
let sum = 0;
let count = 0;
for (const x of nums) {
  sum += x;
  count += seen.get(sum - 5) ?? 0;
  seen.set(sum, (seen.get(sum) ?? 0) + 1);
}
console.log(count);`,
    },
    {
      title: { id: "Kenapa tidak pakai sliding window", en: "Why not a sliding window" },
      body: {
        id: "Sliding window menganggap jumlah naik saat window membesar dan turun saat mengecil. Angka negatif merusak anggapan itu. Prefix sum dengan `Map` tidak butuh anggapan tersebut, jadi bekerja untuk angka positif, nol, dan negatif.\n\nHarganya memori tambahan O(n) untuk `Map`. Waktunya O(n) rata-rata, sedangkan mencoba semua awal dan akhir butuh O(n^2).",
        en: "A sliding window assumes the sum grows when the window grows and drops when it shrinks. Negative numbers break that assumption. Prefix sum with a `Map` does not need it, so it works with positive, zero and negative numbers.\n\nThe price is O(n) extra memory for the `Map`. The time is O(n) on average, while trying every start and end takes O(n^2).",
      },
    },
    {
      title: { id: "Kesalahan dan daftar periksa", en: "Mistakes and checklist" },
      body: {
        id: "Kesalahan yang sering: lupa entry awal untuk total 0, mencatat `sum` sebelum mencari, dan memakai `Set` saat seharusnya menghitung kemunculan. Tanyakan: aku butuh jumlah, panjang, atau hanya ada atau tidak? Jawaban itu menentukan value di `Map`. Lalu telusuri contoh kecil dengan tangan.",
        en: "Common mistakes: forgetting the starting entry for total 0, recording `sum` before looking up, and using a `Set` when occurrences must be counted. Ask: do I need a count, a length or just yes or no? That answer decides the value in the `Map`. Then trace a small example by hand.",
      },
    },
  ],
};
