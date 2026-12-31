import type { Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "conditional-3" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const conditional3: Question[] = [
  {
    ...base,
    id: "conditional-3-weekday",
    prompt: predict,
    explanation: {
      id: "Program masuk di case 2 dan mencetak Tue. case itu tidak punya break, jadi eksekusi jatuh ke isi case 3 tanpa memeriksa nilainya, lalu break menghentikannya. Setelah switch, Done tetap dicetak.",
      en: "The program enters at case 2 and prints Tue. That case has no break, so execution falls into the body of case 3 without checking its value, and then break stops it. After the switch, Done is still printed.",
    },
    task: {
      type: "output",
      code: `const day = 2;
switch (day) {
  case 1:
    console.log("Mon");
    break;
  case 2:
    console.log("Tue");
  case 3:
    console.log("Wed");
    break;
  default:
    console.log("Other");
}
console.log("Done");`,
    },
  },
  {
    ...base,
    id: "conditional-3-strict",
    prompt: { id: "Apa output program ini?", en: "What does this program print?" },
    code: `const input = "1";
switch (input) {
  case 1:
    console.log("One");
    break;
  case "one":
    console.log("Word");
    break;
  default:
    console.log("Unknown");
}`,
    choices: [
      {
        prompt: { id: "Output", en: "Output" },
        options: [
          { id: "One", en: "One" },
          { id: "Word", en: "Word" },
          { id: "Unknown", en: "Unknown" },
          { id: "One, lalu Unknown", en: "One, then Unknown" },
        ],
      },
    ],
    explanation: {
      id: 'switch membandingkan dengan aturan ===, jadi string "1" tidak sama dengan number 1. "1" juga tidak sama dengan "one". Karena tidak ada case yang cocok, default berjalan.',
      en: 'switch compares with the rules of ===, so the string "1" is not equal to the number 1. "1" is not equal to "one" either. No case matches, so default runs.',
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "conditional-3-month",
    prompt: fill,
    explanation: {
      id: "month bernilai 4, jadi program masuk di case 4. case itu kosong sehingga jatuh ke isi yang sama dengan case 6. break keluar dari switch saja, lalu baris setelahnya menambah days menjadi 31.",
      en: "month is 4, so the program enters at case 4. That case is empty, so it falls into the body it shares with case 6. break only leaves the switch, and the line after it raises days to 31.",
    },
    task: {
      type: "trace",
      code: `const month = 4;
let days = 31;
let note = "long";
switch (month) {
  case 2:
    days = 28;
    note = "shortest";
    break;
  case 4:
  case 6:
    days = 30;
    note = "short";
    break;
}
days = days + 1;`,
      checkpoints: [
        { line: 11, visit: 1, variables: ["days", "note"] },
        { line: 15, visit: 1, variables: ["days", "note"] },
      ],
    },
  },
  {
    ...base,
    id: "conditional-3-default-middle",
    prompt: predict,
    explanation: {
      id: "Tidak ada case yang bernilai 5, jadi program masuk di default walaupun letaknya di tengah. default tidak punya break, sehingga jatuh ke case 2. Mengubah x menjadi 1 tidak membuat switch memilih ulang, jadi one tidak dicetak.",
      en: "No case has the value 5, so the program enters at default even though it sits in the middle. default has no break, so it falls into case 2. Changing x to 1 does not make the switch choose again, so one is not printed.",
    },
    task: {
      type: "output",
      code: `let x = 5;
switch (x) {
  case 1:
    console.log("one");
    break;
  default:
    console.log("default");
  case 2:
    console.log("two");
    x = 1;
    break;
  case 3:
    console.log("three");
}
console.log(x);`,
    },
  },
  {
    ...base,
    id: "conditional-3-tier",
    prompt: fill,
    explanation: {
      id: "tier bernilai 2, jadi case 3 dilewati dan program masuk di case 2. Tanpa break, case 1 ikut berjalan, sehingga total menjadi 10 lalu 11. break mencegah default, kemudian total dikali 2 menjadi 22.",
      en: "tier is 2, so case 3 is skipped and the program enters at case 2. Without a break, case 1 runs too, so total becomes 10 and then 11. The break keeps default from running, and then total is doubled to 22.",
    },
    task: {
      type: "trace",
      code: `let total = 0;
const tier = 2;
switch (tier) {
  case 3:
    total += 100;
  case 2:
    total += 10;
  case 1:
    total += 1;
    break;
  default:
    total = -1;
}
total = total * 2;`,
      checkpoints: [
        { line: 7, visit: 1, variables: ["total"] },
        { line: 9, visit: 1, variables: ["total"] },
        { line: 14, visit: 1, variables: ["total"] },
      ],
    },
  },
  {
    ...base,
    id: "conditional-3-shipping",
    prompt: {
      id: 'Perbaiki shippingCost(zone). Ongkos untuk zona "A" dan "B" adalah 5, zona "C" adalah 10, dan zona "D" adalah 20. Nilai lain menghasilkan -1. Huruf kecil dihitung sebagai nilai lain.',
      en: 'Fix shippingCost(zone). Zones "A" and "B" cost 5, zone "C" costs 10 and zone "D" costs 20. Any other value gives -1. Lowercase letters count as other values.',
    },
    starter: `function shippingCost(zone: string): number {
  let cost = -1;
  switch (zone) {
    case "A":
    case "B":
      cost = 5;
    case "C":
      cost = 10;
    case "D":
      cost = 20;
  }
  return cost;
}`,
    solution: `function shippingCost(zone: string): number {
  let cost = -1;
  switch (zone) {
    case "A":
    case "B":
      cost = 5;
      break;
    case "C":
      cost = 10;
      break;
    case "D":
      cost = 20;
      break;
  }
  return cost;
}`,
    explanation: {
      id: 'Tanpa break, setiap zona jatuh sampai cost = 20. Tambahkan break setelah setiap kelompok. case "A" yang kosong tetap benar karena sengaja berbagi isi dengan case "B".',
      en: 'Without break, every zone falls through to cost = 20. Add a break after each group. The empty case "A" is still right, because it shares the body of case "B" on purpose.',
    },
    task: {
      type: "code",
      tests: [
        { call: 'shippingCost("A")', expected: "5" },
        { call: 'shippingCost("C")', expected: "10" },
        { call: '[shippingCost("B"), shippingCost("D")]', expected: "[5, 20]", hidden: true },
        { call: '[shippingCost("E"), shippingCost("")]', expected: "[-1, -1]", hidden: true },
        { call: 'shippingCost("a")', expected: "-1", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "conditional-3-no-match",
    prompt: predict,
    ...varying(
      7,
      (int) => int(4, 40),
      (status) => ({
        explanation: {
          id: `Tidak ada case yang bernilai ${status} dan tidak ada default, jadi switch tidak melakukan apa pun. Itu bukan error. label tetap "unset".`,
          en: `No case has the value ${status} and there is no default, so the switch does nothing. That is not an error. label stays "unset".`,
        },
        task: {
          type: "output",
          code: `const status = ${status};
let label = "unset";
switch (status) {
  case 1:
    label = "new";
    break;
  case 2:
    label = "sent";
    break;
  case 3:
    label = "done";
    break;
}
console.log(label, status);`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "conditional-3-remainder",
    prompt: predict,
    ...varying(
      5,
      (int) => int(3, 40),
      (q) => {
        const id = 3 * q + 2;
        return {
          explanation: {
            id: `switch membandingkan hasil ekspresi di dalam kurung, yaitu ${id} % 3 = 2, bukan ${id}. Jadi case 2 yang berjalan. id sendiri tidak berubah.`,
            en: `switch compares the result of the expression in the parentheses, ${id} % 3 = 2, not ${id}. So case 2 runs. id itself does not change.`,
          },
          task: {
            type: "output",
            code: `const id = ${id};
switch (id % 3) {
  case 0:
    console.log("red team", id);
    break;
  case 1:
    console.log("green team", id);
    break;
  case 2:
    console.log("blue team", id);
    break;
  default:
    console.log("no team", id);
}`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "conditional-3-break-in-if",
    prompt: predict,
    ...varying(
      14,
      (int) => int(1, 30),
      (points) => ({
        explanation: {
          id: `points menjadi ${points + 10}. break ada di dalam if, dan ${points + 10} > 50 salah, jadi break tidak pernah dijalankan. Program jatuh ke case 2, lalu break di sana menghentikan switch.`,
          en: `points becomes ${points + 10}. The break is inside an if, and ${points + 10} > 50 is false, so that break never runs. The program falls into case 2, and the break there ends the switch.`,
        },
        task: {
          type: "output",
          code: `let points = ${points};
const plan = 1;
switch (plan) {
  case 1:
    points = points + 10;
    console.log("basic", points);
    if (points > 50) {
      break;
    }
  case 2:
    console.log("bonus", points);
    break;
  case 3:
    console.log("gold");
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "conditional-3-two-switches",
    prompt: fill,
    ...varying(
      9,
      (int) => int(1, 40),
      (score) => ({
        explanation: {
          id: `switch pertama masuk di case 1: score menjadi ${score + 5} dan stage menjadi 2. switch kedua adalah pemeriksaan baru yang membaca stage sekarang, yaitu 2, sehingga score menjadi ${(score + 5) * 2}.`,
          en: `The first switch enters case 1: score becomes ${score + 5} and stage becomes 2. The second switch is a new check that reads the current stage, 2, so score becomes ${(score + 5) * 2}.`,
        },
        task: {
          type: "trace",
          code: `let stage = 1;
let score = ${score};
switch (stage) {
  case 1:
    score = score + 5;
    stage = 2;
    break;
  case 2:
    score = 0;
    break;
}
switch (stage) {
  case 1:
    score = -1;
    break;
  case 2:
    score = score * 2;
    break;
}`,
          checkpoints: [
            { line: 6, visit: 1, variables: ["score", "stage"] },
            { line: 17, visit: 1, variables: ["score", "stage"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "conditional-3-into-default",
    prompt: fill,
    ...varying(
      6,
      (int) => int(1, 30),
      (cost) => ({
        explanation: {
          id: `Program masuk di case "b" dan cost menjadi ${cost + 8}. case itu tidak punya break, jadi jatuh ke default walaupun sudah ada case yang cocok, dan cost menjadi ${(cost + 8) * 2}. Setelah switch, cost menjadi ${(cost + 8) * 2 - 1}.`,
          en: `The program enters case "b" and cost becomes ${cost + 8}. That case has no break, so it falls into default even though a case matched, and cost becomes ${(cost + 8) * 2}. After the switch, cost becomes ${(cost + 8) * 2 - 1}.`,
        },
        task: {
          type: "trace",
          code: `let cost = ${cost};
const kind = "b";
switch (kind) {
  case "a":
    cost = cost + 100;
    break;
  case "b":
    cost = cost + 8;
  default:
    cost = cost * 2;
}
cost = cost - 1;`,
          checkpoints: [
            { line: 8, visit: 1, variables: ["cost"] },
            { line: 10, visit: 1, variables: ["cost"] },
            { line: 12, visit: 1, variables: ["cost"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "conditional-3-default-first",
    prompt: { id: "Apa output program ini?", en: "What does this program print?" },
    code: `const floor = 3;
switch (floor) {
  default:
    console.log("Lobby");
  case 3:
    console.log("Office");
}`,
    choices: [
      {
        prompt: { id: "Output", en: "Output" },
        options: [
          { id: "Lobby", en: "Lobby" },
          { id: "Office", en: "Office" },
          { id: "Lobby, lalu Office", en: "Lobby, then Office" },
          { id: "Office, lalu Lobby", en: "Office, then Lobby" },
        ],
      },
    ],
    explanation: {
      id: "Semua case diperiksa dulu, walaupun default ditulis paling atas. case 3 cocok, jadi program masuk di situ. Eksekusi hanya berjalan ke bawah, sehingga default di atasnya tidak ikut.",
      en: "All cases are checked first, even when default is written at the top. case 3 matches, so the program enters there. Execution only moves downward, so the default above it does not run.",
    },
    task: { type: "choice", answers: [1] },
  },
  {
    ...base,
    id: "conditional-3-two-lines",
    prompt: {
      id: "Untuk nilai n yang mana program ini mencetak tepat dua baris?",
      en: "For which value of n does this program print exactly two lines?",
    },
    code: `switch (n) {
  case 1:
    console.log("wake");
  case 2:
    console.log("eat");
    break;
  case 3:
    console.log("work");
    break;
  case 4:
    console.log("sleep");
    break;
}`,
    choices: [
      {
        prompt: { id: "Nilai n", en: "Value of n" },
        options: [
          { id: "2", en: "2" },
          { id: "3", en: "3" },
          { id: "1", en: "1" },
          { id: "4", en: "4" },
        ],
      },
    ],
    explanation: {
      id: "Hanya case 1 yang tidak punya break, jadi n = 1 mencetak wake lalu eat. n = 2, 3, atau 4 masing-masing langsung sampai ke break setelah satu baris.",
      en: "Only case 1 has no break, so n = 1 prints wake and then eat. n = 2, 3 or 4 each reach a break after one line.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "conditional-3-days-in-month",
    prompt: {
      id: "Lengkapi daysInMonth(month) memakai switch. Bulan 2 menghasilkan 28. Bulan 4, 6, 9, dan 11 menghasilkan 30. Bulan lain dari 1 sampai 12 menghasilkan 31. Angka di luar 1 sampai 12 menghasilkan -1. month adalah bilangan bulat.",
      en: "Complete daysInMonth(month) with a switch. Month 2 gives 28. Months 4, 6, 9 and 11 give 30. The other months from 1 to 12 give 31. A number outside 1 to 12 gives -1. month is a whole number.",
    },
    starter: `function daysInMonth(month: number): number {
  return 31;
}`,
    solution: `function daysInMonth(month: number): number {
  switch (month) {
    case 2:
      return 28;
    case 4:
    case 6:
    case 9:
    case 11:
      return 30;
    case 1:
    case 3:
    case 5:
    case 7:
    case 8:
    case 10:
    case 12:
      return 31;
    default:
      return -1;
  }
}`,
    explanation: {
      id: "Kelompokkan bulan dengan case kosong berurutan. return langsung keluar dari function, jadi break tidak diperlukan. Bulan 31 hari perlu case sendiri, karena default dipakai untuk angka yang tidak sah.",
      en: "Group the months with empty cases in a row. return leaves the function right away, so no break is needed. The 31 day months need their own cases, because default is for invalid numbers.",
    },
    task: {
      type: "code",
      tests: [
        { call: "daysInMonth(2)", expected: "28" },
        { call: "daysInMonth(9)", expected: "30" },
        { call: "[daysInMonth(1), daysInMonth(7), daysInMonth(8), daysInMonth(12)]", expected: "[31, 31, 31, 31]", hidden: true },
        { call: "[daysInMonth(4), daysInMonth(6), daysInMonth(11)]", expected: "[30, 30, 30]", hidden: true },
        { call: "[daysInMonth(0), daysInMonth(13), daysInMonth(-2)]", expected: "[-1, -1, -1]", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "conditional-3-apply-command",
    prompt: {
      id: 'Lengkapi applyCommand(command, count) memakai switch. "add" menghasilkan count + 1. "sub" menghasilkan count - 1, tetapi tidak boleh di bawah 0. "double" menghasilkan count * 2. "reset" menghasilkan 0. Perintah lain menghasilkan count tanpa perubahan. count adalah bilangan bulat 0 atau lebih.',
      en: 'Complete applyCommand(command, count) with a switch. "add" gives count + 1. "sub" gives count - 1, but never below 0. "double" gives count * 2. "reset" gives 0. Any other command gives count unchanged. count is a whole number, 0 or more.',
    },
    starter: `function applyCommand(command: string, count: number): number {
  return count;
}`,
    solution: `function applyCommand(command: string, count: number): number {
  switch (command) {
    case "add":
      return count + 1;
    case "sub":
      if (count > 0) return count - 1;
      return 0;
    case "double":
      return count * 2;
    case "reset":
      return 0;
    default:
      return count;
  }
}`,
    explanation: {
      id: 'Satu case boleh berisi if. Di sini "sub" harus berhenti di 0. default mengembalikan count apa adanya untuk perintah yang tidak dikenal.',
      en: 'A case may contain an if. Here "sub" has to stop at 0. default returns count as it is for an unknown command.',
    },
    task: {
      type: "code",
      tests: [
        { call: 'applyCommand("add", 4)', expected: "5" },
        { call: 'applyCommand("double", 6)', expected: "12" },
        { call: '[applyCommand("sub", 3), applyCommand("sub", 0)]', expected: "[2, 0]", hidden: true },
        { call: 'applyCommand("reset", 9)', expected: "0", hidden: true },
        { call: '[applyCommand("jump", 7), applyCommand("ADD", 7)]', expected: "[7, 7]", hidden: true },
      ],
    },
  },
];
