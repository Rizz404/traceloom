import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "linked-list-1" };
const predict = {
  id: "Tulis semua output program, satu baris per print().",
  en: "Write everything the program prints, one line per print().",
};

const node = `class Node:
    def __init__(self, value, next=None):
        self.value = value
        self.next = next
`;

const helpers = `${node}
def from_list(values):
    head = None
    for i in range(len(values) - 1, -1, -1):
        head = Node(values[i], head)
    return head
`;

export const linkedList1: LevelContent = {
  lesson: {
    level: "linked-list-1",
    sections: [
      {
        title: { id: "Rantai petunjuk", en: "A chain of clues" },
        body: {
          id: "Bayangkan berburu harta. Setiap petunjuk berisi satu hadiah kecil dan alamat petunjuk berikutnya. Kamu hanya tahu alamat petunjuk pertama.\n\nLinked list bekerja begitu. Setiap node menyimpan `value` dan `next`, yaitu referensi ke node berikutnya. Node pertama disebut `head`. Node terakhir punya `next` bernilai `None`, artinya tidak ada lanjutan.\n\nDi sini node dibuat dari class kecil bernama `Node`. `__init__` berjalan saat node dibuat dan menyimpan nilainya di `self`, yaitu node itu sendiri. `Node(3)` membuat node tanpa lanjutan, `Node(2, third)` membuat node yang menunjuk `third`, dan `head.next.value` membacanya berantai dengan titik.",
          en: "Think of a treasure hunt. Every clue holds a small prize and the address of the next clue. You only know the address of the first one.\n\nA linked list works like that. Every node stores a `value` and `next`, a reference to the following node. The first node is called `head`. The last node has `next` set to `None`, which means nothing follows.\n\nHere nodes come from a small class named `Node`. `__init__` runs when a node is created and stores the values in `self`, which is the node itself. `Node(3)` makes a node with nothing after it, `Node(2, third)` makes a node that points to `third`, and `head.next.value` reads them in a chain with dots.",
        },
        code: `${node}
third = Node(3)
second = Node(2, third)
head = Node(1, second)
print(head.value)
print(head.next.value)
print(head.next.next.next)`,
      },
      {
        title: { id: "Menelusuri list", en: "Walking the list" },
        body: {
          id: "Untuk mengunjungi semua node, pakai variabel yang bergerak. Mulai dari `head`, baca nilainya, lalu pindah dengan `current = current.next`. Berhenti saat `current` bernilai `None`.\n\nTrace program di bawah. Baris 8 membuat `current` menunjuk `head`. Baris 10 mencetak 5, lalu baris 11 pindah ke node kedua. Baris 10 mencetak 7, lalu baris 11 membuat `current` menjadi `None`. Kondisi baris 9 salah, dan baris 12 mencetak `5`, karena `head` tidak pernah dipindahkan.",
          en: "To visit every node, use a moving variable. Start at `head`, read the value, then move with `current = current.next`. Stop when `current` is `None`.\n\nTrace the program below. Line 8 points `current` at `head`. Line 10 prints 5, and line 11 moves to the second node. Line 10 prints 7, and line 11 makes `current` equal `None`. The condition on line 9 is false, and line 12 prints `5`, because `head` was never moved.",
        },
        code: `${node}
second = Node(7)
head = Node(5, second)
current = head
while current is not None:
    print(current.value)
    current = current.next
print(head.value)`,
      },
      {
        title: { id: "Tidak ada index", en: "No index" },
        body: {
          id: "List Python bisa langsung memberi `xs[2]`. Linked list tidak bisa, karena node tidak disimpan berdasarkan nomor urut. Untuk mencapai node ketiga, kamu harus melewati yang pertama dan kedua.\n\nAkibatnya, mengambil elemen ke-k butuh sekitar k langkah. Pada kasus terburuk, kamu berjalan melewati seluruh list, jadi biayanya O(n).",
          en: "A Python list can give you `xs[2]` right away. A linked list cannot, because nodes are not stored by position number. To reach the third node, you have to pass the first and the second.\n\nSo getting the element at position k takes about k steps. In the worst case you walk the whole list, so the cost is O(n).",
        },
      },
      {
        title: { id: "Referensi dan kehilangan head", en: "References and losing the head" },
        body: {
          id: "Variabel tidak menyalin node. Ia hanya menunjuk. Jika `a` dan `b` menunjuk node yang sama, perubahan lewat `b.value` terlihat juga dari `a.value`.\n\nSebaliknya, `b = b.next` hanya memindahkan `b`. List tidak berubah. Yang mengubah list adalah menulis ke atribut, misalnya `b.next = None`.\n\nHati-hati memindahkan `head` sendiri. Kalau tidak ada variabel lain yang menyimpan node pertama, node di depan tidak bisa dicapai lagi. Karena itu kita menelusuri dengan `current`.",
          en: "A variable does not copy a node. It only refers to it. If `a` and `b` refer to the same node, a change through `b.value` also shows up in `a.value`.\n\nOn the other hand, `b = b.next` only moves `b`. The list stays the same. What changes the list is writing to an attribute, such as `b.next = None`.\n\nBe careful about moving `head` itself. If no other variable keeps the first node, the front nodes can no longer be reached. That is why we walk with `current`.",
        },
      },
      {
        title: { id: "Ringkasan", en: "Summary" },
        body: {
          id: "Saat membaca kode linked list, gambar kotak dan panah. Beri label variabel pada kotak yang ditunjuknya. Pindahkan label saat variabel diisi ulang, dan ubah panah hanya saat `next` ditulis.\n\nPeriksa `None` sebelum membaca `value` atau `next`, termasuk saat list kosong. Membaca `None.value` menimbulkan `AttributeError`.\n\nContoh cepat: `head` menunjuk 5 yang menunjuk 7. Setelah `current = head.next`, `current.value` adalah 7, sedangkan `head.value` tetap 5.",
          en: "When you read linked list code, draw boxes and arrows. Label each box with the variables that refer to it. Move a label when a variable is assigned, and change an arrow only when `next` is written.\n\nCheck for `None` before you read `value` or `next`, including when the list is empty. Reading `None.value` raises `AttributeError`.\n\nA quick example: `head` refers to 5, which points to 7. After `current = head.next`, `current.value` is 7, while `head.value` is still 5.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "python-linked-list-1-walk",
      prompt: predict,
      explanation: {
        id: "`current` mulai di `head`, lalu pindah mengikuti `next`, bukan mengikuti urutan pembuatan node. Jadi outputnya 8, 5, 3. Loop berhenti saat `current` bernilai `None`, sehingga `print` terakhir mencetak None.",
        en: "`current` starts at `head` and then follows `next`, not the order in which the nodes were created. So the output is 8, 5, 3. The loop stops when `current` is `None`, so the last `print` shows None.",
      },
      task: {
        type: "output",
        code: `${node}
last = Node(3)
head = Node(8, Node(5, last))
current = head
while current is not None:
    print(current.value)
    current = current.next
print(current)`,
      },
    },
    {
      ...base,
      id: "python-linked-list-1-same-node",
      prompt: { id: "Apa yang dicetak program ini?", en: "What does this program print?" },
      code: `${node}
second = Node(2)
head = Node(1, second)
other = head.next
other.value = 9
print(second.value, head.next.value)`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "2 2", en: "2 2" },
            { id: "2 9", en: "2 9" },
            { id: "9 9", en: "9 9" },
            { id: "9 2", en: "9 2" },
          ],
        },
      ],
      explanation: {
        id: "`second`, `head.next`, dan `other` menunjuk ke satu node yang sama. Mengubah `value` lewat `other` terlihat dari semua jalan menuju node itu. Menganggap `other` sebagai salinan adalah kesalahan yang umum.",
        en: "`second`, `head.next` and `other` all refer to one and the same node. A change of `value` through `other` is visible through every path to that node. Treating `other` as a copy is the common mistake.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "python-linked-list-1-trace-sum",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "Fill in the variables right after the given line has run.",
      },
      explanation: {
        id: "Setiap putaran menambahkan `value` node saat ini, lalu pindah ke node berikutnya. Setelah node terakhir, `current.next` bernilai `None`, jadi `current` menjadi `None` dan `total` tetap 13.",
        en: "Each turn adds the `value` of the current node and then moves to the next one. After the last node, `current.next` is `None`, so `current` becomes `None` and `total` stays at 13.",
      },
      task: {
        type: "trace",
        code: `${node}
third = Node(7)
second = Node(4, third)
current = Node(2, second)
total = 0
while current is not None:
    total += current.value
    current = current.next
print(total)`,
        checkpoints: [
          { line: 11, visit: 1, variables: ["total"] },
          { line: 11, visit: 2, variables: ["total"] },
          { line: 12, visit: 3, variables: ["current", "total"] },
        ],
      },
    },
    {
      ...base,
      id: "python-linked-list-1-value-at",
      prompt: {
        id: "Lengkapi `value_at(head, index)` agar mengembalikan `value` node ke-`index`, dihitung dari 0. `index` adalah bilangan bulat 0 atau lebih. Jika list tidak sepanjang itu atau kosong (`head` bernilai `None`), kembalikan `None`. `from_list` hanya membantu membuat list untuk tes.",
        en: "Complete `value_at(head, index)` so it returns the `value` of the node at position `index`, counted from 0. `index` is a whole number, 0 or more. Return `None` when the list is not that long or is empty (`head` is `None`). `from_list` only helps to build lists for the tests.",
      },
      starter: `${helpers}
def value_at(head, index):
    pass`,
      solution: `${helpers}
def value_at(head, index):
    current = head
    step = 0
    while current is not None and step < index:
        current = current.next
        step += 1
    if current is None:
        return None
    return current.value`,
      explanation: {
        id: "Linked list tidak punya akses lewat index, jadi kamu harus melangkah `index` kali dari `head`. Periksa `None` sebelum membaca `next` atau `value`, karena `index` bisa melewati ujung list.",
        en: "A linked list has no access by index, so you have to take `index` steps from `head`. Check for `None` before reading `next` or `value`, because `index` can pass the end of the list.",
      },
      task: {
        type: "code",
        tests: [
          { call: "value_at(from_list([4, 7, 9]), 1)", expected: "7" },
          { call: "value_at(from_list([4, 7, 9]), 0)", expected: "4" },
          { call: "value_at(from_list([4, 7, 9]), 3)", expected: "None", hidden: true },
          { call: "value_at(None, 0)", expected: "None", hidden: true },
          { call: "value_at(from_list([5, 0]), 1)", expected: "0", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-linked-list-1-lost-head",
      prompt: predict,
      explanation: {
        id: "Loop memindahkan `head` sampai node terakhir, yaitu 35. `first` masih menunjuk node pertama, jadi list masih bisa dijangkau lewat `first`. Dari `head` sendiri, node 15 dan 25 tidak bisa dicapai lagi.",
        en: "The loop moves `head` to the last node, which is 35. `first` still refers to the first node, so the list can still be reached through `first`. From `head` itself, nodes 15 and 25 can no longer be reached.",
      },
      task: {
        type: "output",
        code: `${node}
c = Node(35)
b = Node(25, c)
head = Node(15, b)
first = head
while head.next is not None:
    head = head.next
print(head.value)
print(first.value)
print(first.next.value)`,
      },
    },
    {
      ...base,
      id: "python-linked-list-1-variable-none",
      prompt: { id: "Apa yang dicetak program ini?", en: "What does this program print?" },
      code: `${node}
head = Node(1, Node(2, Node(3, Node(4))))
pointer = head.next
pointer = None
count = 0
current = head
while current is not None:
    count += 1
    current = current.next
print(count)`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "1", en: "1" },
            { id: "2", en: "2" },
            { id: "3", en: "3" },
            { id: "4", en: "4" },
          ],
        },
      ],
      explanation: {
        id: "`pointer = None` hanya mengganti apa yang ditunjuk variabel `pointer`. `head.next` tidak diubah, jadi list tetap punya empat node. Untuk memutus list, kamu harus menulis `head.next = None`.",
        en: "`pointer = None` only changes what the variable `pointer` refers to. `head.next` is not touched, so the list still has four nodes. To cut the list you would have to write `head.next = None`.",
      },
      task: { type: "choice", answers: [3] },
    },
    {
      ...base,
      id: "python-linked-list-1-link-later",
      prompt: predict,
      ...varying(
        [6, 2, 9],
        (int) => [int(1, 3), int(4, 6), int(7, 9)],
        ([x, y, z]) => ({
          explanation: {
            id: `Urutan list ditentukan oleh \`next\`, bukan oleh urutan pembuatan node. \`a.next\` menunjuk \`c\`, lalu \`c.next\` menunjuk \`b\`, jadi outputnya ${x}, ${z}, ${y}. \`b.next\` tetap \`None\` sehingga loop berhenti di \`b\`.`,
            en: `The order of a list is set by \`next\`, not by the order the nodes were created. \`a.next\` points to \`c\` and \`c.next\` points to \`b\`, so the output is ${x}, ${z}, ${y}. \`b.next\` stays \`None\`, so the loop stops at \`b\`.`,
          },
          task: {
            type: "output",
            code: `${node}
a = Node(${x})
b = Node(${y})
c = Node(${z})
a.next = c
c.next = b
current = a
while current is not None:
    print(current.value)
    current = current.next`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-linked-list-1-before-last",
      prompt: predict,
      ...varying(
        [4, 12, 25],
        (int) => [int(1, 9), int(10, 19), int(20, 29)],
        ([x, y, z]) => ({
          explanation: {
            id: `Kondisinya memeriksa \`current.next\`, jadi loop berhenti saat \`current\` berada di node terakhir, sebelum nilainya dicetak di dalam loop. Loop hanya mencetak ${x} dan ${y}. Baris setelah loop mencetak last ${z}.`,
            en: `The condition checks \`current.next\`, so the loop stops while \`current\` is on the last node, before that value is printed inside the loop. The loop prints only ${x} and ${y}. The line after the loop prints last ${z}.`,
          },
          task: {
            type: "output",
            code: `${node}
current = Node(${x}, Node(${y}, Node(${z})))
while current.next is not None:
    print(current.value)
    current = current.next
print("last", current.value)`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-linked-list-1-trace-max",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "Fill in the variables right after the given line has run.",
      },
      ...varying(
        [5, 8, 1],
        (int) => [int(3, 5), int(6, 9), int(1, 2)],
        ([x, y, z]) => ({
          explanation: {
            id: `\`best\` dibandingkan dengan setiap node. Ia menjadi ${x}, lalu ${y}. Node terakhir bernilai ${z}, lebih kecil, jadi \`best\` tetap ${y}. \`best\` menyimpan nilai terbesar, bukan nilai terakhir.`,
            en: `\`best\` is compared with every node. It becomes ${x} and then ${y}. The last node holds ${z}, which is smaller, so \`best\` stays ${y}. \`best\` keeps the largest value, not the last one.`,
          },
          task: {
            type: "trace",
            code: `${node}
third = Node(${z})
second = Node(${y}, third)
current = Node(${x}, second)
best = 0
while current is not None:
    if current.value > best:
        best = current.value
    current = current.next
print(best)`,
            checkpoints: [
              { line: 13, visit: 1, variables: ["best"] },
              { line: 13, visit: 2, variables: ["best"] },
              { line: 13, visit: 3, variables: ["best"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-linked-list-1-same-value",
      prompt: {
        id: "Class `Node` ini tidak mengatur cara membandingkan, jadi `==` bernilai `True` hanya jika kedua sisi adalah node yang sama. Apa yang dicetak program ini?",
        en: "This `Node` class does not define how to compare, so `==` is `True` only when both sides are the same node. What does this program print?",
      },
      code: `${node}
a = Node(5)
b = Node(5)
c = a
print(a == b, a == c)`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "True True", en: "True True" },
            { id: "True False", en: "True False" },
            { id: "False True", en: "False True" },
            { id: "False False", en: "False False" },
          ],
        },
      ],
      explanation: {
        id: "`a` dan `b` adalah dua node berbeda yang kebetulan isinya sama, jadi `a == b` bernilai `False`. `c = a` tidak membuat node baru, sehingga `a == c` bernilai `True`.",
        en: "`a` and `b` are two different nodes that happen to hold the same content, so `a == b` is `False`. `c = a` creates no new node, so `a == c` is `True`.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "python-linked-list-1-cut-through-alias",
      prompt: { id: "Apa yang dicetak program ini?", en: "What does this program print?" },
      code: `${node}
third = Node(3)
head = Node(1, Node(2, third))
middle = head.next
middle.next = None
count = 0
current = head
while current is not None:
    count += 1
    current = current.next
print(count, third.value)`,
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
        id: "`middle` menunjuk node kedua yang asli. Menulis `middle.next = None` mengubah node itu, jadi dari `head` hanya ada dua node. Node ketiga tidak hilang karena variabel `third` masih menunjuknya.",
        en: "`middle` refers to the real second node. Writing `middle.next = None` changes that node, so only two nodes are reachable from `head`. The third node is not gone, because the variable `third` still refers to it.",
      },
      task: { type: "choice", answers: [0] },
    },
    {
      ...base,
      id: "python-linked-list-1-build-front",
      prompt: predict,
      ...varying(
        [3, 6, 7],
        (int) => [int(1, 3), int(4, 6), int(7, 9)],
        ([x, y, z]) => ({
          explanation: {
            id: `Setiap putaran membuat node baru yang menunjuk \`head\` lama, lalu \`head\` pindah ke node baru. Angka yang masuk terakhir, ${z}, berada paling depan, jadi outputnya ${z}, ${y}, ${x}.`,
            en: `Every turn creates a new node that points to the old \`head\`, and \`head\` moves to the new node. The number added last, ${z}, ends up in front, so the output is ${z}, ${y}, ${x}.`,
          },
          task: {
            type: "output",
            code: `${node}
head = None
for value in [${x}, ${y}, ${z}]:
    head = Node(value, head)
current = head
while current is not None:
    print(current.value)
    current = current.next`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-linked-list-1-trace-digits",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "Fill in the variables right after the given line has run.",
      },
      ...varying(
        [2, 4, 9],
        (int) => [int(1, 3), int(4, 6), int(7, 9)],
        ([x, y, z]) => ({
          explanation: {
            id: `Tiap node menggeser \`number\` satu digit ke kiri dengan mengali 10, lalu menambah \`value\`. Jadi \`number\` menjadi ${x}, lalu ${10 * x + y}, lalu ${100 * x + 10 * y + z}. Digit mengikuti urutan \`next\` dari depan.`,
            en: `Each node shifts \`number\` one digit to the left by multiplying by 10 and then adds its \`value\`. So \`number\` becomes ${x}, then ${10 * x + y}, then ${100 * x + 10 * y + z}. The digits follow the \`next\` order from the front.`,
          },
          task: {
            type: "trace",
            code: `${node}
third = Node(${z})
second = Node(${y}, third)
current = Node(${x}, second)
number = 0
while current is not None:
    number = number * 10 + current.value
    current = current.next
print(number)`,
            checkpoints: [
              { line: 11, visit: 1, variables: ["number"] },
              { line: 11, visit: 2, variables: ["number"] },
              { line: 11, visit: 3, variables: ["number"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-linked-list-1-count-above",
      prompt: {
        id: "Lengkapi `count_above(head, limit)` agar mengembalikan banyaknya node yang `value`-nya lebih besar dari `limit`. `value` yang sama dengan `limit` tidak dihitung. List kosong (`head` bernilai `None`) menghasilkan 0. `from_list` hanya untuk tes.",
        en: "Complete `count_above(head, limit)` so it returns how many nodes have a `value` greater than `limit`. A `value` equal to `limit` does not count. An empty list (`head` is `None`) gives 0. `from_list` is only for the tests.",
      },
      starter: `${helpers}
def count_above(head, limit):
    return 0`,
      solution: `${helpers}
def count_above(head, limit):
    count = 0
    current = head
    while current is not None:
        if current.value > limit:
            count += 1
        current = current.next
    return count`,
      explanation: {
        id: "Telusuri semua node, dan naikkan `count` hanya jika `value` lebih besar dari `limit`. Kondisi `current is not None` membuat node terakhir ikut diperiksa dan aman untuk list kosong.",
        en: "Walk every node and raise `count` only when the `value` is greater than `limit`. The condition `current is not None` also checks the last node and is safe for an empty list.",
      },
      task: {
        type: "code",
        tests: [
          { call: "count_above(from_list([4, 9, 2, 7]), 3)", expected: "3" },
          { call: "count_above(from_list([5, 5]), 5)", expected: "0" },
          { call: "count_above(None, 1)", expected: "0", hidden: true },
          { call: "count_above(from_list([-1, -5]), -3)", expected: "1", hidden: true },
          { call: "count_above(from_list([1, 8]), 0)", expected: "2", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-linked-list-1-contains-bug",
      prompt: {
        id: "`contains(head, target)` seharusnya mengembalikan `True` jika ada node yang `value`-nya sama dengan `target`, selain itu `False` (juga untuk list kosong). Kode ini salah. Temukan dan perbaiki. `from_list` hanya untuk tes.",
        en: "`contains(head, target)` should return `True` when some node has a `value` equal to `target`, otherwise `False` (also for an empty list). This code is wrong. Find the bug and fix it. `from_list` is only for the tests.",
      },
      starter: `${helpers}
def contains(head, target):
    current = head
    while current is not None:
        if current.value == target:
            return True
        else:
            return False
        current = current.next
    return False`,
      solution: `${helpers}
def contains(head, target):
    current = head
    while current is not None:
        if current.value == target:
            return True
        current = current.next
    return False`,
      explanation: {
        id: "Cabang `else` mengembalikan `False` di node pertama, jadi node lain tidak pernah diperiksa. `False` baru boleh dikembalikan setelah loop selesai.",
        en: "The `else` branch returns `False` at the first node, so no other node is ever checked. `False` may only be returned after the loop has finished.",
      },
      task: {
        type: "code",
        tests: [
          { call: "contains(from_list([3, 8]), 8)", expected: "True" },
          { call: "contains(from_list([3, 8]), 5)", expected: "False" },
          { call: "contains(None, 1)", expected: "False", hidden: true },
          { call: "contains(from_list([1, 2, 6]), 6)", expected: "True", hidden: true },
          { call: "contains(from_list([4]), 4)", expected: "True", hidden: true },
        ],
      },
    },
  ],
};
