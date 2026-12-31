import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "sliding-window-1" };
const predict = {
  id: "Tulis semua output program, satu baris per `IO.println()`.",
  en: "Write everything the program prints, one line per `IO.println()`.",
};

export const slidingWindow1: LevelContent = {
  lesson: {
    level: "sliding-window-1",
    sections: [
      {
        title: { id: "Jendela yang bergeser", en: "A window that slides" },
        body: {
          id: "Bayangkan kamu duduk di kereta dan melihat deretan rumah lewat jendela. Saat kereta maju, satu rumah baru muncul di depan dan satu rumah lama hilang di belakang. Rumah di tengah tetap terlihat.\n\nSliding window memakai ide yang sama untuk subarray, yaitu elemen yang berurutan di dalam array. Pada fixed window, ukurannya selalu `k`. Contoh pertanyaannya: berapa jumlah terbesar dari 3 angka berurutan?\n\nCara polos menjumlahkan ulang setiap window dari awal. Untuk `n` elemen ada `n - k + 1` window, dan tiap window butuh `k` langkah. Totalnya bisa sebesar O(n * k).",
          en: "Picture yourself on a train, watching a row of houses through the window. As the train moves, one new house appears in front and one old house disappears behind. The houses in the middle stay visible.\n\nA sliding window uses the same idea for subarrays, which are consecutive elements of an array. In a fixed window the size is always `k`. An example question: what is the largest sum of 3 consecutive numbers?\n\nThe plain way adds up every window from scratch. For `n` elements there are `n - k + 1` windows, and each one takes `k` steps. The total can be as large as O(n * k).",
        },
      },
      {
        title: { id: "Cukup dua operasi", en: "Only two operations" },
        body: {
          id: "Dua window yang bersebelahan hampir sama. Bedanya hanya satu elemen yang masuk dan satu elemen yang keluar.\n\nJadi hitung jumlah window pertama sekali. Untuk setiap geseran, tambahkan `nums[right]` dan kurangi `nums[right - k]`. Di sini `right` adalah index ujung kanan yang baru.\n\nWindow pertama butuh `k` langkah, lalu setiap geseran butuh waktu tetap. Totalnya O(n), berapa pun `k`. Memori tambahannya O(1), karena kita hanya menyimpan jumlah dan jawaban terbaik.",
          en: "Two neighboring windows are almost the same. The only difference is one element coming in and one going out.\n\nSo compute the sum of the first window once. For every slide, add `nums[right]` and subtract `nums[right - k]`. Here `right` is the index of the new right end.\n\nThe first window takes `k` steps, and every slide takes constant time. The total is O(n), whatever `k` is. The extra memory is O(1), because we store only the sum and the best answer.",
        },
      },
      {
        title: { id: "Telusuri satu program", en: "Trace one program" },
        body: {
          id: "Pada program ini `k` bernilai 2. Baris 3 mengisi `total` dengan window pertama, yaitu 4 + 1 = 5. Baris 4 menyalinnya ke `best`.\n\nSaat `right` bernilai 2, baris 6 menambahkan 5 dan mengurangi 4, jadi `total` menjadi 6. Saat `right` bernilai 3, masuk 2 dan keluar 1, jadi `total` menjadi 7. Saat `right` bernilai 4, masuk 6 dan keluar 5, jadi `total` menjadi 8.\n\nBaris 7 menyimpan jumlah terbesar. Program mencetak 8.",
          en: "In this program `k` is 2. Line 3 fills `total` with the first window, 4 + 1 = 5. Line 4 copies it into `best`.\n\nWhen `right` is 2, line 6 adds 5 and subtracts 4, so `total` becomes 6. When `right` is 3, 2 comes in and 1 goes out, so `total` becomes 7. When `right` is 4, 6 comes in and 5 goes out, so `total` becomes 8.\n\nLine 7 keeps the largest sum. The program prints 8.",
        },
        code: `void main() {
    int[] nums = {4, 1, 5, 2, 6};
    int total = nums[0] + nums[1];
    int best = total;
    for (int right = 2; right < nums.length; right++) {
        total += nums[right] - nums[right - 2];
        best = Math.max(best, total);
    }
    IO.println(best);
}`,
      },
      {
        title: { id: "Kesalahan yang sering terjadi", en: "Common mistakes" },
        body: {
          id: "Pertama, salah mengambil elemen yang keluar. Yang keluar adalah index `right - k`, bukan `right - k + 1`. Kalau indexnya menjadi negatif atau terlalu besar, program berhenti dengan `ArrayIndexOutOfBoundsException`.\n\nKedua, memulai `best` dari 0. Kalau semua angka negatif, 0 lebih besar dari semua window, padahal tidak ada window berjumlah 0. Mulai dari jumlah window pertama.\n\nKetiga, lupa kasus `k` lebih besar dari panjang array. Di situ tidak ada window sama sekali, jadi tentukan apa yang harus dikembalikan.",
          en: "First, taking the wrong leaving element. The one that leaves is at index `right - k`, not `right - k + 1`. If an index becomes negative or too large, the program stops with `ArrayIndexOutOfBoundsException`.\n\nSecond, starting `best` at 0. When all numbers are negative, 0 beats every window, yet no window adds up to 0. Start from the sum of the first window.\n\nThird, forgetting the case where `k` is larger than the array. There is no window at all, so decide what to return.",
        },
      },
      {
        title: { id: "Ringkasan", en: "Summary" },
        body: {
          id: "Pakai fixed window saat soal menyebut ukuran yang tetap dan elemen yang berurutan. Hitung window pertama, geser dengan satu masuk dan satu keluar, lalu perbarui jawaban setelah window berukuran `k`.\n\nKalau nilainya besar, jumlahnya bisa melewati batas `int`. Pakai `long` untuk jumlah seperti itu.",
          en: "Use a fixed window when the problem gives a set size and consecutive elements. Compute the first window, slide with one in and one out, and update the answer once the window has size `k`.\n\nWith large values the sum can pass the limit of `int`. Use `long` for such a sum.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "java-sliding-window-1-slide-sum",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "Fill in the variables right after the given line has run.",
      },
      explanation: {
        id: "Window awal berisi 5, 1, 6 dengan jumlah 12. Setiap geseran menambah elemen baru di kanan dan mengurangi elemen yang keluar di kiri. `best` hanya berubah kalau `total` lebih besar, jadi ia bisa tetap saat `total` turun.",
        en: "The first window holds 5, 1, 6 with sum 12. Each slide adds the new element on the right and subtracts the one leaving on the left. `best` changes only when `total` is larger, so it can stay while `total` drops.",
      },
      task: {
        type: "trace",
        code: `void main() {
    int[] nums = {5, 1, 6, 2, 9, 3};
    int k = 3;
    int total = 0;
    for (int i = 0; i < k; i++) {
        total += nums[i];
    }
    int best = total;
    for (int right = k; right < nums.length; right++) {
        total += nums[right] - nums[right - k];
        best = Math.max(best, total);
    }
}`,
        checkpoints: [
          { line: 11, visit: 1, variables: ["total", "best"] },
          { line: 11, visit: 2, variables: ["total", "best"] },
          { line: 11, visit: 3, variables: ["total", "best"] },
        ],
      },
    },
    {
      ...base,
      id: "java-sliding-window-1-leaving",
      prompt: {
        id: "Sebuah window berukuran `k` digeser sehingga ujung kanan barunya ada di index `right` (`right >= k`). Index elemen mana yang keluar dari window?",
        en: "A window of size `k` slides so that its new right end is at index `right` (`right >= k`). Which index leaves the window?",
      },
      choices: [
        {
          prompt: { id: "Index yang keluar", en: "Leaving index" },
          options: [
            { id: "`right - k + 1`", en: "`right - k + 1`" },
            { id: "`right - 1`", en: "`right - 1`" },
            { id: "`right - k`", en: "`right - k`" },
            { id: "`k - 1`", en: "`k - 1`" },
          ],
        },
      ],
      explanation: {
        id: "Window baru berisi index `right - k + 1` sampai `right`, yaitu tepat `k` elemen. Elemen tepat sebelum awal window itu, yaitu `right - k`, baru saja keluar. `right - k + 1` adalah elemen pertama yang masih di dalam.",
        en: "The new window holds indexes `right - k + 1` through `right`, exactly `k` elements. The one just before that start, `right - k`, has just left. `right - k + 1` is the first element still inside.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "java-sliding-window-1-vowels",
      prompt: predict,
      explanation: {
        id: "`vowels.indexOf(ch) >= 0` berarti `ch` adalah huruf vokal. Window berukuran 3 pertama selesai saat `i` bernilai 2, jadi output pertama terjadi di sana. Setelah itu huruf yang keluar dikurangi sebelum dicetak. Teks 6 huruf punya 6 - 3 + 1 = 4 window.",
        en: "`vowels.indexOf(ch) >= 0` means that `ch` is a vowel. The first window of size 3 is complete when `i` is 2, so the first output happens there. From then on the leaving letter is subtracted before printing. A text of 6 letters has 6 - 3 + 1 = 4 windows.",
      },
      task: {
        type: "output",
        code: `void main() {
    String text = "kelapa";
    String vowels = "aiueo";
    int count = 0;
    for (int i = 0; i < text.length(); i++) {
        if (vowels.indexOf(text.charAt(i)) >= 0) {
            count++;
        }
        if (i >= 3 && vowels.indexOf(text.charAt(i - 3)) >= 0) {
            count--;
        }
        if (i >= 2) {
            IO.println((i - 2) + " " + count);
        }
    }
}`,
      },
    },
    {
      ...base,
      id: "java-sliding-window-1-wrong-leaver",
      prompt: predict,
      explanation: {
        id: "Kode ini punya bug: yang dikurangi `nums[right - k + 1]`, padahal seharusnya `nums[right - k]`. Pada `right` = 2, `total` = 6 + 6 - 2 = 10, lalu pada `right` = 3 menjadi 10 + 1 - 6 = 5. Jumlah window yang benar adalah 8 dan 7.",
        en: "This code has a bug: it subtracts `nums[right - k + 1]` but should subtract `nums[right - k]`. At `right` = 2, `total` = 6 + 6 - 2 = 10, and at `right` = 3 it becomes 10 + 1 - 6 = 5. The correct window sums are 8 and 7.",
      },
      task: {
        type: "output",
        code: `void main() {
    int[] nums = {4, 2, 6, 1};
    int k = 2;
    int total = nums[0] + nums[1];
    IO.println(total);
    for (int right = k; right < nums.length; right++) {
        total += nums[right] - nums[right - k + 1];
        IO.println(total);
    }
}`,
      },
    },
    {
      ...base,
      id: "java-sliding-window-1-max-sum",
      prompt: {
        id: "Tulis `maxSum(int[] nums, int k)` yang mengembalikan jumlah terbesar dari `k` elemen yang berurutan. `k` >= 1. Angka boleh negatif, dan semua jumlah muat di `int`. Kalau `k` lebih besar dari panjang `nums`, kembalikan `null`. Karena itu tipe hasilnya `Integer`, bukan `int`. Solusimu harus O(n). Menghitung ulang setiap window akan melewati batas operasi pada input besar.",
        en: "Write `maxSum(int[] nums, int k)`, which returns the largest sum of `k` consecutive elements. `k` >= 1. Numbers may be negative, and every sum fits in an `int`. When `k` is larger than the length of `nums`, return `null`. That is why the return type is `Integer`, not `int`. Your solution must be O(n). Recomputing every window will exceed the operation limit on large input.",
      },
      starter: `Integer maxSum(int[] nums, int k) {
    return 0;
}`,
      solution: `Integer maxSum(int[] nums, int k) {
    if (k > nums.length) {
        return null;
    }
    int total = 0;
    for (int i = 0; i < k; i++) {
        total += nums[i];
    }
    int best = total;
    for (int right = k; right < nums.length; right++) {
        total += nums[right] - nums[right - k];
        best = Math.max(best, total);
    }
    return best;
}`,
      explanation: {
        id: "Hitung window pertama sekali, lalu perbarui dengan satu penambahan dan satu pengurangan. Mulai `best` dari window pertama, bukan 0, supaya array yang semuanya negatif tetap benar.",
        en: "Compute the first window once, then update it with one addition and one subtraction. Start `best` from the first window, not 0, so an all-negative array is still right.",
      },
      task: {
        type: "code",
        tests: [
          { call: "maxSum(new int[]{2, 1, 5, 1, 3}, 2)", expected: "6" },
          { call: "maxSum(new int[]{4, 4, 4}, 3)", expected: "12" },
          { call: "Arrays.asList(maxSum(new int[]{-5, -2, -9}, 2), maxSum(new int[]{7}, 1))", expected: "Arrays.asList(-7, 7)", hidden: true },
          { call: "Arrays.asList(maxSum(new int[]{}, 1), maxSum(new int[]{1, 2}, 3))", expected: "Arrays.asList(null, null)", hidden: true },
          { call: "maxSum(new int[10000], 5000)", expected: "0", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-sliding-window-1-count-windows",
      prompt: {
        id: "Tulis `countAbove(int[] nums, int k, int limit)` yang mengembalikan banyaknya window berukuran `k` (`k` >= 1) dengan jumlah lebih besar dari `limit`. Jumlah yang sama dengan `limit` tidak dihitung. Jumlah setiap window muat di `int`. Kalau tidak ada window berukuran `k`, hasilnya 0.",
        en: "Write `countAbove(int[] nums, int k, int limit)`, which returns how many windows of size `k` (`k` >= 1) have a sum greater than `limit`. A sum equal to `limit` does not count. Every window sum fits in an `int`. When there is no window of size `k`, the result is 0.",
      },
      starter: `int countAbove(int[] nums, int k, int limit) {
    return 0;
}`,
      solution: `int countAbove(int[] nums, int k, int limit) {
    int total = 0;
    int count = 0;
    for (int right = 0; right < nums.length; right++) {
        total += nums[right];
        if (right >= k) {
            total -= nums[right - k];
        }
        if (right >= k - 1 && total > limit) {
            count++;
        }
    }
    return count;
}`,
      explanation: {
        id: "Satu loop cukup: tambah elemen kanan, buang elemen kiri setelah window penuh, lalu periksa hanya window yang sudah berukuran `k`. Memeriksa window yang belum penuh bisa membuat hitungannya salah.",
        en: "One loop is enough: add the right element, drop the left one once the window is full, then check only windows of size `k`. Checking windows that are not full yet can give a wrong count.",
      },
      task: {
        type: "code",
        tests: [
          { call: "countAbove(new int[]{1, 4, 2, 6}, 2, 5)", expected: "2" },
          { call: "countAbove(new int[]{5, 5, 5}, 1, 4)", expected: "3" },
          { call: "countAbove(new int[]{}, 2, 0)", expected: "0", hidden: true },
          { call: "countAbove(new int[]{9}, 2, 0)", expected: "0", hidden: true },
          { call: "countAbove(new int[]{9, 0, 0}, 2, 5)", expected: "1", hidden: true },
          { call: "countAbove(new int[]{-3, -1, -2}, 2, -4)", expected: "1", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-sliding-window-1-from-zero",
      prompt: {
        id: `Tulis semua output program, satu baris per \`IO.println()\`.`,
        en: `Write everything the program prints, one line per \`IO.println()\`.`,
      },
      ...varying(
        [2, 6, 3, 1],
        (int) => [int(1, 9), int(1, 9), int(1, 9), int(1, 9)],
        ([a, b, c, d]) => {
          const best = -Math.min(a + b, b + c, c + d);
          return {
            explanation: {
              id: `Jumlah ketiga window adalah -${a + b}, -${b + c}, dan -${c + d}, semuanya negatif. \`fromZero\` mulai dari 0, yang lebih besar dari semuanya, jadi tetap 0 padahal tidak ada window berjumlah 0. \`fromFirst\` mulai dari window pertama dan memberi jawaban yang benar, ${best}.`,
              en: `The three window sums are -${a + b}, -${b + c} and -${c + d}, all negative. \`fromZero\` starts at 0, which beats all of them, so it stays 0 although no window adds up to 0. \`fromFirst\` starts from the first window and gives the right answer, ${best}.`,
            },
            task: {
              type: "output",
              code: `void main() {
    int[] nums = {-${a}, -${b}, -${c}, -${d}};
    int total = nums[0] + nums[1];
    int fromZero = 0;
    int fromFirst = total;
    for (int right = 2; right < nums.length; right++) {
        total += nums[right] - nums[right - 2];
        fromZero = Math.max(fromZero, total);
        fromFirst = Math.max(fromFirst, total);
    }
    IO.println(fromZero + " " + fromFirst);
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-sliding-window-1-average",
      prompt: {
        id: `Rata-rata window terbesar berasal dari window dengan jumlah terbesar, jadi cukup membagi sekali di akhir. Tulis semua output program, satu baris per \`IO.println()\`.`,
        en: `The largest window average comes from the window with the largest sum, so one division at the end is enough. Write everything the program prints, one line per \`IO.println()\`.`,
      },
      ...varying(
        [3, 2, 2, 4, 6, 7],
        (int) => {
          const [c, d, e] = [int(1, 5), int(1, 5), int(6, 9)];
          // f is picked so that the best sum is never a multiple of 4.
          const f = 6 + ((((int(1, 3) - (c + d + e + 6)) % 4) + 4) % 4);
          return [int(1, 3), int(1, 3), c, d, e, f];
        },
        ([a, b, c, d, e, f]) => {
          const best = c + d + e + f;
          return {
            explanation: {
              id: `Window berukuran 4 punya jumlah ${a + b + c + d}, ${b + c + d + e}, lalu ${best}. Jadi \`best\` = ${best}. \`best / 4\` membagi dua \`int\`, jadi bagian desimalnya dibuang: ${Math.floor(best / 4)}, sedangkan \`best / 4.0\` adalah pembagian \`double\` yang menyimpannya: ${best / 4}.`,
              en: `The windows of size 4 add up to ${a + b + c + d}, ${b + c + d + e} and then ${best}. So \`best\` = ${best}. \`best / 4\` divides two \`int\` values, so the decimal part is dropped: ${Math.floor(best / 4)}, while \`best / 4.0\` is a \`double\` division that keeps it: ${best / 4}.`,
            },
            task: {
              type: "output",
              code: `void main() {
    int[] nums = {${a}, ${b}, ${c}, ${d}, ${e}, ${f}};
    int total = nums[0] + nums[1] + nums[2] + nums[3];
    int best = total;
    for (int right = 4; right < nums.length; right++) {
        total += nums[right] - nums[right - 4];
        best = Math.max(best, total);
    }
    IO.println(best / 4);
    IO.println(best / 4.0);
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-sliding-window-1-circular",
      prompt: {
        id: `Di sini array dianggap melingkar: setelah elemen terakhir, window lanjut ke elemen pertama lewat \`right % 4\`. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.`,
        en: `Here the array is treated as a circle: after the last element the window goes on to the first one through \`right % 4\`. Fill in the variables right after the given line has run.`,
      },
      ...varying(
        [6, 3, 4, 9],
        (int) => [int(6, 7), int(1, 3), int(4, 5), int(8, 9)],
        ([a, b, c, d]) => {
          return {
            explanation: {
              id: `Saat \`right\` = 3, 4, 5, yang masuk adalah index 3, 0, 1 dan yang keluar index 0, 1, 2. Jumlahnya ${b + c + d}, ${c + d + a}, lalu ${d + a + b}. Yang terbesar, ${c + d + a}, berasal dari window yang menyambung dari akhir ke awal. Window biasa tidak pernah memeriksanya.`,
              en: `When \`right\` = 3, 4, 5, indexes 3, 0, 1 come in and indexes 0, 1, 2 go out. The sums are ${b + c + d}, ${c + d + a} and then ${d + a + b}. The largest, ${c + d + a}, comes from a window that wraps from the end to the start. A normal window never checks it.`,
            },
            task: {
              type: "trace",
              code: `void main() {
    int[] nums = {${a}, ${b}, ${c}, ${d}};
    int total = nums[0] + nums[1] + nums[2];
    int best = total;
    for (int right = 3; right < 6; right++) {
        total += nums[right % 4] - nums[right - 3];
        best = Math.max(best, total);
    }
    IO.println(best);
}`,
              checkpoints: [
                  { line: 7, visit: 1, variables: ["right", "total", "best"] },
                  { line: 7, visit: 2, variables: ["right", "total", "best"] },
                  { line: 7, visit: 3, variables: ["right", "total", "best"] },
                ],
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-sliding-window-1-product",
      prompt: {
        id: `Window ini menyimpan hasil kali, bukan jumlah. Tidak ada angka 0. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.`,
        en: `This window keeps a product instead of a sum. There is no 0 in the numbers. Fill in the variables right after the given line has run.`,
      },
      ...varying(
        [4, 2, 6, 5, 2],
        (int) => [int(2, 5), int(2, 5), int(6, 7), int(2, 5), int(2, 5)],
        ([a, b, c, d, e]) => {
          return {
            explanation: {
              id: `Elemen yang masuk dikalikan, elemen yang keluar dibagi. Hasil kali window berturut-turut adalah ${a * b}, ${b * c}, ${c * d}, dan ${d * e}. \`best\` menyimpan yang terbesar. Mengurangi elemen yang keluar akan salah, karena ia masuk dengan perkalian, jadi harus dibatalkan dengan pembagian.`,
              en: `The entering element is multiplied in and the leaving one is divided out. The products of the windows are ${a * b}, ${b * c}, ${c * d} and ${d * e}. \`best\` keeps the largest. Subtracting the leaving element would be wrong, because it came in by multiplication, so it must be undone by division.`,
            },
            task: {
              type: "trace",
              code: `void main() {
    int[] nums = {${a}, ${b}, ${c}, ${d}, ${e}};
    int product = nums[0] * nums[1];
    int best = product;
    for (int right = 2; right < nums.length; right++) {
        product = product * nums[right] / nums[right - 2];
        best = Math.max(best, product);
    }
    IO.println(best);
}`,
              checkpoints: [
                  { line: 7, visit: 1, variables: ["product", "best"] },
                  { line: 7, visit: 2, variables: ["product", "best"] },
                  { line: 7, visit: 3, variables: ["product", "best"] },
                ],
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-sliding-window-1-how-many",
      prompt: {
        id: `Sebuah array punya 10 elemen. Berapa banyak window yang ada untuk tiap ukuran?`,
        en: `An array has 10 elements. How many windows are there for each size?`,
      },
      choices: [
        {
          prompt: { id: `Ukuran window 3`, en: `Window size 3` },
          options: [
            { id: `7`, en: `7` },
            { id: `8`, en: `8` },
            { id: `3`, en: `3` },
          ],
        },
        {
          prompt: { id: `Ukuran window 10`, en: `Window size 10` },
          options: [
            { id: `1`, en: `1` },
            { id: `0`, en: `0` },
            { id: `10`, en: `10` },
          ],
        },
        {
          prompt: { id: `Ukuran window 11`, en: `Window size 11` },
          options: [
            { id: `1`, en: `1` },
            { id: `-1`, en: `-1` },
            { id: `0`, en: `0` },
          ],
        },
      ],
      explanation: {
        id: `Window pertama mulai di index 0 dan yang terakhir di index 10 - k, jadi ada 10 - k + 1 window: 8 untuk ukuran 3 dan 1 untuk ukuran 10. Untuk ukuran 11 tidak ada window sama sekali. Kesalahan umum adalah lupa menambah 1.`,
        en: `The first window starts at index 0 and the last one at index 10 - k, so there are 10 - k + 1 windows: 8 for size 3 and 1 for size 10. For size 11 there is no window at all. A common mistake is to forget the 1.`,
      },
      task: { type: "choice", answers: [1, 0, 2] },
    },
    {
      ...base,
      id: "java-sliding-window-1-update-rule",
      prompt: {
        id: `Window berukuran k digeser satu langkah, sehingga \`nums[right]\` masuk.`,
        en: `A window of size k slides one step, so \`nums[right]\` comes in.`,
      },
      choices: [
        {
          prompt: { id: `Jumlah window menjadi lebih besar tepat saat`, en: `The window sum gets larger exactly when` },
          options: [
            { id: `\`nums[right] > 0\``, en: `\`nums[right] > 0\`` },
            { id: `\`nums[right] > nums[right - k]\``, en: `\`nums[right] > nums[right - k]\`` },
            { id: `\`nums[right] > nums[right - 1]\``, en: `\`nums[right] > nums[right - 1]\`` },
          ],
        },
        {
          prompt: { id: `Nilai yang tidak selalu bisa diperbarui hanya dari elemen masuk, elemen keluar, dan nilai lama`, en: `The value that cannot always be updated from just the entering element, the leaving element and the old value` },
          options: [
            { id: `Jumlah elemen`, en: `The sum of the elements` },
            { id: `Banyak angka genap`, en: `The number of even numbers` },
            { id: `Elemen terbesar`, en: `The largest element` },
          ],
        },
      ],
      explanation: {
        id: `Jumlah berubah sebesar elemen masuk dikurangi elemen keluar, jadi naik hanya kalau yang masuk lebih besar dari yang keluar. Banyak angka genap juga mudah diperbarui. Elemen terbesar tidak: kalau yang keluar adalah yang terbesar, nilai lama tidak memberi tahu siapa yang terbesar berikutnya.`,
        en: `The sum changes by the entering element minus the leaving one, so it rises only when the one coming in is larger than the one going out. A count of even numbers is also easy to update. The largest element is not: when the leaving one was the largest, the old value does not say which is largest next.`,
      },
      task: { type: "choice", answers: [1, 2] },
    },
    {
      ...base,
      id: "java-sliding-window-1-recompute-cost",
      prompt: {
        id: `Program ini menjumlahkan ulang setiap window dari awal, dengan ukuran window setengah dari n. Hitung hanya pemanggilan \`IO.println()\` saat \`work(n)\` dipanggil sekali. Berapa jumlahnya untuk n di bawah, apa rumusnya, dan bagaimana pertumbuhannya?`,
        en: `This program adds up every window from scratch, with a window size of half of n. Count only the \`IO.println()\` calls when \`work(n)\` is called once. How many are there for the n below, what is the formula, and how does it grow?`,
      },
      ...varying(
        [14],
        (int) => [int(7, 32)],
        ([n]) => {
          const k = Math.floor(n / 2);
          return {
            explanation: {
              id: `Untuk n = ${n}, \`k\` = ${k}. Ada n - k + 1 = ${n - k + 1} window dan tiap window dibaca \`k\` kali, jadi totalnya ${(n - k + 1) * k}. Keduanya tumbuh sekitar n / 2, sehingga hasil kalinya quadratic. Window yang digeser hanya butuh O(n).`,
              en: `For n = ${n}, \`k\` = ${k}. There are n - k + 1 = ${n - k + 1} windows and each is read \`k\` times, so the total is ${(n - k + 1) * k}. Both grow about like n / 2, so their product is quadratic. A sliding window needs only O(n).`,
            },
            task: {
              type: "complexity",
              code: `void work(int n) {
    int k = n / 2;
    for (int start = 0; start + k <= n; start++) {
        int total = 0;
        for (int i = start; i < start + k; i++) {
            IO.println(i);
            total += i;
        }
    }
}`,
              call: "work(n)",
              n,
              formula: "(n-floor(n/2)+1)*floor(n/2)",
              growth: "quadratic",
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-sliding-window-1-lowest-start",
      prompt: {
        id: `Tulis \`lowestStart(int[] nums, int k)\` yang mengembalikan index awal window berukuran \`k\` (\`k\` >= 1) dengan jumlah terkecil. Kalau ada beberapa yang sama kecil, pilih yang paling kiri. Kalau \`k\` lebih besar dari panjang \`nums\`, kembalikan -1. Angka boleh negatif. Semua jumlah muat di \`int\`. Waktunya harus O(n): ada test dengan 10000 angka.`,
        en: `Write \`lowestStart(int[] nums, int k)\`, which returns the start index of the window of size \`k\` (\`k\` >= 1) with the smallest sum. When several are equally small, take the leftmost one. When \`k\` is larger than the length of \`nums\`, return -1. Numbers may be negative. Every sum fits in an \`int\`. It must run in O(n): one test has 10000 numbers.`,
      },
      starter: `int lowestStart(int[] nums, int k) {
    return 0;
}`,
      solution: `int lowestStart(int[] nums, int k) {
    if (k > nums.length) {
        return -1;
    }
    int total = 0;
    for (int i = 0; i < k; i++) {
        total += nums[i];
    }
    int best = total;
    int start = 0;
    for (int right = k; right < nums.length; right++) {
        total += nums[right] - nums[right - k];
        if (total < best) {
            best = total;
            start = right - k + 1;
        }
    }
    return start;
}`,
      explanation: {
        id: `Simpan dua hal: jumlah terkecil dan index awalnya, \`right - k + 1\`. Pakai \`<\`, bukan \`<=\`, supaya window paling kiri menang saat sama. Jumlah terkecil mulai dari window pertama, bukan 0.`,
        en: `Keep two things: the smallest sum and its start index, \`right - k + 1\`. Use \`<\`, not \`<=\`, so the leftmost window wins a tie. The smallest sum starts from the first window, not from 0.`,
      },
      task: {
        type: "code",
        tests: [
          { call: "lowestStart(new int[]{5, 2, 1, 6, 3}, 2)", expected: "1" },
          { call: "lowestStart(new int[]{4, 9, 8, 1, 1, 1}, 3)", expected: "3" },
          { call: "lowestStart(new int[]{3, 1, 3, 1}, 2)", expected: "0", hidden: true },
          { call: "lowestStart(new int[]{-1, -2, -8, 4}, 2)", expected: "1", hidden: true },
          { call: "lowestStart(new int[]{7}, 1)", expected: "0", hidden: true },
          { call: "lowestStart(new int[]{1, 2}, 3)", expected: "-1", hidden: true },
          { call: "lowestStart(new int[]{}, 1)", expected: "-1", hidden: true },
          { call: "lowestStart(new int[10000], 5000)", expected: "0", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-sliding-window-1-window-sums",
      prompt: {
        id: `\`windowSums(int[] nums, int k)\` harus mengembalikan List berisi jumlah setiap window berukuran \`k\` (\`k\` >= 1), dari kiri ke kanan. Kalau \`k\` lebih besar dari panjang \`nums\`, hasilnya kosong. Ada satu hasil yang hilang. Perbaiki. Semua jumlah muat di \`int\`. \`check\` hanya untuk tes.`,
        en: `\`windowSums(int[] nums, int k)\` must return a List with the sum of every window of size \`k\` (\`k\` >= 1), from left to right. When \`k\` is larger than the length of \`nums\`, the result is empty. One result is missing. Fix it. Every sum fits in an \`int\`. \`check\` is only for the tests.`,
      },
      starter: `// Only for the tests: the result as text.
String check(int[] nums, int k) {
    return windowSums(nums, k).toString();
}

List<Integer> windowSums(int[] nums, int k) {
    List<Integer> result = new ArrayList<>();
    if (k > nums.length) {
        return result;
    }
    int total = 0;
    for (int i = 0; i < k; i++) {
        total += nums[i];
    }
    for (int right = k; right < nums.length; right++) {
        total += nums[right] - nums[right - k];
        result.add(total);
    }
    return result;
}`,
      solution: `// Only for the tests: the result as text.
String check(int[] nums, int k) {
    return windowSums(nums, k).toString();
}

List<Integer> windowSums(int[] nums, int k) {
    List<Integer> result = new ArrayList<>();
    if (k > nums.length) {
        return result;
    }
    int total = 0;
    for (int i = 0; i < k; i++) {
        total += nums[i];
    }
    result.add(total);
    for (int right = k; right < nums.length; right++) {
        total += nums[right] - nums[right - k];
        result.add(total);
    }
    return result;
}`,
      explanation: {
        id: `Loop geser hanya menghasilkan window kedua dan seterusnya. Window pertama dihitung oleh loop sebelumnya, jadi jumlahnya harus disimpan sekali sebelum geser. Hasil yang benar punya \`n - k + 1\` elemen, sedangkan kode yang salah hanya \`n - k\`.`,
        en: `The sliding loop only produces the second window onward. The first window is added up by the loop before it, so its sum must be saved once before sliding. The right result has \`n - k + 1\` elements, while the broken code has only \`n - k\`.`,
      },
      task: {
        type: "code",
        tests: [
          { call: "check(new int[]{2, 4, 1, 5}, 2)", expected: "\"[6, 5, 6]\"" },
          { call: "check(new int[]{3, 3, 3}, 3)", expected: "\"[9]\"" },
          { call: "check(new int[]{7, -2}, 1)", expected: "\"[7, -2]\"", hidden: true },
          { call: "check(new int[]{1, 2}, 3)", expected: "\"[]\"", hidden: true },
          { call: "check(new int[]{}, 1)", expected: "\"[]\"", hidden: true },
          { call: "check(new int[]{1, 2, 3, 4, 5}, 4)", expected: "\"[10, 14]\"", hidden: true },
        ],
      },
    },
  ],
};
