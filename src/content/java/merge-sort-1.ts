import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "merge-sort-1" };
const options = (...texts: string[]) => texts.map((text) => ({ id: text, en: text }));

export const mergeSort1: LevelContent = {
  lesson: {
    level: "merge-sort-1",
    sections: [
      {
        title: { id: "Dua antrean yang sudah rapi", en: "Two tidy queues" },
        body: {
          id: `Bayangkan dua antrean anak yang masing-masing sudah berbaris dari yang terpendek. Kamu ingin membuat satu barisan. Kamu tidak perlu mengacak semuanya. Cukup lihat anak paling depan di tiap antrean, ambil yang lebih pendek, lalu ulangi.

Itulah merge: menggabungkan dua array terurut menjadi satu array terurut. Syaratnya penting. Kedua input harus sudah terurut. Kalau tidak, elemen terdepan belum tentu yang terkecil, dan hasilnya bisa salah.

Merge adalah bagian utama dari merge sort, yang kamu pelajari di level berikutnya.`,
          en: `Picture two queues of children, each already lined up from shortest to tallest. You want a single line. You do not need to reshuffle everyone. Just look at the child at the front of each queue, take the shorter one, and repeat.

That is a merge: joining two sorted arrays into one sorted array. The condition matters. Both inputs must already be sorted. Otherwise the front element may not be the smallest one, and the result can be wrong.

Merge is the main part of merge sort, which you learn in the next level.`,
        },
      },
      {
        title: { id: "Dua penunjuk dan satu hasil", en: "Two pointers and one result" },
        body: {
          id: `Panjang array tidak bisa berubah, jadi \`result\` langsung dibuat sebesar kedua input. Semua isinya mula-mula 0. Index \`i\` menunjuk elemen berikutnya di \`a\`, \`j\` di \`b\`, dan \`k\` tempat kosong berikutnya di \`result\`.

Selama keduanya masih punya elemen, bandingkan \`a[i]\` dengan \`b[j]\`. Tulis yang lebih kecil ke \`result[k]\`, lalu naikkan index sisi itu saja. Kalau sama, ambil dari \`a\`. Aturan ini membuat urutan asli nilai yang sama tetap terjaga, atau disebut stable.

Ikuti program ini. Baris 10 mengambil 3, lalu baris 13 mengambil 4 dan 5. Sesudahnya \`b\` habis dan loop berhenti, dengan \`result\` berisi \`[3, 4, 5, 0, 0]\`. Baris 18 sampai 22 menyalin sisa \`a\`, yaitu 8 dan 10. Loop untuk sisa \`b\` tidak berjalan.`,
          en: `The length of an array cannot change, so \`result\` is created with room for both inputs. All of its slots start as 0. Index \`i\` points at the next element of \`a\`, \`j\` at the next one of \`b\`, and \`k\` at the next free slot of \`result\`.

While both still have elements, compare \`a[i]\` with \`b[j]\`. Write the smaller one into \`result[k]\`, then raise only the index of that side. If they are equal, take from \`a\`. This rule keeps equal values in their original order, which is called stable.

Follow this program. Line 10 takes 3, then line 13 takes 4 and 5. After that \`b\` is used up and the loop stops, with \`result\` equal to \`[3, 4, 5, 0, 0]\`. Lines 18 to 22 copy the rest of \`a\`, which is 8 and 10. The loop for the rest of \`b\` does not run.`,
        },
        code: `void main() {
    int[] a = {3, 8, 10};
    int[] b = {4, 5};
    int[] result = new int[a.length + b.length];
    int i = 0;
    int j = 0;
    int k = 0;
    while (i < a.length && j < b.length) {
        if (a[i] <= b[j]) {
            result[k] = a[i];
            i++;
        } else {
            result[k] = b[j];
            j++;
        }
        k++;
    }
    while (i < a.length) {
        result[k] = a[i];
        i++;
        k++;
    }
    while (j < b.length) {
        result[k] = b[j];
        j++;
        k++;
    }
    IO.println(Arrays.toString(result));
}`,
      },
      {
        title: { id: "Berapa biayanya", en: "What it costs" },
        body: {
          id: `Misalkan \`a\` berisi \`n\` elemen dan \`b\` berisi \`m\` elemen. Setiap elemen ditulis ke \`result\` tepat satu kali. Jadi waktunya \`O(n + m)\`.

Perbandingan paling banyak \`n + m - 1\` jika keduanya tidak kosong. Kalau semua elemen \`a\` lebih kecil, cukup \`n\` perbandingan, lalu sisanya disalin.

\`result\` adalah memori tambahan sebesar \`O(n + m)\`.`,
          en: `Say \`a\` has \`n\` elements and \`b\` has \`m\`. Every element is written into \`result\` exactly once. So the time is \`O(n + m)\`.

There are at most \`n + m - 1\` comparisons when both are non-empty. If every element of \`a\` is smaller, only \`n\` comparisons are needed, and the rest is copied.

\`result\` is extra memory of size \`O(n + m)\`.`,
        },
      },
      {
        title: { id: "Kesalahan umum dan checklist", en: "Common mistakes and checklist" },
        body: {
          id: `Kesalahan yang sering: lupa menyalin sisa, menaikkan \`i\` dan \`j\` sekaligus, dan membaca \`a[i]\` setelah \`a\` habis. Membaca di luar array menimbulkan \`ArrayIndexOutOfBoundsException\`.

Checklist: kedua input terurut, loop utama memakai \`&&\`, ada dua loop sisa, lalu uji dengan array kosong dan duplikat.`,
          en: `Frequent mistakes: forgetting to copy the leftover, raising \`i\` and \`j\` together, and reading \`a[i]\` after \`a\` is used up. Reading outside an array throws \`ArrayIndexOutOfBoundsException\`.

Checklist: both inputs are sorted, the main loop uses \`&&\`, there are two leftover loops, then test with empty arrays and duplicates.`,
        },
      },
      {
        title: { id: "Coba di kepalamu", en: "Try it in your head" },
        body: {
          id: `Sebelum lanjut, coba merge \`{2, 7}\` dengan \`{3, 4, 9}\` di kertas. Tulis \`i\`, \`j\`, dan \`result\` setiap putaran. Urutan yang diambil adalah 2, 3, 4, lalu 7. Setelah itu \`a\` habis, jadi loop utama berhenti dan 9 disalin oleh loop sisa. Kalau jawabanmu berbeda, cek index mana yang kamu naikkan.`,
          en: `Before moving on, try merging \`{2, 7}\` with \`{3, 4, 9}\` on paper. Write \`i\`, \`j\` and \`result\` on every turn. The values are taken in the order 2, 3, 4, then 7. After that \`a\` is used up, so the main loop stops and 9 is copied by a leftover loop. If your answer differs, check which index you raised.`,
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "java-merge-sort-1-trace",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2, 3].",
        en: "Fill in the variables right after the given line has run. Write an array like [1, 2, 3].",
      },
      explanation: {
        id: "Setiap putaran hanya membandingkan elemen terdepan yang belum diambil, lalu hanya index sisi yang diambil yang naik. Urutan yang diambil adalah 1, 2, 4, lalu loop berhenti karena b habis. Tempat yang belum diisi masih bernilai 0.",
        en: "Each turn compares only the first untaken element of each side, and only the index of the side that was taken moves. The values are taken in the order 1, 2, 4, and then the loop stops because b is used up. Slots not filled yet still hold 0.",
      },
      task: {
        type: "trace",
        code: `void main() {
    int[] a = {1, 6, 9};
    int[] b = {2, 4};
    int[] result = new int[5];
    int i = 0;
    int j = 0;
    int k = 0;
    while (i < a.length && j < b.length) {
        if (a[i] <= b[j]) {
            result[k] = a[i];
            i++;
        } else {
            result[k] = b[j];
            j++;
        }
        k++;
    }
}`,
        checkpoints: [
          { line: 16, visit: 1, variables: ["result", "i", "j"] },
          { line: 16, visit: 2, variables: ["result", "i", "j"] },
          { line: 16, visit: 3, variables: ["result", "i", "j"] },
        ],
      },
    },
    {
      ...base,
      id: "java-merge-sort-1-leftover",
      prompt: {
        id: "a = {2, 5, 7, 8} dan b = {3, 4} sudah terurut naik. Loop merge berjalan selama kedua array masih punya elemen yang belum diambil. Saat loop itu selesai, nilai apa yang sudah ditulis ke result dan elemen mana yang belum diambil?",
        en: "a = {2, 5, 7, 8} and b = {3, 4} are sorted in ascending order. The merge loop runs while both arrays still have untaken elements. When that loop ends, which values have been written into result and which elements are still untaken?",
      },
      choices: [
        { prompt: { id: "Sudah ditulis ke result", en: "Written into result" }, options: options("2, 3, 4, 5", "2, 3, 4", "2, 3, 4, 5, 7, 8") },
        { prompt: { id: "Belum diambil", en: "Still untaken" }, options: options("8", "7, 8", "5, 7, 8") },
      ],
      explanation: {
        id: "Yang diambil berturut-turut 2, 3, 4, lalu b habis sehingga loop berhenti sebelum 5 diambil. Sisa 5, 7, 8 sudah terurut, jadi cukup disalin ke tempat berikutnya di result.",
        en: "The values taken are 2, 3, 4, then b is used up, so the loop stops before 5 is taken. The leftover 5, 7, 8 is already sorted, so it is simply copied into the next slots of result.",
      },
      task: { type: "choice", answers: [1, 2] },
    },
    {
      ...base,
      id: "java-merge-sort-1-fix-leftover",
      prompt: {
        id: "merge(a, b) menerima dua array int yang terurut naik dan mengembalikan satu array baru terurut naik berisi semua elemen keduanya, termasuk duplikat. Salah satu atau keduanya boleh kosong. Jangan ubah a dan b. Pada kode ini sebagian elemen hilang dan tempatnya tetap 0. Perbaiki.",
        en: "merge(a, b) takes two int arrays sorted in ascending order and returns one new ascending array with all elements of both, duplicates included. Either or both may be empty. Do not change a or b. In this code some elements are lost and their slots stay 0. Fix it.",
      },
      starter: `int[] merge(int[] a, int[] b) {
    int[] result = new int[a.length + b.length];
    int i = 0;
    int j = 0;
    while (i < a.length && j < b.length) {
        if (a[i] <= b[j]) {
            result[i + j] = a[i];
            i++;
        } else {
            result[i + j] = b[j];
            j++;
        }
    }
    return result;
}`,
      solution: `int[] merge(int[] a, int[] b) {
    int[] result = new int[a.length + b.length];
    int i = 0;
    int j = 0;
    while (i < a.length && j < b.length) {
        if (a[i] <= b[j]) {
            result[i + j] = a[i];
            i++;
        } else {
            result[i + j] = b[j];
            j++;
        }
    }
    while (i < a.length) {
        result[i + j] = a[i];
        i++;
    }
    while (j < b.length) {
        result[i + j] = b[j];
        j++;
    }
    return result;
}`,
      explanation: {
        id: "Loop pertama berhenti begitu satu array habis, sehingga sisa array yang lain belum disalin. Tambahkan satu loop untuk sisa a dan satu untuk sisa b. Hanya salah satunya yang benar-benar berjalan. Tempat berikutnya di result selalu i + j, karena itulah banyaknya elemen yang sudah diambil.",
        en: "The first loop stops as soon as one array is used up, so the rest of the other one is not copied. Add one loop for the rest of a and one for the rest of b. Only one of them actually runs. The next slot of result is always i + j, because that is how many elements have been taken.",
      },
      task: {
        type: "code",
        tests: [
          { call: "merge(new int[]{2, 6}, new int[]{3, 8})", expected: "new int[]{2, 3, 6, 8}" },
          { call: "merge(new int[]{5, 7}, new int[]{4})", expected: "new int[]{4, 5, 7}" },
          { call: "merge(new int[]{}, new int[]{})", expected: "new int[]{}", hidden: true },
          { call: "merge(new int[]{}, new int[]{-3, 1})", expected: "new int[]{-3, 1}", hidden: true },
          { call: "merge(new int[]{4, 4}, new int[]{4})", expected: "new int[]{4, 4, 4}", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-merge-sort-1-count",
      prompt: {
        id: "Hitung hanya pemanggilan IO.println() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 6, apa rumus tepatnya untuk n ≥ 1, dan bagaimana pertumbuhannya?",
        en: "Count only the IO.println() calls when work(n) is called once. How many are there for n = 6, what is the exact formula for n ≥ 1, and how does it grow?",
      },
      explanation: {
        id: "a berisi angka genap dan b berisi angka ganjil, jadi pengambilan bergantian. Loop berhenti saat a habis dan b masih punya satu elemen. Itu berarti 2n - 1 perbandingan, dan pertumbuhannya linear.",
        en: "a holds even numbers and b holds odd numbers, so the takes alternate. The loop stops when a is used up and b still has one element. That is 2n - 1 comparisons, which grows linearly.",
      },
      task: {
        type: "complexity",
        code: `void work(int n) {
    int[] a = new int[n];
    int[] b = new int[n];
    for (int k = 0; k < n; k++) {
        a[k] = 2 * k;
        b[k] = 2 * k + 1;
    }
    int i = 0;
    int j = 0;
    while (i < a.length && j < b.length) {
        IO.println("compare " + a[i] + " " + b[j]);
        if (a[i] <= b[j]) i++;
        else j++;
    }
}`,
        call: "work(n)",
        n: 6,
        formula: "2n-1",
        growth: "linear",
      },
    },
    {
      ...base,
      id: "java-merge-sort-1-ties",
      prompt: {
        id: "Tulis semua output program, satu baris per IO.println().",
        en: "Write everything the program prints, one line per IO.println().",
      },
      explanation: {
        id: "Karena perbandingannya <=, nilai yang sama diambil dari a lebih dulu. Ini membuat merge stable. Setelah a habis, sisa b diambil oleh loop terakhir.",
        en: "Because the comparison is <=, equal values are taken from a first. This makes the merge stable. After a is used up, the last loop takes the rest of b.",
      },
      task: {
        type: "output",
        code: `void main() {
    int[] a = {2, 7};
    int[] b = {2, 7, 9};
    int i = 0;
    int j = 0;
    while (i < a.length && j < b.length) {
        if (a[i] <= b[j]) {
            IO.println("a " + a[i]);
            i++;
        } else {
            IO.println("b " + b[j]);
            j++;
        }
    }
    while (j < b.length) {
        IO.println("rest " + b[j]);
        j++;
    }
}`,
      },
    },
    {
      ...base,
      id: "java-merge-sort-1-union",
      prompt: {
        id: "a dan b terurut naik dan masing-masing boleh berisi duplikat atau kosong. Lengkapi union(a, b) agar mengembalikan array baru terurut naik berisi setiap nilai dari a atau b tepat satu kali, tanpa mengubah a dan b. Arrays.copyOf(result, count) membuat array berisi count elemen pertama dari result.",
        en: "a and b are sorted in ascending order, and each may contain duplicates or be empty. Complete union(a, b) so that it returns a new ascending array with every value from a or b exactly once, without changing a or b. Arrays.copyOf(result, count) makes an array of the first count elements of result.",
      },
      starter: `int[] union(int[] a, int[] b) {
    int[] result = new int[a.length + b.length];
    int count = 0;
    return Arrays.copyOf(result, count);
}`,
      solution: `int[] union(int[] a, int[] b) {
    int[] result = new int[a.length + b.length];
    int count = 0;
    int i = 0;
    int j = 0;
    while (i < a.length || j < b.length) {
        int value;
        if (j >= b.length || (i < a.length && a[i] <= b[j])) {
            value = a[i];
            i++;
        } else {
            value = b[j];
            j++;
        }
        if (count == 0 || value != result[count - 1]) {
            result[count] = value;
            count++;
        }
    }
    return Arrays.copyOf(result, count);
}`,
      explanation: {
        id: "Merge seperti biasa menghasilkan nilai dalam urutan naik, jadi duplikat selalu bersebelahan. Cukup bandingkan nilai yang diambil dengan nilai terakhir di result, setelah memastikan count bukan 0. Jangan lupa duplikat di dalam satu array dan sisa setelah satu array habis.",
        en: "A normal merge yields values in ascending order, so duplicates are always next to each other. Just compare the taken value with the last value in result, after making sure count is not 0. Do not forget duplicates inside one array and the leftover after one array is used up.",
      },
      task: {
        type: "code",
        tests: [
          { call: "union(new int[]{2, 4, 6}, new int[]{4, 5})", expected: "new int[]{2, 4, 5, 6}" },
          { call: "union(new int[]{1, 3}, new int[]{4})", expected: "new int[]{1, 3, 4}" },
          { call: "union(new int[]{}, new int[]{})", expected: "new int[]{}", hidden: true },
          { call: "union(new int[]{5, 5, 5}, new int[]{})", expected: "new int[]{5}", hidden: true },
          { call: "union(new int[]{-4, 1, 1}, new int[]{-4, -2, 8, 8})", expected: "new int[]{-4, -2, 1, 8}", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-merge-sort-1-few-comparisons",
      prompt: {
        id: "Tulis semua output program, satu baris per IO.println().",
        en: "Write everything the program prints, one line per IO.println().",
      },
      ...varying(
        [9, 10, 15, 1, 6],
        (int) => [int(7, 9), int(10, 12), int(13, 15), int(1, 3), int(4, 6)],
        ([p, q, r, s, t]) => ({
          explanation: {
            id: `Kedua elemen b (${s} dan ${t}) lebih kecil dari ${p}, jadi hanya ada 2 perbandingan. Sesudah itu b habis, dan sisa a disalin tanpa dibandingkan. Batas n + m - 1 = 4 adalah jumlah paling banyak, bukan jumlah yang selalu terjadi.`,
            en: `Both elements of b (${s} and ${t}) are smaller than ${p}, so there are only 2 comparisons. After that b is used up, and the rest of a is copied without comparing. The bound n + m - 1 = 4 is the largest possible count, not what always happens.`,
          },
          task: {
            type: "output",
            code: `void main() {
    int[] a = {${p}, ${q}, ${r}};
    int[] b = {${s}, ${t}};
    int[] result = new int[5];
    int i = 0;
    int j = 0;
    int comparisons = 0;
    while (i < a.length && j < b.length) {
        comparisons++;
        if (a[i] <= b[j]) {
            result[i + j] = a[i];
            i++;
        } else {
            result[i + j] = b[j];
            j++;
        }
    }
    while (i < a.length) {
        result[i + j] = a[i];
        i++;
    }
    while (j < b.length) {
        result[i + j] = b[j];
        j++;
    }
    IO.println(comparisons);
    IO.println(Arrays.toString(result));
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-merge-sort-1-unsorted-input",
      prompt: {
        id: "Perhatikan isi kedua input. Tulis semua output program, satu baris per IO.println().",
        en: "Look at the two inputs. Write everything the program prints, one line per IO.println().",
      },
      ...varying(
        [6, 2, 5, 8],
        (int) => [int(6, 7), int(1, 2), int(3, 5), int(8, 9)],
        ([x, y, z, w]) => ({
          explanation: {
            id: `a tidak terurut. Merge hanya melihat elemen terdepan, jadi ${y} yang tersembunyi di belakang ${x} baru diambil sesudah ${x}. Hasilnya tidak terurut. Merge butuh kedua input yang sudah terurut.`,
            en: `a is not sorted. Merge only looks at the front elements, so ${y}, hidden behind ${x}, is taken only after ${x}. The result is not sorted. Merge needs two inputs that are already sorted.`,
          },
          task: {
            type: "output",
            code: `void main() {
    int[] a = {${x}, ${y}};
    int[] b = {${z}, ${w}};
    int[] result = new int[4];
    int i = 0;
    int j = 0;
    while (i < a.length && j < b.length) {
        if (a[i] <= b[j]) {
            result[i + j] = a[i];
            i++;
        } else {
            result[i + j] = b[j];
            j++;
        }
    }
    while (i < a.length) {
        result[i + j] = a[i];
        i++;
    }
    while (j < b.length) {
        result[i + j] = b[j];
        j++;
    }
    IO.println(Arrays.toString(result));
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-merge-sort-1-descending",
      prompt: {
        id: "Di sini kedua input terurut menurun. Tulis semua output program, satu baris per IO.println().",
        en: "Here both inputs are sorted in descending order. Write everything the program prints, one line per IO.println().",
      },
      ...varying(
        [17, 9, 13, 12, 4],
        (int) => [int(17, 19), int(7, 9), int(13, 15), int(10, 12), int(1, 5)],
        ([h, l, m, n, bottom]) => ({
          explanation: {
            id: `Dengan >=, elemen terdepan yang lebih besar diambil lebih dulu, sehingga hasilnya menurun: ${h} dari a, ${m} dan ${n} dari b, lalu ${l} dari a. Sisa b, yaitu ${bottom}, disalin paling akhir.`,
            en: `With >=, the larger front element is taken first, so the result is descending: ${h} from a, ${m} and ${n} from b, then ${l} from a. The rest of b, which is ${bottom}, is copied last.`,
          },
          task: {
            type: "output",
            code: `void main() {
    int[] a = {${h}, ${l}};
    int[] b = {${m}, ${n}, ${bottom}};
    int[] result = new int[5];
    int i = 0;
    int j = 0;
    while (i < a.length && j < b.length) {
        if (a[i] >= b[j]) {
            result[i + j] = a[i];
            i++;
        } else {
            result[i + j] = b[j];
            j++;
        }
    }
    while (i < a.length) {
        result[i + j] = a[i];
        i++;
    }
    while (j < b.length) {
        result[i + j] = b[j];
        j++;
    }
    IO.println(Arrays.toString(result));
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-merge-sort-1-one-loop",
      prompt: {
        id: "Versi ini memakai satu loop: elemen diambil dari a jika b sudah habis, atau jika a masih ada dan a[i] <= b[j]. result[k] diisi pada putaran ke-k. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2, 3].",
        en: "This version uses one loop: an element is taken from a if b is used up, or if a still has one and a[i] <= b[j]. result[k] is filled in turn k. Fill in the variables right after the given line has run. Write an array like [1, 2, 3].",
      },
      ...varying(
        [3, 8, 5, 6],
        (int) => [int(1, 3), int(8, 9), int(4, 5), int(6, 7)],
        ([p, q, r, s]) => ({
          explanation: {
            id: `Urutan yang diambil: ${p} dari a, ${r} dan ${s} dari b, lalu ${q} dari a. Pada putaran keempat j sama dengan b.length, jadi bagian kiri || sudah benar dan b[j] tidak dibaca. Satu loop ini menggantikan loop utama dan loop sisa.`,
            en: `The values are taken in this order: ${p} from a, ${r} and ${s} from b, then ${q} from a. In the fourth turn j equals b.length, so the left side of || is already true and b[j] is not read. This single loop replaces the main loop and the leftover loops.`,
          },
          task: {
            type: "trace",
            code: `void main() {
    int[] a = {${p}, ${q}};
    int[] b = {${r}, ${s}};
    int[] result = new int[4];
    int i = 0;
    int j = 0;
    for (int k = 0; k < 4; k++) {
        if (j == b.length || (i < a.length && a[i] <= b[j])) {
            result[k] = a[i];
            i++;
        } else {
            result[k] = b[j];
            j++;
        }
        IO.println(k);
    }
}`,
            checkpoints: [
              { line: 15, visit: 2, variables: ["result", "i", "j"] },
              { line: 15, visit: 3, variables: ["result", "i", "j"] },
              { line: 15, visit: 4, variables: ["result", "i", "j"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-merge-sort-1-from-back",
      prompt: {
        id: "nums punya dua tempat kosong (berisi 0) di belakang untuk menampung b. Merge berjalan dari belakang: nilai terbesar ditulis lebih dulu di index k. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2, 3].",
        en: "nums has two free slots (holding 0) at the end to take b. The merge runs from the back: the largest value is written first at index k. Fill in the variables right after the given line has run. Write an array like [1, 2, 3].",
      },
      ...varying(
        [1, 6, 11, 4, 7],
        (int) => [int(1, 2), int(5, 6), int(9, 12), int(3, 4), int(7, 8)],
        ([p, q, r, s, t]) => ({
          explanation: {
            id: `${r} ditulis di index 4, lalu ${t} dari b di index 3, lalu ${q} di index 2, dan ${s} di index 1. ${p} sudah di tempatnya. Karena menulis dari belakang, elemen nums yang belum dibaca tidak tertimpa.`,
            en: `${r} is written at index 4, then ${t} from b at index 3, then ${q} at index 2, and ${s} at index 1. ${p} is already in place. Writing from the back never overwrites an element of nums that was not read yet.`,
          },
          task: {
            type: "trace",
            code: `void main() {
    int[] nums = {${p}, ${q}, ${r}, 0, 0};
    int[] b = {${s}, ${t}};
    int i = 2;
    int j = 1;
    int k = 4;
    while (j >= 0) {
        if (i >= 0 && nums[i] > b[j]) {
            nums[k] = nums[i];
            i--;
        } else {
            nums[k] = b[j];
            j--;
        }
        k--;
    }
}`,
            checkpoints: [
              { line: 15, visit: 1, variables: ["nums", "i", "j"] },
              { line: 15, visit: 2, variables: ["nums", "i", "j"] },
              { line: 15, visit: 4, variables: ["nums", "i", "j"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-merge-sort-1-push-cost",
      prompt: {
        id: "b berisi dua kali lebih banyak elemen daripada a. Hitung hanya pemanggilan IO.println() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 7, apa rumus tepatnya untuk n ≥ 1, dan bagaimana pertumbuhannya?",
        en: "b holds twice as many elements as a. Count only the IO.println() calls when work(n) is called once. How many are there for n = 7, what is the exact formula for n ≥ 1, and how does it grow?",
      },
      explanation: {
        id: "Ketiga loop while bersama-sama mencetak satu kali untuk setiap elemen. Itu n dari a dan 2n dari b, jadi 3n. Perbandingannya hanya n, tetapi elemen sisa tetap harus diproses.",
        en: "Together the three while loops print once for every element. That is n from a and 2n from b, so 3n. There are only n comparisons, but the leftover elements still have to be handled.",
      },
      task: {
        type: "complexity",
        code: `void work(int n) {
    int[] a = new int[n];
    int[] b = new int[2 * n];
    for (int k = 0; k < n; k++) a[k] = k;
    for (int k = 0; k < 2 * n; k++) b[k] = n + k;
    int i = 0;
    int j = 0;
    while (i < a.length && j < b.length) {
        if (a[i] <= b[j]) {
            IO.println(a[i]);
            i++;
        } else {
            IO.println(b[j]);
            j++;
        }
    }
    while (i < a.length) {
        IO.println(a[i]);
        i++;
    }
    while (j < b.length) {
        IO.println(b[j]);
        j++;
    }
}`,
        call: "work(n)",
        n: 7,
        formula: "3n",
        growth: "linear",
      },
    },
    {
      ...base,
      id: "java-merge-sort-1-or-condition",
      prompt: {
        id: "Kondisi loop utama salah ditulis dengan ||, bukan &&. Apa yang terjadi saat kode ini dijalankan?",
        en: "The main loop condition was wrongly written with || instead of &&. What happens when this code runs?",
      },
      code: `void main() {
    int[] a = {5};
    int[] b = {1, 2};
    int[] result = new int[3];
    int i = 0;
    int j = 0;
    while (i < a.length || j < b.length) {
        if (a[i] <= b[j]) {
            result[i + j] = a[i];
            i++;
        } else {
            result[i + j] = b[j];
            j++;
        }
    }
    IO.println(Arrays.toString(result));
}`,
      choices: [
        {
          prompt: { id: "Yang terjadi", en: "What happens" },
          options: [
            { id: "Program mencetak [1, 2, 5]", en: "The program prints [1, 2, 5]" },
            { id: "Loop tidak pernah berhenti", en: "The loop never stops" },
            { id: "ArrayIndexOutOfBoundsException saat membaca b[2]", en: "ArrayIndexOutOfBoundsException when b[2] is read" },
            { id: "Program mencetak [1, 2, 0]", en: "The program prints [1, 2, 0]" },
          ],
        },
      ],
      explanation: {
        id: "Sesudah 1 dan 2 diambil, i masih 0 sehingga || tetap benar. Perbandingan lalu membaca b[2], yang berada di luar array, jadi program berhenti dengan ArrayIndexOutOfBoundsException. Loop utama harus memakai &&.",
        en: "After 1 and 2 are taken, i is still 0, so || is still true. The comparison then reads b[2], which is outside the array, so the program stops with ArrayIndexOutOfBoundsException. The main loop must use &&.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "java-merge-sort-1-common",
      prompt: {
        id: "a dan b terurut naik dan boleh kosong atau berisi duplikat. Tulis common(a, b) yang mengembalikan array baru terurut naik berisi nilai yang ada di a dan juga di b, masing-masing tepat satu kali. Jika tidak ada, kembalikan array kosong. Pakai dua index seperti pada merge. Arrays.copyOf(result, count) membuat array berisi count elemen pertama dari result.",
        en: "a and b are sorted in ascending order and may be empty or contain duplicates. Write common(a, b), which returns a new ascending array of the values found in both a and b, each exactly once. If there are none, return an empty array. Use two indexes as in a merge. Arrays.copyOf(result, count) makes an array of the first count elements of result.",
      },
      starter: `int[] common(int[] a, int[] b) {
    int[] result = new int[a.length];
    int count = 0;
    return Arrays.copyOf(result, count);
}`,
      solution: `int[] common(int[] a, int[] b) {
    int[] result = new int[a.length];
    int count = 0;
    int i = 0;
    int j = 0;
    while (i < a.length && j < b.length) {
        if (a[i] < b[j]) {
            i++;
        } else if (a[i] > b[j]) {
            j++;
        } else {
            if (count == 0 || result[count - 1] != a[i]) {
                result[count] = a[i];
                count++;
            }
            i++;
            j++;
        }
    }
    return Arrays.copyOf(result, count);
}`,
      explanation: {
        id: "Index pada nilai yang lebih kecil dinaikkan, karena nilai itu tidak mungkin muncul lagi di sisi lain. Kalau sama, simpan nilainya jika belum tersimpan, lalu naikkan keduanya. Sisa di akhir tidak punya pasangan, jadi tidak perlu disalin.",
        en: "Raise the index at the smaller value, because that value cannot appear on the other side any more. If they are equal, store the value if it is not stored yet, then raise both. What is left at the end has no partner, so nothing is copied.",
      },
      task: {
        type: "code",
        tests: [
          { call: "common(new int[]{3, 5, 7, 9}, new int[]{5, 6, 9})", expected: "new int[]{5, 9}" },
          { call: "common(new int[]{1, 8}, new int[]{2, 8, 10})", expected: "new int[]{8}" },
          { call: "common(new int[]{}, new int[]{2})", expected: "new int[]{}", hidden: true },
          { call: "common(new int[]{4, 4, 4}, new int[]{4, 4})", expected: "new int[]{4}", hidden: true },
          { call: "common(new int[]{1, 5}, new int[]{2, 6})", expected: "new int[]{}", hidden: true },
          { call: "common(new int[]{-7, -3, 0}, new int[]{-7, 0, 0})", expected: "new int[]{-7, 0}", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-merge-sort-1-fix-index",
      prompt: {
        id: "merge(a, b) harus mengembalikan array baru terurut naik berisi semua elemen dari dua array int yang terurut naik. Salah satu atau keduanya boleh kosong. Kode ini kadang salah atau error. Cari dan perbaiki bug-nya.",
        en: "merge(a, b) must return a new ascending array with all elements of two ascending int arrays. Either or both may be empty. This code is sometimes wrong or crashes. Find and fix the bug.",
      },
      starter: `int[] merge(int[] a, int[] b) {
    int[] result = new int[a.length + b.length];
    int i = 0;
    int j = 0;
    while (i < a.length && j < b.length) {
        if (a[i] <= b[i]) {
            result[i + j] = a[i];
            i++;
        } else {
            result[i + j] = b[j];
            j++;
        }
    }
    while (i < a.length) {
        result[i + j] = a[i];
        i++;
    }
    while (j < b.length) {
        result[i + j] = b[j];
        j++;
    }
    return result;
}`,
      solution: `int[] merge(int[] a, int[] b) {
    int[] result = new int[a.length + b.length];
    int i = 0;
    int j = 0;
    while (i < a.length && j < b.length) {
        if (a[i] <= b[j]) {
            result[i + j] = a[i];
            i++;
        } else {
            result[i + j] = b[j];
            j++;
        }
    }
    while (i < a.length) {
        result[i + j] = a[i];
        i++;
    }
    while (j < b.length) {
        result[i + j] = b[j];
        j++;
    }
    return result;
}`,
      explanation: {
        id: "Perbandingannya membaca b[i], padahal elemen terdepan b adalah b[j]. Tiap array punya index sendiri. Bug ini tidak terlihat selama i dan j kebetulan sama, dan bisa menimbulkan ArrayIndexOutOfBoundsException kalau b lebih pendek.",
        en: "The comparison reads b[i], but the front element of b is b[j]. Each array has its own index. The bug stays hidden while i and j happen to be equal, and it can throw ArrayIndexOutOfBoundsException when b is shorter.",
      },
      task: {
        type: "code",
        tests: [
          { call: "merge(new int[]{3, 7}, new int[]{4, 9})", expected: "new int[]{3, 4, 7, 9}" },
          { call: "merge(new int[]{3, 4, 5}, new int[]{2, 9})", expected: "new int[]{2, 3, 4, 5, 9}" },
          { call: "merge(new int[]{}, new int[]{6})", expected: "new int[]{6}", hidden: true },
          { call: "merge(new int[]{6}, new int[]{})", expected: "new int[]{6}", hidden: true },
          { call: "merge(new int[]{2, 8, 9}, new int[]{-3, 4, 6})", expected: "new int[]{-3, 2, 4, 6, 8, 9}", hidden: true },
        ],
      },
    },
  ],
};
