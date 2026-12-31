import type { LevelContent } from "../types";

const base = { version: 1, level: "looping-3" };
const predict = {
  id: "Tulis semua output program, satu baris per IO.println().",
  en: "Write everything the program prints, one line per IO.println().",
};

export const looping3: LevelContent = {
  lesson: {
    level: "looping-3",
    sections: [
      {
        title: { id: "Mengenal array", en: "Meet the array" },
        body: {
          id: "Bayangkan setumpuk kertas ulangan. Kamu membacanya satu per satu sambil mencatat hal yang kamu cari, misalnya berapa yang lulus atau nilai tertinggi.\n\nArray adalah daftar nilai yang berurutan dan bertipe sama. `int[]` berarti array berisi `int`. Panjangnya tetap setelah dibuat. Posisinya disebut indeks dan mulai dari 0. Pada `{9, 1, 5}`, indeks 0 berisi 9 dan indeks 2 berisi 5. `xs.length` memberi banyaknya elemen, yaitu 3.\n\nAda dua cara membacanya. Enhanced for, `for (int x : xs)`, langsung memberi nilainya. Loop `for` dengan indeks memakai `xs[i]`, berguna saat kamu juga perlu tahu posisinya. Indeks terakhir adalah `xs.length - 1`, jadi kondisinya `i < xs.length`.",
          en: "Imagine a stack of exam papers. You read them one by one and note what you are looking for, such as how many passed or the highest score.\n\nAn array is an ordered list of values of the same type. `int[]` means an array that holds `int` values. Its length is fixed once it is created. A position is called an index and starts at 0. In `{9, 1, 5}`, index 0 holds 9 and index 2 holds 5. `xs.length` gives the number of elements, which is 3.\n\nThere are two ways to read it. The enhanced for, `for (int x : xs)`, gives you the values directly. A `for` loop with an index uses `xs[i]`, which helps when you also need the position. The last index is `xs.length - 1`, so the condition is `i < xs.length`.",
        },
        code: `void main() {
    int[] xs = {9, 1, 5};
    for (int x : xs) {
        IO.println(x);
    }
    for (int i = 0; i < xs.length; i++) {
        IO.println(i + " " + xs[i]);
    }
}`,
      },
      {
        title: { id: "Count, sum, dan filter", en: "Count, sum and filter" },
        body: {
          id: "Filter berarti memilih elemen dengan `if` di dalam loop. Setelah terpilih, kamu bisa melakukan hal yang berbeda.\n\nCount menghitung banyaknya yang lolos: `count++`. Sum menjumlahkan nilainya: `total += x`. Kalau yang diminta elemennya, simpan ke daftar baru. Array tidak bisa bertambah panjang, jadi di sini dipakai `ArrayList`, daftar yang bisa tumbuh dengan `picked.add(x)`. `List<Integer>` berarti daftar berisi bilangan bulat, dan `<>` di sisi kanan memakai tipe isi yang sama.\n\nDi program ini hanya 18 dan 25 yang lebih besar dari 11. Angka 11 sendiri tidak lolos, karena 11 > 11 salah. Jadi `count` menjadi 2, `total` menjadi 43, dan `picked` berisi `[18, 25]`.",
          en: "Filtering means picking elements with an `if` inside the loop. Once an element is picked, you can do different things with it.\n\nCount tracks how many pass: `count++`. Sum adds up their values: `total += x`. If you need the elements themselves, put them in a new list. An array cannot grow, so this program uses an `ArrayList`, a list that grows with `picked.add(x)`. `List<Integer>` means a list of whole numbers, and `<>` on the right side uses the same content type.\n\nIn this program only 18 and 25 are greater than 11. The number 11 itself does not pass, because 11 > 11 is false. So `count` becomes 2, `total` becomes 43, and `picked` holds `[18, 25]`.",
        },
        code: `void main() {
    int[] xs = {18, 6, 25, 11};
    int count = 0;
    int total = 0;
    List<Integer> picked = new ArrayList<>();
    for (int x : xs) {
        if (x > 11) {
            count++;
            total += x;
            picked.add(x);
        }
    }
    IO.println(count + " " + total);
    IO.println(picked);
}`,
      },
      {
        title: { id: "Mencari min dan max", en: "Finding min and max" },
        body: {
          id: "Untuk mencari nilai terkecil, simpan juara sementara. Setiap elemen menantangnya. Kalau lebih kecil, ia menjadi juara baru. Untuk nilai terbesar, gunakan `>`.\n\nNilai awalnya penting. Mulai `smallest` dari `Integer.MAX_VALUE`, yaitu `int` terbesar (2147483647), dan `largest` dari `Integer.MIN_VALUE`, yaitu `int` terkecil. Dengan begitu tidak ada elemen yang kalah dari nilai awal.\n\nTrace program di bawah. Elemen pertama, 4, menggantikan keduanya: `smallest` dan `largest` menjadi 4. Lalu -7 membuat `smallest` menjadi -7, tetapi `largest` tetap 4. Lalu 10 membuat `largest` menjadi 10. Terakhir, -3 tidak mengubah apa pun. Baris 13 mencetak `-7 10`.",
          en: "To find the smallest value, keep a current winner. Every element challenges it. If the element is smaller, it becomes the new winner. For the largest value, use `>`.\n\nThe starting value matters. Start `smallest` at `Integer.MAX_VALUE`, the largest `int` (2147483647), and `largest` at `Integer.MIN_VALUE`, the smallest `int`. That way no element loses against the starting value.\n\nTrace the program below. The first element, 4, replaces both: `smallest` and `largest` become 4. Then -7 makes `smallest` -7, but `largest` stays 4. Then 10 makes `largest` 10. Finally, -3 changes nothing. Line 13 prints `-7 10`.",
        },
        code: `void main() {
    int[] xs = {4, -7, 10, -3};
    int smallest = Integer.MAX_VALUE;
    int largest = Integer.MIN_VALUE;
    for (int x : xs) {
        if (x < smallest) {
            smallest = x;
        }
        if (x > largest) {
            largest = x;
        }
    }
    IO.println(smallest + " " + largest);
}`,
      },
      {
        title: { id: "Kesalahan yang sering terjadi", en: "Common mistakes" },
        body: {
          id: "Memulai dari 0. Jika semua angka negatif, `largest = 0` tidak pernah berubah. Jika semua angka positif, hal yang sama terjadi pada `smallest = 0`.\n\nTertukar antara indeks dan nilai. `i` adalah posisi, `xs[i]` adalah isinya. Menulis `i <= xs.length` membaca satu posisi terlalu jauh dan menimbulkan `ArrayIndexOutOfBoundsException`.\n\nMengira enhanced for bisa mengubah array. `x` adalah salinan nilai elemen, jadi `x = 0` tidak mengubah `xs`. Untuk mengubah isi array, tulis `xs[i] = 0`.\n\nLupa array kosong. Loop tidak berjalan sama sekali, jadi `smallest` tetap `Integer.MAX_VALUE`. Tentukan apa yang harus dikembalikan untuk kasus itu.",
          en: "Starting at 0. If all numbers are negative, `largest = 0` never changes. If all numbers are positive, the same happens to `smallest = 0`.\n\nMixing up index and value. `i` is the position, `xs[i]` is what it holds. Writing `i <= xs.length` reads one position too far and gives an `ArrayIndexOutOfBoundsException`.\n\nThinking that the enhanced for can change the array. `x` is a copy of the element's value, so `x = 0` does not change `xs`. To change the contents of the array, write `xs[i] = 0`.\n\nForgetting the empty array. The loop does not run at all, so `smallest` stays `Integer.MAX_VALUE`. Decide what to return in that case.",
        },
      },
      {
        title: { id: "Ringkasan", en: "Summary" },
        body: {
          id: "Buat variabel penampung sebelum loop, perbarui di dalamnya, dan baca hasilnya setelahnya. Count dan sum mulai dari 0. Nilai terkecil mulai dari `Integer.MAX_VALUE` dan nilai terbesar dari `Integer.MIN_VALUE`.\n\nSaat melakukan trace, tulis satu baris per elemen. Periksa dulu apakah elemen itu lolos kondisi, baru ubah variabelnya.",
          en: "Create the result variable before the loop, update it inside, and read it afterwards. Count and sum start at 0. The smallest value starts at `Integer.MAX_VALUE` and the largest at `Integer.MIN_VALUE`.\n\nWhen you trace, write one row per element. First check whether the element passes the condition, and only then change the variable.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "java-looping-3-count-and-sum",
      prompt: predict,
      explanation: {
        id: "Yang lolos kondisi score >= 60 adalah 75, 60, 88, dan 60. passed menghitung banyaknya, yaitu 4, sedangkan total menjumlahkan nilainya, yaitu 283. Nilai 60 ikut karena operatornya >=, dan 59 tidak lolos.",
        en: "75, 60, 88 and 60 pass the condition score >= 60. passed counts them, which gives 4, while total adds their values, which gives 283. 60 is included because the operator is >=, and 59 does not pass.",
      },
      task: {
        type: "output",
        code: `void main() {
    int[] scores = {75, 60, 88, 59, 60};
    int passed = 0;
    int total = 0;
    for (int score : scores) {
        if (score >= 60) {
            passed++;
            total += score;
        }
    }
    IO.println("Passed " + passed);
    IO.println("Total " + total);
}`,
      },
    },
    {
      ...base,
      id: "java-looping-3-trace-max",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "Fill in the variables right after the given line has run.",
      },
      explanation: {
        id: "largest mulai dari Integer.MIN_VALUE, jadi elemen pertama, -6, langsung menggantikannya. -11 tidak lebih besar dari -6. Lalu -2 menggantikan -6, dan -5 tidak lebih besar dari -2. Untuk bilangan negatif, yang lebih dekat ke nol adalah yang lebih besar.",
        en: "largest starts at Integer.MIN_VALUE, so the first element, -6, replaces it at once. -11 is not greater than -6. Then -2 replaces -6, and -5 is not greater than -2. Among negative numbers, the one closer to zero is greater.",
      },
      task: {
        type: "trace",
        code: `void main() {
    int[] temps = {-6, -11, -2, -5};
    int largest = Integer.MIN_VALUE;
    int seen = 0;
    for (int i = 0; i < temps.length; i++) {
        if (temps[i] > largest) {
            largest = temps[i];
        }
        seen++;
    }
    IO.println(largest + " " + seen);
}`,
        checkpoints: [
          { line: 9, visit: 1, variables: ["i", "largest"] },
          { line: 9, visit: 2, variables: ["i", "largest"] },
          { line: 9, visit: 4, variables: ["largest", "seen"] },
        ],
      },
    },
    {
      ...base,
      id: "java-looping-3-zero-start",
      prompt: { id: "Apa yang dicetak program ini?", en: "What does this program print?" },
      code: `void main() {
    int[] prices = {8, 3, 12};
    int smallest = 0;
    for (int p : prices) {
        if (p < smallest) {
            smallest = p;
        }
    }
    IO.println(smallest);
}`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "3", en: "3" },
            { id: "0", en: "0" },
            { id: "8", en: "8" },
            { id: "2147483647", en: "2147483647" },
          ],
        },
      ],
      explanation: {
        id: "Tidak ada bilangan positif yang lebih kecil dari 0, jadi smallest tidak pernah berubah. Hasilnya 0, angka yang bahkan tidak ada di array. Mulai dengan Integer.MAX_VALUE agar hasilnya 3.",
        en: "No positive number is smaller than 0, so smallest never changes. The result is 0, a number that is not even in the array. Start with Integer.MAX_VALUE to get 3.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "java-looping-3-spread",
      prompt: {
        id: "Lengkapi spread(xs) agar mengembalikan selisih antara nilai terbesar dan terkecil di xs. Setiap angka berada antara -1000 dan 1000. Untuk array kosong, kembalikan 0.",
        en: "Complete spread(xs) so it returns the difference between the largest and the smallest value in xs. Every number is between -1000 and 1000. Return 0 for an empty array.",
      },
      starter: `int spread(int[] xs) {
    return 0;
}`,
      solution: `int spread(int[] xs) {
    if (xs.length == 0) {
        return 0;
    }
    int smallest = Integer.MAX_VALUE;
    int largest = Integer.MIN_VALUE;
    for (int x : xs) {
        if (x < smallest) {
            smallest = x;
        }
        if (x > largest) {
            largest = x;
        }
    }
    return largest - smallest;
}`,
      explanation: {
        id: "Cari nilai terkecil dan terbesar dalam satu loop, mulai dari Integer.MAX_VALUE dan Integer.MIN_VALUE. Array kosong harus ditangani sendiri, karena Integer.MIN_VALUE dikurangi Integer.MAX_VALUE melewati batas int dan menghasilkan 1. Mulai dari 0 salah untuk array yang semua angkanya positif atau semua negatif.",
        en: "Find the smallest and largest value in one loop, starting at Integer.MAX_VALUE and Integer.MIN_VALUE. Handle the empty array on its own, because Integer.MIN_VALUE minus Integer.MAX_VALUE goes past the limit of int and gives 1. Starting at 0 is wrong when all numbers are positive or all are negative.",
      },
      task: {
        type: "code",
        tests: [
          { call: "spread(new int[]{5, 14, 9})", expected: "9" },
          { call: "spread(new int[]{7})", expected: "0" },
          { call: "spread(new int[]{})", expected: "0", hidden: true },
          { call: "spread(new int[]{-8, -1, -15})", expected: "14", hidden: true },
          { call: "spread(new int[]{-6, 5})", expected: "11", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-looping-3-positive-only",
      prompt: predict,
      explanation: {
        id: "continue melewati -4, 0, dan -9 karena v <= 0. Yang tersisa adalah 5, 8, dan 2, jadi total = 15 dan smallest = 2. Angka terkecil di seluruh array, -9, tidak pernah dibandingkan dengan smallest.",
        en: "continue skips -4, 0 and -9 because v <= 0. That leaves 5, 8 and 2, so total = 15 and smallest = 2. The smallest number in the whole array, -9, is never compared with smallest.",
      },
      task: {
        type: "output",
        code: `void main() {
    int[] values = {5, -4, 8, 0, -9, 2};
    int total = 0;
    int smallest = Integer.MAX_VALUE;
    for (int v : values) {
        if (v <= 0) {
            continue;
        }
        total += v;
        if (v < smallest) {
            smallest = v;
        }
    }
    IO.println(total);
    IO.println(smallest);
}`,
      },
    },
    {
      ...base,
      id: "java-looping-3-max-index",
      prompt: { id: "Apa yang dicetak program ini?", en: "What does this program print?" },
      code: `void main() {
    int[] points = {4, 9, 2, 9};
    int best = 0;
    for (int i = 1; i < points.length; i++) {
        if (points[i] > points[best]) {
            best = i;
        }
    }
    IO.println(best + " " + points[best]);
}`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "3 9", en: "3 9" },
            { id: "9 1", en: "9 1" },
            { id: "2 9", en: "2 9" },
            { id: "1 9", en: "1 9" },
          ],
        },
      ],
      explanation: {
        id: "best menyimpan indeks, bukan nilai. Indeks 1 berisi 9 dan menjadi best. Di indeks 3, 9 > 9 salah, jadi best tetap 1. Dengan >=, hasilnya akan 3 9.",
        en: "best holds an index, not a value. Index 1 holds 9 and becomes best. At index 3, 9 > 9 is false, so best stays 1. With >=, the result would be 3 9.",
      },
      task: { type: "choice", answers: [3] },
    },
  ],
};
