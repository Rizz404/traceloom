import type { Question } from "../types";

const base = { version: 1, level: "fast-slow-pointers-1" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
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
];
