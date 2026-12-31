import type { Question } from "../types";
import { varying } from "../vary";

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
  {
    ...base,
    id: "conditional-1-silent-chain",
    prompt: predict,
    ...varying(
      12,
      (int) => int(1, 40),
      (stock) => ({
        explanation: {
          id: `${stock} > 50 dan ${stock} > 45 sama-sama salah, dan rantai pertama tidak punya else, jadi tidak ada yang dicetak dari situ. Pada if / else, ${stock} === 0 salah sehingga else mencetak Available. Kesalahan yang umum adalah mengira setiap rantai pasti mencetak sesuatu.`,
          en: `${stock} > 50 and ${stock} > 45 are both false, and the first chain has no else, so it prints nothing. In the if / else, ${stock} === 0 is false, so else prints Available. A common mistake is to think every chain must print something.`,
        },
        task: {
          type: "output",
          code: `const stock = ${stock};
if (stock > 50) {
  console.log("Full");
} else if (stock > 45) {
  console.log("Almost full");
}
console.log("Stock", stock);
if (stock === 0) {
  console.log("Empty");
} else {
  console.log("Available");
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "conditional-1-condition-only-reads",
    prompt: predict,
    ...varying(
      17,
      (int) => int(11, 50),
      (n) => ({
        explanation: {
          id: `Menghitung di dalam kondisi tidak mengubah variabel. minutes - 10 dan minutes * 2 hanya dipakai untuk memeriksa, jadi minutes tetap ${n}. Baris output kedua berisi ${n * 2} karena perkalian itu ditulis di dalam console.log.`,
          en: `Calculating inside a condition does not change the variable. minutes - 10 and minutes * 2 are only used for the check, so minutes stays ${n}. The second output line shows ${n * 2} because that multiplication is written inside console.log.`,
        },
        task: {
          type: "output",
          code: `const minutes = ${n};
if (minutes - 10 > 0) {
  console.log("Over", minutes);
}
if (minutes * 2 < 20) {
  console.log("Short");
} else {
  console.log("Long", minutes * 2);
}
console.log(minutes);`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "conditional-1-overwritten-label",
    prompt: predict,
    ...varying(
      82,
      (int) => int(70, 99),
      (score) => ({
        explanation: {
          id: `Ketiga if berdiri sendiri. ${score} >= 70 benar, jadi label menjadi "high". Lalu ${score} >= 50 juga benar, sehingga label ditimpa menjadi "mid". Kondisi terakhir salah. Kalau ditulis sebagai rantai else if, hasilnya "high".`,
          en: `The three ifs stand alone. ${score} >= 70 is true, so label becomes "high". Then ${score} >= 50 is true too, so label is overwritten with "mid". The last condition is false. Written as an else if chain, the result would be "high".`,
        },
        task: {
          type: "output",
          code: `const score = ${score};
let label = "none";
if (score >= 70) {
  label = "high";
}
if (score >= 50) {
  label = "mid";
}
if (score < 30) {
  label = "low";
}
console.log(label);`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "conditional-1-bigger-smaller",
    prompt: fill,
    ...varying(
      [7, 9],
      (int) => [int(1, 20), int(1, 20)],
      ([a, gap]) => ({
        explanation: {
          id: `${a} > ${a + gap} salah, jadi hanya blok else yang berjalan: big menjadi ${a + gap} dan small menjadi ${a}. Blok pertama tidak dijalankan sama sekali. Setelah itu, diff = ${a + gap} - ${a} = ${gap}.`,
          en: `${a} > ${a + gap} is false, so only the else block runs: big becomes ${a + gap} and small becomes ${a}. The first block does not run at all. After it, diff = ${a + gap} - ${a} = ${gap}.`,
        },
        task: {
          type: "trace",
          code: `const a = ${a};
const b = ${a + gap};
let big = 0;
let small = 0;
if (a > b) {
  big = a;
  small = b;
} else {
  big = b;
  small = a;
}
const diff = big - small;`,
          checkpoints: [
            { line: 10, visit: 1, variables: ["big", "small"] },
            { line: 12, visit: 1, variables: ["diff"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "conditional-1-if-runs-once",
    prompt: fill,
    ...varying(
      [15, 4],
      (int) => [int(10, 20), int(1, 9)],
      ([size, rest]) => ({
        explanation: {
          id: `if bukan loop: setiap if berjalan paling banyak sekali. total awal ${2 * size + rest} turun menjadi ${size + rest}, lalu ${rest}. if ketiga memeriksa ${rest} > ${size}, yang salah, jadi used tetap 2.`,
          en: `An if is not a loop: each if runs at most once. total starts at ${2 * size + rest}, drops to ${size + rest} and then to ${rest}. The third if checks ${rest} > ${size}, which is false, so used stays 2.`,
        },
        task: {
          type: "trace",
          code: `let total = ${2 * size + rest};
let used = 0;
if (total > ${size}) {
  total = total - ${size};
  used = used + 1;
}
if (total > ${size}) {
  total = total - ${size};
  used = used + 1;
}
if (total > ${size}) {
  total = total - ${size};
  used = used + 1;
}
const left = total;`,
          checkpoints: [
            { line: 5, visit: 1, variables: ["total", "used"] },
            { line: 9, visit: 1, variables: ["total", "used"] },
            { line: 15, visit: 1, variables: ["left", "used"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "conditional-1-dead-branch",
    prompt: {
      id: "x adalah bilangan bulat apa saja. Pesan mana yang tidak akan pernah dicetak?",
      en: "x can be any whole number. Which message can never be printed?",
    },
    code: `if (x > 10) {
  console.log("Big");
} else if (x > 20) {
  console.log("Huge");
} else if (x < 0) {
  console.log("Negative");
} else {
  console.log("Small");
}`,
    choices: [
      {
        prompt: { id: "Tidak pernah dicetak", en: "Never printed" },
        options: [
          { id: "Big", en: "Big" },
          { id: "Huge", en: "Huge" },
          { id: "Negative", en: "Negative" },
          { id: "Small", en: "Small" },
        ],
      },
    ],
    explanation: {
      id: "Setiap angka yang lebih besar dari 20 juga lebih besar dari 10, jadi sudah diambil cabang pertama. Huge tidak pernah tercapai. Negative masih bisa dicetak, karena angka negatif gagal di dua kondisi di atasnya.",
      en: "Every number above 20 is also above 10, so the first branch already takes it. Huge is never reached. Negative can still be printed, because a negative number fails both conditions above it.",
    },
    task: { type: "choice", answers: [1] },
  },
  {
    ...base,
    id: "conditional-1-chain-or-separate",
    prompt: {
      id: "Versi A memakai else if, versi B memakai dua if terpisah. Untuk nilai n yang mana output keduanya berbeda?",
      en: "Version A uses else if, version B uses two separate ifs. For which value of n do they print different output?",
    },
    code: `// A
if (n > 10) {
  console.log("big");
} else if (n % 2 === 0) {
  console.log("even");
}

// B
if (n > 10) {
  console.log("big");
}
if (n % 2 === 0) {
  console.log("even");
}`,
    choices: [
      {
        prompt: { id: "Nilai n", en: "Value of n" },
        options: [
          { id: "7", en: "7" },
          { id: "8", en: "8" },
          { id: "15", en: "15" },
          { id: "12", en: "12" },
        ],
      },
    ],
    explanation: {
      id: "Perbedaan hanya muncul saat kedua kondisi benar. 12 > 10 dan 12 genap, jadi A hanya mencetak big, sedangkan B mencetak big lalu even. Untuk 7, 8, dan 15 paling banyak satu kondisi yang benar.",
      en: "The versions differ only when both conditions are true. 12 > 10 and 12 is even, so A prints only big, while B prints big and then even. For 7, 8 and 15 at most one condition is true.",
    },
    task: { type: "choice", answers: [3] },
  },
  {
    ...base,
    id: "conditional-1-battery-order",
    prompt: {
      id: 'Perbaiki batteryLabel(percent). Hasilnya "full" untuk 80 ke atas, "ok" untuk 30 sampai 79, "low" untuk 1 sampai 29, dan "empty" untuk 0. percent adalah bilangan bulat 0 sampai 100.',
      en: 'Fix batteryLabel(percent). It returns "full" for 80 and above, "ok" for 30 to 79, "low" for 1 to 29, and "empty" for 0. percent is a whole number from 0 to 100.',
    },
    starter: `function batteryLabel(percent: number): string {
  if (percent >= 1) {
    return "low";
  } else if (percent >= 30) {
    return "ok";
  } else if (percent >= 80) {
    return "full";
  }
  return "empty";
}`,
    solution: `function batteryLabel(percent: number): string {
  if (percent >= 80) {
    return "full";
  } else if (percent >= 30) {
    return "ok";
  } else if (percent >= 1) {
    return "low";
  }
  return "empty";
}`,
    explanation: {
      id: "Kondisi percent >= 1 menangkap hampir semua nilai, jadi cabang di bawahnya tidak pernah berjalan. Taruh syarat yang paling ketat lebih dulu: 80, lalu 30, lalu 1.",
      en: "The condition percent >= 1 catches almost every value, so the branches below it never run. Put the strictest rule first: 80, then 30, then 1.",
    },
    task: {
      type: "code",
      tests: [
        { call: "batteryLabel(90)", expected: '"full"' },
        { call: "batteryLabel(50)", expected: '"ok"' },
        { call: "[batteryLabel(80), batteryLabel(79)]", expected: '["full", "ok"]', hidden: true },
        { call: "[batteryLabel(30), batteryLabel(29)]", expected: '["ok", "low"]', hidden: true },
        { call: "[batteryLabel(1), batteryLabel(0)]", expected: '["low", "empty"]', hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "conditional-1-delivery-fee",
    prompt: {
      id: "Lengkapi deliveryFee(km, isNight). Ongkos dasar 5. Kalau km lebih dari 10, tambah 4. Kalau isNight true, tambah 3. Kedua tambahan bisa berlaku sekaligus. km adalah bilangan bulat 0 atau lebih.",
      en: "Complete deliveryFee(km, isNight). The base fee is 5. Add 4 when km is more than 10. Add 3 when isNight is true. Both extras can apply at once. km is a whole number, 0 or more.",
    },
    starter: `function deliveryFee(km: number, isNight: boolean): number {
  let fee = 5;
  return fee;
}`,
    solution: `function deliveryFee(km: number, isNight: boolean): number {
  let fee = 5;
  if (km > 10) {
    fee = fee + 4;
  }
  if (isNight) {
    fee = fee + 3;
  }
  return fee;
}`,
    explanation: {
      id: "Kedua tambahan tidak saling bergantung, jadi pakai dua if terpisah. Dengan else if, kiriman jauh di malam hari hanya mendapat satu tambahan. km tepat 10 belum lebih dari 10.",
      en: "The two extras do not depend on each other, so use two separate ifs. With else if, a long night delivery would get only one extra. Exactly 10 km is not more than 10.",
    },
    task: {
      type: "code",
      tests: [
        { call: "deliveryFee(15, false)", expected: "9" },
        { call: "deliveryFee(3, true)", expected: "8" },
        { call: "deliveryFee(15, true)", expected: "12", hidden: true },
        { call: "[deliveryFee(10, false), deliveryFee(11, false)]", expected: "[5, 9]", hidden: true },
        { call: "deliveryFee(0, false)", expected: "5", hidden: true },
      ],
    },
  },
];
