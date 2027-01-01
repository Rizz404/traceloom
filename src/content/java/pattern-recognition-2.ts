import type { LevelContent, Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "pattern-recognition-2" };
const which = { id: "Pendekatan", en: "Approach" };
const predict = {
  id: "Tulis semua output program, satu baris per IO.println().",
  en: "Write everything the program prints, one line per IO.println().",
};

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
  {
    ...base,
    id: "java-pattern-recognition-2-neighbors",
    prompt: predict,
    ...varying(
      [9,8,2,2],
      (int) => [int(6, 9), int(6, 9), int(1, 2), int(1, 3)],
      ([x, z, more, w]) => {
        const y = Math.max(x, z) + more;
        return {
          explanation: {
            id: `Dua posisi bersebelahan tidak boleh diambil bersama. Cara greedy mengambil yang terbesar, ${y}, sehingga ${x} dan ${z} tertutup, lalu hanya bisa menambah ${w}: totalnya ${y + w}. Loop terakhir adalah dynamic programming: untuk tiap angka ia memilih antara melewati atau mengambilnya, dan menemukan ${x} + ${z} = ${x + z}.`,
            en: `Two neighboring positions cannot both be taken. The greedy way takes the largest, ${y}, which blocks ${x} and ${z}, and can then only add ${w}: a total of ${y + w}. The last loop is dynamic programming: for each number it chooses between skipping and taking it, and finds ${x} + ${z} = ${x + z}.`,
          },
          task: {
            type: "output",
            code: `void main() {
    int[] tips = {${x}, ${y}, ${z}, ${w}};
    int[] free = tips.clone();
    int greedy = 0;
    for (int turn = 0; turn < free.length; turn++) {
        int i = 0;
        for (int j = 1; j < free.length; j++) {
            if (free[j] > free[i]) i = j;
        }
        greedy += free[i];
        free[i] = 0;
        if (i > 0) free[i - 1] = 0;
        if (i + 1 < free.length) free[i + 1] = 0;
    }
    int before = 0;
    int best = 0;
    for (int tip : tips) {
        int next = Math.max(best, before + tip);
        before = best;
        best = next;
    }
    IO.println(greedy);
    IO.println(best);
}`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "java-pattern-recognition-2-caller-order",
    prompt: predict,
    ...varying(
      [14,8,1,9],
      (int) => [int(13, 18), int(5, 8), int(1, 4), int(9, 12)],
      ([hi, mid, lo, next]) => ({
        explanation: {
          id: `Dua pointer butuh data terurut, jadi function mengurutkan dulu. Karena function menerima array yang sama, bukan salinannya, urutan queue ikut berubah: elemen pertama sekarang ${lo}, bukan ${hi}, dan yang terakhir ${hi}. Jawaban true tetap benar, tetapi kalau urutan datang masih dibutuhkan, urutkan salinan atau pakai set.`,
          en: `Two pointers need sorted data, so the function sorts first. Because the function receives the same array, not a copy, the order of queue changes too: the first element is now ${lo}, not ${hi}, and the last is ${hi}. The answer true is still right, but when the arrival order is still needed, sort a copy or use a set.`,
        },
        task: {
          type: "output",
          code: `boolean hasPair(int[] xs, int target) {
    Arrays.sort(xs);
    int left = 0;
    int right = xs.length - 1;
    while (left < right && xs[left] + xs[right] != target) {
        if (xs[left] + xs[right] > target) right--;
        else left++;
    }
    return left < right;
}

void main() {
    int[] queue = {${hi}, ${mid}, ${lo}, ${next}};
    IO.println(hasPair(queue, ${mid + next}));
    IO.println(queue[0] + " " + queue[3]);
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "java-pattern-recognition-2-eating-speed",
    prompt: {
      id: "Setiap jam mesin memproses paling banyak speed barang dari satu tumpukan saja. Tulis semua output program, satu baris per IO.println().",
      en: "Each hour a machine handles at most speed items from one pile only. Write everything the program prints, one line per IO.println().",
    },
    ...varying(
      [3,9,10,4],
      (int) => [int(3, 6), int(7, 9), int(10, 12), int(4, 6)],
      ([a, b, d, h]) => {
        const need = (s: number) => [a, b, d].reduce((sum, p) => sum + Math.ceil(p / s), 0);
        let low = 1;
        let high = d;
        while (low < high) {
          const mid = Math.floor((low + high) / 2);
          if (need(mid) <= h) high = mid;
          else low = mid + 1;
        }
        return {
          explanation: {
            id: `Makin cepat mesinnya, makin sedikit jam yang dibutuhkan, jadi jawabannya tersusun tidak, tidak, ya, ya dan bisa dicari dengan binary search. Sisa jam pada sebuah tumpukan tetap dihitung satu jam, sehingga pembagian dibulatkan ke atas. Kecepatan ${low} butuh ${need(low)} jam, sedangkan ${low - 1} butuh ${need(low - 1)} jam, lebih dari ${h}.`,
            en: `A faster machine needs fewer hours, so the answers line up as no, no, yes, yes and binary search works. A leftover in a pile still takes a full hour, so the division is rounded up. Speed ${low} needs ${need(low)} hours, while ${low - 1} needs ${need(low - 1)} hours, more than ${h}.`,
          },
          task: {
            type: "output",
            code: `void main() {
    int[] piles = {${a}, ${b}, ${d}};
    int limit = ${h};
    int low = 1;
    int high = ${d};
    while (low < high) {
        int speed = (low + high) / 2;
        int hours = 0;
        for (int pile : piles) hours += (pile + speed - 1) / speed;
        IO.println(speed + " " + hours);
        if (hours <= limit) high = speed;
        else low = speed + 1;
    }
    IO.println("answer " + low);
}`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "java-pattern-recognition-2-remainders",
    prompt: {
      id: "Program ini mencari rentang berurutan terpanjang yang jumlahnya habis dibagi 5. first[sisa] menyimpan banyaknya elemen saat sisa itu pertama kali muncul. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2, 3].",
      en: "This program looks for the longest consecutive range whose sum is divisible by 5. first[rest] stores how many elements had been added when that remainder first appeared. Fill in the variables right after the given line has run. Write an array like [1, 2, 3].",
    },
    ...varying(
      [1,2,0,1],
      (int) => [int(1, 4), int(1, 3), int(0, 1), int(0, 1)],
      ([r, pick, j, k]) => {
        const s = pick >= 5 - r ? pick + 1 : pick;
        const a = r + 5 * j;
        const m = 5 - s + 5 * k;
        return {
          explanation: {
            id: `Dua total dengan sisa yang sama berarti elemen di antaranya berjumlah kelipatan 5. Setelah elemen ketiga, sisanya ${r} lagi, yang pertama muncul setelah 1 elemen, jadi panjangnya 2. first tidak ditimpa, supaya rentangnya sepanjang mungkin. Setelah elemen keempat sisanya ${(r + s) % 5}, yang pertama muncul setelah 2 elemen.`,
            en: `Two totals with the same remainder mean the elements between them add up to a multiple of 5. After the third element the remainder is ${r} again, first seen after 1 element, so the length is 2. first is not overwritten, so that ranges stay as long as possible. After the fourth element the remainder is ${(r + s) % 5}, first seen after 2 elements.`,
          },
          task: {
            type: "trace",
            code: `void main() {
    int[] nums = {${a}, ${s}, ${m}, ${s}};
    int[] first = {0, -1, -1, -1, -1};
    int total = 0;
    int best = 0;
    for (int i = 0; i < nums.length; i++) {
        total += nums[i];
        int rest = total % 5;
        if (first[rest] == -1) first[rest] = i + 1;
        int length = i + 1 - first[rest];
        best = Math.max(best, length);
    }
}`,
            checkpoints: [
              { line: 11, visit: 2, variables: ["first", "best"] },
              { line: 11, visit: 3, variables: ["rest", "length", "best"] },
              { line: 11, visit: 4, variables: ["rest", "length", "best"] },
            ],
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "java-pattern-recognition-2-two-lists",
    prompt: {
      id: "a dan b adalah jam berangkat bus dari dua perusahaan, masing-masing sudah urut. Program mencari selisih terkecil antara satu jam dari a dan satu jam dari b. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "a and b are the bus departure times of two companies, each sorted. The program looks for the smallest difference between one time from a and one from b. Fill in the variables right after the given line has run.",
    },
    ...varying(
      [9,0,2],
      (int) => [int(0, 20), int(0, 1), int(1, 2)],
      ([k, d, g]) => ({
        explanation: {
          id: `Karena kedua daftar terurut, index pada nilai yang lebih kecil bisa dimajukan: nilai itu tidak akan lebih dekat dengan nilai-nilai berikutnya di daftar lain. Selisih terkecil baru menjadi ${g} pada pasangan terakhir, ${k + 19} dan ${k + 19 + g}. Cukup 5 perbandingan, bukan 9.`,
          en: `Because both lists are sorted, the index at the smaller value can move on: that value cannot get any closer to later values of the other list. The smallest difference only becomes ${g} at the last pair, ${k + 19} and ${k + 19 + g}. It takes 5 comparisons, not 9.`,
        },
        task: {
          type: "trace",
          code: `void main() {
    int[] a = {${k + 1}, ${k + 8}, ${k + 19}};
    int[] b = {${k + 4 + d}, ${k + 12}, ${k + 19 + g}};
    int i = 0;
    int j = 0;
    int best = 100;
    while (i < a.length && j < b.length) {
        best = Math.min(best, Math.abs(a[i] - b[j]));
        if (a[i] < b[j]) i++;
        else j++;
    }
}`,
          checkpoints: [
            { line: 8, visit: 2, variables: ["i", "j", "best"] },
            { line: 8, visit: 4, variables: ["i", "j", "best"] },
            { line: 8, visit: 5, variables: ["i", "j", "best"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "java-pattern-recognition-2-not-monotone",
    prompt: {
      id: "Untuk soal mana binary search pada jawaban TIDAK bisa dipakai?",
      en: "For which problem can binary search on the answer NOT be used?",
    },
    choices: [
      {
        prompt: { id: "Soal", en: "Problem" },
        options: [
          { id: "Kecepatan unduh terkecil agar semua file selesai sebelum batas waktu", en: "The smallest download speed that finishes all files before a deadline" },
          { id: "Banyak hari menabung tersedikit agar tabungan mencapai target, dengan setoran yang selalu positif", en: "The fewest days of saving to reach a goal, when every deposit is positive" },
          { id: "Ukuran baris terkecil (minimal 2) agar 77 kursi terbagi habis tanpa sisa", en: "The smallest row size (at least 2) that splits 77 chairs with none left over" },
          { id: "Kapasitas lift terkecil agar semua kotak terangkut berurutan dalam paling banyak 5 perjalanan", en: "The smallest lift capacity that moves all boxes in order within 5 trips" },
        ],
      },
    ],
    explanation: {
      id: "Binary search pada jawaban butuh sifat: kalau sebuah nilai cukup, semua yang lebih besar juga cukup. Pada tiga soal lain sifat itu ada. Pembagian tanpa sisa tidak: ukuran 7 bisa membagi 77, tetapi ukuran 8 tidak.",
      en: "Binary search on the answer needs this property: when a value is enough, every larger one is enough too. The other three problems have it. Exact division does not: size 7 divides 77, but size 8 does not.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "java-pattern-recognition-2-limits",
    prompt: {
      id: "Diberikan angka bulat positif dan target T. Tentukan apakah ada sekumpulan angka (tidak harus berdampingan) yang jumlahnya tepat T. Pilih cara yang selalu benar dan cukup cepat untuk tiap batas.",
      en: "You get positive whole numbers and a target T. Decide whether some of the numbers (not necessarily neighbors) add up to exactly T. Pick the method that is always correct and fast enough for each set of limits.",
    },
    choices: [
      {
        prompt: { id: "Paling banyak 14 angka, angka dan T sampai 10 triliun", en: "At most 14 numbers, the numbers and T up to 10 trillion" },
        options: [
          { id: "Sliding window", en: "A sliding window" },
          { id: "Array dengan satu entry untuk tiap total dari 0 sampai T", en: "An array with one entry for each total from 0 to T" },
          { id: "Ambil terus angka terbesar yang masih muat", en: "Keep taking the largest number that still fits" },
          { id: "Coba semua subset", en: "Try every subset" },
        ],
      },
      {
        prompt: { id: "600 angka, masing-masing sampai 100, T sampai 60000", en: "600 numbers, each up to 100, T up to 60000" },
        options: [
          { id: "Sliding window", en: "A sliding window" },
          { id: "Array dengan satu entry untuk tiap total dari 0 sampai T", en: "An array with one entry for each total from 0 to T" },
          { id: "Ambil terus angka terbesar yang masih muat", en: "Keep taking the largest number that still fits" },
          { id: "Coba semua subset", en: "Try every subset" },
        ],
      },
    ],
    explanation: {
      id: "Soalnya sama, batasnya yang memilih cara. 14 angka hanya punya 16384 subset, sedangkan array sampai 10 triliun tidak bisa dibuat. 600 angka punya 2^600 subset, sedangkan array total cukup sekitar 600 x 60000 = 36 juta langkah. Mengambil yang terbesar bisa salah, dan window hanya memeriksa angka yang berdampingan.",
      en: "The problem is the same, the limits choose the method. 14 numbers have only 16384 subsets, while an array up to 10 trillion cannot be made. 600 numbers have 2^600 subsets, while an array of totals needs about 600 x 60000 = 36 million steps. Taking the largest can be wrong, and a window only checks neighboring numbers.",
    },
    task: { type: "choice", answers: [3, 1] },
  },
  {
    ...base,
    id: "java-pattern-recognition-2-widest-gap",
    prompt: {
      id: "spots berisi posisi yang bisa dipasangi router di satu lorong, berbeda dan urut naik. Posisi dari 0 sampai 1000000. Pasang k router (2 <= k <= panjang spots) sehingga jarak terkecil antara dua router sebesar mungkin. Tulis widestGap(spots, k) yang mengembalikan jarak terkecil terbesar itu. Mencoba jarak satu per satu akan melewati batas operasi pada input besar.",
      en: "spots holds the places where a router can be mounted in one corridor, distinct and ascending. Positions are from 0 to 1000000. Mount k routers (2 <= k <= length of spots) so that the smallest distance between two routers is as large as possible. Write widestGap(spots, k), which returns that largest smallest distance. Trying distances one by one will exceed the operation limit on large input.",
    },
    starter: `int widestGap(int[] spots, int k) {
    return 0;
}`,
    solution: `int widestGap(int[] spots, int k) {
    int low = 1;
    int high = spots[spots.length - 1] - spots[0];
    while (low < high) {
        int mid = low + (high - low + 1) / 2;
        int placed = 1;
        int last = spots[0];
        for (int spot : spots) {
            if (spot - last >= mid) {
                placed++;
                last = spot;
            }
        }
        if (placed >= k) low = mid;
        else high = mid - 1;
    }
    return low;
}`,
    explanation: {
      id: "Kalau jarak d bisa dicapai, semua jarak yang lebih kecil juga bisa, jadi cari d terbesar dengan binary search. Tiap tebakan diperiksa secara greedy: pasang router di posisi pertama yang jaraknya minimal d dari router sebelumnya. Karena mencari nilai terbesar, mid dibulatkan ke atas agar loop berhenti.",
      en: "When a distance d can be reached, every smaller one can too, so binary search for the largest d. Each guess is checked greedily: mount a router at the first spot at least d away from the previous one. Because the largest value is wanted, mid is rounded up so that the loop ends.",
    },
    task: {
      type: "code",
      tests: [
        { call: "widestGap(new int[]{1, 2, 4, 8, 9}, 3)", expected: "3" },
        { call: "widestGap(new int[]{0, 10}, 2)", expected: "10" },
        { call: "widestGap(new int[]{1, 2, 3, 4, 5}, 5)", expected: "1", hidden: true },
        { call: "widestGap(new int[]{0, 1, 2, 100}, 3)", expected: "2", hidden: true },
        { call: "widestGap(new int[]{0, 4, 5, 9, 13}, 4)", expected: "4", hidden: true },
        { call: "widestGap(IntStream.range(0, 200).map(i -> i * 5000).toArray(), 2)", expected: "995000", hidden: true },
        { call: "widestGap(new int[]{0, 3, 7, 1000000}, 3)", expected: "7", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "java-pattern-recognition-2-fix-jumps",
    prompt: {
      id: "Kamu berdiri di index 0. jumps[i] (tidak negatif) adalah lompatan maju terjauh dari index i, dan kamu boleh melompat lebih pendek. canReachEnd(jumps) harus mengembalikan true jika index terakhir bisa dicapai. jumps minimal berisi satu angka. Kode ini selalu melompat sejauh mungkin, dan itu salah. Perbaiki.",
      en: "You stand at index 0. jumps[i] (not negative) is the longest forward jump from index i, and you may jump shorter. canReachEnd(jumps) must return true when the last index can be reached. jumps holds at least one number. This code always jumps as far as it can, which is wrong. Fix it.",
    },
    starter: `boolean canReachEnd(int[] jumps) {
    int at = 0;
    while (at < jumps.length - 1) {
        if (jumps[at] == 0) return false;
        at += jumps[at];
    }
    return true;
}`,
    solution: `boolean canReachEnd(int[] jumps) {
    int reach = 0;
    for (int i = 0; i < jumps.length && i <= reach; i++) {
        reach = Math.max(reach, i + jumps[i]);
    }
    return reach >= jumps.length - 1;
}`,
    explanation: {
      id: "Lompatan terjauh bisa mendarat di angka 0, padahal lompatan yang lebih pendek membuka jalan yang lebih panjang. Jangan memilih satu jalur. Cukup catat reach, yaitu index terjauh yang bisa dicapai, sambil berjalan melewati index yang masih di dalam jangkauan.",
      en: "The longest jump can land on a 0, while a shorter jump opens a longer way. Do not commit to one path. Keep reach, the farthest index that can be reached, while walking over the indices still inside it.",
    },
    task: {
      type: "code",
      tests: [
        { call: "canReachEnd(new int[]{2, 3, 0, 0, 4})", expected: "true" },
        { call: "canReachEnd(new int[]{1, 1, 0, 1})", expected: "false" },
        { call: "canReachEnd(new int[]{0})", expected: "true", hidden: true },
        { call: "canReachEnd(new int[]{3, 4, 0, 0, 0, 0})", expected: "true", hidden: true },
        { call: "canReachEnd(new int[]{1, 2, 0, 1, 0, 0})", expected: "false", hidden: true },
        { call: "canReachEnd(new int[]{2, 0, 0})", expected: "true", hidden: true },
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
