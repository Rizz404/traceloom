import type { Growth } from "@/grading";
import type { LevelContent, Localized, Question } from "../types";
import { type Int, varying } from "../vary";

const base = { version: 1, level: "time-complexity-2" };
const varied = <T>(first: T, pick: (int: Int) => T, make: (values: T) => Question): Question => ({
  ...make(first),
  ...varying(first, pick, make),
});

function count(id: string, n: number, formula: string, growth: Growth, body: string, explanation: Localized): Question {
  return {
    ...base,
    id: `java-time-complexity-2-${id}`,
    prompt: {
      id: `Hitung hanya pemanggilan IO.println() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = ${n}, apa rumusnya, dan bagaimana pertumbuhannya? log berarti log basis 2, dan floor() membulatkan ke bawah.`,
      en: `Count only the IO.println() calls when work(n) is called once. How many are there for n = ${n}, what is the formula, and how does it grow? log means base 2 log, and floor() rounds down.`,
    },
    explanation,
    task: { type: "complexity", code: `void work(int n) {\n${body}\n}`, call: "work(n)", n, formula, growth },
  };
}

export const timeComplexity2: LevelContent = {
  lesson: {
    level: "time-complexity-2",
    sections: [
      {
        title: { id: "Saat batas loop ikut berubah", en: "When the loop limit changes" },
        body: {
          id: "Bayangkan kamu menyusun kursi berbentuk tangga. Baris pertama 1 kursi, baris kedua 2 kursi, dan seterusnya. Kamu tidak bisa mengalikan jumlah baris dengan satu angka, karena setiap baris berbeda.\n\nLoop juga bisa begitu. Di program ini batas loop dalam bergantung pada `i`, yaitu variabel loop luar. Saat `i` = 1, baris 5 berjalan 1 kali. Saat `i` = 2, ia berjalan 2 kali. Untuk `n` = 4, totalnya 1 + 2 + 3 + 4 = 10.\n\nSecara umum 1 + 2 + ... + n = `n(n+1)/2`. Cek dengan `n` = 4: 4 x 5 / 2 = 10. Jumlahnya sekitar setengah dari `n²`, tetapi saat `n` dua kali lipat, jumlahnya tetap mendekati empat kali lipat. Jadi pertumbuhannya kuadratik.",
          en: "Imagine you set out chairs like stairs. The first row has 1 chair, the second row has 2 chairs, and so on. You cannot multiply the number of rows by one number, because every row is different.\n\nLoops can be like that too. In this program the limit of the inner loop depends on `i`, the variable of the outer loop. When `i` = 1, line 5 runs once. When `i` = 2, it runs twice. For `n` = 4, the total is 1 + 2 + 3 + 4 = 10.\n\nIn general 1 + 2 + ... + n = `n(n+1)/2`. Check with `n` = 4: 4 x 5 / 2 = 10. The count is about half of `n²`, but when `n` doubles, the count still gets close to four times larger. So the growth is quadratic.",
        },
        code: `void main() {
    int n = 4;
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= i; j++) {
            IO.println(i + " " + j);
        }
    }
}`,
      },
      {
        title: { id: "Langkah yang lebih besar", en: "Bigger steps" },
        body: {
          id: "Tidak semua loop naik satu per satu. Dengan `i += 2`, `i` mulai dari 0 lalu menjadi 2, 4, dan seterusnya, selama `i < n`. Untuk `n` = 7 ada 4 putaran, untuk `n` = 8 juga 4 putaran.\n\nJumlahnya adalah `n/2` dibulatkan ke atas. Pertumbuhannya tetap linear, karena `n` yang dua kali lipat memberi putaran sekitar dua kali lipat.",
          en: "Not every loop goes up by one. With `i += 2`, `i` starts at 0 and becomes 2, 4 and so on, while `i < n`. For `n` = 7 there are 4 turns, and for `n` = 8 there are also 4 turns.\n\nThe count is `n/2` rounded up. The growth is still linear, because twice the `n` gives about twice the turns.",
        },
      },
      {
        title: { id: "Membagi dua", en: "Halving" },
        body: {
          id: "Sekarang bayangkan mencari halaman di buku dengan terus membuang setengahnya. Buku yang dua kali lebih tebal hanya butuh satu langkah tambahan.\n\nDi program ini `x` bernilai 24, 12, 6, 3, lalu 1. Pembagian `int` membuang pecahan, jadi 3 dibagi 2 menjadi 1. Baris 4 berjalan 4 kali, yaitu untuk 24, 12, 6, dan 3. Saat `x` = 1, kondisi salah.\n\nBanyaknya pembagian ini ditulis `floor(log n)`. Di sini `log` basis 2: 2 harus dipangkatkan berapa untuk mendapat `n`. `floor` membulatkan ke bawah. log 24 sekitar 4,6, jadi hasilnya 4.\n\nPerhatikan kondisinya. Kalau kondisinya `x >= 1`, angka 1 ikut dihitung dan jumlahnya `floor(log n) + 1`. Loop yang mengalikan dua, misalnya 1, 2, 4, 8 selama `i <= n`, juga berjalan `floor(log n) + 1` kali. Pertumbuhan ini disebut logaritmik.",
          en: "Now imagine you search for a page in a book by throwing away half of it again and again. A book twice as thick needs only one more step.\n\nIn this program `x` is 24, 12, 6, 3 and then 1. `int` division drops the fraction, so 3 divided by 2 becomes 1. Line 4 runs 4 times, for 24, 12, 6 and 3. When `x` = 1, the condition is false.\n\nThis number of divisions is written `floor(log n)`. Here `log` is base 2: the power 2 needs to reach `n`. `floor` rounds down. log 24 is about 4.6, so the result is 4.\n\nWatch the condition. With `x >= 1`, the number 1 is counted too and the count is `floor(log n) + 1`. A loop that doubles, such as 1, 2, 4, 8 while `i <= n`, also runs `floor(log n) + 1` times. This growth is called logarithmic.",
        },
        code: `void main() {
    int x = 24;
    while (x > 1) {
        IO.println(x);
        x /= 2;
    }
}`,
      },
      {
        title: { id: "Halving di dalam loop", en: "Halving inside a loop" },
        body: {
          id: "Kalau loop yang membagi dua berada di dalam loop linear, kalikan keduanya. Loop luar berjalan `n` kali. Setiap kali, loop dalam berjalan `floor(log n)` kali. Totalnya `n * floor(log n)`.\n\nUntuk `n` = 8 hasilnya 8 x 3 = 24. Pola ini disebut n log n. Ia tumbuh lebih cepat daripada linear, tetapi jauh lebih lambat daripada kuadratik. Untuk `n` = 1024: linear 1024, n log n 10240, sedangkan `n²` sekitar satu juta.",
          en: "When a halving loop sits inside a linear loop, multiply the two. The outer loop runs `n` times. Each time, the inner loop runs `floor(log n)` times. The total is `n * floor(log n)`.\n\nFor `n` = 8 that is 8 x 3 = 24. This pattern is called n log n. It grows faster than linear, but much slower than quadratic. For `n` = 1024: linear is 1024, n log n is 10240, and `n²` is about a million.",
        },
      },
      {
        title: { id: "Checklist", en: "Checklist" },
        body: {
          id: "Lihat bagaimana variabel loop berubah. Ditambah angka tetap berarti linear. Dikali atau dibagi angka tetap berarti logaritmik.\n\nLalu lihat batas loop dalam. Kalau batasnya mengikuti variabel luar, jumlahkan baris demi baris, jangan langsung mengalikan. Terakhir, uji rumusmu dengan `n` kecil, termasuk `n` = 1 dan `n` yang bukan pangkat dua.",
          en: "Look at how the loop variable changes. Adding a fixed number means linear. Multiplying or dividing by a fixed number means logarithmic.\n\nThen look at the limit of the inner loop. If it follows the outer variable, add up row by row instead of multiplying right away. Last, test your formula with a small `n`, including `n` = 1 and an `n` that is not a power of two.",
        },
      },
    ],
  },
  questions: [
    count(
      "triangle",
      7,
      "n(n+1)/2",
      "quadratic",
      `    for (int i = 1; i <= n; i++) {
        for (int j = 0; j < i; j++) {
            IO.println(i + " " + j);
        }
    }`,
      {
        id: "Loop dalam berjalan i kali, jadi totalnya 1 + 2 + ... + n = n(n+1)/2. Untuk n = 7 hasilnya 28, bukan 49. Jumlahnya kira-kira setengah dari n², tetapi pertumbuhannya tetap kuadratik.",
        en: "The inner loop runs i times, so the total is 1 + 2 + ... + n = n(n+1)/2. For n = 7 that is 28, not 49. The count is about half of n², but the growth is still quadratic.",
      },
    ),
    {
      ...base,
      id: "java-time-complexity-2-doubling",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "Fill in the variables right after the given line has run.",
      },
      explanation: {
        id: "i tidak naik satu per satu, tetapi menjadi 1, 2, 4, 8, 16, 32. Saat i menjadi 64, kondisi i <= 40 salah. Jadi loop hanya berjalan 6 kali, bukan 40 kali.",
        en: "i does not go up by one, it goes 1, 2, 4, 8, 16, 32. When i becomes 64, the condition i <= 40 is false. So the loop runs only 6 times, not 40.",
      },
      task: {
        type: "trace",
        code: `void main() {
    int steps = 0;
    for (int i = 1; i <= 40; i *= 2) {
        steps++;
    }
    IO.println(steps);
}`,
        checkpoints: [
          { line: 4, visit: 2, variables: ["i", "steps"] },
          { line: 4, visit: 4, variables: ["i", "steps"] },
          { line: 4, visit: 6, variables: ["i", "steps"] },
        ],
      },
    },
    count(
      "halving",
      40,
      "floor(log n)+1",
      "logarithmic",
      `    int x = n;
    while (x >= 1) {
        IO.println(x);
        x /= 2;
    }`,
      {
        id: "Untuk n = 40, x bernilai 40, 20, 10, 5, 2, 1, jadi ada 6 pemanggilan. Rumusnya floor(log n) + 1. Tambahan 1 muncul karena putaran saat x bernilai 1 juga mencetak.",
        en: "For n = 40, x is 40, 20, 10, 5, 2, 1, so there are 6 calls. The formula is floor(log n) + 1. The extra 1 is there because the turn where x is 1 also prints.",
      },
    ),
    {
      ...base,
      id: "java-time-complexity-2-step-four",
      prompt: {
        id: "Hitung hanya pemanggilan IO.println() saat work(n) dipanggil sekali.",
        en: "Count only the IO.println() calls when work(n) is called once.",
      },
      code: `void work(int n) {
    for (int i = 0; i < n; i += 4) {
        IO.println(i);
    }
}

void main() {}`,
      choices: [
        {
          prompt: { id: "Jumlah pemanggilan untuk n = 11", en: "Number of calls for n = 11" },
          options: [
            { id: "3", en: "3" },
            { id: "2", en: "2" },
            { id: "11", en: "11" },
          ],
        },
        {
          prompt: { id: "Pertumbuhan saat n membesar", en: "Growth as n gets bigger" },
          options: [
            { id: "Konstan", en: "Constant" },
            { id: "Logaritmik", en: "Logarithmic" },
            { id: "Linear", en: "Linear" },
          ],
        },
      ],
      explanation: {
        id: "i bernilai 0, 4, 8, jadi ada 3 pemanggilan. Langkah 4 hanya membagi jumlahnya kira-kira dengan 4, sehingga tetap linear. Pertumbuhan logaritmik muncul jika i dikali atau dibagi, bukan ditambah.",
        en: "i is 0, 4, 8, so there are 3 calls. A step of 4 only divides the count by about 4, so it stays linear. Logarithmic growth appears when i is multiplied or divided, not added to.",
      },
      task: { type: "choice", answers: [0, 2] },
    },
    count(
      "n-log-n",
      16,
      "n*floor(log n)",
      "linearithmic",
      `    for (int i = 0; i < n; i++) {
        for (int j = n; j > 1; j /= 2) {
            IO.println(i + " " + j);
        }
    }`,
      {
        id: "Loop dalam membagi j sampai tidak lagi lebih besar dari 1, yaitu floor(log n) kali. Untuk n = 16 itu 4 kali. Loop luar mengulangnya n kali, jadi n x floor(log n) = 64.",
        en: "The inner loop halves j until it is no longer greater than 1, which is floor(log n) times. For n = 16 that is 4 times. The outer loop repeats it n times, so n x floor(log n) = 64.",
      },
    ),
    {
      ...base,
      id: "java-time-complexity-2-count-halvings",
      prompt: {
        id: "Tulis halvings(n) untuk bilangan bulat n ≥ 1. Selama n lebih besar dari 1, bagi n dengan 2 lalu bulatkan ke bawah. Kembalikan berapa kali pembagian dilakukan.",
        en: "Write halvings(n) for a whole number n ≥ 1. While n is greater than 1, divide n by 2 and round down. Return how many divisions were done.",
      },
      starter: `int halvings(int n) {
    return 0;
}`,
      solution: `int halvings(int n) {
    int count = 0;
    while (n > 1) {
        n /= 2;
        count++;
    }
    return count;
}`,
      explanation: {
        id: "Setiap putaran membagi n menjadi setengah, jadi hasilnya floor(log n). Pembagian int sudah membulatkan ke bawah untuk angka positif. Kesalahan yang sering terjadi adalah memakai n >= 1, yang menambah satu pembagian.",
        en: "Each turn cuts n in half, so the result is floor(log n). int division already rounds down for positive numbers. A common mistake is to use n >= 1, which adds one division.",
      },
      task: {
        type: "code",
        tests: [
          { call: "halvings(16)", expected: "4" },
          { call: "halvings(12)", expected: "3" },
          { call: "halvings(1)", expected: "0", hidden: true },
          { call: "halvings(3)", expected: "1", hidden: true },
          { call: "halvings(1024)", expected: "10", hidden: true },
        ],
      },
    },
    count(
      "pairs",
      9,
      "n(n-1)/2",
      "quadratic",
      `    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            IO.println(i + " " + j);
        }
    }`,
      {
        id: "Loop dalam mulai dari i + 1, jadi berjalan n - 1 kali, lalu n - 2 kali, sampai 0 kali. Totalnya n(n-1)/2, yaitu 36 untuk n = 9. Saat i adalah angka terakhir, loop dalam tidak berjalan.",
        en: "The inner loop starts at i + 1, so it runs n - 1 times, then n - 2 times, down to 0 times. The total is n(n-1)/2, which is 36 for n = 9. When i is the last number, the inner loop does not run.",
      },
    ),
    count(
      "doubling-outer",
      20,
      "n*(floor(log n)+1)",
      "linearithmic",
      `    for (int i = 1; i <= n; i *= 2) {
        for (int j = 0; j < n; j++) {
            IO.println(i + " " + j);
        }
    }`,
      {
        id: "Loop luar menggandakan i, jadi berjalan floor(log n) + 1 kali: untuk n = 20, i bernilai 1, 2, 4, 8, 16. Loop dalam selalu n kali. Hasilnya 5 x 20 = 100.",
        en: "The outer loop doubles i, so it runs floor(log n) + 1 times: for n = 20, i is 1, 2, 4, 8, 16. The inner loop always runs n times. That gives 5 x 20 = 100.",
      },
    ),
    varied(
      [4, 5],
      (int) => [int(1, 5), int(2, 6)],
      ([each, per]) =>
        count(
          "add-parts",
          10,
          `${each}n+${per}floor(log n)`,
          "linear",
          `    for (int i = 0; i < n; i++) {
        for (int k = 0; k < ${each}; k++) {
            IO.println("scan " + i);
        }
    }
    for (int x = n; x > 1; x /= 2) {
        for (int k = 0; k < ${per}; k++) {
            IO.println("half " + x);
        }
    }`,
          {
            id: `Kedua bagian berurutan, jadi dijumlahkan, bukan dikalikan. Bagian pertama mencetak ${each} baris sebanyak n kali. Loop yang membagi dua berjalan 3 kali untuk n = 10 (10, 5, 2) dan mencetak ${per} baris tiap kali. Totalnya ${each * 10 + per * 3}. Bagian linear yang menentukan pertumbuhannya.`,
            en: `The two parts run one after the other, so they are added, not multiplied. The first part prints ${each} per turn for n turns. The halving loop runs 3 times for n = 10 (10, 5, 2) and prints ${per} lines each time. The total is ${each * 10 + per * 3}. The linear part decides the growth.`,
          },
        ),
    ),
    {
      ...base,
      id: "java-time-complexity-2-round-up",
      prompt: { id: "Tulis semua output program.", en: "Write everything the program prints." },
      ...varying(
        [5, 4],
        (int) => [int(3, 6), int(3, 9)],
        ([step, q]) => ({
          explanation: {
            id: `Untuk n = ${step * q}, i berhenti tepat sebelum n, jadi ${q} putaran. Satu angka lebih besar, n = ${step * q + 1}, sudah butuh satu putaran lagi: ${q + 1}. Untuk n = ${step * q + step} tetap ${q + 1}. Hasil bagi n dengan ${step} dibulatkan ke atas.`,
            en: `For n = ${step * q}, i stops right before n, so there are ${q} turns. One more, n = ${step * q + 1}, already needs another turn: ${q + 1}. For n = ${step * q + step} it is still ${q + 1}. It is n divided by ${step}, rounded up.`,
          },
          task: {
            type: "output",
            code: `int turns(int n) {
    int count = 0;
    for (int i = 0; i < n; i += ${step}) {
        count++;
    }
    return count;
}

void main() {
    IO.println(turns(${step * q}));
    IO.println(turns(${step * q + 1}));
    IO.println(turns(${step * q + step}));
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-time-complexity-2-thirds",
      prompt: { id: "Tulis semua output program.", en: "Write everything the program prints." },
      ...varying(
        [130],
        (int) => [int(40, 200)],
        ([start]) => {
          const values: number[] = [];
          for (let x = start; x > 0; x = Math.floor(x / 3)) values.push(x);
          return {
            explanation: {
              id: `Setiap putaran membagi x dengan 3, dan pembagian int membuang pecahan: ${values.join(", ")}, lalu 0 yang menghentikan loop. Hanya ${values.length} putaran. Membagi dengan angka tetap, bukan hanya 2, tetap logaritmik.`,
              en: `Every turn divides x by 3, and int division drops the fraction: ${values.join(", ")}, then 0, which stops the loop. Only ${values.length} turns. Dividing by any fixed number, not only 2, is still logarithmic.`,
            },
            task: {
              type: "output",
              code: `void main() {
    int x = ${start};
    while (x > 0) {
        IO.println(x);
        x /= 3;
    }
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-time-complexity-2-shrinking",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "Fill in the variables right after the given line has run.",
      },
      ...varying(
        [7],
        (int) => [int(6, 30)],
        ([a]) => ({
          explanation: {
            id: `Loop dalam berjalan i kali, dan i mengecil: ${a}, ${a - 1}, ${a - 2}. Jadi total bertambah makin sedikit: ${a}, ${2 * a - 1}, ${3 * a - 3}. Kesalahan umum adalah menambah ${a} di setiap putaran.`,
            en: `The inner loop runs i times, and i shrinks: ${a}, ${a - 1}, ${a - 2}. So total grows by less each time: ${a}, ${2 * a - 1}, ${3 * a - 3}. A common mistake is to add ${a} on every turn.`,
          },
          task: {
            type: "trace",
            code: `void main() {
    int total = 0;
    int rows = 0;
    for (int i = ${a}; i > 0; i--) {
        for (int j = 0; j < i; j++) {
            total++;
        }
        rows++;
    }
    IO.println(rows + " " + total);
}`,
            checkpoints: [
              { line: 8, visit: 1, variables: ["i", "total"] },
              { line: 8, visit: 2, variables: ["i", "total"] },
              { line: 8, visit: 3, variables: ["i", "total"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-time-complexity-2-halving-rows",
      prompt: {
        id: "Hitung hanya pemanggilan IO.println() saat work(n) dipanggil sekali.",
        en: "Count only the IO.println() calls when work(n) is called once.",
      },
      code: `void work(int n) {
    for (int i = n; i > 0; i /= 2) {
        for (int j = 0; j < i; j++) {
            IO.println(i + " " + j);
        }
    }
}

void main() {}`,
      choices: [
        {
          prompt: { id: "Jumlah pemanggilan untuk n = 32", en: "Number of calls for n = 32" },
          options: [
            { id: "192", en: "192" },
            { id: "528", en: "528" },
            { id: "63", en: "63" },
          ],
        },
        {
          prompt: { id: "Pertumbuhan saat n membesar", en: "Growth as n gets bigger" },
          options: [
            { id: "Linear", en: "Linear" },
            { id: "n log n", en: "n log n" },
            { id: "Kuadratik", en: "Quadratic" },
          ],
        },
      ],
      explanation: {
        id: "Baris-baris grid berisi 32, 16, 8, 4, 2, 1 pemanggilan, jumlahnya 63. Untuk n apa pun, n + n/2 + n/4 + ... selalu kurang dari 2n, jadi linear. Mengalikan n dengan banyaknya putaran luar salah, karena loop dalam ikut mengecil.",
        en: "The rows hold 32, 16, 8, 4, 2, 1 calls, 63 in total. For any n, n + n/2 + n/4 + ... stays below 2n, so it is linear. Multiplying n by the number of outer turns is wrong, because the inner loop shrinks too.",
      },
      task: { type: "choice", answers: [2, 0] },
    },
    {
      ...base,
      id: "java-time-complexity-2-stair-lines",
      prompt: {
        id: "Sebuah program mencetak tangga kursi. Baris ke-i, untuk i dari 1 sampai n, punya i kursi dan mencetak satu baris per kursi. Setelah kursinya, setiap baris tangga mencetak satu baris pemisah. Tulis stairLines(n) yang mengembalikan banyaknya baris, untuk n dari 0 sampai 1000. Untuk n = 0 hasilnya 0.",
        en: "A program prints a staircase of chairs. Row i, for i from 1 to n, has i chairs and prints one line per chair. After its chairs, every row of the staircase prints one separator line. Write stairLines(n), which returns the number of lines, for n from 0 to 1000. For n = 0 the result is 0.",
      },
      starter: `int stairLines(int n) {
    return 0;
}`,
      solution: `int stairLines(int n) {
    return n * (n + 1) / 2 + n;
}`,
      explanation: {
        id: "Kursi memberi 1 + 2 + ... + n = n(n+1)/2 baris, bukan n x n, karena baris ke-i hanya punya i kursi. Baris pemisah berjalan sekali per baris tangga, jadi n lagi. Untuk n = 3 hasilnya 6 + 3 = 9. Loop yang menjumlahkan baris demi baris juga benar.",
        en: "The chairs give 1 + 2 + ... + n = n(n+1)/2 lines, not n x n, because row i has only i chairs. The separator line runs once per row of the staircase, so n more. For n = 3 that is 6 + 3 = 9. A loop that adds row by row is also correct.",
      },
      task: {
        type: "code",
        tests: [
          { call: "stairLines(3)", expected: "9" },
          { call: "stairLines(1)", expected: "2" },
          { call: "stairLines(0)", expected: "0", hidden: true },
          { call: "stairLines(6)", expected: "27", hidden: true },
          { call: "stairLines(1000)", expected: "501500", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-time-complexity-2-fix-powers",
      prompt: {
        id: "powersUpTo(n) harus mengembalikan banyaknya angka 1, 2, 4, 8, ... yang tidak lebih besar dari n. n antara 0 dan 1000000. Untuk n = 0 hasilnya 0. Kode ini salah untuk sebagian n. Perbaiki.",
        en: "powersUpTo(n) must return how many of the numbers 1, 2, 4, 8, ... are not larger than n. n is between 0 and 1000000. For n = 0 the result is 0. This code is wrong for some n. Fix it.",
      },
      starter: `int powersUpTo(int n) {
    int count = 0;
    for (int i = 1; i < n; i *= 2) {
        count++;
    }
    return count;
}`,
      solution: `int powersUpTo(int n) {
    int count = 0;
    for (int i = 1; i <= n; i *= 2) {
        count++;
    }
    return count;
}`,
      explanation: {
        id: "Dengan i < n, angka yang tepat sama dengan n terlewat, misalnya 8 saat n = 8. Kondisinya harus i <= n. Untuk n ≥ 1 loop itu berjalan floor(log n) + 1 kali.",
        en: "With i < n, a number equal to n is missed, such as 8 when n = 8. The condition must be i <= n. For n ≥ 1 that loop runs floor(log n) + 1 times.",
      },
      task: {
        type: "code",
        tests: [
          { call: "powersUpTo(16)", expected: "5" },
          { call: "powersUpTo(20)", expected: "5" },
          { call: "powersUpTo(1)", expected: "1", hidden: true },
          { call: "powersUpTo(0)", expected: "0", hidden: true },
          { call: "powersUpTo(4096)", expected: "13", hidden: true },
        ],
      },
    },
  ],
};
