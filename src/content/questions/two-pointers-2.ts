import type { Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "two-pointers-2" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};

export const twoPointers2: Question[] = [
  {
    ...base,
    id: "two-pointers-2-leftover",
    prompt: predict,
    explanation: {
      id: "write hanya maju saat elemen disimpan, jadi ia berhenti di 2. Program menimpa bagian depan dengan 5 dan 7, tetapi panjang array tidak berubah. Sisa lama di index 2 dan 3 masih ada.",
      en: "write only moves when an element is kept, so it ends at 2. The program overwrites the front with 5 and 7, but the length of the array does not change. The old values at indexes 2 and 3 are still there.",
    },
    task: {
      type: "output",
      code: `const a = [0, 5, 0, 7];
let write = 0;
for (let read = 0; read < a.length; read++) {
  if (a[read] !== 0) {
    a[write] = a[read];
    write++;
  }
}
console.log(write);
console.log(a.join(","));`,
    },
  },
  {
    ...base,
    id: "two-pointers-2-unique-trace",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2, 3].",
      en: "Fill in the variables right after the given line has run. Write an array like [1, 2, 3].",
    },
    explanation: {
      id: "slow menunjuk nilai unik terakhir, fast mencari nilai baru. Saat fast menemukan nilai berbeda, slow maju dulu, baru nilai itu ditulis. Banyaknya nilai unik adalah slow + 1.",
      en: "slow points at the last unique value, fast looks for a new one. When fast finds a different value, slow moves first and then the value is written. The number of unique values is slow + 1.",
    },
    task: {
      type: "trace",
      code: `const a = [1, 1, 2, 3, 3];
let slow = 0;
for (let fast = 1; fast < a.length; fast++) {
  if (a[fast] !== a[slow]) {
    slow++;
    a[slow] = a[fast];
  }
}
console.log(slow + 1);`,
      checkpoints: [
        { line: 6, visit: 1, variables: ["fast", "slow", "a"] },
        { line: 6, visit: 2, variables: ["fast", "slow", "a"] },
        { line: 9, visit: 1, variables: ["slow"] },
      ],
    },
  },
  {
    ...base,
    id: "two-pointers-2-invariant",
    prompt: {
      id: "Loop ini menyimpan angka positif di bagian depan array. Pernyataan mana yang selalu benar di awal setiap putaran, untuk array apa pun?",
      en: "This loop keeps the positive numbers at the front of the array. Which statement is always true at the start of every round, for any array?",
    },
    code: `let write = 0;
for (let read = 0; read < a.length; read++) {
  if (a[read] > 0) {
    a[write] = a[read];
    write++;
  }
}`,
    choices: [
      {
        prompt: { id: "Pernyataan", en: "Statement" },
        options: [
          { id: "write === read", en: "write === read" },
          { id: "write > read", en: "write > read" },
          { id: "write + read === a.length", en: "write + read === a.length" },
          { id: "write <= read", en: "write <= read" },
        ],
      },
    ],
    explanation: {
      id: "read maju setiap putaran, sedangkan write maju paling banyak sekali per putaran. Jadi write tidak pernah mendahului read. Karena itu menimpa a[write] tidak menghilangkan elemen yang belum dibaca.",
      en: "read moves every round, while write moves at most once per round. So write never gets ahead of read. That is why overwriting a[write] never loses an element that has not been read.",
    },
    task: { type: "choice", answers: [3] },
  },
  {
    ...base,
    id: "two-pointers-2-count",
    prompt: {
      id: "Hitung hanya pemanggilan console.log() saat work(n) dipanggil sekali: satu per elemen yang dibaca dan satu per elemen yang disimpan. Berapa jumlahnya untuk n = 7, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "Count only the console.log() calls when work(n) is called once: one per element read and one per element kept. How many are there for n = 7, what is the formula, and how does it grow?",
    },
    explanation: {
      id: "Setiap elemen dibaca sekali, jadi n log. Nilai i % 2 bergantian 0 dan 1, sehingga floor(n / 2) elemen disimpan. Totalnya n + floor(n / 2), tetap linear walaupun ada dua pointer.",
      en: "Every element is read once, so n logs. The values i % 2 alternate between 0 and 1, so floor(n / 2) elements are kept. The total is n + floor(n / 2), still linear even with two pointers.",
    },
    task: {
      type: "complexity",
      code: `function work(n: number): void {
  const a: number[] = [];
  for (let i = 0; i < n; i++) a.push(i % 2);
  let write = 0;
  for (let read = 0; read < a.length; read++) {
    console.log("read", read);
    if (a[read] !== 0) {
      console.log("keep", write);
      a[write] = a[read];
      write++;
    }
  }
}`,
      call: "work(n)",
      n: 7,
      formula: "n+floor(n/2)",
      growth: "linear",
    },
  },
  {
    ...base,
    id: "two-pointers-2-shrink",
    prompt: predict,
    explanation: {
      id: "Elemen selain 3 dipindah ke depan, lalu pop memotong sisanya sampai panjangnya sama dengan write. same dan nums menunjuk array yang sama, jadi perubahannya terlihat lewat keduanya.",
      en: "The elements other than 3 move to the front, then pop cuts off the rest until the length equals write. same and nums point to the same array, so the change is visible through both.",
    },
    task: {
      type: "output",
      code: `function removeValue(a: number[], target: number): number {
  let write = 0;
  for (let read = 0; read < a.length; read++) {
    if (a[read] !== target) {
      a[write] = a[read];
      write++;
    }
  }
  while (a.length > write) a.pop();
  return write;
}
const nums = [3, 1, 3, 4];
const same = nums;
console.log(removeValue(nums, 3));
console.log(same.join(","));`,
    },
  },
  {
    ...base,
    id: "two-pointers-2-dedupe",
    prompt: {
      id: "values terurut menaik. Tulis removeDuplicates(values) yang mengubah array itu sendiri sehingga setiap nilai muncul sekali dengan urutan tetap, lalu mengembalikan panjang barunya. Elemen sisa harus dibuang, misalnya dengan pop(). Array kosong menghasilkan 0. Waktunya harus O(n).",
      en: "values is sorted in ascending order. Write removeDuplicates(values), which changes the array itself so that each value appears once in the same order, then returns the new length. Leftover elements must be removed, for example with pop(). An empty array gives 0. It must run in O(n) time.",
    },
    starter: `function removeDuplicates(values: number[]): number {

}`,
    solution: `function removeDuplicates(values: number[]): number {
  if (values.length === 0) return 0;
  let slow = 0;
  for (let fast = 1; fast < values.length; fast++) {
    if (values[fast] !== values[slow]) {
      slow++;
      values[slow] = values[fast];
    }
  }
  while (values.length > slow + 1) values.pop();
  return values.length;
}`,
    explanation: {
      id: "Karena terurut, nilai kembar selalu bersebelahan, jadi cukup membandingkan dengan nilai unik terakhir. Memanggil splice untuk setiap duplikat atau includes untuk setiap elemen bisa menjadi O(n²).",
      en: "Because the array is sorted, equal values are next to each other, so comparing with the last unique value is enough. Calling splice for every duplicate or includes for every element can become O(n²).",
    },
    task: {
      type: "code",
      tests: [
        { call: "((a) => [removeDuplicates(a), a])([1, 1, 2])", expected: "[2, [1, 2]]" },
        { call: "((a) => [removeDuplicates(a), a])([1, 2, 3])", expected: "[3, [1, 2, 3]]" },
        { call: "((a) => [removeDuplicates(a), a])([])", expected: "[0, []]", hidden: true },
        { call: "((a) => [removeDuplicates(a), a])([4])", expected: "[1, [4]]", hidden: true },
        { call: "((a) => [removeDuplicates(a), a])([-3, -3, -3, 0, 0])", expected: "[2, [-3, 0]]", hidden: true },
        { call: "removeDuplicates(Array(8000).fill(1))", expected: "1", hidden: true },
        { call: "removeDuplicates(Array.from({ length: 8000 }, (_, i) => i))", expected: "8000", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "two-pointers-2-zeros-to-end",
    prompt: {
      id: `Tulis semua output program, satu baris per console.log().`,
      en: `Write everything the program prints, one line per console.log().`,
    },
    ...varying(
      [5, 2, 8],
      (int) => [int(1, 9), int(1, 9), int(1, 9)],
      ([p, q, r]) => {
        return {
          explanation: {
            id: `Loop pertama hanya menyalin nilai bukan nol ke depan: ${p}, ${q}, ${r}. Index 3 sampai 5 masih berisi nilai lama, yaitu 0, ${q}, ${r}. Loop kedua mulai dari write = 3 dan menimpa sisa itu dengan 0. Tanpa loop kedua, sisa nilai lama itu akan ikut tercetak.`,
            en: `The first loop only copies the values that are not zero to the front: ${p}, ${q}, ${r}. Indexes 3 to 5 still hold the old values 0, ${q}, ${r}. The second loop starts at write = 3 and overwrites that rest with 0. Without the second loop those old values would be printed too.`,
          },
          task: {
            type: "output",
            code: `const a = [0, ${p}, 0, 0, ${q}, ${r}];
let write = 0;
for (let read = 0; read < a.length; read++) {
  if (a[read] !== 0) {
    a[write] = a[read];
    write++;
  }
}
for (let i = write; i < a.length; i++) {
  a[i] = 0;
}
console.log(a.join(","));`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "two-pointers-2-swap-keep",
    prompt: {
      id: `Tulis semua output program, satu baris per console.log().`,
      en: `Write everything the program prints, one line per console.log().`,
    },
    ...varying(
      [3, 4, 11, 12],
      (int) => [int(1, 4) * 2 + 1, int(1, 4) * 2, int(5, 8) * 2 + 1, int(5, 8) * 2],
      ([p, q, r, s]) => {
        return {
          explanation: {
            id: `Karena ditukar, tidak ada nilai yang hilang atau jadi dobel. ${q} ditukar dengan ${p}, lalu ${s} ditukar dengan ${p} yang sekarang ada di index 1. Angka genap tetap berurutan ${q}, ${s}, tetapi urutan angka ganjil berubah menjadi ${r}, ${p}.`,
            en: `Because the values are swapped, none is lost or doubled. ${q} swaps with ${p}, then ${s} swaps with ${p}, which is now at index 1. The even numbers keep their order ${q}, ${s}, but the order of the odd numbers changes to ${r}, ${p}.`,
          },
          task: {
            type: "output",
            code: `const a = [${p}, ${q}, ${r}, ${s}];
let write = 0;
for (let read = 0; read < a.length; read++) {
  if (a[read] % 2 === 0) {
    const temp = a[write];
    a[write] = a[read];
    a[read] = temp;
    write++;
  }
}
console.log(a.join(","));`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "two-pointers-2-records",
    prompt: {
      id: `Tulis semua output program, satu baris per console.log().`,
      en: `Write everything the program prints, one line per console.log().`,
    },
    ...varying(
      [6, 1, 4, 9, 12],
      (int) => [int(6, 8), int(1, 2), int(3, 5), int(9, 11), int(12, 14)],
      ([p, l, m, q, s]) => {
        return {
          explanation: {
            id: `Elemen dibandingkan dengan nilai terakhir yang disimpan, yaitu a[write - 1], bukan dengan tetangga kirinya. ${m} lebih besar dari ${l}, tetapi tidak lebih besar dari ${p}, jadi dibuang. Yang disimpan ${p}, ${q}, ${s}, sehingga write = 3. Index 3 dan 4 tetap berisi nilai lama.`,
            en: `Each element is compared with the last kept value, a[write - 1], not with its left neighbor. ${m} is larger than ${l} but not larger than ${p}, so it is dropped. The kept values are ${p}, ${q}, ${s}, so write = 3. Indexes 3 and 4 still hold old values.`,
          },
          task: {
            type: "output",
            code: `const a = [${p}, ${l}, ${m}, ${q}, ${s}];
let write = 1;
for (let read = 1; read < a.length; read++) {
  if (a[read] > a[write - 1]) {
    a[write] = a[read];
    write++;
  }
}
console.log(write);
console.log(a.join(","));`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "two-pointers-2-two-copies",
    prompt: {
      id: `Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2].`,
      en: `Fill in the variables right after the given line has run. Write an array like [1, 2].`,
    },
    ...varying(
      [1, 3, 4],
      (int) => [int(1, 9), int(1, 5), int(1, 5)],
      ([p, gap, step]) => {
        const q = p + gap;
        const r = q + step;
        return {
          explanation: {
            id: `Sebuah nilai dibuang hanya kalau sama dengan elemen dua posisi sebelum write, artinya sudah ada dua salinan. Jadi ${p} ketiga dan ${r} ketiga tidak disimpan. ${q} dan dua ${r} pertama digeser ke depan, dan write berakhir di 5. Membandingkan dengan a[write - 1] akan membuang salinan kedua dari nilai yang datang sesudahnya.`,
            en: `A value is dropped only when it equals the element two places before write, which means two copies are already kept. So the third ${p} and the third ${r} are not kept. ${q} and the first two ${r} move forward, and write ends at 5. Comparing with a[write - 1] would drop the second copy of the values that come later.`,
          },
          task: {
            type: "trace",
            code: `const a = [${p}, ${p}, ${p}, ${q}, ${r}, ${r}, ${r}];
let write = 0;
for (let read = 0; read < a.length; read++) {
  if (write < 2 || a[read] !== a[write - 2]) {
    a[write] = a[read];
    write++;
  }
}
console.log(write);`,
            checkpoints: [
                { line: 6, visit: 3, variables: ["read", "write", "a"] },
                { line: 6, visit: 4, variables: ["read", "write", "a"] },
                { line: 6, visit: 5, variables: ["read", "write", "a"] },
              ],
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "two-pointers-2-subsequence",
    prompt: {
      id: `Program ini memeriksa apakah huruf word muncul di text dengan urutan yang sama, tidak harus bersebelahan. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.`,
      en: `This program checks whether the letters of word appear in text in the same order, not necessarily next to each other. Fill in the variables right after the given line has run.`,
    },
    ...varying(
      [0, 1],
      (int) => [int(0, 15), int(1, 5)],
      ([start, gap]) => {
        const [x, y, z, f] = [0, 1, 2, 3].map((k) => "abcdefghkmnprstu"[(start + k * gap) % 16]);
        return {
          explanation: {
            id: `j maju di setiap putaran, sedangkan i hanya maju saat huruf yang ditunggu muncul. ${y} di index 0 dilewati karena yang ditunggu masih ${x}. ${x} cocok di index 1 dan ${y} di index 4. ${z} hanya ada sebelum ${y} itu, jadi i berhenti di 2 dan hasilnya false. Semua huruf ada, tetapi urutannya salah.`,
            en: `j moves every turn, while i moves only when the letter it waits for appears. The ${y} at index 0 is skipped because i still waits for ${x}. ${x} matches at index 1 and ${y} at index 4. ${z} only appears before that ${y}, so i stops at 2 and the result is false. All letters are there, but in the wrong order.`,
          },
          task: {
            type: "trace",
            code: `const word = "${x}${y}${z}";
const text = "${y}${x}${f}${z}${y}${f}";
let i = 0;
for (let j = 0; j < text.length; j++) {
  if (i < word.length && text[j] === word[i]) {
    i++;
  }
}
console.log(i === word.length);`,
            checkpoints: [
                { line: 6, visit: 1, variables: ["i", "j"] },
                { line: 6, visit: 2, variables: ["i", "j"] },
                { line: 9, visit: 1, variables: ["i"] },
              ],
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "two-pointers-2-not-sorted",
    prompt: {
      id: `Pola membuang duplikat ini dirancang untuk array terurut, tetapi array di sini tidak terurut.`,
      en: `This pattern for removing duplicates is made for a sorted array, but the array here is not sorted.`,
    },
    code: `const a = [4, 4, 7, 4, 4];
let slow = 0;
for (let fast = 1; fast < a.length; fast++) {
  if (a[fast] !== a[slow]) {
    slow++;
    a[slow] = a[fast];
  }
}
console.log(slow + 1);`,
    choices: [
      {
        prompt: { id: `Output program`, en: `Program output` },
        options: [
          { id: `2`, en: `2` },
          { id: `3`, en: `3` },
          { id: `4`, en: `4` },
        ],
      },
      {
        prompt: { id: `Bagian hasil di depan array`, en: `The result part at the front of the array` },
        options: [
          { id: `[4, 7]`, en: `[4, 7]` },
          { id: `[4, 7, 4]`, en: `[4, 7, 4]` },
          { id: `[4, 4, 7]`, en: `[4, 4, 7]` },
        ],
      },
    ],
    explanation: {
      id: `Setiap elemen hanya dibandingkan dengan nilai terakhir yang disimpan. 4 kedua dan 4 terakhir dibuang karena sama dengan nilai itu. 4 di index 3 berbeda dari 7, jadi disimpan lagi. Hasilnya [4, 7, 4]. Pola ini hanya membuang nilai kembar yang bersebelahan.`,
      en: `Each element is only compared with the last kept value. The second 4 and the last 4 are dropped because they equal it. The 4 at index 3 differs from 7, so it is kept again. The result is [4, 7, 4]. The pattern only removes equal values that are next to each other.`,
    },
    task: { type: "choice", answers: [1, 1] },
  },
  {
    ...base,
    id: "two-pointers-2-write-first",
    prompt: {
      id: `Di program ini dua baris di dalam if tertukar: nilai ditulis sebelum slow maju.`,
      en: `In this program the two lines inside the if are swapped: the value is written before slow moves.`,
    },
    code: `const a = [1, 1, 2, 3];
let slow = 0;
for (let fast = 1; fast < a.length; fast++) {
  if (a[fast] !== a[slow]) {
    a[slow] = a[fast];
    slow++;
  }
}
console.log(slow + 1);`,
    choices: [
      {
        prompt: { id: `Tiga elemen pertama array setelah loop`, en: `The first three elements of the array after the loop` },
        options: [
          { id: `[1, 2, 3]`, en: `[1, 2, 3]` },
          { id: `[1, 1, 2]`, en: `[1, 1, 2]` },
          { id: `[2, 3, 2]`, en: `[2, 3, 2]` },
        ],
      },
      {
        prompt: { id: `Perbaikan yang benar`, en: `The correct fix` },
        options: [
          { id: `slow++ sebelum menulis`, en: `slow++ before writing` },
          { id: `fast mulai dari 0`, en: `fast starts at 0` },
          { id: `!== diganti ===`, en: `Change !== to ===` },
        ],
      },
    ],
    explanation: {
      id: `slow menunjuk nilai unik terakhir, jadi menulis di a[slow] menimpanya. Saat 2 ditemukan, 1 di index 0 hilang. Saat 3 ditemukan, 3 ditulis di index 1. Isinya menjadi [2, 3, 2, 3]. Majukan slow dulu, baru tulis.`,
      en: `slow points at the last unique value, so writing to a[slow] overwrites it. When 2 is found, the 1 at index 0 is lost. When 3 is found, 3 is written at index 1. The content becomes [2, 3, 2, 3]. Move slow first, then write.`,
    },
    task: { type: "choice", answers: [2, 0] },
  },
  {
    ...base,
    id: "two-pointers-2-common-values",
    prompt: {
      id: `a dan b terurut menaik. Tulis commonValues(a, b) yang mengembalikan array baru berisi nilai yang ada di keduanya, urut menaik. Setiap elemen hanya boleh dipasangkan sekali: [2, 2] dan [2, 2, 2] menghasilkan [2, 2]. Kalau tidak ada yang sama atau salah satunya kosong, hasilnya array kosong. Pakai satu pointer untuk tiap array.`,
      en: `a and b are sorted in ascending order. Write commonValues(a, b), which returns a new array with the values found in both, in ascending order. Each element may be matched only once: [2, 2] and [2, 2, 2] give [2, 2]. When nothing is shared or one of them is empty, the result is an empty array. Use one pointer for each array.`,
    },
    starter: `function commonValues(a: number[], b: number[]): number[] {
  return [];
}`,
    solution: `function commonValues(a: number[], b: number[]): number[] {
  const result: number[] = [];
  let i = 0;
  let j = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      result.push(a[i]);
      i++;
      j++;
    } else if (a[i] < b[j]) {
      i++;
    } else {
      j++;
    }
  }
  return result;
}`,
    explanation: {
      id: `Kedua pointer berjalan ke arah yang sama. Kalau kedua nilai sama, simpan lalu majukan keduanya. Kalau tidak, majukan pointer pada nilai yang lebih kecil, karena nilai itu tidak mungkin muncul lagi di sisa yang lain. Loop berhenti saat salah satu habis.`,
      en: `Both pointers walk in the same direction. When the two values are equal, keep one and move both. Otherwise move the pointer at the smaller value, because that value cannot appear in the rest of the other one. The loop stops when either one runs out.`,
    },
    task: {
      type: "code",
      tests: [
        { call: "commonValues([1, 3, 5, 7], [3, 4, 7])", expected: "[3, 7]" },
        { call: "commonValues([1, 2, 2, 3], [2, 2, 2])", expected: "[2, 2]" },
        { call: "commonValues([], [1, 2])", expected: "[]", hidden: true },
        { call: "commonValues([4, 5], [])", expected: "[]", hidden: true },
        { call: "commonValues([1, 2], [3, 4])", expected: "[]", hidden: true },
        { call: "commonValues([8, 9], [1, 9])", expected: "[9]", hidden: true },
        { call: "commonValues([-5, 0, 6], [-5, 6, 10])", expected: "[-5, 6]", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "two-pointers-2-remove-skips",
    prompt: {
      id: `removeMatching(a, target) harus membuang setiap elemen yang sama dengan target dari array a itu sendiri, dengan urutan sisanya tetap. Kalau tidak ada yang tersisa, hasilnya kosong. Kode ini melewatkan sebagian elemen. Perbaiki.`,
      en: `removeMatching(a, target) must remove every element equal to target from the array a itself, keeping the order of the rest. When nothing remains, the result is empty. This code misses some elements. Fix it.`,
    },
    starter: `function removeMatching(a: number[], target: number): void {
  for (let i = 0; i < a.length; i++) {
    if (a[i] === target) {
      a.splice(i, 1);
    }
  }
}`,
    solution: `function removeMatching(a: number[], target: number): void {
  let write = 0;
  for (let read = 0; read < a.length; read++) {
    if (a[read] !== target) {
      a[write] = a[read];
      write++;
    }
  }
  while (a.length > write) a.pop();
}`,
    explanation: {
      id: `Menghapus di tengah loop menggeser elemen berikutnya ke posisi yang baru saja diperiksa, lalu loop melewatinya. Dua nilai target yang bersebelahan tidak terbuang semua. Dengan pointer read dan write tidak ada elemen yang bergeser saat dibaca, dan sisanya dipotong sekali di akhir.`,
      en: `Deleting inside the loop shifts the next element into the position that was just checked, and then the loop skips it. Two target values next to each other are not both removed. With read and write pointers nothing shifts while being read, and the rest is cut off once at the end.`,
    },
    task: {
      type: "code",
      tests: [
        { call: "((a) => { removeMatching(a, 3); return a; })([1, 3, 3, 2])", expected: "[1, 2]" },
        { call: "((a) => { removeMatching(a, 4); return a; })([4, 1, 4])", expected: "[1]" },
        { call: "((a) => { removeMatching(a, 7); return a; })([7, 7, 7])", expected: "[]", hidden: true },
        { call: "((a) => { removeMatching(a, 1); return a; })([])", expected: "[]", hidden: true },
        { call: "((a) => { removeMatching(a, 9); return a; })([1, 2])", expected: "[1, 2]", hidden: true },
        { call: "((a) => { removeMatching(a, 5); return a; })([5, 5, 6, 5, 5])", expected: "[6]", hidden: true },
      ],
    },
  },
];
