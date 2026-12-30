import type { Question } from "../types";

const base = { version: 1, level: "conditional-1" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const conditional1: Question[] = [
  {
    ...base,
    id: "conditional-1-two-ifs",
    prompt: predict,
    explanation: {
      id: "Dua if pertama berdiri sendiri, jadi Pass dan Great sama-sama dicetak. Dalam rantai if / else if, hanya cabang benar yang pertama yang berjalan, yaitu C. Cabang A tidak diperiksa lagi walaupun kondisinya juga benar, lalu Done tetap dicetak.",
      en: "The first two ifs stand alone, so both Pass and Great are printed. In the if / else if chain only the first true branch runs, which is C. Branch A is never checked even though its condition is also true, and Done is still printed.",
    },
    task: {
      type: "output",
      code: `const score = 85;
if (score >= 60) console.log("Pass");
if (score >= 80) console.log("Great");
if (score >= 60) {
  console.log("C");
} else if (score >= 80) {
  console.log("A");
}
console.log("Done");`,
    },
  },
  {
    ...base,
    id: "conditional-1-points",
    prompt: fill,
    explanation: {
      id: "if pertama mengubah points dari 8 menjadi 13. if kedua adalah pemeriksaan baru yang memakai nilai 13, jadi bonus menjadi 2, bukan 1. Kesalahan yang umum adalah tetap memakai nilai awal 8.",
      en: "The first if changes points from 8 to 13. The second if is a new check that uses 13, so bonus becomes 2, not 1. A common mistake is to keep using the starting value 8.",
    },
    task: {
      type: "trace",
      code: `let points = 8;
let bonus = 0;
if (points > 5) {
  points = points + 5;
}
if (points > 10) {
  bonus = 2;
} else {
  bonus = 1;
}
points = points + bonus;`,
      checkpoints: [
        { line: 4, visit: 1, variables: ["points", "bonus"] },
        { line: 7, visit: 1, variables: ["points", "bonus"] },
        { line: 11, visit: 1, variables: ["points", "bonus"] },
      ],
    },
  },
  {
    ...base,
    id: "conditional-1-weather",
    prompt: { id: "Apa output program ini?", en: "What does this program print?" },
    code: `const temperature = 30;
if (temperature > 35) {
  console.log("Hot");
} else if (temperature > 20) {
  console.log("Warm");
} else if (temperature > 10) {
  console.log("Cool");
} else {
  console.log("Cold");
}
console.log("Checked");`,
    choices: [
      {
        prompt: { id: "Output", en: "Output" },
        options: [
          { id: "Warm, lalu Cool", en: "Warm, then Cool" },
          { id: "Hanya Warm", en: "Only Warm" },
          { id: "Warm, lalu Checked", en: "Warm, then Checked" },
          { id: "Warm, Cool, lalu Checked", en: "Warm, Cool, then Checked" },
        ],
      },
    ],
    explanation: {
      id: "30 > 35 salah dan 30 > 20 benar, jadi Warm dicetak dan sisa rantai dilewati, walaupun 30 > 10 juga benar. Baris terakhir berada di luar rantai, jadi Checked selalu dicetak.",
      en: "30 > 35 is false and 30 > 20 is true, so Warm is printed and the rest of the chain is skipped, even though 30 > 10 is also true. The last line is outside the chain, so Checked is always printed.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "conditional-1-level-up",
    prompt: predict,
    explanation: {
      id: "Cabang pertama mengubah level menjadi 2, tetapi else if di rantai yang sama tidak diperiksa lagi. if berikutnya adalah pemeriksaan baru, jadi C dicetak dan level menjadi 3. Kondisi terakhir salah, sehingga else mencetak E 3.",
      en: "The first branch changes level to 2, but the else if in the same chain is not checked anymore. The next if is a new check, so C is printed and level becomes 3. The last condition is false, so else prints E 3.",
    },
    task: {
      type: "output",
      code: `let level = 1;
if (level === 1) {
  level = 2;
  console.log("A");
} else if (level === 2) {
  level = 3;
  console.log("B");
}
if (level === 2) {
  level = 3;
  console.log("C");
}
if (level === 2) {
  console.log("D", level);
} else {
  console.log("E", level);
}`,
    },
  },
  {
    ...base,
    id: "conditional-1-discount",
    prompt: fill,
    explanation: {
      id: "100 > 100 salah, sedangkan 100 >= 100 benar, jadi discount menjadi 10 dan cabang >= 50 dilewati. price lalu turun menjadi 90. if terakhir memakai nilai 90, sehingga fee menjadi 8.",
      en: "100 > 100 is false while 100 >= 100 is true, so discount becomes 10 and the >= 50 branch is skipped. price then drops to 90. The last if uses 90, so fee becomes 8.",
    },
    task: {
      type: "trace",
      code: `let price = 100;
let discount = 0;
let fee = 0;
if (price > 100) {
  discount = 20;
} else if (price >= 100) {
  discount = 10;
} else if (price >= 50) {
  discount = 5;
}
price = price - discount;
if (price < 100) {
  fee = 8;
}`,
      checkpoints: [
        { line: 7, visit: 1, variables: ["price", "discount"] },
        { line: 11, visit: 1, variables: ["price", "discount"] },
        { line: 13, visit: 1, variables: ["price", "fee"] },
      ],
    },
  },
  {
    ...base,
    id: "conditional-1-ticket-price",
    prompt: {
      id: "Lengkapi ticketPrice(age). Harganya: 0 untuk umur di bawah 5, 5 untuk umur 5 sampai 12, 10 untuk umur 13 sampai 64, dan 7 untuk umur 65 ke atas. age adalah bilangan bulat 0 atau lebih.",
      en: "Complete ticketPrice(age). The price is 0 below age 5, 5 for ages 5 to 12, 10 for ages 13 to 64, and 7 for age 65 and above. age is a whole number, 0 or more.",
    },
    starter: `function ticketPrice(age: number): number {
  return 10;
}`,
    solution: `function ticketPrice(age: number): number {
  if (age < 5) {
    return 0;
  } else if (age <= 12) {
    return 5;
  } else if (age <= 64) {
    return 10;
  } else {
    return 7;
  }
}`,
    explanation: {
      id: "Susun kondisi dari batas terkecil ke terbesar, sehingga setiap cabang hanya perlu memeriksa batas atasnya. Perhatikan nilai tepat di batas: 5, 12, 13, 64, dan 65. Salah memakai < atau <= akan menggeser satu umur ke harga yang salah.",
      en: "Order the conditions from the lowest limit to the highest, so each branch only checks its upper limit. Watch the values right at the limits: 5, 12, 13, 64 and 65. Mixing up < and <= moves one age into the wrong price.",
    },
    task: {
      type: "code",
      tests: [
        { call: "ticketPrice(8)", expected: "5" },
        { call: "ticketPrice(30)", expected: "10" },
        { call: "[ticketPrice(0), ticketPrice(4), ticketPrice(5)]", expected: "[0, 0, 5]", hidden: true },
        { call: "[ticketPrice(12), ticketPrice(13)]", expected: "[5, 10]", hidden: true },
        { call: "[ticketPrice(64), ticketPrice(65)]", expected: "[10, 7]", hidden: true },
      ],
    },
  },
];
