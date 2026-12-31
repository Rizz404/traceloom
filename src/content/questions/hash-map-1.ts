import type { Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "hash-map-1" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const hashMap1: Question[] = [
  {
    ...base,
    id: "hash-map-1-overwrite",
    prompt: predict,
    explanation: {
      id: 'set pada key "apple" yang sudah ada mengganti nilainya menjadi 7, bukan menambah entry baru. Jadi size tetap 2. Key "kiwi" tidak pernah disimpan, sehingga get mengembalikan undefined, bukan 0 atau error.',
      en: 'set on the existing key "apple" replaces its value with 7 instead of adding an entry. So size stays 2. The key "kiwi" was never stored, so get returns undefined, not 0 or an error.',
    },
    task: {
      type: "output",
      code: `const stock = new Map<string, number>();
stock.set("apple", 3);
stock.set("banana", 5);
stock.set("apple", 7);
console.log(stock.size);
console.log(stock.get("apple"));
console.log(stock.get("kiwi"));`,
    },
  },
  {
    ...base,
    id: "hash-map-1-key-types",
    prompt: { id: "Apa output program ini?", en: "What does this program print?" },
    code: `const names = new Map();
names.set(1, "number");
names.set("1", "string");
console.log(names.size, names.get(1));`,
    choices: [
      {
        prompt: { id: "Output", en: "Output" },
        options: [
          { id: "1 string", en: "1 string" },
          { id: "2 number", en: "2 number" },
          { id: "2 string", en: "2 string" },
          { id: "1 number", en: "1 number" },
        ],
      },
    ],
    explanation: {
      id: 'Map membedakan type key. Number 1 dan string "1" adalah dua key yang berbeda, jadi size menjadi 2 dan get(1) tetap "number". Pada plain object, keduanya akan menjadi key yang sama.',
      en: 'A Map keeps key types apart. The number 1 and the string "1" are two different keys, so size is 2 and get(1) is still "number". In a plain object they would become the same key.',
    },
    task: { type: "choice", answers: [1] },
  },
  {
    ...base,
    id: "hash-map-1-zero",
    prompt: fill,
    explanation: {
      id: 'Nilai "Ana" adalah 0, yaitu nilai yang sah. has("Ana") tetap true karena key itu ada. delete menghapus seluruh entry "Budi", sehingga size turun menjadi 1.',
      en: 'The value of "Ana" is 0, which is a real value. has("Ana") is still true because the key exists. delete removes the whole "Budi" entry, so size drops to 1.',
    },
    task: {
      type: "trace",
      code: `const scores = new Map<string, number>();
scores.set("Ana", 0);
scores.set("Budi", 8);
const found = scores.has("Ana");
const first = scores.get("Ana");
scores.delete("Budi");
const left = scores.size;
const gone = scores.get("Budi");`,
      checkpoints: [
        { line: 5, visit: 1, variables: ["found", "first"] },
        { line: 8, visit: 1, variables: ["left", "gone"] },
      ],
    },
  },
  {
    ...base,
    id: "hash-map-1-order",
    prompt: predict,
    explanation: {
      id: 'Map mengingat urutan key pertama kali dimasukkan. Mengganti nilai "a" tidak memindahkannya. Sebaliknya, "b" dihapus lalu dimasukkan lagi, sehingga ia pindah ke urutan terakhir.',
      en: 'A Map remembers the order in which keys were first inserted. Replacing the value of "a" does not move it. "b" is deleted and inserted again, so it moves to the end.',
    },
    task: {
      type: "output",
      code: `const queue = new Map<string, number>();
queue.set("a", 1);
queue.set("b", 2);
queue.set("c", 3);
queue.set("a", 10);
queue.delete("b");
queue.set("b", 20);
for (const [key, value] of queue) {
  console.log(key, value);
}`,
    },
  },
  {
    ...base,
    id: "hash-map-1-bucket",
    prompt: {
      id: "Ini tabel hash sederhana: nomor tempat sebuah key adalah panjang key modulo 4. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "This is a toy hash table: the slot of a key is its length modulo 4. Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: '"cat" punya panjang 3, jadi tempatnya 3. "horse" punya panjang 5, jadi tempatnya 1. "dog" juga 3, sehingga bertabrakan dengan "cat" dan slot itu berisi dua key. Tabrakan seperti ini alasan lookup disebut O(1) rata-rata, bukan selalu.',
      en: '"cat" has length 3, so its slot is 3. "horse" has length 5, so its slot is 1. "dog" also gives 3, so it collides with "cat" and that slot holds two keys. Collisions like this are why lookup is O(1) on average, not always.',
    },
    task: {
      type: "trace",
      code: `const table = new Map<number, string[]>();
let slot = 0;
let size = 0;
for (const key of ["cat", "horse", "dog"]) {
  slot = key.length % 4;
  if (!table.has(slot)) table.set(slot, []);
  table.get(slot)!.push(key);
  size = table.size;
}`,
      checkpoints: [
        { line: 8, visit: 1, variables: ["slot", "size"] },
        { line: 8, visit: 2, variables: ["slot", "size"] },
        { line: 8, visit: 3, variables: ["slot", "size"] },
      ],
    },
  },
  {
    ...base,
    id: "hash-map-1-price-of",
    prompt: {
      id: "Perbaiki priceOf(prices, item). Fungsi ini harus mengembalikan harga yang tersimpan, termasuk 0 dan undefined. Kalau item tidak ada di Map, kembalikan -1.",
      en: "Fix priceOf(prices, item). It must return the stored price, including 0 and undefined. When the item is not in the Map, return -1.",
    },
    starter: `function priceOf(prices: Map<string, number | undefined>, item: string): number | undefined {
  return prices.get(item) || -1;
}`,
    solution: `function priceOf(prices: Map<string, number | undefined>, item: string): number | undefined {
  if (!prices.has(item)) return -1;
  return prices.get(item);
}`,
    explanation: {
      id: "|| menganggap 0 dan undefined sebagai salah, sehingga harga yang sah berubah menjadi -1. get sendiri tidak bisa membedakan key yang hilang dari nilai undefined. Hanya has yang menjawab apakah key itu ada.",
      en: "|| treats 0 and undefined as false, so a real price turns into -1. get alone cannot tell a missing key from a stored undefined. Only has answers whether the key exists.",
    },
    task: {
      type: "code",
      tests: [
        { call: 'priceOf(new Map([["tea", 5]]), "tea")', expected: "5" },
        { call: 'priceOf(new Map([["tea", 5]]), "milk")', expected: "-1" },
        { call: 'priceOf(new Map([["water", 0]]), "water")', expected: "0", hidden: true },
        { call: 'priceOf(new Map([["cake", undefined]]), "cake")', expected: "undefined", hidden: true },
        { call: 'priceOf(new Map(), "tea")', expected: "-1", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "hash-map-1-old-value",
    prompt: predict,
    ...varying(
      [30, 5],
      (int) => [int(10, 50), int(1, 9)],
      ([a, b]) => ({
        explanation: {
          id: `before menyimpan angka ${a} yang dibaca saat itu. set sesudahnya mengganti value di Map menjadi ${a + b}, tetapi before tidak ikut berubah. Jumlah pasangan tetap 1.`,
          en: `before holds the number ${a} that was read at that moment. The later set replaces the value in the Map with ${a + b}, but before does not change with it. The number of pairs stays 1.`,
        },
        task: {
          type: "output",
          code: `const wallet = new Map<string, number>();
wallet.set("ana", ${a});
const before = wallet.get("ana")!;
wallet.set("ana", before + ${b});
console.log(before);
console.log(wallet.get("ana"), wallet.size);`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "hash-map-1-same-value",
    prompt: predict,
    ...varying(
      [7, 3],
      (int) => [int(2, 30), int(1, 9)],
      ([a, b]) => ({
        explanation: {
          id: `Dua key boleh punya value yang sama, dan tiap pasangan berdiri sendiri. Menghapus "ana" tidak menghapus "budi". Value "budi" masih ${a}, lalu diganti ${a + b}.`,
          en: `Two keys may have the same value, and each pair stands on its own. Deleting "ana" does not delete "budi". The value of "budi" is still ${a}, then it is replaced by ${a + b}.`,
        },
        task: {
          type: "output",
          code: `const floor = new Map<string, number>();
floor.set("ana", ${a});
floor.set("budi", ${a});
console.log(floor.size);
floor.delete("ana");
console.log(floor.has("ana"), floor.get("budi"));
floor.set("budi", ${a + b});
console.log(floor.get("budi"), floor.size);`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "hash-map-1-values-not-keys",
    prompt: { id: "Apa output program ini?", en: "What does this program print?" },
    code: `const colors = new Map<string, string>();
colors.set("ana", "red");
colors.set("budi", "blue");
console.log(colors.has("red"), colors.has("ana"));`,
    choices: [
      {
        prompt: { id: "Output", en: "Output" },
        options: [
          { id: "true true", en: "true true" },
          { id: "false false", en: "false false" },
          { id: "true false", en: "true false" },
          { id: "false true", en: "false true" },
        ],
      },
    ],
    explanation: {
      id: "has hanya mencari di key. \"red\" adalah value, bukan key, jadi hasilnya false. \"ana\" adalah key, jadi true.",
      en: "has only searches the keys. \"red\" is a value, not a key, so the result is false. \"ana\" is a key, so it is true.",
    },
    task: { type: "choice", answers: [3] },
  },
  {
    ...base,
    id: "hash-map-1-alias-copy",
    prompt: {
      id: "new Map(menu) membuat salinan Map. Tulis semua output program, satu baris per console.log().",
      en: "new Map(menu) makes a copy of a Map. Write everything the program prints, one line per console.log().",
    },
    ...varying(
      [4, 12, 25],
      (int) => [int(1, 9), int(11, 19), int(21, 29)],
      ([a, b, c]) => ({
        explanation: {
          id: `alias menunjuk Map yang sama dengan menu, jadi perubahan lewat alias terlihat di menu: tea menjadi ${b} dan size 2. backup adalah salinan yang dibuat sebelumnya, jadi tea masih ${a} dan size 1.`,
          en: `alias points to the same Map as menu, so changes through alias show in menu: tea becomes ${b} and size is 2. backup is a copy made earlier, so tea is still ${a} and size is 1.`,
        },
        task: {
          type: "output",
          code: `const menu = new Map<string, number>();
menu.set("tea", ${a});
const alias = menu;
const backup = new Map(menu);
alias.set("tea", ${b});
alias.set("milk", ${c});
console.log(menu.get("tea"), menu.size);
console.log(backup.get("tea"), backup.size);`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "hash-map-1-array-key",
    prompt: { id: "Apa output program ini?", en: "What does this program print?" },
    code: `const home = [1, 2];
const places = new Map<number[], string>();
places.set(home, "home");
console.log(places.get(home), places.get([1, 2]));`,
    choices: [
      {
        prompt: { id: "Output", en: "Output" },
        options: [
          { id: "home undefined", en: "home undefined" },
          { id: "home home", en: "home home" },
          { id: "undefined undefined", en: "undefined undefined" },
          { id: "undefined home", en: "undefined home" },
        ],
      },
    ],
    explanation: {
      id: "Untuk key berupa array, Map melihat identitas, bukan isi. home adalah array yang sama dengan yang disimpan. [1, 2] yang ditulis lagi adalah array baru, jadi tidak ditemukan.",
      en: "For an array key, a Map looks at identity, not content. home is the very array that was stored. A newly written [1, 2] is a new array, so it is not found.",
    },
    task: { type: "choice", answers: [0] },
  },
  {
    ...base,
    id: "hash-map-1-chain",
    prompt: fill,
    ...varying(
      [2, 15, 23, 38],
      (int) => [int(1, 9), int(11, 19), int(21, 29), int(31, 39)],
      ([a, b, c, d]) => ({
        explanation: {
          id: `Value yang dibaca dipakai lagi sebagai key: ${a}, lalu ${b}, ${c}, ${d}. ${d} bukan key, jadi loop berhenti setelah 3 lompatan. Urutan set tidak menentukan urutan lompatan.`,
          en: `The value that was read is used as the next key: ${a}, then ${b}, ${c}, ${d}. ${d} is not a key, so the loop stops after 3 hops. The order of the set calls does not decide the order of the hops.`,
        },
        task: {
          type: "trace",
          code: `const boss = new Map<number, number>();
boss.set(${c}, ${d});
boss.set(${a}, ${b});
boss.set(${b}, ${c});
let at = ${a};
let hops = 0;
while (boss.has(at)) {
  at = boss.get(at)!;
  hops++;
}`,
          checkpoints: [
            { line: 9, visit: 1, variables: ["at", "hops"] },
            { line: 9, visit: 3, variables: ["at", "hops"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "hash-map-1-invert",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis string seperti \"budi\".",
      en: "Fill in the variables right after the given line has run. Write a string like \"budi\".",
    },
    ...varying(
      [20, 70],
      (int) => [int(10, 40), int(50, 90)],
      ([x, y]) => ({
        explanation: {
          id: `Di byScore, skor menjadi key. ana dan cici sama-sama punya skor ${x}, jadi set untuk cici menimpa ana. Karena itu size tetap 2 pada putaran ketiga, dan owner adalah "cici".`,
          en: `In byScore the score becomes the key. ana and cici both have the score ${x}, so the set for cici overwrites ana. That is why size stays 2 on the third pass, and owner is "cici".`,
        },
        task: {
          type: "trace",
          code: `const scores = new Map([["ana", ${x}], ["budi", ${y}], ["cici", ${x}]]);
const byScore = new Map<number, string>();
let size = 0;
for (const [name, score] of scores) {
  byScore.set(score, name);
  size = byScore.size;
}
const owner = byScore.get(${x});`,
          checkpoints: [
            { line: 6, visit: 2, variables: ["name", "size"] },
            { line: 6, visit: 3, variables: ["name", "size"] },
            { line: 8, visit: 1, variables: ["owner"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "hash-map-1-translate",
    prompt: {
      id: "Tulis translate(words, dictionary). Kembalikan array baru: setiap kata yang ada di dictionary diganti dengan value-nya, dan kata lain tetap. words boleh kosong.",
      en: "Write translate(words, dictionary). Return a new array: every word that is in dictionary is replaced by its value, and other words stay. words may be empty.",
    },
    starter: `function translate(words: string[], dictionary: Map<string, string>): string[] {
  return words;
}`,
    solution: `function translate(words: string[], dictionary: Map<string, string>): string[] {
  const result: string[] = [];
  for (const word of words) {
    if (dictionary.has(word)) result.push(dictionary.get(word)!);
    else result.push(word);
  }
  return result;
}`,
    explanation: {
      id: "Untuk tiap kata, tanyakan dulu dengan has. Kalau ada, ambil value-nya dengan get. Kalau tidak, pakai kata aslinya, supaya tidak muncul undefined.",
      en: "For each word, ask with has first. If it is there, read the value with get. If not, keep the original word, so no undefined appears.",
    },
    task: {
      type: "code",
      tests: [
        { call: 'translate(["i", "eat"], new Map([["i", "saya"], ["eat", "makan"]]))', expected: '["saya", "makan"]' },
        { call: 'translate(["i", "run"], new Map([["i", "saya"]]))', expected: '["saya", "run"]' },
        { call: 'translate([], new Map([["i", "saya"]]))', expected: "[]", hidden: true },
        { call: 'translate(["a", "b", "a"], new Map([["a", "x"]]))', expected: '["x", "b", "x"]', hidden: true },
        { call: 'translate(["tea"], new Map())', expected: '["tea"]', hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "hash-map-1-rename-key",
    prompt: {
      id: "Perbaiki rename(map, from, to). Fungsi ini memindahkan value dari key from ke key to, lalu mengembalikan map. Kalau from tidak ada, atau from sama dengan to, map tidak berubah. Kalau to sudah ada, value-nya diganti.",
      en: "Fix rename(map, from, to). It moves the value from the key from to the key to, then returns map. When from is missing, or from equals to, the map does not change. When to already exists, its value is replaced.",
    },
    starter: `function rename(map: Map<string, number>, from: string, to: string): Map<string, number> {
  map.set(to, map.get(from)!);
  map.delete(from);
  return map;
}`,
    solution: `function rename(map: Map<string, number>, from: string, to: string): Map<string, number> {
  if (from === to || !map.has(from)) return map;
  map.set(to, map.get(from)!);
  map.delete(from);
  return map;
}`,
    explanation: {
      id: "Tanpa pemeriksaan, from yang tidak ada membuat key to berisi undefined. Saat from sama dengan to, delete membuang pasangan yang baru saja disimpan.",
      en: "Without a check, a missing from creates the key to holding undefined. When from equals to, delete throws away the pair that was just stored.",
    },
    task: {
      type: "code",
      tests: [
        { call: '((m) => [m.size, m.get("b"), m.has("a")])(rename(new Map([["a", 1]]), "a", "b"))', expected: "[1, 1, false]" },
        { call: '((m) => [m.size, m.has("y")])(rename(new Map([["a", 1]]), "x", "y"))', expected: "[1, false]" },
        { call: '((m) => [m.size, m.get("a")])(rename(new Map([["a", 1]]), "a", "a"))', expected: "[1, 1]", hidden: true },
        { call: '((m) => [m.size, m.get("b")])(rename(new Map([["a", 0], ["b", 5]]), "a", "b"))', expected: "[1, 0]", hidden: true },
        { call: 'rename(new Map(), "a", "b").size', expected: "0", hidden: true },
      ],
    },
  },
];
