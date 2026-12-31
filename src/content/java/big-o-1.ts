import type { Growth } from "@/grading";
import type { LevelContent, Localized, Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "big-o-1" };

function count(id: string, n: number, formula: string, growth: Growth, body: string, explanation: Localized): Question {
  return {
    ...base,
    id: `java-big-o-1-${id}`,
    prompt: {
      id: `Hitung hanya pemanggilan IO.println() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = ${n}, apa rumus tepatnya, dan bagaimana pertumbuhannya?`,
      en: `Count only the IO.println() calls when work(n) is called once. How many are there for n = ${n}, what is the exact formula, and how does it grow?`,
    },
    explanation,
    task: { type: "complexity", code: `void work(int n) {\n${body}\n}`, call: "work(n)", n, formula, growth },
  };
}

export const bigO1: LevelContent = {
  lesson: {
    level: "big-o-1",
    sections: [
      {
        title: { id: "Dari hitungan tepat ke gambaran besar", en: "From an exact count to the big picture" },
        body: {
          id: "Kalau temanmu bertanya berapa lama perjalanan ke luar kota, kamu menjawab sekitar tiga jam, bukan menyebut setiap detik. Big O juga begitu. Ia membuang detail kecil dan menyimpan cara pekerjaan bertambah saat input membesar.\n\nKamu sudah bisa menghitung jumlah tepat, misalnya `3n + 2`. Big O meringkasnya menjadi `O(n)`.\n\nDi program ini baris 2 dan baris 7 berjalan sekali, sedangkan baris 4 dan 5 berjalan `n` kali. Totalnya `2n + 2`. Untuk `n` = 3 ada 8 kali `IO.println`. Big O-nya `O(n)`.",
          en: "When a friend asks how long the trip out of town takes, you say about three hours, not every second of it. Big O works the same way. It drops small details and keeps how the work grows as the input gets bigger.\n\nYou can already find an exact count, such as `3n + 2`. Big O sums it up as `O(n)`.\n\nIn this program lines 2 and 7 run once, while lines 4 and 5 run `n` times. The total is `2n + 2`. For `n` = 3 there are 8 calls to `IO.println`. Its Big O is `O(n)`.",
        },
        code: `void show(int n) {
    IO.println("start");
    for (int i = 0; i < n; i++) {
        IO.println("item " + i);
        IO.println("ok");
    }
    IO.println("end");
}

void main() {
    show(3);
}`,
      },
      {
        title: { id: "Dua aturan penyederhanaan", en: "Two rules for simplifying" },
        body: {
          id: "Pertama, simpan suku yang tumbuh paling cepat. Di `n² + 100n + 500`, suku `n²` yang menang. Kedua, buang faktor konstanta. `5n²` menjadi `n²`. Hasilnya `O(n²)`.\n\nMengapa adil? Untuk `n` = 10, `100n` bernilai 1000 dan `n²` hanya 100. Untuk `n` = 1000, `100n` bernilai 100000, tetapi `n²` sudah 1000000. Konstanta hanya menunda saat suku yang lebih cepat menyalip.\n\nIngat batasnya: untuk input kecil, konstanta tetap bisa berpengaruh.",
          en: "First, keep the term that grows fastest. In `n² + 100n + 500`, the `n²` term wins. Second, drop constant factors. `5n²` becomes `n²`. The result is `O(n²)`.\n\nWhy is this fair? For `n` = 10, `100n` is 1000 and `n²` is only 100. For `n` = 1000, `100n` is 100000, but `n²` is already 1000000. A constant only delays the moment the faster term takes over.\n\nRemember the limit: on small inputs, constants can still matter.",
        },
      },
      {
        title: { id: "Keluarga pertumbuhan", en: "The growth families" },
        body: {
          id: "Dari yang paling lambat tumbuh: `O(1)` tetap, misalnya membaca satu elemen array lewat index. `O(log n)` muncul saat masalah dibagi dua tiap langkah. `O(n)` menyentuh tiap elemen sekali. `O(n log n)` adalah `n` kali pekerjaan logaritmik. `O(n²)` memasangkan setiap elemen dengan setiap elemen. `O(2^n)` menjadi dua kali lipat setiap `n` bertambah 1.\n\nProgram ini membagi dua angka 40. Yang dicetak 40, 20, 10, 5, 2, 1, hanya 6 langkah. Lalu program mencetak `1 << 10`, yaitu 2 pangkat 10 = 1024, contoh betapa cepatnya pertumbuhan eksponensial.",
          en: "From slowest growing: `O(1)` stays fixed, such as reading one array element by index. `O(log n)` appears when the problem is halved at every step. `O(n)` touches each element once. `O(n log n)` is `n` times a logarithmic amount of work. `O(n²)` pairs every element with every element. `O(2^n)` doubles each time `n` grows by 1.\n\nThis program halves the number 40. It prints 40, 20, 10, 5, 2, 1, only 6 steps. Then it prints `1 << 10`, which is 2 to the power 10 = 1024, an example of how fast exponential growth is.",
        },
        code: `void main() {
    int n = 40;
    while (n > 0) {
        IO.println(n);
        n /= 2;
    }
    IO.println(1 << 10);
}`,
      },
      {
        title: { id: "Big O adalah batas atas", en: "Big O is an upper bound" },
        body: {
          id: "`O(n)` artinya: untuk `n` yang cukup besar, pekerjaan tidak melebihi suatu konstanta kali `n`. Ini batas atas. Jadi program linear secara teknis juga `O(n²)`, seperti orang bertinggi 170 cm juga di bawah 3 meter.\n\nJawaban itu benar tetapi tidak berguna. Kebiasaannya, kita menyebut batas paling ketat yang berguna, yaitu `O(n)`.",
          en: "`O(n)` means: for large enough `n`, the work is at most some constant times `n`. It is an upper bound. So a linear program is technically also `O(n²)`, just as a person 170 cm tall is also under 3 meters.\n\nThat answer is true but not useful. The habit is to name the tightest useful bound, which is `O(n)`.",
        },
      },
      {
        title: { id: "Checklist dan kesalahan umum", en: "Checklist and common mistakes" },
        body: {
          id: "Checklist: tulis hitungannya, pilih suku tercepat, buang konstantanya, lalu cek apakah itu batas yang ketat.\n\nKesalahan umum: menulis `O(3n)` padahal cukup `O(n)`, menganggap setiap loop bersarang pasti `O(n²)` padahal batas loop dalam bisa tetap atau logaritmik, dan menyimpulkan pola hanya dari beberapa nilai `n`. Beberapa contoh membantu menebak, tetapi alasannya datang dari membaca kodenya.",
          en: "Checklist: write the count, pick the fastest term, drop its constant, then check that the bound is tight.\n\nCommon mistakes: writing `O(3n)` when `O(n)` is enough, assuming every nested loop is `O(n²)` when the inner limit may be fixed or logarithmic, and concluding the pattern from a few values of `n`. Examples help you guess, but the reason comes from reading the code.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "java-big-o-1-simplify",
      prompt: {
        id: "Sebuah program melakukan tepat 4n² + 500n + 30 langkah. Apa Big O yang paling ketat?",
        en: "A program does exactly 4n² + 500n + 30 steps. What is the tightest Big O?",
      },
      choices: [
        {
          prompt: { id: "Big O", en: "Big O" },
          options: [
            { id: "O(n)", en: "O(n)" },
            { id: "O(500n)", en: "O(500n)" },
            { id: "O(n²)", en: "O(n²)" },
            { id: "O(4n² + 500n)", en: "O(4n² + 500n)" },
          ],
        },
      ],
      explanation: {
        id: "Suku n² tumbuh paling cepat, jadi 500n dan 30 dibuang, lalu konstanta 4 juga dibuang. Angka 500 memang besar, tetapi begitu n cukup besar, 4n² jauh melampaui 500n.",
        en: "The n² term grows fastest, so 500n and 30 are dropped, and then the factor 4 is dropped too. 500 is a large number, but once n is big enough, 4n² is far beyond 500n.",
      },
      task: { type: "choice", answers: [2] },
    },
    count(
      "three-per-item",
      12,
      "3n+4",
      "linear",
      `    IO.println("start");
    for (int i = 0; i < n; i++) {
        IO.println("read " + i);
        IO.println("check " + i);
        IO.println("save " + i);
    }
    IO.println("sum");
    IO.println("report");
    IO.println("end");`,
      {
        id: "Tiga IO.println di dalam loop berjalan n kali, lalu ada empat di luar. Rumus tepatnya 3n + 4, yaitu 40 untuk n = 12. Untuk Big O, konstanta 3 dan 4 dibuang, sehingga menjadi O(n).",
        en: "The three IO.println calls inside the loop run n times, and there are four outside it. The exact formula is 3n + 4, which is 40 for n = 12. For Big O the constants 3 and 4 are dropped, which gives O(n).",
      },
    ),
    count(
      "halving",
      32,
      "floor(log n)+1",
      "logarithmic",
      `    for (int left = n; left > 0; left /= 2) {
        IO.println(left);
    }`,
      {
        id: "Untuk n = 32, yang dicetak adalah 32, 16, 8, 4, 2, 1, jadi 6 pemanggilan. Setiap putaran membagi dua, sehingga jumlahnya floor(log n) + 1 dan tumbuh O(log n). Jangan lupa putaran saat left bernilai 1.",
        en: "For n = 32 it prints 32, 16, 8, 4, 2, 1, so 6 calls. Each turn halves the value, so the count is floor(log n) + 1 and grows as O(log n). Do not forget the turn where left is 1.",
      },
    ),
    {
      ...base,
      id: "java-big-o-1-crossover",
      prompt: { id: "Tulis semua output program.", en: "Write everything the program prints." },
      explanation: {
        id: "Untuk n = 100, 1000n lebih besar daripada n². Keduanya sama di n = 1000, lalu n² jauh lebih besar di n = 10000. Itu sebabnya konstanta boleh dibuang untuk n besar, walaupun pada input kecil konstanta tetap berpengaruh.",
        en: "For n = 100, 1000n is larger than n². They are equal at n = 1000, and n² is far larger at n = 10000. That is why constants can be dropped for large n, although they still matter on small inputs.",
      },
      task: {
        type: "output",
        code: `void main() {
    for (int n : new int[]{100, 1000, 10000}) {
        IO.println(1000 * n + " " + n * n);
    }
}`,
      },
    },
    {
      ...base,
      id: "java-big-o-1-upper-bound",
      prompt: {
        id: "Sebuah program melakukan tepat 3n + 2 langkah. Pernyataan mana yang benar?",
        en: "A program does exactly 3n + 2 steps. Which statement is true?",
      },
      choices: [
        {
          prompt: { id: "Pernyataan", en: "Statement" },
          options: [
            { id: "O(n²) salah, karena program ini tidak punya loop bersarang", en: "O(n²) is false, because the program has no nested loop" },
            { id: "O(n²) benar sebagai batas atas, tetapi O(n) lebih ketat dan lebih berguna", en: "O(n²) is true as an upper bound, but O(n) is tighter and more useful" },
            { id: "O(1) benar, karena 2 adalah konstanta", en: "O(1) is true, because 2 is a constant" },
            { id: "Hanya O(3n + 2) yang boleh ditulis", en: "Only O(3n + 2) may be written" },
          ],
        },
      ],
      explanation: {
        id: "Big O adalah batas atas, jadi sesuatu yang tumbuh tidak lebih cepat dari n juga tidak lebih cepat dari n². Kita tetap menyebut batas yang paling ketat karena informasinya paling banyak. O(1) salah karena 3n + 2 terus naik.",
        en: "Big O is an upper bound, so something that grows no faster than n also grows no faster than n². We still name the tightest bound because it says the most. O(1) is false because 3n + 2 keeps rising.",
      },
      task: { type: "choice", answers: [1] },
    },
    count(
      "n-log-n",
      16,
      "n*floor(log n)",
      "linearithmic",
      `    for (int i = 0; i < n; i++) {
        for (int size = n; size > 1; size /= 2) {
            IO.println(i + " " + size);
        }
    }`,
      {
        id: "Loop luar berjalan n kali. Loop dalam membagi dua sampai 1, jadi berjalan floor(log n) kali. Untuk n = 16 hasilnya 16 x 4 = 64. Pertumbuhannya O(n log n), bukan O(n²), walaupun loopnya bersarang.",
        en: "The outer loop runs n times. The inner loop halves until 1, so it runs floor(log n) times. For n = 16 that is 16 x 4 = 64. It grows as O(n log n), not O(n²), even though the loops are nested.",
      },
    ),
    {
      ...base,
      id: "java-big-o-1-fixed-inner",
      prompt: {
        id: "Hitung hanya pemanggilan IO.println() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 8, apa rumus tepatnya, dan bagaimana pertumbuhannya?",
        en: "Count only the IO.println() calls when work(n) is called once. How many are there for n = 8, what is the exact formula, and how does it grow?",
      },
      ...varying(
        [5, 3],
        (int) => [int(2, 6), int(1, 5)],
        ([inner, tail]) => ({
          explanation: {
            id: `Loop dalam selalu berjalan ${inner} kali, tidak bergantung pada n. Jadi totalnya ${inner}n + ${tail}, yaitu ${inner * 8 + tail} untuk n = 8, dan itu O(n). Dua loop bersarang belum tentu O(n²).`,
            en: `The inner loop always runs ${inner} times, whatever n is. So the total is ${inner}n + ${tail}, which is ${inner * 8 + tail} for n = 8, and that is O(n). Two nested loops are not always O(n²).`,
          },
          task: {
            type: "complexity",
            code: `void work(int n) {
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < ${inner}; j++) {
            IO.println(i + " " + j);
        }
    }
    for (int k = 0; k < ${tail}; k++) {
        IO.println("tail " + k);
    }
}`,
            call: "work(n)",
            n: 8,
            formula: `${inner}n+${tail}`,
            growth: "linear",
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-big-o-1-constant",
      prompt: {
        id: "Hitung hanya pemanggilan IO.println() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 2000, apa rumus tepatnya, dan bagaimana pertumbuhannya?",
        en: "Count only the IO.println() calls when work(n) is called once. How many are there for n = 2000, what is the exact formula, and how does it grow?",
      },
      ...varying(
        [6, 2],
        (int) => [int(3, 9), int(2, 5)],
        ([rows, extra]) => ({
          explanation: {
            id: `Batas kedua loop adalah angka tetap, bukan n. Jumlahnya selalu 1 + ${rows} + ${extra} = ${1 + rows + extra}, berapa pun n. Itu O(1). Adanya loop atau parameter n tidak otomatis berarti O(n).`,
            en: `Both loop limits are fixed numbers, not n. The count is always 1 + ${rows} + ${extra} = ${1 + rows + extra}, whatever n is. That is O(1). A loop or a parameter n does not automatically mean O(n).`,
          },
          task: {
            type: "complexity",
            code: `void work(int n) {
    IO.println("n is " + n);
    for (int i = 0; i < ${rows}; i++) {
        IO.println("row " + i);
    }
    for (int j = 0; j < ${extra}; j++) {
        IO.println("extra " + j);
    }
}`,
            call: "work(n)",
            n: 2000,
            formula: `${1 + rows + extra}`,
            growth: "constant",
          },
        }),
      ),
    },
    count(
      "doubling-work",
      5,
      "2^n",
      "exponential",
      `    int total = 1;
    for (int i = 0; i < n; i++) {
        total = total * 2;
    }
    for (int k = 0; k < total; k++) {
        IO.println(k);
    }`,
      {
        id: "Loop pertama tidak mencetak apa pun, ia hanya menggandakan total sebanyak n kali, jadi total = 2^n. Loop kedua mencetak 2^n kali, yaitu 32 untuk n = 5. Setiap n bertambah 1, pekerjaan menjadi dua kali lipat: O(2^n).",
        en: "The first loop prints nothing, it only doubles total n times, so total = 2^n. The second loop prints 2^n times, which is 32 for n = 5. Each time n grows by 1 the work doubles: O(2^n).",
      },
    ),
    {
      ...base,
      id: "java-big-o-1-double-input",
      prompt: { id: "Tulis semua output program.", en: "Write everything the program prints." },
      ...varying(
        [4, 18],
        (int) => [int(3, 9), int(10, 25)],
        ([factor, n]) => ({
          explanation: {
            id: `Saat n digandakan dari ${n} menjadi ${2 * n}, hasil linear hanya menjadi 2 kali: ${factor * n} ke ${factor * 2 * n}. Hasil square menjadi 4 kali: ${n * n} ke ${4 * n * n}. Faktor ${factor} tidak mengubah perbandingan itu, sehingga boleh dibuang.`,
            en: `When n doubles from ${n} to ${2 * n}, the linear result only becomes 2 times as large: ${factor * n} to ${factor * 2 * n}. The square result becomes 4 times as large: ${n * n} to ${4 * n * n}. The factor ${factor} does not change that ratio, so it can be dropped.`,
          },
          task: {
            type: "output",
            code: `int linear(int n) {
    return ${factor} * n;
}

int square(int n) {
    return n * n;
}

void main() {
    IO.println(linear(${n}) + " " + linear(${2 * n}));
    IO.println(square(${n}) + " " + square(${2 * n}));
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-big-o-1-leading-share",
      prompt: { id: "Tulis semua output program.", en: "Write everything the program prints." },
      ...varying(
        [60],
        (int) => [int(20, 90)],
        ([factor]) => {
          const share = (n: number) => Math.floor((100 * n * n) / (n * n + factor * n));
          return {
            explanation: {
              id: `Setiap baris output adalah persentase suku n² dari total n² + ${factor}n. Pembagian int membuang pecahan, jadi nilainya ${share(10)}, ${share(100)}, lalu ${share(1000)}. Makin besar n, makin kecil pengaruh ${factor}n. Itu sebabnya hanya suku tercepat yang disimpan.`,
              en: `Each output line is the share of the n² term in the total n² + ${factor}n, as a percentage. int division drops the fraction, so it is ${share(10)}, ${share(100)} and then ${share(1000)}. The larger n is, the less ${factor}n matters. That is why only the fastest term is kept.`,
            },
            task: {
              type: "output",
              code: `void main() {
    for (int n = 10; n <= 1000; n *= 10) {
        int total = n * n + ${factor} * n;
        IO.println(100 * n * n / total);
    }
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-big-o-1-three-growths",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "Fill in the variables right after the given line has run.",
      },
      ...varying(
        [4, 7],
        (int) => [int(3, 8), int(1, 9)],
        ([factor, extra]) => ({
          explanation: {
            id: `linear naik ${factor} setiap putaran, square naik makin cepat, dan power menjadi 2 kali lipat. Saat i = 2, power baru 4 sedangkan linear sudah ${2 * factor + extra}. Saat i = 6, power = 64 sudah melewati square = 36 dan linear = ${6 * factor + extra}. Jangan menilai pertumbuhan dari nilai awal saja.`,
            en: `linear rises by ${factor} each round, square rises faster and faster, and power doubles. At i = 2, power is only 4 while linear is already ${2 * factor + extra}. At i = 6, power = 64 has passed square = 36 and linear = ${6 * factor + extra}. Do not judge growth from the first values only.`,
          },
          task: {
            type: "trace",
            code: `void main() {
    int power = 1;
    for (int i = 1; i <= 6; i++) {
        int linear = ${factor} * i + ${extra};
        int square = i * i;
        power = power * 2;
        IO.println(linear + " " + square + " " + power);
    }
}`,
            checkpoints: [
              { line: 6, visit: 2, variables: ["linear", "square", "power"] },
              { line: 6, visit: 4, variables: ["linear", "square", "power"] },
              { line: 6, visit: 6, variables: ["linear", "square", "power"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-big-o-1-families",
      prompt: {
        id: "items adalah array berisi n angka. Pilih Big O waktu yang paling ketat untuk tiap method.",
        en: "items is an array of n numbers. Pick the tightest time Big O for each method.",
      },
      code: `void ends(int[] items) {
    IO.println(items[0] + " " + items[items.length - 1]);
}

void everyOther(int[] items) {
    for (int i = 0; i < items.length; i += 2) {
        IO.println(items[i]);
    }
}

void jumps(int[] items) {
    for (int i = 1; i < items.length; i *= 3) {
        IO.println(items[i]);
    }
}

void main() {}`,
      choices: ["ends", "everyOther", "jumps"].map((name) => ({
        prompt: { id: name, en: name },
        options: ["O(1)", "O(log n)", "O(n)", "O(n²)"].map((text) => ({ id: text, en: text })),
      })),
      explanation: {
        id: "ends membaca dua elemen lewat index, berapa pun n: O(1). everyOther berjalan sekitar n / 2 kali, dan konstanta 1/2 dibuang: O(n). Di jumps, i dikali 3 setiap putaran, jadi putarannya tumbuh seperti logaritma: O(log n). Menambah i dengan 2 berbeda dengan mengalikan i.",
        en: "ends reads two elements by index, whatever n is: O(1). everyOther runs about n / 2 times, and the factor 1/2 is dropped: O(n). In jumps, i is multiplied by 3 each turn, so the turns grow like a logarithm: O(log n). Adding 2 to i is not the same as multiplying i.",
      },
      task: { type: "choice", answers: [0, 2, 1] },
    },
    {
      ...base,
      id: "java-big-o-1-dominant-term",
      prompt: {
        id: "Tiap bagian memberi jumlah langkah yang tepat. Pilih Big O yang paling ketat.",
        en: "Each part gives an exact number of steps. Pick the tightest Big O.",
      },
      choices: [
        {
          prompt: { id: "20 log n + 4n", en: "20 log n + 4n" },
          options: ["O(log n)", "O(20 log n)", "O(n)", "O(n log n)"].map((text) => ({ id: text, en: text })),
        },
        {
          prompt: { id: "3n(n - 1)", en: "3n(n - 1)" },
          options: ["O(n)", "O(n²)", "O(n³)", "O(1)"].map((text) => ({ id: text, en: text })),
        },
        {
          prompt: { id: "8000", en: "8000" },
          options: ["O(1)", "O(log n)", "O(n)"].map((text) => ({ id: text, en: text })),
        },
      ],
      explanation: {
        id: "n tumbuh lebih cepat daripada log n, walaupun log n punya faktor 20, jadi O(n). 3n(n - 1) sama dengan 3n² - 3n, sehingga O(n²). Angka tetap sebesar apa pun adalah O(1).",
        en: "n grows faster than log n, even though log n has the factor 20, so it is O(n). 3n(n - 1) equals 3n² - 3n, so it is O(n²). A fixed number, however large, is O(1).",
      },
      task: { type: "choice", answers: [2, 1, 0] },
    },
    {
      ...base,
      id: "java-big-o-1-count-halvings",
      prompt: {
        id: "Tulis countHalvings(n) yang mengembalikan berapa kali n bisa dibagi dua (dibulatkan ke bawah) sampai nilainya 1 atau kurang. n tidak negatif. Untuk n = 0 atau n = 1, kembalikan 0. Waktunya harus O(log n).",
        en: "Write countHalvings(n), which returns how many times n can be halved (rounding down) until it is 1 or less. n is not negative. For n = 0 or n = 1, return 0. The time should be O(log n).",
      },
      starter: `int countHalvings(int n) {
    return 0;
}`,
      solution: `int countHalvings(int n) {
    int steps = 0;
    while (n > 1) {
        n /= 2;
        steps++;
    }
    return steps;
}`,
      explanation: {
        id: "Setiap putaran membagi n menjadi setengah, jadi banyak putarannya sekitar log n. Pembagian int sudah membuang pecahan. Kesalahan umum adalah memakai kondisi n > 0, yang menambah satu putaran.",
        en: "Each turn cuts n in half, so there are about log n turns. int division already drops the fraction. A common mistake is the condition n > 0, which adds one turn.",
      },
      task: {
        type: "code",
        tests: [
          { call: "countHalvings(32)", expected: "5" },
          { call: "countHalvings(1)", expected: "0" },
          { call: "countHalvings(0)", expected: "0", hidden: true },
          { call: "countHalvings(200)", expected: "7", hidden: true },
          { call: "countHalvings(63)", expected: "5", hidden: true },
          { call: "countHalvings(1000000000)", expected: "29", hidden: true },
        ],
      },
    },
  ],
};
