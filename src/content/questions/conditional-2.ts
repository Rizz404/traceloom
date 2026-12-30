import type { Question } from "../types";

const base = { version: 1, level: "conditional-2" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const conditional2: Question[] = [
  {
    ...base,
    id: "conditional-2-cinema",
    prompt: predict,
    explanation: {
      id: "age >= 13 benar, jadi program masuk ke blok luar. Di dalamnya age >= 18 salah sehingga Teen dicetak. hasTicket bernilai true, jadi !hasTicket salah dan Buy ticket tidak dicetak. Next berada di luar semua blok.",
      en: "age >= 13 is true, so the program enters the outer block. Inside it age >= 18 is false, so Teen is printed. hasTicket is true, so !hasTicket is false and Buy ticket is not printed. Next is outside every block.",
    },
    task: {
      type: "output",
      code: `const age = 16;
const hasTicket = true;
if (age >= 13) {
  if (age >= 18) {
    console.log("Adult");
  } else {
    console.log("Teen");
  }
  if (!hasTicket) console.log("Buy ticket");
} else {
  console.log("Child");
}
console.log("Next");`,
    },
  },
  {
    ...base,
    id: "conditional-2-de-morgan",
    prompt: {
      id: "Kondisi mana yang selalu bernilai sama dengan kondisi pada kode ini? total adalah number dan bukan NaN.",
      en: "Which condition always has the same value as the one in this code? total is a number and not NaN.",
    },
    code: `!(isMember && total > 100)`,
    choices: [
      {
        prompt: { id: "Kondisi yang setara", en: "Equivalent condition" },
        options: [
          { id: "!isMember && total <= 100", en: "!isMember && total <= 100" },
          { id: "!isMember || total <= 100", en: "!isMember || total <= 100" },
          { id: "!isMember || total < 100", en: "!isMember || total < 100" },
          { id: "!isMember || total > 100", en: "!isMember || total > 100" },
        ],
      },
    ],
    explanation: {
      id: "Menurut hukum De Morgan, !(A && B) sama dengan !A || !B. Kebalikan dari total > 100 adalah total <= 100, bukan total < 100. Kesalahan yang umum adalah membiarkan && tetap &&.",
      en: "By De Morgan's law, !(A && B) equals !A || !B. The opposite of total > 100 is total <= 100, not total < 100. A common mistake is to keep && as &&.",
    },
    task: { type: "choice", answers: [1] },
  },
  {
    ...base,
    id: "conditional-2-stock",
    prompt: fill,
    explanation: {
      id: "Pesanan 5 lebih besar dari stok 3, jadi sent menjadi 3 dan stock menjadi 0. Setelah blok, left memakai nilai sent yang terbaru, yaitu 5 - 3 = 2. reorder bernilai true karena stock === 0 sudah benar, walaupun left > 5 salah.",
      en: "The order of 5 is larger than the stock of 3, so sent becomes 3 and stock becomes 0. After the block, left uses the latest sent, so 5 - 3 = 2. reorder is true because stock === 0 is true, even though left > 5 is false.",
    },
    task: {
      type: "trace",
      code: `let stock = 3;
let order = 5;
let sent = 0;
if (order > 0 && stock > 0) {
  if (order > stock) {
    sent = stock;
  } else {
    sent = order;
  }
  stock = stock - sent;
}
const left = order - sent;
const reorder = stock === 0 || left > 5;`,
      checkpoints: [
        { line: 6, visit: 1, variables: ["stock", "sent"] },
        { line: 10, visit: 1, variables: ["stock", "sent"] },
        { line: 13, visit: 1, variables: ["left", "reorder"] },
      ],
    },
  },
  {
    ...base,
    id: "conditional-2-umbrella",
    prompt: predict,
    explanation: {
      id: "&& dihitung sebelum ||, jadi kondisi pertama benar lewat !isRaining saja. Pada kondisi kedua, tanda kurung membuat !isCold wajib benar, padahal salah. Kondisi ketiga benar karena isi kurungnya salah, dan kondisi keempat salah karena hasUmbrella bernilai false.",
      en: "&& is evaluated before ||, so the first condition is true through !isRaining alone. In the second one the parentheses make !isCold required, and it is false. The third is true because what is inside its parentheses is false, and the fourth is false because hasUmbrella is false.",
    },
    task: {
      type: "output",
      code: `const isRaining = false;
const hasUmbrella = false;
const isCold = true;
if (!isRaining || hasUmbrella && !isCold) console.log("Walk");
if ((!isRaining || hasUmbrella) && !isCold) console.log("Run");
if (!(isRaining || !isCold)) console.log("Jacket");
if (!isRaining && hasUmbrella) {
  console.log("Umbrella");
} else {
  console.log("No umbrella");
}`,
    },
  },
  {
    ...base,
    id: "conditional-2-gate",
    prompt: fill,
    explanation: {
      id: "Blok pertama dilewati karena lives > 1 salah, jadi kondisi di dalamnya tidak pernah diperiksa. Blok kedua berjalan, sehingga coins menjadi 2 dan lives menjadi 2. Pada blok terakhir coins >= 10 salah, tetapi lives === 2 benar, jadi gate menjadi true.",
      en: "The first block is skipped because lives > 1 is false, so the condition inside it is never checked. The second block runs, so coins becomes 2 and lives becomes 2. In the last block coins >= 10 is false but lives === 2 is true, so gate becomes true.",
    },
    task: {
      type: "trace",
      code: `let coins = 12;
let lives = 1;
let gate = false;
if (lives > 1) {
  if (coins >= 10) coins = 0;
}
if (coins >= 10 && !(lives > 2)) {
  coins = coins - 10;
  lives = lives + 1;
}
if (lives > 1) {
  if (coins >= 10 || lives === 2) {
    gate = true;
  }
}`,
      checkpoints: [
        { line: 8, visit: 1, variables: ["coins", "lives"] },
        { line: 9, visit: 1, variables: ["coins", "lives"] },
        { line: 13, visit: 1, variables: ["coins", "lives", "gate"] },
      ],
    },
  },
  {
    ...base,
    id: "conditional-2-can-enter",
    prompt: {
      id: "Lengkapi canEnter(age, withParent, isBanned). Hasilnya true jika orang itu tidak diblokir, dan umurnya minimal 18, atau umurnya minimal 13 dan datang bersama orang tua. Selain itu false.",
      en: "Complete canEnter(age, withParent, isBanned). It returns true when the person is not banned, and is at least 18, or is at least 13 and comes with a parent. Otherwise it returns false.",
    },
    starter: `function canEnter(age: number, withParent: boolean, isBanned: boolean): boolean {
  return age >= 18;
}`,
    solution: `function canEnter(age: number, withParent: boolean, isBanned: boolean): boolean {
  return !isBanned && (age >= 18 || (age >= 13 && withParent));
}`,
    explanation: {
      id: "Larangan berlaku untuk semua orang, jadi !isBanned digabung dengan && ke seluruh syarat umur. Tanda kurung di sekitar bagian || wajib ada. Tanpa kurung, orang yang diblokir masih bisa lolos lewat jalur orang tua.",
      en: "The ban applies to everyone, so !isBanned is joined with && to the whole age rule. The parentheses around the || part are required. Without them a banned person could still get in through the parent path.",
    },
    task: {
      type: "code",
      tests: [
        { call: "canEnter(20, false, false)", expected: "true" },
        { call: "canEnter(15, true, false)", expected: "true" },
        { call: "[canEnter(30, false, true), canEnter(15, true, true)]", expected: "[false, false]", hidden: true },
        { call: "[canEnter(13, true, false), canEnter(12, true, false)]", expected: "[true, false]", hidden: true },
        { call: "[canEnter(18, false, false), canEnter(17, false, false)]", expected: "[true, false]", hidden: true },
      ],
    },
  },
];
