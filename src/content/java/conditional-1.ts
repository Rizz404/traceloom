import type { LevelContent } from "../types";

const base = { version: 1, level: "conditional-1" };
const predict = {
  id: "Tulis semua output program, satu baris per IO.println().",
  en: "Write everything the program prints, one line per IO.println().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const conditional1: LevelContent = {
  lesson: {
    level: "conditional-1",
    sections: [
      {
        title: { id: "Program yang bisa memilih", en: "A program that can choose" },
        body: {
          id: "Sebelum keluar rumah, kamu melihat langit. Kalau hujan, kamu membawa payung. Kalau tidak, kamu langsung berangkat. Program memilih dengan cara yang sama.\n\n`if` memeriksa sebuah kondisi di dalam tanda kurung. Kondisi adalah ekspresi yang hasilnya `true` atau `false`, misalnya `age >= 17`. Kalau `true`, blok di dalam kurung kurawal berjalan. Kalau `false`, blok itu dilewati.\n\n`else` adalah jalan lain yang berjalan hanya saat kondisi `if` salah. Dari blok `if` dan blok `else`, tepat satu yang berjalan. Setelah itu program lanjut ke baris di bawahnya, di sini baris 8.",
          en: "Before you leave home, you look at the sky. If it rains, you take an umbrella. If not, you just go. A program chooses in the same way.\n\n`if` checks a condition inside parentheses. A condition is an expression whose result is `true` or `false`, for example `age >= 17`. When it is `true`, the block inside the curly braces runs. When it is `false`, that block is skipped.\n\n`else` is the other path, which runs only when the `if` condition is false. Of the `if` block and the `else` block, exactly one runs. After that the program continues with the line below, here line 8.",
        },
        code: `void main() {
  boolean isRaining = false;
  if (isRaining) {
    IO.println("Take an umbrella");
  } else {
    IO.println("Just go");
  }
  IO.println("Leaving");
}`,
      },
      {
        title: { id: "Rantai else if", en: "The else if chain" },
        body: {
          id: "Kalau pilihannya lebih dari dua, sambung dengan `else if`. Program memeriksa kondisi satu per satu dari atas ke bawah.\n\nBegitu ada kondisi yang benar, bloknya berjalan dan seluruh sisa rantai dilewati. Kondisi di bawahnya tidak diperiksa sama sekali. `else` di akhir bersifat opsional dan berjalan kalau semua kondisi salah.\n\nPada contoh ini `score` bernilai 72. Baris 3 salah karena 72 kurang dari 90. Baris 5 benar, jadi baris 6 mencetak B. Baris 7 tidak diperiksa walaupun 72 >= 60 juga benar. Program lalu lompat ke baris 12 dan mencetak Done.",
          en: "When there are more than two choices, chain them with `else if`. The program checks the conditions one by one from top to bottom.\n\nAs soon as a condition is true, its block runs and the whole rest of the chain is skipped. The conditions below it are not checked at all. The `else` at the end is optional and runs when every condition is false.\n\nIn this example `score` is 72. Line 3 is false because 72 is below 90. Line 5 is true, so line 6 prints B. Line 7 is not checked even though 72 >= 60 is also true. The program then jumps to line 12 and prints Done.",
        },
        code: `void main() {
  int score = 72;
  if (score >= 90) {
    IO.println("A");
  } else if (score >= 70) {
    IO.println("B");
  } else if (score >= 60) {
    IO.println("C");
  } else {
    IO.println("D");
  }
  IO.println("Done");
}`,
      },
      {
        title: { id: "Banyak if terpisah", en: "Several separate ifs" },
        body: {
          id: "Beberapa `if` yang ditulis terpisah adalah pertanyaan yang berdiri sendiri. Semuanya diperiksa, dan lebih dari satu blok bisa berjalan.\n\nSetiap `if` memakai nilai variabel saat baris itu dijalankan. Kalau blok sebelumnya mengubah variabel, `if` berikutnya melihat nilai yang baru.\n\nPada contoh, `energy` awalnya 1. Baris 3 benar, sehingga baris 4 mengubahnya menjadi 7. Baris 6 sekarang benar, jadi Ready dicetak. Kalau `if` di baris 6 disambung sebagai `else if`, Ready tidak akan dicetak di sini.",
          en: "Several `if`s written separately are questions that stand on their own. All of them are checked, and more than one block can run.\n\nEach `if` uses the value the variable has when that line runs. When an earlier block changes a variable, the next `if` sees the new value.\n\nIn the example, `energy` starts at 1. Line 3 is true, so line 4 changes it to 7. Line 6 is now true, so Ready is printed. If the `if` on line 6 were chained as `else if`, Ready would not be printed here.",
        },
        code: `void main() {
  int energy = 1;
  if (energy < 5) {
    energy = energy + 6;
  }
  if (energy > 5) {
    IO.println("Ready");
  }
  IO.println(energy);
}`,
      },
      {
        title: { id: "Kurung kurawal menentukan isi blok", en: "Braces decide what is in the block" },
        body: {
          id: "Kurung kurawal boleh dihilangkan kalau isinya hanya satu perintah. Tetapi tanpa kurung kurawal, hanya perintah pertama setelah `if` yang ikut kondisi. Jarak menjorok hanya untuk mata manusia. Java tidak melihatnya.\n\nPada contoh, baris 5 terlihat seperti bagian dari `if`, padahal bukan. `count > 0` salah, jadi baris 4 dilewati, tetapi baris 5 tetap mencetak Checked.\n\nTitik koma tepat setelah kondisi juga berbahaya. Pada `if (count > 0);`, titik koma itu sudah menjadi isi `if` yang kosong, sehingga blok di bawahnya selalu berjalan. Biasakan menulis kurung kurawal.",
          en: "The braces may be left out when the body is a single statement. But without braces, only the first statement after the `if` depends on the condition. Indentation is only for human eyes. Java does not look at it.\n\nIn the example, line 5 looks like part of the `if`, but it is not. `count > 0` is false, so line 4 is skipped, but line 5 still prints Checked.\n\nA semicolon right after the condition is dangerous too. In `if (count > 0);`, that semicolon is already the empty body of the `if`, so a block below it always runs. Make it a habit to write the braces.",
        },
        code: `void main() {
  int count = 0;
  if (count > 0)
    IO.println("Has items");
    IO.println("Checked");
  if (count == 0) {
    IO.println("Empty");
  }
}`,
      },
      {
        title: { id: "Kesalahan dan ringkasan", en: "Mistakes and summary" },
        body: {
          id: "Urutan kondisi itu penting. Kalau `score >= 60` ditulis sebelum `score >= 90`, nilai 95 berhenti di cabang pertama. Cabang untuk 90 tidak pernah berjalan. Taruh syarat yang paling ketat lebih dulu.\n\nPerhatikan batas. `age > 17` salah untuk umur 17, sedangkan `age >= 17` benar. Selalu coba nilai yang tepat berada di batas.\n\nKondisi harus berupa `boolean`. `if (count)` dan `if (count = 5)` dengan `int` ditolak compiler. Hati-hati dengan variabel `boolean`: `if (done = true)` diterima, mengisi `done`, dan selalu benar. Tulis `if (done)` saja.\n\nSaat menelusuri, tanyakan empat hal. Apa nilai variabel sekarang? Apakah ini `if` baru atau bagian dari rantai? Kondisi mana yang pertama benar? Baris mana yang ada di luar kurung kurawal? Dalam satu rantai paling banyak satu blok berjalan, sedangkan `if` yang terpisah diperiksa semuanya.",
          en: "The order of the conditions matters. When `score >= 60` comes before `score >= 90`, a score of 95 stops at the first branch. The branch for 90 never runs. Put the strictest rule first.\n\nWatch the limits. `age > 17` is false for age 17, while `age >= 17` is true. Always try the value that sits exactly on the limit.\n\nA condition must be a `boolean`. `if (count)` and `if (count = 5)` with an `int` are rejected by the compiler. Be careful with a `boolean` variable: `if (done = true)` is accepted, assigns `done`, and is always true. Just write `if (done)`.\n\nWhen you trace, ask four things. What is the value of the variable now? Is this a new `if` or part of a chain? Which condition is the first true one? Which line is outside the braces? In one chain at most one block runs, while separate `if`s are all checked.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "java-conditional-1-separate-ifs",
      prompt: predict,
      explanation: {
        id: "Pass dicetak karena 82 >= 60. if kedua tidak punya kurung kurawal, jadi hanya Great yang ikut kondisinya dan dilewati. Next tetap dicetak walaupun menjorok. Dalam rantai if / else if hanya cabang benar yang pertama yang berjalan, yaitu C. Cabang A tidak diperiksa walaupun kondisinya juga benar, lalu Done dicetak.",
        en: "Pass is printed because 82 >= 60. The second if has no braces, so only Great depends on its condition and is skipped. Next is still printed even though it is indented. In the if / else if chain only the first true branch runs, which is C. Branch A is never checked even though its condition is also true, and then Done is printed.",
      },
      task: {
        type: "output",
        code: `void main() {
  int score = 82;
  if (score >= 60) IO.println("Pass");
  if (score >= 90)
    IO.println("Great");
    IO.println("Next");
  if (score >= 60) {
    IO.println("C");
  } else if (score >= 80) {
    IO.println("A");
  }
  IO.println("Done");
}`,
      },
    },
    {
      ...base,
      id: "java-conditional-1-points",
      prompt: fill,
      explanation: {
        id: "if pertama mengubah points dari 6 menjadi 13. if kedua adalah pemeriksaan baru yang memakai nilai 13, jadi bonus menjadi 4, bukan 1. Kesalahan yang umum adalah tetap memakai nilai awal 6.",
        en: "The first if changes points from 6 to 13. The second if is a new check that uses 13, so bonus becomes 4, not 1. A common mistake is to keep using the starting value 6.",
      },
      task: {
        type: "trace",
        code: `void main() {
  int points = 6;
  int bonus = 0;
  if (points > 5) {
    points = points + 7;
  }
  if (points > 12) {
    bonus = 4;
  } else {
    bonus = 1;
  }
  points = points + bonus;
}`,
        checkpoints: [
          { line: 5, visit: 1, variables: ["points", "bonus"] },
          { line: 8, visit: 1, variables: ["points", "bonus"] },
          { line: 12, visit: 1, variables: ["points", "bonus"] },
        ],
      },
    },
    {
      ...base,
      id: "java-conditional-1-weather",
      prompt: { id: "Apa output program ini?", en: "What does this program print?" },
      code: `void main() {
  int temperature = 28;
  if (temperature > 35) {
    IO.println("Hot");
  } else if (temperature > 25) {
    IO.println("Warm");
  } else if (temperature > 15) {
    IO.println("Cool");
  } else {
    IO.println("Cold");
  }
  IO.println("Checked");
}`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "Warm, Cool, lalu Checked", en: "Warm, Cool, then Checked" },
            { id: "Hanya Warm", en: "Only Warm" },
            { id: "Warm, lalu Checked", en: "Warm, then Checked" },
            { id: "Hanya Checked", en: "Only Checked" },
          ],
        },
      ],
      explanation: {
        id: "28 > 35 salah dan 28 > 25 benar, jadi Warm dicetak dan sisa rantai dilewati, walaupun 28 > 15 juga benar. Baris terakhir berada di luar rantai, jadi Checked selalu dicetak.",
        en: "28 > 35 is false and 28 > 25 is true, so Warm is printed and the rest of the chain is skipped, even though 28 > 15 is also true. The last print is outside the chain, so Checked is always printed.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "java-conditional-1-floors",
      prompt: predict,
      explanation: {
        id: "Cabang pertama mengubah floor menjadi 3, tetapi else if di rantai yang sama tidak diperiksa lagi. if berikutnya adalah pemeriksaan baru, jadi C dicetak dan floor menjadi 5. Kondisi terakhir salah, sehingga else mencetak E 5.",
        en: "The first branch changes floor to 3, but the else if in the same chain is not checked anymore. The next if is a new check, so C is printed and floor becomes 5. The last condition is false, so else prints E 5.",
      },
      task: {
        type: "output",
        code: `void main() {
  int floor = 2;
  if (floor == 2) {
    floor = 3;
    IO.println("A");
  } else if (floor == 3) {
    floor = 4;
    IO.println("B");
  }
  if (floor == 3) {
    floor = 5;
    IO.println("C");
  }
  if (floor == 3) {
    IO.println("D " + floor);
  } else {
    IO.println("E " + floor);
  }
}`,
      },
    },
    {
      ...base,
      id: "java-conditional-1-discount",
      prompt: fill,
      explanation: {
        id: "60 > 60 salah, sedangkan 60 >= 60 benar, jadi discount menjadi 15 dan cabang >= 30 dilewati. price lalu turun menjadi 45. if terakhir memakai nilai 45, sehingga fee menjadi 4.",
        en: "60 > 60 is false while 60 >= 60 is true, so discount becomes 15 and the >= 30 branch is skipped. price then drops to 45. The last if uses 45, so fee becomes 4.",
      },
      task: {
        type: "trace",
        code: `void main() {
  int price = 60;
  int discount = 0;
  int fee = 0;
  if (price > 60) {
    discount = 20;
  } else if (price >= 60) {
    discount = 15;
  } else if (price >= 30) {
    discount = 5;
  }
  price = price - discount;
  if (price < 60) {
    fee = 4;
  }
}`,
        checkpoints: [
          { line: 8, visit: 1, variables: ["price", "discount"] },
          { line: 12, visit: 1, variables: ["price", "discount"] },
          { line: 14, visit: 1, variables: ["price", "fee"] },
        ],
      },
    },
    {
      ...base,
      id: "java-conditional-1-ticket-price",
      prompt: {
        id: "Lengkapi ticketPrice(age). Harganya: 0 untuk umur di bawah 4, 6 untuk umur 4 sampai 15, 12 untuk umur 16 sampai 64, dan 8 untuk umur 65 ke atas. age adalah bilangan bulat 0 atau lebih.",
        en: "Complete ticketPrice(age). The price is 0 below age 4, 6 for ages 4 to 15, 12 for ages 16 to 64, and 8 for age 65 and above. age is a whole number, 0 or more.",
      },
      starter: `int ticketPrice(int age) {
  return 12;
}`,
      solution: `int ticketPrice(int age) {
  if (age < 4) {
    return 0;
  } else if (age <= 15) {
    return 6;
  } else if (age <= 64) {
    return 12;
  } else {
    return 8;
  }
}`,
      explanation: {
        id: "Susun kondisi dari batas terkecil ke terbesar, sehingga setiap cabang hanya perlu memeriksa batas atasnya. Perhatikan nilai di sekitar batas: 3, 4, 15, 16, 64, dan 65. Salah memakai < atau <= akan menggeser satu umur ke harga yang salah. else di akhir juga memastikan setiap jalan punya return, yang diwajibkan compiler.",
        en: "Order the conditions from the lowest limit to the highest, so each branch only checks its upper limit. Watch the values around the limits: 3, 4, 15, 16, 64 and 65. Mixing up < and <= moves one age into the wrong price. The final else also makes sure that every path has a return, which the compiler requires.",
      },
      task: {
        type: "code",
        tests: [
          { call: "ticketPrice(10)", expected: "6" },
          { call: "ticketPrice(40)", expected: "12" },
          { call: "List.of(ticketPrice(0), ticketPrice(3), ticketPrice(4))", expected: "List.of(0, 0, 6)", hidden: true },
          { call: "List.of(ticketPrice(15), ticketPrice(16))", expected: "List.of(6, 12)", hidden: true },
          { call: "List.of(ticketPrice(64), ticketPrice(65))", expected: "List.of(12, 8)", hidden: true },
        ],
      },
    },
  ],
};
