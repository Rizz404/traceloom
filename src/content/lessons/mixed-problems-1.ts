import type { Lesson } from "../types";

export const mixedProblems1: Lesson = {
  level: "mixed-problems-1",
  sections: [
    {
      title: { id: "Tanpa label", en: "No labels" },
      body: {
        id: "Saat berlatih satu topik, kamu sudah tahu cara menjawabnya sebelum membaca soal. Ujian sebenarnya seperti memasak dengan isi kulkas yang acak: kamu harus memutuskan sendiri alat dan caranya.\n\nLevel ini mencampur soal array, string, set, dan map. Nama polanya tidak disebut. Kamu yang menemukannya dari petunjuk, lalu menulis atau menelusuri kodenya.",
        en: "When you practice one topic, you know how to answer before you read the problem. The real test is like cooking with whatever is in the fridge: you decide the tools and the method yourself.\n\nThis level mixes array, string, set and map problems. The pattern is not named. You find it from the clues, then write or trace the code.",
      },
    },
    {
      title: { id: "Empat langkah", en: "Four steps" },
      body: {
        id: "Pertama, ulangi soalnya dengan kalimatmu sendiri. Sebutkan input, output, dan kasus tepi: kosong, satu elemen, duplikat, dan angka negatif.\n\nKedua, selesaikan contoh kecil dengan tangan. Perhatikan informasi apa yang kamu ingat saat bergerak dari elemen ke elemen. Itu sering menjadi variabel atau isi map.\n\nKetiga, tulis cara paling polos beserta biayanya. Lalu cari kerja yang diulang. Kalau kamu berkali-kali mencari di array, set atau map bisa membantu.\n\nKeempat, telusuri kodemu dengan contoh dan kasus tepi sebelum menganggapnya selesai.",
        en: "First, restate the problem in your own words. Name the input, the output and the edge cases: empty, one element, duplicates and negative numbers.\n\nSecond, solve a small example by hand. Notice what you remember as you move from element to element. That often becomes a variable or the contents of a map.\n\nThird, write down the plainest method and its cost. Then look for repeated work. When you search an array again and again, a set or a map can help.\n\nFourth, trace your code with the examples and edge cases before calling it done.",
      },
    },
    {
      title: { id: "Telusuri satu contoh", en: "Trace one example" },
      body: {
        id: "Soalnya: cari nilai yang muncul di kedua daftar, masing-masing ditulis sekali. Cara polos memeriksa setiap pasangan, sekitar n x m langkah.\n\nKerja yang diulang adalah mencari di `b`. Baris 3 memindahkan `b` ke set bernama `wanted`. Di baris 4 sampai 9, setiap nilai dari `a` diperiksa sekali. Nilai yang cocok dicetak lalu dihapus dari set, supaya tidak tercetak dua kali.\n\nProgram mencetak 2, lalu 5. Waktunya O(n + m) rata-rata, dengan memori O(m).",
        en: "The problem: find the values that appear in both lists, each written once. The plain way checks every pair, about n x m steps.\n\nThe repeated work is searching `b`. Line 3 moves `b` into a set called `wanted`. In lines 4 to 9, each value of `a` is checked once. A match is printed and then deleted from the set, so it is not printed twice.\n\nThe program prints 2, then 5. The time is O(n + m) on average, with O(m) memory.",
      },
      code: `const a = [2, 5, 2, 9];
const b = [5, 2, 5];
const wanted = new Set(b);
for (const x of a) {
  if (wanted.has(x)) {
    console.log(x);
    wanted.delete(x);
  }
}`,
    },
    {
      title: { id: "Kalau macet", en: "When you are stuck" },
      body: {
        id: "Coba tanyakan: apakah mengurutkan data membuat soalnya lebih mudah? Apakah aku butuh jumlah kemunculan, bukan hanya ada atau tidak? Apakah jawabannya bagian yang berurutan? Bisakah hasil sebelumnya dipakai untuk menghitung hasil berikutnya?\n\nPerhatikan juga apa yang boleh diubah. `sort` mengubah array asli, jadi urutan awal hilang.",
        en: "Ask yourself: does sorting the data make the problem easier? Do I need how often something occurs, not just whether it does? Is the answer a consecutive part? Can an earlier result be used to compute the next one?\n\nAlso watch what you are allowed to change. `sort` changes the original array, so the first order is lost.",
      },
    },
    {
      title: { id: "Daftar periksa", en: "Checklist" },
      body: {
        id: "Sebelum mengirim jawaban, baca lagi soalnya sekali. Apakah outputnya nilai, index, jumlah, atau panjang? Apakah urutan hasil penting? Apa yang dikembalikan saat tidak ada jawaban? Coba array kosong, satu elemen, dan semua elemen sama. Kalau soal memberi batas waktu, hitung kasar langkah solusimu untuk input terbesar. Satu loop di dalam loop lain sering terlalu lambat untuk ribuan elemen.",
        en: "Before you submit, read the problem once more. Is the output a value, an index, a count or a length? Does the order of the result matter? What is returned when there is no answer? Try an empty array, one element and all elements equal. When the problem limits time, roughly count the steps of your solution for the largest input. A loop inside another loop is often too slow for thousands of elements.",
      },
    },
  ],
};
