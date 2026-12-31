import type { Question } from "../types";
import { varying } from "../vary";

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
  {
    ...base,
    id: "linked-list-2-append-tail",
    prompt: predict,
    ...varying(
      [2, 5, 8],
      (int) => [int(1, 3), int(4, 6), int(7, 9)],
      ([x, y, z]) => ({
        explanation: {
          id: `Loop memeriksa last.next, jadi ia berhenti di node terakhir, yaitu ${y}, bukan di null. Node baru disambung ke next milik node itu, sehingga list menjadi ${x}, ${y}, ${z}.`,
          en: `The loop checks last.next, so it stops on the last node, ${y}, not on null. The new node is linked to the next of that node, so the list becomes ${x}, ${y}, ${z}.`,
        },
        task: {
          type: "output",
          code: `const head = { value: ${x}, next: { value: ${y}, next: null } };
let last = head;
while (last.next !== null) {
  last = last.next;
}
last.next = { value: ${z}, next: null };
for (let n = head; n !== null; n = n.next) {
  console.log(n.value);
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "linked-list-2-delete-tail",
    prompt: predict,
    ...varying(
      [3, 6, 7, 10],
      (int) => [int(1, 3), int(4, 6), int(7, 9), int(10, 12)],
      ([a, b, c, d]) => ({
        explanation: {
          id: `prev.next.next bernilai null saat prev berada di node sebelum node terakhir, yaitu ${c}. Menulis prev.next = null melepas ${d}. Yang tercetak adalah ${a}, ${b}, ${c}, lalu tail ${c}.`,
          en: `prev.next.next is null when prev is on the node before the last one, ${c}. Writing prev.next = null removes ${d}. The program prints ${a}, ${b}, ${c}, then tail ${c}.`,
        },
        task: {
          type: "output",
          code: `const head = { value: ${a}, next: { value: ${b}, next: { value: ${c}, next: { value: ${d}, next: null } } } };
let prev = head;
while (prev.next.next !== null) {
  prev = prev.next;
}
prev.next = null;
for (let n = head; n !== null; n = n.next) {
  console.log(n.value);
}
console.log("tail", prev.value);`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "linked-list-2-swap-front",
    prompt: predict,
    ...varying(
      [1, 4, 9],
      (int) => [int(1, 3), int(4, 6), int(7, 9)],
      ([a, b, c]) => ({
        explanation: {
          id: `Node pertama dibuat menunjuk node ketiga, node kedua dibuat menunjuk node pertama, lalu head pindah ke node kedua. Dua node terdepan bertukar tempat: ${b}, ${a}, ${c}.`,
          en: `The first node is made to point to the third, the second is made to point to the first, and then head moves to the second node. The two front nodes swap places: ${b}, ${a}, ${c}.`,
        },
        task: {
          type: "output",
          code: `let head = { value: ${a}, next: { value: ${b}, next: { value: ${c}, next: null } } };
const second = head.next;
head.next = second.next;
second.next = head;
head = second;
for (let n = head; n !== null; n = n.next) {
  console.log(n.value);
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "linked-list-2-trace-sorted-insert",
    prompt: {
      id: "Program ini menyisipkan x ke list yang terurut. at adalah value node prev, after adalah value node tepat setelah node baru. Isi nilainya setelah baris yang diminta selesai dijalankan.",
      en: "This program inserts x into a sorted list. at is the value of the node prev, after is the value of the node right after the new one. Fill them in right after the given line has run.",
    },
    ...varying(
      [1, 3, 5, 10, 8],
      (int) => [int(1, 2), int(3, 4), int(5, 6), int(10, 11), int(7, 9)],
      ([a, b, c, d, x]) => ({
        explanation: {
          id: `Loop maju selama value node berikutnya masih lebih kecil dari ${x}. prev pindah ke ${b}, lalu ke ${c}, dan berhenti karena ${d} tidak lebih kecil. Node baru disisipkan di antara ${c} dan ${d}, jadi after bernilai ${d}.`,
          en: `The loop moves on while the next value is still smaller than ${x}. prev goes to ${b}, then to ${c}, and stops because ${d} is not smaller. The new node goes between ${c} and ${d}, so after is ${d}.`,
        },
        task: {
          type: "trace",
          code: `const head = { value: ${a}, next: { value: ${b}, next: { value: ${c}, next: { value: ${d}, next: null } } } };
const x = ${x};
let prev = head;
let at = prev.value;
while (prev.next !== null && prev.next.value < x) {
  prev = prev.next;
  at = prev.value;
}
const added = { value: x, next: prev.next };
prev.next = added;
const after = added.next.value;
console.log(at, x, after);`,
          checkpoints: [
            { line: 7, visit: 1, variables: ["at"] },
            { line: 7, visit: 2, variables: ["at"] },
            { line: 11, visit: 1, variables: ["at", "after"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "linked-list-2-trace-remove-all",
    prompt: {
      id: "Program ini menghapus semua node bernilai target setelah head. removed menghitung node yang dihapus, at adalah value node prev. Isi nilainya setelah baris yang diminta selesai dijalankan.",
      en: "This program deletes every node with the value target after the head. removed counts the deleted nodes, at is the value of the node prev. Fill them in right after the given line has run.",
    },
    ...varying(
      [2, 5, 8],
      (int) => [int(1, 3), int(4, 6), int(7, 9)],
      ([h, t, k]) => ({
        explanation: {
          id: `Setelah menghapus, prev tidak maju, karena prev.next sekarang node lain yang belum diperiksa. Itu sebabnya dua ${t} yang berurutan sama-sama terhapus: at tetap ${h} selama dua putaran, baru menjadi ${k}.`,
          en: `After a deletion prev does not move, because prev.next is now another node that is not checked yet. That is why both ${t} nodes in a row are deleted: at stays ${h} for two turns and only then becomes ${k}.`,
        },
        task: {
          type: "trace",
          code: `const head = { value: ${h}, next: { value: ${t}, next: { value: ${t}, next: { value: ${k}, next: null } } } };
const target = ${t};
let prev = head;
let removed = 0;
let at = prev.value;
while (prev.next !== null) {
  if (prev.next.value === target) {
    prev.next = prev.next.next;
    removed++;
  } else {
    prev = prev.next;
  }
  at = prev.value;
}
console.log(removed, at);`,
          checkpoints: [
            { line: 13, visit: 1, variables: ["removed", "at"] },
            { line: 13, visit: 2, variables: ["removed", "at"] },
            { line: 13, visit: 3, variables: ["removed", "at"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "linked-list-2-save-too-late",
    prompt: {
      id: "Pembalikan list ini menyimpan next terlambat. Apa yang dicetak?",
      en: "This list reversal saves next too late. What does it print?",
    },
    code: `let current = { value: 1, next: { value: 2, next: { value: 3, next: null } } };
let prev = null;
while (current !== null) {
  current.next = prev;
  const next = current.next;
  prev = current;
  current = next;
}
for (let n = prev; n !== null; n = n.next) {
  console.log(n.value);
}`,
    choices: [
      {
        prompt: { id: "Output, satu nilai per baris", en: "Output, one value per line" },
        options: [
          { id: "3, 2, 1", en: "3, 2, 1" },
          { id: "1", en: "1" },
          { id: "1, 2, 3", en: "1, 2, 3" },
          { id: "3", en: "3" },
        ],
      },
    ],
    explanation: {
      id: "current.next sudah diganti dengan prev sebelum disimpan, jadi next berisi prev, yaitu null pada putaran pertama. Loop berhenti setelah satu putaran, dan prev hanya berisi node 1.",
      en: "current.next is already replaced by prev before it is saved, so next holds prev, which is null on the first turn. The loop stops after one turn and prev holds only node 1.",
    },
    task: { type: "choice", answers: [1] },
  },
  {
    ...base,
    id: "linked-list-2-cost",
    prompt: {
      id: "Sebuah linked list berisi n node. Kamu punya head, dan prev yang menunjuk sebuah node di tengah. Tidak ada referensi ke node terakhir. Pilih biaya waktu tiap operasi.",
      en: "A linked list has n nodes. You have head, and prev which refers to a node in the middle. There is no reference to the last node. Pick the time cost of each operation.",
    },
    choices: [
      {
        prompt: { id: "Menghapus node setelah prev", en: "Deleting the node after prev" },
        options: [
          { id: "O(1)", en: "O(1)" },
          { id: "O(n)", en: "O(n)" },
          { id: "O(n²)", en: "O(n²)" },
        ],
      },
      {
        prompt: { id: "Menambah node di ujung list", en: "Adding a node at the end of the list" },
        options: [
          { id: "O(1)", en: "O(1)" },
          { id: "O(n)", en: "O(n)" },
          { id: "O(n²)", en: "O(n²)" },
        ],
      },
    ],
    explanation: {
      id: "Menghapus setelah prev hanya menulis satu next, berapa pun panjang list. Menambah di ujung juga satu penulisan, tetapi node terakhir harus dicari dulu dengan berjalan dari head, sehingga O(n).",
      en: "Deleting after prev writes a single next, however long the list is. Adding at the end is also one write, but the last node must first be found by walking from head, so it is O(n).",
    },
    task: { type: "choice", answers: [0, 1] },
  },
  {
    ...base,
    id: "linked-list-2-dedupe",
    prompt: {
      id: "Lengkapi removeDuplicates(head). List sudah terurut naik. Sisakan satu node untuk tiap nilai dan kembalikan head. List kosong tetap kosong. fromArray dan toArray hanya untuk tes.",
      en: "Complete removeDuplicates(head). The list is sorted in ascending order. Keep one node for each value and return the head. An empty list stays empty. fromArray and toArray are only for the tests.",
    },
    starter: `${helpers}
function removeDuplicates(head: ListNode | null): ListNode | null {
  return head;
}`,
    solution: `${helpers}
function removeDuplicates(head: ListNode | null): ListNode | null {
  let current = head;
  while (current !== null && current.next !== null) {
    if (current.next.value === current.value) current.next = current.next.next;
    else current = current.next;
  }
  return head;
}`,
    explanation: {
      id: "Karena terurut, nilai yang sama selalu bersebelahan. Jika node berikutnya sama, lompati, dan jangan maju dulu karena bisa masih ada yang sama. Jika berbeda, baru maju.",
      en: "Because the list is sorted, equal values are always neighbors. If the next node is equal, skip it and do not move yet, because more copies may follow. Move only when it differs.",
    },
    task: {
      type: "code",
      tests: [
        { call: "toArray(removeDuplicates(fromArray([1, 1, 2])))", expected: "[1, 2]" },
        { call: "toArray(removeDuplicates(fromArray([1, 2, 3])))", expected: "[1, 2, 3]" },
        { call: "toArray(removeDuplicates(null))", expected: "[]", hidden: true },
        { call: "toArray(removeDuplicates(fromArray([5, 5, 5, 5])))", expected: "[5]", hidden: true },
        { call: "toArray(removeDuplicates(fromArray([1, 2, 2, 3, 3])))", expected: "[1, 2, 3]", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "linked-list-2-insert-at-bug",
    prompt: {
      id: "insertAt(head, index, value) seharusnya menyisipkan node baru sehingga berada di posisi index (dihitung dari 0), lalu mengembalikan head. index berkisar dari 0 sampai panjang list. Kode ini salah untuk sebagian index. Temukan dan perbaiki. fromArray dan toArray hanya untuk tes.",
      en: "insertAt(head, index, value) should insert a new node so that it ends up at position index (counted from 0), then return the head. index goes from 0 to the length of the list. This code is wrong for some index. Find the bug and fix it. fromArray and toArray are only for the tests.",
    },
    starter: `${helpers}
function insertAt(head: ListNode | null, index: number, value: number): ListNode | null {
  let prev = head;
  for (let i = 1; i < index; i++) prev = prev.next;
  prev.next = { value: value, next: prev.next };
  return head;
}`,
    solution: `${helpers}
function insertAt(head: ListNode | null, index: number, value: number): ListNode | null {
  if (index === 0) return { value: value, next: head };
  let prev = head;
  for (let i = 1; i < index; i++) prev = prev.next;
  prev.next = { value: value, next: prev.next };
  return head;
}`,
    explanation: {
      id: "Posisi 0 tidak punya node sebelumnya. Kode lama malah menyisipkan setelah head, dan gagal pada list kosong. Untuk index 0, kembalikan node baru yang menunjuk head lama.",
      en: "Position 0 has no node before it. The old code inserts after the head instead, and it fails on an empty list. For index 0, return a new node that points to the old head.",
    },
    task: {
      type: "code",
      tests: [
        { call: "toArray(insertAt(fromArray([1, 3]), 1, 2))", expected: "[1, 2, 3]" },
        { call: "toArray(insertAt(fromArray([2, 3]), 0, 1))", expected: "[1, 2, 3]" },
        { call: "toArray(insertAt(null, 0, 7))", expected: "[7]", hidden: true },
        { call: "toArray(insertAt(fromArray([1, 2]), 2, 3))", expected: "[1, 2, 3]", hidden: true },
        { call: "toArray(insertAt(fromArray([5]), 0, 4))", expected: "[4, 5]", hidden: true },
      ],
    },
  },
];
