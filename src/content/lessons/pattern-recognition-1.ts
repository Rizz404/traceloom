import type { Lesson } from "../types";

export const patternRecognition1: Lesson = {
  level: "pattern-recognition-1",
  sections: [
    {
      title: { id: "Membaca seperti detektif", en: "Reading like a detective" },
      body: {
        id: "Seorang dokter tidak menebak obat sebelum mendengar gejala. Demam, batuk, dan lamanya sakit mengarahkan ke beberapa kemungkinan saja. Soal pemrograman juga punya gejala.\n\nSebelum menulis kode, baca soalnya dan tandai petunjuk. Apa bentuk datanya: array, string, tree, atau graph? Apakah sudah terurut? Apa yang diminta: satu pasangan, rentang berurutan, jumlah terkecil, atau urutan? Berapa batas waktu dan memorinya?\n\nPetunjuk tidak memberi jawaban otomatis. Ia memberi kandidat yang harus kamu periksa.",
        en: "A doctor does not guess a medicine before hearing the symptoms. Fever, a cough and how long it has lasted point to only a few possibilities. Programming problems have symptoms too.\n\nBefore writing code, read the problem and mark the clues. What shape is the data: array, string, tree or graph? Is it already sorted? What is asked: one pair, a consecutive range, a smallest number or an order? What are the time and memory limits?\n\nA clue does not give the answer automatically. It gives a candidate that you have to check.",
      },
    },
    {
      title: { id: "Petunjuk dan kandidatnya", en: "Clues and their candidates" },
      body: {
        id: "Data terurut dan kamu mencari satu nilai: pikirkan binary search. Data terurut dan kamu mencari pasangan: pikirkan dua pointer.\n\nPertanyaan \"sudah pernah lihat ini?\" atau \"berapa kali muncul?\": pikirkan set atau hash map.\n\nElemen berurutan dengan aturan tertentu: pikirkan sliding window. Banyak pertanyaan jumlah rentang pada data tetap: pikirkan prefix sum.\n\nYang terakhir masuk harus keluar dulu: stack. Yang pertama datang dilayani dulu: queue. Langkah paling sedikit dengan biaya sama: breadth-first search. Berkali-kali mengambil yang terkecil: heap.",
        en: "Sorted data and you look for one value: think of binary search. Sorted data and you look for a pair: think of two pointers.\n\nThe question \"have I seen this?\" or \"how often does it occur?\": think of a set or a hash map.\n\nConsecutive elements with a rule: think of a sliding window. Many range sum questions on fixed data: think of prefix sums.\n\nThe last item in must come out first: a stack. The first to arrive is served first: a queue. The fewest steps with equal cost: breadth-first search. Repeatedly taking the smallest: a heap.",
      },
    },
    {
      title: { id: "Telusuri satu contoh", en: "Trace one example" },
      body: {
        id: "Soalnya: diberikan harga barang yang sudah terurut, cari dua barang dengan total tepat 11. Petunjuknya adalah terurut dan pasangan, jadi kita coba dua pointer.\n\nBaris 2 dan 3 menaruh `left` di awal dan `right` di akhir. Pasangan pertama 2 + 10 = 12, terlalu besar, jadi `right` turun. Pasangan 2 + 7 = 9 terlalu kecil, jadi `left` naik. Pasangan 4 + 7 = 11 cocok. Program mencetak 4 dan 7.",
        en: "The problem: given item prices that are already sorted, find two items with a total of exactly 11. The clues are sorted and pair, so we try two pointers.\n\nLines 2 and 3 put `left` at the start and `right` at the end. The first pair 2 + 10 = 12 is too large, so `right` goes down. The pair 2 + 7 = 9 is too small, so `left` goes up. The pair 4 + 7 = 11 matches. The program prints 4 and 7.",
      },
      code: `const prices = [2, 4, 7, 10];
let left = 0;
let right = prices.length - 1;
while (left < right && prices[left] + prices[right] !== 11) {
  if (prices[left] + prices[right] > 11) right--;
  else left++;
}
console.log(prices[left], prices[right]);`,
    },
    {
      title: { id: "Jebakan dan daftar periksa", en: "Traps and checklist" },
      body: {
        id: "Jebakan pertama adalah memilih dari satu kata saja. Kata \"terpendek\" tidak selalu berarti breadth-first search. Kalau tiap langkah berbiaya berbeda, kamu butuh Dijkstra.\n\nJebakan kedua adalah melupakan syarat pola. Dua pointer pada pencarian pasangan butuh data terurut. Mengurutkan dulu boleh, tetapi itu menambah O(n log n) dan mengubah index.\n\nDaftar periksa: apa input dan outputnya, petunjuk apa yang ada, syarat apa yang dibutuhkan kandidat, dan apakah biayanya memenuhi batas.",
        en: "The first trap is choosing from a single word. The word \"shortest\" does not always mean breadth-first search. When steps have different costs, you need Dijkstra.\n\nThe second trap is forgetting what a pattern requires. Two pointers for a pair search needs sorted data. Sorting first is allowed, but it adds O(n log n) and changes the indices.\n\nChecklist: what are the input and output, which clues are there, what does the candidate require, and does its cost meet the limit.",
      },
    },
    {
      title: { id: "Latihan kecil", en: "A small drill" },
      body: {
        id: "Untuk melatih mata, ambil soal yang sudah pernah kamu selesaikan. Tutup solusinya, lalu tulis satu kalimat: petunjuk apa yang menunjuk ke pola itu. Setelah itu, ubah satu syarat soal dan tanyakan apakah pola yang sama masih berlaku.",
        en: "To train your eye, take a problem you have already solved. Cover the solution and write one sentence: which clue points to that pattern. Then change one condition of the problem and ask whether the same pattern still works.",
      },
    },
  ],
};
