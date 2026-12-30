import type { Question } from "../types";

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
];
