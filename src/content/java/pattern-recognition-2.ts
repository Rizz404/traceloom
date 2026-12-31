import type { LevelContent, Question } from "../types";

const base = { version: 1, level: "pattern-recognition-2" };
const which = { id: "Pendekatan", en: "Approach" };

const questions: Question[] = [
  {
    ...base,
    id: "java-pattern-recognition-2-budget",
    prompt: {
      id: "Setiap hari kamu mengeluarkan sejumlah uang yang selalu positif. Cari deretan hari berurutan terpanjang dengan total paling banyak B. Pendekatan mana yang cocok dan O(n)?",
      en: "Every day you spend an amount that is always positive. Find the longest run of consecutive days with a total of at most B. Which approach fits and is O(n)?",
    },
    choices: [
      {
        prompt: which,
        options: [
          { id: "Urutkan pengeluaran, lalu ambil yang termurah dulu", en: "Sort the amounts, then take the cheapest first" },
          { id: "Window berukuran tetap sebesar B", en: "A fixed window of size B" },
          { id: "Window yang membesar di kanan dan mengecil di kiri", en: "A window that grows on the right and shrinks on the left" },
          { id: "Coba semua hari awal dan hari akhir", en: "Try every start day and end day" },
        ],
      },
    ],
    explanation: {
      id: "Petunjuknya adalah hari berurutan, terpanjang, dan angka yang selalu positif. Karena positif, membuang hari kiri pasti menurunkan total, jadi variable window benar. Mengurutkan merusak urutan hari.",
      en: "The clues are consecutive days, longest and amounts that are always positive. Because they are positive, dropping the left day surely lowers the total, so a variable window is correct. Sorting destroys the order of days.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "java-pattern-recognition-2-temperature",
    prompt: {
      id: "Sebuah array berisi perubahan suhu harian, bisa positif, nol, atau negatif. Hitung banyaknya rentang hari berurutan yang total perubahannya tepat k. Pendekatan mana yang benar dan O(n) rata-rata?",
      en: "An array holds daily temperature changes, which can be positive, zero or negative. Count the ranges of consecutive days whose total change is exactly k. Which approach is correct and O(n) on average?",
    },
    choices: [
      {
        prompt: which,
        options: [
          { id: "Sliding window yang mengecil saat total melewati k", en: "A sliding window that shrinks when the total passes k" },
          { id: "Running total dengan HashMap berisi jumlah kemunculannya", en: "A running total with a HashMap of how often each total appeared" },
          { id: "Urutkan array, lalu dua pointer", en: "Sort the array, then use two pointers" },
          { id: "Binary search pada array asli", en: "Binary search on the original array" },
        ],
      },
    ],
    explanation: {
      id: "Petunjuk penentunya adalah angka negatif bersama syarat tepat k. Total tidak lagi selalu naik saat window membesar, jadi sliding window bisa melewatkan jawaban. Mengurutkan menghilangkan makna berurutan.",
      en: "The deciding clue is negative numbers together with exactly k. The total no longer always rises when the window grows, so a sliding window can miss answers. Sorting destroys what consecutive means.",
    },
    task: { type: "choice", answers: [1] },
  },
  {
    ...base,
    id: "java-pattern-recognition-2-window-fails",
    prompt: {
      id: "Tulis semua output program, satu baris per IO.println().",
      en: "Write everything the program prints, one line per IO.println().",
    },
    explanation: {
      id: "Program ini memakai window pada data dengan angka negatif. Saat total menjadi 10, angka 4 dan 6 dibuang, padahal -5 yang datang kemudian akan membuat rentang dari awal berjumlah 5. Karena itu program mencetak 0 walaupun jawabannya ada.",
      en: "This program uses a window on data with a negative number. When the total becomes 10, the 4 and the 6 are dropped, although the -5 that comes later would make the range from the start add up to 5. So the program prints 0 even though an answer exists.",
    },
    task: {
      type: "output",
      code: `void main() {
    int[] changes = {4, 6, -5};
    int left = 0;
    int sum = 0;
    int found = 0;
    for (int right = 0; right < changes.length; right++) {
        sum += changes[right];
        while (sum > 5 && left <= right) {
            sum -= changes[left];
            left++;
        }
        if (sum == 5) found++;
        IO.println(left + " " + sum);
    }
    IO.println(found);
}`,
    },
  },
  {
    ...base,
    id: "java-pattern-recognition-2-tokens",
    prompt: {
      id: "Sebuah arena permainan memakai token bernilai 1, 8, dan 12, masing-masing tanpa batas. Untuk jumlah berapa pun, cari banyak token paling sedikit. Pendekatan mana yang selalu benar?",
      en: "An arcade uses tokens worth 1, 8 and 12, each in unlimited supply. For any amount, find the smallest number of tokens. Which approach is always correct?",
    },
    choices: [
      {
        prompt: which,
        options: [
          { id: "Selalu ambil token terbesar yang masih muat", en: "Always take the largest token that still fits" },
          { id: "Sliding window atas nilai token", en: "A sliding window over the token values" },
          { id: "Dua pointer pada nilai token yang terurut", en: "Two pointers on the sorted token values" },
          { id: "Dynamic programming atas semua jumlah dari 0 sampai target", en: "Dynamic programming over every amount from 0 to the target" },
        ],
      },
    ],
    explanation: {
      id: "Pilihan terbesar tidak selalu optimal. Untuk 16, cara itu memberi 12 + 1 + 1 + 1 + 1, padahal 8 + 8 cukup dua token. Pilihan yang saling memengaruhi dengan submasalah berulang menunjuk ke dynamic programming.",
      en: "Taking the largest is not always optimal. For 16 it gives 12 + 1 + 1 + 1 + 1, while 8 + 8 needs only two tokens. Choices that affect each other, with repeated subproblems, point to dynamic programming.",
    },
    task: { type: "choice", answers: [3] },
  },
  {
    ...base,
    id: "java-pattern-recognition-2-halving-count",
    prompt: {
      id: "Hitung hanya pemanggilan IO.println() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 64, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "Count only the IO.println() calls when work(n) is called once. How many are there for n = 64, what is the formula, and how does it grow?",
    },
    explanation: {
      id: "Loop luar berjalan n kali. Loop dalam membagi j dengan `/= 2` sampai 1, jadi berjalan floor(log n) kali. Totalnya n x floor(log n). Pola ini muncul saat setiap dari n item dicari dengan binary search.",
      en: "The outer loop runs n times. The inner loop halves j with `/= 2` down to 1, so it runs floor(log n) times. The total is n x floor(log n). This shape appears when each of n items is found with a binary search.",
    },
    task: {
      type: "complexity",
      code: `void work(int n) {
    for (int item = 0; item < n; item++) {
        for (int j = n; j > 1; j /= 2) {
            IO.println(item + " " + j);
        }
    }
}`,
      call: "work(n)",
      n: 64,
      formula: "n*floor(log n)",
      growth: "linearithmic",
    },
  },
  {
    ...base,
    id: "java-pattern-recognition-2-capacity",
    prompt: {
      id: "Peti dengan berat bilangan bulat dari 1 sampai 1000 harus dikirim sesuai urutan dalam paling banyak days hari (days >= 1). Ada paling banyak 1000 peti. Setiap hari truk membawa peti berikutnya secara berurutan selama totalnya tidak melebihi kapasitas. Tulis smallestCapacity(weights, days) yang mengembalikan kapasitas terkecil yang cukup, atau 0 untuk array kosong. Mencoba kapasitas satu per satu akan melewati batas operasi pada input besar.",
      en: "Crates with whole number weights from 1 to 1000 must be shipped in order within at most days days (days >= 1). There are at most 1000 crates. Each day the truck takes the next crates in order as long as their total does not exceed its capacity. Write smallestCapacity(weights, days), which returns the smallest capacity that is enough, or 0 for an empty array. Trying capacities one by one will exceed the operation limit on large input.",
    },
    starter: `int smallestCapacity(int[] weights, int days) {
    return 0;
}`,
    solution: `int smallestCapacity(int[] weights, int days) {
    int low = 0;
    int high = 0;
    for (int w : weights) {
        low = Math.max(low, w);
        high += w;
    }
    while (low < high) {
        int mid = low + (high - low) / 2;
        int used = 1;
        int load = 0;
        for (int w : weights) {
            if (load + w > mid) {
                used++;
                load = 0;
            }
            load += w;
        }
        if (used <= days) high = mid;
        else low = mid + 1;
    }
    return low;
}`,
    explanation: {
      id: "Petunjuknya: cari nilai terkecil yang cukup, dan kapasitas yang lebih besar pasti juga cukup. Sifat itu memungkinkan binary search pada jawaban, dari peti terberat sampai total semua peti. Tiap tebakan diperiksa dengan satu loop. `low + (high - low) / 2` menghindari overflow dari `low + high` pada angka yang sangat besar.",
      en: "The clues: find the smallest value that is enough, and any larger capacity is enough too. That property allows a binary search on the answer, from the heaviest crate to the total of all crates. Each guess is checked with one loop. `low + (high - low) / 2` avoids the overflow that `low + high` has with very large numbers.",
    },
    task: {
      type: "code",
      tests: [
        { call: "smallestCapacity(new int[]{3, 2, 2, 4}, 2)", expected: "6" },
        { call: "smallestCapacity(new int[]{5, 1, 1}, 3)", expected: "5" },
        { call: "new int[]{smallestCapacity(new int[]{}, 1), smallestCapacity(new int[]{7}, 4)}", expected: "new int[]{0, 7}", hidden: true },
        { call: "smallestCapacity(new int[]{4, 4, 4}, 1)", expected: "12", hidden: true },
        { call: "smallestCapacity(new int[]{1, 9, 1, 9}, 3)", expected: "10", hidden: true },
        { call: "smallestCapacity(IntStream.range(0, 1000).map(i -> 1000).toArray(), 1)", expected: "1000000", hidden: true },
      ],
    },
  },
];

export const patternRecognition2: LevelContent = {
  lesson: {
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
          id: "Sliding window melawan prefix sum dengan `HashMap`. Window benar untuk jumlah kalau semua angka positif. Dengan angka negatif dan syarat jumlah tepat `k`, pakai prefix sum.\n\nGreedy melawan dynamic programming. Greedy mengambil pilihan terbaik saat ini dan tidak pernah kembali. Ia hanya benar kalau kamu bisa menjelaskan mengapa pilihan itu aman. Satu contoh yang gagal sudah cukup untuk menolaknya.\n\n`HashMap` atau `HashSet` melawan dua pointer. Keduanya bisa mencari pasangan. `HashMap` atau `HashSet` bekerja pada data acak dengan memori O(n). Dua pointer butuh data terurut dan memori O(1).",
          en: "Sliding window against prefix sums with a `HashMap`. A window is correct for sums when all numbers are positive. With negative numbers and a sum of exactly `k`, use prefix sums.\n\nGreedy against dynamic programming. Greedy takes the best choice right now and never goes back. It is correct only when you can explain why that choice is safe. One failing example is enough to reject it.\n\nA `HashMap` or `HashSet` against two pointers. Both can find a pair. A `HashMap` or `HashSet` works on unordered data with O(n) memory. Two pointers need sorted data and O(1) memory.",
        },
      },
      {
        title: { id: "Uji dengan contoh pembantah", en: "Test with a counterexample" },
        body: {
          id: "Program ini mengambil koin terbesar dulu untuk nilai 12 dengan koin 9, 6, dan 1. Baris 4 sampai 9 mengambil 9, lalu 1, 1, dan 1. Hasilnya 4 koin.\n\nPadahal 6 + 6 hanya 2 koin. Contoh kecil ini membuktikan greedy salah untuk kumpulan koin ini. Sebaliknya, beberapa contoh yang berhasil tidak membuktikan sebuah greedy benar.",
          en: "This program takes the largest coin first for the amount 12 with coins 9, 6 and 1. Lines 4 to 9 take 9, then 1, 1 and 1. The result is 4 coins.\n\nYet 6 + 6 needs only 2 coins. This small example proves greedy wrong for this set of coins. In contrast, a few successful examples do not prove a greedy method right.",
        },
        code: `void main() {
    int rest = 12;
    int used = 0;
    for (int coin : new int[]{9, 6, 1}) {
        while (rest >= coin) {
            rest -= coin;
            used++;
        }
    }
    IO.println(used);
}`,
      },
      {
        title: { id: "Mencari di ruang jawaban", en: "Searching the answer space" },
        body: {
          id: "Ada petunjuk yang mudah terlewat. Soal meminta nilai terkecil yang cukup, misalnya kapasitas atau kecepatan. Kalau sebuah nilai cukup, semua nilai yang lebih besar juga cukup.\n\nSifat itu membuat jawaban tersusun seperti data terurut: tidak, tidak, ya, ya. Kamu bisa binary search pada angkanya, lalu memeriksa tiap tebakan dengan satu loop.",
          en: "One clue is easy to miss. The problem asks for the smallest value that is enough, such as a capacity or a speed. When a value is enough, every larger value is enough too.\n\nThat property lines the answers up like sorted data: no, no, yes, yes. You can binary search the number itself and check each guess with one loop.",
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
  },
  questions,
};
