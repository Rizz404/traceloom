import type { LevelContent, Question } from "../types";

const base = { version: 1, level: "mixed-problems-1" };

const questions: Question[] = [
  {
    ...base,
    id: "python-mixed-problems-1-lonely-letter",
    prompt: {
      id: "Tulis semua output program, satu baris per print().",
      en: "Write everything the program prints, one line per print().",
    },
    explanation: {
      id: "Pola ini adalah menghitung frekuensi dengan dict. Loop pertama menghitung semua huruf, lalu loop kedua mengikuti urutan teks. \"p\" dan \"e\" muncul lebih dari sekali, jadi huruf pertama yang hanya muncul sekali adalah \"r\" di index 5.",
      en: "The pattern is frequency counting with a dict. The first loop counts every letter, then the second follows the order of the text. \"p\" and \"e\" occur more than once, so the first letter that occurs once is \"r\" at index 5.",
    },
    task: {
      type: "output",
      code: `text = "peppers"
counts = {}
for ch in text:
    counts[ch] = counts.get(ch, 0) + 1
for i, ch in enumerate(text):
    if counts[ch] == 1:
        print(i, ch)
        break
print(counts["p"], counts["e"])`,
    },
  },
  {
    ...base,
    id: "python-mixed-problems-1-mystery",
    prompt: {
      id: "Apa hasil mystery([7, 2, 7, 7, 2, 9, 4])?",
      en: "What does mystery([7, 2, 7, 7, 2, 9, 4]) return?",
    },
    code: `def mystery(a):
    write = 0
    seen = set()
    for value in a:
        if value not in seen:
            seen.add(value)
            a[write] = value
            write += 1
    return write`,
    choices: [
      {
        prompt: { id: "Hasil", en: "Result" },
        options: [
          { id: "3", en: "3" },
          { id: "4", en: "4" },
          { id: "7", en: "7" },
          { id: "2", en: "2" },
        ],
      },
    ],
    explanation: {
      id: "Ini pola dua pointer searah: loop membaca semua elemen, `write` hanya maju untuk nilai yang baru. Set mengingat nilai yang sudah ada. Nilai berbeda adalah 7, 2, 9, dan 4, jadi hasilnya 4.",
      en: "This is the same direction two pointers pattern: the loop reads every element and `write` moves only for a new value. The set remembers values already kept. The distinct values are 7, 2, 9 and 4, so the result is 4.",
    },
    task: { type: "choice", answers: [1] },
  },
  {
    ...base,
    id: "python-mixed-problems-1-shuffled-words",
    prompt: {
      id: "Dua kata sekelompok kalau huruf-hurufnya sama persis dengan jumlah yang sama, hanya urutannya boleh berbeda. Tulis count_groups(words) yang mengembalikan banyaknya kelompok. Semua kata berisi huruf kecil a sampai z dan bisa kosong.",
      en: "Two words are in the same group when they have exactly the same letters the same number of times, in any order. Write count_groups(words), which returns how many groups there are. All words use lowercase a to z and may be empty.",
    },
    starter: `def count_groups(words):
    return len(words)`,
    solution: `def count_groups(words):
    keys = set()
    for word in words:
        keys.add("".join(sorted(word)))
    return len(keys)`,
    explanation: {
      id: "Buat key yang sama untuk kata sekelompok, yaitu huruf yang sudah diurutkan dengan `sorted`, lalu digabung dengan `join`. Hitung key yang berbeda dengan set. Membandingkan `set(word)` saja salah, karena jumlah huruf hilang.",
      en: "Build one key shared by words of a group: the letters sorted with `sorted`, then joined with `join`. Count distinct keys with a set. Comparing only `set(word)` is wrong, because the letter counts are lost.",
    },
    task: {
      type: "code",
      tests: [
        { call: 'count_groups(["tea", "ate", "bat"])', expected: "2" },
        { call: 'count_groups(["a", "b", "c"])', expected: "3" },
        { call: 'count_groups(["aab", "abb", "baa"])', expected: "2", hidden: true },
        { call: "count_groups([])", expected: "0", hidden: true },
        { call: 'count_groups(["", "", "z"])', expected: "2", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "python-mixed-problems-1-best-gap",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "Ini satu kali jalan sambil mengingat nilai terkecil sejauh ini. `best` adalah selisih terbesar antara harga sekarang dan `low`. Saat `low` turun menjadi 1, `best` yang lama tetap disimpan.",
      en: "This is a single pass that remembers the smallest value so far. `best` is the largest difference between the current price and `low`. When `low` drops to 1, the old `best` is kept.",
    },
    task: {
      type: "trace",
      code: `prices = [9, 4, 7, 1, 8]
low = prices[0]
best = 0
for i in range(1, len(prices)):
    best = max(best, prices[i] - low)
    low = min(low, prices[i])`,
      checkpoints: [
        { line: 6, visit: 2, variables: ["low", "best"] },
        { line: 6, visit: 3, variables: ["low", "best"] },
        { line: 6, visit: 4, variables: ["low", "best"] },
      ],
    },
  },
  {
    ...base,
    id: "python-mixed-problems-1-longest-chain",
    prompt: {
      id: "Tulis longest_chain(nums) yang mengembalikan panjang deret bilangan bulat berurutan terpanjang (misalnya 4, 5, 6) yang semua nilainya ada di nums. Posisi di list tidak penting dan duplikat dihitung sekali. List kosong menghasilkan 0. Solusimu harus O(n log n) atau lebih cepat. Solusi O(n^2) akan melewati batas operasi pada input besar.",
      en: "Write longest_chain(nums), which returns the length of the longest run of consecutive integers (such as 4, 5, 6) whose values all appear in nums. Their positions do not matter and duplicates count once. An empty list gives 0. Your solution must be O(n log n) or faster. An O(n^2) solution will exceed the operation limit on large input.",
    },
    starter: `def longest_chain(nums):
    return 0`,
    solution: `def longest_chain(nums):
    values = set(nums)
    best = 0
    for x in values:
        if x - 1 in values:
            continue
        length = 1
        while x + length in values:
            length += 1
        best = max(best, length)
    return best`,
    explanation: {
      id: "Masukkan semua nilai ke set, lalu mulai menghitung hanya dari nilai yang tidak punya x - 1. Setiap nilai dikunjungi paling banyak dua kali, jadi rata-rata O(n). Mengurutkan lalu memindai juga benar, dengan O(n log n).",
      en: "Put every value in a set, then start counting only from values without x - 1. Each value is visited at most twice, so it is O(n) on average. Sorting and scanning is also correct, at O(n log n).",
    },
    task: {
      type: "code",
      tests: [
        { call: "longest_chain([20, 4, 6, 5])", expected: "3" },
        { call: "longest_chain([1, 3, 5])", expected: "1" },
        { call: "[longest_chain([]), longest_chain([9])]", expected: "[0, 1]", hidden: true },
        { call: "longest_chain([2, 2, 3, 3])", expected: "2", hidden: true },
        { call: "longest_chain([0, -2, -1, 7])", expected: "3", hidden: true },
        { call: "longest_chain(list(range(5000)))", expected: "5000", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "python-mixed-problems-1-handshakes",
    prompt: {
      id: "Hitung hanya pemanggilan print() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 12, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "Count only the print() calls when work(n) is called once. How many are there for n = 12, what is the formula, and how does it grow?",
    },
    explanation: {
      id: "j selalu mulai setelah i, jadi setiap pasangan dicetak sekali. Jumlahnya (n-1) + (n-2) + ... + 0 = n(n-1)/2. Walaupun kira-kira setengah dari n x n, pertumbuhannya tetap kuadratik.",
      en: "j always starts after i, so each pair is printed once. The count is (n-1) + (n-2) + ... + 0 = n(n-1)/2. It is about half of n x n, but the growth is still quadratic.",
    },
    task: {
      type: "complexity",
      code: `def work(n):
    for i in range(n):
        for j in range(i + 1, n):
            print(i, j)`,
      call: "work(n)",
      n: 12,
      formula: "n*(n-1)/2",
      growth: "quadratic",
    },
  },
];

export const mixedProblems1: LevelContent = {
  lesson: {
    level: "mixed-problems-1",
    sections: [
      {
        title: { id: "Tanpa label", en: "No labels" },
        body: {
          id: "Saat berlatih satu topik, kamu sudah tahu cara menjawabnya sebelum membaca soal. Ujian sebenarnya seperti memasak dengan isi kulkas yang acak: kamu harus memutuskan sendiri alat dan caranya.\n\nLevel ini mencampur soal list, string, set, dan dict. Nama polanya tidak disebut. Kamu yang menemukannya dari petunjuk, lalu menulis atau menelusuri kodenya.",
          en: "When you practice one topic, you know how to answer before you read the problem. The real test is like cooking with whatever is in the fridge: you decide the tools and the method yourself.\n\nThis level mixes list, string, set and dict problems. The pattern is not named. You find it from the clues, then write or trace the code.",
        },
      },
      {
        title: { id: "Empat langkah", en: "Four steps" },
        body: {
          id: "Pertama, ulangi soalnya dengan kalimatmu sendiri. Sebutkan input, output, dan kasus tepi: kosong, satu elemen, duplikat, dan angka negatif.\n\nKedua, selesaikan contoh kecil dengan tangan. Perhatikan informasi apa yang kamu ingat saat bergerak dari elemen ke elemen. Itu sering menjadi variabel atau isi dict.\n\nKetiga, tulis cara paling polos beserta biayanya. Lalu cari kerja yang diulang. Kalau kamu berkali-kali mencari di list, set atau dict bisa membantu.\n\nKeempat, telusuri kodemu dengan contoh dan kasus tepi sebelum menganggapnya selesai.",
          en: "First, restate the problem in your own words. Name the input, the output and the edge cases: empty, one element, duplicates and negative numbers.\n\nSecond, solve a small example by hand. Notice what you remember as you move from element to element. That often becomes a variable or the contents of a dict.\n\nThird, write down the plainest method and its cost. Then look for repeated work. When you search a list again and again, a set or a dict can help.\n\nFourth, trace your code with the examples and edge cases before calling it done.",
        },
      },
      {
        title: { id: "Telusuri satu contoh", en: "Trace one example" },
        body: {
          id: "Soalnya: cari nilai yang muncul di kedua daftar, masing-masing ditulis sekali. Cara polos memeriksa setiap pasangan, sekitar n x m langkah.\n\nKerja yang diulang adalah mencari di `b`. Baris 3 memindahkan `b` ke set bernama `wanted`. Di baris 4 sampai 7, setiap nilai dari `a` diperiksa sekali. Nilai yang cocok dicetak lalu dihapus dari set, supaya tidak tercetak dua kali.\n\nProgram mencetak 3, lalu 7. Waktunya O(n + m) rata-rata, dengan memori O(m).",
          en: "The problem: find the values that appear in both lists, each written once. The plain way checks every pair, about n x m steps.\n\nThe repeated work is searching `b`. Line 3 moves `b` into a set called `wanted`. In lines 4 to 7, each value of `a` is checked once. A match is printed and then removed from the set, so it is not printed twice.\n\nThe program prints 3, then 7. The time is O(n + m) on average, with O(m) memory.",
        },
        code: `a = [3, 7, 3, 8]
b = [7, 3, 7]
wanted = set(b)
for x in a:
    if x in wanted:
        print(x)
        wanted.remove(x)`,
      },
      {
        title: { id: "Kalau macet", en: "When you are stuck" },
        body: {
          id: "Coba tanyakan: apakah mengurutkan data membuat soalnya lebih mudah? Apakah aku butuh jumlah kemunculan, bukan hanya ada atau tidak? Apakah jawabannya bagian yang berurutan? Bisakah hasil sebelumnya dipakai untuk menghitung hasil berikutnya?\n\nPerhatikan juga apa yang boleh diubah. `data.sort()` mengubah list asli dan mengembalikan `None`. `sorted(data)` membuat list baru dan urutan asli tetap ada.",
          en: "Ask yourself: does sorting the data make the problem easier? Do I need how often something occurs, not just whether it does? Is the answer a consecutive part? Can an earlier result be used to compute the next one?\n\nAlso watch what you are allowed to change. `data.sort()` changes the original list and returns `None`. `sorted(data)` builds a new list and the original order stays.",
        },
      },
      {
        title: { id: "Daftar periksa", en: "Checklist" },
        body: {
          id: "Sebelum mengirim jawaban, baca lagi soalnya sekali. Apakah outputnya nilai, index, jumlah, atau panjang? Apakah urutan hasil penting? Apa yang dikembalikan saat tidak ada jawaban? Coba list kosong, satu elemen, dan semua elemen sama. Kalau soal memberi batas waktu, hitung kasar langkah solusimu untuk input terbesar. Satu loop di dalam loop lain sering terlalu lambat untuk ribuan elemen.",
          en: "Before you submit, read the problem once more. Is the output a value, an index, a count or a length? Does the order of the result matter? What is returned when there is no answer? Try an empty list, one element and all elements equal. When the problem limits time, roughly count the steps of your solution for the largest input. A loop inside another loop is often too slow for thousands of elements.",
        },
      },
    ],
  },
  questions,
};
