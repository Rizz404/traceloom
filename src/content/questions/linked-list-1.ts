import type { Question } from "../types";

const base = { version: 1, level: "linked-list-1" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};

export const linkedList1: Question[] = [
  {
    ...base,
    id: "linked-list-1-walk",
    prompt: predict,
    explanation: {
      id: "current mulai di head, lalu pindah mengikuti next, bukan mengikuti urutan pembuatan node. Jadi outputnya 4, 9, 6. Loop berhenti saat current bernilai null, sehingga log terakhir mencetak null.",
      en: "current starts at head and then follows next, not the order in which the nodes were created. So the output is 4, 9, 6. The loop stops when current is null, so the last log prints null.",
    },
    task: {
      type: "output",
      code: `const last = { value: 6, next: null };
const head = { value: 4, next: { value: 9, next: last } };
let current = head;
while (current !== null) {
  console.log(current.value);
  current = current.next;
}
console.log(current);`,
    },
  },
  {
    ...base,
    id: "linked-list-1-same-node",
    prompt: { id: "Apa yang dicetak program ini?", en: "What does this program print?" },
    code: `const second = { value: 2, next: null };
const head = { value: 1, next: second };
const other = head.next;
other.value = 7;
console.log(second.value, head.next.value);`,
    choices: [
      {
        prompt: { id: "Output", en: "Output" },
        options: [
          { id: "2 2", en: "2 2" },
          { id: "2 7", en: "2 7" },
          { id: "7 7", en: "7 7" },
          { id: "7 2", en: "7 2" },
        ],
      },
    ],
    explanation: {
      id: "second, head.next, dan other menunjuk ke satu node yang sama. Mengubah value lewat other terlihat dari semua jalan menuju node itu. Menganggap other sebagai salinan adalah kesalahan yang umum.",
      en: "second, head.next and other all refer to one and the same node. A change of value through other is visible through every path to that node. Treating other as a copy is the common mistake.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "linked-list-1-trace-sum",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "Setiap putaran menambahkan value node saat ini, lalu pindah ke node berikutnya. Setelah node terakhir, current.next bernilai null, jadi current menjadi null dan sum tetap 15.",
      en: "Each turn adds the value of the current node and then moves to the next one. After the last node, current.next is null, so current becomes null and sum stays at 15.",
    },
    task: {
      type: "trace",
      code: `const third = { value: 8, next: null };
const second = { value: 5, next: third };
let current = { value: 2, next: second };
let sum = 0;
while (current !== null) {
  sum += current.value;
  current = current.next;
}
console.log(sum);`,
      checkpoints: [
        { line: 6, visit: 1, variables: ["sum"] },
        { line: 6, visit: 2, variables: ["sum"] },
        { line: 7, visit: 3, variables: ["current", "sum"] },
      ],
    },
  },
  {
    ...base,
    id: "linked-list-1-value-at",
    prompt: {
      id: "Lengkapi valueAt(head, index) agar mengembalikan value node ke-index, dihitung dari 0. index adalah bilangan bulat ≥ 0. Jika list tidak sepanjang itu atau kosong (head bernilai null), kembalikan undefined. fromArray hanya membantu membuat list untuk tes.",
      en: "Complete valueAt(head, index) so it returns the value of the node at position index, counted from 0. index is a whole number ≥ 0. Return undefined when the list is not that long or is empty (head is null). fromArray only helps to build lists for the tests.",
    },
    starter: `type ListNode = { value: number; next: ListNode | null };

function fromArray(values: number[]): ListNode | null {
  let head: ListNode | null = null;
  for (let i = values.length - 1; i >= 0; i--) head = { value: values[i], next: head };
  return head;
}

function valueAt(head: ListNode | null, index: number): number | undefined {

}`,
    solution: `type ListNode = { value: number; next: ListNode | null };

function fromArray(values: number[]): ListNode | null {
  let head: ListNode | null = null;
  for (let i = values.length - 1; i >= 0; i--) head = { value: values[i], next: head };
  return head;
}

function valueAt(head: ListNode | null, index: number): number | undefined {
  let current = head;
  for (let i = 0; i < index && current !== null; i++) current = current.next;
  return current === null ? undefined : current.value;
}`,
    explanation: {
      id: "Linked list tidak punya akses lewat indeks, jadi kamu harus melangkah index kali dari head. Periksa null sebelum membaca next atau value, karena index bisa melewati ujung list.",
      en: "A linked list has no access by index, so you have to take index steps from head. Check for null before reading next or value, because index can pass the end of the list.",
    },
    task: {
      type: "code",
      tests: [
        { call: "valueAt(fromArray([4, 7, 9]), 1)", expected: "7" },
        { call: "valueAt(fromArray([4, 7, 9]), 0)", expected: "4" },
        { call: "valueAt(fromArray([4, 7, 9]), 3)", expected: "undefined", hidden: true },
        { call: "valueAt(null, 0)", expected: "undefined", hidden: true },
        { call: "valueAt(fromArray([5, 0]), 1)", expected: "0", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "linked-list-1-lost-head",
    prompt: predict,
    explanation: {
      id: "Loop memindahkan head sampai node terakhir, yaitu 30. first masih menunjuk node pertama, jadi list masih bisa dijangkau lewat first. Tanpa first, node 10 dan 20 tidak bisa dicapai lagi dari head.",
      en: "The loop moves head to the last node, which is 30. first still refers to the first node, so the list can still be reached through first. Without first, nodes 10 and 20 could no longer be reached from head.",
    },
    task: {
      type: "output",
      code: `const c = { value: 30, next: null };
const b = { value: 20, next: c };
let head = { value: 10, next: b };
const first = head;
while (head.next !== null) {
  head = head.next;
}
console.log(head.value);
console.log(first.value);
console.log(first.next.value);`,
    },
  },
  {
    ...base,
    id: "linked-list-1-variable-null",
    prompt: { id: "Apa yang dicetak program ini?", en: "What does this program print?" },
    code: `const c = { value: 3, next: null };
const b = { value: 2, next: c };
const head = { value: 1, next: b };
let pointer = head.next;
pointer = null;
let count = 0;
for (let node = head; node !== null; node = node.next) {
  count++;
}
console.log(count);`,
    choices: [
      {
        prompt: { id: "Output", en: "Output" },
        options: [
          { id: "0", en: "0" },
          { id: "1", en: "1" },
          { id: "2", en: "2" },
          { id: "3", en: "3" },
        ],
      },
    ],
    explanation: {
      id: "pointer = null hanya mengganti isi variabel pointer. head.next tidak diubah, jadi list tetap punya tiga node. Untuk memutus list, kamu harus menulis head.next = null.",
      en: "pointer = null only changes what the variable pointer holds. head.next is not touched, so the list still has three nodes. To cut the list you would have to write head.next = null.",
    },
    task: { type: "choice", answers: [3] },
  },
];
