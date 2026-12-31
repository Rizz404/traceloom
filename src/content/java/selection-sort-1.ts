import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "selection-sort-1" };

export const selectionSort1: LevelContent = {
  lesson: {
    level: "selection-sort-1",
    sections: [
      {
        title: { id: "Pilih yang terkecil", en: "Pick the smallest" },
        body: {
          id: `Bayangkan kamu menyusun kartu angka di meja. Kamu memindai semua kartu, mengambil yang paling kecil, lalu menaruhnya di posisi pertama. Setelah itu kamu mencari yang terkecil dari sisanya untuk posisi kedua, dan seterusnya.

Itulah selection sort. Array terbagi dua: bagian kiri sudah final, bagian kanan belum terurut. Setiap putaran menambah satu elemen ke bagian kiri.

Setelah \`n - 1\` putaran, elemen terakhir otomatis berada di tempat yang benar.`,
          en: `Picture number cards on a table. You scan all cards, take the smallest one and put it in the first position. Then you look for the smallest of the rest for the second position, and so on.

That is selection sort. The array has two parts: the left part is final, the right part is unsorted. Each round adds one element to the left part.

After \`n - 1\` rounds, the last element is in the right place by itself.`,
        },
      },
      {
        title: { id: "Mencari index terkecil", en: "Finding the smallest index" },
        body: {
          id: `Yang disimpan adalah index, bukan nilai, karena kita butuh posisinya untuk swap. Mulai dengan \`min\` sama dengan posisi awal, lalu periksa elemen lain satu per satu.

Di sini \`min\` mulai dari 0. Pada \`j\` = 1, 3 lebih kecil dari 7, jadi \`min\` menjadi 1. Pada \`j\` = 2, 5 tidak lebih kecil dari 3. Output program adalah \`1 3\`.`,
          en: `We store the index, not the value, because we need the position to swap. Start with \`min\` equal to the first position, then check the other elements one by one.

Here \`min\` starts at 0. At \`j\` = 1, 3 is smaller than 7, so \`min\` becomes 1. At \`j\` = 2, 5 is not smaller than 3. The program prints \`1 3\`.`,
        },
        code: `void main() {
    int[] a = {7, 3, 5};
    int min = 0;
    for (int j = 1; j < a.length; j++) {
        if (a[j] < a[min]) min = j;
    }
    IO.println(min + " " + a[min]);
}`,
      },
      {
        title: { id: "Contoh trace", en: "Worked trace" },
        body: {
          id: `Program di bawah mencetak array setelah setiap putaran. \`Arrays.toString(a)\` membuat text berisi semua elemennya.

Putaran \`i = 0\`: nilai terkecil adalah 1 di index 2. Ditukar dengan 5, hasilnya \`[1, 4, 5, 3]\`.

Putaran \`i = 1\`: nilai terkecil dari sisa adalah 3 di index 3. Ditukar dengan 4, hasilnya \`[1, 3, 5, 4]\`.

Putaran \`i = 2\`: 4 lebih kecil dari 5, lalu keduanya ditukar menjadi \`[1, 3, 4, 5]\`.`,
          en: `The program below prints the array after every round. \`Arrays.toString(a)\` builds a text with all its elements.

Round \`i = 0\`: the smallest value is 1 at index 2. Swapped with 5, it gives \`[1, 4, 5, 3]\`.

Round \`i = 1\`: the smallest of the rest is 3 at index 3. Swapped with 4, it gives \`[1, 3, 5, 4]\`.

Round \`i = 2\`: 4 is smaller than 5, and swapping them gives \`[1, 3, 4, 5]\`.`,
        },
        code: `void main() {
    int[] a = {5, 4, 1, 3};
    for (int i = 0; i < a.length - 1; i++) {
        int min = i;
        for (int j = i + 1; j < a.length; j++) {
            if (a[j] < a[min]) min = j;
        }
        int temp = a[i];
        a[i] = a[min];
        a[min] = temp;
        IO.println(Arrays.toString(a));
    }
}`,
      },
      {
        title: { id: "Biaya dan stabilitas", en: "Cost and stability" },
        body: {
          id: `Jumlah perbandingannya selalu \`n(n - 1) / 2\`, apa pun susunan inputnya. Jadi waktunya O(n²), bahkan untuk array yang sudah terurut. Keunggulannya, swap paling banyak \`n - 1\` kali. Memori tambahannya O(1).

Selection sort dengan swap tidak stable. Swap bisa melempar sebuah elemen melewati elemen lain yang nilainya sama, sehingga urutan asli keduanya terbalik.`,
          en: `The number of comparisons is always \`n(n - 1) / 2\`, whatever the input order. So the time is O(n²), even for a sorted array. Its strength is that there are at most \`n - 1\` swaps. The extra memory is O(1).

Selection sort with swaps is not stable. A swap can throw an element past another element with the same value, so their original order is reversed.`,
        },
      },
      {
        title: { id: "Ringkasan", en: "Summary" },
        body: {
          id: `Cari minimum, tukar, geser batas. Kesalahan umum: menyimpan nilai terkecil tanpa index, memulai \`min\` selalu dari 0, atau menukar di dalam inner loop sebelum pencarian selesai.

Saat menelusuri, gambar garis pemisah di antara bagian final dan bagian yang belum terurut. Untuk setiap putaran, catat tiga hal: posisi awal \`i\`, index \`min\` setelah inner loop selesai, dan isi array setelah swap. Kalau \`min\` sama dengan \`i\`, swap tetap dijalankan, tetapi isi array tidak berubah.`,
          en: `Find the minimum, swap, move the border. Common mistakes: storing the smallest value without its index, always starting \`min\` at 0, or swapping inside the inner loop before the search is over.

When you trace, draw a line between the final part and the unsorted part. For every round, note three things: the start position \`i\`, the index \`min\` after the inner loop ends, and the array after the swap. If \`min\` equals \`i\`, the swap still runs, but the array does not change.`,
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "java-selection-sort-1-min-index",
      prompt: {
        id: "Tulis semua output program, satu baris per IO.println().",
        en: "Write everything the program prints, one line per IO.println().",
      },
      explanation: {
        id: "Setiap putaran mencetak i dan index nilai terkecil di bagian yang belum terurut, lalu menukarnya. Pada putaran terakhir, nilai terkecil sudah ada di index 2. Ingat bahwa array berubah setelah setiap swap, jadi cari minimum di array yang baru.",
        en: "Each round prints i and the index of the smallest value in the unsorted part, then swaps it. In the last round, the smallest value is already at index 2. Remember that the array changes after every swap, so search the new array.",
      },
      task: {
        type: "output",
        code: `void main() {
    int[] a = {31, 12, 18, 45};
    for (int i = 0; i < a.length - 1; i++) {
        int min = i;
        for (int j = i + 1; j < a.length; j++) {
            if (a[j] < a[min]) min = j;
        }
        IO.println(i + " " + min);
        int temp = a[i];
        a[i] = a[min];
        a[min] = temp;
    }
    IO.println(Arrays.toString(a));
}`,
      },
    },
    {
      ...base,
      id: "java-selection-sort-1-two-rounds",
      prompt: {
        id: "Selection sort menaik menukar nilai terkecil yang belum terurut dengan elemen pertama bagian itu. Apa isi {6, 4, 5, 2, 3} setelah tepat dua putaran?",
        en: "An ascending selection sort swaps the smallest unsorted value with the first element of that part. What does {6, 4, 5, 2, 3} hold after exactly two rounds?",
      },
      choices: [
        {
          prompt: { id: "Isi array", en: "Array contents" },
          options: [
            { id: "2, 3, 4, 5, 6", en: "2, 3, 4, 5, 6" },
            { id: "4, 5, 2, 3, 6", en: "4, 5, 2, 3, 6" },
            { id: "2, 3, 6, 4, 5", en: "2, 3, 6, 4, 5" },
            { id: "2, 3, 5, 6, 4", en: "2, 3, 5, 6, 4" },
          ],
        },
      ],
      explanation: {
        id: "Putaran pertama menukar 6 dan 2: 2, 4, 5, 6, 3. Putaran kedua menukar 4 dan 3: 2, 3, 5, 6, 4. Selection sort menukar, bukan menggeser elemen lain.",
        en: "The first round swaps 6 and 2: 2, 4, 5, 6, 3. The second round swaps 4 and 3: 2, 3, 5, 6, 4. Selection sort swaps, it does not shift the other elements.",
      },
      task: { type: "choice", answers: [3] },
    },
    {
      ...base,
      id: "java-selection-sort-1-trace",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2, 3].",
        en: "Fill in the variables right after the given line has run. Write an array like [1, 2, 3].",
      },
      explanation: {
        id: "min menyimpan index, bukan nilai. Ia pindah ke 1 saat menemukan 5, lalu ke 3 saat menemukan 3. Array baru berubah setelah pencarian selesai.",
        en: "min stores an index, not a value. It moves to 1 when 5 is found, then to 3 when 3 is found. The array changes only after the search is over.",
      },
      task: {
        type: "trace",
        code: `void main() {
    int[] a = {8, 5, 9, 3};
    int min = 0;
    for (int j = 1; j < a.length; j++) {
        if (a[j] < a[min]) {
            min = j;
        }
    }
    int temp = a[0];
    a[0] = a[min];
    a[min] = temp;
}`,
        checkpoints: [
          { line: 6, visit: 1, variables: ["j", "min"] },
          { line: 6, visit: 2, variables: ["j", "min"] },
          { line: 11, visit: 1, variables: ["a"] },
        ],
      },
    },
    {
      ...base,
      id: "java-selection-sort-1-comparisons",
      prompt: {
        id: "Input work(n) sudah terurut menaik. Hitung hanya pemanggilan IO.println(), yaitu satu per perbandingan. Berapa jumlahnya untuk n = 7, apa rumusnya untuk n ≥ 1, dan bagaimana pertumbuhannya?",
        en: "The input in work(n) is already sorted in ascending order. Count only the IO.println() calls, one per comparison. How many are there for n = 7, what is the formula for n ≥ 1, and how does it grow?",
      },
      explanation: {
        id: "Putaran pertama membuat n - 1 perbandingan, berikutnya n - 2, sampai 1. Jumlahnya n(n - 1) / 2. Selection sort tidak bisa berhenti lebih awal, karena ia harus memeriksa semua sisa elemen untuk yakin mana yang terkecil.",
        en: "The first round makes n - 1 comparisons, the next n - 2, down to 1. The total is n(n - 1) / 2. Selection sort cannot stop early, because it has to check all remaining elements to be sure which is smallest.",
      },
      task: {
        type: "complexity",
        code: `void work(int n) {
    int[] a = new int[n];
    for (int i = 0; i < n; i++) a[i] = i;
    for (int i = 0; i < a.length - 1; i++) {
        int min = i;
        for (int j = i + 1; j < a.length; j++) {
            IO.println("compare " + j);
            if (a[j] < a[min]) min = j;
        }
        int temp = a[i];
        a[i] = a[min];
        a[min] = temp;
    }
}`,
        call: "work(n)",
        n: 7,
        formula: "n*(n-1)/2",
        growth: "quadratic",
      },
    },
    {
      ...base,
      id: "java-selection-sort-1-stability",
      prompt: {
        id: "Tiga kartu diurutkan menaik berdasarkan angkanya saja: 5A, 5B, 2C. Selection sort memilih angka terkecil yang pertama ditemukan (memakai <), lalu menukarnya dengan posisi pertama yang belum terurut. Apa urutan akhirnya?",
        en: "Three cards are sorted in ascending order by their number only: 5A, 5B, 2C. Selection sort picks the first smallest number it finds (using <), then swaps it with the first unsorted position. What is the final order?",
      },
      choices: [
        {
          prompt: { id: "Urutan akhir", en: "Final order" },
          options: [
            { id: "2C, 5A, 5B", en: "2C, 5A, 5B" },
            { id: "2C, 5B, 5A", en: "2C, 5B, 5A" },
            { id: "5A, 5B, 2C", en: "5A, 5B, 2C" },
          ],
        },
      ],
      explanation: {
        id: "Putaran pertama menukar 5A dengan 2C, sehingga 5A melompat ke belakang 5B. Putaran kedua tidak mengubah apa pun, karena 5A tidak lebih kecil dari 5B. Karena itu selection sort versi ini tidak stable.",
        en: "The first round swaps 5A with 2C, so 5A jumps behind 5B. The second round changes nothing, because 5A is not smaller than 5B. That is why this selection sort is not stable.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "java-selection-sort-1-step",
      prompt: {
        id: "Tulis selectionStep(values, start), dengan start ≥ 0. Cari nilai terkecil dari index start sampai akhir, lalu tukar dengan values[start], langsung pada array itu. Kembalikan index tempat nilai itu ditemukan sebelum swap. Jika ada beberapa yang sama kecil, pakai yang pertama. Jika start ≥ values.length, kembalikan -1 dan jangan ubah array.",
        en: "Write selectionStep(values, start), with start ≥ 0. Find the smallest value from index start to the end, then swap it with values[start] on the array itself. Return the index where that value was found before the swap. If several are equally small, use the first one. If start ≥ values.length, return -1 and leave the array unchanged.",
      },
      starter: `int selectionStep(int[] values, int start) {
    return 0;
}`,
      solution: `int selectionStep(int[] values, int start) {
    if (start >= values.length) return -1;
    int min = start;
    for (int j = start + 1; j < values.length; j++) {
        if (values[j] < values[min]) min = j;
    }
    int temp = values[start];
    values[start] = values[min];
    values[min] = temp;
    return min;
}`,
      explanation: {
        id: "Mulai dengan min = start, bukan 0, supaya bagian yang sudah terurut tidak disentuh. Memakai < membuat yang pertama di antara nilai sama tetap terpilih.",
        en: "Start with min = start, not 0, so the sorted part is not touched. Using < keeps the first of equal values selected.",
      },
      task: {
        type: "code",
        tests: [
          { call: `Optional.of(new int[]{6, 2, 4}).map(a -> selectionStep(a, 0) + " " + Arrays.toString(a)).get()`, expected: `"1 [2, 6, 4]"` },
          { call: `Optional.of(new int[]{1, 3, 8, 7}).map(a -> selectionStep(a, 2) + " " + Arrays.toString(a)).get()`, expected: `"3 [1, 3, 7, 8]"` },
          { call: `Optional.of(new int[]{}).map(a -> selectionStep(a, 0) + " " + Arrays.toString(a)).get()`, expected: `"-1 []"`, hidden: true },
          { call: `Optional.of(new int[]{4}).map(a -> selectionStep(a, 0) + " " + Arrays.toString(a)).get()`, expected: `"0 [4]"`, hidden: true },
          { call: `Optional.of(new int[]{1, 7, 2, 2}).map(a -> selectionStep(a, 1) + " " + Arrays.toString(a)).get()`, expected: `"2 [1, 2, 7, 2]"`, hidden: true },
          { call: `Optional.of(new int[]{0, -3, -3}).map(a -> selectionStep(a, 0) + " " + Arrays.toString(a)).get()`, expected: `"1 [-3, 0, -3]"`, hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-selection-sort-1-equal-min",
      prompt: {
        id: "Dua pencarian hanya berbeda di < dan <=. Tulis semua output program, satu baris per IO.println().",
        en: "The two searches differ only in < and <=. Write everything the program prints, one line per IO.println().",
      },
      ...varying(
        [4, 2, 3],
        (int) => [int(1, 9), int(1, 5), int(1, 5)],
        ([small, gap1, gap2]) => {
          const middle = small + gap1;
          const large = middle + gap2;
          return {
            explanation: {
              id: `Nilai terkecil ${small} ada di index 1 dan 3. Dengan <, yang sama tidak dianggap lebih kecil, jadi yang pertama bertahan. Dengan <=, yang sama menggantikan, jadi hasilnya yang terakhir.`,
              en: `The smallest value ${small} is at index 1 and index 3. With <, an equal value does not count as smaller, so the first one stays. With <=, an equal value takes over, so the result is the last one.`,
            },
            task: {
              type: "output",
              code: `void main() {
    int[] a = {${middle}, ${small}, ${large}, ${small}};
    int first = 0;
    int last = 0;
    for (int j = 1; j < a.length; j++) {
        if (a[j] < a[first]) first = j;
        if (a[j] <= a[last]) last = j;
    }
    IO.println(first);
    IO.println(last);
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-selection-sort-1-largest",
      prompt: {
        id: "Versi ini memilih nilai TERBESAR dan menaruhnya di ujung kanan. Tulis semua output program, satu baris per IO.println().",
        en: "This version picks the LARGEST value and puts it at the right end. Write everything the program prints, one line per IO.println().",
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
              id: `Bagian yang final tumbuh dari kanan: ${z} dulu, lalu ${y}, lalu ${x}. end mengecil setiap putaran, dan ${w} otomatis benar di index 0.`,
              en: `The final part grows from the right: first ${z}, then ${y}, then ${x}. end shrinks every round, and ${w} is correct at index 0 by itself.`,
            },
            task: {
              type: "output",
              code: `void main() {
    int[] a = {${x}, ${z}, ${w}, ${y}};
    for (int end = a.length - 1; end > 0; end--) {
        int largest = 0;
        for (int j = 1; j <= end; j++) {
            if (a[j] > a[largest]) largest = j;
        }
        int temp = a[end];
        a[end] = a[largest];
        a[largest] = temp;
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
      id: "java-selection-sort-1-skip",
      prompt: {
        id: "Versi ini hanya menukar kalau perlu. Tulis semua output program, satu baris per IO.println().",
        en: "This version swaps only when needed. Write everything the program prints, one line per IO.println().",
      },
      ...varying(
        [3, 2, 4, 1],
        (int) => [int(1, 9), int(1, 5), int(1, 5), int(1, 5)],
        ([w, gap1, gap2, gap3]) => {
          const x = w + gap1;
          const y = x + gap2;
          const z = y + gap3;
          return {
            explanation: {
              id: `Di putaran 0, ${w} sudah di tempatnya. Di putaran 1, ${x} ditukar dengan ${z}. Swap itu juga menempatkan ${z} dengan benar, sehingga putaran 2 tidak perlu menukar.`,
              en: `In round 0, ${w} is already in place. In round 1, ${x} swaps with ${z}. That swap also puts ${z} in the right place, so round 2 needs no swap.`,
            },
            task: {
              type: "output",
              code: `void main() {
    int[] a = {${w}, ${z}, ${y}, ${x}};
    for (int i = 0; i < a.length - 1; i++) {
        int min = i;
        for (int j = i + 1; j < a.length; j++) {
            if (a[j] < a[min]) min = j;
        }
        if (min == i) {
            IO.println(i + " skip");
        } else {
            int temp = a[i];
            a[i] = a[min];
            a[min] = temp;
            IO.println(i + " swap");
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
      id: "java-selection-sort-1-reversed-count",
      prompt: {
        id: "Input terbalik, dan comparisons menghitung perbandingan. Isi nilai variabel di akhir setiap putaran, tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2, 3].",
        en: "The input is reversed, and comparisons counts the comparisons. Fill in the variables at the end of every round, right after the given line has run. Write an array like [1, 2, 3].",
      },
      ...varying(
        [4, 2, 1, 3],
        (int) => [int(1, 9), int(1, 5), int(1, 5), int(1, 5)],
        ([w, gap1, gap2, gap3]) => {
          const x = w + gap1;
          const y = x + gap2;
          const z = y + gap3;
          return {
            explanation: {
              id: `Array sudah terurut setelah dua putaran, tetapi putaran ketiga tetap membandingkan sekali lagi. Hitungannya 3, lalu 5, lalu 6. Selection sort tidak tahu sisanya sudah urut.`,
              en: `The array is sorted after two rounds, but the third round still compares once more. The count goes 3, then 5, then 6. Selection sort does not know that the rest is already in order.`,
            },
            task: {
              type: "trace",
              code: `void main() {
    int[] a = {${z}, ${y}, ${x}, ${w}};
    int comparisons = 0;
    for (int i = 0; i < a.length - 1; i++) {
        int min = i;
        for (int j = i + 1; j < a.length; j++) {
            comparisons++;
            if (a[j] < a[min]) min = j;
        }
        int temp = a[i];
        a[i] = a[min];
        a[min] = temp;
    }
}`,
              checkpoints: [
                { line: 12, visit: 1, variables: ["comparisons", "a"] },
                { line: 12, visit: 2, variables: ["comparisons", "a"] },
                { line: 12, visit: 3, variables: ["comparisons", "a"] },
              ],
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-selection-sort-1-swap-inside",
      prompt: {
        id: "Program ini menukar di dalam inner loop, bukan setelah pencarian selesai. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2, 3].",
        en: "This program swaps inside the inner loop, not after the search is over. Fill in the variables right after the given line has run. Write an array like [1, 2, 3].",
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
              id: `Setiap nilai yang lebih kecil langsung ditukar, jadi ada 3 swap. ${w} memang sampai di depan, tetapi sisanya teracak. Selection sort hanya mencatat index, lalu menukar satu kali.`,
              en: `Every smaller value is swapped at once, so there are 3 swaps. ${w} does reach the front, but the rest is shuffled. Selection sort only records the index, then swaps once.`,
            },
            task: {
              type: "trace",
              code: `void main() {
    int[] a = {${z}, ${y}, ${x}, ${w}};
    for (int j = 1; j < a.length; j++) {
        if (a[j] < a[0]) {
            int temp = a[0];
            a[0] = a[j];
            a[j] = temp;
        }
    }
}`,
              checkpoints: [
                { line: 7, visit: 1, variables: ["j", "a"] },
                { line: 7, visit: 2, variables: ["j", "a"] },
                { line: 7, visit: 3, variables: ["j", "a"] },
              ],
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-selection-sort-1-after-two",
      prompt: {
        id: "Selection sort menaik sudah menjalankan empat putaran pada array acak yang panjang. Pernyataan mana yang pasti benar?",
        en: "An ascending selection sort has run four rounds on a long random array. Which statement is surely true?",
      },
      choices: [
        {
          prompt: { id: "Pasti benar", en: "Surely true" },
          options: [
            { id: "Empat nilai terbesar ada di ujung kanan", en: "The four largest values are at the right end" },
            { id: "Empat posisi pertama berisi empat nilai terkecil, dalam urutan menaik", en: "The first four positions hold the four smallest values, in ascending order" },
            { id: "Empat elemen pertama yang lama sekarang terurut di depan", en: "The four elements that were first are now in order at the front" },
            { id: "Semua elemen lain masih di posisi aslinya", en: "All other elements are still in their original positions" },
          ],
        },
      ],
      explanation: {
        id: "Setiap putaran memilih yang terkecil dari seluruh sisa, lalu menaruhnya di batas bagian final. Swap bisa memindahkan elemen lain, dan nilai terbesar belum tentu di mana pun.",
        en: "Each round picks the smallest of all that is left and puts it at the border of the final part. A swap can move other elements, and the largest values can be anywhere.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "java-selection-sort-1-early-exit",
      prompt: {
        id: "Seseorang menambahkan early exit: berhenti kalau satu putaran tidak perlu menukar. Apa isi array {4, 9, 6} setelah program ini?",
        en: "Someone added an early exit: stop when a round needs no swap. What does the array {4, 9, 6} hold after this program?",
      },
      code: `void main() {
    int[] a = {4, 9, 6};
    for (int i = 0; i < a.length - 1; i++) {
        int min = i;
        for (int j = i + 1; j < a.length; j++) {
            if (a[j] < a[min]) min = j;
        }
        if (min == i) break;
        int temp = a[i];
        a[i] = a[min];
        a[min] = temp;
    }
}`,
      choices: [
        {
          prompt: { id: "Isi array", en: "Array contents" },
          options: [
            { id: "4, 9, 6", en: "4, 9, 6" },
            { id: "4, 6, 9", en: "4, 6, 9" },
            { id: "9, 6, 4", en: "9, 6, 4" },
          ],
        },
      ],
      explanation: {
        id: "Putaran pertama menemukan 4 sudah di tempatnya, lalu break. Itu hanya membuktikan posisi pertama benar, bukan sisanya. Early exit milik bubble sort tidak berlaku di sini.",
        en: "The first round finds 4 already in place, then breaks. That only proves the first position is right, not the rest. The early exit of bubble sort does not work here.",
      },
      task: { type: "choice", answers: [0] },
    },
    {
      ...base,
      id: "java-selection-sort-1-kth",
      prompt: {
        id: "Tulis kthSmallest(values, k) yang mengembalikan nilai terkecil ke-k (k = 1 berarti paling kecil) dengan menjalankan k putaran selection sort. Array boleh berubah. Jika k < 1 atau k > values.length, kembalikan -1. Semua nilai tidak negatif.",
        en: "Write kthSmallest(values, k), which returns the k-th smallest value (k = 1 means the smallest) by running k rounds of selection sort. The array may change. If k < 1 or k > values.length, return -1. No value is negative.",
      },
      starter: `int kthSmallest(int[] values, int k) {
    return 0;
}`,
      solution: `int kthSmallest(int[] values, int k) {
    if (k < 1 || k > values.length) return -1;
    for (int i = 0; i < k; i++) {
        int min = i;
        for (int j = i + 1; j < values.length; j++) {
            if (values[j] < values[min]) min = j;
        }
        int temp = values[i];
        values[i] = values[min];
        values[min] = temp;
    }
    return values[k - 1];
}`,
      explanation: {
        id: "Setelah k putaran, k posisi pertama sudah final, jadi jawabannya ada di index k - 1. Tidak perlu mengurutkan sisanya.",
        en: "After k rounds the first k positions are final, so the answer is at index k - 1. The rest does not need sorting.",
      },
      task: {
        type: "code",
        tests: [
          { call: "kthSmallest(new int[]{9, 4, 7, 6}, 1)", expected: "4" },
          { call: "kthSmallest(new int[]{9, 4, 7, 6}, 3)", expected: "7" },
          { call: "kthSmallest(new int[]{}, 1)", expected: "-1", hidden: true },
          { call: "kthSmallest(new int[]{6, 6, 3}, 2)", expected: "6", hidden: true },
          { call: "kthSmallest(new int[]{2, 8}, 3)", expected: "-1", hidden: true },
          { call: "kthSmallest(new int[]{2, 8}, 0)", expected: "-1", hidden: true },
          { call: "kthSmallest(new int[]{5, 1}, 2)", expected: "5", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-selection-sort-1-fix-compare",
      prompt: {
        id: "selectionSort(values) seharusnya mengembalikan array yang terurut menaik, tetapi untuk sebagian input hasilnya belum urut. Cari dan perbaiki bug-nya.",
        en: "selectionSort(values) should return the array sorted in ascending order, but for some inputs the result is not sorted. Find and fix the bug.",
      },
      starter: `int[] selectionSort(int[] values) {
    for (int i = 0; i < values.length - 1; i++) {
        int min = i;
        for (int j = i + 1; j < values.length; j++) {
            if (values[j] < values[i]) min = j;
        }
        int temp = values[i];
        values[i] = values[min];
        values[min] = temp;
    }
    return values;
}`,
      solution: `int[] selectionSort(int[] values) {
    for (int i = 0; i < values.length - 1; i++) {
        int min = i;
        for (int j = i + 1; j < values.length; j++) {
            if (values[j] < values[min]) min = j;
        }
        int temp = values[i];
        values[i] = values[min];
        values[min] = temp;
    }
    return values;
}`,
      explanation: {
        id: "Membandingkan dengan values[i] menemukan elemen TERAKHIR yang lebih kecil dari posisi awal, bukan yang terkecil. Bandingkan dengan kandidat terbaik saat ini, yaitu values[min].",
        en: "Comparing with values[i] finds the LAST element smaller than the start position, not the smallest one. Compare with the best candidate so far, values[min].",
      },
      task: {
        type: "code",
        tests: [
          { call: "Arrays.toString(selectionSort(new int[]{5, 1, 3}))", expected: `"[1, 3, 5]"` },
          { call: "Arrays.toString(selectionSort(new int[]{3, 5, 1}))", expected: `"[1, 3, 5]"` },
          { call: "Arrays.toString(selectionSort(new int[]{}))", expected: `"[]"`, hidden: true },
          { call: "Arrays.toString(selectionSort(new int[]{6, -3, 4, 0}))", expected: `"[-3, 0, 4, 6]"`, hidden: true },
          { call: "Arrays.toString(selectionSort(new int[]{4, 4, 2}))", expected: `"[2, 4, 4]"`, hidden: true },
          { call: "Arrays.toString(selectionSort(new int[]{9, 2, 7, 5}))", expected: `"[2, 5, 7, 9]"`, hidden: true },
        ],
      },
    },
  ],
};
