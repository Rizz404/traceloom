import type { LevelContent } from "../types";

const base = { version: 1, level: "insertion-sort-1" };
const predict = {
  id: "Tulis semua output program, satu baris per IO.println().",
  en: "Write everything the program prints, one line per IO.println().",
};

export const insertionSort1: LevelContent = {
  lesson: {
    level: "insertion-sort-1",
    sections: [
      {
        title: { id: "Seperti menyusun kartu di tangan", en: "Like sorting cards in your hand" },
        body: {
          id: `Saat menerima kartu satu per satu, kamu menyelipkan setiap kartu baru ke tempat yang pas di antara kartu yang sudah urut. Kartu yang lebih besar bergeser ke kanan untuk memberi ruang.

Insertion sort bekerja sama persis. Elemen pertama dianggap sudah terurut. Mulai dari index 1, setiap elemen disisipkan ke bagian kiri.

Bagian kiri selalu terurut, tetapi belum final. Elemen yang datang nanti masih bisa menyelip di depan.`,
          en: `When you get cards one at a time, you slide each new card into the right place among the cards that are already in order. Larger cards move right to make room.

Insertion sort works exactly like that. The first element counts as sorted. From index 1 on, each element is inserted into the left part.

The left part is always sorted, but not final. A later element can still slip in front.`,
        },
      },
      {
        title: { id: "Geser, lalu sisipkan", en: "Shift, then insert" },
        body: {
          id: `Simpan elemen baru di \`key\`. Variabel \`j\` berjalan ke kiri. Selama \`a[j]\` lebih besar dari \`key\`, salin \`a[j]\` satu posisi ke kanan.

Saat loop berhenti, tempat untuk \`key\` ada di \`j + 1\`. Kondisi \`j >= 0\` ditulis sebelum \`&&\` supaya diperiksa lebih dulu. Kalau hasilnya false, \`a[j]\` tidak dibaca. Tanpa itu, membaca \`a[-1]\` menimbulkan \`ArrayIndexOutOfBoundsException\`.`,
          en: `Store the new element in \`key\`. The variable \`j\` walks to the left. While \`a[j]\` is larger than \`key\`, copy \`a[j]\` one position to the right.

When the loop stops, the place for \`key\` is \`j + 1\`. The condition \`j >= 0\` is written before \`&&\` so that it is checked first. If it is false, \`a[j]\` is not read. Without it, reading \`a[-1]\` throws \`ArrayIndexOutOfBoundsException\`.`,
        },
      },
      {
        title: { id: "Contoh trace", en: "Worked trace" },
        body: {
          id: `Array awalnya \`[6, 9, 3]\`.

Untuk \`i = 1\`, \`key\` adalah 9. Karena 6 tidak lebih besar, tidak ada yang bergeser.

Untuk \`i = 2\`, \`key\` adalah 3. Baris 7 menyalin 9 ke kanan, menghasilkan \`[6, 9, 9]\`. Lalu 6 disalin, menghasilkan \`[6, 6, 9]\`. Sekarang \`j\` bernilai -1, jadi loop berhenti. Baris 10 menaruh 3 di index 0.

Outputnya \`[6, 9, 3]\`, lalu \`[3, 6, 9]\`.`,
          en: `The array starts as \`[6, 9, 3]\`.

For \`i = 1\`, \`key\` is 9. Since 6 is not larger, nothing shifts.

For \`i = 2\`, \`key\` is 3. Line 7 copies 9 to the right, giving \`[6, 9, 9]\`. Then 6 is copied, giving \`[6, 6, 9]\`. Now \`j\` is -1, so the loop stops. Line 10 puts 3 at index 0.

The output is \`[6, 9, 3]\`, then \`[3, 6, 9]\`.`,
        },
        code: `void main() {
    int[] a = {6, 9, 3};
    for (int i = 1; i < a.length; i++) {
        int key = a[i];
        int j = i - 1;
        while (j >= 0 && a[j] > key) {
            a[j + 1] = a[j];
            j--;
        }
        a[j + 1] = key;
        IO.println(Arrays.toString(a));
    }
}`,
      },
      {
        title: { id: "Biaya", en: "Cost" },
        body: {
          id: `Kalau input sudah terurut, inner loop langsung berhenti setiap kali. Totalnya O(n). Kalau input hampir terurut, hanya sedikit pergeseran, sehingga tetap cepat.

Kalau input terbalik, setiap elemen melewati semua elemen di kirinya, sehingga waktunya O(n²). Memori tambahannya O(1). Dengan \`>\`, insertion sort juga stable: nilai yang sama tidak saling melewati.`,
          en: `If the input is sorted, the inner loop stops at once every time. The total is O(n). If the input is almost sorted, there are few shifts, so it stays fast.

If the input is reversed, every element passes all elements on its left, so the time is O(n²). The extra memory is O(1). With \`>\`, insertion sort is also stable: equal values do not pass each other.`,
        },
      },
      {
        title: { id: "Kesalahan umum dan ringkasan", en: "Common mistakes and summary" },
        body: {
          id: `Jangan lupa menyimpan \`key\` sebelum menggeser, karena \`a[i]\` akan tertimpa. Tulis \`key\` di \`j + 1\`, bukan di \`j\`. Dan ingat bahwa selama pergeseran, sebuah nilai muncul dua kali. Itu normal.

Saat menelusuri, tulis \`key\` di samping array, terpisah dari elemen lain. Lalu untuk setiap pergeseran, salin baris array yang baru. Kamu akan melihat satu slot yang berisi nilai kembar berjalan ke kiri. Slot itulah tempat \`key\` berakhir saat loop berhenti. Setelah itu, cek bahwa bagian dari index 0 sampai \`i\` sudah terurut.`,
          en: `Do not forget to save \`key\` before shifting, because \`a[i]\` gets overwritten. Write \`key\` at \`j + 1\`, not at \`j\`. And remember that during shifting one value appears twice. That is normal.

When you trace, write \`key\` next to the array, apart from the other elements. Then copy the new array for every shift. You will see one slot with a doubled value walk to the left. That slot is where \`key\` ends up when the loop stops. After that, check that the part from index 0 to \`i\` is sorted.`,
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "java-insertion-sort-1-each-round",
      prompt: predict,
      explanation: {
        id: "Setiap putaran menyisipkan a[i] ke bagian kiri yang sudah terurut. Elemen di kanan i belum disentuh. Baru pada putaran terakhir angka 1 pindah ke depan.",
        en: "Each round inserts a[i] into the sorted part on the left. The elements right of i are not touched yet. Only the last round moves the 1 to the front.",
      },
      task: {
        type: "output",
        code: `void main() {
    int[] a = {5, 3, 4, 1};
    for (int i = 1; i < a.length; i++) {
        int key = a[i];
        int j = i - 1;
        while (j >= 0 && a[j] > key) {
            a[j + 1] = a[j];
            j--;
        }
        a[j + 1] = key;
        IO.println(Arrays.toString(a));
    }
}`,
      },
    },
    {
      ...base,
      id: "java-insertion-sort-1-shift-trace",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2, 3].",
        en: "Fill in the variables right after the given line has run. Write an array like [1, 2, 3].",
      },
      explanation: {
        id: "Saat menggeser, sebuah nilai sementara muncul dua kali di array. Nilai 4 aman karena disimpan di key. Ia baru ditulis kembali di index j + 1 setelah loop.",
        en: "While shifting, a value appears twice in the array for a while. The 4 is safe because it is stored in key. It is written back at index j + 1 only after the loop.",
      },
      task: {
        type: "trace",
        code: `void main() {
    int[] a = {2, 6, 9, 4};
    int key = a[3];
    int j = 2;
    while (j >= 0 && a[j] > key) {
        a[j + 1] = a[j];
        j--;
    }
    a[j + 1] = key;
}`,
        checkpoints: [
          { line: 6, visit: 1, variables: ["j", "a"] },
          { line: 6, visit: 2, variables: ["j", "a"] },
          { line: 9, visit: 1, variables: ["j", "a"] },
        ],
      },
    },
    {
      ...base,
      id: "java-insertion-sort-1-partial",
      prompt: {
        id: "Insertion sort menaik sudah selesai memproses i = 1 dan i = 2 pada {7, 3, 6, 2, 5}. Apa isi array sekarang?",
        en: "An ascending insertion sort has finished i = 1 and i = 2 on {7, 3, 6, 2, 5}. What does the array hold now?",
      },
      choices: [
        {
          prompt: { id: "Isi array", en: "Array contents" },
          options: [
            { id: "2, 3, 6, 7, 5", en: "2, 3, 6, 7, 5" },
            { id: "3, 6, 7, 2, 5", en: "3, 6, 7, 2, 5" },
            { id: "3, 6, 2, 5, 7", en: "3, 6, 2, 5, 7" },
            { id: "2, 3, 5, 6, 7", en: "2, 3, 5, 6, 7" },
          ],
        },
      ],
      explanation: {
        id: "Hanya tiga elemen pertama yang diurutkan: 7, 3, 6 menjadi 3, 6, 7. Angka 2 dan 5 belum disentuh. Berbeda dengan selection sort, bagian kiri belum tentu berisi nilai terkecil dari seluruh array.",
        en: "Only the first three elements are sorted: 7, 3, 6 becomes 3, 6, 7. The 2 and 5 are not touched yet. Unlike selection sort, the left part does not have to hold the smallest values of the whole array.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "java-insertion-sort-1-reversed-cost",
      prompt: {
        id: "Input work(n) terurut menurun tanpa nilai kembar. Hitung hanya pemanggilan IO.println(), yaitu satu per pergeseran. Berapa jumlahnya untuk n = 6, apa rumusnya untuk n ≥ 1, dan bagaimana pertumbuhannya?",
        en: "The input in work(n) is in descending order with no duplicates. Count only the IO.println() calls, one per shift. How many are there for n = 6, what is the formula for n ≥ 1, and how does it grow?",
      },
      explanation: {
        id: "Setiap key lebih kecil dari semua elemen di kirinya, jadi ia menggeser i elemen. Jumlahnya 1 + 2 + ... + (n - 1) = n(n - 1) / 2. Ini kasus terburuk; input yang sudah terurut tidak menggeser apa pun.",
        en: "Every key is smaller than all elements on its left, so it shifts i elements. The total is 1 + 2 + ... + (n - 1) = n(n - 1) / 2. This is the worst case; sorted input shifts nothing.",
      },
      task: {
        type: "complexity",
        code: `void work(int n) {
    int[] a = new int[n];
    for (int i = 0; i < n; i++) a[i] = n - i;
    for (int i = 1; i < a.length; i++) {
        int key = a[i];
        int j = i - 1;
        while (j >= 0 && a[j] > key) {
            IO.println("shift " + a[j]);
            a[j + 1] = a[j];
            j--;
        }
        a[j + 1] = key;
    }
}`,
        call: "work(n)",
        n: 6,
        formula: "n*(n-1)/2",
        growth: "quadratic",
      },
    },
    {
      ...base,
      id: "java-insertion-sort-1-count-moves",
      prompt: predict,
      explanation: {
        id: "Kondisinya memakai >, bukan >=, jadi 5 yang kedua tidak menggeser 5 yang pertama. Hanya key 3 yang menggeser, yaitu melewati dua angka 5. Angka 2 tidak lebih besar dari 3, sehingga loop berhenti.",
        en: "The condition uses >, not >=, so the second 5 does not shift the first 5. Only the key 3 shifts, past both 5s. The 2 is not larger than 3, so the loop stops.",
      },
      task: {
        type: "output",
        code: `void main() {
    int[] a = {2, 5, 5, 3};
    for (int i = 1; i < a.length; i++) {
        int key = a[i];
        int j = i - 1;
        int moves = 0;
        while (j >= 0 && a[j] > key) {
            a[j + 1] = a[j];
            j--;
            moves++;
        }
        a[j + 1] = key;
        IO.println(key + " " + moves);
    }
    IO.println(Arrays.toString(a));
}`,
      },
    },
    {
      ...base,
      id: "java-insertion-sort-1-insert-last",
      prompt: {
        id: "Semua elemen values kecuali yang terakhir sudah terurut menaik. Tulis insertLast(values) yang memindahkan elemen terakhir ke posisi yang benar, langsung pada array itu. Kembalikan banyaknya elemen yang digeser ke kanan. Elemen yang sama dengan elemen terakhir tidak digeser. Untuk array kosong, kembalikan 0.",
        en: "All elements of values except the last are sorted in ascending order. Write insertLast(values), which moves the last element to its correct position on the array itself. Return how many elements were shifted to the right. Elements equal to the last one are not shifted. For an empty array, return 0.",
      },
      starter: `int insertLast(int[] values) {
    return 0;
}`,
      solution: `int insertLast(int[] values) {
    if (values.length == 0) return 0;
    int key = values[values.length - 1];
    int j = values.length - 2;
    int moves = 0;
    while (j >= 0 && values[j] > key) {
        values[j + 1] = values[j];
        j--;
        moves++;
    }
    values[j + 1] = key;
    return moves;
}`,
      explanation: {
        id: "Simpan elemen terakhir dulu, karena pergeseran pertama menimpanya. Periksa j >= 0 sebelum membaca values[j]. Setelah loop, posisi yang kosong ada di j + 1. Array kosong diperiksa lebih dulu, karena values[values.length - 1] tidak ada.",
        en: "Save the last element first, because the first shift overwrites it. Check j >= 0 before reading values[j]. After the loop, the free position is j + 1. The empty array is checked first, because values[values.length - 1] does not exist.",
      },
      task: {
        type: "code",
        tests: [
          { call: `Optional.of(new int[]{2, 5, 8, 4}).map(a -> insertLast(a) + " " + Arrays.toString(a)).get()`, expected: `"2 [2, 4, 5, 8]"` },
          { call: `Optional.of(new int[]{1, 3, 7}).map(a -> insertLast(a) + " " + Arrays.toString(a)).get()`, expected: `"0 [1, 3, 7]"` },
          { call: `Optional.of(new int[]{}).map(a -> insertLast(a) + " " + Arrays.toString(a)).get()`, expected: `"0 []"`, hidden: true },
          { call: `Optional.of(new int[]{6}).map(a -> insertLast(a) + " " + Arrays.toString(a)).get()`, expected: `"0 [6]"`, hidden: true },
          { call: `Optional.of(new int[]{2, 4, 4, 4}).map(a -> insertLast(a) + " " + Arrays.toString(a)).get()`, expected: `"0 [2, 4, 4, 4]"`, hidden: true },
          { call: `Optional.of(new int[]{3, 5, -2}).map(a -> insertLast(a) + " " + Arrays.toString(a)).get()`, expected: `"2 [-2, 3, 5]"`, hidden: true },
        ],
      },
    },
  ],
};
