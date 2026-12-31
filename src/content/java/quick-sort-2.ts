import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "quick-sort-2" };
const options = (...texts: string[]) => texts.map((text) => ({ id: text, en: text }));
const partition = `int partition(int[] a, int low, int high) {
    int pivot = a[high];
    int i = low;
    for (int j = low; j < high; j++) {
        if (a[j] < pivot) {
            int temp = a[i];
            a[i] = a[j];
            a[j] = temp;
            i++;
        }
    }
    a[high] = a[i];
    a[i] = pivot;
    return i;
}`;

export const quickSort2: LevelContent = {
  lesson: {
    level: "quick-sort-2",
    sections: [
      {
        title: { id: "Ulangi di kedua sisi", en: "Repeat on both sides" },
        body: {
          id: `Setelah partition, pivot sudah di tempatnya. Yang tersisa adalah dua masalah lebih kecil: urutkan sisi kiri dan urutkan sisi kanan. Caranya sama persis, seperti merapikan rak dengan membaginya terus menjadi bagian yang lebih kecil.

\`quickSort\` memanggil dirinya sendiri, disebut rekursi. Tiap pemanggilan punya \`low\`, \`high\`, dan \`p\` sendiri di call stack. Base case-nya: bagian dengan 0 atau 1 elemen, yaitu \`low >= high\`.

Berbeda dengan merge sort, tidak ada tahap gabung. Pekerjaan utama terjadi sebelum pemanggilan rekursif.`,
          en: `After partitioning, the pivot is in place. What remains is two smaller problems: sort the left side and sort the right side. The method is exactly the same, like tidying a shelf by dividing it into smaller and smaller parts.

\`quickSort\` calls itself, which is called recursion. Each call has its own \`low\`, \`high\` and \`p\` on the call stack. The base case: a part with 0 or 1 element, that is \`low >= high\`.

Unlike merge sort, there is no merge step. The main work happens before the recursive calls.`,
        },
      },
      {
        title: { id: "Menelusuri pemanggilan", en: "Tracing the calls" },
        body: {
          id: `Program ini memakai versi yang membuat \`ArrayList\` baru, supaya mudah diikuti. \`ArrayList\` adalah list yang panjangnya bisa bertambah. Pivotnya elemen pertama. Nilai yang sama dengan pivot dikumpulkan di \`same\`, sehingga duplikat tidak hilang.

Untuk \`[4, 7, 2, 4]\`, pivot 4 membagi menjadi \`left\` \`[2]\`, \`same\` \`[4, 4]\`, dan \`right\` \`[7]\`. Kedua sisi sudah base case. \`addAll\` menyambung ketiganya menjadi \`[2, 4, 4, 7]\`.

Versi ini memakai memori tambahan untuk tiap list. Versi di tempat dengan \`partition\` hanya butuh call stack dan beberapa variabel.`,
          en: `This program uses a version that builds new \`ArrayList\` objects, so it is easy to follow. An \`ArrayList\` is a list that can grow. The pivot is the first element. Values equal to the pivot are collected in \`same\`, so duplicates are not lost.

For \`[4, 7, 2, 4]\`, pivot 4 splits into \`left\` \`[2]\`, \`same\` \`[4, 4]\`, and \`right\` \`[7]\`. Both sides are already base cases. \`addAll\` joins the three into \`[2, 4, 4, 7]\`.

This version uses extra memory for every list. The in-place version with \`partition\` only needs the call stack and a few variables.`,
        },
        code: `List<Integer> quickSort(List<Integer> items) {
    if (items.size() <= 1) return items;
    int pivot = items.get(0);
    List<Integer> left = new ArrayList<>();
    List<Integer> same = new ArrayList<>();
    List<Integer> right = new ArrayList<>();
    for (int x : items) {
        if (x < pivot) left.add(x);
        else if (x > pivot) right.add(x);
        else same.add(x);
    }
    List<Integer> result = new ArrayList<>(quickSort(left));
    result.addAll(same);
    result.addAll(quickSort(right));
    return result;
}

void main() {
    IO.println(quickSort(List.of(4, 7, 2, 4)));
}`,
      },
      {
        title: { id: "Pivot menentukan kecepatan", en: "The pivot decides the speed" },
        body: {
          id: `Kalau pivot membagi array kira-kira sama besar, ada sekitar \`log n\` level, dan tiap level bekerja \`n\`. Hasilnya \`O(n log n)\`. Itu juga rata-rata untuk pivot acak pada angka yang berbeda.

Kalau pivot selalu nilai terkecil atau terbesar, ukuran hanya berkurang satu tiap level. Totalnya \`O(n²)\`, dan call stack sedalam \`n\`. Pada Lomuto dengan pivot terakhir, array yang sudah terurut memicu ini. Banyak nilai yang sama juga bisa memicunya. Untuk array yang sangat besar, rekursi sedalam itu bisa menimbulkan \`StackOverflowError\`.

Pivot tengah atau acak mengurangi risiko. Pivot acak tidak menghapus worst case, tetapi membuatnya sangat jarang.`,
          en: `If the pivot splits the array into roughly equal parts, there are about \`log n\` levels, and each level does \`n\` work. The result is \`O(n log n)\`. That is also the average for a random pivot on distinct numbers.

If the pivot is always the smallest or largest value, the size drops by only one per level. The total is \`O(n²)\`, and the call stack is \`n\` deep. With Lomuto and a last pivot, a sorted array triggers this. Many equal values can trigger it too. For a very large array, recursion that deep can end in a \`StackOverflowError\`.

A middle or random pivot lowers the risk. A random pivot does not remove the worst case, but makes it very unlikely.`,
        },
      },
      {
        title: { id: "Ringkasan", en: "Summary" },
        body: {
          id: `Urutannya: cek base case, partition, rekursi kiri, lalu rekursi kanan. Jangan ikutkan pivot di rekursi berikutnya, karena ukurannya harus mengecil.

Kesalahan umum: memanggil \`quickSort(a, low, p)\` sehingga bisa tidak pernah berhenti, menganggap quick sort selalu \`O(n log n)\`, dan mengira quick sort selalu stable. Versi di tempat tidak stable.`,
          en: `The order is: check the base case, partition, recurse left, then recurse right. Leave the pivot out of the next calls, because the size must shrink.

Common mistakes: calling \`quickSort(a, low, p)\` so it may never stop, assuming quick sort is always \`O(n log n)\`, and thinking quick sort is always stable. The in-place version is not stable.`,
        },
      },
      {
        title: { id: "Cara menelusuri rekursi", en: "How to trace recursion" },
        body: {
          id: `Gambar pemanggilan sebagai pohon. Di setiap titik, tulis \`low\`, \`high\`, dan posisi pivot yang dikembalikan \`partition\`. Kerjakan cabang kiri sampai habis sebelum cabang kanan. Kalau \`low >= high\`, tandai sebagai daun dan naik lagi. Cara ini membuat kamu tahu urutan persis setiap partition dan seberapa dalam call stack-nya.`,
          en: `Draw the calls as a tree. At each node, write \`low\`, \`high\` and the pivot position that \`partition\` returns. Finish the left branch before the right one. When \`low >= high\`, mark it as a leaf and climb back. This shows you the exact order of every partition and how deep the call stack gets.`,
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "java-quick-sort-2-pivots",
      prompt: {
        id: "Tulis semua output program, satu baris per IO.println().",
        en: "Write everything the program prints, one line per IO.println().",
      },
      explanation: {
        id: "Pivot pertama adalah 5, yang langsung berada di index 2. Rekursi menyelesaikan sisi kiri (pivot 3) sebelum sisi kanan (pivot 7). Bagian berisi satu elemen tidak mencetak apa pun.",
        en: "The first pivot is 5, which lands at index 2 right away. The recursion finishes the left side (pivot 3) before the right side (pivot 7). Parts with one element print nothing.",
      },
      task: {
        type: "output",
        code: `${partition}

void quickSort(int[] a, int low, int high) {
    if (low >= high) return;
    int p = partition(a, low, high);
    IO.println(a[p]);
    quickSort(a, low, p - 1);
    quickSort(a, p + 1, high);
}

void main() {
    int[] items = {6, 2, 7, 3, 5};
    quickSort(items, 0, items.length - 1);
    IO.println(Arrays.toString(items));
}`,
      },
    },
    {
      ...base,
      id: "java-quick-sort-2-worst",
      prompt: {
        id: "Quick sort memakai Lomuto dengan elemen terakhir sebagai pivot, dan n angkanya berbeda. Jawab kedua pertanyaan.",
        en: "Quick sort uses Lomuto with the last element as the pivot, and the n numbers are distinct. Answer both questions.",
      },
      choices: [
        {
          prompt: { id: "Input yang memicu worst case", en: "An input that triggers the worst case" },
          options: [
            {
              id: "Array yang pivotnya selalu nilai tengah",
              en: "An array where the pivot is always the median value",
            },
            { id: "Array yang sudah terurut naik", en: "An array already sorted in ascending order" },
            { id: "Tidak ada, worst case selalu sama dengan average", en: "None, the worst case always equals the average" },
          ],
        },
        { prompt: { id: "Waktu worst case", en: "Worst case time" }, options: options("O(n)", "O(n log n)", "O(n²)") },
      ],
      explanation: {
        id: "Pada array terurut, pivot selalu nilai terbesar sehingga satu sisi kosong dan sisi lain hanya berkurang satu. Jumlah perbandingannya (n - 1) + (n - 2) + ... + 1, yaitu O(n²).",
        en: "On a sorted array the pivot is always the largest value, so one side is empty and the other shrinks by only one. The comparisons are (n - 1) + (n - 2) + ... + 1, which is O(n²).",
      },
      task: { type: "choice", answers: [1, 2] },
    },
    {
      ...base,
      id: "java-quick-sort-2-duplicates",
      prompt: {
        id: "quickSort(items) harus mengembalikan list terurut naik berisi semua elemen, tanpa mengubah items. List boleh kosong, berisi duplikat, atau angka negatif, tetapi tidak berisi null, dan panjangnya paling banyak 100. Kode ini kehilangan elemen. Perbaiki.",
        en: "quickSort(items) must return an ascending list with all elements, without changing items. The list may be empty or contain duplicates or negative numbers, but no null, and has at most 100 elements. This code loses elements. Fix it.",
      },
      starter: `List<Integer> quickSort(List<Integer> items) {
    if (items.size() <= 1) return items;
    int pivot = items.get(0);
    List<Integer> left = new ArrayList<>();
    List<Integer> right = new ArrayList<>();
    for (int x : items) {
        if (x < pivot) left.add(x);
        else if (x > pivot) right.add(x);
    }
    List<Integer> result = new ArrayList<>(quickSort(left));
    result.add(pivot);
    result.addAll(quickSort(right));
    return result;
}`,
      solution: `List<Integer> quickSort(List<Integer> items) {
    if (items.size() <= 1) return items;
    int pivot = items.get(0);
    List<Integer> left = new ArrayList<>();
    List<Integer> same = new ArrayList<>();
    List<Integer> right = new ArrayList<>();
    for (int x : items) {
        if (x < pivot) left.add(x);
        else if (x > pivot) right.add(x);
        else same.add(x);
    }
    List<Integer> result = new ArrayList<>(quickSort(left));
    result.addAll(same);
    result.addAll(quickSort(right));
    return result;
}`,
      explanation: {
        id: "Elemen lain yang sama dengan pivot tidak masuk left maupun right, lalu hanya satu pivot yang dikembalikan. Kumpulkan semua yang sama dalam satu kelompok dan jangan urutkan lagi kelompok itu.",
        en: "Other elements equal to the pivot go into neither left nor right, and only one pivot is returned. Collect all equal ones in their own group and do not sort that group again.",
      },
      task: {
        type: "code",
        tests: [
          { call: "quickSort(List.of(6, 2, 4))", expected: "List.of(2, 4, 6)" },
          { call: "quickSort(List.of(3, 5, 3, 1))", expected: "List.of(1, 3, 3, 5)" },
          { call: "quickSort(List.of())", expected: "List.of()", hidden: true },
          { call: "quickSort(List.of(8, 8, 8))", expected: "List.of(8, 8, 8)", hidden: true },
          {
            call: `Optional.of(new ArrayList<>(List.of(0, -6, 9, -6))).map(a -> quickSort(a) + " " + a).get()`,
            expected: `"[-6, -6, 0, 9] [0, -6, 9, -6]"`,
            hidden: true,
          },
        ],
      },
    },
    {
      ...base,
      id: "java-quick-sort-2-sorted-count",
      prompt: {
        id: "work(n) menjalankan quick sort dengan pivot terakhir pada array yang sudah terurut. Setiap baris output mewakili satu perbandingan. Hitung hanya pemanggilan IO.println(). Berapa jumlahnya untuk n = 7, apa rumus tepatnya untuk n ≥ 1, dan bagaimana pertumbuhannya?",
        en: "work(n) runs a last-pivot quick sort on an already sorted array. Each output line stands for one comparison. Count only the IO.println() calls. How many are there for n = 7, what is the exact formula for n ≥ 1, and how does it grow?",
      },
      explanation: {
        id: "Pivot selalu nilai terbesar, jadi bagian berikutnya hanya lebih kecil satu elemen. Perbandingannya 6 + 5 + 4 + 3 + 2 + 1 = 21 untuk n = 7. Rumusnya n(n - 1) / 2, yaitu kuadratik.",
        en: "The pivot is always the largest value, so the next part is only one element smaller. The comparisons are 6 + 5 + 4 + 3 + 2 + 1 = 21 for n = 7. The formula is n(n - 1) / 2, which is quadratic.",
      },
      task: {
        type: "complexity",
        code: `void sort(int[] a, int low, int high) {
    if (low >= high) return;
    int pivot = a[high];
    int i = low;
    for (int j = low; j < high; j++) {
        IO.println("compare " + a[j] + " " + pivot);
        if (a[j] < pivot) i++;
    }
    sort(a, low, i - 1);
    sort(a, i + 1, high);
}

void work(int n) {
    int[] a = new int[n];
    for (int k = 0; k < n; k++) a[k] = k;
    sort(a, 0, n - 1);
}`,
        call: "work(n)",
        n: 7,
        formula: "n(n-1)/2",
        growth: "quadratic",
      },
    },
    {
      ...base,
      id: "java-quick-sort-2-trace",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Baris itu berjalan di beberapa pemanggilan, sesuai urutan eksekusi.",
        en: "Fill in the variables right after the given line has run. The line runs in several calls, in execution order.",
      },
      explanation: {
        id: "Pemanggilan pertama menaruh 5 di index 2. Lalu bagian kiri 0..1 dikerjakan, dan pivot 1 jatuh di index 0. Baru kemudian bagian kanan 3..4, dengan pivot 7 di index 4.",
        en: "The first call puts 5 at index 2. Then the left part 0..1 is handled, and pivot 1 lands at index 0. Only then the right part 3..4, with pivot 7 at index 4.",
      },
      task: {
        type: "trace",
        code: `${partition}

void quickSort(int[] a, int low, int high) {
    if (low >= high) return;
    int p = partition(a, low, high);
    int size = high - low + 1;
    quickSort(a, low, p - 1);
    quickSort(a, p + 1, high);
}

void main() {
    quickSort(new int[]{3, 7, 1, 6, 5}, 0, 4);
}`,
        checkpoints: [
          { line: 20, visit: 1, variables: ["low", "high", "p", "a"] },
          { line: 20, visit: 2, variables: ["low", "high", "p", "a"] },
          { line: 20, visit: 3, variables: ["low", "high", "p"] },
        ],
      },
    },
    {
      ...base,
      id: "java-quick-sort-2-pivot-choice",
      prompt: {
        id: "n angka berbeda sudah terurut naik. Quick sort diubah: sebelum partition, elemen tengah ditukar ke posisi terakhir. Pilih pernyataan yang benar.",
        en: "n distinct numbers are sorted in ascending order. Quick sort is changed: before partition, the middle element is swapped into the last position. Pick the true statement.",
      },
      choices: [
        {
          prompt: { id: "Pernyataan", en: "Statement" },
          options: [
            {
              id: "Sekarang tidak ada input yang bisa memicu O(n²)",
              en: "No input can trigger O(n²) any more",
            },
            {
              id: "Untuk input ini waktunya O(n log n), tetapi masih ada input lain yang memicu O(n²)",
              en: "On this input the time is O(n log n), but other inputs can still trigger O(n²)",
            },
            {
              id: "Waktunya untuk input ini tetap O(n²)",
              en: "The time on this input is still O(n²)",
            },
          ],
        },
      ],
      explanation: {
        id: "Pada array terurut, elemen tengah adalah median atau tepat di sebelahnya, sehingga kedua sisi seimbang. Aturan pivot yang tetap hanya memindahkan worst case ke input lain. Pivot acak membuat worst case sangat jarang, bukan mustahil.",
        en: "On a sorted array the middle element is the median or right next to it, so both sides are balanced. A fixed pivot rule only moves the worst case to other inputs. A random pivot makes the worst case very unlikely, not impossible.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "java-quick-sort-2-ranges",
      prompt: {
        id: "Setiap pemanggilan mencetak low dan high sebelum memeriksa base case. Tulis semua output program, satu baris per IO.println().",
        en: "Every call prints low and high before it checks the base case. Write everything the program prints, one line per IO.println().",
      },
      ...varying(
        [19, 4, 14, 8],
        (int) => [int(16, 19), int(1, 5), int(11, 15), int(6, 10)],
        ([p, q, r, s]) => ({
          explanation: {
            id: `Pivot pertama ${s} berakhir di index 1. Sisi kiri 0..0 hanya satu elemen. Sisi kanan 2..3 dipartisi dengan pivot ${p}, yang berakhir di index 3, lalu memanggil 2..2 dan 4..3. Rentang dengan low > high kosong dan juga berhenti di base case.`,
            en: `The first pivot ${s} ends at index 1. The left side 0..0 holds one element. The right side 2..3 is partitioned with pivot ${p}, which ends at index 3, and then 2..2 and 4..3 are called. A range with low > high is empty and also stops at the base case.`,
          },
          task: {
            type: "output",
            code: `${partition}

void quickSort(int[] a, int low, int high) {
    IO.println(low + " " + high);
    if (low >= high) return;
    int p = partition(a, low, high);
    quickSort(a, low, p - 1);
    quickSort(a, p + 1, high);
}

void main() {
    quickSort(new int[]{${p}, ${q}, ${r}, ${s}}, 0, 3);
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-quick-sort-2-groups",
      prompt: {
        id: "Setiap pemanggilan yang membagi mencetak pivot, lalu banyak elemen di left, same, dan right. Tulis semua output program, satu baris per IO.println().",
        en: "Every call that splits prints the pivot, then the number of elements in left, same and right. Write everything the program prints, one line per IO.println().",
      },
      ...varying(
        [4, 3, 7],
        (int) => [int(4, 6), int(1, 3), int(7, 9)],
        ([mid, low, high]) => ({
          explanation: {
            id: `Pivot ${mid} mendapat dua elemen di left, dua di same, dan satu di right. Lalu left [${low}, ${low}] dikerjakan: keduanya masuk same. Right hanya berisi ${high}, jadi langsung base case dan tidak mencetak.`,
            en: `Pivot ${mid} gets two elements in left, two in same and one in right. Then left [${low}, ${low}] is handled: both go into same. Right holds only ${high}, so it is a base case at once and prints nothing.`,
          },
          task: {
            type: "output",
            code: `List<Integer> quickSort(List<Integer> items) {
    if (items.size() <= 1) return items;
    int pivot = items.get(0);
    List<Integer> left = new ArrayList<>();
    List<Integer> same = new ArrayList<>();
    List<Integer> right = new ArrayList<>();
    for (int x : items) {
        if (x < pivot) left.add(x);
        else if (x > pivot) right.add(x);
        else same.add(x);
    }
    IO.println(pivot + " " + left.size() + " " + same.size() + " " + right.size());
    List<Integer> result = new ArrayList<>(quickSort(left));
    result.addAll(same);
    result.addAll(quickSort(right));
    return result;
}

void main() {
    IO.println(quickSort(List.of(${mid}, ${low}, ${high}, ${mid}, ${low})));
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-quick-sort-2-depth",
      prompt: {
        id: "depth adalah dalamnya pemanggilan sekarang, deepest yang paling dalam sejauh ini. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "depth is how deep the current call is, deepest the deepest so far. Fill in the variables right after the given line has run.",
      },
      explanation: {
        id: "Inputnya sudah terurut, jadi pivot terakhir selalu terbesar. Tiap level hanya berkurang satu elemen: 0..3, 0..2, 0..1, 0..0, sedalam 4. Sesudah kembali, pemanggilan lain lebih dangkal, tetapi deepest tetap 4. Untuk n elemen terurut, kedalamannya n.",
        en: "The input is already sorted, so the last pivot is always the largest. Each level loses only one element: 0..3, 0..2, 0..1, 0..0, which is 4 deep. The later calls are shallower, but deepest stays 4. For n sorted elements the depth is n.",
      },
      task: {
        type: "trace",
        code: `${partition}

int deepest = 0;

void quickSort(int[] a, int low, int high, int depth) {
    deepest = Math.max(deepest, depth);
    if (low >= high) return;
    int p = partition(a, low, high);
    quickSort(a, low, p - 1, depth + 1);
    quickSort(a, p + 1, high, depth + 1);
}

void main() {
    quickSort(new int[]{3, 5, 7, 9}, 0, 3, 1);
}`,
        checkpoints: [
          { line: 20, visit: 3, variables: ["low", "high", "deepest"] },
          { line: 20, visit: 5, variables: ["low", "high", "deepest"] },
          { line: 20, visit: 7, variables: ["low", "high", "deepest"] },
        ],
      },
    },
    {
      ...base,
      id: "java-quick-sort-2-comparisons",
      prompt: {
        id: "Satu partition pada bagian low..high melakukan high - low perbandingan. comparisons menjumlahkannya. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "One partition of the part low..high makes high - low comparisons. comparisons adds them up. Fill in the variables right after the given line has run.",
      },
      ...varying(
        [11, 35, 28, 63, 77, 54, 42],
        (int) => [int(10, 19), int(30, 39), int(20, 29), int(60, 69), int(70, 79), int(50, 59), int(40, 49)],
        (v) => ({
          explanation: {
            id: `Pivot ${v[6]} membagi 7 elemen menjadi 3 dan 3. Pivot di tiap sisi juga nilai tengah. Totalnya hanya 6 + 2 + 2 = 10 perbandingan. Array terurut dengan 7 elemen butuh 21.`,
            en: `Pivot ${v[6]} splits 7 elements into 3 and 3. The pivot of each side is its middle value too. The total is only 6 + 2 + 2 = 10 comparisons. A sorted array of 7 elements needs 21.`,
          },
          task: {
            type: "trace",
            code: `${partition}

int comparisons = 0;

void quickSort(int[] a, int low, int high) {
    if (low >= high) return;
    comparisons += high - low;
    int p = partition(a, low, high);
    quickSort(a, low, p - 1);
    quickSort(a, p + 1, high);
}

void main() {
    quickSort(new int[]{${v.join(", ")}}, 0, 6);
}`,
            checkpoints: [
              { line: 21, visit: 1, variables: ["low", "high", "comparisons"] },
              { line: 21, visit: 2, variables: ["low", "high", "comparisons"] },
              { line: 21, visit: 3, variables: ["low", "high", "comparisons"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-quick-sort-2-equal-values",
      prompt: {
        id: "groups memakai tiga kelompok, dan nilai yang sama dengan pivot tidak diurutkan lagi. Semua n nilai sama. Hitung hanya pemanggilan IO.println() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 9, apa rumus tepatnya untuk n ≥ 1, dan bagaimana pertumbuhannya?",
        en: "groups uses three groups, and values equal to the pivot are not sorted again. All n values are equal. Count only the IO.println() calls when work(n) is called once. How many are there for n = 9, what is the exact formula for n ≥ 1, and how does it grow?",
      },
      explanation: {
        id: "Pemanggilan pertama melihat n elemen. Tidak ada yang lebih kecil atau lebih besar, jadi left dan right kosong dan langsung berhenti. Totalnya n. Partition Lomuto pada input yang sama butuh n(n - 1) / 2 perbandingan.",
        en: "The first call looks at n elements. None is smaller or larger, so left and right are empty and stop at once. The total is n. A Lomuto partition sort on the same input needs n(n - 1) / 2 comparisons.",
      },
      task: {
        type: "complexity",
        code: `void groups(List<Integer> items) {
    if (items.size() == 0) return;
    int pivot = items.get(0);
    List<Integer> left = new ArrayList<>();
    List<Integer> right = new ArrayList<>();
    for (int x : items) {
        IO.println("look " + x);
        if (x < pivot) left.add(x);
        else if (x > pivot) right.add(x);
    }
    groups(left);
    groups(right);
}

void work(int n) {
    List<Integer> items = new ArrayList<>();
    for (int k = 0; k < n; k++) items.add(7);
    groups(items);
}`,
        call: "work(n)",
        n: 9,
        formula: "n",
        growth: "linear",
      },
    },
    {
      ...base,
      id: "java-quick-sort-2-keeps-pivot",
      prompt: {
        id: "Rekursi kiri di kode ini memakai high = p, bukan p - 1. partition adalah Lomuto dengan pivot terakhir. Apa yang terjadi saat quickSort(new int[]{4, 6}, 0, 1) dipanggil?",
        en: "The left recursion in this code uses high = p instead of p - 1. partition is Lomuto with the last pivot. What happens when quickSort(new int[]{4, 6}, 0, 1) is called?",
      },
      code: `${partition}

void quickSort(int[] a, int low, int high) {
    if (low >= high) return;
    int p = partition(a, low, high);
    quickSort(a, low, p);
    quickSort(a, p + 1, high);
}

void main() {
    quickSort(new int[]{4, 6}, 0, 1);
}`,
      choices: [
        {
          prompt: { id: "Yang terjadi", en: "What happens" },
          options: [
            { id: "Selesai, dengan array {4, 6}", en: "It finishes with the array {4, 6}" },
            { id: "Rekursi tidak berhenti sampai StackOverflowError", en: "The recursion never stops until StackOverflowError" },
            { id: "Selesai, dengan array {6, 4}", en: "It finishes with the array {6, 4}" },
          ],
        },
      ],
      explanation: {
        id: "6 adalah nilai terbesar, jadi partition mengembalikan p = 1, sama dengan high. quickSort(a, 0, p) adalah pemanggilan yang persis sama lagi. Bagian harus mengecil di setiap level, karena itu pivot tidak boleh ikut.",
        en: "6 is the largest value, so partition returns p = 1, which equals high. quickSort(a, 0, p) is exactly the same call again. The part must shrink on every level, so the pivot must be left out.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "java-quick-sort-2-stability",
      prompt: {
        id: "Quick sort di tempat (Lomuto, pivot terakhir) mengurutkan data berdasarkan nilai: Iwan 6, Joko 6, Kiki 3, Lina 3. Perbandingannya hanya memakai nilai dengan <. Bagaimana urutan nama di hasil akhir?",
        en: "The in-place quick sort (Lomuto, last pivot) orders records by score: Iwan 6, Joko 6, Kiki 3, Lina 3. It compares only the scores, with <. What is the order of the names at the end?",
      },
      choices: [
        {
          prompt: { id: "Urutan akhir", en: "Final order" },
          options: options("Lina, Kiki, Iwan, Joko", "Kiki, Lina, Iwan, Joko", "Lina, Kiki, Joko, Iwan"),
        },
      ],
      explanation: {
        id: "Partition pertama memakai Lina sebagai pivot dan menukarnya dengan Iwan, sehingga Lina melompati Kiki. Kiki tidak pernah kembali ke depan Lina. Iwan dan Joko kebetulan kembali ke urutan asal. Jadi versi di tempat tidak stable.",
        en: "The first partition uses Lina as the pivot and swaps it with Iwan, so Lina jumps over Kiki. Kiki never gets back in front of Lina. Iwan and Joko happen to return to their first order. So the in-place version is not stable.",
      },
      task: { type: "choice", answers: [0] },
    },
    {
      ...base,
      id: "java-quick-sort-2-in-place",
      prompt: {
        id: "partition sudah jadi. Lengkapi quickSort(a, low, high) agar mengurutkan naik bagian a dari index low sampai high, di tempat, lalu mengembalikan a. Elemen di luar bagian itu tidak boleh berubah. Jika low >= high, jangan ubah apa pun. a berisi paling banyak 100 elemen.",
        en: "partition is ready. Complete quickSort(a, low, high) so that it sorts the part of a from index low to high in ascending order, in place, and returns a. Elements outside that part must not change. If low >= high, change nothing. a has at most 100 elements.",
      },
      starter: `${partition}

int[] quickSort(int[] a, int low, int high) {
    return a;
}`,
      solution: `${partition}

int[] quickSort(int[] a, int low, int high) {
    if (low >= high) return a;
    int p = partition(a, low, high);
    quickSort(a, low, p - 1);
    quickSort(a, p + 1, high);
    return a;
}`,
      explanation: {
        id: "Cek base case dulu. Sesudah partition, pivot di index p sudah benar, jadi rekursi hanya untuk low..p - 1 dan p + 1..high. Pakai low dan high, bukan 0 dan a.length - 1, supaya bagian lain tidak tersentuh.",
        en: "Check the base case first. After partition the pivot at index p is in place, so recurse only on low..p - 1 and p + 1..high. Use low and high, not 0 and a.length - 1, so the rest is not touched.",
      },
      task: {
        type: "code",
        tests: [
          { call: "quickSort(new int[]{2, 4, 1, 3}, 0, 3)", expected: "new int[]{1, 2, 3, 4}" },
          { call: "quickSort(new int[]{7, 5, 3, 0}, 1, 2)", expected: "new int[]{7, 3, 5, 0}" },
          { call: "quickSort(new int[]{}, 0, -1)", expected: "new int[]{}", hidden: true },
          { call: "quickSort(new int[]{4}, 0, 0)", expected: "new int[]{4}", hidden: true },
          { call: "quickSort(new int[]{3, -1, 3, 0, -1}, 0, 4)", expected: "new int[]{-1, -1, 0, 3, 3}", hidden: true },
          { call: "quickSort(new int[]{6, 2, 9, 7, 4}, 2, 4)", expected: "new int[]{6, 2, 4, 7, 9}", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-quick-sort-2-kth-smallest",
      prompt: {
        id: "partition sudah jadi. Lengkapi kthSmallest(items, k) yang mengembalikan nilai yang akan ada di index k jika items diurutkan naik, tanpa mengubah items. Sesudah partition, cukup lanjutkan ke sisi yang memuat index k. items tidak kosong dan 0 <= k < items.length. Arrays.copyOf(items, items.length) membuat salinan.",
        en: "partition is ready. Complete kthSmallest(items, k), which returns the value that would be at index k if items were sorted in ascending order, without changing items. After a partition, only continue on the side that holds index k. items is not empty and 0 <= k < items.length. Arrays.copyOf(items, items.length) makes a copy.",
      },
      starter: `${partition}

int kthSmallest(int[] items, int k) {
    return items[k];
}`,
      solution: `${partition}

int kthSmallest(int[] items, int k) {
    int[] a = Arrays.copyOf(items, items.length);
    int low = 0;
    int high = a.length - 1;
    while (low < high) {
        int p = partition(a, low, high);
        if (p == k) return a[p];
        if (k < p) high = p - 1;
        else low = p + 1;
    }
    return a[k];
}`,
      explanation: {
        id: "Pivot di index p sudah berada di posisi akhirnya. Jika p = k, itu jawabannya. Jika k lebih kecil dari p, jawabannya di kiri, selain itu di kanan. Sisi yang lain tidak perlu diurutkan. Kerjakan pada salinan supaya items tidak berubah.",
        en: "The pivot at index p is in its final position. If p = k, it is the answer. If k is smaller than p, the answer is on the left, otherwise on the right. The other side never needs sorting. Work on a copy so items does not change.",
      },
      task: {
        type: "code",
        tests: [
          { call: "kthSmallest(new int[]{9, 4, 8, 6}, 0)", expected: "4" },
          { call: "kthSmallest(new int[]{3, 7, 1, 8, 5}, 2)", expected: "5" },
          { call: "kthSmallest(new int[]{2}, 0)", expected: "2", hidden: true },
          { call: "kthSmallest(new int[]{6, 6, 3, 6}, 3)", expected: "6", hidden: true },
          { call: "kthSmallest(new int[]{-1, 14, -9, 0}, 1)", expected: "-1", hidden: true },
          {
            call: `Optional.of(new int[]{7, 4, 6}).map(a -> kthSmallest(a, 1) + " " + Arrays.toString(a)).get()`,
            expected: `"6 [7, 4, 6]"`,
            hidden: true,
          },
        ],
      },
    },
  ],
};
