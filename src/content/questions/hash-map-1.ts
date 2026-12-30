import type { Question } from "../types";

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
];
