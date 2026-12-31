import type { LevelContent } from "../types";

const base = { version: 1, level: "two-pointers-2" };
const predict = {
  id: "Tulis semua output program, satu baris per `IO.println()`.",
  en: "Write everything the program prints, one line per `IO.println()`.",
};

const check = `// Only for the tests: the length and the first elements.
String check(int[] values) {
    int length = removeDuplicates(values);
    return length + " " + Arrays.toString(Arrays.copyOf(values, length));
}
`;

export const twoPointers2: LevelContent = {
  lesson: {
    level: "two-pointers-2",
    sections: [
      {
        title: { id: "Pembaca dan penulis", en: "A reader and a writer" },
        body: {
          id: "Bayangkan dua orang merapikan rak buku. Orang pertama memeriksa setiap buku dari kiri ke kanan. Orang kedua berdiri di slot kosong berikutnya dan hanya menerima buku yang mau disimpan.\n\nKeduanya berjalan ke arah yang sama. Di kode, mereka menjadi dua index. `read` memeriksa setiap elemen. `write` menunjuk tempat untuk elemen berikutnya yang disimpan.\n\nDengan cara ini kamu bisa menyaring array di tempat, tanpa membuat array baru.",
          en: "Picture two people tidying a bookshelf. The first checks every book from left to right. The second stands at the next free slot and only takes books that are worth keeping.\n\nBoth walk in the same direction. In code, they become two indexes. `read` checks every element. `write` points at the place for the next element you keep.\n\nThis way you can filter an array in place, without building a new one.",
        },
      },
      {
        title: { id: "Contoh trace: menyaring di tempat", en: "Worked trace: filtering in place" },
        body: {
          id: "Program ini menyimpan angka genap. Pada `read = 0`, 7 ganjil, jadi `write` tetap 0. Pada `read = 1`, 2 genap, ditulis ke index 0, dan `write` menjadi 1.\n\nPada `read = 2`, 9 ganjil. Pada `read = 3`, 8 genap dan ditulis ke index 1, sehingga `write` menjadi 2.\n\nPanjang array di Java tetap. Baris 10 mencetak `[2, 8, 9, 8]`: dua elemen pertama adalah hasilnya, sisanya nilai lama. Baris 11, `Arrays.copyOf(a, write)`, menyalin hanya bagian hasil, sehingga baris 11 mencetak `[2, 8]`.",
          en: "This program keeps the even numbers. At `read = 0`, 7 is odd, so `write` stays 0. At `read = 1`, 2 is even, is written to index 0, and `write` becomes 1.\n\nAt `read = 2`, 9 is odd. At `read = 3`, 8 is even and is written to index 1, so `write` becomes 2.\n\nThe length of a Java array is fixed. Line 10 prints `[2, 8, 9, 8]`: the first two elements are the result, the rest are old values. Line 11, `Arrays.copyOf(a, write)`, copies only the result part, so line 11 prints `[2, 8]`.",
        },
        code: `void main() {
    int[] a = {7, 2, 9, 8};
    int write = 0;
    for (int read = 0; read < a.length; read++) {
        if (a[read] % 2 == 0) {
            a[write] = a[read];
            write++;
        }
    }
    IO.println(Arrays.toString(a));
    IO.println(Arrays.toString(Arrays.copyOf(a, write)));
}`,
      },
      {
        title: { id: "Duplikat di array terurut", en: "Duplicates in a sorted array" },
        body: {
          id: "Di array terurut, nilai yang sama selalu bersebelahan. Jadi kita cukup membandingkan elemen yang dibaca dengan nilai unik terakhir.\n\nPointer `slow` menunjuk nilai unik terakhir, dan `fast` mencari nilai yang berbeda. Kalau ketemu, `slow` maju satu lalu nilai itu ditulis di sana. Hasil program ini `3`.",
          en: "In a sorted array, equal values are always next to each other. So we only compare the element being read with the last unique value.\n\nThe pointer `slow` points at the last unique value, and `fast` looks for a different one. When it finds one, `slow` moves one step and the value is written there. This program prints `3`.",
        },
        code: `void main() {
    int[] a = {2, 2, 5, 9, 9};
    int slow = 0;
    for (int fast = 1; fast < a.length; fast++) {
        if (a[fast] != a[slow]) {
            slow++;
            a[slow] = a[fast];
        }
    }
    IO.println(slow + 1);
}`,
      },
      {
        title: { id: "Kenapa aman dan cepat", en: "Why it is safe and fast" },
        body: {
          id: "`write` tidak pernah mendahului `read`, jadi elemen yang belum dibaca tidak tertimpa. Setiap elemen dibaca sekali, sehingga waktunya O(n) dan memori tambahannya O(1).\n\nBandingkan dengan memanggil `remove(i)` pada `ArrayList` untuk setiap elemen yang dibuang. Setiap `remove(i)` menggeser sisa list, sehingga totalnya bisa O(n²).",
          en: "`write` never gets ahead of `read`, so an element that has not been read is never overwritten. Every element is read once, so the time is O(n) and the extra memory is O(1).\n\nCompare that with calling `remove(i)` on an `ArrayList` for every element you remove. Each `remove(i)` shifts the rest of the list, so the total can be O(n²).",
        },
      },
      {
        title: { id: "Kesalahan umum dan ringkasan", en: "Common mistakes and summary" },
        body: {
          id: "Jangan lupa bahwa panjang array tidak pernah berubah. Cek array kosong sebelum memakai pola `slow`, karena `slow + 1` akan memberi 1. Dan tentukan arti setiap pointer sebelum menulis loop.\n\nSaat menelusuri, buat tabel dengan kolom `read`, `write`, dan isi array. Tambah satu baris untuk setiap putaran, termasuk putaran yang tidak menyimpan apa pun. Di akhir, hanya bagian sebelum `write` yang merupakan hasil. Pada pola `slow`, bagian hasil berakhir di index `slow` itu sendiri, jadi panjangnya satu lebih besar.",
          en: "Do not forget that the length of an array never changes. Check for an empty array before using the `slow` pattern, because `slow + 1` would give 1. And decide what each pointer means before you write the loop.\n\nWhen you trace, make a table with columns for `read`, `write` and the array. Add one row for every round, including rounds that keep nothing. At the end, only the part before `write` is the result. In the `slow` pattern, the result ends at index `slow` itself, so its length is one larger.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "java-two-pointers-2-leftover",
      prompt: predict,
      explanation: {
        id: "`write` hanya maju saat elemen disimpan, jadi ia berhenti di 2. Program menimpa bagian depan dengan 4 dan 6, tetapi panjang array tetap 4. Sisa lama di index 2 dan 3 masih ada.",
        en: "`write` only moves when an element is kept, so it ends at 2. The program overwrites the front with 4 and 6, but the length of the array stays 4. The old values at indexes 2 and 3 are still there.",
      },
      task: {
        type: "output",
        code: `void main() {
    int[] a = {0, 4, 0, 6};
    int write = 0;
    for (int read = 0; read < a.length; read++) {
        if (a[read] != 0) {
            a[write] = a[read];
            write++;
        }
    }
    IO.println(write);
    IO.println(Arrays.toString(a));
}`,
      },
    },
    {
      ...base,
      id: "java-two-pointers-2-unique-trace",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2, 3].",
        en: "Fill in the variables right after the given line has run. Write an array like [1, 2, 3].",
      },
      explanation: {
        id: "`slow` menunjuk nilai unik terakhir, `fast` mencari nilai baru. Saat `fast` menemukan nilai berbeda, `slow` maju dulu, baru nilai itu ditulis. Banyaknya nilai unik adalah `slow + 1`.",
        en: "`slow` points at the last unique value, `fast` looks for a new one. When `fast` finds a different value, `slow` moves first and then the value is written. The number of unique values is `slow + 1`.",
      },
      task: {
        type: "trace",
        code: `void main() {
    int[] a = {2, 2, 3, 5, 5};
    int slow = 0;
    for (int fast = 1; fast < a.length; fast++) {
        if (a[fast] != a[slow]) {
            slow++;
            a[slow] = a[fast];
        }
    }
    IO.println(slow + 1);
}`,
        checkpoints: [
          { line: 7, visit: 1, variables: ["fast", "slow", "a"] },
          { line: 7, visit: 2, variables: ["fast", "slow", "a"] },
          { line: 10, visit: 1, variables: ["slow"] },
        ],
      },
    },
    {
      ...base,
      id: "java-two-pointers-2-invariant",
      prompt: {
        id: "Loop ini menyimpan angka positif di bagian depan array `a`. Pernyataan mana yang selalu benar di awal setiap putaran, untuk array apa pun?",
        en: "This loop keeps the positive numbers at the front of the array `a`. Which statement is always true at the start of every round, for any array?",
      },
      code: `void main() {
    int[] a = {-1, 3, 0, 5};
    int write = 0;
    for (int read = 0; read < a.length; read++) {
        if (a[read] > 0) {
            a[write] = a[read];
            write++;
        }
    }
}`,
      choices: [
        {
          prompt: { id: "Pernyataan", en: "Statement" },
          options: [
            { id: "`write == read`", en: "`write == read`" },
            { id: "`write > read`", en: "`write > read`" },
            { id: "`write + read == a.length`", en: "`write + read == a.length`" },
            { id: "`write <= read`", en: "`write <= read`" },
          ],
        },
      ],
      explanation: {
        id: "`read` maju setiap putaran, sedangkan `write` maju paling banyak sekali per putaran. Jadi `write` tidak pernah mendahului `read`. Karena itu menimpa `a[write]` tidak menghilangkan elemen yang belum dibaca.",
        en: "`read` moves every round, while `write` moves at most once per round. So `write` never gets ahead of `read`. That is why overwriting `a[write]` never loses an element that has not been read.",
      },
      task: { type: "choice", answers: [3] },
    },
    {
      ...base,
      id: "java-two-pointers-2-count",
      prompt: {
        id: "Hitung hanya pemanggilan `IO.println()` saat `work(n)` dipanggil sekali: satu per elemen yang dibaca dan satu per elemen yang disimpan. Berapa jumlahnya untuk n = 9, apa rumusnya, dan bagaimana pertumbuhannya?",
        en: "Count only the `IO.println()` calls when `work(n)` is called once: one per element read and one per element kept. How many are there for n = 9, what is the formula, and how does it grow?",
      },
      explanation: {
        id: "Setiap elemen dibaca sekali, jadi ada n output. Nilai `i % 2` bergantian 0 dan 1, sehingga floor(n / 2) elemen disimpan. Totalnya n + floor(n / 2), tetap linear walaupun ada dua pointer.",
        en: "Every element is read once, so there are n lines of output. The values `i % 2` alternate between 0 and 1, so floor(n / 2) elements are kept. The total is n + floor(n / 2), still linear even with two pointers.",
      },
      task: {
        type: "complexity",
        code: `void work(int n) {
    int[] a = new int[n];
    for (int i = 0; i < n; i++) {
        a[i] = i % 2;
    }
    int write = 0;
    for (int read = 0; read < a.length; read++) {
        IO.println("read " + read);
        if (a[read] != 0) {
            IO.println("keep " + write);
            a[write] = a[read];
            write++;
        }
    }
}`,
        call: "work(n)",
        n: 9,
        formula: "n+floor(n/2)",
        growth: "linear",
      },
    },
    {
      ...base,
      id: "java-two-pointers-2-shrink",
      prompt: predict,
      explanation: {
        id: "Elemen selain 5 dipindah ke depan, lalu loop `while` membuang sisa di ujung. Parameter `a` menerima salinan reference, jadi `a`, `nums`, dan `same` menunjuk `ArrayList` yang sama. Perubahannya terlihat lewat `same`.",
        en: "The elements other than 5 move to the front, then the `while` loop removes the rest at the end. The parameter `a` receives a copy of the reference, so `a`, `nums` and `same` point to the same `ArrayList`. The change is visible through `same`.",
      },
      task: {
        type: "output",
        code: `int removeValue(List<Integer> a, int target) {
    int write = 0;
    for (int read = 0; read < a.size(); read++) {
        if (a.get(read) != target) {
            a.set(write, a.get(read));
            write++;
        }
    }
    while (a.size() > write) {
        a.remove(a.size() - 1);
    }
    return write;
}

void main() {
    List<Integer> nums = new ArrayList<>(List.of(5, 2, 5, 7, 5));
    List<Integer> same = nums;
    IO.println(removeValue(nums, 5));
    IO.println(same);
}`,
      },
    },
    {
      ...base,
      id: "java-two-pointers-2-dedupe",
      prompt: {
        id: "`values` terurut menaik. Tulis `removeDuplicates(int[] values)` yang menaruh setiap nilai unik, dengan urutan tetap, di bagian depan array itu sendiri, lalu mengembalikan banyaknya nilai unik. Isi setelah bagian itu bebas. Array kosong menghasilkan 0. Waktunya harus O(n). `check` hanya untuk tes.",
        en: "`values` is sorted in ascending order. Write `removeDuplicates(int[] values)`, which puts every unique value, in the same order, at the front of the array itself, then returns how many unique values there are. What comes after that part does not matter. An empty array gives 0. It must run in O(n) time. `check` is only for the tests.",
      },
      starter: `${check}
int removeDuplicates(int[] values) {
    return 0;
}`,
      solution: `${check}
int removeDuplicates(int[] values) {
    if (values.length == 0) {
        return 0;
    }
    int slow = 0;
    for (int fast = 1; fast < values.length; fast++) {
        if (values[fast] != values[slow]) {
            slow++;
            values[slow] = values[fast];
        }
    }
    return slow + 1;
}`,
      explanation: {
        id: "Karena terurut, nilai kembar selalu bersebelahan, jadi cukup membandingkan dengan nilai unik terakhir. Menggeser seluruh sisa array untuk setiap duplikat bisa menjadi O(n²).",
        en: "Because the array is sorted, equal values are next to each other, so comparing with the last unique value is enough. Shifting the whole rest of the array for every duplicate can become O(n²).",
      },
      task: {
        type: "code",
        tests: [
          { call: "check(new int[]{1, 1, 2})", expected: '"2 [1, 2]"' },
          { call: "check(new int[]{1, 2, 3})", expected: '"3 [1, 2, 3]"' },
          { call: "check(new int[]{})", expected: '"0 []"', hidden: true },
          { call: "check(new int[]{4})", expected: '"1 [4]"', hidden: true },
          { call: "check(new int[]{-3, -3, -3, 0, 0})", expected: '"2 [-3, 0]"', hidden: true },
          { call: "removeDuplicates(new int[8000])", expected: "1", hidden: true },
          { call: "removeDuplicates(IntStream.range(0, 8000).toArray())", expected: "8000", hidden: true },
        ],
      },
    },
  ],
};
