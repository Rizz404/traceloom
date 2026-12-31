import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "bubble-sort-1" };
const predict = {
  id: "Tulis semua output program, satu baris per IO.println().",
  en: "Write everything the program prints, one line per IO.println().",
};

export const bubbleSort1: LevelContent = {
  lesson: {
    level: "bubble-sort-1",
    sections: [
      {
        title: { id: "Gelembung yang naik", en: "Rising bubbles" },
        body: {
          id: `Bayangkan beberapa orang berbaris dan ingin urut dari yang pendek ke yang tinggi. Aturannya sederhana: lihat dua orang yang bersebelahan. Kalau yang kiri lebih tinggi, mereka bertukar tempat. Lalu geser perhatianmu satu langkah ke kanan.

Setelah satu kali jalan sampai ujung, orang paling tinggi pasti sudah ada di paling kanan. Ia terbawa terus, seperti gelembung yang naik ke permukaan.

Satu kali jalan ini disebut pass. Bubble sort mengulang pass sampai array terurut.`,
          en: `Picture a few people in a line who want to stand from shortest to tallest. The rule is simple: look at two neighbors. If the left one is taller, they swap places. Then move your attention one step to the right.

After one walk to the end, the tallest person is surely at the far right. They were carried along, like a bubble rising to the surface.

One such walk is called a pass. Bubble sort repeats passes until the array is sorted.`,
        },
      },
      {
        title: { id: "Menukar dua nilai", en: "Swapping two values" },
        body: {
          id: `Untuk swap, kamu butuh variabel sementara. Kalau kamu menulis \`a[0] = a[1]\` lalu \`a[1] = a[0]\`, nilai lama di index 0 hilang dan kedua elemen menjadi sama.

Baris 3 menyimpan 9. Baris 4 menulis 4 ke index 0. Baris 5 menulis 9 yang disimpan ke index 1. \`Arrays.toString(a)\` membuat text berisi semua elemen, jadi baris 6 mencetak \`[4, 9]\`. Kalau array dicetak langsung, yang muncul bukan isinya.`,
          en: `To swap, you need a temporary variable. If you write \`a[0] = a[1]\` and then \`a[1] = a[0]\`, the old value at index 0 is lost and both elements become the same.

Line 3 saves 9. Line 4 writes 4 to index 0. Line 5 writes the saved 9 to index 1. \`Arrays.toString(a)\` builds a text with all elements, so line 6 prints \`[4, 9]\`. Printing the array itself does not show its contents.`,
        },
        code: `void main() {
    int[] a = {9, 4};
    int temp = a[0];
    a[0] = a[1];
    a[1] = temp;
    IO.println(Arrays.toString(a));
}`,
      },
      {
        title: { id: "Contoh trace dengan early exit", en: "Worked trace with early exit" },
        body: {
          id: `Variabel \`swapped\` mencatat apakah pass ini menukar sesuatu. Kalau tidak ada swap, semua pasangan sudah berurutan, jadi kita boleh berhenti. Ini disebut early exit.

Variabel \`end\` adalah index terakhir yang masih perlu dibandingkan. Ia berkurang setelah setiap pass karena ujung kanan sudah final.

Pass pertama: 6 dan 2 ditukar, lalu 6 dan 4 ditukar. Array menjadi \`[2, 4, 6]\`. Pass kedua hanya membandingkan 2 dan 4, tidak ada swap. \`swapped\` tetap false, loop berhenti, dan baris 17 mencetak \`[2, 4, 6]\`.`,
          en: `The variable \`swapped\` records whether this pass swapped anything. If there was no swap, every pair is already in order, so we may stop. This is called early exit.

The variable \`end\` is the last index that still has to be compared. It goes down after every pass because the right end is final.

First pass: 6 and 2 swap, then 6 and 4 swap. The array becomes \`[2, 4, 6]\`. The second pass only compares 2 and 4, with no swap. \`swapped\` stays false, the loop stops, and line 17 prints \`[2, 4, 6]\`.`,
        },
        code: `void main() {
    int[] a = {6, 2, 4};
    int end = a.length - 1;
    boolean swapped = true;
    while (swapped) {
        swapped = false;
        for (int i = 0; i < end; i++) {
            if (a[i] > a[i + 1]) {
                int temp = a[i];
                a[i] = a[i + 1];
                a[i + 1] = temp;
                swapped = true;
            }
        }
        end--;
    }
    IO.println(Arrays.toString(a));
}`,
      },
      {
        title: { id: "Biaya", en: "Cost" },
        body: {
          id: `Pada input terbalik, setiap pass hanya memfinalkan satu nilai lagi. Jumlah perbandingannya \`n - 1\`, lalu \`n - 2\`, sampai 1. Totalnya sekitar setengah dari n kuadrat, jadi O(n²).

Pada input yang sudah terurut, satu pass tanpa swap cukup. Itu O(n). Memori tambahannya O(1) karena array diubah di tempat. Di program sehari-hari, pakai \`Arrays.sort(a)\` yang jauh lebih cepat. Bubble sort dipelajari untuk memahami cara mengurutkan.`,
          en: `On reversed input, each pass makes only one more value final. The comparisons are \`n - 1\`, then \`n - 2\`, down to 1. The total is about half of n squared, so O(n²).

On sorted input, one pass with no swap is enough. That is O(n). The extra memory is O(1) because the array is changed in place. In everyday programs, use \`Arrays.sort(a)\`, which is much faster. You study bubble sort to understand how sorting works.`,
        },
      },
      {
        title: { id: "Kesalahan umum dan ringkasan", en: "Common mistakes and summary" },
        body: {
          id: `Perhatikan tiga hal. Batas inner loop harus \`i < end\`, sehingga \`a[i + 1]\` tidak pernah melewati ujung array. \`swapped\` harus diatur ulang ke false di awal setiap pass. Bandingkan dengan \`>\`, bukan \`>=\`, supaya nilai yang sama tidak ditukar dan urutannya tetap.

Saat menelusuri dengan tangan, tulis isi array setelah setiap swap, bukan hanya di akhir pass. Tandai juga bagian kanan yang sudah final. Dengan begitu kamu langsung tahu pasangan mana yang dibandingkan berikutnya. Di akhir setiap pass, cek nilai \`swapped\` sebelum memutuskan apakah loop masih berlanjut.`,
          en: `Watch three things. The inner loop limit must be \`i < end\`, so that \`a[i + 1]\` never goes past the end of the array. \`swapped\` must be reset to false at the start of every pass. Compare with \`>\`, not \`>=\`, so equal values are not swapped and keep their order.

When you trace by hand, write the array after every swap, not only at the end of a pass. Also mark the right part that is already final. Then you know at once which pair is compared next. At the end of every pass, check \`swapped\` before you decide whether the loop goes on.`,
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "java-bubble-sort-1-one-pass",
      prompt: predict,
      explanation: {
        id: "Loop ini hanya satu pass. Angka 6 terus ditukar ke kanan sampai di ujung, tetapi elemen lain belum tentu terurut: 5 masih di kiri 3. Kesalahan umum adalah mengira satu pass sudah mengurutkan semuanya.",
        en: "This loop is only one pass. The 6 keeps swapping to the right until it reaches the end, but the other elements are not sorted yet: 5 is still left of 3. The common mistake is to think one pass sorts everything.",
      },
      task: {
        type: "output",
        code: `void main() {
    int[] a = {6, 2, 5, 3};
    for (int i = 0; i < a.length - 1; i++) {
        if (a[i] > a[i + 1]) {
            int temp = a[i];
            a[i] = a[i + 1];
            a[i + 1] = temp;
        }
    }
    IO.println(Arrays.toString(a));
}`,
      },
    },
    {
      ...base,
      id: "java-bubble-sort-1-two-passes",
      prompt: {
        id: "Bubble sort menaik membandingkan pasangan bersebelahan dari kiri ke kanan. Apa isi {8, 6, 4, 2} setelah tepat dua pass penuh?",
        en: "An ascending bubble sort compares neighbor pairs from left to right. What does {8, 6, 4, 2} hold after exactly two full passes?",
      },
      choices: [
        {
          prompt: { id: "Isi array", en: "Array contents" },
          options: [
            { id: "2, 4, 6, 8", en: "2, 4, 6, 8" },
            { id: "6, 4, 2, 8", en: "6, 4, 2, 8" },
            { id: "4, 2, 6, 8", en: "4, 2, 6, 8" },
            { id: "2, 4, 8, 6", en: "2, 4, 8, 6" },
          ],
        },
      ],
      explanation: {
        id: "Pass pertama membawa 8 ke ujung: 6, 4, 2, 8. Pass kedua membawa 6 ke posisi sebelum 8: 4, 2, 6, 8. Setiap pass menjamin satu nilai terbesar lagi berada di tempatnya.",
        en: "The first pass carries 8 to the end: 6, 4, 2, 8. The second pass carries 6 to the place before 8: 4, 2, 6, 8. Each pass guarantees that one more large value is in its final place.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "java-bubble-sort-1-trace",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2, 3].",
        en: "Fill in the variables right after the given line has run. Write an array like [1, 2, 3].",
      },
      explanation: {
        id: "Pass pertama melakukan dua swap, lalu end berkurang. Pass kedua tidak menukar apa pun, sehingga swapped tetap false dan loop berhenti. swapped diatur ulang menjadi false di awal setiap pass.",
        en: "The first pass makes two swaps, then end goes down. The second pass swaps nothing, so swapped stays false and the loop stops. swapped is reset to false at the start of every pass.",
      },
      task: {
        type: "trace",
        code: `void main() {
    int[] a = {4, 1, 3};
    int end = a.length - 1;
    boolean swapped = true;
    while (swapped) {
        swapped = false;
        for (int i = 0; i < end; i++) {
            if (a[i] > a[i + 1]) {
                int temp = a[i];
                a[i] = a[i + 1];
                a[i + 1] = temp;
                swapped = true;
            }
        }
        end--;
    }
}`,
        checkpoints: [
          { line: 11, visit: 1, variables: ["i", "a"] },
          { line: 11, visit: 2, variables: ["i", "a"] },
          { line: 15, visit: 2, variables: ["end", "swapped"] },
        ],
      },
    },
    {
      ...base,
      id: "java-bubble-sort-1-sorted-cost",
      prompt: {
        id: "Input work(n) sudah terurut menaik. Hitung hanya pemanggilan IO.println(), yaitu satu per perbandingan. Berapa jumlahnya untuk n = 9, apa rumusnya untuk n ≥ 1, dan bagaimana pertumbuhannya?",
        en: "The input in work(n) is already sorted in ascending order. Count only the IO.println() calls, one per comparison. How many are there for n = 9, what is the formula for n ≥ 1, and how does it grow?",
      },
      explanation: {
        id: "Pass pertama membuat n - 1 perbandingan dan tidak menukar apa pun. swapped tetap false, jadi tidak ada pass kedua. Karena early exit, input terurut hanya butuh waktu linear, bukan kuadratik.",
        en: "The first pass makes n - 1 comparisons and swaps nothing. swapped stays false, so there is no second pass. Thanks to the early exit, sorted input takes linear time, not quadratic.",
      },
      task: {
        type: "complexity",
        code: `void work(int n) {
    int[] a = new int[n];
    for (int i = 0; i < n; i++) a[i] = i;
    int end = a.length - 1;
    boolean swapped = true;
    while (swapped) {
        swapped = false;
        for (int i = 0; i < end; i++) {
            IO.println("compare " + i);
            if (a[i] > a[i + 1]) {
                int temp = a[i];
                a[i] = a[i + 1];
                a[i + 1] = temp;
                swapped = true;
            }
        }
        end--;
    }
}`,
        call: "work(n)",
        n: 9,
        formula: "n-1",
        growth: "linear",
      },
    },
    {
      ...base,
      id: "java-bubble-sort-1-swap-count",
      prompt: predict,
      explanation: {
        id: "Pass 1 menukar (5, 2) dan (5, 4), pass 2 menukar (3, 2). Array sudah terurut setelah pass 2, tetapi loop baru tahu setelah pass 3 tidak menukar apa pun. Pass terakhir itu sering terlupa.",
        en: "Pass 1 swaps (5, 2) and (5, 4), pass 2 swaps (3, 2). The array is sorted after pass 2, but the loop only knows after pass 3 swaps nothing. That last pass is often forgotten.",
      },
      task: {
        type: "output",
        code: `void main() {
    int[] a = {3, 5, 2, 4};
    int passes = 0;
    int swaps = 1;
    while (swaps > 0) {
        swaps = 0;
        passes++;
        for (int i = 0; i < a.length - 1; i++) {
            if (a[i] > a[i + 1]) {
                int temp = a[i];
                a[i] = a[i + 1];
                a[i + 1] = temp;
                swaps++;
            }
        }
        IO.println(passes + " " + swaps);
    }
}`,
      },
    },
    {
      ...base,
      id: "java-bubble-sort-1-pass",
      prompt: {
        id: "Tulis bubblePass(values) yang menjalankan satu pass bubble sort menaik, dari kiri ke kanan, dan mengubah array itu langsung. Tukar pasangan bersebelahan hanya jika yang kiri lebih besar. Kembalikan banyaknya swap. Untuk array kosong atau satu elemen, kembalikan 0.",
        en: "Write bubblePass(values), which runs one pass of an ascending bubble sort, from left to right, and changes the array itself. Swap a neighbor pair only if the left one is larger. Return the number of swaps. For an empty array or a single element, return 0.",
      },
      starter: `int bubblePass(int[] values) {
    return 0;
}`,
      solution: `int bubblePass(int[] values) {
    int swaps = 0;
    for (int i = 0; i < values.length - 1; i++) {
        if (values[i] > values[i + 1]) {
            int temp = values[i];
            values[i] = values[i + 1];
            values[i + 1] = temp;
            swaps++;
        }
    }
    return swaps;
}`,
      explanation: {
        id: "Batasnya i < values.length - 1 karena setiap langkah membaca values[i + 1]. Simpan salah satu nilai di variabel sementara sebelum menimpa. Nilai yang sama tidak perlu ditukar. Test memeriksa jumlah swap dan isi array sesudahnya.",
        en: "The limit is i < values.length - 1 because every step reads values[i + 1]. Keep one value in a temporary variable before you overwrite it. Equal values do not need a swap. The tests check the number of swaps and the array afterwards.",
      },
      task: {
        type: "code",
        tests: [
          { call: `Optional.of(new int[]{5, 2, 4}).map(a -> bubblePass(a) + " " + Arrays.toString(a)).get()`, expected: `"2 [2, 4, 5]"` },
          { call: `Optional.of(new int[]{2, 4, 6}).map(a -> bubblePass(a) + " " + Arrays.toString(a)).get()`, expected: `"0 [2, 4, 6]"` },
          { call: `Optional.of(new int[]{}).map(a -> bubblePass(a) + " " + Arrays.toString(a)).get()`, expected: `"0 []"`, hidden: true },
          { call: `Optional.of(new int[]{8}).map(a -> bubblePass(a) + " " + Arrays.toString(a)).get()`, expected: `"0 [8]"`, hidden: true },
          { call: `Optional.of(new int[]{3, 3, 1}).map(a -> bubblePass(a) + " " + Arrays.toString(a)).get()`, expected: `"1 [3, 1, 3]"`, hidden: true },
          { call: `Optional.of(new int[]{-2, -6, -4}).map(a -> bubblePass(a) + " " + Arrays.toString(a)).get()`, expected: `"2 [-6, -4, -2]"`, hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-bubble-sort-1-pairs",
      prompt: {
        id: "Program mencetak setiap pasangan tepat sebelum membandingkannya. Tulis semua output program, satu baris per IO.println().",
        en: "The program prints every pair right before comparing it. Write everything it prints, one line per IO.println().",
      },
      ...varying(
        [4, 2, 3, 1],
        (int) => [int(1, 9), int(1, 5), int(1, 5), int(1, 5)],
        ([w, gap1, gap2, gap3]) => {
          const x = w + gap1;
          const y = x + gap2;
          const z = y + gap3;
          return {
            explanation: {
              id: `Pasangan diambil dari isi array saat itu, bukan isi awal. Setelah ${z} ditukar, ia ikut dibandingkan lagi di langkah berikutnya. Pass pertama punya 3 pasangan, lalu 2, lalu 1, karena end mengecil.`,
              en: `Each pair comes from the array as it is at that moment, not as it started. After ${z} is swapped it is compared again in the next step. The first pass has 3 pairs, then 2, then 1, because end shrinks.`,
            },
            task: {
              type: "output",
              code: `void main() {
    int[] a = {${x}, ${z}, ${w}, ${y}};
    for (int end = a.length - 1; end > 0; end--) {
        for (int i = 0; i < end; i++) {
            IO.println(a[i] + " " + a[i + 1]);
            if (a[i] > a[i + 1]) {
                int temp = a[i];
                a[i] = a[i + 1];
                a[i + 1] = temp;
            }
        }
    }
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-bubble-sort-1-equal-swaps",
      prompt: {
        id: "Perhatikan bahwa pass ini memakai >=. Tulis semua output program, satu baris per IO.println().",
        en: "Note that this pass uses >=. Write everything the program prints, one line per IO.println().",
      },
      ...varying(
        [4, 2, 3],
        (int) => [int(1, 9), int(1, 5), int(1, 5)],
        ([small, gap1, gap2]) => {
          const middle = small + gap1;
          const large = middle + gap2;
          return {
            explanation: {
              id: `Dengan >=, dua angka ${middle} yang sama juga ditukar. Isinya tidak berubah, tetapi swaps bertambah. Lalu ${middle} ditukar dengan ${small}, jadi totalnya 2. Dengan > hanya ada 1 swap.`,
              en: `With >=, the two equal ${middle} values are swapped too. The contents do not change, but swaps goes up. Then ${middle} swaps with ${small}, so the total is 2. With > there is only 1 swap.`,
            },
            task: {
              type: "output",
              code: `void main() {
    int[] a = {${middle}, ${middle}, ${small}, ${large}};
    int swaps = 0;
    for (int i = 0; i < a.length - 1; i++) {
        if (a[i] >= a[i + 1]) {
            int temp = a[i];
            a[i] = a[i + 1];
            a[i + 1] = temp;
            swaps++;
        }
    }
    IO.println(swaps);
    IO.println(Arrays.toString(a));
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-bubble-sort-1-descending",
      prompt: {
        id: "Perhatikan tanda < pada perbandingan. Tulis semua output program, satu baris per IO.println().",
        en: "Note the < in the comparison. Write everything the program prints, one line per IO.println().",
      },
      ...varying(
        [4, 2, 3, 1],
        (int) => [int(1, 9), int(1, 5), int(1, 5), int(1, 5)],
        ([w, gap1, gap2, gap3]) => {
          const x = w + gap1;
          const y = x + gap2;
          const z = y + gap3;
          return {
            explanation: {
              id: `Dengan <, pasangan ditukar kalau yang kiri lebih kecil, jadi urutannya menurun. Yang terbawa ke ujung kanan sekarang nilai terkecil: ${w} di pass pertama, lalu ${x} di pass kedua.`,
              en: `With <, a pair is swapped when the left one is smaller, so the order is descending. The value carried to the right end is now the smallest: ${w} in the first pass, then ${x} in the second.`,
            },
            task: {
              type: "output",
              code: `void main() {
    int[] a = {${x}, ${w}, ${z}, ${y}};
    for (int pass = 0; pass < 2; pass++) {
        for (int i = 0; i < a.length - 1; i++) {
            if (a[i] < a[i + 1]) {
                int temp = a[i];
                a[i] = a[i + 1];
                a[i + 1] = temp;
            }
        }
        IO.println(Arrays.toString(a));
    }
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-bubble-sort-1-names",
      prompt: {
        id: "Nama ikut ditukar bersama nilainya. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [\"x\", \"y\"].",
        en: "Each name is swapped together with its score. Fill in the variables right after the given line has run. Write an array like [\"x\", \"y\"].",
      },
      ...varying(
        [6, 2],
        (int) => [int(1, 9), int(1, 5)],
        ([small, gap]) => {
          const big = small + gap;
          return {
            explanation: {
              id: `Gilang dan Hana sama-sama ${big}. Perbandingan > tidak menukar nilai yang sama, jadi Gilang tetap di depan Hana. Hanya Iwan (${small}) yang melewati mereka satu per satu. Hasil akhirnya Iwan, Gilang, Hana.`,
              en: `Gilang and Hana both have ${big}. The > comparison does not swap equal values, so Gilang stays before Hana. Only Iwan (${small}) passes them one by one. The final order is Iwan, Gilang, Hana.`,
            },
            task: {
              type: "trace",
              code: `void main() {
    int[] scores = {${big}, ${big}, ${small}};
    String[] names = {"Gilang", "Hana", "Iwan"};
    for (int end = scores.length - 1; end > 0; end--) {
        for (int i = 0; i < end; i++) {
            if (scores[i] > scores[i + 1]) {
                int score = scores[i];
                scores[i] = scores[i + 1];
                scores[i + 1] = score;
                String name = names[i];
                names[i] = names[i + 1];
                names[i + 1] = name;
            }
        }
    }
}`,
              checkpoints: [
                { line: 12, visit: 1, variables: ["scores", "names"] },
                { line: 12, visit: 2, variables: ["scores", "names"] },
              ],
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-bubble-sort-1-mid-swap",
      prompt: {
        id: "Perhatikan isi array di tengah-tengah sebuah swap. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2, 3].",
        en: "Look at the array in the middle of a swap. Fill in the variables right after the given line has run. Write an array like [1, 2, 3].",
      },
      ...varying(
        [4, 2, 1],
        (int) => [int(1, 9), int(1, 5), int(1, 5)],
        ([small, gap1, gap2]) => {
          const middle = small + gap1;
          const large = middle + gap2;
          return {
            explanation: {
              id: `Setelah a[i] = a[i + 1], nilai yang sama muncul dua kali dan ${large} hanya ada di temp. Baris berikutnya mengembalikannya ke array. Tanpa temp, ${large} akan hilang.`,
              en: `After a[i] = a[i + 1], the same value appears twice and ${large} lives only in temp. The next line puts it back into the array. Without temp, ${large} would be lost.`,
            },
            task: {
              type: "trace",
              code: `void main() {
    int[] a = {${large}, ${small}, ${middle}};
    for (int i = 0; i < a.length - 1; i++) {
        if (a[i] > a[i + 1]) {
            int temp = a[i];
            a[i] = a[i + 1];
            a[i + 1] = temp;
        }
    }
}`,
              checkpoints: [
                { line: 6, visit: 1, variables: ["a", "temp"] },
                { line: 6, visit: 2, variables: ["a", "temp"] },
                { line: 7, visit: 2, variables: ["a"] },
              ],
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-bubble-sort-1-most-passes",
      prompt: {
        id: "Bubble sort menaik berjalan dari kiri ke kanan. Array mana yang butuh paling banyak pass yang berisi swap?",
        en: "An ascending bubble sort runs from left to right. Which array needs the most passes that contain a swap?",
      },
      choices: [
        {
          prompt: { id: "Array", en: "Array" },
          options: [
            { id: "{6, 3, 4, 5}", en: "{6, 3, 4, 5}" },
            { id: "{4, 3, 6, 5}", en: "{4, 3, 6, 5}" },
            { id: "{3, 5, 4, 6}", en: "{3, 5, 4, 6}" },
            { id: "{4, 5, 6, 3}", en: "{4, 5, 6, 3}" },
          ],
        },
      ],
      explanation: {
        id: "Nilai besar bisa berjalan jauh ke kanan dalam satu pass, jadi {6, 3, 4, 5} selesai dalam satu pass. Nilai kecil hanya maju satu langkah ke kiri per pass, sehingga 3 di ujung kanan {4, 5, 6, 3} butuh 3 pass.",
        en: "A large value can travel far to the right in one pass, so {6, 3, 4, 5} is done in one pass. A small value moves only one step left per pass, so the 3 at the right end of {4, 5, 6, 3} needs 3 passes.",
      },
      task: { type: "choice", answers: [3] },
    },
    {
      ...base,
      id: "java-bubble-sort-1-total-swaps",
      prompt: {
        id: "Berapa total swap yang dilakukan bubble sort menaik sampai array terurut?",
        en: "How many swaps does an ascending bubble sort make in total until the array is sorted?",
      },
      choices: [
        {
          prompt: { id: "Untuk {7, 9, 2, 8, 4}", en: "For {7, 9, 2, 8, 4}" },
          options: [
            { id: "4", en: "4" },
            { id: "6", en: "6" },
            { id: "10", en: "10" },
          ],
        },
        {
          prompt: { id: "Untuk {7, 6, 5, 4, 3, 2, 1}", en: "For {7, 6, 5, 4, 3, 2, 1}" },
          options: [
            { id: "7", en: "7" },
            { id: "42", en: "42" },
            { id: "21", en: "21" },
            { id: "6", en: "6" },
          ],
        },
      ],
      explanation: {
        id: "Setiap swap membetulkan tepat satu pasangan yang urutannya salah. {7, 9, 2, 8, 4} punya 6 pasangan seperti itu. Pada array terbalik berisi 7 nilai, semua 21 pasangan salah urut.",
        en: "Every swap fixes exactly one pair that is in the wrong order. {7, 9, 2, 8, 4} has 6 such pairs. In a reversed array of 7 values, all 21 pairs are in the wrong order.",
      },
      task: { type: "choice", answers: [1, 2] },
    },
    {
      ...base,
      id: "java-bubble-sort-1-count-passes",
      prompt: {
        id: "Tulis sortCountingPasses(values) yang mengurutkan array itu menaik dengan bubble sort, langsung di tempat. Ulangi pass sampai satu pass tidak menukar apa pun, lalu kembalikan banyaknya pass, termasuk pass terakhir itu. Array kosong atau satu elemen menghasilkan 1.",
        en: "Write sortCountingPasses(values), which sorts the array in ascending order with bubble sort, in place. Repeat passes until one pass swaps nothing, then return the number of passes, including that last one. An empty array or a single element gives 1.",
      },
      starter: `int sortCountingPasses(int[] values) {
    return 0;
}`,
      solution: `int sortCountingPasses(int[] values) {
    int passes = 0;
    boolean swapped = true;
    while (swapped) {
        swapped = false;
        passes++;
        for (int i = 0; i < values.length - 1; i++) {
            if (values[i] > values[i + 1]) {
                int temp = values[i];
                values[i] = values[i + 1];
                values[i + 1] = temp;
                swapped = true;
            }
        }
    }
    return passes;
}`,
      explanation: {
        id: "Atur swapped ke false dan tambah penghitung di awal setiap pass. Dengan begitu pass terakhir yang hanya memeriksa ikut terhitung.",
        en: "Set swapped to false and add to the counter at the start of every pass. That way the last pass, which only checks, is counted too.",
      },
      task: {
        type: "code",
        tests: [
          { call: `Optional.of(new int[]{8, 4, 6}).map(a -> sortCountingPasses(a) + " " + Arrays.toString(a)).get()`, expected: `"2 [4, 6, 8]"` },
          { call: `Optional.of(new int[]{4, 6, 8}).map(a -> sortCountingPasses(a) + " " + Arrays.toString(a)).get()`, expected: `"1 [4, 6, 8]"` },
          { call: `Optional.of(new int[]{}).map(a -> sortCountingPasses(a) + " " + Arrays.toString(a)).get()`, expected: `"1 []"`, hidden: true },
          { call: `Optional.of(new int[]{7, 5, 3}).map(a -> sortCountingPasses(a) + " " + Arrays.toString(a)).get()`, expected: `"3 [3, 5, 7]"`, hidden: true },
          { call: `Optional.of(new int[]{5, 6, 7, 2}).map(a -> sortCountingPasses(a) + " " + Arrays.toString(a)).get()`, expected: `"4 [2, 5, 6, 7]"`, hidden: true },
          { call: `Optional.of(new int[]{9, 9}).map(a -> sortCountingPasses(a) + " " + Arrays.toString(a)).get()`, expected: `"1 [9, 9]"`, hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-bubble-sort-1-fix-flag",
      prompt: {
        id: "bubbleSort(values) seharusnya mengembalikan array yang terurut menaik, tetapi untuk sebagian input hasilnya belum urut. Cari dan perbaiki bug-nya.",
        en: "bubbleSort(values) should return the array sorted in ascending order, but for some inputs the result is not sorted. Find and fix the bug.",
      },
      starter: `int[] bubbleSort(int[] values) {
    boolean swapped = true;
    while (swapped) {
        swapped = false;
        for (int i = 0; i < values.length - 1; i++) {
            if (values[i] > values[i + 1]) {
                int temp = values[i];
                values[i] = values[i + 1];
                values[i + 1] = temp;
                swapped = true;
            } else {
                swapped = false;
            }
        }
    }
    return values;
}`,
      solution: `int[] bubbleSort(int[] values) {
    boolean swapped = true;
    while (swapped) {
        swapped = false;
        for (int i = 0; i < values.length - 1; i++) {
            if (values[i] > values[i + 1]) {
                int temp = values[i];
                values[i] = values[i + 1];
                values[i + 1] = temp;
                swapped = true;
            }
        }
    }
    return values;
}`,
      explanation: {
        id: "Cabang else menghapus catatan swap yang terjadi lebih awal di pass yang sama. swapped hanya boleh diatur ke false sekali, di awal pass.",
        en: "The else branch erases the record of an earlier swap in the same pass. swapped may be set to false only once, at the start of the pass.",
      },
      task: {
        type: "code",
        tests: [
          { call: "Arrays.toString(bubbleSort(new int[]{8, 6, 4, 9}))", expected: `"[4, 6, 8, 9]"` },
          { call: "Arrays.toString(bubbleSort(new int[]{7, 3, 5}))", expected: `"[3, 5, 7]"` },
          { call: "Arrays.toString(bubbleSort(new int[]{}))", expected: `"[]"`, hidden: true },
          { call: "Arrays.toString(bubbleSort(new int[]{9, 7, 5, 3, 11}))", expected: `"[3, 5, 7, 9, 11]"`, hidden: true },
          { call: "Arrays.toString(bubbleSort(new int[]{6, 6, 2, 8}))", expected: `"[2, 6, 6, 8]"`, hidden: true },
          { call: "Arrays.toString(bubbleSort(new int[]{2}))", expected: `"[2]"`, hidden: true },
        ],
      },
    },
  ],
};
