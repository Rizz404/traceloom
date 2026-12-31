import type { LevelContent } from "../types";
import { varying } from "../vary";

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
    {
      ...base,
      id: "java-two-pointers-2-zeros-to-end",
      prompt: {
        id: `Tulis semua output program, satu baris per \`IO.println()\`.`,
        en: `Write everything the program prints, one line per \`IO.println()\`.`,
      },
      ...varying(
        [6, 1, 7],
        (int) => [int(1, 9), int(1, 9), int(1, 9)],
        ([p, q, r]) => {
          return {
            explanation: {
              id: `Loop pertama hanya menyalin nilai bukan nol ke depan: ${p}, ${q}, ${r}. Index 3 sampai 5 masih berisi nilai lama, yaitu 0, ${q}, ${r}. Loop kedua mulai dari \`write\` = 3 dan menimpa sisa itu dengan 0. Tanpa loop kedua, sisa nilai lama itu akan ikut tercetak.`,
              en: `The first loop only copies the values that are not zero to the front: ${p}, ${q}, ${r}. Indexes 3 to 5 still hold the old values 0, ${q}, ${r}. The second loop starts at \`write\` = 3 and overwrites that rest with 0. Without the second loop those old values would be printed too.`,
            },
            task: {
              type: "output",
              code: `void main() {
    int[] a = {0, ${p}, 0, 0, ${q}, ${r}};
    int write = 0;
    for (int read = 0; read < a.length; read++) {
        if (a[read] != 0) {
            a[write] = a[read];
            write++;
        }
    }
    for (int i = write; i < a.length; i++) {
        a[i] = 0;
    }
    IO.println(Arrays.toString(a));
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-two-pointers-2-swap-keep",
      prompt: {
        id: `Tulis semua output program, satu baris per \`IO.println()\`.`,
        en: `Write everything the program prints, one line per \`IO.println()\`.`,
      },
      ...varying(
        [7, 8, 15, 10],
        (int) => [int(1, 4) * 2 + 1, int(1, 4) * 2, int(5, 8) * 2 + 1, int(5, 8) * 2],
        ([p, q, r, s]) => {
          return {
            explanation: {
              id: `Karena ditukar, tidak ada nilai yang hilang atau jadi dobel. ${q} ditukar dengan ${p}, lalu ${s} ditukar dengan ${p} yang sekarang ada di index 1. Angka genap tetap berurutan ${q}, ${s}, tetapi urutan angka ganjil berubah menjadi ${r}, ${p}.`,
              en: `Because the values are swapped, none is lost or doubled. ${q} swaps with ${p}, then ${s} swaps with ${p}, which is now at index 1. The even numbers keep their order ${q}, ${s}, but the order of the odd numbers changes to ${r}, ${p}.`,
            },
            task: {
              type: "output",
              code: `void main() {
    int[] a = {${p}, ${q}, ${r}, ${s}};
    int write = 0;
    for (int read = 0; read < a.length; read++) {
        if (a[read] % 2 == 0) {
            int temp = a[write];
            a[write] = a[read];
            a[read] = temp;
            write++;
        }
    }
    IO.println(Arrays.toString(a));
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-two-pointers-2-records",
      prompt: {
        id: `Tulis semua output program, satu baris per \`IO.println()\`.`,
        en: `Write everything the program prints, one line per \`IO.println()\`.`,
      },
      ...varying(
        [8, 1, 3, 11, 14],
        (int) => [int(6, 8), int(1, 2), int(3, 5), int(9, 11), int(12, 14)],
        ([p, l, m, q, s]) => {
          return {
            explanation: {
              id: `Elemen dibandingkan dengan nilai terakhir yang disimpan, yaitu \`a[write - 1]\`, bukan dengan tetangga kirinya. ${m} lebih besar dari ${l}, tetapi tidak lebih besar dari ${p}, jadi dibuang. Yang disimpan ${p}, ${q}, ${s}, sehingga \`write\` = 3. Index 3 dan 4 tetap berisi nilai lama.`,
              en: `Each element is compared with the last kept value, \`a[write - 1]\`, not with its left neighbor. ${m} is larger than ${l} but not larger than ${p}, so it is dropped. The kept values are ${p}, ${q}, ${s}, so \`write\` = 3. Indexes 3 and 4 still hold old values.`,
            },
            task: {
              type: "output",
              code: `void main() {
    int[] a = {${p}, ${l}, ${m}, ${q}, ${s}};
    int write = 1;
    for (int read = 1; read < a.length; read++) {
        if (a[read] > a[write - 1]) {
            a[write] = a[read];
            write++;
        }
    }
    IO.println(write);
    IO.println(Arrays.toString(a));
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-two-pointers-2-two-copies",
      prompt: {
        id: `Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2].`,
        en: `Fill in the variables right after the given line has run. Write an array like [1, 2].`,
      },
      ...varying(
        [4, 2, 2],
        (int) => [int(1, 9), int(1, 5), int(1, 5)],
        ([p, gap, step]) => {
          const q = p + gap;
          const r = q + step;
          return {
            explanation: {
              id: `Sebuah nilai dibuang hanya kalau sama dengan elemen dua posisi sebelum \`write\`, artinya sudah ada dua salinan. Jadi ${p} ketiga dan ${r} ketiga tidak disimpan. ${q} dan dua ${r} pertama digeser ke depan, dan \`write\` berakhir di 5. Membandingkan dengan \`a[write - 1]\` akan membuang salinan kedua dari nilai yang datang sesudahnya.`,
              en: `A value is dropped only when it equals the element two places before \`write\`, which means two copies are already kept. So the third ${p} and the third ${r} are not kept. ${q} and the first two ${r} move forward, and \`write\` ends at 5. Comparing with \`a[write - 1]\` would drop the second copy of the values that come later.`,
            },
            task: {
              type: "trace",
              code: `void main() {
    int[] a = {${p}, ${p}, ${p}, ${q}, ${r}, ${r}, ${r}};
    int write = 0;
    for (int read = 0; read < a.length; read++) {
        if (write < 2 || a[read] != a[write - 2]) {
            a[write] = a[read];
            write++;
        }
    }
    IO.println(write);
}`,
              checkpoints: [
                  { line: 7, visit: 3, variables: ["read", "write", "a"] },
                  { line: 7, visit: 4, variables: ["read", "write", "a"] },
                  { line: 7, visit: 5, variables: ["read", "write", "a"] },
                ],
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-two-pointers-2-subsequence",
      prompt: {
        id: `Program ini memeriksa apakah huruf \`word\` muncul di \`text\` dengan urutan yang sama, tidak harus bersebelahan. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.`,
        en: `This program checks whether the letters of \`word\` appear in \`text\` in the same order, not necessarily next to each other. Fill in the variables right after the given line has run.`,
      },
      ...varying(
        [3, 3],
        (int) => [int(0, 15), int(1, 5)],
        ([start, gap]) => {
          const [x, y, z, f] = [0, 1, 2, 3].map((k) => "abcdefghkmnprstu"[(start + k * gap) % 16]);
          return {
            explanation: {
              id: `\`j\` maju di setiap putaran, sedangkan \`i\` hanya maju saat huruf yang ditunggu muncul. ${y} di index 0 dilewati karena yang ditunggu masih ${x}. ${x} cocok di index 1 dan ${y} di index 4. ${z} hanya ada sebelum ${y} itu, jadi \`i\` berhenti di 2 dan hasilnya false. Semua huruf ada, tetapi urutannya salah.`,
              en: `\`j\` moves every turn, while \`i\` moves only when the letter it waits for appears. The ${y} at index 0 is skipped because \`i\` still waits for ${x}. ${x} matches at index 1 and ${y} at index 4. ${z} only appears before that ${y}, so \`i\` stops at 2 and the result is false. All letters are there, but in the wrong order.`,
            },
            task: {
              type: "trace",
              code: `void main() {
    String word = "${x}${y}${z}";
    String text = "${y}${x}${f}${z}${y}${f}";
    int i = 0;
    for (int j = 0; j < text.length(); j++) {
        if (i < word.length() && text.charAt(j) == word.charAt(i)) {
            i++;
        }
    }
    IO.println(i == word.length());
}`,
              checkpoints: [
                  { line: 7, visit: 1, variables: ["i", "j"] },
                  { line: 7, visit: 2, variables: ["i", "j"] },
                  { line: 10, visit: 1, variables: ["i"] },
                ],
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-two-pointers-2-not-sorted",
      prompt: {
        id: `Pola membuang duplikat ini dirancang untuk array terurut, tetapi array di sini tidak terurut.`,
        en: `This pattern for removing duplicates is made for a sorted array, but the array here is not sorted.`,
      },
      code: `void main() {
    int[] a = {8, 8, 3, 8, 8};
    int slow = 0;
    for (int fast = 1; fast < a.length; fast++) {
        if (a[fast] != a[slow]) {
            slow++;
            a[slow] = a[fast];
        }
    }
    IO.println(slow + 1);
}`,
      choices: [
        {
          prompt: { id: `Output program`, en: `Program output` },
          options: [
            { id: `2`, en: `2` },
            { id: `3`, en: `3` },
            { id: `4`, en: `4` },
          ],
        },
        {
          prompt: { id: `Bagian hasil di depan array`, en: `The result part at the front of the array` },
          options: [
            { id: `[8, 3]`, en: `[8, 3]` },
            { id: `[8, 3, 8]`, en: `[8, 3, 8]` },
            { id: `[8, 8, 3]`, en: `[8, 8, 3]` },
          ],
        },
      ],
      explanation: {
        id: `Setiap elemen hanya dibandingkan dengan nilai terakhir yang disimpan. 8 kedua dan 8 terakhir dibuang karena sama dengan nilai itu. 8 di index 3 berbeda dari 3, jadi disimpan lagi. Hasilnya [8, 3, 8]. Pola ini hanya membuang nilai kembar yang bersebelahan.`,
        en: `Each element is only compared with the last kept value. The second 8 and the last 8 are dropped because they equal it. The 8 at index 3 differs from 3, so it is kept again. The result is [8, 3, 8]. The pattern only removes equal values that are next to each other.`,
      },
      task: { type: "choice", answers: [1, 1] },
    },
    {
      ...base,
      id: "java-two-pointers-2-write-first",
      prompt: {
        id: `Di program ini dua baris di dalam \`if\` tertukar: nilai ditulis sebelum \`slow\` maju.`,
        en: `In this program the two lines inside the \`if\` are swapped: the value is written before \`slow\` moves.`,
      },
      code: `void main() {
    int[] a = {2, 2, 6, 7};
    int slow = 0;
    for (int fast = 1; fast < a.length; fast++) {
        if (a[fast] != a[slow]) {
            a[slow] = a[fast];
            slow++;
        }
    }
    IO.println(slow + 1);
}`,
      choices: [
        {
          prompt: { id: `Tiga elemen pertama array setelah loop`, en: `The first three elements of the array after the loop` },
          options: [
            { id: `[2, 6, 7]`, en: `[2, 6, 7]` },
            { id: `[2, 2, 6]`, en: `[2, 2, 6]` },
            { id: `[6, 7, 6]`, en: `[6, 7, 6]` },
          ],
        },
        {
          prompt: { id: `Perbaikan yang benar`, en: `The correct fix` },
          options: [
            { id: `\`slow++\` sebelum menulis`, en: `\`slow++\` before writing` },
            { id: `\`fast\` mulai dari 0`, en: `\`fast\` starts at 0` },
            { id: `\`!=\` diganti \`==\``, en: `Change \`!=\` to \`==\`` },
          ],
        },
      ],
      explanation: {
        id: `\`slow\` menunjuk nilai unik terakhir, jadi menulis di \`a[slow]\` menimpanya. Saat 6 ditemukan, 2 di index 0 hilang. Saat 7 ditemukan, 7 ditulis di index 1. Isinya menjadi [6, 7, 6, 7]. Majukan \`slow\` dulu, baru tulis.`,
        en: `\`slow\` points at the last unique value, so writing to \`a[slow]\` overwrites it. When 6 is found, the 2 at index 0 is lost. When 7 is found, 7 is written at index 1. The content becomes [6, 7, 6, 7]. Move \`slow\` first, then write.`,
      },
      task: { type: "choice", answers: [2, 0] },
    },
    {
      ...base,
      id: "java-two-pointers-2-common-values",
      prompt: {
        id: `\`a\` dan \`b\` terurut menaik. Tulis \`commonValues(int[] a, int[] b)\` yang mengembalikan List baru berisi nilai yang ada di keduanya, urut menaik. Setiap elemen hanya boleh dipasangkan sekali: [2, 2] dan [2, 2, 2] menghasilkan [2, 2]. Kalau tidak ada yang sama atau salah satunya kosong, hasilnya List kosong. Pakai satu pointer untuk tiap array. \`check\` hanya untuk tes.`,
        en: `\`a\` and \`b\` are sorted in ascending order. Write \`commonValues(int[] a, int[] b)\`, which returns a new List with the values found in both, in ascending order. Each element may be matched only once: [2, 2] and [2, 2, 2] give [2, 2]. When nothing is shared or one of them is empty, the result is an empty List. Use one pointer for each array. \`check\` is only for the tests.`,
      },
      starter: `// Only for the tests: the result as text.
String check(int[] a, int[] b) {
    return commonValues(a, b).toString();
}

List<Integer> commonValues(int[] a, int[] b) {
    return new ArrayList<>();
}`,
      solution: `// Only for the tests: the result as text.
String check(int[] a, int[] b) {
    return commonValues(a, b).toString();
}

List<Integer> commonValues(int[] a, int[] b) {
    List<Integer> result = new ArrayList<>();
    int i = 0;
    int j = 0;
    while (i < a.length && j < b.length) {
        if (a[i] == b[j]) {
            result.add(a[i]);
            i++;
            j++;
        } else if (a[i] < b[j]) {
            i++;
        } else {
            j++;
        }
    }
    return result;
}`,
      explanation: {
        id: `Kedua pointer berjalan ke arah yang sama. Kalau kedua nilai sama, simpan lalu majukan keduanya. Kalau tidak, majukan pointer pada nilai yang lebih kecil, karena nilai itu tidak mungkin muncul lagi di sisa yang lain. Loop berhenti saat salah satu habis.`,
        en: `Both pointers walk in the same direction. When the two values are equal, keep one and move both. Otherwise move the pointer at the smaller value, because that value cannot appear in the rest of the other one. The loop stops when either one runs out.`,
      },
      task: {
        type: "code",
        tests: [
          { call: "check(new int[]{1, 3, 5, 7}, new int[]{3, 4, 7})", expected: "\"[3, 7]\"" },
          { call: "check(new int[]{1, 2, 2, 3}, new int[]{2, 2, 2})", expected: "\"[2, 2]\"" },
          { call: "check(new int[]{}, new int[]{1, 2})", expected: "\"[]\"", hidden: true },
          { call: "check(new int[]{4, 5}, new int[]{})", expected: "\"[]\"", hidden: true },
          { call: "check(new int[]{1, 2}, new int[]{3, 4})", expected: "\"[]\"", hidden: true },
          { call: "check(new int[]{8, 9}, new int[]{1, 9})", expected: "\"[9]\"", hidden: true },
          { call: "check(new int[]{-5, 0, 6}, new int[]{-5, 6, 10})", expected: "\"[-5, 6]\"", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-two-pointers-2-remove-skips",
      prompt: {
        id: `\`removeMatching(List<Integer> a, int target)\` harus membuang setiap elemen yang sama dengan \`target\` dari List \`a\` itu sendiri, dengan urutan sisanya tetap. Kalau tidak ada yang tersisa, hasilnya kosong. Kode ini melewatkan sebagian elemen. Perbaiki. \`check\` hanya untuk tes.`,
        en: `\`removeMatching(List<Integer> a, int target)\` must remove every element equal to \`target\` from the List \`a\` itself, keeping the order of the rest. When nothing remains, the result is empty. This code misses some elements. Fix it. \`check\` is only for the tests.`,
      },
      starter: `// Only for the tests: the list after the call.
String check(List<Integer> a, int target) {
    removeMatching(a, target);
    return a.toString();
}

void removeMatching(List<Integer> a, int target) {
    for (int i = 0; i < a.size(); i++) {
        if (a.get(i) == target) {
            a.remove(i);
        }
    }
}`,
      solution: `// Only for the tests: the list after the call.
String check(List<Integer> a, int target) {
    removeMatching(a, target);
    return a.toString();
}

void removeMatching(List<Integer> a, int target) {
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
}`,
      explanation: {
        id: `Menghapus di tengah loop menggeser elemen berikutnya ke posisi yang baru saja diperiksa, lalu loop melewatinya. Dua nilai \`target\` yang bersebelahan tidak terbuang semua. Dengan pointer \`read\` dan \`write\` tidak ada elemen yang bergeser saat dibaca, dan sisanya dipotong sekali di akhir.`,
        en: `Deleting inside the loop shifts the next element into the position that was just checked, and then the loop skips it. Two \`target\` values next to each other are not both removed. With \`read\` and \`write\` pointers nothing shifts while being read, and the rest is cut off once at the end.`,
      },
      task: {
        type: "code",
        tests: [
          { call: "check(new ArrayList<>(List.of(1, 3, 3, 2)), 3)", expected: "\"[1, 2]\"" },
          { call: "check(new ArrayList<>(List.of(4, 1, 4)), 4)", expected: "\"[1]\"" },
          { call: "check(new ArrayList<>(List.of(7, 7, 7)), 7)", expected: "\"[]\"", hidden: true },
          { call: "check(new ArrayList<>(), 1)", expected: "\"[]\"", hidden: true },
          { call: "check(new ArrayList<>(List.of(1, 2)), 9)", expected: "\"[1, 2]\"", hidden: true },
          { call: "check(new ArrayList<>(List.of(5, 5, 6, 5, 5)), 5)", expected: "\"[6]\"", hidden: true },
        ],
      },
    },
  ],
};
