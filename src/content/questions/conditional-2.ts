import type { Question } from "../types";
import { varying } from "../vary";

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
  {
    ...base,
    id: "conditional-2-silent-inner",
    prompt: predict,
    ...varying(
      72,
      (int) => int(61, 99),
      (speed) => ({
        explanation: {
          id: `${speed} > 60 benar, jadi program masuk ke blok luar dan else di baris 7 tidak akan dipakai. Kondisi dalam isSchool salah dan tidak punya else, jadi tidak ada yang dicetak di sana. Kesalahan yang umum adalah mengira else luar ikut berjalan saat kondisi dalam salah.`,
          en: `${speed} > 60 is true, so the program enters the outer block and the else on line 7 will not be used. The inner condition isSchool is false and has no else, so nothing is printed there. A common mistake is to think the outer else runs when the inner condition is false.`,
        },
        task: {
          type: "output",
          code: `const speed = ${speed};
const isSchool = false;
if (speed > 60) {
  if (isSchool) {
    console.log("School fine");
  }
} else {
  console.log("Safe");
}
console.log("Checked", speed);`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "conditional-2-stored-answer",
    prompt: predict,
    ...varying(
      30,
      (int) => int(10, 45),
      (price) => ({
        explanation: {
          id: `isCheap dihitung sekali di baris 2, saat price masih ${price}, jadi nilainya true. Menaikkan price menjadi ${price + 100} tidak menghitung ulang isCheap. Karena itu Deal dicetak, dan kondisi kedua salah sehingga else mencetak Kept true.`,
          en: `isCheap is computed once on line 2, while price is still ${price}, so it is true. Raising price to ${price + 100} does not compute isCheap again. So Deal is printed, and the second condition is false, so else prints Kept true.`,
        },
        task: {
          type: "output",
          code: `let price = ${price};
const isCheap = price < 50;
price = price + 100;
if (isCheap && price > 100) {
  console.log("Deal", price);
}
if (!isCheap || price < 100) {
  console.log("Skip");
} else {
  console.log("Kept", isCheap);
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "conditional-2-printed-conditions",
    prompt: predict,
    ...varying(
      17,
      (int) => int(10, 40),
      (half) => {
        const x = 2 * half + 1;
        return {
          explanation: {
            id: `Kondisi adalah nilai boolean yang bisa dicetak. x bernilai ${x}, ganjil dan lebih dari 20. Baris 2 salah karena di luar rentang 1 sampai 20. Baris 3 benar lewat x > 20. Baris 4 salah karena ${x} ganjil. Baris 5 benar karena ! membalik hasil genap yang salah.`,
            en: `A condition is a boolean value that can be printed. x is ${x}, odd and above 20. Line 2 is false because x is outside 1 to 20. Line 3 is true through x > 20. Line 4 is false because ${x} is odd. Line 5 is true because ! turns the false even check around.`,
          },
          task: {
            type: "output",
            code: `const x = ${x};
console.log(x >= 1 && x <= 20);
console.log(x % 2 === 0 || x > 20);
console.log(x % 2 === 0 && x > 20);
console.log(!(x % 2 === 0) && x > 0);`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "conditional-2-stays-inside",
    prompt: fill,
    ...varying(
      75,
      (int) => int(60, 90),
      (hp) => ({
        explanation: {
          id: `Kondisi luar hanya diperiksa saat masuk. hp turun menjadi ${hp - 40}, tetapi program tetap di dalam blok dan tidak pindah ke else. Kondisi dalam memakai nilai baru sehingga shield menjadi 2, lalu marked menjadi true. result adalah ${hp - 40} + 2 = ${hp - 38}.`,
          en: `The outer condition is checked only on the way in. hp drops to ${hp - 40}, but the program stays inside the block and does not move to the else. The inner condition uses the new value, so shield becomes 2, and then marked becomes true. result is ${hp - 40} + 2 = ${hp - 38}.`,
        },
        task: {
          type: "trace",
          code: `let hp = ${hp};
let shield = 0;
let marked = false;
if (hp > 50) {
  hp = hp - 40;
  if (hp > 50) {
    shield = 1;
  } else {
    shield = 2;
  }
  marked = true;
} else {
  hp = 0;
}
const result = hp + shield;`,
          checkpoints: [
            { line: 5, visit: 1, variables: ["hp", "marked"] },
            { line: 11, visit: 1, variables: ["shield", "marked"] },
            { line: 15, visit: 1, variables: ["result"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "conditional-2-guard",
    prompt: fill,
    ...varying(
      [42, 3],
      (int) => [int(31, 99), int(2, 4)],
      ([total, people]) => ({
        explanation: {
          id: `Saat count 0, count !== 0 salah, jadi pembagian di kanan && tidak dihitung dan first menjadi false. Setelah count menjadi ${people}, pembagian dihitung: ${total} / ${people} lebih dari 5, jadi second true. Pada third, count === 0 salah sehingga sisi kanan dihitung, dan hasilnya tidak lebih dari 100.`,
          en: `While count is 0, count !== 0 is false, so the division on the right of && is not evaluated and first is false. Once count is ${people}, the division runs: ${total} / ${people} is more than 5, so second is true. In third, count === 0 is false, so the right side is evaluated, and the result is not above 100.`,
        },
        task: {
          type: "trace",
          code: `const total = ${total};
let count = 0;
const first = count !== 0 && total / count > 5;
count = ${people};
const second = count !== 0 && total / count > 5;
const third = count === 0 || total / count > 100;`,
          checkpoints: [
            { line: 3, visit: 1, variables: ["first"] },
            { line: 5, visit: 1, variables: ["second"] },
            { line: 6, visit: 1, variables: ["third"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "conditional-2-exactly-one",
    prompt: {
      id: "hasCard dan hasCash adalah boolean. Kondisi mana yang benar hanya saat tepat satu dari keduanya true?",
      en: "hasCard and hasCash are booleans. Which condition is true only when exactly one of them is true?",
    },
    choices: [
      {
        prompt: { id: "Kondisi", en: "Condition" },
        options: [
          { id: "hasCard || hasCash", en: "hasCard || hasCash" },
          { id: "!(hasCard && hasCash)", en: "!(hasCard && hasCash)" },
          { id: "(hasCard || hasCash) && !(hasCard && hasCash)", en: "(hasCard || hasCash) && !(hasCard && hasCash)" },
          { id: "!hasCard && hasCash", en: "!hasCard && hasCash" },
        ],
      },
    ],
    explanation: {
      id: "hasCard || hasCash juga benar saat keduanya true. !(hasCard && hasCash) juga benar saat keduanya false. Gabungan keduanya dengan && membuang dua kasus itu. !hasCard && hasCash hanya menangkap satu dari dua kemungkinan.",
      en: "hasCard || hasCash is also true when both are true. !(hasCard && hasCash) is also true when both are false. Joining them with && removes those two cases. !hasCard && hasCash covers only one of the two possibilities.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "conditional-2-flatten",
    prompt: {
      id: "total adalah number dan isMember adalah boolean. Satu kondisi mana yang mencetak Gift tepat pada kasus yang sama?",
      en: "total is a number and isMember is a boolean. Which single condition prints Gift in exactly the same cases?",
    },
    code: `if (total > 100) {
  if (isMember) console.log("Gift");
} else {
  if (isMember && total > 50) console.log("Gift");
}`,
    choices: [
      {
        prompt: { id: "Kondisi", en: "Condition" },
        options: [
          { id: "isMember && total > 100", en: "isMember && total > 100" },
          { id: "isMember && total > 50", en: "isMember && total > 50" },
          { id: "isMember || total > 100", en: "isMember || total > 100" },
          { id: "total > 50", en: "total > 50" },
        ],
      },
    ],
    explanation: {
      id: "Kedua jalur mewajibkan isMember. Jalur pertama mencakup total di atas 100, jalur kedua total di atas 50 sampai 100. Digabung, syaratnya total > 50. Kesalahan yang umum adalah hanya membaca cabang pertama.",
      en: "Both paths require isMember. The first path covers totals above 100, the second covers totals above 50 up to 100. Together the rule is total > 50. A common mistake is to read only the first branch.",
    },
    task: { type: "choice", answers: [1] },
  },
  {
    ...base,
    id: "conditional-2-fix-success",
    prompt: {
      id: "Perbaiki isSuccess(code). Hasilnya true hanya untuk kode 200 atau 201. code adalah bilangan bulat.",
      en: "Fix isSuccess(code). It returns true only for code 200 or 201. code is a whole number.",
    },
    starter: `function isSuccess(code: number): boolean {
  if (code === 200 || 201) {
    return true;
  }
  return false;
}`,
    solution: `function isSuccess(code: number): boolean {
  if (code === 200 || code === 201) {
    return true;
  }
  return false;
}`,
    explanation: {
      id: "code === 200 || 201 dibaca sebagai (code === 200) || 201. Angka 201 dianggap benar, jadi kondisinya selalu lolos. Setiap sisi || harus berupa perbandingan lengkap.",
      en: "code === 200 || 201 is read as (code === 200) || 201. The number 201 counts as true, so the condition always passes. Each side of || must be a full comparison.",
    },
    task: {
      type: "code",
      tests: [
        { call: "isSuccess(200)", expected: "true" },
        { call: "isSuccess(404)", expected: "false" },
        { call: "isSuccess(201)", expected: "true", hidden: true },
        { call: "[isSuccess(199), isSuccess(202)]", expected: "[false, false]", hidden: true },
        { call: "isSuccess(0)", expected: "false", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "conditional-2-leap-year",
    prompt: {
      id: "Lengkapi isLeapYear(year). Tahun kabisat habis dibagi 4. Tetapi tahun yang habis dibagi 100 bukan kabisat, kecuali habis dibagi 400. year adalah bilangan bulat positif.",
      en: "Complete isLeapYear(year). A leap year is divisible by 4. But a year divisible by 100 is not a leap year, unless it is divisible by 400. year is a positive whole number.",
    },
    starter: `function isLeapYear(year: number): boolean {
  return year % 4 === 0;
}`,
    solution: `function isLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}`,
    explanation: {
      id: "Ada dua jalan menuju true: habis dibagi 4 tetapi tidak habis dibagi 100, atau habis dibagi 400. Kesalahan yang umum adalah berhenti di aturan 4, sehingga 1900 dianggap kabisat.",
      en: "There are two ways to true: divisible by 4 but not by 100, or divisible by 400. A common mistake is to stop at the rule of 4, which treats 1900 as a leap year.",
    },
    task: {
      type: "code",
      tests: [
        { call: "isLeapYear(2024)", expected: "true" },
        { call: "isLeapYear(2023)", expected: "false" },
        { call: "isLeapYear(1900)", expected: "false", hidden: true },
        { call: "isLeapYear(2000)", expected: "true", hidden: true },
        { call: "[isLeapYear(4), isLeapYear(100), isLeapYear(1)]", expected: "[true, false, false]", hidden: true },
      ],
    },
  },
];
