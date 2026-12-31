import type { Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "fast-slow-pointers-1" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};
const fillIn = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

const helpers = `type ListNode = { value: number; next: ListNode | null };

// back is the index the last node points to, or -1 for no cycle.
function makeList(values: number[], back: number = -1): ListNode | null {
  const nodes: ListNode[] = [];
  for (const value of values) nodes.push({ value, next: null });
  for (let i = 1; i < nodes.length; i++) nodes[i - 1].next = nodes[i];
  if (back >= 0) nodes[nodes.length - 1].next = nodes[back];
  return nodes.length > 0 ? nodes[0] : null;
}
`;

const range = "Array.from({ length: 5000 }, (_, i) => i)";

export const fastSlowPointers1: Question[] = [
  {
    ...base,
    id: "fast-slow-pointers-1-middle",
    prompt: predict,
    explanation: {
      id: "slow maju satu node dan fast maju dua node. Setelah putaran pertama slow di 20 dan fast di 30. Setelah putaran kedua slow di 30 dan fast di 50, lalu loop berhenti karena fast.next bernilai null.",
      en: "slow moves one node and fast moves two. After the first turn slow is at 20 and fast at 30. After the second turn slow is at 30 and fast at 50, and the loop stops because fast.next is null.",
    },
    task: {
      type: "output",
      code: `let head = null;
for (let v = 50; v >= 10; v -= 10) head = { value: v, next: head };
let slow = head;
let fast = head;
while (fast !== null && fast.next !== null) {
  slow = slow.next;
  fast = fast.next.next;
  console.log(slow.value, fast.value);
}`,
    },
  },
  {
    ...base,
    id: "fast-slow-pointers-1-meet",
    prompt: {
      id: "next[i] adalah posisi setelah posisi i. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "next[i] is the position that follows position i. Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "Jalurnya 0, 1, 2, 3, 4, lalu kembali ke 2. Pasangan (slow, fast) menjadi (1, 2), (2, 4), lalu (3, 3). Keduanya bertemu di dalam cycle, tetapi bukan di awal cycle.",
      en: "The path is 0, 1, 2, 3, 4 and then back to 2. The pair (slow, fast) becomes (1, 2), (2, 4) and then (3, 3). They meet inside the cycle, but not at its start.",
    },
    task: {
      type: "trace",
      code: `const next = [1, 2, 3, 4, 2];
let slow = 0;
let fast = 0;
do {
  slow = next[slow];
  fast = next[next[fast]];
} while (slow !== fast);
console.log(slow);`,
      checkpoints: [
        { line: 6, visit: 1, variables: ["slow", "fast"] },
        { line: 6, visit: 2, variables: ["slow", "fast"] },
        { line: 6, visit: 3, variables: ["slow", "fast"] },
      ],
    },
  },
  {
    ...base,
    id: "fast-slow-pointers-1-has-cycle",
    prompt: {
      id: "Lengkapi hasCycle(head) agar mengembalikan true jika mengikuti next dari head akhirnya kembali ke node yang sudah dikunjungi, dan false jika sampai ke null. List boleh kosong dan value boleh sama. Latih teknik fast dan slow. makeList hanya untuk tes.",
      en: "Complete hasCycle(head) so it returns true when following next from head eventually returns to a node already visited, and false when it reaches null. The list may be empty and values may repeat. Practice the fast and slow technique. makeList is only for the tests.",
    },
    starter: `${helpers}
function hasCycle(head: ListNode | null): boolean {

}`,
    solution: `${helpers}
function hasCycle(head: ListNode | null): boolean {
  let slow = head;
  let fast = head;
  while (fast !== null && fast.next !== null) {
    slow = slow!.next;
    fast = fast.next.next;
    if (slow === fast) return true;
  }
  return false;
}`,
    explanation: {
      id: "Tanpa cycle, fast sampai ke null. Dengan cycle, fast mendekati slow satu node per putaran sehingga keduanya pasti bertemu. Bandingkan node, bukan value, dan bandingkan setelah keduanya bergerak.",
      en: "Without a cycle, fast reaches null. With a cycle, fast closes in on slow by one node per turn, so they must meet. Compare nodes, not values, and compare after both have moved.",
    },
    task: {
      type: "code",
      tests: [
        { call: "hasCycle(makeList([1, 2, 3], 0))", expected: "true" },
        { call: "hasCycle(makeList([1, 2, 3]))", expected: "false" },
        { call: "hasCycle(null)", expected: "false", hidden: true },
        { call: "hasCycle(makeList([7], 0))", expected: "true", hidden: true },
        { call: "hasCycle(makeList([5, 5, 5, 5]))", expected: "false", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "fast-slow-pointers-1-even-middle",
    prompt: {
      id: "List berisi 1, 2, 3, 4, 5, 6 berurutan tanpa cycle. slow dan fast mulai di head. Apa value slow setelah loop ini selesai?",
      en: "The list holds 1, 2, 3, 4, 5, 6 in order, with no cycle. slow and fast start at head. What is the value of slow after this loop ends?",
    },
    code: `while (fast.next !== null && fast.next.next !== null) {
  slow = slow.next;
  fast = fast.next.next;
}`,
    choices: [
      {
        prompt: { id: "slow.value", en: "slow.value" },
        options: [
          { id: "2", en: "2" },
          { id: "3", en: "3" },
          { id: "4", en: "4" },
          { id: "5", en: "5" },
        ],
      },
    ],
    explanation: {
      id: "fast berpindah dari 1 ke 3 lalu 5. Di node 5, fast.next.next bernilai null sehingga loop berhenti dengan slow di 3, yaitu tengah pertama. Kondisi fast !== null && fast.next !== null akan memberi tengah kedua, yaitu 4.",
      en: "fast goes from 1 to 3 and then 5. At node 5, fast.next.next is null, so the loop stops with slow at 3, the first middle. The condition fast !== null && fast.next !== null would give the second middle, 4.",
    },
    task: { type: "choice", answers: [1] },
  },
  {
    ...base,
    id: "fast-slow-pointers-1-gap",
    prompt: predict,
    explanation: {
      id: "Sebelum loop kedua, lead sudah 2 langkah di depan. Lalu keduanya maju satu langkah sampai lead menjadi null. trail berhenti 2 node dari ujung, yaitu di 8.",
      en: "Before the second loop, lead is 2 steps ahead. Then both move one step until lead is null. trail stops 2 nodes from the end, at 8.",
    },
    task: {
      type: "output",
      code: `const values = [3, 6, 1, 8, 4];
let head = null;
for (let i = values.length - 1; i >= 0; i--) head = { value: values[i], next: head };
let lead = head;
let trail = head;
for (let i = 0; i < 2; i++) lead = lead.next;
console.log(lead.value);
while (lead !== null) {
  lead = lead.next;
  trail = trail.next;
}
console.log(trail.value);`,
    },
  },
  {
    ...base,
    id: "fast-slow-pointers-1-cycle-length",
    prompt: {
      id: "Lengkapi cycleLength(head) agar mengembalikan banyaknya node di dalam cycle, atau 0 jika tidak ada cycle. Value boleh sama. List bisa berisi 5000 node, jadi waktunya harus O(n). makeList hanya untuk tes.",
      en: "Complete cycleLength(head) so it returns the number of nodes inside the cycle, or 0 when there is no cycle. Values may repeat. The list can hold 5000 nodes, so the time must be O(n). makeList is only for the tests.",
    },
    starter: `${helpers}
function cycleLength(head: ListNode | null): number {

}`,
    solution: `${helpers}
function cycleLength(head: ListNode | null): number {
  let slow = head;
  let fast = head;
  while (fast !== null && fast.next !== null) {
    slow = slow!.next;
    fast = fast.next.next;
    if (slow === fast) {
      let length = 1;
      for (let node = slow!.next; node !== slow; node = node!.next) length++;
      return length;
    }
  }
  return 0;
}`,
    explanation: {
      id: "Setelah slow dan fast bertemu, node itu pasti berada di cycle. Berjalan dari sana sampai kembali lagi memberi panjangnya. Menyimpan node di array lalu memanggil includes butuh O(n²) dan terlalu lambat.",
      en: "Once slow and fast meet, that node is inside the cycle. Walking from there until you return gives the length. Keeping nodes in an array and calling includes takes O(n²) and is too slow.",
    },
    task: {
      type: "code",
      tests: [
        { call: "cycleLength(makeList([1, 2, 3, 4, 5], 2))", expected: "3" },
        { call: "cycleLength(makeList([1, 2, 3]))", expected: "0" },
        { call: "cycleLength(null)", expected: "0", hidden: true },
        { call: "cycleLength(makeList([9], 0))", expected: "1", hidden: true },
        { call: "cycleLength(makeList([2, 2, 2, 2], 0))", expected: "4", hidden: true },
        { call: `cycleLength(makeList(${range}, 10))`, expected: "4990", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "fast-slow-pointers-1-fast-end",
    prompt: predict,
    ...varying(
      [2, 3, 5],
      (int) => [int(1, 9), int(2, 9), int(0, 1) * 2 + 5],
      ([start, step, n]) => {
        const values = Array.from({ length: n + 1 }, (_, i) => start + i * step);
        const half = (n - 1) / 2;
        return {
          explanation: {
            id: `Pada list dengan panjang ganjil (${n} node), fast berhenti di node terakhir, ${values[n - 1]}, dan slow tepat di tengah, ${values[half]}. Pada panjang genap (${n + 1} node), fast melompat keluar list menjadi null, dan slow berada di tengah kedua, ${values[half + 1]}.`,
            en: `With an odd length (${n} nodes), fast stops on the last node, ${values[n - 1]}, and slow is exactly in the middle, ${values[half]}. With an even length (${n + 1} nodes), fast jumps off the list and becomes null, and slow is on the second middle, ${values[half + 1]}.`,
          },
          task: {
            type: "output",
            code: `function show(values: number[]): void {
  let head = null;
  for (let i = values.length - 1; i >= 0; i--) head = { value: values[i], next: head };
  let slow = head;
  let fast = head;
  while (fast !== null && fast.next !== null) {
    slow = slow.next;
    fast = fast.next.next;
  }
  if (fast === null) console.log(slow.value, "null");
  else console.log(slow.value, fast.value);
}
show([${values.slice(0, n).join(", ")}]);
show([${values.join(", ")}]);`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "fast-slow-pointers-1-delete-middle",
    prompt: predict,
    ...varying(
      [2, 3],
      (int) => [int(1, 9), int(1, 9)],
      ([s, d]) => {
        const values = [3, 0, 5, 1, 4, 2].map((k) => s + k * d);
        return {
          explanation: {
            id: `prev selalu berada satu node di belakang slow. Loop berhenti dengan slow di node keempat, ${values[3]}, yaitu tengah kedua dari 6 node. prev.next = slow.next melewati node itu, jadi ${values[3]} tidak dicetak.`,
            en: `prev always stays one node behind slow. The loop stops with slow on the fourth node, ${values[3]}, the second middle of 6 nodes. prev.next = slow.next skips that node, so ${values[3]} is not printed.`,
          },
          task: {
            type: "output",
            code: `const values = [${values.join(", ")}];
let head = null;
for (let i = values.length - 1; i >= 0; i--) head = { value: values[i], next: head };
let prev = null;
let slow = head;
let fast = head;
while (fast !== null && fast.next !== null) {
  prev = slow;
  slow = slow.next;
  fast = fast.next.next;
}
prev.next = slow.next;
for (let node = head; node !== null; node = node.next) console.log(node.value);`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "fast-slow-pointers-1-three-steps",
    prompt: predict,
    ...varying(
      [4, 3, 9],
      (int) => [int(1, 9), int(2, 5), int(7, 12)],
      ([start, step, n]) => {
        const values = Array.from({ length: n }, (_, i) => start + i * step);
        const turns = Math.floor(n / 3);
        return {
          explanation: {
            id: `Di sini fast maju tiga node setiap slow maju satu, jadi slow berhenti di sekitar sepertiga list, bukan di tengah. Loop berjalan ${turns} kali, dan slow berada di index ${turns}, yaitu ${values[turns]}.`,
            en: `Here fast moves three nodes each time slow moves one, so slow stops about a third of the way, not in the middle. The loop runs ${turns} times, and slow is at index ${turns}, which holds ${values[turns]}.`,
          },
          task: {
            type: "output",
            code: `const values = [${values.join(", ")}];
let head = null;
for (let i = values.length - 1; i >= 0; i--) head = { value: values[i], next: head };
let slow = head;
let fast = head;
while (fast !== null && fast.next !== null && fast.next.next !== null) {
  slow = slow.next;
  fast = fast.next.next.next;
}
console.log(slow.value);`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "fast-slow-pointers-1-cycle-start",
    prompt: {
      id: "next[i] adalah posisi setelah posisi i. Setelah slow dan fast bertemu, penunjuk a mulai dari 0 dan b dari titik temu, lalu keduanya maju SATU langkah sampai bertemu. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "next[i] is the position that follows position i. After slow and fast meet, pointer a starts at 0 and b at the meeting point, then both move ONE step until they meet. Fill in the variables right after the given line has run.",
    },
    ...varying(
      [3, 2],
      (int) => [int(3, 6), int(1, 6)],
      ([tail, extra]) => {
        const size = tail + extra;
        const next = Array.from({ length: tail + size }, (_, i) => (i + 1 < tail + size ? i + 1 : tail));
        const code = `const next = [${next.join(", ")}];
let slow = 0;
let fast = 0;
do {
  slow = next[slow];
  fast = next[next[fast]];
} while (slow !== fast);
let a = 0;
let b = slow;
while (a !== b) {
  a = next[a];
  b = next[b];
}
console.log(a);`;
        const line = code.split("\n").indexOf("  b = next[b];") + 1;
        return {
          explanation: {
            id: `slow dan fast bertemu di posisi ${size}, masih di tengah cycle. Dari sana, b dan a yang sama-sama maju satu langkah bertemu di posisi ${tail}, yaitu awal cycle. Ini berlaku untuk bentuk list apa pun yang punya cycle.`,
            en: `slow and fast meet at position ${size}, somewhere inside the cycle. From there, b and a, both moving one step, meet at position ${tail}, the start of the cycle. This works for any list shape that has a cycle.`,
          },
          task: {
            type: "trace",
            code,
            checkpoints: [
              { line, visit: 1, variables: ["a", "b"] },
              { line, visit: 2, variables: ["a", "b"] },
              { line, visit: 3, variables: ["a", "b"] },
            ],
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "fast-slow-pointers-1-first-half-sum",
    prompt: fillIn,
    ...varying(
      [4, 7, 2, 9, 5, 1, 8],
      (int) => Array.from({ length: 7 }, () => int(1, 9)),
      (values) => {
        const code = `const values = [${values.join(", ")}];
let head = null;
for (let i = values.length - 1; i >= 0; i--) head = { value: values[i], next: head };
let slow = head;
let fast = head;
let sum = 0;
while (fast !== null && fast.next !== null) {
  const v = slow.value;
  sum += v;
  slow = slow.next;
  fast = fast.next.next;
}
console.log(sum);`;
        const line = code.split("\n").indexOf("  sum += v;") + 1;
        return {
          explanation: {
            id: `slow dibaca sebelum maju, jadi sum mengumpulkan node di depan tengah. Loop berjalan 3 kali untuk 7 node, sehingga hasil akhirnya ${values[0] + values[1] + values[2]}. Node tengah, ${values[3]}, tidak ikut dijumlahkan.`,
            en: `slow is read before it moves, so sum collects the nodes before the middle. The loop runs 3 times for 7 nodes, so the final result is ${values[0] + values[1] + values[2]}. The middle node, ${values[3]}, is not added.`,
          },
          task: {
            type: "trace",
            code,
            checkpoints: [
              { line, visit: 1, variables: ["v", "sum"] },
              { line, visit: 2, variables: ["v", "sum"] },
              { line, visit: 3, variables: ["v", "sum"] },
            ],
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "fast-slow-pointers-1-two-bugs",
    prompt: {
      id: "Dua fungsi deteksi cycle di bawah ini salah. slow dan fast mulai di head.",
      en: "Both cycle detection functions below are wrong. slow and fast start at head.",
    },
    code: `type ListNode = { value: number; next: ListNode | null };

function checkA(head: ListNode | null): boolean {
  let slow = head;
  let fast = head;
  while (fast !== null && fast.next !== null) {
    slow = slow!.next;
    fast = fast.next.next;
    if (fast !== null && slow!.value === fast.value) return true;
  }
  return false;
}

function checkB(head: ListNode | null): boolean {
  let slow = head;
  let fast = head;
  while (fast !== null && fast.next !== null) {
    if (slow === fast) return true;
    slow = slow!.next;
    fast = fast.next.next;
  }
  return false;
}`,
    choices: [
      {
        prompt: { id: "Hasil checkA untuk list 3, 8, 3, 8, 3 tanpa cycle", en: "Result of checkA for the list 3, 8, 3, 8, 3 with no cycle" },
        options: [
          { id: "false", en: "false" },
          { id: "true", en: "true" },
          { id: "Loop tidak pernah berhenti", en: "The loop never ends" },
        ],
      },
      {
        prompt: { id: "List mana yang membuat checkB mengembalikan true?", en: "For which lists does checkB return true?" },
        options: [
          { id: "Semua list dengan minimal 2 node", en: "Every list with at least 2 nodes" },
          { id: "Hanya list yang punya cycle", en: "Only lists with a cycle" },
          { id: "Hanya list dengan panjang genap", en: "Only lists of even length" },
          { id: "Tidak ada list", en: "No list" },
        ],
      },
    ],
    explanation: {
      id: "checkA membandingkan value, jadi dua node berbeda yang sama-sama berisi 3 dianggap bertemu pada putaran kedua. checkB membandingkan sebelum bergerak, padahal keduanya mulai di node yang sama, jadi langsung true begitu loop dimasuki.",
      en: "checkA compares values, so two different nodes that both hold 3 count as a meeting in the second turn. checkB compares before moving, but both start on the same node, so it returns true as soon as the loop is entered.",
    },
    task: { type: "choice", answers: [1, 0] },
  },
  {
    ...base,
    id: "fast-slow-pointers-1-turns",
    prompt: {
      id: "slow maju 1 node dan fast maju 2 node per putaran.",
      en: "slow moves 1 node and fast moves 2 nodes per turn.",
    },
    choices: [
      {
        prompt: { id: "Keduanya sudah di dalam cycle berisi 9 node. Dengan mengikuti next, fast perlu 4 langkah untuk sampai ke node slow. Berapa putaran lagi sampai bertemu?", en: "Both are inside a cycle of 9 nodes. Following next, fast is 4 steps behind the node of slow. How many more turns until they meet?" },
        options: [
          { id: "2", en: "2" },
          { id: "4", en: "4" },
          { id: "5", en: "5" },
          { id: "9", en: "9" },
        ],
      },
      {
        prompt: { id: "List tanpa cycle berisi 11 node. Berapa kali loop pencari tengah berjalan?", en: "A list with no cycle has 11 nodes. How many times does the middle finding loop run?" },
        options: [
          { id: "5", en: "5" },
          { id: "6", en: "6" },
          { id: "10", en: "10" },
          { id: "11", en: "11" },
        ],
      },
    ],
    explanation: {
      id: "Setiap putaran, fast mendekat tepat 1 langkah (maju 2, sementara slow maju 1), jadi jarak 4 habis dalam 4 putaran. Pada 11 node, fast berada di index 0, 2, 4, 6, 8, 10, yaitu 5 kali melompat.",
      en: "Each turn fast gains exactly 1 step (it moves 2 while slow moves 1), so a gap of 4 is gone in 4 turns. With 11 nodes, fast is at index 0, 2, 4, 6, 8, 10, which is 5 jumps.",
    },
    task: { type: "choice", answers: [1, 0] },
  },
  {
    ...base,
    id: "fast-slow-pointers-1-happy",
    prompt: {
      id: "Ganti sebuah angka dengan jumlah kuadrat digitnya, berulang-ulang (19 menjadi 82, lalu 68, 100, 1). Angka disebut happy jika akhirnya mencapai 1. Kalau tidak, deretnya berputar terus dalam sebuah cycle. Tulis isHappy(n) untuk n >= 1. squareSum sudah disediakan. Latih teknik fast dan slow pada deret angka ini.",
      en: "Replace a number with the sum of the squares of its digits, again and again (19 becomes 82, then 68, 100, 1). A number is happy when this reaches 1. Otherwise the sequence goes around a cycle forever. Write isHappy(n) for n >= 1. squareSum is given. Practice the fast and slow technique on this sequence.",
    },
    starter: `function squareSum(x: number): number {
  let total = 0;
  while (x > 0) {
    total += (x % 10) * (x % 10);
    x = Math.floor(x / 10);
  }
  return total;
}

function isHappy(n: number): boolean {
  return false;
}`,
    solution: `function squareSum(x: number): number {
  let total = 0;
  while (x > 0) {
    total += (x % 10) * (x % 10);
    x = Math.floor(x / 10);
  }
  return total;
}

function isHappy(n: number): boolean {
  let slow = n;
  let fast = squareSum(n);
  while (fast !== 1 && slow !== fast) {
    slow = squareSum(slow);
    fast = squareSum(squareSum(fast));
  }
  return fast === 1;
}`,
    explanation: {
      id: "Deret angka ini seperti linked list: squareSum berperan sebagai next. Kalau fast sampai ke 1, angkanya happy. Kalau slow bertemu fast sebelum itu, deretnya terjebak di cycle.",
      en: "This sequence is like a linked list: squareSum plays the part of next. When fast reaches 1 the number is happy. When slow meets fast before that, the sequence is stuck in a cycle.",
    },
    task: {
      type: "code",
      tests: [
        { call: "isHappy(19)", expected: "true" },
        { call: "isHappy(2)", expected: "false" },
        { call: "isHappy(1)", expected: "true", hidden: true },
        { call: "isHappy(7)", expected: "true", hidden: true },
        { call: "isHappy(4)", expected: "false", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "fast-slow-pointers-1-fix-middle",
    prompt: {
      id: "middleValue(head) harus mengembalikan value node tengah (tengah kedua jika panjangnya genap), atau -1 jika list kosong. List tidak punya cycle. Kode ini berhenti dengan error pada sebagian list. Perbaiki. makeList hanya untuk tes.",
      en: "middleValue(head) must return the value of the middle node (the second middle for an even length), or -1 when the list is empty. The list has no cycle. This code stops with an error on some lists. Fix it. makeList is only for the tests.",
    },
    starter: `${helpers}
function middleValue(head: ListNode | null): number {
  let slow = head;
  let fast = head;
  while (fast!.next !== null) {
    slow = slow!.next;
    fast = fast!.next!.next;
  }
  return slow!.value;
}`,
    solution: `${helpers}
function middleValue(head: ListNode | null): number {
  if (head === null) return -1;
  let slow: ListNode | null = head;
  let fast: ListNode | null = head;
  while (fast !== null && fast.next !== null) {
    slow = slow!.next;
    fast = fast.next.next;
  }
  return slow!.value;
}`,
    explanation: {
      id: "Pada panjang genap, fast menjadi null, lalu fast.next membaca null dan error. Periksa fast !== null dulu, baru fast.next. List kosong tidak punya node, jadi ditangani sebelum loop.",
      en: "With an even length fast becomes null, and then fast.next reads from null and fails. Check fast !== null first, then fast.next. An empty list has no node, so it is handled before the loop.",
    },
    task: {
      type: "code",
      tests: [
        { call: "middleValue(makeList([1, 2, 3]))", expected: "2" },
        { call: "middleValue(makeList([1, 2, 3, 4]))", expected: "3" },
        { call: "middleValue(null)", expected: "-1", hidden: true },
        { call: "middleValue(makeList([7]))", expected: "7", hidden: true },
        { call: "middleValue(makeList([4, 9]))", expected: "9", hidden: true },
      ],
    },
  },
];
