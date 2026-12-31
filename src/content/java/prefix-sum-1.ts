import type { LevelContent } from "../types";
import { varying } from "../vary";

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
    {
      ...base,
      id: "java-prefix-sum-1-stale",
      prompt: predict,
      ...varying(
        [5, 3, 8, 2],
        (int) => [int(1, 9), int(1, 9), int(1, 9), int(1, 9)],
        ([a, b, c, extra]) => ({
          explanation: {
            id: `\`prefix\` diisi sebelum \`nums[1]\` diubah, jadi output pertama tetap total lama ${a + b + c}. Membaca \`nums\` langsung memberi ${a + b + c + extra}. \`prefix\` tidak ikut berubah sendiri.`,
            en: `\`prefix\` was filled before \`nums[1]\` changed, so the first output line is still the old total ${a + b + c}. Reading \`nums\` directly gives ${a + b + c + extra}. \`prefix\` does not update by itself.`,
          },
          task: {
            type: "output",
            code: `void main() {
    int[] nums = {${a}, ${b}, ${c}};
    int[] prefix = new int[nums.length + 1];
    for (int i = 0; i < nums.length; i++) {
        prefix[i + 1] = prefix[i] + nums[i];
    }
    nums[1] += ${extra};
    IO.println(prefix[3] - prefix[0]);
    IO.println(nums[0] + nums[1] + nums[2]);
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-prefix-sum-1-recover",
      prompt: {
        id: "Array aslinya tidak terlihat, hanya \`prefix\`-nya. Tulis semua output program, satu baris per \`IO.println()\`.",
        en: "The original array is hidden, only its \`prefix\` is shown. Write everything the program prints, one line per \`IO.println()\`.",
      },
      ...varying(
        [7, 3, 6, 4],
        (int) => {
          // a > down keeps prefix[2] above 0, so reading prefix[3] alone never gives index 2 by accident.
          const down = int(1, 6);
          return [down + int(1, 4), down, int(1, 9), int(1, 9)];
        },
        ([a, down, c, d]) => ({
          explanation: {
            id: `Elemen di index \`i\` adalah \`prefix[i + 1] - prefix[i]\`. Index 1 memberi ${-down}, karena total turun. Index 2 memberi ${c}. Baris output terakhir adalah jumlah index 2 sampai 3, yaitu ${c + d}.`,
            en: `The element at index \`i\` is \`prefix[i + 1] - prefix[i]\`. Index 1 gives ${-down}, because the total goes down. Index 2 gives ${c}. The last output line is the sum of indexes 2 to 3, which is ${c + d}.`,
          },
          task: {
            type: "output",
            code: `void main() {
    int[] prefix = {0, ${a}, ${a - down}, ${a - down + c}, ${a - down + c + d}};
    IO.println(prefix[2] - prefix[1]);
    IO.println(prefix[3] - prefix[2]);
    IO.println(prefix[4] - prefix[2]);
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-prefix-sum-1-suffix",
      prompt: predict,
      ...varying(
        [6, 3, 5],
        (int) => [int(1, 9), int(1, 9), int(1, 9)],
        ([a, b, c]) => ({
          explanation: {
            id: `Ini kebalikan prefix: \`suffix[i]\` adalah jumlah dari index \`i\` sampai akhir, dan diisi dari kanan. Jadi \`suffix[0]\` = ${a + b + c} (semuanya), \`suffix[1]\` = ${b + c}, dan \`suffix[2]\` = ${c}. Kesalahan umum adalah membacanya seperti prefix, dari kiri.`,
            en: `This is the mirror of a prefix: \`suffix[i]\` is the sum from index \`i\` to the end, and it is filled from the right. So \`suffix[0]\` = ${a + b + c} (everything), \`suffix[1]\` = ${b + c} and \`suffix[2]\` = ${c}. The common mistake is to read it from the left like a prefix.`,
          },
          task: {
            type: "output",
            code: `void main() {
    int[] nums = {${a}, ${b}, ${c}};
    int[] suffix = new int[4];
    for (int i = nums.length - 1; i >= 0; i--) {
        suffix[i] = suffix[i + 1] + nums[i];
    }
    IO.println(suffix[0]);
    IO.println(suffix[1]);
    IO.println(suffix[2]);
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-prefix-sum-1-best-stretch",
      prompt: {
        id: "Program ini mencari jumlah terbesar dari elemen yang berurutan. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "This program looks for the largest sum of consecutive elements. Fill in the variables right after the given line has run.",
      },
      ...varying(
        [1, 4, 6, 3, 5],
        (int) => [int(1, 4), int(1, 4), int(3, 9), int(3, 9), int(1, 9)],
        ([a, more, c, d, e]) => ({
          explanation: {
            id: `Jumlah sebuah potongan adalah total sekarang dikurangi total lama, jadi yang terbaik mengurangi total terkecil. Sampai elemen keempat, total terkecil adalah ${-more}. Di elemen keempat \`best\` = ${c + d}, yaitu total ${c + d - more} dikurangi ${-more}. Elemen terakhir menurunkan total, tetapi \`best\` tidak ikut turun.`,
            en: `The sum of a stretch is the current total minus an earlier total, so the best one subtracts the smallest total. Up to the fourth element, the smallest total is ${-more}. At the fourth element \`best\` = ${c + d}, the total ${c + d - more} minus ${-more}. The last element lowers the total, but \`best\` does not go down.`,
          },
          task: {
            type: "trace",
            code: `void main() {
    int[] nums = {${a}, ${-(a + more)}, ${c}, ${d}, ${-e}};
    int total = 0;
    int lowest = 0;
    int best = 0;
    for (int x : nums) {
        total += x;
        best = Math.max(best, total - lowest);
        lowest = Math.min(lowest, total);
    }
}`,
            checkpoints: [
              { line: 9, visit: 2, variables: ["total", "lowest", "best"] },
              { line: 9, visit: 4, variables: ["total", "lowest", "best"] },
              { line: 9, visit: 5, variables: ["total", "lowest", "best"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-prefix-sum-1-even-count",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2].",
        en: "Fill in the variables right after the given line has run. Write an array like [1, 2].",
      },
      ...varying(
        [3, 10, 7, 4, 8],
        (int) => [int(0, 9) * 2 + 1, int(1, 10) * 2, int(1, 20), int(1, 20), int(1, 20)],
        (nums) => {
          const prefix = [0];
          for (const x of nums) prefix.push(prefix[prefix.length - 1] + (x % 2 === 0 ? 1 : 0));
          return {
            explanation: {
              id: `Yang dijumlahkan bukan nilai elemennya, tetapi 1 untuk angka genap dan 0 untuk ganjil. Jadi \`prefix[i]\` adalah banyaknya angka genap di \`i\` elemen pertama, dan hasil akhirnya [${prefix.join(", ")}]. Banyaknya genap di suatu rentang tetap satu pengurangan.`,
              en: `What is added is not the element itself but 1 for an even number and 0 for an odd one. So \`prefix[i]\` is how many even numbers are in the first \`i\` elements, and it ends as [${prefix.join(", ")}]. The even count of any range is still one subtraction.`,
            },
            task: {
              type: "trace",
              code: `void main() {
    int[] nums = {${nums.join(", ")}};
    int[] prefix = new int[nums.length + 1];
    for (int i = 0; i < nums.length; i++) {
        int add = 0;
        if (nums[i] % 2 == 0) {
            add = 1;
        }
        prefix[i + 1] = prefix[i] + add;
    }
}`,
              checkpoints: [
                { line: 9, visit: 2, variables: ["prefix"] },
                { line: 9, visit: 3, variables: ["prefix"] },
                { line: 9, visit: 5, variables: ["prefix"] },
              ],
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-prefix-sum-1-entry-meaning",
      prompt: {
        id: "\`nums\` punya 6 elemen, dan \`prefix\` dibuat dengan 0 di depan.",
        en: "\`nums\` has 6 elements, and \`prefix\` is built with a leading 0.",
      },
      choices: [
        {
          prompt: { id: "\`prefix.length\`", en: "\`prefix.length\`" },
          options: [
            { id: "5", en: "5" },
            { id: "6", en: "6" },
            { id: "7", en: "7" },
          ],
        },
        {
          prompt: { id: "Isi \`prefix[3]\`", en: "What \`prefix[3]\` holds" },
          options: [
            { id: "Jumlah index 0 sampai 3", en: "The sum of indexes 0 to 3" },
            { id: "Jumlah index 0 sampai 2", en: "The sum of indexes 0 to 2" },
            { id: "Jumlah index 1 sampai 3", en: "The sum of indexes 1 to 3" },
            { id: "\`nums[3]\` saja", en: "Only \`nums[3]\`" },
          ],
        },
      ],
      explanation: {
        id: "Ada satu entry untuk setiap elemen, ditambah 0 di depan, jadi panjangnya 7. \`prefix[3]\` adalah jumlah 3 elemen pertama, yaitu index 0, 1, dan 2.",
        en: "There is one entry per element plus the leading 0, so the length is 7. \`prefix[3]\` is the sum of the first 3 elements, which are indexes 0, 1 and 2.",
      },
      task: { type: "choice", answers: [2, 1] },
    },
    {
      ...base,
      id: "java-prefix-sum-1-when",
      prompt: { id: "Pilih jawaban yang paling tepat.", en: "Pick the best answer." },
      choices: [
        {
          prompt: { id: "Kapan array prefix paling berguna?", en: "When does a prefix array help the most?" },
          options: [
            { id: "Menjumlahkan seluruh array satu kali", en: "Adding up the whole array once" },
            { id: "Ribuan pertanyaan jumlah rentang, array tidak berubah", en: "Thousands of range sum questions, the array never changes" },
            { id: "Array diubah sebelum setiap pertanyaan", en: "The array changes before every question" },
          ],
        },
        {
          prompt: { id: "Kamu hanya mencetak saldo terbaru setelah tiap transaksi. Memori tambahan yang cukup?", en: "You only print the latest balance after each transaction. How much extra memory is enough?" },
          options: [
            { id: "O(1), satu variabel", en: "O(1), one variable" },
            { id: "O(n), array prefix", en: "O(n), a prefix array" },
            { id: "O(n²), semua rentang", en: "O(n²), every range" },
          ],
        },
      ],
      explanation: {
        id: "Prefix dibayar sekali lalu dipakai berkali-kali. Untuk satu jumlah, satu loop sudah cukup, dan kalau array sering berubah prefix harus dibangun ulang. Total lama tidak pernah dibaca lagi saat hanya mencetak saldo, jadi satu variabel cukup.",
        en: "A prefix is paid for once and used many times. For a single sum one loop is enough, and if the array keeps changing the prefix must be rebuilt. Old totals are never read again when you only print the balance, so one variable is enough.",
      },
      task: { type: "choice", answers: [1, 0] },
    },
    {
      ...base,
      id: "java-prefix-sum-1-ways-to-split",
      prompt: {
        id: "\`nums\` dipotong menjadi bagian kiri dan kanan yang keduanya tidak kosong. Tulis \`waysToSplit(int[] nums)\` yang mengembalikan banyaknya titik potong di mana jumlah kiri lebih besar atau sama dengan jumlah kanan. Kalau elemennya kurang dari 2, hasilnya 0. Angka boleh negatif, dan semua jumlah muat di \`int\`.",
        en: "\`nums\` is cut into a left and a right part, both non-empty. Write \`waysToSplit(int[] nums)\`, which returns how many cut points give a left sum greater than or equal to the right sum. With fewer than 2 elements the result is 0. Numbers may be negative, and every sum fits in an \`int\`.",
      },
      starter: `int waysToSplit(int[] nums) {
    return 0;
}`,
      solution: `int waysToSplit(int[] nums) {
    int total = 0;
    for (int x : nums) {
        total += x;
    }
    int left = 0;
    int ways = 0;
    for (int i = 0; i < nums.length - 1; i++) {
        left += nums[i];
        if (left >= total - left) {
            ways++;
        }
    }
    return ways;
}`,
      explanation: {
        id: "Hitung total sekali. Saat berjalan, jumlah kanan adalah \`total - left\`, tanpa menjumlahkan ulang. Loop berhenti sebelum elemen terakhir supaya bagian kanan tidak kosong.",
        en: "Compute the total once. While walking, the right sum is \`total - left\`, with no adding up again. The loop stops before the last element so the right part is never empty.",
      },
      task: {
        type: "code",
        tests: [
          { call: "waysToSplit(new int[]{3, 1, 2})", expected: "2" },
          { call: "waysToSplit(new int[]{1, 2, 9})", expected: "0" },
          { call: "waysToSplit(new int[]{})", expected: "0", hidden: true },
          { call: "waysToSplit(new int[]{5})", expected: "0", hidden: true },
          { call: "waysToSplit(new int[]{0, 0, 0})", expected: "2", hidden: true },
          { call: "waysToSplit(new int[]{-2, 1, -3})", expected: "2", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-prefix-sum-1-fix-highest",
      prompt: {
        id: "Pendaki mulai di ketinggian 0, dan tiap elemen \`gains\` adalah perubahan ketinggian. \`highestPoint(int[] gains)\` harus mengembalikan ketinggian tertinggi yang pernah dicapai, termasuk titik awal. Kalau \`gains\` kosong, hasilnya 0. Kode ini salah. Perbaiki.",
        en: "A hiker starts at height 0, and each element of \`gains\` is a change in height. \`highestPoint(int[] gains)\` must return the highest height ever reached, including the start. With empty \`gains\` the result is 0. This code is wrong. Fix it.",
      },
      starter: `int highestPoint(int[] gains) {
    int height = 0;
    int best = gains[0];
    for (int gain : gains) {
        height += gain;
        best = Math.max(best, height);
    }
    return best;
}`,
      solution: `int highestPoint(int[] gains) {
    int height = 0;
    int best = 0;
    for (int gain : gains) {
        height += gain;
        best = Math.max(best, height);
    }
    return best;
}`,
      explanation: {
        id: "Ketinggian adalah running total, dan 0 di depan juga salah satu entry-nya. Karena \`best\` mulai dari \`gains[0]\`, titik awal terlewat saat semua total negatif, dan \`gains\` kosong menimbulkan \`ArrayIndexOutOfBoundsException\`.",
        en: "The height is a running total, and the leading 0 is one of its entries. Because \`best\` starts at \`gains[0]\`, the start is missed when every total is negative, and empty \`gains\` raises \`ArrayIndexOutOfBoundsException\`.",
      },
      task: {
        type: "code",
        tests: [
          { call: "highestPoint(new int[]{-5, 1, 5, 0, -7})", expected: "1" },
          { call: "highestPoint(new int[]{-4, -3, -2})", expected: "0" },
          { call: "highestPoint(new int[]{})", expected: "0", hidden: true },
          { call: "highestPoint(new int[]{2, 3})", expected: "5", hidden: true },
          { call: "highestPoint(new int[]{-1})", expected: "0", hidden: true },
        ],
      },
    },
  ],
};
