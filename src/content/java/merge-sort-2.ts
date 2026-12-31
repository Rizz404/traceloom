import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "merge-sort-2" };
const options = (...texts: string[]) => texts.map((text) => ({ id: text, en: text }));
const merge = `int[] merge(int[] a, int[] b) {
    int[] out = new int[a.length + b.length];
    int i = 0;
    int j = 0;
    while (i < a.length && j < b.length) {
        if (a[i] <= b[j]) {
            out[i + j] = a[i];
            i++;
        } else {
            out[i + j] = b[j];
            j++;
        }
    }
    while (i < a.length) {
        out[i + j] = a[i];
        i++;
    }
    while (j < b.length) {
        out[i + j] = b[j];
        j++;
    }
    return out;
}`;

export const mergeSort2: LevelContent = {
  lesson: {
    level: "merge-sort-2",
    sections: [
      {
        title: { id: "Bagi dulu, baru gabung", en: "Split first, merge after" },
        body: {
          id: `Mengurutkan 100 kertas ujian sendirian itu melelahkan. Lebih mudah membaginya menjadi dua tumpukan, mengurutkan tiap tumpukan, lalu menggabungkannya. Tumpukan itu juga bisa kamu bagi lagi, sampai tiap tumpukan hanya satu kertas.

Satu kertas sudah pasti terurut. Dari sini kamu hanya perlu merge, yang sudah kamu pelajari.

Ini disebut merge sort: bagi array menjadi dua, urutkan kedua bagian dengan cara yang sama, lalu gabungkan.`,
          en: `Sorting 100 exam papers alone is tiring. It is easier to split them into two piles, sort each pile, then merge them. You can split those piles again, until each pile holds just one paper.

One paper is surely sorted. From there you only need the merge you already learned.

This is called merge sort: split the array in two, sort both parts the same way, then merge them.`,
        },
      },
      {
        title: { id: "Method yang memanggil dirinya", en: "A method that calls itself" },
        body: {
          id: `\`mergeSort\` memanggil dirinya sendiri. Ini disebut rekursi. Caranya sama dengan call stack yang kamu kenal: tiap pemanggilan punya variabel sendiri, dan pemanggil menunggu sampai yang dipanggil mengembalikan nilai.

Rekursi butuh base case, yaitu titik berhenti. Di sini: array dengan 0 atau 1 elemen langsung dikembalikan. Tanpa itu, pemanggilan terus bertambah sampai terjadi \`StackOverflowError\`.

\`Arrays.copyOfRange(items, from, to)\` menyalin elemen dari index \`from\` sampai sebelum \`to\`. \`merge\` sama dengan level sebelumnya, hanya \`k\` diganti \`i + j\`. Baris 31 mencetak setiap kali dua bagian digabung. Outputnya \`[2, 6]\`, lalu \`[3, 5]\`, lalu \`[2, 3, 5, 6]\`.`,
          en: `\`mergeSort\` calls itself. This is called recursion. It works with the call stack you already know: each call has its own variables, and the caller waits until the called one returns.

Recursion needs a base case, a point to stop. Here: an array with 0 or 1 element is returned as it is. Without it, the calls keep piling up until a \`StackOverflowError\` happens.

\`Arrays.copyOfRange(items, from, to)\` copies the elements from index \`from\` up to, not including, \`to\`. \`merge\` is the same as in the last level, only with \`i + j\` in place of \`k\`. Line 31 prints every time two parts are joined. The output is \`[2, 6]\`, then \`[3, 5]\`, then \`[2, 3, 5, 6]\`.`,
        },
        code: `${merge}

int[] mergeSort(int[] items) {
    if (items.length <= 1) return items;
    int mid = items.length / 2;
    int[] left = mergeSort(Arrays.copyOfRange(items, 0, mid));
    int[] right = mergeSort(Arrays.copyOfRange(items, mid, items.length));
    int[] result = merge(left, right);
    IO.println(Arrays.toString(result));
    return result;
}

void main() {
    mergeSort(new int[]{6, 2, 5, 3});
}`,
      },
      {
        title: { id: "Urutan yang terjadi", en: "The order things happen" },
        body: {
          id: `Untuk \`[6, 2, 5, 3]\`, sisi kiri \`[6, 2]\` diselesaikan penuh dulu: dipecah menjadi \`[6]\` dan \`[2]\`, lalu digabung menjadi \`[2, 6]\`. Baru sisi kanan \`[5, 3]\` menjadi \`[3, 5]\`. Terakhir keduanya digabung.

Pembagian tidak mengubah urutan apa pun. Semua pengurutan terjadi saat merge, dalam perjalanan kembali.`,
          en: `For \`[6, 2, 5, 3]\`, the left side \`[6, 2]\` is finished completely first: split into \`[6]\` and \`[2]\`, then merged into \`[2, 6]\`. Only then the right side \`[5, 3]\` becomes \`[3, 5]\`. Last, the two are merged.

Splitting does not reorder anything. All the sorting happens in the merges, on the way back.`,
        },
      },
      {
        title: { id: "Biaya dan ringkasan", en: "Cost and summary" },
        body: {
          id: `Array dibagi dua sampai berukuran 1, jadi ada sekitar \`log n\` level. Setiap level menyalin dan menggabung total sekitar \`n\` elemen. Dengan merge dua penunjuk, waktunya \`O(n log n)\` untuk best, average, dan worst case. Memori tambahannya \`O(n)\`.

Kesalahan umum: base case hanya \`items.length == 1\`, sehingga array kosong tidak berhenti, lupa \`return\` hasil, dan lupa mengurutkan salah satu setengah.`,
          en: `The array is halved until size 1, so there are about \`log n\` levels. Each level copies and merges about \`n\` elements in total. With the two-pointer merge, the time is \`O(n log n)\` for the best, average and worst case. The extra memory is \`O(n)\`.

Common mistakes: a base case of only \`items.length == 1\`, so an empty array never stops, forgetting to \`return\` the result, and forgetting to sort one of the halves.`,
        },
      },
      {
        title: { id: "Cara menelusuri rekursi", en: "How to trace recursion" },
        body: {
          id: `Jangan mencoba mengingat semua pemanggilan sekaligus. Gambar sebagai pohon: tulis array di atas, lalu dua setengahnya di bawah, sampai tinggal satu elemen. Setelah itu naik lagi dan tulis hasil merge di setiap titik. Kerjakan cabang kiri sampai selesai sebelum pindah ke kanan, sama seperti yang dilakukan program.`,
          en: `Do not try to remember all the calls at once. Draw them as a tree: write the array at the top, then its two halves below, until one element is left. Then climb back up and write the merge result at every node. Finish the left branch before moving to the right one, just like the program does.`,
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "java-merge-sort-2-split-order",
      prompt: {
        id: "Arrays.copyOfRange(items, from, to) menyalin elemen dari index from sampai sebelum to. Tulis semua output program, satu baris per IO.println().",
        en: "Arrays.copyOfRange(items, from, to) copies the elements from index from up to, not including, to. Write everything the program prints, one line per IO.println().",
      },
      explanation: {
        id: "Setiap pemanggilan mencetak bagiannya dulu, lalu menyelesaikan seluruh sisi kiri sebelum mulai sisi kanan. Jadi 7 dan 3 dicetak sebelum [9, 4]. Kesalahan umum adalah mencetak level demi level.",
        en: "Each call prints its own part first, then finishes the whole left side before starting the right side. So 7 and 3 are printed before [9, 4]. A common mistake is to print level by level.",
      },
      task: {
        type: "output",
        code: `void split(int[] items) {
    IO.println(Arrays.toString(items));
    if (items.length <= 1) return;
    int mid = items.length / 2;
    split(Arrays.copyOfRange(items, 0, mid));
    split(Arrays.copyOfRange(items, mid, items.length));
}

void main() {
    split(new int[]{7, 3, 9, 4});
}`,
      },
    },
    {
      ...base,
      id: "java-merge-sort-2-halves",
      prompt: {
        id: "Merge sort membagi {8, 4, 6, 2, 9} dengan mid = items.length / 2. Bagian kiri adalah index 0 sampai sebelum mid, sisanya bagian kanan. Jawab kedua pertanyaan.",
        en: "Merge sort splits {8, 4, 6, 2, 9} with mid = items.length / 2. The left part is index 0 up to, not including, mid, and the rest is the right part. Answer both questions.",
      },
      choices: [
        {
          prompt: { id: "Dua bagian pertama", en: "The first two parts" },
          options: options("[8, 4, 6] | [2, 9]", "[8, 4] | [6, 2, 9]", "[2, 4] | [6, 8, 9]"),
        },
        {
          prompt: { id: "Dua array yang digabung pada merge terakhir", en: "The two arrays joined by the last merge" },
          options: options("[4, 8] | [2, 6, 9]", "[8, 4] | [6, 2, 9]", "[2, 4] | [6, 8, 9]"),
        },
      ],
      explanation: {
        id: "mid = 5 / 2 = 2, karena pembagian int membuang pecahan. Jadi kiri berisi 2 elemen dan kanan 3 elemen. Sebelum merge terakhir, masing-masing bagian sudah diurutkan sendiri, tanpa bertukar elemen dengan bagian lain.",
        en: "mid = 5 / 2 = 2, because int division drops the fraction. So the left part has 2 elements and the right has 3. Before the last merge each part has been sorted on its own, without swapping elements with the other part.",
      },
      task: { type: "choice", answers: [1, 0] },
    },
    {
      ...base,
      id: "java-merge-sort-2-write",
      prompt: {
        id: "merge(a, b) sudah jadi dan menggabungkan dua array terurut. Lengkapi mergeSort(items) agar mengembalikan array yang terurut naik tanpa mengubah items, memakai rekursi dan merge. Array boleh kosong, berisi duplikat, atau angka negatif.",
        en: "merge(a, b) is ready and joins two sorted arrays. Complete mergeSort(items) so that it returns an ascending array without changing items, using recursion and merge. The array may be empty or contain duplicates or negative numbers.",
      },
      starter: `${merge}

int[] mergeSort(int[] items) {
    return items;
}`,
      solution: `${merge}

int[] mergeSort(int[] items) {
    if (items.length <= 1) return items;
    int mid = items.length / 2;
    int[] left = mergeSort(Arrays.copyOfRange(items, 0, mid));
    int[] right = mergeSort(Arrays.copyOfRange(items, mid, items.length));
    return merge(left, right);
}`,
      explanation: {
        id: "Base case adalah array berisi 0 atau 1 elemen, karena sudah terurut. Selain itu, urutkan kedua setengah lalu gabungkan. Base case yang hanya memeriksa items.length == 1 tidak pernah berhenti untuk array kosong dan berakhir dengan StackOverflowError.",
        en: "The base case is an array with 0 or 1 element, because it is already sorted. Otherwise sort both halves and merge them. A base case that only checks items.length == 1 never stops for an empty array and ends with StackOverflowError.",
      },
      task: {
        type: "code",
        tests: [
          { call: "mergeSort(new int[]{6, 3, 5, 2})", expected: "new int[]{2, 3, 5, 6}" },
          { call: "mergeSort(new int[]{9, 4, 7})", expected: "new int[]{4, 7, 9}" },
          { call: "mergeSort(new int[]{})", expected: "new int[]{}", hidden: true },
          { call: "mergeSort(new int[]{8})", expected: "new int[]{8}", hidden: true },
          { call: "mergeSort(new int[]{3, -2, 3, 12, -2})", expected: "new int[]{-2, -2, 3, 3, 12}", hidden: true },
          {
            call: `Optional.of(new int[]{2, 1}).map(a -> Arrays.toString(mergeSort(a)) + " " + Arrays.toString(a)).get()`,
            expected: `"[1, 2] [2, 1]"`,
            hidden: true,
          },
        ],
      },
    },
    {
      ...base,
      id: "java-merge-sort-2-trace",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Baris itu berjalan di beberapa pemanggilan, dihitung sesuai urutan selesainya.",
        en: "Fill in the variables right after the given line has run. The line runs in several calls, counted in the order they finish it.",
      },
      explanation: {
        id: "Merge pertama terjadi pada pasangan kiri [7, 2], lalu pasangan kanan [6, 5], dan merge seluruh array paling akhir. Saat baris itu berjalan, left dan right sudah terurut.",
        en: "The first merge happens on the left pair [7, 2], then on the right pair [6, 5], and the merge of the whole array comes last. When that line runs, left and right are already sorted.",
      },
      task: {
        type: "trace",
        code: `${merge}

int[] mergeSort(int[] items) {
    if (items.length <= 1) return items;
    int mid = items.length / 2;
    int[] left = mergeSort(Arrays.copyOfRange(items, 0, mid));
    int[] right = mergeSort(Arrays.copyOfRange(items, mid, items.length));
    int[] result = merge(left, right);
    return result;
}

void main() {
    mergeSort(new int[]{7, 2, 6, 5});
}`,
        checkpoints: [
          { line: 31, visit: 1, variables: ["left", "right", "result"] },
          { line: 31, visit: 2, variables: ["result"] },
          { line: 31, visit: 3, variables: ["left", "right", "result"] },
        ],
      },
    },
    {
      ...base,
      id: "java-merge-sort-2-merge-count",
      prompt: {
        id: "Hitung hanya pemanggilan IO.println() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 12, apa rumus tepatnya untuk n ≥ 1, dan bagaimana pertumbuhannya?",
        en: "Count only the IO.println() calls when work(n) is called once. How many are there for n = 12, what is the exact formula for n ≥ 1, and how does it grow?",
      },
      explanation: {
        id: "Setiap baris output mewakili satu merge, dan setiap merge menyatukan dua bagian menjadi satu. Dari n bagian berisi satu elemen dibutuhkan n - 1 merge. Ini jumlah merge, bukan total kerjanya: total elemen yang digabung tumbuh n log n.",
        en: "Each output line stands for one merge, and each merge turns two parts into one. Going from n one-element parts takes n - 1 merges. This is the number of merges, not their total work: the total elements merged grows as n log n.",
      },
      task: {
        type: "complexity",
        code: `void work(int n) {
    if (n <= 1) return;
    int mid = n / 2;
    work(mid);
    work(n - mid);
    IO.println("merge " + n);
}`,
        call: "work(n)",
        n: 12,
        formula: "n-1",
        growth: "linear",
      },
    },
    {
      ...base,
      id: "java-merge-sort-2-cost",
      prompt: {
        id: "Merge sort ini membuat salinan dengan Arrays.copyOfRange dan array baru di setiap merge. Untuk n elemen, pilih batas paling ketat. Memori tambahan mencakup salinan, array hasil, dan call stack yang ada pada saat yang sama, tidak termasuk input.",
        en: "This merge sort makes copies with Arrays.copyOfRange and a new array in every merge. For n elements, pick the tightest bound. Extra memory includes the copies, result arrays and call stack that exist at the same time, not the input.",
      },
      choices: [
        { prompt: { id: "Waktu worst case", en: "Worst case time" }, options: options("O(n)", "O(n log n)", "O(n²)") },
        { prompt: { id: "Waktu untuk input yang sudah terurut", en: "Time for already sorted input" }, options: options("O(n)", "O(n log n)", "O(n²)") },
        { prompt: { id: "Memori tambahan", en: "Extra memory" }, options: options("O(n)", "O(1)", "O(n²)") },
      ],
      explanation: {
        id: "Ada sekitar log n level dan tiap level memproses n elemen, apa pun urutan inputnya. Array yang dipakai di satu jalur rekursi berukuran sekitar n, n/2, n/4, dan seterusnya, sehingga totalnya tetap O(n).",
        en: "There are about log n levels and each level handles n elements, whatever the input order is. The arrays held along one recursion path have sizes of about n, n/2, n/4 and so on, so the total stays O(n).",
      },
      task: { type: "choice", answers: [1, 1, 0] },
    },
    {
      ...base,
      id: "java-merge-sort-2-merge-order",
      prompt: {
        id: "Program ini mencetak hasil setiap merge. Tulis semua output program, satu baris per IO.println().",
        en: "This program prints the result of every merge. Write everything the program prints, one line per IO.println().",
      },
      ...varying(
        [9, 1, 10, 6, 3],
        (int) => [int(8, 9), int(1, 2), int(10, 12), int(5, 7), int(3, 4)],
        ([p, q, r, s, t]) => ({
          explanation: {
            id: `mid = 2, jadi kiri [${p}, ${q}] selesai dulu. Kanan [${r}, ${s}, ${t}] dibagi menjadi [${r}] dan [${s}, ${t}], sehingga ${s} dan ${t} digabung sebelum ${r} ikut. Merge seluruh array terjadi paling akhir.`,
            en: `mid = 2, so the left side [${p}, ${q}] is finished first. The right side [${r}, ${s}, ${t}] splits into [${r}] and [${s}, ${t}], so ${s} and ${t} are merged before ${r} joins them. The merge of the whole array comes last.`,
          },
          task: {
            type: "output",
            code: `${merge}

int[] mergeSort(int[] items) {
    if (items.length <= 1) return items;
    int mid = items.length / 2;
    int[] left = mergeSort(Arrays.copyOfRange(items, 0, mid));
    int[] right = mergeSort(Arrays.copyOfRange(items, mid, items.length));
    int[] result = merge(left, right);
    IO.println(Arrays.toString(result));
    return result;
}

void main() {
    mergeSort(new int[]{${p}, ${q}, ${r}, ${s}, ${t}});
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-merge-sort-2-ignored-return",
      prompt: {
        id: "Perhatikan apa yang dilakukan dengan nilai kembalian mergeSort. Tulis semua output program, satu baris per IO.println().",
        en: "Look at what happens to the return value of mergeSort. Write everything the program prints, one line per IO.println().",
      },
      ...varying(
        [7, 1, 6, 12],
        (int) => [int(7, 9), int(1, 3), int(4, 6), int(10, 12)],
        ([p, q, r, s]) => ({
          explanation: {
            id: `mergeSort mengembalikan array baru dan tidak mengubah items. Pemanggilan pertama membuang hasilnya, jadi baris output pertama masih [${p}, ${q}, ${r}, ${s}]. Hasil urut harus disimpan, seperti pada sorted.`,
            en: `mergeSort returns a new array and does not change items. The first call throws its result away, so the first output line is still [${p}, ${q}, ${r}, ${s}]. The sorted result has to be stored, as with sorted.`,
          },
          task: {
            type: "output",
            code: `${merge}

int[] mergeSort(int[] items) {
    if (items.length <= 1) return items;
    int mid = items.length / 2;
    int[] left = mergeSort(Arrays.copyOfRange(items, 0, mid));
    int[] right = mergeSort(Arrays.copyOfRange(items, mid, items.length));
    return merge(left, right);
}

void main() {
    int[] items = {${p}, ${q}, ${r}, ${s}};
    mergeSort(items);
    IO.println(Arrays.toString(items));
    int[] sorted = mergeSort(items);
    IO.println(Arrays.toString(sorted));
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-merge-sort-2-sizes",
      prompt: {
        id: "sizes mencatat panjang hasil setiap merge, dan count menghitung banyaknya merge yang sudah selesai. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2, 3].",
        en: "sizes records the length of the result of every merge, and count counts the finished merges. Fill in the variables right after the given line has run. Write an array like [1, 2, 3].",
      },
      ...varying(
        [13, 7, 42, 38, 21],
        (int) => [int(11, 19), int(1, 9), int(41, 49), int(31, 39), int(21, 29)],
        ([p, q, r, s, t]) => ({
          explanation: {
            id: "Panjang hasil merge adalah 2, 2, 3, lalu 5, dan tempat yang belum diisi masih 0. Jumlahnya 12, jauh lebih dari 5, karena setiap elemen ikut digabung lagi di tiap level. Itu sebabnya total kerjanya n log n, bukan n.",
            en: "The merge results have lengths 2, 2, 3 and then 5, and slots not filled yet still hold 0. The total is 12, far more than 5, because every element is merged again on each level. That is why the total work is n log n, not n.",
          },
          task: {
            type: "trace",
            code: `${merge}

int[] sizes = new int[4];
int count = 0;

int[] mergeSort(int[] items) {
    if (items.length <= 1) return items;
    int mid = items.length / 2;
    int[] left = mergeSort(Arrays.copyOfRange(items, 0, mid));
    int[] right = mergeSort(Arrays.copyOfRange(items, mid, items.length));
    int[] result = merge(left, right);
    sizes[count] = result.length;
    count++;
    return result;
}

void main() {
    mergeSort(new int[]{${p}, ${q}, ${r}, ${s}, ${t}});
}`,
            checkpoints: [
              { line: 35, visit: 2, variables: ["result", "sizes", "count"] },
              { line: 35, visit: 3, variables: ["result", "sizes", "count"] },
              { line: 35, visit: 4, variables: ["result", "sizes", "count"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-merge-sort-2-call-stack",
      prompt: {
        id: "waiting menyimpan panjang array dari setiap pemanggilan yang belum selesai, dan depth adalah banyaknya. Saat selesai, tempatnya diisi 0 lagi. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2, 3].",
        en: "waiting holds the array length of every call that is not finished yet, and depth is how many there are. On exit the slot is set back to 0. Fill in the variables right after the given line has run. Write an array like [1, 2, 3].",
      },
      explanation: {
        id: "Pemanggil menunggu di stack sampai yang dipanggil selesai. Pada kunjungan ke-5, seluruh sisi kiri sudah selesai, jadi hanya 5 dan 3 yang ada. Isi terdalam muncul di sisi kanan, dengan 4 pemanggilan sekaligus.",
        en: "A caller waits on the stack until the called one finishes. At visit 5 the whole left side is done, so only 5 and 3 are there. The deepest point is on the right side, with 4 calls at once.",
      },
      task: {
        type: "trace",
        code: `${merge}

int[] waiting = new int[4];
int depth = 0;

int[] mergeSort(int[] items) {
    waiting[depth] = items.length;
    depth++;
    int[] result = items;
    if (items.length > 1) {
        int mid = items.length / 2;
        int[] left = mergeSort(Arrays.copyOfRange(items, 0, mid));
        int[] right = mergeSort(Arrays.copyOfRange(items, mid, items.length));
        result = merge(left, right);
    }
    depth--;
    waiting[depth] = 0;
    return result;
}

void main() {
    mergeSort(new int[]{5, 9, 1, 8, 3});
}`,
        checkpoints: [
          { line: 31, visit: 3, variables: ["waiting", "depth"] },
          { line: 31, visit: 5, variables: ["waiting", "depth"] },
          { line: 31, visit: 8, variables: ["waiting", "depth"] },
        ],
      },
    },
    {
      ...base,
      id: "java-merge-sort-2-base-zero",
      prompt: {
        id: "Base case di kode ini hanya memeriksa array kosong. Apa yang terjadi saat mergeSort(new int[]{3, 1}) dipanggil? Anggap merge sudah benar.",
        en: "The base case in this code only checks for an empty array. What happens when mergeSort(new int[]{3, 1}) is called? Assume merge is correct.",
      },
      code: `${merge}

int[] mergeSort(int[] items) {
    if (items.length == 0) return items;
    int mid = items.length / 2;
    int[] left = mergeSort(Arrays.copyOfRange(items, 0, mid));
    int[] right = mergeSort(Arrays.copyOfRange(items, mid, items.length));
    return merge(left, right);
}

void main() {
    mergeSort(new int[]{3, 1});
}`,
      choices: [
        {
          prompt: { id: "Yang terjadi", en: "What happens" },
          options: [
            {
              id: "Pemanggilan tidak berhenti sampai StackOverflowError",
              en: "The calls never stop until StackOverflowError",
            },
            { id: "Mengembalikan {1, 3}", en: "It returns {1, 3}" },
            { id: "Mengembalikan {3, 1} tanpa perubahan", en: "It returns {3, 1} unchanged" },
            { id: "Mengembalikan array kosong", en: "It returns an empty array" },
          ],
        },
      ],
      explanation: {
        id: "Untuk satu elemen, mid = 0. Bagian kiri kosong, tetapi bagian kanan adalah array satu elemen yang sama lagi. Masalahnya tidak mengecil, sehingga rekursi tidak pernah selesai. Base case harus mencakup panjang 1.",
        en: "For one element, mid = 0. The left part is empty, but the right part is the same one-element array again. The problem does not shrink, so the recursion never ends. The base case must include length 1.",
      },
      task: { type: "choice", answers: [0] },
    },
    {
      ...base,
      id: "java-merge-sort-2-call-count",
      prompt: {
        id: "work(n) membagi seperti merge sort dan mencetak sekali di awal setiap pemanggilan. Hitung hanya pemanggilan IO.println(). Berapa jumlahnya untuk n = 9, apa rumus tepatnya untuk n ≥ 1, dan bagaimana pertumbuhannya?",
        en: "work(n) splits like merge sort and prints once at the start of every call. Count only the IO.println() calls. How many are there for n = 9, what is the exact formula for n ≥ 1, and how does it grow?",
      },
      explanation: {
        id: "Ada n pemanggilan base case, satu per elemen, ditambah n - 1 pemanggilan yang membagi. Totalnya 2n - 1. Kesalahan umum adalah lupa menghitung base case.",
        en: "There are n base case calls, one per element, plus n - 1 calls that split. The total is 2n - 1. A common mistake is to forget the base cases.",
      },
      task: {
        type: "complexity",
        code: `void work(int n) {
    IO.println("sort " + n);
    if (n <= 1) return;
    int mid = n / 2;
    work(mid);
    work(n - mid);
}`,
        call: "work(n)",
        n: 9,
        formula: "2n-1",
        growth: "linear",
      },
    },
    {
      ...base,
      id: "java-merge-sort-2-descending",
      prompt: {
        id: "Tulis sortDescending(items) yang mengembalikan array terurut menurun dengan merge sort, tanpa mengubah items. Kamu juga perlu menulis langkah merge-nya sendiri. Array boleh kosong, berisi duplikat, atau angka negatif.",
        en: "Write sortDescending(items), which returns an array in descending order using merge sort, without changing items. You also write the merge step yourself. The array may be empty or contain duplicates or negative numbers.",
      },
      starter: `int[] sortDescending(int[] items) {
    return items;
}`,
      solution: `int[] sortDescending(int[] items) {
    if (items.length <= 1) return items;
    int mid = items.length / 2;
    int[] a = sortDescending(Arrays.copyOfRange(items, 0, mid));
    int[] b = sortDescending(Arrays.copyOfRange(items, mid, items.length));
    int[] out = new int[items.length];
    int i = 0;
    int j = 0;
    while (i < a.length && j < b.length) {
        if (a[i] >= b[j]) {
            out[i + j] = a[i];
            i++;
        } else {
            out[i + j] = b[j];
            j++;
        }
    }
    while (i < a.length) {
        out[i + j] = a[i];
        i++;
    }
    while (j < b.length) {
        out[i + j] = b[j];
        j++;
    }
    return out;
}`,
      explanation: {
        id: "Pembagiannya sama. Hanya perbandingan di merge yang dibalik: elemen terdepan yang lebih besar diambil dulu. Kedua setengah juga harus sudah menurun, dan rekursi menjaminnya.",
        en: "The splitting is the same. Only the comparison in the merge is turned around: the larger front element is taken first. Both halves must be descending too, and the recursion makes sure of that.",
      },
      task: {
        type: "code",
        tests: [
          { call: "sortDescending(new int[]{4, 7, 6, 1})", expected: "new int[]{7, 6, 4, 1}" },
          { call: "sortDescending(new int[]{2, 9, 5})", expected: "new int[]{9, 5, 2}" },
          { call: "sortDescending(new int[]{})", expected: "new int[]{}", hidden: true },
          { call: "sortDescending(new int[]{8})", expected: "new int[]{8}", hidden: true },
          { call: "sortDescending(new int[]{-3, 6, -3, 10, 6})", expected: "new int[]{10, 6, 6, -3, -3}", hidden: true },
          {
            call: `Optional.of(new int[]{1, 4}).map(a -> Arrays.toString(sortDescending(a)) + " " + Arrays.toString(a)).get()`,
            expected: `"[4, 1] [1, 4]"`,
            hidden: true,
          },
        ],
      },
    },
    {
      ...base,
      id: "java-merge-sort-2-fix-lost-element",
      prompt: {
        id: "mergeSort(items) harus mengembalikan array terurut naik berisi semua elemen. Array boleh kosong atau berisi duplikat. merge sudah benar, tetapi elemen hilang. Perbaiki mergeSort.",
        en: "mergeSort(items) must return an ascending array with all elements. The array may be empty or contain duplicates. merge is correct, but elements get lost. Fix mergeSort.",
      },
      starter: `${merge}

int[] mergeSort(int[] items) {
    if (items.length <= 1) return items;
    int mid = items.length / 2;
    int[] left = mergeSort(Arrays.copyOfRange(items, 0, mid));
    int[] right = mergeSort(Arrays.copyOfRange(items, mid + 1, items.length));
    return merge(left, right);
}`,
      solution: `${merge}

int[] mergeSort(int[] items) {
    if (items.length <= 1) return items;
    int mid = items.length / 2;
    int[] left = mergeSort(Arrays.copyOfRange(items, 0, mid));
    int[] right = mergeSort(Arrays.copyOfRange(items, mid, items.length));
    return merge(left, right);
}`,
      explanation: {
        id: "copyOfRange(items, 0, mid) berhenti sebelum index mid, jadi bagian kanan harus mulai dari mid. Dengan mid + 1, elemen di mid tidak masuk ke bagian mana pun. Itu terjadi di setiap level rekursi.",
        en: "copyOfRange(items, 0, mid) stops before index mid, so the right part has to start at mid. With mid + 1, the element at mid is in neither part. This happens on every level of the recursion.",
      },
      task: {
        type: "code",
        tests: [
          { call: "mergeSort(new int[]{9, 6, 8, 7})", expected: "new int[]{6, 7, 8, 9}" },
          { call: "mergeSort(new int[]{5, 3})", expected: "new int[]{3, 5}" },
          { call: "mergeSort(new int[]{})", expected: "new int[]{}", hidden: true },
          { call: "mergeSort(new int[]{4})", expected: "new int[]{4}", hidden: true },
          { call: "mergeSort(new int[]{6, 6, 2, 6, 2})", expected: "new int[]{2, 2, 6, 6, 6}", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-merge-sort-2-levels",
      prompt: {
        id: "Merge sort mengurutkan 64 elemen. Sebuah level berisi semua merge yang menghasilkan bagian berukuran sama.",
        en: "Merge sort sorts 64 elements. One level holds all merges that produce parts of the same size.",
      },
      choices: [
        { prompt: { id: "Banyak level merge", en: "Number of merge levels" }, options: options("63", "32", "6") },
        {
          prompt: {
            id: "Elemen yang ditulis semua merge pada satu level",
            en: "Elements written by all merges on one level",
          },
          options: options("2", "64", "32"),
        },
      ],
      explanation: {
        id: "Ukuran bagian naik 2, 4, 8, 16, 32, 64, jadi ada 6 level. Di tiap level setiap elemen ditulis tepat sekali, yaitu 64. Totalnya 6 × 64 = 384, sesuai n log n. Angka 63 adalah banyaknya merge, bukan level.",
        en: "The part sizes grow 2, 4, 8, 16, 32, 64, so there are 6 levels. On each level every element is written exactly once, which is 64. The total is 6 × 64 = 384, matching n log n. 63 is the number of merges, not of levels.",
      },
      task: { type: "choice", answers: [2, 1] },
    },
  ],
};
