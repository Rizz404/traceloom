import type { Lesson } from "../types";

export const patternRecognition2: Lesson = {
  level: "pattern-recognition-2",
  sections: [
    {
      title: { id: "Dua kandidat yang mirip", en: "Two similar candidates" },
      body: {
        id: "Obeng plus dan obeng minus terlihat mirip, tetapi hanya satu yang pas dengan sekrupnya. Banyak pola juga begitu. Yang menentukan sering kali satu kalimat kecil di soal.\n\nSaat ada dua kandidat, jangan memilih dari rasa akrab. Tanyakan syarat apa yang membuat tiap pola benar, lalu periksa apakah soal menjamin syarat itu. Kalau tidak dijamin, carilah contoh kecil yang membuat pola itu gagal.",
        en: "A flat screwdriver and a cross screwdriver look alike, but only one fits the screw. Many patterns are like that. What decides is often one small sentence in the problem.\n\nWhen there are two candidates, do not choose by familiarity. Ask what makes each pattern correct, then check whether the problem guarantees it. When it does not, look for a small example that makes the pattern fail.",
      },
    },
    {
      title: { id: "Tiga pasangan yang sering tertukar", en: "Three pairs often confused" },
      body: {
        id: "Sliding window melawan prefix sum dengan hash map. Window benar untuk jumlah kalau semua angka positif. Dengan angka negatif dan syarat jumlah tepat `k`, pakai prefix sum.\n\nGreedy melawan dynamic programming. Greedy mengambil pilihan terbaik saat ini dan tidak pernah kembali. Ia hanya benar kalau kamu bisa menjelaskan mengapa pilihan itu aman. Satu contoh yang gagal sudah cukup untuk menolaknya.\n\nHash map melawan dua pointer. Keduanya bisa mencari pasangan. Hash map bekerja pada data acak dengan memori O(n). Dua pointer butuh data terurut dan memori O(1).",
        en: "Sliding window against prefix sums with a hash map. A window is correct for sums when all numbers are positive. With negative numbers and a sum of exactly `k`, use prefix sums.\n\nGreedy against dynamic programming. Greedy takes the best choice right now and never goes back. It is correct only when you can explain why that choice is safe. One failing example is enough to reject it.\n\nHash map against two pointers. Both can find a pair. A hash map works on unordered data with O(n) memory. Two pointers need sorted data and O(1) memory.",
      },
    },
    {
      title: { id: "Uji dengan contoh pembantah", en: "Test with a counterexample" },
      body: {
        id: "Program ini mengambil koin terbesar dulu untuk nilai 8 dengan koin 5, 4, dan 1. Baris 4 sampai 9 mengambil 5, lalu 1, 1, dan 1. Hasilnya 4 koin.\n\nPadahal 4 + 4 hanya 2 koin. Contoh kecil ini membuktikan greedy salah untuk kumpulan koin ini. Sebaliknya, beberapa contoh yang berhasil tidak membuktikan sebuah greedy benar.",
        en: "This program takes the largest coin first for the amount 8 with coins 5, 4 and 1. Lines 4 to 9 take 5, then 1, 1 and 1. The result is 4 coins.\n\nYet 4 + 4 needs only 2 coins. This small example proves greedy wrong for this set of coins. In contrast, a few successful examples do not prove a greedy method right.",
      },
      code: `const coins = [5, 4, 1];
let rest = 8;
let used = 0;
for (const coin of coins) {
  while (rest >= coin) {
    rest -= coin;
    used++;
  }
}
console.log(used);`,
    },
    {
      title: { id: "Mencari di ruang jawaban", en: "Searching the answer space" },
      body: {
        id: "Ada petunjuk yang mudah terlewat. Soal meminta nilai terkecil yang cukup, misalnya kapasitas atau kecepatan. Kalau sebuah nilai cukup, semua nilai yang lebih besar juga cukup.\n\nSifat itu membuat jawaban tersusun seperti array terurut: tidak, tidak, ya, ya. Kamu bisa binary search pada angkanya, lalu memeriksa tiap tebakan dengan satu loop.",
        en: "One clue is easy to miss. The problem asks for the smallest value that is enough, such as a capacity or a speed. When a value is enough, every larger value is enough too.\n\nThat property lines the answers up like a sorted array: no, no, yes, yes. You can binary search the number itself and check each guess with one loop.",
      },
    },
    {
      title: { id: "Daftar periksa", en: "Checklist" },
      body: {
        id: "Tulis dua kandidat. Untuk masing-masing, tulis syarat dan biayanya. Coba contoh kosong, satu elemen, duplikat, dan angka negatif. Pilih yang syaratnya dijamin dan biayanya cukup.",
        en: "Write down two candidates. For each, write its requirement and cost. Try an empty input, one element, duplicates and negative numbers. Pick the one whose requirement is guaranteed and whose cost is good enough.",
      },
    },
    {
      title: { id: "Kalau keduanya benar", en: "When both are correct" },
      body: {
        id: "Kadang dua pola sama-sama benar. Lalu bandingkan waktunya, memorinya, dan apakah input boleh diubah. Jelaskan alasanmu dalam satu kalimat sebelum menulis kode. Kalau kamu tidak bisa menjelaskannya, periksa lagi syaratnya.",
        en: "Sometimes both patterns are correct. Then compare their time, their memory and whether the input may be changed. State your reason in one sentence before writing code. When you cannot state it, check the requirements again.",
      },
    },
  ],
};
