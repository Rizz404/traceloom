import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "looping-2" };
const predict = {
  id: "Tulis semua output program, satu baris per IO.println().",
  en: "Write everything the program prints, one line per IO.println().",
};

export const looping2: LevelContent = {
  lesson: {
    level: "looping-2",
    sections: [
      {
        title: { id: "While: ulangi selama benar", en: "While: repeat as long as it is true" },
        body: {
          id: "Bayangkan kamu mengisi ember. Kamu melihat dulu apakah embernya sudah penuh. Kalau belum, kamu tuang satu gayung, lalu melihat lagi.\n\nLoop `while` sama. Ia hanya punya kondisi, yaitu ekspresi bertipe `boolean`. Selama kondisinya benar, isinya diulang. Nilai awal kamu tulis sebelum loop, dan perubahan nilai kamu tulis sendiri di dalam isi.\n\nKondisi diperiksa hanya di awal setiap putaran. Jika kondisi menjadi salah di tengah isi, sisa isi tetap dijalankan. Jika tidak ada yang membuat kondisi salah atau menghentikan loop, loop tidak pernah selesai.",
          en: "Imagine you fill a bucket. First you look whether it is full. If not, you pour one scoop and look again.\n\nA `while` loop is the same. It only has a condition, which is an expression of type `boolean`. As long as the condition is true, the body repeats. You write the starting value before the loop, and you change the value yourself inside the body.\n\nThe condition is checked only at the start of each turn. If it becomes false in the middle of the body, the rest of the body still runs. If nothing makes it false or stops the loop, the loop never ends.",
        },
      },
      {
        title: { id: "Nilai cetakan terakhir dan nilai akhir", en: "Last printed value and final value" },
        body: {
          id: "Di program ini, baris 4 mencetak `water` dulu, lalu baris 5 menaikkannya. Jadi output di dalam loop adalah `0`, `6`, dan `12`.\n\nSetelah mencetak 12, `water` menjadi 18. Kondisi di baris 3 diperiksa: 18 < 15 salah. Loop berhenti, dan baris 7 mencetak `18`.\n\nAngka terakhir yang dicetak di dalam loop adalah 12, tetapi nilai akhirnya 18. Nilai `water` juga boleh melewati 15, karena kondisi tidak memotong putaran yang sedang berjalan. Coba tukar baris 4 dan 5: outputnya menjadi `6`, `12`, `18`, lalu `18`.",
          en: "In this program, line 4 prints `water` first, and then line 5 raises it. So the output inside the loop is `0`, `6` and `12`.\n\nAfter printing 12, `water` becomes 18. The condition on line 3 is checked: 18 < 15 is false. The loop stops, and line 7 prints `18`.\n\nThe last number printed inside the loop is 12, but the final value is 18. `water` can also pass 15, because the condition does not cut off a turn that is running. Try swapping lines 4 and 5: the output becomes `6`, `12`, `18` and then `18`.",
        },
        code: `void main() {
    int water = 0;
    while (water < 15) {
        IO.println(water);
        water += 6;
    }
    IO.println(water);
}`,
      },
      {
        title: { id: "Do-while: jalankan dulu, periksa kemudian", en: "Do-while: run first, check later" },
        body: {
          id: "`do { ... } while (kondisi);` menjalankan isi dulu, baru memeriksa kondisi di bawah. Jadi isinya berjalan minimal sekali, walaupun kondisinya salah sejak awal. Jangan lupa titik koma di akhir.\n\nDi program ini `n` sudah 5, jadi 5 < 5 salah sejak awal. Isi tetap berjalan sekali: baris 4 mencetak `5` dan baris 5 membuat `n` menjadi 7. Kondisi 7 < 5 salah, lalu baris 7 mencetak `End 7`. Dengan `while` biasa, isinya tidak pernah berjalan dan outputnya hanya `End 5`.\n\nVariabel yang dibuat di dalam kurung kurawal tidak bisa dipakai di kondisi, karena kondisi berada di luar blok itu.",
          en: "`do { ... } while (condition);` runs the body first and checks the condition at the bottom. So the body runs at least once, even if the condition is false from the start. Do not forget the semicolon at the end.\n\nIn this program `n` is already 5, so 5 < 5 is false from the start. The body still runs once: line 4 prints `5` and line 5 makes `n` 7. The condition 7 < 5 is false, and then line 7 prints `End 7`. With a plain `while`, the body would never run and the output would be only `End 5`.\n\nA variable created inside the braces cannot be used in the condition, because the condition is outside that block.",
        },
        code: `void main() {
    int n = 5;
    do {
        IO.println(n);
        n += 2;
    } while (n < 5);
    IO.println("End " + n);
}`,
      },
      {
        title: { id: "Break menghentikan loop", en: "Break stops the loop" },
        body: {
          id: "`break` menghentikan loop saat itu juga. Baris setelah `break` di dalam loop dilewati, dan kondisi tidak diperiksa lagi. Perubahan yang sudah terjadi tidak dibatalkan.\n\n`while (true)` tidak punya kondisi yang bisa menjadi salah, jadi loop ini hanya berhenti karena `break`. Saat `n` bernilai 4, baris 6 berjalan dan baris 8 tidak sempat dijalankan. Outputnya `1`, `2`, `3`, lalu `End 4`.\n\nPosisi `break` sangat menentukan. Jika `IO.println(n)` dipindah ke atas `if`, angka 4 sempat dicetak dan outputnya `1`, `2`, `3`, `4`, lalu `End 4`. Nilai akhir `n` tetap 4 di kedua versi.",
          en: "`break` stops the loop right away. The lines after `break` inside the loop are skipped, and the condition is not checked again. Changes that already happened are not undone.\n\n`while (true)` has no condition that can become false, so this loop stops only because of `break`. When `n` is 4, line 6 runs and line 8 never gets its turn. The output is `1`, `2`, `3` and then `End 4`.\n\nThe position of `break` matters a lot. If you move `IO.println(n)` above the `if`, the number 4 is printed too, and the output is `1`, `2`, `3`, `4` and then `End 4`. `n` ends at 4 in both versions.",
        },
        code: `void main() {
    int n = 0;
    while (true) {
        n++;
        if (n == 4) {
            break;
        }
        IO.println(n);
    }
    IO.println("End " + n);
}`,
      },
      {
        title: { id: "Continue di for dan while", en: "Continue in for and while" },
        body: {
          id: "`continue` tidak menghentikan loop. Ia hanya melewati sisa isi pada putaran itu, lalu lanjut ke putaran berikutnya.\n\nTujuannya berbeda. Pada `for`, `continue` menuju update dulu, baru kondisi. Jadi `i++` tetap jalan. Program di bawah mencetak `1`, `3`, `4`, dan `5`, karena 2 dilewati.\n\nPada `while`, `continue` langsung menuju kondisi. Jika `i++` ditulis di bawah `continue`, baris itu ikut terlewati, `i` tidak berubah, dan loop tidak pernah selesai. Naikkan `i` sebelum `continue`.",
          en: "`continue` does not stop the loop. It only skips the rest of the body in that turn, and then goes to the next turn.\n\nWhere it goes differs. In a `for` loop, `continue` goes to the update first and then to the condition. So `i++` still runs. The program below prints `1`, `3`, `4` and `5`, because 2 is skipped.\n\nIn a `while` loop, `continue` goes straight to the condition. If `i++` is written below the `continue`, that line is skipped too, `i` does not change, and the loop never ends. Raise `i` before the `continue`.",
        },
        code: `void main() {
    for (int i = 1; i <= 5; i++) {
        if (i == 2) {
            continue;
        }
        IO.println(i);
    }
}`,
      },
      {
        title: { id: "Ringkasan", en: "Summary" },
        body: {
          id: "`while` memeriksa dulu, `do ... while` menjalankan dulu. `break` keluar dari loop. `continue` hanya melewati sisa putaran.\n\nSaat membaca loop, tanyakan: kapan kondisi diperiksa, baris mana yang sudah jalan sebelum `break` atau `continue`, dan berapa nilai variabel setelah loop. Jangan menebak nilai akhir dari output terakhir.",
          en: "`while` checks first, `do ... while` runs first. `break` leaves the loop. `continue` only skips the rest of the turn.\n\nWhen you read a loop, ask: when is the condition checked, which lines ran before the `break` or `continue`, and what is the variable after the loop. Do not guess the final value from the last output.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "java-looping-2-countdown",
      prompt: predict,
      explanation: {
        id: "Saat n bernilai 1, angka 1 dicetak lalu n turun menjadi -3. Kondisi n > 0 kini salah, jadi loop selesai. Baris terakhir mencetak nilai n setelah loop, yaitu -3. Loop tidak berhenti tepat di 0, karena kondisi hanya diperiksa di awal putaran.",
        en: "When n is 1, the loop prints 1 and n drops to -3. The condition n > 0 is now false, so the loop ends. The last line prints n after the loop, which is -3. The loop does not stop exactly at 0, because the condition is only checked at the start of a turn.",
      },
      task: {
        type: "output",
        code: `void main() {
    int n = 9;
    while (n > 0) {
        IO.println(n);
        n -= 4;
    }
    IO.println("End " + n);
}`,
      },
    },
    {
      ...base,
      id: "java-looping-2-do-while",
      prompt: predict,
      explanation: {
        id: "do-while menjalankan isinya dulu, baru memeriksa kondisi. k menjadi 17 dan dicetak, lalu 17 > 20 salah sehingga loop berhenti. Baris di luar loop mencetak 17 sekali lagi.",
        en: "do-while runs its body first and checks the condition afterwards. k becomes 17 and is printed, then 17 > 20 is false and the loop stops. The line outside the loop prints 17 once more.",
      },
      task: {
        type: "output",
        code: `void main() {
    int k = 20;
    do {
        k -= 3;
        IO.println(k);
    } while (k > 20);
    IO.println(k);
}`,
      },
    },
    {
      ...base,
      id: "java-looping-2-break-sum",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "Fill in the variables right after the given line has run.",
      },
      explanation: {
        id: "Saat i menjadi 4, break menghentikan loop sebelum baris 9. Jadi 4 tidak pernah ditambahkan dan total tetap 1 + 2 + 3 = 6. Perubahan i menjadi 4 tidak dibatalkan.",
        en: "When i becomes 4, break ends the loop before line 9. So 4 is never added and total stays at 1 + 2 + 3 = 6. The change of i to 4 is not undone.",
      },
      task: {
        type: "trace",
        code: `void main() {
    int total = 0;
    int i = 0;
    while (i < 9) {
        i++;
        if (i == 4) {
            break;
        }
        total += i;
    }
    IO.println(total);
}`,
        checkpoints: [
          { line: 9, visit: 1, variables: ["i", "total"] },
          { line: 9, visit: 3, variables: ["i", "total"] },
          { line: 7, visit: 1, variables: ["i", "total"] },
        ],
      },
    },
    {
      ...base,
      id: "java-looping-2-stuck",
      prompt: { id: "Apa yang terjadi saat program ini dijalankan?", en: "What happens when this program runs?" },
      code: `void main() {
    int i = 0;
    while (i < 5) {
        if (i == 3) {
            continue;
        }
        IO.println(i);
        i++;
    }
}`,
      choices: [
        {
          prompt: { id: "Perilaku program", en: "Program behavior" },
          options: [
            { id: "Mencetak 0, 1, 2, dan 4, lalu selesai", en: "Prints 0, 1, 2 and 4, then ends" },
            { id: "Mencetak 0, 1, dan 2, lalu tidak pernah selesai", en: "Prints 0, 1 and 2, then never ends" },
            { id: "Mencetak 0, 1, dan 2, lalu selesai", en: "Prints 0, 1 and 2, then ends" },
            { id: "Mencetak 0, 1, 2, 3, dan 4, lalu selesai", en: "Prints 0, 1, 2, 3 and 4, then ends" },
          ],
        },
      ],
      explanation: {
        id: "Saat i bernilai 3, continue kembali ke pemeriksaan kondisi dan melewati i++. Nilai i tetap 3 selamanya, jadi loop tidak pernah selesai. Pada for, i++ di bagian update tetap dijalankan setelah continue, sehingga hasilnya 0, 1, 2, dan 4.",
        en: "When i is 3, continue jumps back to the condition and skips i++. i stays 3 forever, so the loop never ends. In a for loop, the i++ in the update part would still run after continue, so the result would be 0, 1, 2 and 4.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "java-looping-2-first-negative",
      prompt: {
        id: "xs adalah array, yaitu daftar nilai. for (int x : xs) membaca nilainya satu per satu. firstNegative harus mengembalikan bilangan negatif pertama di xs, atau 0 jika tidak ada. xs boleh kosong. Kode ini mengembalikan yang terakhir. Perbaiki.",
        en: "xs is an array, which is a list of values. for (int x : xs) reads the values one by one. firstNegative must return the first negative number in xs, or 0 when there is none. xs may be empty. This code returns the last one. Fix it.",
      },
      starter: `int firstNegative(int[] xs) {
    int found = 0;
    for (int x : xs) {
        if (x < 0) {
            found = x;
        }
    }
    return found;
}`,
      solution: `int firstNegative(int[] xs) {
    for (int x : xs) {
        if (x < 0) {
            return x;
        }
    }
    return 0;
}`,
      explanation: {
        id: "Loop asli terus berjalan setelah menemukan bilangan negatif, sehingga found tertimpa. Berhenti begitu ketemu, dengan return atau break.",
        en: "The original loop keeps going after it finds a negative number, so found is overwritten. Stop as soon as one is found, with return or break.",
      },
      task: {
        type: "code",
        tests: [
          { call: "firstNegative(new int[]{3, -2, -7})", expected: "-2" },
          { call: "firstNegative(new int[]{4, 8})", expected: "0" },
          { call: "firstNegative(new int[]{})", expected: "0", hidden: true },
          { call: "firstNegative(new int[]{-5, 6, -1})", expected: "-5", hidden: true },
          { call: "firstNegative(new int[]{0, 6, -9})", expected: "-9", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-looping-2-count-digits",
      prompt: {
        id: "Tulis countDigits(n) yang mengembalikan banyaknya digit n, dengan n sebuah int ≥ 0. Angka 0 punya satu digit. Gunakan loop, bukan konversi ke String.",
        en: "Write countDigits(n), which returns how many digits n has, where n is an int ≥ 0. The number 0 has one digit. Use a loop, not a conversion to a String.",
      },
      starter: `int countDigits(int n) {
    return 0;
}`,
      solution: `int countDigits(int n) {
    int count = 0;
    do {
        count++;
        n /= 10;
    } while (n > 0);
    return count;
}`,
      explanation: {
        id: "Pembagian int membuang bagian desimal, jadi setiap pembagian dengan 10 membuang satu digit. do-while cocok karena angka 0 tetap memiliki satu digit, sehingga isinya perlu berjalan minimal sekali. Dengan while (n > 0) saja, hasil untuk 0 menjadi 0.",
        en: "Division of int values drops the decimal part, so each division by 10 drops one digit. do-while fits because the number 0 still has one digit, so the body has to run at least once. With only while (n > 0), the result for 0 would be 0.",
      },
      task: {
        type: "code",
        tests: [
          { call: "countDigits(6)", expected: "1" },
          { call: "countDigits(90210)", expected: "5" },
          { call: "countDigits(0)", expected: "1", hidden: true },
          { call: "countDigits(1000)", expected: "4", hidden: true },
          { call: "countDigits(2147483647)", expected: "10", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-looping-2-change-then-print",
      prompt: predict,
      ...varying(
        [3, 4, 18],
        (int) => [int(0, 4), int(3, 6), int(12, 20)],
        ([start, step, limit]) => {
          const last = start + Math.ceil((limit - start) / step) * step;
          return {
            explanation: {
              id: `n diubah dulu baru dicetak, jadi ${start} tidak pernah muncul dan angka pertama adalah ${start + step}. Angka ${last} sudah tidak kurang dari ${limit}, tetapi tetap dicetak karena kondisi baru diperiksa sesudahnya.`,
              en: `n is changed first and printed after, so ${start} never appears and the first number is ${start + step}. ${last} is no longer below ${limit}, but it is still printed because the condition is only checked afterwards.`,
            },
            task: {
              type: "output",
              code: `void main() {
    int n = ${start};
    while (n < ${limit}) {
        n += ${step};
        IO.println(n);
    }
    IO.println("End " + n);
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-looping-2-around-break",
      prompt: predict,
      ...varying(
        [7, 3],
        (int) => [int(0, 9), int(2, 4)],
        ([start, turns]) => {
          const stop = start + turns;
          return {
            explanation: {
              id: `Saat n bernilai ${stop}, baris Before masih dijalankan karena ada di atas break. Baris After ada di bawahnya, jadi After ${stop} tidak pernah dicetak.`,
              en: `When n is ${stop}, the Before line still runs because it is above the break. The After line is below it, so After ${stop} is never printed.`,
            },
            task: {
              type: "output",
              code: `void main() {
    int n = ${start};
    while (true) {
        n++;
        IO.println("Before " + n);
        if (n == ${stop}) {
            break;
        }
        IO.println("After " + n);
    }
    IO.println("End " + n);
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-looping-2-halving",
      prompt: predict,
      ...varying(
        [45],
        (int) => [int(20, 120)],
        ([start]) => {
          const values: number[] = [];
          for (let n = start; n > 1; ) values.push((n = Math.trunc(n / 2)));
          return {
            explanation: {
              id: `n bertipe int, jadi n /= 2 membuang sisa pembagian: ${values.join(", ")}. Saat n menjadi 1, kondisi n > 1 salah. Jadi ada ${values.length} putaran.`,
              en: `n is an int, so n /= 2 drops the remainder: ${values.join(", ")}. When n becomes 1, the condition n > 1 is false. So there are ${values.length} turns.`,
            },
            task: {
              type: "output",
              code: `void main() {
    int n = ${start};
    int steps = 0;
    while (n > 1) {
        n /= 2;
        steps++;
        IO.println(n);
    }
    IO.println("Steps " + steps);
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-looping-2-skip-even",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "Fill in the variables right after the given line has run.",
      },
      ...varying(
        [5, 8],
        (int) => [int(0, 9), int(5, 8)],
        ([start, limit]) => ({
          explanation: {
            id: `i dinaikkan sebelum continue, jadi loop tetap maju. Untuk i genap, total tidak berubah. Yang ditambahkan ke ${start} hanya angka ganjil sampai ${limit}.`,
            en: `i is raised before the continue, so the loop still moves on. For an even i, total does not change. Only the odd numbers up to ${limit} are added to ${start}.`,
          },
          task: {
            type: "trace",
            code: `void main() {
    int total = ${start};
    int i = 0;
    while (i < ${limit}) {
        i++;
        if (i % 2 == 0) {
            continue;
        }
        total += i;
    }
    IO.println(total);
}`,
            checkpoints: [
              { line: 9, visit: 2, variables: ["i", "total"] },
              { line: 7, visit: 2, variables: ["i", "total"] },
              { line: 9, visit: 3, variables: ["i", "total"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-looping-2-moving-together",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "Fill in the variables right after the given line has run.",
      },
      ...varying(
        [3, 21],
        (int) => [int(0, 5), int(14, 24)],
        ([low, high]) => {
          const turns = Math.ceil((high - low) / 5);
          return {
            explanation: {
              id: `Kondisi membandingkan dua variabel yang sama-sama berubah. Jaraknya berkurang 5 setiap putaran, dari ${high - low}, sehingga loop berhenti setelah ${turns} putaran dengan low ${low + 3 * turns} dan high ${high - 2 * turns}.`,
              en: `The condition compares two variables that both change. The gap shrinks by 5 on every turn, starting at ${high - low}, so the loop stops after ${turns} turns with low at ${low + 3 * turns} and high at ${high - 2 * turns}.`,
            },
            task: {
              type: "trace",
              code: `void main() {
    int low = ${low};
    int high = ${high};
    while (low < high) {
        low += 3;
        high -= 2;
    }
    IO.println(low + " " + high);
}`,
              checkpoints: [
                { line: 6, visit: 1, variables: ["low", "high"] },
                { line: 6, visit: 2, variables: ["low", "high"] },
                { line: 8, visit: 1, variables: ["low", "high"] },
              ],
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-looping-2-jumps-over",
      prompt: { id: "Apa yang terjadi saat program ini dijalankan?", en: "What happens when this program runs?" },
      code: `void main() {
    int n = 2;
    while (n != 9) {
        n += 2;
    }
    IO.println("Done " + n);
}`,
      choices: [
        {
          prompt: { id: "Perilaku program", en: "Program behavior" },
          options: [
            { id: "Mencetak Done 8", en: "Prints Done 8" },
            { id: "Mencetak Done 10", en: "Prints Done 10" },
            { id: "Mencetak Done 9", en: "Prints Done 9" },
            { id: "Tidak pernah selesai dan tidak mencetak apa pun", en: "Never ends and prints nothing" },
          ],
        },
      ],
      explanation: {
        id: "n hanya bernilai genap, bahkan setelah melewati batas int. Angka 9 tidak pernah tercapai, jadi n != 9 selalu benar. Kondisi n < 9 akan menghentikan loop ini.",
        en: "n only takes even values, even after it passes the limit of int. 9 is never reached, so n != 9 is always true. The condition n < 9 would stop this loop.",
      },
      task: { type: "choice", answers: [3] },
    },
    {
      ...base,
      id: "java-looping-2-continue-do-while",
      prompt: {
        id: "Di do ... while, continue melewati sisa isi lalu langsung memeriksa kondisi di bawah. Apa yang terjadi?",
        en: "In do ... while, continue skips the rest of the body and goes straight to the condition at the bottom. What happens?",
      },
      code: `void main() {
    int i = 0;
    do {
        i++;
        if (i == 4) {
            continue;
        }
        IO.println(i);
    } while (i < 4);
}`,
      choices: [
        {
          prompt: { id: "Perilaku program", en: "Program behavior" },
          options: [
            { id: "Mencetak 1, 2, 3, dan 4, lalu selesai", en: "Prints 1, 2, 3 and 4, then ends" },
            { id: "Mencetak 1, 2, dan 3, lalu selesai", en: "Prints 1, 2 and 3, then ends" },
            { id: "Mencetak 1, 2, 3, 5, 6, dan seterusnya tanpa henti", en: "Prints 1, 2, 3, 5, 6 and so on forever" },
            { id: "Mencetak 1, 2, dan 3, lalu tidak pernah selesai", en: "Prints 1, 2 and 3, then never ends" },
          ],
        },
      ],
      explanation: {
        id: "Saat i bernilai 4, continue melewati IO.println dan menuju kondisi. 4 < 4 salah, jadi loop selesai. continue tidak melompat ke awal isi tanpa memeriksa kondisi.",
        en: "When i is 4, continue skips IO.println and goes to the condition. 4 < 4 is false, so the loop ends. continue does not jump to the top of the body without checking the condition.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "java-looping-2-days-to-save",
      prompt: {
        id: "Kamu menabung 1 pada hari pertama, 2 pada hari kedua, 3 pada hari ketiga, dan seterusnya. Tulis daysToSave(goal) yang mengembalikan banyaknya hari sampai total tabungan minimal goal. goal adalah bilangan bulat dari 0 sampai 100000. Untuk goal 0, kembalikan 0.",
        en: "You save 1 on the first day, 2 on the second day, 3 on the third day, and so on. Write daysToSave(goal), which returns how many days it takes until the total savings are at least goal. goal is a whole number from 0 to 100000. Return 0 for goal 0.",
      },
      starter: `int daysToSave(int goal) {
    return 0;
}`,
      solution: `int daysToSave(int goal) {
    int day = 0;
    int total = 0;
    while (total < goal) {
        day++;
        total += day;
    }
    return day;
}`,
      explanation: {
        id: "Banyaknya putaran belum diketahui, jadi while cocok. Ulangi selama total < goal. Karena kondisi diperiksa dulu, goal 0 langsung menghasilkan 0.",
        en: "The number of turns is not known in advance, so while fits. Repeat while total < goal. The condition is checked first, so a goal of 0 gives 0 at once.",
      },
      task: {
        type: "code",
        tests: [
          { call: "daysToSave(10)", expected: "4" },
          { call: "daysToSave(11)", expected: "5" },
          { call: "daysToSave(0)", expected: "0", hidden: true },
          { call: "daysToSave(1)", expected: "1", hidden: true },
          { call: "daysToSave(100)", expected: "14", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-looping-2-stop-at-zero",
      prompt: {
        id: "xs adalah array, yaitu daftar angka, dan for (int x : xs) membacanya satu per satu. sumBeforeZero harus menjumlahkan angka sampai bertemu 0 pertama. Angka setelah 0 itu tidak dihitung. Jika tidak ada 0, semua dijumlahkan. Array kosong menghasilkan 0. Perbaiki.",
        en: "xs is an array, which is a list of numbers, and for (int x : xs) reads them one by one. sumBeforeZero must add the numbers up to the first 0. Numbers after that 0 do not count. Without a 0, all are added. An empty array gives 0. Fix it.",
      },
      starter: `int sumBeforeZero(int[] xs) {
    int total = 0;
    for (int x : xs) {
        if (x == 0) {
            continue;
        }
        total += x;
    }
    return total;
}`,
      solution: `int sumBeforeZero(int[] xs) {
    int total = 0;
    for (int x : xs) {
        if (x == 0) {
            break;
        }
        total += x;
    }
    return total;
}`,
      explanation: {
        id: "continue hanya melewati angka 0 itu, lalu loop tetap membaca angka sesudahnya. break menghentikan loop, sehingga sisanya tidak pernah dibaca.",
        en: "continue only skips that 0, and the loop still reads the numbers after it. break stops the loop, so the rest is never read.",
      },
      task: {
        type: "code",
        tests: [
          { call: "sumBeforeZero(new int[]{3, 4, 0, 5})", expected: "7" },
          { call: "sumBeforeZero(new int[]{2, 5})", expected: "7" },
          { call: "sumBeforeZero(new int[]{})", expected: "0", hidden: true },
          { call: "sumBeforeZero(new int[]{0, 8})", expected: "0", hidden: true },
          { call: "sumBeforeZero(new int[]{-2, 6, 0, 0, 1})", expected: "4", hidden: true },
        ],
      },
    },
  ],
};
