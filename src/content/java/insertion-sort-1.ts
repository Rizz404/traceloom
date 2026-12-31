import type { LevelContent } from "../types";
import { varying } from "../vary";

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
    {
      ...base,
      id: "java-insertion-sort-1-landing",
      prompt: predict,
      ...varying(
        [55, 85, 4, 28],
        (int) => [int(40, 60), int(70, 90), int(1, 9), int(20, 30)],
        ([p, q, r, s]) => ({
          explanation: {
            id: `Yang dicetak adalah key dan index tempatnya mendarat, yaitu j + 1. ${q} tidak perlu pindah. ${r} lebih kecil dari semuanya, jadi j sampai -1 dan ia mendarat di index 0. ${s} melewati ${q} dan ${p}, tetapi berhenti di belakang ${r}.`,
            en: `Each line shows the key and the index where it lands, which is j + 1. ${q} does not need to move. ${r} is smaller than everything, so j reaches -1 and it lands at index 0. ${s} passes ${q} and ${p}, but stops behind ${r}.`,
          },
          task: {
            type: "output",
            code: `void main() {
    int[] a = {${p}, ${q}, ${r}, ${s}};
    for (int i = 1; i < a.length; i++) {
        int key = a[i];
        int j = i - 1;
        while (j >= 0 && a[j] > key) {
            a[j + 1] = a[j];
            j--;
        }
        a[j + 1] = key;
        IO.println(key + " " + (j + 1));
    }
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-insertion-sort-1-descending",
      prompt: predict,
      ...varying(
        [3, 7, 6],
        (int) => [int(1, 3), int(7, 9), int(4, 6)],
        ([low, high, mid]) => ({
          explanation: {
            id: `Kondisinya a[j] < key, jadi yang digeser adalah elemen yang lebih kecil. Hasilnya terurut menurun. Putaran pertama membawa ${high} ke depan, putaran kedua menyelipkan ${mid} di antara ${high} dan ${low}.`,
            en: `The condition is a[j] < key, so the smaller elements are shifted. The result is in descending order. The first round brings ${high} to the front, and the second slips ${mid} between ${high} and ${low}.`,
          },
          task: {
            type: "output",
            code: `void main() {
    int[] a = {${low}, ${high}, ${mid}};
    for (int i = 1; i < a.length; i++) {
        int key = a[i];
        int j = i - 1;
        while (j >= 0 && a[j] < key) {
            a[j + 1] = a[j];
            j--;
        }
        a[j + 1] = key;
        IO.println(Arrays.toString(a));
    }
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-insertion-sort-1-lost-key",
      prompt: predict,
      ...varying(
        [6, 8, 3],
        (int) => [int(4, 6), int(7, 9), int(1, 3)],
        ([x, y, z]) => ({
          explanation: {
            id: `Program ini tidak menyimpan key, ia terus membaca a[i]. Pergeseran pertama menimpa a[2] dengan ${y}, jadi ${z} hilang. Setelah itu ${x} dibandingkan dengan ${y}, bukan dengan ${z}, dan ${y} ditulis lagi di index 1.`,
            en: `This program does not save the key, it keeps reading a[i]. The first shift overwrites a[2] with ${y}, so ${z} is lost. After that ${x} is compared with ${y}, not with ${z}, and ${y} is written at index 1 again.`,
          },
          task: {
            type: "output",
            code: `void main() {
    int[] a = {${x}, ${y}, ${z}};
    for (int i = 1; i < a.length; i++) {
        int j = i - 1;
        while (j >= 0 && a[j] > a[i]) {
            a[j + 1] = a[j];
            j--;
        }
        a[j + 1] = a[i];
        IO.println(Arrays.toString(a));
    }
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-insertion-sort-1-comparisons",
      prompt: {
        id: "comparisons menghitung berapa kali sebuah elemen dibandingkan dengan key. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2, 3].",
        en: "comparisons counts how many times an element is compared with key. Fill in the variables right after the given line has run. Write an array like [1, 2, 3].",
      },
      explanation: {
        id: "Perbandingan yang menghentikan loop juga dihitung. Jadi setiap putaran minimal satu perbandingan, walau tidak ada yang digeser. Hanya key 5 yang butuh dua. Pada input yang hampir terurut, jumlahnya dekat dengan n.",
        en: "The comparison that stops the loop counts too. So every round makes at least one comparison, even when nothing shifts. Only the key 5 needs two. On almost sorted input the total stays close to n.",
      },
      task: {
        type: "trace",
        code: `void main() {
    int[] a = {1, 4, 6, 5, 8};
    int comparisons = 0;
    for (int i = 1; i < a.length; i++) {
        int key = a[i];
        int j = i - 1;
        while (j >= 0) {
            comparisons++;
            if (a[j] <= key) break;
            a[j + 1] = a[j];
            j--;
        }
        a[j + 1] = key;
    }
}`,
        checkpoints: [
          { line: 13, visit: 1, variables: ["j", "comparisons"] },
          { line: 13, visit: 3, variables: ["a", "j", "comparisons"] },
          { line: 13, visit: 4, variables: ["j", "comparisons"] },
        ],
      },
    },
    {
      ...base,
      id: "java-insertion-sort-1-swap-version",
      prompt: {
        id: "Versi ini tidak memakai key. Elemen baru ditukar dengan tetangga kirinya sampai pas. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2, 3].",
        en: "This version has no key. The new element is swapped with its left neighbour until it fits. Fill in the variables right after the given line has run. Write an array like [1, 2, 3].",
      },
      ...varying(
        [4, 7, 1],
        (int) => [int(4, 6), int(7, 9), int(1, 3)],
        ([x, y, z]) => ({
          explanation: {
            id: `Pada i = 1 tidak ada penukaran karena ${x} < ${y}. Pada i = 2, angka ${z} berjalan ke kiri, satu penukaran per langkah. Tidak seperti pergeseran dengan key, setiap kali satu penukaran selesai, tidak ada nilai kembar di array.`,
            en: `At i = 1 nothing is swapped because ${x} < ${y}. At i = 2, ${z} walks to the left, one swap per step. Unlike shifting with a key, the array holds no doubled value each time a swap is done.`,
          },
          task: {
            type: "trace",
            code: `void main() {
    int[] a = {${x}, ${y}, ${z}};
    for (int i = 1; i < a.length; i++) {
        int j = i;
        while (j > 0 && a[j - 1] > a[j]) {
            int temp = a[j];
            a[j] = a[j - 1];
            a[j - 1] = temp;
            j--;
        }
    }
}`,
            checkpoints: [
              { line: 9, visit: 1, variables: ["j", "a"] },
              { line: 9, visit: 2, variables: ["j", "a"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-insertion-sort-1-stable-ties",
      prompt: {
        id: "Data masuk berurutan: Iwan 60, Joko 40, Kiki 60, Lina 40. Insertion sort mengurutkannya menaik berdasarkan nilai, dan nama ikut pindah bersama nilainya. Jawab untuk dua kondisi while.",
        en: "The records arrive in this order: Iwan 60, Joko 40, Kiki 60, Lina 40. Insertion sort orders them ascending by score, and each name moves with its score. Answer for both while conditions.",
      },
      choices: [
        {
          prompt: { id: "Digeser jika nilainya > key", en: "Shift when the score is > key" },
          options: [
            { id: "Joko, Lina, Kiki, Iwan", en: "Joko, Lina, Kiki, Iwan" },
            { id: "Lina, Joko, Kiki, Iwan", en: "Lina, Joko, Kiki, Iwan" },
            { id: "Joko, Lina, Iwan, Kiki", en: "Joko, Lina, Iwan, Kiki" },
          ],
        },
        {
          prompt: { id: "Digeser jika nilainya >= key", en: "Shift when the score is >= key" },
          options: [
            { id: "Lina, Joko, Iwan, Kiki", en: "Lina, Joko, Iwan, Kiki" },
            { id: "Lina, Joko, Kiki, Iwan", en: "Lina, Joko, Kiki, Iwan" },
            { id: "Joko, Lina, Iwan, Kiki", en: "Joko, Lina, Iwan, Kiki" },
          ],
        },
      ],
      explanation: {
        id: "Dengan >, nilai yang sama tidak saling melewati, jadi urutan asli terjaga (stable). Dengan >=, setiap data baru melompati semua yang nilainya sama, sehingga urutan di antara nilai sama terbalik.",
        en: "With >, equal scores do not pass each other, so the original order is kept (stable). With >=, every new record jumps over all equal ones, so the order among equal scores is reversed.",
      },
      task: { type: "choice", answers: [2, 1] },
    },
    {
      ...base,
      id: "java-insertion-sort-1-shift-count",
      prompt: {
        id: "Insertion sort menaik dijalankan pada tiap array. Bandingkan banyaknya pergeseran.",
        en: "An ascending insertion sort runs on each array. Compare the number of shifts.",
      },
      choices: [
        {
          prompt: { id: "Pergeseran paling banyak", en: "Most shifts" },
          options: [
            { id: "{8, 3, 4, 5, 6, 7}", en: "{8, 3, 4, 5, 6, 7}" },
            { id: "{7, 8, 3, 4, 5, 6}", en: "{7, 8, 3, 4, 5, 6}" },
            { id: "{5, 4, 3, 6, 7, 8}", en: "{5, 4, 3, 6, 7, 8}" },
          ],
        },
        {
          prompt: { id: "Pergeseran paling sedikit", en: "Fewest shifts" },
          options: [
            { id: "{3, 4, 5, 6, 8, 7}", en: "{3, 4, 5, 6, 8, 7}" },
            { id: "{4, 3, 6, 5, 8, 7}", en: "{4, 3, 6, 5, 8, 7}" },
            { id: "{5, 4, 3, 6, 7, 8}", en: "{5, 4, 3, 6, 7, 8}" },
          ],
        },
      ],
      explanation: {
        id: "Satu pergeseran terjadi untuk tiap pasangan yang urutannya terbalik. {7, 8, 3, 4, 5, 6} punya 8 pasangan, lebih banyak dari 5 pada array yang diawali 8. Array dengan satu pasangan terbalik hanya butuh 1 pergeseran.",
        en: "There is one shift for every pair that is in the wrong order. {7, 8, 3, 4, 5, 6} has 8 such pairs, more than the 5 of the array that starts with 8. An array with one wrong pair needs only 1 shift.",
      },
      task: { type: "choice", answers: [1, 0] },
    },
    {
      ...base,
      id: "java-insertion-sort-1-sort-and-count",
      prompt: {
        id: "Tulis insertionSort(values) yang mengurutkan array itu menaik di tempat dengan insertion sort, lalu mengembalikan total pergeseran elemen. Elemen yang sama dengan key tidak digeser. Untuk array kosong, kembalikan 0.",
        en: "Write insertionSort(values), which sorts the array itself in ascending order with insertion sort and returns the total number of element shifts. Elements equal to key are not shifted. For an empty array, return 0.",
      },
      starter: `int insertionSort(int[] values) {
    return 0;
}`,
      solution: `int insertionSort(int[] values) {
    int shifts = 0;
    for (int i = 1; i < values.length; i++) {
        int key = values[i];
        int j = i - 1;
        while (j >= 0 && values[j] > key) {
            values[j + 1] = values[j];
            j--;
            shifts++;
        }
        values[j + 1] = key;
    }
    return shifts;
}`,
      explanation: {
        id: "Buat shifts di luar loop luar supaya tidak kembali ke 0 setiap putaran. Naikkan hanya di dalam while, karena di sanalah sebuah elemen digeser.",
        en: "Create shifts outside the outer loop so it does not go back to 0 every round. Raise it only inside the while loop, because that is where an element is shifted.",
      },
      task: {
        type: "code",
        tests: [
          { call: `Optional.of(new int[]{8, 1, 6}).map(a -> insertionSort(a) + " " + Arrays.toString(a)).get()`, expected: `"2 [1, 6, 8]"` },
          { call: `Optional.of(new int[]{3, 6, 9}).map(a -> insertionSort(a) + " " + Arrays.toString(a)).get()`, expected: `"0 [3, 6, 9]"` },
          { call: `Optional.of(new int[]{}).map(a -> insertionSort(a) + " " + Arrays.toString(a)).get()`, expected: `"0 []"`, hidden: true },
          { call: `Optional.of(new int[]{8, 6, 4, 2}).map(a -> insertionSort(a) + " " + Arrays.toString(a)).get()`, expected: `"6 [2, 4, 6, 8]"`, hidden: true },
          { call: `Optional.of(new int[]{5, 3, 5, 3}).map(a -> insertionSort(a) + " " + Arrays.toString(a)).get()`, expected: `"3 [3, 3, 5, 5]"`, hidden: true },
          { call: `Optional.of(new int[]{0, -5}).map(a -> insertionSort(a) + " " + Arrays.toString(a)).get()`, expected: `"1 [-5, 0]"`, hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-insertion-sort-1-fix-first",
      prompt: {
        id: "insertionSort(values) harus mengurutkan array itu menaik di tempat lalu mengembalikannya. Array boleh kosong, berisi duplikat, atau angka negatif. Kode ini kadang salah. Perbaiki.",
        en: "insertionSort(values) must sort the array itself in ascending order and return it. The array may be empty or contain duplicates or negative numbers. This code is sometimes wrong. Fix it.",
      },
      starter: `int[] insertionSort(int[] values) {
    for (int i = 1; i < values.length; i++) {
        int key = values[i];
        int j = i - 1;
        while (j > 0 && values[j] > key) {
            values[j + 1] = values[j];
            j--;
        }
        values[j + 1] = key;
    }
    return values;
}`,
      solution: `int[] insertionSort(int[] values) {
    for (int i = 1; i < values.length; i++) {
        int key = values[i];
        int j = i - 1;
        while (j >= 0 && values[j] > key) {
            values[j + 1] = values[j];
            j--;
        }
        values[j + 1] = key;
    }
    return values;
}`,
      explanation: {
        id: "Dengan j > 0, elemen di index 0 tidak pernah dibandingkan. Key yang lebih kecil darinya berhenti di index 1. Kondisi yang benar adalah j >= 0.",
        en: "With j > 0, the element at index 0 is never compared. A key smaller than it stops at index 1. The right condition is j >= 0.",
      },
      task: {
        type: "code",
        tests: [
          { call: "insertionSort(new int[]{5, 2, 3})", expected: "new int[]{2, 3, 5}" },
          { call: "insertionSort(new int[]{1, 8, 4})", expected: "new int[]{1, 4, 8}" },
          { call: "insertionSort(new int[]{})", expected: "new int[]{}", hidden: true },
          { call: "insertionSort(new int[]{7, 2})", expected: "new int[]{2, 7}", hidden: true },
          { call: "insertionSort(new int[]{0, -3, 0, -9})", expected: "new int[]{-9, -3, 0, 0}", hidden: true },
        ],
      },
    },
  ],
};
