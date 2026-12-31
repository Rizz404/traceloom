import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "tracing-1" };
const predict = {
  id: "Tulis semua output program, satu baris per IO.println().",
  en: "Write everything the program prints, one line per IO.println().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const tracing1: LevelContent = {
  lesson: {
    level: "tracing-1",
    sections: [
      {
        title: { id: "Kamu yang jadi komputer", en: "You are the computer" },
        body: {
          id: "Bayangkan kamu kasir yang mencatat belanjaan di kertas. Setiap ada barang, kamu lihat total terakhir, hitung total baru, lalu coret yang lama. Kamu tidak menebak total dari ingatan.\n\nTracing atau dry run bekerja seperti itu. Kamu menjalankan program dengan tangan, satu instruksi demi satu instruksi, sambil mencatat nilai setiap variabel. Semua yang sudah kamu pelajari bertemu di sini: variabel, kondisi, loop, dan method.\n\nSiapkan dua tempat catatan yang terpisah. Tempat pertama berisi state, yaitu nilai variabel saat ini. Tempat kedua berisi output, yaitu teks yang sudah dicetak. State bisa berubah berkali-kali tanpa mencetak apa pun. Sebaliknya, baris yang sudah tercetak tidak berubah walaupun variabelnya berubah.",
          en: "Imagine you are a cashier who notes purchases on paper. For every item you look at the latest total, work out the new total and cross out the old one. You do not guess the total from memory.\n\nTracing, or a dry run, works the same way. You run the program by hand, one instruction at a time, and note the value of every variable. Everything you have learned meets here: variables, conditions, loops and methods.\n\nKeep two separate places for your notes. The first holds the state, which is the current value of the variables. The second holds the output, which is the text printed so far. The state can change many times without printing anything. A printed line, however, does not change even when the variable changes.",
        },
      },
      {
        title: { id: "Rutinitas enam langkah", en: "The six step routine" },
        body: {
          id: "Mulai dari baris pertama di dalam `main`, lalu pakai urutan yang sama untuk setiap instruksi. Pertama, cari instruksi yang sedang aktif. Kedua, baca state terbaru, bukan nilai awal.\n\nKetiga, hitung ekspresinya, misalnya sisi kanan assignment atau sebuah kondisi. Keempat, kalau ada assignment, tulis nilai baru dan coret nilai lama. `i++` dan `total += i` juga assignment.\n\nKelima, catat output hanya jika instruksi itu menjalankan `IO.println`. `return`, assignment, dan kondisi sendiri tidak mencetak apa pun. Keenam, tentukan instruksi berikutnya. Jangan langsung turun satu baris: `if` bisa melompati blok, loop bisa kembali ke atas, dan `return` keluar dari method.",
          en: "Start at the first line inside `main`, and then use the same order for every instruction. First, find the active instruction. Second, read the latest state, not the starting values.\n\nThird, evaluate the expression, such as the right side of an assignment or a condition. Fourth, if there is an assignment, write the new value and cross out the old one. `i++` and `total += i` are assignments too.\n\nFifth, record output only if that instruction runs `IO.println`. `return`, assignments and conditions print nothing by themselves. Sixth, find the next instruction. Do not just move one line down: an `if` can skip a block, a loop can go back to the top, and `return` leaves the method.",
        },
      },
      {
        title: { id: "Contoh: loop dan kondisi", en: "Example: a loop and a condition" },
        body: {
          id: "State awal setelah baris 2 dan 3: `coins` bernilai 9 dan `day` bernilai 1. Baris 4 memeriksa 1 <= 3, hasilnya `true`, jadi masuk ke loop.\n\nHari ke-1: kondisi di baris 5 salah karena 1 bukan 2. Baris 8 mengubah `coins` menjadi 11. Baris 10 mencetak `1 11`. Lalu `day` naik menjadi 2.\n\nHari ke-2: kondisi di baris 5 benar, jadi baris 6 mengubah `coins` menjadi 5. Baris 8 dilewati. Baris 10 mencetak `2 5`.\n\nHari ke-3: baris 8 mengubah `coins` menjadi 7 dan baris 10 mencetak `3 7`. Setelah itu `day` menjadi 4, kondisi loop salah, dan baris 13 mencetak `7`.",
          en: "The starting state after lines 2 and 3: `coins` is 9 and `day` is 1. Line 4 checks 1 <= 3, which is `true`, so the loop body runs.\n\nDay 1: the condition on line 5 is false because 1 is not 2. Line 8 changes `coins` to 11. Line 10 prints `1 11`. Then `day` goes up to 2.\n\nDay 2: the condition on line 5 is true, so line 6 changes `coins` to 5. Line 8 is skipped. Line 10 prints `2 5`.\n\nDay 3: line 8 changes `coins` to 7 and line 10 prints `3 7`. After that `day` becomes 4, the loop condition is false, and line 13 prints `7`.",
        },
        code: `void main() {
    int coins = 9;
    int day = 1;
    while (day <= 3) {
        if (day == 2) {
            coins -= 6;
        } else {
            coins += 2;
        }
        IO.println(day + " " + coins);
        day++;
    }
    IO.println(coins);
}`,
      },
      {
        title: { id: "Saat method dipanggil", en: "When a method is called" },
        body: {
          id: "Method punya catatan sendiri. Saat baris 7 memanggil `grow`, tandai dulu posisimu di baris itu. Buat catatan baru berisi parameter `x` dengan nilai 6.\n\nBaris 2 mengubah `x` di catatan itu menjadi 24. Baris 3 mengembalikan 24. Sekarang buang catatan method, kembali ke baris 7, dan simpan 24 ke `result`.\n\nVariabel `x` di `main` tetap 6, karena parameter `x` hanya menerima salinan nilainya dan kebetulan bernama sama. Jadi baris 8 mencetak `6 24`.",
          en: "A method has its own notes. When line 7 calls `grow`, first mark your place on that line. Start a new note with the parameter `x` set to 6.\n\nLine 2 changes the `x` in that note to 24. Line 3 returns 24. Now throw away the method note, go back to line 7 and store 24 in `result`.\n\nThe `x` in `main` is still 6, because the parameter `x` only received a copy of the value and happens to have the same name. So line 8 prints `6 24`.",
        },
        code: `int grow(int x) {
    x = x * 4;
    return x;
}
void main() {
    int x = 6;
    int result = grow(x);
    IO.println(x + " " + result);
}`,
      },
      {
        title: { id: "Kesalahan umum dan checklist", en: "Common mistakes and checklist" },
        body: {
          id: "Kesalahan yang sering muncul: menganggap angka terakhir yang dicetak sama dengan nilai akhir variabel, menganggap `return` mencetak sesuatu, lupa bagian update pada `for` setelah `continue`, dan tertukar antara variabel di `main` dengan parameter yang namanya sama.\n\nPeriksa juga batas loop. Uji putaran pertama dan putaran terakhir dengan teliti, termasuk pemeriksaan kondisi yang akhirnya bernilai `false`. Ingat juga bahwa pembagian `int` membuang bagian desimal.\n\nChecklist: baris mana yang aktif, apa state terbarunya, apa hasil evaluasinya, variabel mana yang berubah, apakah ada `IO.println`, dan ke mana langkah berikutnya.",
          en: "Common mistakes: assuming the last printed number equals the final value of a variable, assuming `return` prints something, forgetting the update part of a `for` after `continue`, and mixing up a variable in `main` with a parameter of the same name.\n\nAlso check the loop limits. Test the first turn and the last turn with care, including the condition check that finally becomes `false`. Remember too that division of `int` values drops the decimal part.\n\nChecklist: which line is active, what is the latest state, what does it evaluate to, which variable changes, is there an `IO.println`, and where do you go next.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "java-tracing-1-even-odd-total",
      prompt: fill,
      explanation: {
        id: "total mulai dari 4. Angka ganjil ditambahkan apa adanya, angka genap dikali 3 dulu. Jadi total berubah menjadi 5, 11, 14, lalu 26. Kesalahan yang sering terjadi adalah menjalankan kedua cabang if dalam satu putaran.",
        en: "total starts at 4. Odd numbers are added as they are, even numbers are multiplied by 3 first. So total becomes 5, 11, 14 and then 26. A common mistake is to run both branches of the if in one turn.",
      },
      task: {
        type: "trace",
        code: `void main() {
    int total = 4;
    for (int i = 1; i <= 4; i++) {
        if (i % 2 == 0) {
            total += i * 3;
        } else {
            total += i;
        }
    }
    IO.println(total);
}`,
        checkpoints: [
          { line: 7, visit: 1, variables: ["i", "total"] },
          { line: 5, visit: 1, variables: ["i", "total"] },
          { line: 7, visit: 2, variables: ["i", "total"] },
          { line: 5, visit: 2, variables: ["i", "total"] },
        ],
      },
    },
    {
      ...base,
      id: "java-tracing-1-step-until",
      prompt: predict,
      explanation: {
        id: "step mencetak argumentnya, lalu mengembalikan nilai yang empat lebih besar. return tidak mencetak apa pun, jadi hasilnya hanya disimpan ke value. Loop berhenti saat value bernilai 13, dan baris terakhir mencetaknya.",
        en: "step prints its argument and then returns a value that is four larger. return prints nothing, so the result is only stored in value. The loop stops when value is 13, and the last line prints it.",
      },
      task: {
        type: "output",
        code: `int step(int x) {
    IO.println("in " + x);
    return x + 4;
}
void main() {
    int value = 1;
    while (value < 12) {
        value = step(value);
    }
    IO.println("out " + value);
}`,
      },
    },
    {
      ...base,
      id: "java-tracing-1-boost",
      prompt: fill,
      explanation: {
        id: "Parameter score adalah variabel lokal di dalam boost, jadi score di main tetap 2. Panggilan pertama mengubah salinannya menjadi 6 dan mengembalikan 5. Panggilan kedua memulai score dari 5, mengubahnya menjadi 15, lalu mengembalikan 14.",
        en: "The parameter score is a local variable inside boost, so score in main stays 2. The first call changes its copy to 6 and returns 5. The second call starts score at 5, changes it to 15 and returns 14.",
      },
      task: {
        type: "trace",
        code: `int boost(int score) {
    score = score * 3;
    return score - 1;
}
void main() {
    int score = 2;
    int first = boost(score);
    int second = boost(first);
    IO.println(score + " " + first + " " + second);
}`,
        checkpoints: [
          { line: 2, visit: 1, variables: ["score"] },
          { line: 2, visit: 2, variables: ["score"] },
          { line: 9, visit: 1, variables: ["score", "first", "second"] },
        ],
      },
    },
    {
      ...base,
      id: "java-tracing-1-printed-or-stored",
      prompt: {
        id: "Telusuri program ini. Bedakan angka yang dicetak dengan nilai yang hanya disimpan.",
        en: "Trace this program. Keep the printed numbers apart from the values that are only stored.",
      },
      code: `void main() {
    int count = 0;
    int last = 0;
    for (int i = 1; i <= 12; i++) {
        if (i == 9) {
            break;
        }
        if (i % 4 != 0) {
            continue;
        }
        count++;
        IO.println(i);
        last = i * count;
    }
}`,
      choices: [
        {
          prompt: { id: "Angka terakhir yang dicetak", en: "The last number printed" },
          options: [
            { id: "8", en: "8" },
            { id: "12", en: "12" },
            { id: "16", en: "16" },
          ],
        },
        {
          prompt: { id: "Nilai last setelah putaran terakhir", en: "The value of last after the final turn" },
          options: [
            { id: "8", en: "8" },
            { id: "16", en: "16" },
            { id: "36", en: "36" },
          ],
        },
      ],
      explanation: {
        id: "Hanya i = 4 dan i = 8 yang sampai ke IO.println, lalu i = 9 menjalankan break. Angka terakhir yang dicetak adalah 8. last bernilai 8 x 2 = 16 dan tidak pernah dicetak. Angka 12 tidak pernah diproses karena loop sudah berhenti.",
        en: "Only i = 4 and i = 8 reach the IO.println, then i = 9 runs break. The last number printed is 8. last is 8 x 2 = 16 and is never printed. The number 12 is never processed because the loop has already stopped.",
      },
      task: { type: "choice", answers: [0, 1] },
    },
    {
      ...base,
      id: "java-tracing-1-small-and-large",
      prompt: fill,
      explanation: {
        id: "isSmall bernilai false untuk 10, 7, dan 4, jadi ketiganya masuk ke right. Angka 4 tidak lolos karena 4 < 4 salah. Angka 1 masuk ke left. Setelah putaran keempat n menjadi -2, sehingga kondisi n > 0 salah.",
        en: "isSmall is false for 10, 7 and 4, so all three go into right. The number 4 does not pass because 4 < 4 is false. The number 1 goes into left. After the fourth turn n is -2, so the condition n > 0 is false.",
      },
      task: {
        type: "trace",
        code: `boolean isSmall(int x) {
    return x < 4;
}
void main() {
    int left = 0;
    int right = 0;
    int n = 10;
    while (n > 0) {
        if (isSmall(n)) {
            left += n;
        } else {
            right += n;
        }
        n -= 3;
    }
    IO.println(left + " " + right);
}`,
        checkpoints: [
          { line: 14, visit: 1, variables: ["n", "left", "right"] },
          { line: 14, visit: 3, variables: ["n", "left", "right"] },
          { line: 14, visit: 4, variables: ["n", "left", "right"] },
        ],
      },
    },
    {
      ...base,
      id: "java-tracing-1-final-score",
      prompt: {
        id: "Tulis finalScore(start, rounds). Keduanya bilangan bulat dari 0 sampai 1000. score mulai dari start. Untuk putaran i = 1 sampai rounds: jika score genap, tambahkan i; jika ganjil, kalikan score dengan 2. Setelah perubahan pada sebuah putaran, jika score lebih dari 30, berhenti. Kembalikan score. Jika rounds 0, hasilnya start.",
        en: "Write finalScore(start, rounds). Both are whole numbers from 0 to 1000. score begins at start. For each round i = 1 to rounds: if score is even, add i; if it is odd, multiply score by 2. After the change in a round, if score is more than 30, stop. Return score. If rounds is 0, the result is start.",
      },
      starter: `int finalScore(int start, int rounds) {
    return 0;
}`,
      solution: `int finalScore(int start, int rounds) {
    int score = start;
    for (int i = 1; i <= rounds; i++) {
        if (score % 2 == 0) {
            score += i;
        } else {
            score *= 2;
        }
        if (score > 30) {
            break;
        }
    }
    return score;
}`,
      explanation: {
        id: "Satu putaran hanya menjalankan satu cabang, jadi pakai if dan else. Dua if terpisah bisa mengubah score dua kali. Pemeriksaan lebih dari 30 dilakukan setelah score diubah, dan nilai tepat 30 belum menghentikan loop.",
        en: "One round runs only one branch, so use if and else. Two separate if statements can change score twice. The check for more than 30 comes after the change, and exactly 30 does not stop the loop yet.",
      },
      task: {
        type: "code",
        tests: [
          { call: "finalScore(2, 3)", expected: "9" },
          { call: "finalScore(5, 1)", expected: "10" },
          { call: "finalScore(7, 0)", expected: "7", hidden: true },
          { call: "finalScore(15, 4)", expected: "32", hidden: true },
          { call: "finalScore(17, 3)", expected: "34", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-tracing-1-rotate",
      prompt: predict,
      ...varying(
        [4, 9, 1],
        (int) => [int(1, 9), int(1, 9), int(1, 9)],
        ([a, b, c]) => ({
          explanation: {
            id: `temp menyimpan a sebelum a ditimpa. Putaran 1 menghasilkan ${b} ${c} ${a + 1}, putaran 2 menghasilkan ${c} ${a + 1} ${b + 2}, dan putaran 3 menghasilkan ${a + 1} ${b + 2} ${c + 3}. Setiap baris assignment memakai nilai terbaru saat itu.`,
            en: `temp keeps a before a is overwritten. Round 1 gives ${b} ${c} ${a + 1}, round 2 gives ${c} ${a + 1} ${b + 2}, and round 3 gives ${a + 1} ${b + 2} ${c + 3}. Every assignment line uses the latest values at that moment.`,
          },
          task: {
            type: "output",
            code: `void main() {
    int a = ${a};
    int b = ${b};
    int c = ${c};
    for (int i = 1; i <= 3; i++) {
        int temp = a;
        a = b;
        b = c;
        c = temp + i;
        IO.println(a + " " + b + " " + c);
    }
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-tracing-1-two-ifs",
      prompt: predict,
      ...varying(
        [4, 3],
        (int) => [int(1, 9), int(1, 3)],
        ([q, j]) => {
          const start = 4 * q + 2;
          const add = 2 * j + 1;
          const step = (x: number) => {
            const half = x % 2 === 0 ? x / 2 : x;
            return half % 2 === 1 ? half + add : half;
          };
          const one = step(start);
          const two = step(one);
          const three = step(two);
          return {
            explanation: {
              id: `Ini dua if terpisah, jadi if kedua memeriksa x yang mungkin baru saja diubah. Di putaran 1, x menjadi ${2 * q + 1}, nilainya ganjil, sehingga langsung ditambah ${add} menjadi ${one}. Putaran berikutnya menghasilkan ${two}, lalu ${three}.`,
              en: `These are two separate ifs, so the second one checks an x that may have just changed. In round 1, x becomes ${2 * q + 1}, which is odd, so ${add} is added right away, giving ${one}. The next rounds give ${two} and then ${three}.`,
            },
            task: {
              type: "output",
              code: `void main() {
    int x = ${start};
    for (int i = 1; i <= 3; i++) {
        if (x % 2 == 0) {
            x = x / 2;
        }
        if (x % 2 == 1) {
            x += ${add};
        }
        IO.println(i + " " + x);
    }
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-tracing-1-row-reset",
      prompt: predict,
      ...varying(
        [6, 2],
        (int) => [int(3, 7), int(1, 6)],
        ([n, k]) => {
          const all = (n * (n + 1)) / 2;
          const rows = [all * k, (all - 1) * k, (all - 3) * k];
          return {
            explanation: {
              id: `row dibuat lagi dari 0 di setiap putaran luar, sedangkan total terus menumpuk. row bernilai ${rows[0]}, ${rows[1]}, lalu ${rows[2]}. Karena itu total menjadi ${rows[0]}, ${rows[0] + rows[1]}, lalu ${rows[0] + rows[1] + rows[2]}. Loop dalam mulai dari i, bukan dari 1.`,
              en: `row is created again at 0 in every outer round, while total keeps adding up. row is ${rows[0]}, ${rows[1]} and then ${rows[2]}. So total becomes ${rows[0]}, ${rows[0] + rows[1]} and then ${rows[0] + rows[1] + rows[2]}. The inner loop starts at i, not at 1.`,
            },
            task: {
              type: "output",
              code: `void main() {
    int total = 0;
    for (int i = 1; i <= 3; i++) {
        int row = 0;
        for (int j = i; j <= ${n}; j++) {
            row += j * ${k};
        }
        total += row;
        IO.println(row + " " + total);
    }
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-tracing-1-reverse-digits",
      prompt: fill,
      ...varying(
        [6, 3, 9],
        (int) => [int(1, 9), int(1, 9), int(1, 9)],
        ([a, b, c]) => ({
          explanation: {
            id: `n % 10 mengambil digit terakhir, dan n /= 10 membuang digit itu karena pembagian int. digit bernilai ${c}, ${b}, lalu ${a}, sehingga result tumbuh menjadi ${c}, ${c * 10 + b}, lalu ${c * 100 + b * 10 + a}. result lama digeser dengan dikali 10 sebelum ditambah.`,
            en: `n % 10 takes the last digit, and n /= 10 removes it because int division drops the rest. digit is ${c}, ${b} and then ${a}, so result grows to ${c}, ${c * 10 + b} and then ${c * 100 + b * 10 + a}. The old result is shifted by multiplying by 10 before adding.`,
          },
          task: {
            type: "trace",
            code: `void main() {
    int n = ${a * 100 + b * 10 + c};
    int result = 0;
    while (n > 0) {
        int digit = n % 10;
        result = result * 10 + digit;
        n /= 10;
    }
    IO.println(result);
}`,
            checkpoints: [
              { line: 7, visit: 1, variables: ["digit", "result", "n"] },
              { line: 7, visit: 2, variables: ["digit", "result", "n"] },
              { line: 7, visit: 3, variables: ["digit", "result", "n"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-tracing-1-best-so-far",
      prompt: fill,
      ...varying(
        [4, 3],
        (int) => [int(2, 6), int(0, 4)],
        ([k, c]) => {
          const values = [1, 2, 3, 4, 5, 6].map((i) => (i * k + c) % 7);
          const at = (n: number) => values.indexOf(Math.max(...values.slice(0, n))) + 1;
          return {
            explanation: {
              id: `v berturut-turut bernilai ${values.join(", ")}. best dan bestAt hanya berubah saat v lebih besar dari best. Setelah putaran 2, 4, dan 6, best adalah ${values[at(2) - 1]}, ${values[at(4) - 1]}, dan ${values[at(6) - 1]}, dengan bestAt ${at(2)}, ${at(4)}, dan ${at(6)}.`,
              en: `v takes the values ${values.join(", ")}. best and bestAt only change when v is larger than best. After rounds 2, 4 and 6, best is ${values[at(2) - 1]}, ${values[at(4) - 1]} and ${values[at(6) - 1]}, with bestAt ${at(2)}, ${at(4)} and ${at(6)}.`,
            },
            task: {
              type: "trace",
              code: `void main() {
    int best = -1;
    int bestAt = 0;
    int checked = 0;
    for (int i = 1; i <= 6; i++) {
        int v = (i * ${k} + ${c}) % 7;
        if (v > best) {
            best = v;
            bestAt = i;
        }
        checked++;
    }
    IO.println(best + " " + bestAt + " " + checked);
}`,
              checkpoints: [
                { line: 11, visit: 2, variables: ["v", "best", "bestAt"] },
                { line: 11, visit: 4, variables: ["v", "best", "bestAt"] },
                { line: 11, visit: 6, variables: ["v", "best", "bestAt"] },
              ],
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-tracing-1-condition-checks",
      prompt: {
        id: "Telusuri loop ini sampai selesai.",
        en: "Trace this loop until it ends.",
      },
      code: `void main() {
    int x = 100;
    while (x > 5) {
        x = x / 2 - 1;
    }
    IO.println(x);
}`,
      choices: [
        {
          prompt: { id: "Berapa kali kondisi x > 5 diperiksa?", en: "How many times is the condition x > 5 checked?" },
          options: [
            { id: "3", en: "3" },
            { id: "4", en: "4" },
            { id: "5", en: "5" },
          ],
        },
        {
          prompt: { id: "Apa yang dicetak?", en: "What is printed?" },
          options: [
            { id: "4", en: "4" },
            { id: "5", en: "5" },
            { id: "10", en: "10" },
          ],
        },
      ],
      explanation: {
        id: "x berubah dari 100 ke 49, 23, 10, lalu 4, karena pembagian int membuang bagian desimal. Isi loop berjalan 4 kali, tetapi kondisi diperiksa 5 kali karena pemeriksaan terakhir yang bernilai false juga dihitung.",
        en: "x goes from 100 to 49, 23, 10 and then 4, because int division drops the decimal part. The body runs 4 times, but the condition is checked 5 times, because the last check that is false counts too.",
      },
      task: { type: "choice", answers: [2, 0] },
    },
    {
      ...base,
      id: "java-tracing-1-counter-moved",
      prompt: {
        id: "Perhatikan bahwa isi loop juga mengubah i. Telusuri program ini.",
        en: "Note that the loop body changes i too. Trace this program.",
      },
      code: `void main() {
    int count = 0;
    int i;
    for (i = 0; i < 8; i++) {
        count++;
        if (i % 5 == 0) {
            i++;
        }
    }
    IO.println(count + " " + i);
}`,
      choices: [
        {
          prompt: { id: "count", en: "count" },
          options: [
            { id: "8", en: "8" },
            { id: "6", en: "6" },
            { id: "5", en: "5" },
          ],
        },
        {
          prompt: { id: "i setelah loop", en: "i after the loop" },
          options: [
            { id: "7", en: "7" },
            { id: "9", en: "9" },
            { id: "8", en: "8" },
          ],
        },
      ],
      explanation: {
        id: "Putaran berjalan dengan i = 0, 2, 3, 4, 5, dan 7, jadi count adalah 6. Pada i = 0 dan i = 5, i++ di dalam isi loop ditambah lagi dengan i++ milik for, sehingga 1 dan 6 terlewat. Loop berhenti saat i bernilai 8.",
        en: "The rounds run with i = 0, 2, 3, 4, 5 and 7, so count is 6. At i = 0 and i = 5, the i++ in the body comes on top of the i++ of the for, so 1 and 6 are skipped. The loop stops when i is 8.",
      },
      task: { type: "choice", answers: [1, 2] },
    },
    {
      ...base,
      id: "java-tracing-1-steps-to-zero",
      prompt: {
        id: "Tulis stepsToZero(n). Selama n lebih besar dari 0: jika n genap, bagi dua; jika ganjil, kurangi 1. Kembalikan banyaknya langkah. n adalah bilangan bulat dari 0 sampai 1000. Untuk n = 0 hasilnya 0.",
        en: "Write stepsToZero(n). While n is larger than 0: if n is even, halve it; if it is odd, subtract 1. Return the number of steps. n is a whole number from 0 to 1000. For n = 0 the result is 0.",
      },
      starter: `int stepsToZero(int n) {
    return 0;
}`,
      solution: `int stepsToZero(int n) {
    int steps = 0;
    while (n > 0) {
        if (n % 2 == 0) {
            n /= 2;
        } else {
            n--;
        }
        steps++;
    }
    return steps;
}`,
      explanation: {
        id: "Setiap putaran melakukan tepat satu operasi, jadi pakai if dan else, lalu tambah steps sekali. Dua if terpisah bisa melakukan dua operasi tetapi hanya menghitung satu.",
        en: "Every round does exactly one operation, so use if and else, then add to steps once. Two separate ifs could do two operations but count only one.",
      },
      task: {
        type: "code",
        tests: [
          { call: "stepsToZero(18)", expected: "6" },
          { call: "stepsToZero(5)", expected: "4" },
          { call: "stepsToZero(0)", expected: "0", hidden: true },
          { call: "stepsToZero(1)", expected: "1", hidden: true },
          { call: "stepsToZero(50)", expected: "8", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-tracing-1-fix-bounce",
      prompt: {
        id: "Sebuah bola mulai di posisi 0 dan bergerak 1 per langkah. Ia berbalik arah setiap kali sampai di limit atau kembali di 0. bounce(steps, limit) mengembalikan posisinya setelah steps langkah, dengan steps dari 0 sampai 1000 dan limit dari 1 sampai 1000. Kode ini salah. Telusuri, lalu perbaiki.",
        en: "A ball starts at position 0 and moves 1 per step. It turns around every time it reaches limit or gets back to 0. bounce(steps, limit) returns its position after steps steps, with steps from 0 to 1000 and limit from 1 to 1000. This code is wrong. Trace it and fix it.",
      },
      starter: `int bounce(int steps, int limit) {
    int position = 0;
    int direction = 1;
    for (int i = 0; i < steps; i++) {
        position += direction;
        if (position == limit) {
            direction = -direction;
        }
    }
    return position;
}`,
      solution: `int bounce(int steps, int limit) {
    int position = 0;
    int direction = 1;
    for (int i = 0; i < steps; i++) {
        position += direction;
        if (position == limit || position == 0) {
            direction = -direction;
        }
    }
    return position;
}`,
      explanation: {
        id: "Kode awal hanya berbalik di limit, jadi setelah turun ia melewati 0 dan menjadi negatif. Kondisinya harus memeriksa kedua ujung. Kesalahan ini baru terlihat kalau langkahnya cukup banyak.",
        en: "The starting code only turns at limit, so on the way down it passes 0 and becomes negative. The condition has to check both ends. This mistake only shows when there are enough steps.",
      },
      task: {
        type: "code",
        tests: [
          { call: "bounce(3, 5)", expected: "3" },
          { call: "bounce(12, 5)", expected: "2" },
          { call: "bounce(0, 5)", expected: "0", hidden: true },
          { call: "bounce(10, 5)", expected: "0", hidden: true },
          { call: "bounce(5, 1)", expected: "1", hidden: true },
        ],
      },
    },
  ],
};
