import type { LevelContent } from "../types";

const base = { version: 1, level: "prefix-sum-1" };
const predict = {
  id: "Tulis semua output program, satu baris per `IO.println()`.",
  en: "Write everything the program prints, one line per `IO.println()`.",
};

export const prefixSum1: LevelContent = {
  lesson: {
    level: "prefix-sum-1",
    sections: [
      {
        title: { id: "Penunjuk jarak di jalan", en: "Distance markers on a road" },
        body: {
          id: "Di jalan tol ada papan kilometer. Untuk tahu jarak dari kilometer 12 ke kilometer 30, kamu tidak mengukur ulang jalannya. Kamu cukup mengurangkan: 30 - 12 = 18.\n\nPrefix sum membuat papan seperti itu untuk array. Setiap entry menyimpan running total, yaitu jumlah semua elemen sampai titik tertentu. Setelah itu, jumlah bagian mana pun didapat dari satu pengurangan.\n\nIni berguna saat ada banyak pertanyaan tentang jumlah rentang pada array yang sama dan array itu tidak berubah.",
          en: "A highway has kilometer markers. To learn the distance from kilometer 12 to kilometer 30, you do not measure the road again. You just subtract: 30 - 12 = 18.\n\nA prefix sum builds such markers for an array. Each entry stores a running total, the sum of all elements up to a point. After that, the sum of any part takes one subtraction.\n\nThis helps when there are many range sum questions about the same array and the array does not change.",
        },
      },
      {
        title: { id: "Membangun dengan 0 di depan", en: "Building with a leading 0" },
        body: {
          id: "Buat `int[] prefix = new int[nums.length + 1]`. Array baru berisi 0, jadi `prefix[0]` sudah 0. Lalu untuk setiap index `i`, isi `prefix[i + 1] = prefix[i] + nums[i]`.\n\nArtinya `prefix[i]` adalah jumlah `i` elemen pertama. Jumlah dari index `l` sampai `r`, keduanya termasuk, adalah `prefix[r + 1] - prefix[l]`.\n\nAngka 0 di depan membuat rumus itu juga berlaku saat `l` bernilai 0, tanpa kasus khusus.",
          en: "Create `int[] prefix = new int[nums.length + 1]`. A new array holds zeros, so `prefix[0]` is already 0. Then for every index `i`, set `prefix[i + 1] = prefix[i] + nums[i]`.\n\nSo `prefix[i]` is the sum of the first `i` elements. The sum from index `l` to `r`, both included, is `prefix[r + 1] - prefix[l]`.\n\nThe leading 0 makes the formula work when `l` is 0 too, with no special case.",
        },
      },
      {
        title: { id: "Telusuri satu program", en: "Trace one program" },
        body: {
          id: "Baris 4 sampai 6 mengisi `prefix`. Dari `[0, 0, 0, 0, 0]`, ia menjadi `[0, 2, 0, 0, 0]`, lalu `[0, 2, 7, 0, 0]`, `[0, 2, 7, 8, 0]`, dan `[0, 2, 7, 8, 12]`.\n\nBaris 7 menanyakan index 1 sampai 2, yaitu `prefix[3] - prefix[1]` = 8 - 2 = 6. Cocok dengan 5 + 1.\n\nBaris 8 menanyakan seluruh array, yaitu `prefix[4] - prefix[0]` = 12.",
          en: "Lines 4 to 6 fill `prefix`. From `[0, 0, 0, 0, 0]` it becomes `[0, 2, 0, 0, 0]`, then `[0, 2, 7, 0, 0]`, `[0, 2, 7, 8, 0]` and `[0, 2, 7, 8, 12]`.\n\nLine 7 asks for indexes 1 to 2, which is `prefix[3] - prefix[1]` = 8 - 2 = 6. That matches 5 + 1.\n\nLine 8 asks for the whole array, `prefix[4] - prefix[0]` = 12.",
        },
        code: `void main() {
    int[] nums = {2, 5, 1, 4};
    int[] prefix = new int[nums.length + 1];
    for (int i = 0; i < nums.length; i++) {
        prefix[i + 1] = prefix[i] + nums[i];
    }
    IO.println(prefix[3] - prefix[1]);
    IO.println(prefix[4] - prefix[0]);
}`,
      },
      {
        title: { id: "Biaya dan pilihan", en: "Cost and choices" },
        body: {
          id: "Membangun `prefix` butuh O(n) waktu dan O(n) memori tambahan. Setiap pertanyaan lalu O(1). Untuk `q` pertanyaan totalnya O(n + q). Tanpa prefix, menjumlahkan ulang dengan loop untuk setiap pertanyaan bisa mencapai O(n * q).\n\nKalau kamu hanya butuh total yang sedang berjalan, misalnya memantau saldo, satu variabel sudah cukup dan memorinya O(1). Array prefix diperlukan saat total lama dibaca lagi.\n\nKalau isi `nums` diubah, `prefix` menjadi usang dan harus dibangun ulang. Kalau totalnya bisa melewati sekitar 2 miliar, pakai `long[]`, karena `int` akan overflow tanpa error.",
          en: "Building `prefix` takes O(n) time and O(n) extra memory. Each query is then O(1). For `q` queries the total is O(n + q). Without prefix, adding up again with a loop for every query can reach O(n * q).\n\nIf you only need the current total, for example to watch a balance, one variable is enough and the memory is O(1). The prefix array is needed when old totals are read again.\n\nIf `nums` changes, `prefix` is out of date and must be rebuilt. If totals can pass about 2 billion, use `long[]`, because an `int` overflows with no error.",
        },
      },
      {
        title: { id: "Kesalahan yang sering terjadi", en: "Common mistakes" },
        body: {
          id: "Menulis `prefix[r] - prefix[l]` membuat `nums[r]` tertinggal. Lupa 0 di depan menggeser semua index. Tanpa 0 itu, `prefix[l - 1]` saat `l = 0` menjadi `prefix[-1]`, dan program berhenti dengan `ArrayIndexOutOfBoundsException`.\n\nUji rumusmu pada rentang satu elemen, rentang dari index 0, dan seluruh array. Ketiga kasus ini cepat dihitung dengan tangan.",
          en: "Writing `prefix[r] - prefix[l]` leaves out `nums[r]`. Forgetting the leading 0 shifts every index. Without that 0, `prefix[l - 1]` with `l = 0` becomes `prefix[-1]`, and the program stops with `ArrayIndexOutOfBoundsException`.\n\nTest your formula on a one element range, a range from index 0 and the whole array. These three cases are quick to add by hand.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "java-prefix-sum-1-build",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2].",
        en: "Fill in the variables right after the given line has run. Write an array like [1, 2].",
      },
      explanation: {
        id: "`prefix` dimulai dengan semua 0. Setiap putaran mengisi satu posisi, `prefix[i + 1]`, dengan total elemen sampai index `i`. Posisi setelahnya masih 0. Angka negatif membuat totalnya turun.",
        en: "`prefix` starts with all zeros. Each turn fills one position, `prefix[i + 1]`, with the total of the elements up to index `i`. The positions after it are still 0. A negative number makes the total go down.",
      },
      task: {
        type: "trace",
        code: `void main() {
    int[] nums = {6, -3, 2, 5};
    int[] prefix = new int[nums.length + 1];
    for (int i = 0; i < nums.length; i++) {
        prefix[i + 1] = prefix[i] + nums[i];
    }
}`,
        checkpoints: [
          { line: 5, visit: 1, variables: ["prefix"] },
          { line: 5, visit: 2, variables: ["prefix"] },
          { line: 5, visit: 4, variables: ["prefix"] },
        ],
      },
    },
    {
      ...base,
      id: "java-prefix-sum-1-formula",
      prompt: {
        id: "`prefix[0] = 0` dan `prefix[i + 1] = prefix[i] + nums[i]`. Rumus mana yang memberi jumlah `nums` dari index `l` sampai `r`, keduanya termasuk (`0 <= l <= r < nums.length`)?",
        en: "`prefix[0] = 0` and `prefix[i + 1] = prefix[i] + nums[i]`. Which formula gives the sum of `nums` from index `l` to `r`, both included (`0 <= l <= r < nums.length`)?",
      },
      choices: [
        {
          prompt: { id: "Rumus", en: "Formula" },
          options: [
            { id: "`prefix[r] - prefix[l]`", en: "`prefix[r] - prefix[l]`" },
            { id: "`prefix[r + 1] - prefix[l]`", en: "`prefix[r + 1] - prefix[l]`" },
            { id: "`prefix[r] - prefix[l - 1]`", en: "`prefix[r] - prefix[l - 1]`" },
            { id: "`prefix[r + 1] - prefix[l + 1]`", en: "`prefix[r + 1] - prefix[l + 1]`" },
          ],
        },
      ],
      explanation: {
        id: "`prefix[r + 1]` adalah jumlah index 0 sampai `r`, dan `prefix[l]` adalah jumlah semua elemen sebelum `l`. Selisihnya tepat index `l` sampai `r`. `prefix[r] - prefix[l]` melewatkan `nums[r]`.",
        en: "`prefix[r + 1]` is the sum of indexes 0 to `r`, and `prefix[l]` is the sum of everything before `l`. The difference is exactly indexes `l` to `r`. `prefix[r] - prefix[l]` leaves out `nums[r]`.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "java-prefix-sum-1-count",
      prompt: {
        id: "Hitung hanya pemanggilan `IO.println()` saat `work(n)` dipanggil sekali. Berapa jumlahnya untuk n = 7, apa rumusnya, dan bagaimana pertumbuhannya?",
        en: "Count only the `IO.println()` calls when `work(n)` is called once. How many are there for n = 7, what is the formula, and how does it grow?",
      },
      explanation: {
        id: "Loop pertama mengisi `prefix` dengan n output, lalu loop kedua menjawab n pertanyaan dengan satu output masing-masing. Totalnya 2n, linear. Tanpa prefix, menjawab setiap pertanyaan dengan loop akan menambah kerja sampai kuadratik.",
        en: "The first loop fills `prefix` with n lines of output, and the second answers n queries with one line each. The total is 2n, linear. Without prefix, answering each query with a loop would push the work to quadratic.",
      },
      task: {
        type: "complexity",
        code: `void work(int n) {
    int[] prefix = new int[n + 1];
    for (int i = 0; i < n; i++) {
        prefix[i + 1] = prefix[i] + i;
        IO.println("build " + i);
    }
    for (int r = 0; r < n; r++) {
        IO.println("query " + (prefix[r + 1] - prefix[0]));
    }
}`,
        call: "work(n)",
        n: 7,
        formula: "2n",
        growth: "linear",
      },
    },
    {
      ...base,
      id: "java-prefix-sum-1-balance",
      prompt: predict,
      explanation: {
        id: "`left` adalah jumlah sebelum index `i`, dan `right` adalah total dikurangi `left` dan `nums[i]`. Keduanya sama hanya di index 2, yaitu 6 dan 6. `left` baru ditambah setelah pemeriksaan.",
        en: "`left` is the sum before index `i`, and `right` is the total minus `left` and `nums[i]`. They are equal only at index 2, where both are 6. `left` is increased only after the check.",
      },
      task: {
        type: "output",
        code: `void main() {
    int[] nums = {2, 4, 6, 3, 3};
    int total = 0;
    for (int x : nums) {
        total += x;
    }
    int left = 0;
    for (int i = 0; i < nums.length; i++) {
        int right = total - left - nums[i];
        if (left == right) {
            IO.println("balance " + i + " " + left);
        }
        left += nums[i];
    }
    IO.println(left);
}`,
      },
    },
    {
      ...base,
      id: "java-prefix-sum-1-range-sums",
      prompt: {
        id: "Tulis `rangeSums(int[] nums, int[][] queries)`. Setiap query adalah `{l, r}` dengan `0 <= l <= r < nums.length`, dan hasilnya adalah jumlah `nums` dari `l` sampai `r`, keduanya termasuk. Kembalikan `int[]` berisi hasil sesuai urutan query. Semua jumlah muat di `int`. Solusimu harus O(n + q), dengan q banyaknya query. Menjumlahkan ulang setiap query akan melewati batas operasi pada input besar.",
        en: "Write `rangeSums(int[] nums, int[][] queries)`. Each query is `{l, r}` with `0 <= l <= r < nums.length`, and its result is the sum of `nums` from `l` to `r`, both included. Return an `int[]` with the results in query order. Every sum fits in an `int`. Your solution must be O(n + q), where q is the number of queries. Adding up every query again will exceed the operation limit on large input.",
      },
      starter: `int[] rangeSums(int[] nums, int[][] queries) {
    return new int[0];
}`,
      solution: `int[] rangeSums(int[] nums, int[][] queries) {
    int[] prefix = new int[nums.length + 1];
    for (int i = 0; i < nums.length; i++) {
        prefix[i + 1] = prefix[i] + nums[i];
    }
    int[] result = new int[queries.length];
    for (int i = 0; i < queries.length; i++) {
        result[i] = prefix[queries[i][1] + 1] - prefix[queries[i][0]];
    }
    return result;
}`,
      explanation: {
        id: "Bangun `prefix` sekali, lalu setiap query hanya satu pengurangan. Pakai `prefix[r + 1]` supaya `nums[r]` ikut terhitung.",
        en: "Build `prefix` once, then each query is a single subtraction. Use `prefix[r + 1]` so that `nums[r]` is included.",
      },
      task: {
        type: "code",
        tests: [
          { call: "rangeSums(new int[]{2, 4, 6}, new int[][]{{0, 1}, {1, 2}})", expected: "new int[]{6, 10}" },
          { call: "rangeSums(new int[]{5, 1}, new int[][]{{0, 1}})", expected: "new int[]{6}" },
          { call: "rangeSums(new int[]{}, new int[][]{})", expected: "new int[]{}", hidden: true },
          { call: "rangeSums(new int[]{7}, new int[][]{{0, 0}})", expected: "new int[]{7}", hidden: true },
          { call: "rangeSums(new int[]{-3, 3, -3}, new int[][]{{0, 2}, {1, 1}, {1, 1}})", expected: "new int[]{-3, 3, 3}", hidden: true },
          {
            call: "rangeSums(IntStream.range(0, 8000).map(i -> 1).toArray(), IntStream.range(0, 5000).mapToObj(i -> new int[]{0, 7999}).toArray(int[][]::new))[4999]",
            expected: "8000",
            hidden: true,
          },
        ],
      },
    },
    {
      ...base,
      id: "java-prefix-sum-1-first-negative",
      prompt: {
        id: "Sebuah saldo mulai dari `start`, lalu setiap elemen `changes` ditambahkan berurutan. Tulis `firstNegative(int start, int[] changes)` yang mengembalikan index perubahan pertama yang membuat saldo di bawah 0. Saldo tepat 0 tidak dihitung. Kalau tidak pernah, kembalikan -1. `start` >= 0, dan saldo selalu muat di `int`.",
        en: "A balance begins at `start`, then each element of `changes` is added in order. Write `firstNegative(int start, int[] changes)`, which returns the index of the first change that makes the balance drop below 0. A balance of exactly 0 does not count. Return -1 when it never happens. `start` >= 0, and the balance always fits in an `int`.",
      },
      starter: `int firstNegative(int start, int[] changes) {
    return -1;
}`,
      solution: `int firstNegative(int start, int[] changes) {
    int balance = start;
    for (int i = 0; i < changes.length; i++) {
        balance += changes[i];
        if (balance < 0) {
            return i;
        }
    }
    return -1;
}`,
      explanation: {
        id: "Saldo adalah running total yang dimulai dari `start`. Cukup satu variabel, karena kita tidak perlu membaca total lama. Periksa setelah menambahkan, dan pakai `< 0`, bukan `<= 0`.",
        en: "The balance is a running total that starts at `start`. One variable is enough because old totals are never read again. Check after adding, and use `< 0`, not `<= 0`.",
      },
      task: {
        type: "code",
        tests: [
          { call: "firstNegative(5, new int[]{-2, -4, 10})", expected: "1" },
          { call: "firstNegative(1, new int[]{2, 3})", expected: "-1" },
          { call: "firstNegative(0, new int[]{})", expected: "-1", hidden: true },
          { call: "firstNegative(3, new int[]{-3})", expected: "-1", hidden: true },
          { call: "firstNegative(0, new int[]{-1})", expected: "0", hidden: true },
          { call: "firstNegative(2, new int[]{-2, 5, -5, -1})", expected: "3", hidden: true },
        ],
      },
    },
  ],
};
