import type { Question } from "../types";

const base = { version: 1, level: "linked-list-2" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};

const helpers = `type ListNode = { value: number; next: ListNode | null };

function fromArray(values: number[]): ListNode | null {
  let head: ListNode | null = null;
  for (let i = values.length - 1; i >= 0; i--) head = { value: values[i], next: head };
  return head;
}

function toArray(head: ListNode | null): number[] {
  const values: number[] = [];
  for (let node = head; node !== null; node = node.next) values.push(node.value);
  return values;
}
`;

export const linkedList2: Question[] = [
  {
    ...base,
    id: "linked-list-2-insert",
    prompt: predict,
    explanation: {
      id: "node.next lebih dulu menunjuk node 3, baru head.next menunjuk node. Urutannya menjadi 1, 2, 3. Node baru disisipkan di tengah, bukan di ujung.",
      en: "node.next first points to node 3, and then head.next points to node. The order becomes 1, 2, 3. The new node goes into the middle, not at the end.",
    },
    task: {
      type: "output",
      code: `const head = { value: 1, next: { value: 3, next: null } };
const node = { value: 2, next: null };
node.next = head.next;
head.next = node;
for (let n = head; n !== null; n = n.next) {
  console.log(n.value);
}`,
    },
  },
  {
    ...base,
    id: "linked-list-2-wrong-order",
    prompt: { id: "Apa yang terjadi saat program ini dijalankan?", en: "What happens when this program runs?" },
    code: `const head = { value: 1, next: { value: 3, next: null } };
const node = { value: 2, next: null };
head.next = node;
node.next = head.next;
for (let n = head; n !== null; n = n.next) {
  console.log(n.value);
}`,
    choices: [
      {
        prompt: { id: "Perilaku program", en: "Program behavior" },
        options: [
          { id: "Mencetak 1, 2, 3, lalu selesai", en: "Prints 1, 2, 3, then ends" },
          { id: "Mencetak 1, 2, lalu selesai", en: "Prints 1, 2, then ends" },
          { id: "Mencetak 1, lalu 2 terus-menerus", en: "Prints 1, then 2 forever" },
          { id: "Mencetak 1, 3, lalu selesai", en: "Prints 1, 3, then ends" },
        ],
      },
    ],
    explanation: {
      id: "Setelah head.next = node, head.next adalah node itu sendiri. Jadi node.next = head.next membuat node menunjuk dirinya sendiri. Sambungan ke node 3 sudah hilang, sehingga loop tidak pernah sampai ke null.",
      en: "After head.next = node, head.next is node itself. So node.next = head.next makes node point to itself. The link to node 3 is already lost, so the loop never reaches null.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "linked-list-2-trace-reverse",
    prompt: {
      id: "Program ini membalik list 1, 2, 3. front adalah value di depan bagian yang sudah dibalik, ahead adalah value node yang belum diproses (-1 jika sudah habis). Isi nilainya setelah baris yang diminta selesai dijalankan.",
      en: "This program reverses the list 1, 2, 3. front is the value at the front of the reversed part, ahead is the value of the next node to process (-1 when none is left). Fill them in right after the given line has run.",
    },
    explanation: {
      id: "Tiap putaran menyimpan next, membalik satu panah, lalu memajukan prev dan current. front bergerak 1, 2, 3, sedangkan ahead bergerak 2, 3, -1. Setelah loop, prev adalah head yang baru.",
      en: "Each turn saves next, turns one arrow around and then moves prev and current forward. front goes 1, 2, 3 and ahead goes 2, 3, -1. After the loop, prev is the new head.",
    },
    task: {
      type: "trace",
      code: `let current = { value: 1, next: { value: 2, next: { value: 3, next: null } } };
let prev = null;
let front = 0;
let ahead = 1;
while (current !== null) {
  const next = current.next;
  current.next = prev;
  prev = current;
  current = next;
  front = prev.value;
  ahead = current === null ? -1 : current.value;
}
console.log(prev.value, prev.next.value);`,
      checkpoints: [
        { line: 11, visit: 1, variables: ["front", "ahead"] },
        { line: 11, visit: 2, variables: ["front", "ahead"] },
        { line: 11, visit: 3, variables: ["front", "ahead"] },
      ],
    },
  },
  {
    ...base,
    id: "linked-list-2-remove",
    prompt: {
      id: "Lengkapi removeValue(head, target) agar menghapus node pertama yang value-nya sama dengan target, lalu mengembalikan head dari list hasilnya. Hanya satu node yang dihapus. Jika target tidak ada atau list kosong, list tidak berubah. fromArray dan toArray hanya untuk tes.",
      en: "Complete removeValue(head, target) so it removes the first node whose value equals target and returns the head of the resulting list. Remove only one node. If target is not found or the list is empty, the list stays the same. fromArray and toArray are only for the tests.",
    },
    starter: `${helpers}
function removeValue(head: ListNode | null, target: number): ListNode | null {
  return head;
}`,
    solution: `${helpers}
function removeValue(head: ListNode | null, target: number): ListNode | null {
  if (head === null) return null;
  if (head.value === target) return head.next;
  let prev = head;
  while (prev.next !== null) {
    if (prev.next.value === target) {
      prev.next = prev.next.next;
      break;
    }
    prev = prev.next;
  }
  return head;
}`,
    explanation: {
      id: "Menghapus head berbeda: tidak ada node sebelumnya, jadi kembalikan head.next. Untuk node lain, berhentilah satu langkah sebelumnya, lalu lompati node target dengan prev.next = prev.next.next.",
      en: "Removing the head is different: there is no node before it, so return head.next. For any other node, stop one step before it and skip the target with prev.next = prev.next.next.",
    },
    task: {
      type: "code",
      tests: [
        { call: "toArray(removeValue(fromArray([1, 2, 3]), 2))", expected: "[1, 3]" },
        { call: "toArray(removeValue(fromArray([1, 2, 3]), 1))", expected: "[2, 3]" },
        { call: "toArray(removeValue(fromArray([4, 5, 4]), 4))", expected: "[5, 4]", hidden: true },
        { call: "toArray(removeValue(fromArray([1, 2]), 9))", expected: "[1, 2]", hidden: true },
        { call: "toArray(removeValue(null, 1))", expected: "[]", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "linked-list-2-unlinked",
    prompt: predict,
    explanation: {
      id: "head = head.next membuang node 1 dari list. Lalu head.next = head.next.next melompati node 3, sehingga sisanya 2 dan 4. Node 1 masih dipegang old dan next-nya masih menunjuk node 2.",
      en: "head = head.next drops node 1 from the list. Then head.next = head.next.next skips node 3, which leaves 2 and 4. old still holds node 1, and its next still points to node 2.",
    },
    task: {
      type: "output",
      code: `const fourth = { value: 4, next: null };
let head = { value: 1, next: { value: 2, next: { value: 3, next: fourth } } };
const old = head;
head = head.next;
head.next = head.next.next;
for (let n = head; n !== null; n = n.next) {
  console.log(n.value);
}
console.log(old.next.value);`,
    },
  },
  {
    ...base,
    id: "linked-list-2-to-tail",
    prompt: {
      id: "Hitung hanya pemanggilan console.log() saat work(n) dipanggil sekali, dengan n ≥ 1. Berapa jumlahnya untuk n = 6, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "Count only the console.log() calls when work(n) is called once, with n ≥ 1. How many are there for n = 6, what is the formula, and how does it grow?",
    },
    explanation: {
      id: "Menyisipkan di depan mencetak sekali per node, jadi n kali. Berjalan ke node terakhir butuh n - 1 langkah. Totalnya 2n - 1, dan tumbuh linear.",
      en: "Inserting at the front prints once per node, so n times. Walking to the last node takes n - 1 steps. The total is 2n - 1, which grows linearly.",
    },
    task: {
      type: "complexity",
      code: `function work(n: number): void {
  let head = null;
  for (let i = 0; i < n; i++) {
    head = { value: i, next: head };
    console.log("insert", i);
  }
  let current = head;
  while (current.next !== null) {
    console.log("step");
    current = current.next;
  }
}`,
      call: "work(n)",
      n: 6,
      formula: "2n-1",
      growth: "linear",
    },
  },
];
