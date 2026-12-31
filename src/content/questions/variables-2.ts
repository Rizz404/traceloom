import type { Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "variables-2" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};

export const variables2: Question[] = [
  {
    ...base,
    id: "variables-2-division",
    prompt: predict,
    explanation: {
      id: "Tipe number tidak punya pembagian bulat, jadi 7 / 2 adalah 3.5. Math.trunc membuang bagian desimal ke arah nol, sehingga -3.5 menjadi -3, bukan -4.",
      en: "The number type has no integer division, so 7 / 2 is 3.5. Math.trunc drops the decimal part toward zero, so -3.5 becomes -3, not -4.",
    },
    task: {
      type: "output",
      code: `console.log(7 / 2);
console.log(Math.trunc(7 / 2));
console.log(Math.trunc(-7 / 2));
console.log(8 / 2);`,
    },
  },
  {
    ...base,
    id: "variables-2-plus",
    prompt: { id: "Apa output program ini?", en: "What does this program print?" },
    code: `const input = "5";
console.log(input + 3, Number(input) + 3);`,
    choices: [
      {
        prompt: { id: "Output", en: "Output" },
        options: [
          { id: "53 8", en: "53 8" },
          { id: "8 8", en: "8 8" },
          { id: "53 53", en: "53 53" },
          { id: "8 53", en: "8 53" },
        ],
      },
    ],
    explanation: {
      id: "Jika salah satu sisi + adalah string, keduanya digabung sebagai teks, jadi \"5\" + 3 menghasilkan \"53\". Number(input) mengubah teks menjadi angka lebih dulu, sehingga hasilnya 8.",
      en: "When one side of + is a string, both are joined as text, so \"5\" + 3 gives \"53\". Number(input) turns the text into a number first, so the result is 8.",
    },
    task: { type: "choice", answers: [0] },
  },
  {
    ...base,
    id: "variables-2-convert-trace",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "count adalah angka 12, jadi count + 1 adalah 13. String mengubahnya menjadi teks \"13\". Setelah itu label + count menggabungkan teks menjadi \"1312\", bukan 25.",
      en: "count is the number 12, so count + 1 is 13. String turns it into the text \"13\". Then label + count joins text into \"1312\", not 25.",
    },
    task: {
      type: "trace",
      code: `const text = "12";
const count = Number(text);
let label = String(count + 1);
label = label + count;
const total = Number(label) - count;`,
      checkpoints: [
        { line: 3, visit: 1, variables: ["count", "label"] },
        { line: 4, visit: 1, variables: ["label"] },
        { line: 5, visit: 1, variables: ["total"] },
      ],
    },
  },
  {
    ...base,
    id: "variables-2-left-to-right",
    prompt: predict,
    explanation: {
      id: "+ dihitung dari kiri ke kanan. 1 + 2 menjadi 3 dulu, baru digabung dengan \"3\" menjadi \"33\". Di baris kedua teks muncul lebih awal, sehingga semua berikutnya digabung. Operator - selalu mengubah string menjadi angka.",
      en: "+ is evaluated from left to right. 1 + 2 becomes 3 first and then joins with \"3\" into \"33\". On the second line the text comes first, so everything after it is joined. The - operator always turns strings into numbers.",
    },
    task: {
      type: "output",
      code: `console.log(1 + 2 + "3");
console.log("1" + 2 + 3);
console.log("10" - 4);
console.log(typeof ("10" + 4), typeof ("10" - 4));`,
    },
  },
  {
    ...base,
    id: "variables-2-nan",
    prompt: { id: "Apa output tiap baris log?", en: "What does each log line print?" },
    code: `const size = Number("12px");
console.log(typeof size);
console.log(size === size);`,
    choices: [
      {
        prompt: { id: "Baris 2", en: "Line 2" },
        options: [
          { id: "string", en: "string" },
          { id: "NaN", en: "NaN" },
          { id: "number", en: "number" },
          { id: "undefined", en: "undefined" },
        ],
      },
      {
        prompt: { id: "Baris 3", en: "Line 3" },
        options: [
          { id: "false", en: "false" },
          { id: "true", en: "true" },
          { id: "NaN", en: "NaN" },
        ],
      },
    ],
    explanation: {
      id: "Number menolak seluruh teks \"12px\" dan menghasilkan NaN. NaN tetap bertipe number. NaN juga satu-satunya nilai yang tidak sama dengan dirinya sendiri, jadi pakai Number.isNaN untuk memeriksanya.",
      en: "Number rejects the whole text \"12px\" and gives NaN. NaN still has the type number. It is also the only value that is not equal to itself, so use Number.isNaN to check for it.",
    },
    task: { type: "choice", answers: [2, 0] },
  },
  {
    ...base,
    id: "variables-2-sum-text",
    prompt: {
      id: "a dan b adalah teks yang selalu berisi angka yang valid, bisa negatif atau desimal. sumText harus mengembalikan jumlahnya sebagai number. Kode ini malah menggabungkan teksnya. Perbaiki.",
      en: "a and b are texts that always hold a valid number, possibly negative or decimal. sumText must return their sum as a number. This code joins the texts instead. Fix it.",
    },
    starter: `function sumText(a: string, b: string): number {
  return Number(a + b);
}`,
    solution: `function sumText(a: string, b: string): number {
  return Number(a) + Number(b);
}`,
    explanation: {
      id: "a + b berjalan lebih dulu dan menggabungkan teks, baru Number mengubah hasilnya. Ubah tiap teks menjadi angka sebelum dijumlahkan.",
      en: "a + b runs first and joins the texts, and only then does Number convert the result. Convert each text to a number before adding.",
    },
    task: {
      type: "code",
      tests: [
        { call: 'sumText("2", "3")', expected: "5" },
        { call: 'sumText("10", "5")', expected: "15" },
        { call: 'sumText("0", "0")', expected: "0", hidden: true },
        { call: 'sumText("-4", "1.5")', expected: "-2.5", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "variables-2-trunc-order",
    prompt: predict,
    ...varying(
      [3, 2],
      (int) => [int(2, 12), int(2, 3)],
      ([q, r]) => {
        const cookies = q * 4 + r;
        return {
          explanation: {
            id: `Baris 2 membuang desimal dari ${cookies} / 4 lebih dulu menjadi ${q}, baru dikali 2 menjadi ${q * 2}. Baris 3 mengali dulu: ${cookies * 2} / 4 = ${(cookies * 2) / 4}, lalu Math.trunc memberi ${q * 2 + 1}. Bagian yang sudah dibuang tidak bisa kembali.`,
            en: `Line 2 first drops the decimals of ${cookies} / 4, giving ${q}, and only then multiplies by 2 into ${q * 2}. Line 3 multiplies first: ${cookies * 2} / 4 = ${(cookies * 2) / 4}, then Math.trunc gives ${q * 2 + 1}. A part that was dropped cannot come back.`,
          },
          task: {
            type: "output",
            code: `const cookies = ${cookies};
console.log(Math.trunc(cookies / 4) * 2);
console.log(Math.trunc(cookies * 2 / 4));`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "variables-2-text-operators",
    prompt: predict,
    ...varying(
      [6, 3],
      (int) => [int(2, 9), int(2, 9)],
      ([a, b]) => ({
        explanation: {
          id: `* dan - tidak bisa menggabungkan teks, jadi keduanya mengubah "${a}" dan "${b}" menjadi angka: ${a * b} dan ${a - b}. + berbeda: kalau ada string, ia menggabungkan, sehingga hasilnya ${a}${b}.`,
          en: `* and - cannot join text, so both turn "${a}" and "${b}" into numbers: ${a * b} and ${a - b}. + is different: with a string it joins, so the result is ${a}${b}.`,
        },
        task: {
          type: "output",
          code: `const x = "${a}";
const y = "${b}";
console.log(x * y);
console.log(x - y);
console.log(x + y);`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "variables-2-store-conversion",
    prompt: predict,
    ...varying(
      [7],
      (int) => [int(2, 30)],
      ([a]) => ({
        explanation: {
          id: `Number(raw) membuat angka baru dan tidak mengubah raw, jadi baris 2 mencetak ${a + 1} tetapi baris 3 masih menggabungkan teks menjadi ${a}1. Baris 4 menyimpan hasil baru, ${a * 2}, sebagai teks lagi karena String. Karena itu baris 5 mencetak ${a * 2}1.`,
          en: `Number(raw) creates a new number and does not change raw, so line 2 prints ${a + 1} but line 3 still joins text into ${a}1. Line 4 stores a new result, ${a * 2}, as text again because of String. So line 5 prints ${a * 2}1.`,
        },
        task: {
          type: "output",
          code: `let raw = "${a}";
console.log(Number(raw) + 1);
console.log(raw + 1);
raw = String(Number(raw) * 2);
console.log(raw + 1);`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "variables-2-type-changes-trace",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Fill in the variables right after the given line has run.",
    },
    ...varying(
      [8, 3],
      (int) => [int(1, 9), int(1, 9)],
      ([a, b]) => ({
        explanation: {
          id: `joined adalah teks "${a}${b}". Operator - mengubah kedua teks menjadi angka: ${a}${b} - ${a} = ${9 * a + b}. rest sekarang number, tetapi second masih string, jadi + menggabungkan lagi menjadi "${9 * a + b}${b}".`,
          en: `joined is the text "${a}${b}". The - operator turns both texts into numbers: ${a}${b} - ${a} = ${9 * a + b}. rest is now a number, but second is still a string, so + joins again into "${9 * a + b}${b}".`,
        },
        task: {
          type: "trace",
          code: `const first = "${a}";
const second = "${b}";
const joined = first + second;
const rest = joined - first;
const back = rest + second;`,
          checkpoints: [
            { line: 3, visit: 1, variables: ["joined"] },
            { line: 4, visit: 1, variables: ["rest"] },
            { line: 5, visit: 1, variables: ["back"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "variables-2-empty-text",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Fill in the variables right after the given line has run.",
    },
    ...varying(
      [5, 2],
      (int) => [int(1, 9), int(1, 9)],
      ([a, b]) => ({
        explanation: {
          id: `Number("") menghasilkan 0, bukan NaN, jadi total adalah ${a}. empty + ${b} menggabungkan teks kosong dengan ${b}, hasilnya teks "${b}". Lalu label + total menggabungkan teks menjadi "${b}${a}", bukan ${a + b}.`,
          en: `Number("") gives 0, not NaN, so total is ${a}. empty + ${b} joins the empty text with ${b}, which gives the text "${b}". Then label + total joins text into "${b}${a}", not ${a + b}.`,
        },
        task: {
          type: "trace",
          code: `const empty = "";
const zero = Number(empty);
const total = zero + ${a};
let label = empty + ${b};
label = label + total;`,
          checkpoints: [
            { line: 3, visit: 1, variables: ["zero", "total"] },
            { line: 4, visit: 1, variables: ["label"] },
            { line: 5, visit: 1, variables: ["label"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "variables-2-inferred-type",
    prompt: {
      id: "Ketiga variabel ini tidak ditulis tipenya. Baris mana yang ditolak pemeriksa tipe kalau ditambahkan di bawahnya?",
      en: "None of these three variables has a written type. Which line does the type checker reject if you add it below?",
    },
    code: `let age = 20;
let city = "Bogor";
let ready = true;`,
    choices: [
      {
        prompt: { id: "Ditolak", en: "Rejected" },
        options: [
          { id: "age = age + 1;", en: "age = age + 1;" },
          { id: "city = city + 1;", en: "city = city + 1;" },
          { id: 'ready = "false";', en: 'ready = "false";' },
          { id: "age = Number(city);", en: "age = Number(city);" },
        ],
      },
    ],
    explanation: {
      id: "Inference membuat ready bertipe boolean dari nilai true. \"false\" adalah string, jadi ditolak. city + 1 tetap string, sehingga cocok untuk city. Number(city) bertipe number walaupun hasilnya NaN saat dijalankan.",
      en: "Inference makes ready a boolean from the value true. \"false\" is a string, so it is rejected. city + 1 is still a string, so it fits city. Number(city) has the type number, even though it gives NaN when it runs.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "variables-2-nan-spreads",
    prompt: { id: "Apa output tiap baris log?", en: "What does each log line print?" },
    code: `const total = Number("3") + Number("four") + 5;
console.log(total);
console.log("4" + total);`,
    choices: [
      {
        prompt: { id: "Baris 2", en: "Line 2" },
        options: [
          { id: "8", en: "8" },
          { id: "3four5", en: "3four5" },
          { id: "NaN", en: "NaN" },
          { id: "5", en: "5" },
        ],
      },
      {
        prompt: { id: "Baris 3", en: "Line 3" },
        options: [
          { id: "4NaN", en: "4NaN" },
          { id: "NaN", en: "NaN" },
          { id: "4", en: "4" },
        ],
      },
    ],
    explanation: {
      id: "Number(\"four\") menghasilkan NaN, dan hitungan apa pun dengan NaN tetap NaN, jadi 3 dan 5 ikut hilang. Di baris 3 salah satu sisi adalah string, sehingga + menggabungkan teks \"4\" dengan \"NaN\".",
      en: "Number(\"four\") gives NaN, and any sum with NaN stays NaN, so the 3 and the 5 are lost too. On line 3 one side is a string, so + joins the text \"4\" with \"NaN\".",
    },
    task: { type: "choice", answers: [2, 0] },
  },
  {
    ...base,
    id: "variables-2-receipt",
    prompt: {
      id: "price dan qty adalah teks berisi bilangan bulat 0 atau lebih. receipt(price, qty) harus mengembalikan teks seperti \"3 x 5 = 15\", yaitu qty, price, lalu hasil kalinya. Kode ini menghitung total yang salah. Perbaiki.",
      en: "price and qty are texts holding whole numbers of 0 or more. receipt(price, qty) must return a text like \"3 x 5 = 15\": qty, price, then their product. This code computes the wrong total. Fix it.",
    },
    starter: `function receipt(price: string, qty: string): string {
  return qty + " x " + price + " = " + qty + price;
}`,
    solution: `function receipt(price: string, qty: string): string {
  const total = Number(price) * Number(qty);
  return qty + " x " + price + " = " + String(total);
}`,
    explanation: {
      id: "Setelah teks muncul, semua + berikutnya menggabungkan, jadi total tidak pernah dihitung. Hitung total dulu sebagai number, baru gabungkan ke dalam teks.",
      en: "Once a text appears, every later + joins, so the total is never computed. Work out the total as a number first, then join it into the text.",
    },
    task: {
      type: "code",
      tests: [
        { call: 'receipt("5", "3")', expected: '"3 x 5 = 15"' },
        { call: 'receipt("10", "2")', expected: '"2 x 10 = 20"' },
        { call: 'receipt("7", "0")', expected: '"0 x 7 = 0"', hidden: true },
        { call: 'receipt("12", "12")', expected: '"12 x 12 = 144"', hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "variables-2-leftover",
    prompt: {
      id: "Tulis leftover(items, perBox): banyaknya barang yang tersisa setelah semua kotak yang penuh diisi. items adalah bilangan bulat 0 atau lebih, perBox 1 atau lebih. Contoh: 17 barang, kotak isi 5, sisanya 2.",
      en: "Write leftover(items, perBox): the number of items left after all full boxes are filled. items is a whole number of 0 or more, perBox is 1 or more. Example: 17 items in boxes of 5 leaves 2.",
    },
    starter: `function leftover(items: number, perBox: number): number {
  return items / perBox;
}`,
    solution: `function leftover(items: number, perBox: number): number {
  const full = Math.trunc(items / perBox);
  return items - full * perBox;
}`,
    explanation: {
      id: "Hitung dulu banyaknya kotak penuh dengan Math.trunc, lalu kurangkan barang di kotak itu dari items. Tanpa Math.trunc, full * perBox kembali menjadi items dan sisanya hampir selalu 0.",
      en: "First count the full boxes with Math.trunc, then subtract the items in those boxes from items. Without Math.trunc, full * perBox is items again and the leftover is nearly always 0.",
    },
    task: {
      type: "code",
      tests: [
        { call: "leftover(17, 5)", expected: "2" },
        { call: "leftover(20, 4)", expected: "0" },
        { call: "leftover(3, 8)", expected: "3", hidden: true },
        { call: "leftover(0, 6)", expected: "0", hidden: true },
        { call: "leftover(29, 10)", expected: "9", hidden: true },
      ],
    },
  },
];
