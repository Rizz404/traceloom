import type { Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "linked-list-1" };
const helpers = `type ListNode = { value: number; next: ListNode | null };

function fromArray(values: number[]): ListNode | null {
  let head: ListNode | null = null;
  for (let i = values.length - 1; i >= 0; i--) head = { value: values[i], next: head };
  return head;
}
`;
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
  {
    ...base,
    id: "linked-list-1-link-later",
    prompt: predict,
    ...varying(
      [4, 7, 2],
      (int) => [int(1, 3), int(4, 6), int(7, 9)],
      ([x, y, z]) => ({
        explanation: {
          id: `Urutan list ditentukan oleh next, bukan oleh urutan pembuatan node. a.next menunjuk c, lalu c.next menunjuk b, jadi outputnya ${x}, ${z}, ${y}. b.next tetap null sehingga loop berhenti di b.`,
          en: `The order of a list is set by next, not by the order the nodes were created. a.next points to c and c.next points to b, so the output is ${x}, ${z}, ${y}. b.next stays null, so the loop stops at b.`,
        },
        task: {
          type: "output",
          code: `const a = { value: ${x}, next: null };
const b = { value: ${y}, next: null };
const c = { value: ${z}, next: null };
a.next = c;
c.next = b;
for (let node = a; node !== null; node = node.next) {
  console.log(node.value);
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "linked-list-1-before-last",
    prompt: predict,
    ...varying(
      [5, 8, 3],
      (int) => [int(1, 9), int(10, 19), int(20, 29)],
      ([x, y, z]) => ({
        explanation: {
          id: `Kondisinya memeriksa current.next, jadi loop berhenti saat current berada di node terakhir, sebelum nilainya dicetak di dalam loop. Loop hanya mencetak ${x} dan ${y}. Baris setelah loop mencetak last ${z}.`,
          en: `The condition checks current.next, so the loop stops while current is on the last node, before that value is printed inside the loop. The loop prints only ${x} and ${y}. The line after the loop prints last ${z}.`,
        },
        task: {
          type: "output",
          code: `const third = { value: ${z}, next: null };
const second = { value: ${y}, next: third };
let current = { value: ${x}, next: second };
while (current.next !== null) {
  console.log(current.value);
  current = current.next;
}
console.log("last", current.value);`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "linked-list-1-trace-max",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Fill in the variables right after the given line has run.",
    },
    ...varying(
      [4, 9, 2],
      (int) => [int(3, 5), int(6, 9), int(1, 2)],
      ([x, y, z]) => ({
        explanation: {
          id: `best dibandingkan dengan setiap node. Ia menjadi ${x}, lalu ${y}. Node terakhir bernilai ${z}, lebih kecil, jadi best tetap ${y}. best menyimpan nilai terbesar, bukan nilai terakhir.`,
          en: `best is compared with every node. It becomes ${x} and then ${y}. The last node holds ${z}, which is smaller, so best stays ${y}. best keeps the largest value, not the last one.`,
        },
        task: {
          type: "trace",
          code: `const third = { value: ${z}, next: null };
const second = { value: ${y}, next: third };
let current = { value: ${x}, next: second };
let best = 0;
while (current !== null) {
  if (current.value > best) best = current.value;
  current = current.next;
}
console.log(best);`,
          checkpoints: [
            { line: 7, visit: 1, variables: ["best"] },
            { line: 7, visit: 2, variables: ["best"] },
            { line: 7, visit: 3, variables: ["best"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "linked-list-1-same-value",
    prompt: {
      id: "Untuk object, === bernilai true hanya jika kedua sisi menunjuk node yang sama. Apa yang dicetak program ini?",
      en: "For objects, === is true only when both sides refer to the same node. What does this program print?",
    },
    code: `const a = { value: 5, next: null };
const b = { value: 5, next: null };
const c = a;
console.log(a === b, a === c);`,
    choices: [
      {
        prompt: { id: "Output", en: "Output" },
        options: [
          { id: "true true", en: "true true" },
          { id: "true false", en: "true false" },
          { id: "false true", en: "false true" },
          { id: "false false", en: "false false" },
        ],
      },
    ],
    explanation: {
      id: "a dan b adalah dua node berbeda yang kebetulan isinya sama, jadi a === b bernilai false. c = a tidak membuat node baru, sehingga a === c bernilai true.",
      en: "a and b are two different nodes that happen to hold the same content, so a === b is false. c = a creates no new node, so a === c is true.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "linked-list-1-cut-through-alias",
    prompt: { id: "Apa yang dicetak program ini?", en: "What does this program print?" },
    code: `const third = { value: 3, next: null };
const head = { value: 1, next: { value: 2, next: third } };
const middle = head.next;
middle.next = null;
let count = 0;
for (let node = head; node !== null; node = node.next) {
  count++;
}
console.log(count, third.value);`,
    choices: [
      {
        prompt: { id: "Output", en: "Output" },
        options: [
          { id: "2 3", en: "2 3" },
          { id: "3 3", en: "3 3" },
          { id: "1 3", en: "1 3" },
          { id: "2 2", en: "2 2" },
        ],
      },
    ],
    explanation: {
      id: "middle menunjuk node kedua yang asli. Menulis middle.next = null mengubah node itu, jadi dari head hanya ada dua node. Node ketiga tidak hilang karena variabel third masih menunjuknya.",
      en: "middle refers to the real second node. Writing middle.next = null changes that node, so only two nodes are reachable from head. The third node is not gone, because the variable third still refers to it.",
    },
    task: { type: "choice", answers: [0] },
  },
  {
    ...base,
    id: "linked-list-1-build-front",
    prompt: predict,
    ...varying(
      [2, 5, 8],
      (int) => [int(1, 3), int(4, 6), int(7, 9)],
      ([x, y, z]) => ({
        explanation: {
          id: `Setiap putaran membuat node baru yang menunjuk head lama, lalu head pindah ke node baru. Angka yang masuk terakhir, ${z}, berada paling depan, jadi outputnya ${z}, ${y}, ${x}.`,
          en: `Every turn creates a new node that points to the old head, and head moves to the new node. The number added last, ${z}, ends up in front, so the output is ${z}, ${y}, ${x}.`,
        },
        task: {
          type: "output",
          code: `let head = null;
for (const value of [${x}, ${y}, ${z}]) {
  head = { value: value, next: head };
}
for (let node = head; node !== null; node = node.next) {
  console.log(node.value);
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "linked-list-1-trace-digits",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Fill in the variables right after the given line has run.",
    },
    ...varying(
      [3, 5, 8],
      (int) => [int(1, 3), int(4, 6), int(7, 9)],
      ([x, y, z]) => ({
        explanation: {
          id: `Tiap node menggeser number satu digit ke kiri dengan mengali 10, lalu menambah value. Jadi number menjadi ${x}, lalu ${10 * x + y}, lalu ${100 * x + 10 * y + z}. Digit mengikuti urutan next dari depan.`,
          en: `Each node shifts number one digit to the left by multiplying by 10 and then adds its value. So number becomes ${x}, then ${10 * x + y}, then ${100 * x + 10 * y + z}. The digits follow the next order from the front.`,
        },
        task: {
          type: "trace",
          code: `const third = { value: ${z}, next: null };
const second = { value: ${y}, next: third };
let current = { value: ${x}, next: second };
let number = 0;
while (current !== null) {
  number = number * 10 + current.value;
  current = current.next;
}
console.log(number);`,
          checkpoints: [
            { line: 6, visit: 1, variables: ["number"] },
            { line: 6, visit: 2, variables: ["number"] },
            { line: 6, visit: 3, variables: ["number"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "linked-list-1-count-above",
    prompt: {
      id: "Lengkapi countAbove(head, limit) agar mengembalikan banyaknya node yang value-nya lebih besar dari limit. value yang sama dengan limit tidak dihitung. List kosong (head bernilai null) menghasilkan 0. fromArray hanya untuk tes.",
      en: "Complete countAbove(head, limit) so it returns how many nodes have a value greater than limit. A value equal to limit does not count. An empty list (head is null) gives 0. fromArray is only for the tests.",
    },
    starter: `${helpers}
function countAbove(head: ListNode | null, limit: number): number {
  return 0;
}`,
    solution: `${helpers}
function countAbove(head: ListNode | null, limit: number): number {
  let count = 0;
  for (let node = head; node !== null; node = node.next) {
    if (node.value > limit) count++;
  }
  return count;
}`,
    explanation: {
      id: "Telusuri semua node, dan naikkan count hanya jika value lebih besar dari limit. Loop dengan kondisi node !== null juga memeriksa node terakhir dan aman untuk list kosong.",
      en: "Walk every node and raise count only when the value is greater than limit. A loop with the condition node !== null also checks the last node and is safe for an empty list.",
    },
    task: {
      type: "code",
      tests: [
        { call: "countAbove(fromArray([4, 9, 2, 7]), 3)", expected: "3" },
        { call: "countAbove(fromArray([5, 5]), 5)", expected: "0" },
        { call: "countAbove(null, 1)", expected: "0", hidden: true },
        { call: "countAbove(fromArray([-1, -5]), -3)", expected: "1", hidden: true },
        { call: "countAbove(fromArray([1, 8]), 0)", expected: "2", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "linked-list-1-contains-bug",
    prompt: {
      id: "contains(head, target) seharusnya mengembalikan true jika ada node yang value-nya sama dengan target, selain itu false (juga untuk list kosong). Kode ini salah. Temukan dan perbaiki. fromArray hanya untuk tes.",
      en: "contains(head, target) should return true when some node has a value equal to target, otherwise false (also for an empty list). This code is wrong. Find the bug and fix it. fromArray is only for the tests.",
    },
    starter: `${helpers}
function contains(head: ListNode | null, target: number): boolean {
  for (let node = head; node !== null; node = node.next) {
    if (node.value === target) {
      return true;
    } else {
      return false;
    }
  }
  return false;
}`,
    solution: `${helpers}
function contains(head: ListNode | null, target: number): boolean {
  for (let node = head; node !== null; node = node.next) {
    if (node.value === target) return true;
  }
  return false;
}`,
    explanation: {
      id: "Cabang else mengembalikan false di node pertama, jadi node lain tidak pernah diperiksa. false baru boleh dikembalikan setelah loop selesai.",
      en: "The else branch returns false at the first node, so no other node is ever checked. false may only be returned after the loop has finished.",
    },
    task: {
      type: "code",
      tests: [
        { call: "contains(fromArray([3, 8]), 8)", expected: "true" },
        { call: "contains(fromArray([3, 8]), 5)", expected: "false" },
        { call: "contains(null, 1)", expected: "false", hidden: true },
        { call: "contains(fromArray([1, 2, 6]), 6)", expected: "true", hidden: true },
        { call: "contains(fromArray([4]), 4)", expected: "true", hidden: true },
      ],
    },
  },
];
