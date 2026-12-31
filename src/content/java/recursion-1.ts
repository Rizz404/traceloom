import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "recursion-1" };
const predict = {
  id: "Tulis semua output program, satu baris per `IO.println()`.",
  en: "Write everything the program prints, one line per `IO.println()`.",
};

export const recursion1: LevelContent = {
  lesson: {
    level: "recursion-1",
    sections: [
      {
        title: { id: "Method yang memanggil dirinya", en: "A method that calls itself" },
        body: {
          id: "Bayangkan kamu berdiri di antrean panjang dan ingin tahu posisimu. Kamu bertanya kepada orang di depanmu. Ia bertanya kepada orang di depannya, dan seterusnya. Orang paling depan langsung menjawab 1. Jawaban lalu kembali ke belakang, dan setiap orang menambah 1.\n\nRecursion bekerja begitu. Sebuah method menyelesaikan masalah dengan memanggil dirinya untuk masalah yang sama tetapi lebih kecil. Kamu sudah mengenalnya dari merge sort dan quick sort. Sekarang kita pelajari bentuk dasarnya.",
          en: "Imagine you stand in a long line and want to know your position. You ask the person in front. That person asks the one in front, and so on. The person at the front answers 1 right away. The answer then travels back, and each person adds 1.\n\nRecursion works like that. A method solves a problem by calling itself on the same problem, only smaller. You have met it in merge sort and quick sort. Now we study its basic shape.",
        },
      },
      {
        title: { id: "Base case dan recursive case", en: "Base case and recursive case" },
        body: {
          id: "Setiap method rekursif punya dua bagian. Base case dijawab langsung tanpa memanggil lagi. Recursive case memanggil method itu dengan input yang lebih dekat ke base case, lalu memakai hasilnya.\n\nPada `total(n)` di bawah, base case-nya `n == 0`. Recursive case-nya `n + total(n - 1)`. Saat menulisnya, percayai bahwa `total(n - 1)` sudah benar, lalu pikirkan hanya satu tambahan yang menjadi tugasmu.\n\nTrace `total(3)`: base case belum berlaku, jadi ia memanggil `total(2)`. Pola yang sama berlanjut sampai `total(0)`. Hanya `total(0)` yang langsung tahu jawabannya. Pemanggilan lain harus menunggu jawaban dari pemanggilan di bawahnya sebelum bisa menghitung.",
          en: "Every recursive method has two parts. The base case is answered directly, without another call. The recursive case calls the method with an input closer to the base case, and then uses the result.\n\nIn `total(n)` below, the base case is `n == 0`. The recursive case is `n + total(n - 1)`. When you write it, trust that `total(n - 1)` is already right, and think only about the one addition that is your job.\n\nTrace `total(3)`: the base case does not apply yet, so it calls `total(2)`. The same pattern goes on until `total(0)`. Only `total(0)` knows its answer right away. Every other call has to wait for the answer from the call below it before it can compute.",
        },
        code: `int total(int n) {
    if (n == 0) {
        return 0;
    }
    return n + total(n - 1);
}

void main() {
    IO.println(total(3));
}`,
      },
      {
        title: { id: "Turun lalu kembali", en: "Going down and coming back" },
        body: {
          id: "`total(3)` menunggu `total(2)`, yang menunggu `total(1)`, yang menunggu `total(0)`. Belum ada penjumlahan yang terjadi. Setelah `total(0)` mengembalikan 0, hasil kembali satu per satu: 1, lalu 3, lalu 6.\n\nKarena itu letak `IO.println` penting. Output sebelum pemanggilan muncul saat turun. Output setelah pemanggilan muncul saat kembali, dengan urutan terbalik. Program ini mencetak `down 2`, `down 1`, `up 1`, `up 2`.",
          en: "`total(3)` waits for `total(2)`, which waits for `total(1)`, which waits for `total(0)`. No addition has happened yet. After `total(0)` returns 0, the results come back one by one: 1, then 3, then 6.\n\nSo the place of an `IO.println` matters. A print before the call runs on the way down. A print after the call runs on the way back, in reverse order. This program prints `down 2`, `down 1`, `up 1`, `up 2`.",
        },
        code: `void visit(int n) {
    if (n == 0) {
        return;
    }
    IO.println("down " + n);
    visit(n - 1);
    IO.println("up " + n);
}

void main() {
    visit(2);
}`,
      },
      {
        title: { id: "Kesalahan dan ringkasan", en: "Mistakes and summary" },
        body: {
          id: "Kesalahan umum pertama: base case tidak pernah tercapai, misalnya `n - 2` dengan syarat `n == 0` saat `n` ganjil. Pemanggilan menumpuk sampai program berhenti dengan `StackOverflowError`. Kedua: lupa `return` pada recursive case. Pada method yang mengembalikan nilai, compiler sering menolaknya dengan error `missing return statement`.\n\nSebelum menulis, jawab tiga pertanyaan. Input terkecil apa yang jawabannya sudah jelas? Bagaimana membuat input lebih kecil? Bagaimana memakai jawaban dari input kecil itu?\n\nPemanggilan sedalam n juga memakai memori O(n) untuk call stack, walaupun kamu tidak membuat array.",
          en: "The first common mistake is a base case that is never reached, such as `n - 2` with the test `n == 0` when `n` is odd. Calls pile up until the program stops with `StackOverflowError`. The second is a missing `return` in the recursive case. In a method that returns a value, the compiler often rejects it with the error `missing return statement`.\n\nBefore you write, answer three questions. Which smallest input has an obvious answer? How do you make the input smaller? How do you use the answer for that smaller input?\n\nCalls that go n deep also use O(n) memory for the call stack, even if you create no array.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "java-recursion-1-countdown",
      prompt: predict,
      explanation: {
        id: "Pemanggilan berjalan dengan n = 9, 5, 1, lalu -3. Base case `n <= 0` menangkap -3 dan mencetak done. Kalau base case ditulis `n == 0`, nilai 0 akan terlewati.",
        en: "The calls run with n = 9, 5, 1 and then -3. The base case `n <= 0` catches -3 and prints done. With `n == 0` as the base case, 0 would be skipped over.",
      },
      task: {
        type: "output",
        code: `void down(int n) {
    if (n <= 0) {
        IO.println("done " + n);
        return;
    }
    IO.println(n);
    down(n - 4);
}

void main() {
    down(9);
}`,
      },
    },
    {
      ...base,
      id: "java-recursion-1-missed-base",
      prompt: { id: "Apa yang terjadi saat program ini dijalankan?", en: "What happens when this program runs?" },
      code: `int add(int n) {
    if (n == 0) {
        return 0;
    }
    return n + add(n - 2);
}

void main() {
    IO.println(add(7));
}`,
      choices: [
        {
          prompt: { id: "Perilaku program", en: "Program behavior" },
          options: [
            { id: "Mencetak 16", en: "Prints 16" },
            { id: "Mencetak 15", en: "Prints 15" },
            { id: "Error `StackOverflowError`", en: "Fails with `StackOverflowError`" },
            { id: "Mencetak 0", en: "Prints 0" },
          ],
        },
      ],
      explanation: {
        id: "n berjalan 7, 5, 3, 1, -1, -3, dan seterusnya, tidak pernah tepat 0. Base case tidak pernah tercapai sehingga call stack penuh. Recursive case harus selalu mendekati base case yang benar-benar bisa dicapai.",
        en: "n goes 7, 5, 3, 1, -1, -3 and so on, and is never exactly 0. The base case is never reached, so the call stack overflows. The recursive case must move toward a base case that can actually be hit.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "java-recursion-1-power",
      prompt: {
        id: "Lengkapi `power(int base, int exp)` secara rekursif agar mengembalikan `base` pangkat `exp`. `base` boleh negatif, `exp` dari 0 sampai 100, dan hasilnya selalu muat di `int`. Pangkat 0 selalu menghasilkan 1.",
        en: "Complete `power(int base, int exp)` with recursion so it returns `base` raised to `exp`. `base` may be negative, `exp` is from 0 to 100, and the result always fits in an `int`. Any base to the power 0 gives 1.",
      },
      starter: `int power(int base, int exp) {
    return 0;
}`,
      solution: `int power(int base, int exp) {
    if (exp == 0) {
        return 1;
    }
    return base * power(base, exp - 1);
}`,
      explanation: {
        id: "Base case-nya `exp == 0` dengan hasil 1. Recursive case mengalikan `base` dengan jawaban untuk pangkat yang lebih kecil. Mengembalikan 0 di base case membuat semua hasil menjadi 0.",
        en: "The base case is `exp == 0` with the result 1. The recursive case multiplies `base` by the answer for a smaller exponent. Returning 0 in the base case would make every result 0.",
      },
      task: {
        type: "code",
        tests: [
          { call: "power(2, 5)", expected: "32" },
          { call: "power(5, 1)", expected: "5" },
          { call: "power(7, 0)", expected: "1", hidden: true },
          { call: "power(-3, 3)", expected: "-27", hidden: true },
          { call: "power(0, 4)", expected: "0", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-recursion-1-trace-unwind",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Nilainya milik pemanggilan yang sedang menjalankan baris itu.",
        en: "Fill in the variables right after the given line has run. The values belong to the call that is running that line.",
      },
      explanation: {
        id: "Baris 6 baru berjalan setelah pemanggilan di dalamnya kembali. Jadi yang pertama sampai adalah n = 1 dengan `below` = 1, menghasilkan 4. Lalu n = 2 menghasilkan 14, dan n = 3 menghasilkan 45.",
        en: "Line 6 runs only after the inner call has returned. So the first to get there is n = 1 with `below` = 1, which gives 4. Then n = 2 gives 14 and n = 3 gives 45.",
      },
      task: {
        type: "trace",
        code: `int build(int n) {
    if (n == 0) {
        return 1;
    }
    int below = build(n - 1);
    int result = below * 3 + n;
    return result;
}

void main() {
    IO.println(build(3));
}`,
        checkpoints: [
          { line: 6, visit: 1, variables: ["n", "below", "result"] },
          { line: 6, visit: 2, variables: ["n", "below", "result"] },
          { line: 6, visit: 3, variables: ["n", "below", "result"] },
        ],
      },
    },
    {
      ...base,
      id: "java-recursion-1-after-call",
      prompt: predict,
      explanation: {
        id: "`IO.println` ada setelah pemanggilan rekursif, jadi huruf dicetak saat pemanggilan kembali, mulai dari yang terdalam. Urutannya t, a, c. Setiap tingkat menambah 1 ke hasil, sehingga output terakhir adalah 3.",
        en: "The `IO.println` comes after the recursive call, so letters are printed while the calls return, deepest first. The order is t, a, c. Each level adds 1 to the result, so the last output is 3.",
      },
      task: {
        type: "output",
        code: `int spell(String word, int i) {
    if (i == word.length()) {
        return 0;
    }
    int rest = spell(word, i + 1);
    IO.println(word.charAt(i));
    return rest + 1;
}

void main() {
    IO.println(spell("cat", 0));
}`,
      },
    },
    {
      ...base,
      id: "java-recursion-1-palindrome",
      prompt: {
        id: "Lengkapi `isPalindrome(String text)` secara rekursif. Kembalikan `true` jika `text` sama dibaca dari depan dan belakang, dengan huruf besar dan kecil dianggap berbeda. String kosong dan satu karakter adalah palindrome. Panjang `text` paling banyak 100.",
        en: "Complete `isPalindrome(String text)` with recursion. Return `true` when `text` reads the same forward and backward, with upper and lower case counted as different. An empty string and a single character are palindromes. `text` has at most 100 characters.",
      },
      starter: `boolean isPalindrome(String text) {
    return false;
}`,
      solution: `boolean isPalindrome(String text) {
    if (text.length() <= 1) {
        return true;
    }
    if (text.charAt(0) != text.charAt(text.length() - 1)) {
        return false;
    }
    return isPalindrome(text.substring(1, text.length() - 1));
}`,
      explanation: {
        id: "Ada dua base case: sisa teks paling banyak satu karakter (`true`), dan karakter ujung berbeda (`false`). Selain itu, periksa bagian dalamnya dengan `substring`. Syarat `text.length() <= 1` menangani panjang ganjil dan genap.",
        en: "There are two base cases: at most one character is left (`true`), and the end characters differ (`false`). Otherwise check the inner part with `substring`. The test `text.length() <= 1` handles both odd and even lengths.",
      },
      task: {
        type: "code",
        tests: [
          { call: 'isPalindrome("level")', expected: "true" },
          { call: 'isPalindrome("loop")', expected: "false" },
          { call: 'isPalindrome("")', expected: "true", hidden: true },
          { call: 'isPalindrome("x")', expected: "true", hidden: true },
          { call: 'isPalindrome("abba")', expected: "true", hidden: true },
          { call: 'isPalindrome("Aa")', expected: "false", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-recursion-1-halving",
      prompt: predict,
      ...varying(
        [77],
        (int) => [int(20, 99)],
        ([start]) => {
          const chain = [start];
          while (chain[chain.length - 1] > 1) chain.push(Math.floor(chain[chain.length - 1] / 2));
          const shown = chain.slice(0, -1);
          return {
            explanation: {
              id: `\`n\` berjalan ${chain.join(", ")}. Saat \`n\` = 1, base case langsung mengembalikan 0 tanpa mencetak. Jadi yang tercetak adalah ${shown.join(", ")}, lalu hasilnya ${shown.length}, yaitu banyaknya pembagian sampai menjadi 1. Pembagian dua \`int\` membuang sisa bagi.`,
              en: `\`n\` goes ${chain.join(", ")}. At \`n\` = 1 the base case returns 0 without printing. So ${shown.join(", ")} are printed, then the result ${shown.length}, which is the number of halvings needed to reach 1. Dividing two \`int\` values drops the remainder.`,
            },
            task: {
              type: "output",
              code: `int halve(int n) {
    if (n == 1) {
        return 0;
    }
    IO.println(n);
    return 1 + halve(n / 2);
}

void main() {
    IO.println(halve(${start}));
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-recursion-1-digit-order",
      prompt: predict,
      ...varying(
        [8, 1, 6],
        (int) => [int(1, 9), int(0, 9), int(1, 9)],
        ([x, y, shift]) => {
          const z = (x + shift) % 10;
          const n = 100 * x + 10 * y + z;
          return {
            explanation: {
              id: `Pemanggilan turun dengan ${n}, ${10 * x + y}, lalu ${x}. Hanya ${x} yang langsung dicetak. Saat kembali, tiap pemanggilan mencetak digit terakhirnya: ${y}, lalu ${z}. Jadi digit muncul dalam urutan aslinya, bukan terbalik.`,
              en: `The calls go down with ${n}, ${10 * x + y} and then ${x}. Only ${x} is printed right away. On the way back each call prints its last digit: ${y}, then ${z}. So the digits come out in their original order, not reversed.`,
            },
            task: {
              type: "output",
              code: `void digits(int n) {
    if (n < 10) {
        IO.println(n);
        return;
    }
    digits(n / 10);
    IO.println(n % 10);
}

void main() {
    digits(${n});
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-recursion-1-nested-subtract",
      prompt: predict,
      ...varying(
        [12, 9, 4],
        (int) => [int(10, 19), int(6, 9), int(1, 5)],
        ([a, b, c]) => ({
          explanation: {
            id: `Pengurangan dikerjakan dari yang terdalam. \`diff(xs, 2)\` = ${c} - 0 = ${c}, \`diff(xs, 1)\` = ${b} - ${c} = ${b - c}, dan \`diff(xs, 0)\` = ${a} - ${b - c} = ${a - b + c}. Menghitung ${a} - ${b} - ${c} dari kiri ke kanan memberi hasil yang salah.`,
            en: `The subtractions are done from the deepest call. \`diff(xs, 2)\` = ${c} - 0 = ${c}, \`diff(xs, 1)\` = ${b} - ${c} = ${b - c}, and \`diff(xs, 0)\` = ${a} - ${b - c} = ${a - b + c}. Computing ${a} - ${b} - ${c} from left to right gives the wrong result.`,
          },
          task: {
            type: "output",
            code: `int diff(int[] xs, int i) {
    if (i == xs.length) {
        return 0;
    }
    return xs[i] - diff(xs, i + 1);
}

void main() {
    int[] xs = {${a}, ${b}, ${c}};
    IO.println(diff(xs, 1));
    IO.println(diff(xs, 0));
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-recursion-1-trace-accumulator",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan, milik pemanggilan yang menjalankan baris itu.",
        en: "Fill in the variables right after the given line has run, for the call that runs that line.",
      },
      ...varying(
        [3, 8, 6],
        (int) => [int(1, 9), int(1, 9), int(1, 8)],
        ([x, y, shift]) => {
          const z = ((x - 1 + shift) % 9) + 1;
          const n = 100 * x + 10 * y + z;
          return {
            explanation: {
              id: `Di sini perhitungan terjadi saat turun: \`built\` dibuat sebelum pemanggilan berikutnya, lalu dikirim sebagai \`acc\`. Nilainya ${z}, lalu ${10 * z + y}, lalu ${100 * z + 10 * y + x}. Base case tinggal mengembalikan \`acc\` yang sudah jadi.`,
              en: `Here the work happens on the way down: \`built\` is made before the next call and then passed on as \`acc\`. It is ${z}, then ${10 * z + y}, then ${100 * z + 10 * y + x}. The base case only returns the finished \`acc\`.`,
            },
            task: {
              type: "trace",
              code: `int flip(int n, int acc) {
    if (n == 0) {
        return acc;
    }
    int built = acc * 10 + n % 10;
    return flip(n / 10, built);
}

void main() {
    IO.println(flip(${n}, 0));
}`,
              checkpoints: [
                { line: 5, visit: 1, variables: ["n", "acc", "built"] },
                { line: 5, visit: 2, variables: ["n", "acc", "built"] },
                { line: 5, visit: 3, variables: ["n", "acc", "built"] },
              ],
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-recursion-1-trace-largest",
      prompt: {
        id: "Method ini mencari nilai terbesar mulai dari index `i`. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan, milik pemanggilan yang menjalankannya.",
        en: "This method finds the largest value from index `i` onwards. Fill in the variables right after the given line has run, for the call that runs it.",
      },
      ...varying(
        [10, 16, 5, 12],
        (int) => [int(10, 14), int(15, 19), int(2, 6), int(8, 12)],
        ([a, b, c, d]) => ({
          explanation: {
            id: `Baris 6 pertama kali berjalan pada \`i\` = 2, bukan \`i\` = 0. Di sana \`rest\` = ${d} dan \`best\` = ${d}. Pada \`i\` = 1, ${b} mengalahkan ${d}. Pada \`i\` = 0, \`rest\` = ${b} lebih besar dari ${a}, jadi hasilnya tetap ${b}.`,
            en: `Line 6 first runs at \`i\` = 2, not at \`i\` = 0. There \`rest\` = ${d} and \`best\` = ${d}. At \`i\` = 1, ${b} beats ${d}. At \`i\` = 0, \`rest\` = ${b} is larger than ${a}, so the result stays ${b}.`,
          },
          task: {
            type: "trace",
            code: `int largest(int[] xs, int i) {
    if (i == xs.length - 1) {
        return xs[i];
    }
    int rest = largest(xs, i + 1);
    int best = Math.max(xs[i], rest);
    return best;
}

void main() {
    IO.println(largest(new int[]{${a}, ${b}, ${c}, ${d}}, 0));
}`,
            checkpoints: [
              { line: 6, visit: 1, variables: ["i", "rest", "best"] },
              { line: 6, visit: 2, variables: ["i", "rest", "best"] },
              { line: 6, visit: 3, variables: ["i", "rest", "best"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-recursion-1-bad-input",
      prompt: {
        id: "`count(n)` seharusnya mengembalikan `n`. Jawab dua pertanyaan tentang base case-nya.",
        en: "`count(n)` is meant to return `n`. Answer two questions about its base case.",
      },
      code: `int count(int n) {
    if (n == 1) {
        return 1;
    }
    return 1 + count(n - 1);
}

void main() {}`,
      choices: [
        {
          prompt: { id: "Argumen mana yang membuat pemanggilan terus menumpuk sampai error?", en: "Which argument makes the calls pile up until an error?" },
          options: [
            { id: "1", en: "1" },
            { id: "8", en: "8" },
            { id: "0", en: "0" },
            { id: "20", en: "20" },
          ],
        },
        {
          prompt: {
            id: "Base case mana yang membuat `count(n)` mengembalikan `n` untuk setiap `n` dari 0 sampai 100?",
            en: "Which base case makes `count(n)` return `n` for every `n` from 0 to 100?",
          },
          options: [
            { id: "Jika `n == 0`, kembalikan 0", en: "If `n == 0`, return 0" },
            { id: "Jika `n == 0`, kembalikan 1", en: "If `n == 0`, return 1" },
            { id: "Jika `n == 1`, kembalikan 0", en: "If `n == 1`, return 0" },
            { id: "Jika `n <= 1`, kembalikan 1", en: "If `n <= 1`, return 1" },
          ],
        },
      ],
      explanation: {
        id: "`count(0)` sudah di bawah 1 dan terus turun ke -1, -2, dan seterusnya sampai `StackOverflowError`. Base case `n == 0` dengan hasil 0 memperbaikinya. Kalau `n <= 1` mengembalikan 1, pemanggilan berhenti tetapi `count(0)` salah, yaitu 1.",
        en: "`count(0)` starts below 1 and goes to -1, -2 and so on until `StackOverflowError`. The base case `n == 0` with the result 0 fixes it. With `n <= 1` returning 1 the calls stop, but `count(0)` is wrong: it gives 1.",
      },
      task: { type: "choice", answers: [2, 0] },
    },
    {
      ...base,
      id: "java-recursion-1-dropped-result",
      prompt: { id: "Apa output program ini?", en: "What does this program print?" },
      code: `int size(String word, int i) {
    if (i == word.length()) {
        return 0;
    }
    size(word, i + 1);
    return 1;
}

void main() {
    IO.println(size("book", 0));
}`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "4", en: "4" },
            { id: "0", en: "0" },
            { id: "5", en: "5" },
            { id: "1", en: "1" },
          ],
        },
      ],
      explanation: {
        id: "Baris 5 memanggil `size` tetapi membuang hasilnya. Java mengizinkan itu. Setiap pemanggilan yang bukan base case hanya mengembalikan 1, jadi yang paling luar juga 1. Yang benar adalah `return 1 + size(word, i + 1);`.",
        en: "Line 5 calls `size` but throws its result away. Java allows that. Every call that is not the base case just returns 1, so the outer one returns 1 too. The right line is `return 1 + size(word, i + 1);`.",
      },
      task: { type: "choice", answers: [3] },
    },
    {
      ...base,
      id: "java-recursion-1-fix-count-of",
      prompt: {
        id: "`countOf(int[] xs, int target)` harus mengembalikan berapa kali `target` muncul di `xs`, secara rekursif. Kode ini salah. Cari dan perbaiki. `xs` berisi paling banyak 100 bilangan bulat, boleh kosong.",
        en: "`countOf(int[] xs, int target)` must return how many times `target` appears in `xs`, using recursion. This code is wrong. Find the bug and fix it. `xs` holds at most 100 whole numbers and may be empty.",
      },
      starter: `int countOf(int[] xs, int target) {
    return countFrom(xs, target, 0);
}

int countFrom(int[] xs, int target, int i) {
    if (i == xs.length - 1) {
        return 0;
    }
    int here = xs[i] == target ? 1 : 0;
    return here + countFrom(xs, target, i + 1);
}`,
      solution: `int countOf(int[] xs, int target) {
    return countFrom(xs, target, 0);
}

int countFrom(int[] xs, int target, int i) {
    if (i == xs.length) {
        return 0;
    }
    int here = xs[i] == target ? 1 : 0;
    return here + countFrom(xs, target, i + 1);
}`,
      explanation: {
        id: "Base case harus berlaku setelah elemen terakhir, yaitu saat `i == xs.length`. Dengan `xs.length - 1`, elemen terakhir tidak pernah diperiksa. Pada array kosong, `i` = 0 tidak pernah sama dengan -1, sehingga `xs[0]` dibaca dan program error.",
        en: "The base case must apply after the last element, when `i == xs.length`. With `xs.length - 1` the last element is never checked. On an empty array, `i` = 0 never equals -1, so `xs[0]` is read and the program fails.",
      },
      task: {
        type: "code",
        tests: [
          { call: "countOf(new int[]{4, 2, 4}, 4)", expected: "2" },
          { call: "countOf(new int[]{1, 2, 3}, 9)", expected: "0" },
          { call: "countOf(new int[]{7}, 7)", expected: "1", hidden: true },
          { call: "countOf(new int[]{}, 5)", expected: "0", hidden: true },
          { call: "countOf(new int[]{5, 5, 5}, 5)", expected: "3", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-recursion-1-reverse-text",
      prompt: {
        id: "Lengkapi `reverse(String text)` secara rekursif agar mengembalikan `text` dengan urutan karakter terbalik. String kosong menghasilkan string kosong. Panjang `text` paling banyak 100.",
        en: "Complete `reverse(String text)` with recursion so it returns `text` with its characters in reverse order. An empty string gives an empty string. `text` has at most 100 characters.",
      },
      starter: `String reverse(String text) {
    return text;
}`,
      solution: `String reverse(String text) {
    if (text.isEmpty()) {
        return "";
    }
    return reverse(text.substring(1)) + text.charAt(0);
}`,
      explanation: {
        id: "Percayai bahwa `reverse(text.substring(1))` sudah membalik sisanya. Tugasmu hanya menaruh karakter pertama di belakang. Menaruhnya di depan akan menghasilkan teks yang sama persis.",
        en: "Trust that `reverse(text.substring(1))` has already reversed the rest. Your only job is to put the first character at the end. Putting it in front would rebuild the same text.",
      },
      task: {
        type: "code",
        tests: [
          { call: 'reverse("abc")', expected: '"cba"' },
          { call: 'reverse("on")', expected: '"no"' },
          { call: 'reverse("")', expected: '""', hidden: true },
          { call: 'reverse("z")', expected: '"z"', hidden: true },
          { call: 'reverse("stressed")', expected: '"desserts"', hidden: true },
        ],
      },
    },
  ],
};
