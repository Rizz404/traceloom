import type { LevelContent } from "../types";

const base = { version: 1, level: "linked-list-2" };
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

def to_list(head):
    values = []
    current = head
    while current is not None:
        values.append(current.value)
        current = current.next
    return values
`;

export const linkedList2: LevelContent = {
  lesson: {
    level: "linked-list-2",
    sections: [
      {
        title: { id: "Menyambung ulang panah", en: "Rewiring the arrows" },
        body: {
          id: "Bayangkan barisan orang yang berpegangan tangan. Untuk memasukkan orang baru, kamu tidak menggeser seluruh barisan. Kamu hanya mengubah siapa memegang siapa.\n\nPada linked list, menyisipkan dan menghapus juga hanya mengubah `next`. Yang harus kamu jaga adalah urutannya. Jika satu-satunya referensi ke sisa list ditimpa, sisa list itu hilang.",
          en: "Picture a line of people holding hands. To let a new person in, you do not move the whole line. You only change who holds whom.\n\nIn a linked list, inserting and deleting also only change `next`. What you must protect is the order. If you overwrite the only reference to the rest of the list, the rest is gone.",
        },
      },
      {
        title: { id: "Sisipkan dan hapus", en: "Insert and delete" },
        body: {
          id: "Untuk menyisipkan `new` setelah `prev`, lakukan dua langkah. Pertama, `new.next = prev.next` supaya node baru memegang sisa list. Kedua, `prev.next = new`. Jika urutannya dibalik, `new` menunjuk dirinya sendiri.\n\nUntuk menghapus node setelah `prev`, tulis `prev.next = prev.next.next`. Node itu dilompati dan tidak lagi bisa dicapai dari `head`.\n\nHead tidak punya node sebelumnya. Untuk menghapusnya, tulis `head = head.next`. Di program ini, baris 7 dan 8 menyisipkan 2, baris 9 menghapus 1, lalu loop mencetak `2` dan `3`.",
          en: "To insert `new` after `prev`, take two steps. First, `new.next = prev.next`, so the new node holds the rest of the list. Second, `prev.next = new`. In the reverse order, `new` ends up pointing to itself.\n\nTo delete the node after `prev`, write `prev.next = prev.next.next`. That node is skipped and can no longer be reached from `head`.\n\nThe head has no node before it. To delete it, write `head = head.next`. In this program, lines 7 and 8 insert 2, line 9 deletes 1, and the loop then prints `2` and `3`.",
        },
        code: `${node}
head = Node(1, Node(3))
new = Node(2, head.next)
head.next = new
head = head.next
current = head
while current is not None:
    print(current.value)
    current = current.next`,
      },
      {
        title: { id: "Membalik list", en: "Reversing a list" },
        body: {
          id: "Membalik linked list memakai tiga variabel. `prev` adalah bagian yang sudah terbalik, `current` node yang sedang diproses, dan `rest` menyimpan sisanya.\n\nDi setiap putaran: simpan `rest`, arahkan `current.next` ke `prev`, majukan `prev`, lalu majukan `current`. Baris 9 harus berjalan sebelum baris 10, kalau tidak sisa list hilang.\n\nTrace: putaran pertama membuat `prev` berisi 1, putaran kedua berisi 2 lalu 1. Saat `current` menjadi `None`, `prev` adalah head baru. Baris 13 mencetak `2 1`.",
          en: "Reversing a linked list uses three variables. `prev` is the part already reversed, `current` is the node being processed, and `rest` keeps the remainder.\n\nOn every turn: save `rest`, point `current.next` at `prev`, move `prev` forward, then move `current` forward. Line 9 must run before line 10, or the rest of the list is lost.\n\nTrace: after the first turn `prev` holds 1, after the second it holds 2 and then 1. When `current` becomes `None`, `prev` is the new head. Line 13 prints `2 1`.",
        },
        code: `${node}
current = Node(1, Node(2))
prev = None
while current is not None:
    rest = current.next
    current.next = prev
    prev = current
    current = rest
print(prev.value, prev.next.value)`,
      },
      {
        title: { id: "Biaya dibanding list Python", en: "Cost compared with a Python list" },
        body: {
          id: "Jika kamu sudah memegang node yang tepat, menyisipkan atau menghapus setelahnya adalah O(1). Di depan list Python, `insert(0, x)` dan `pop(0)` menggeser semua elemen, jadi O(n).\n\nTetapi mencari posisinya di linked list tetap O(n), sedangkan list Python membaca index dalam O(1). Setiap node juga menyimpan referensi tambahan. Jadi pilih sesuai operasi yang paling sering.",
          en: "If you already hold the right node, inserting or deleting after it is O(1). At the front of a Python list, `insert(0, x)` and `pop(0)` move every element, so they are O(n).\n\nBut finding the position in a linked list is still O(n), while a Python list reads an index in O(1). Every node also stores an extra reference. So choose by the operation you do most.",
        },
      },
      {
        title: { id: "Ringkasan", en: "Summary" },
        body: {
          id: "Sisipkan: sambung node baru dulu, baru ubah `prev.next`. Hapus: lompati node. Balik: simpan, arahkan, majukan.\n\nUji selalu kasus list kosong, satu node, dan perubahan pada head.\n\nSaat melakukan trace, jangan hanya mengingat nilai. Gambar setiap node sebagai kotak dan setiap `next` sebagai panah. Setelah satu baris berjalan, hapus panah lama dan gambar panah baru. Lalu ikuti panah dari `head`. Node yang tidak bisa dicapai dari `head` sudah bukan bagian dari list, walaupun variabel lain masih memegangnya.",
          en: "Insert: link the new node first, then change `prev.next`. Delete: skip the node. Reverse: save, redirect, advance.\n\nAlways test the empty list, a single node and a change at the head.\n\nWhen you trace, do not only remember values. Draw every node as a box and every `next` as an arrow. After a line runs, erase the old arrow and draw the new one. Then follow the arrows from `head`. A node that cannot be reached from `head` is no longer part of the list, even if another variable still holds it.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "python-linked-list-2-insert",
      prompt: predict,
      explanation: {
        id: "`new.next` lebih dulu menunjuk node 4, baru `head.next` menunjuk `new`. Urutannya menjadi 1, 2, 4. Node baru disisipkan di tengah, bukan di ujung.",
        en: "`new.next` first points to node 4, and then `head.next` points to `new`. The order becomes 1, 2, 4. The new node goes into the middle, not at the end.",
      },
      task: {
        type: "output",
        code: `${node}
head = Node(1, Node(4))
new = Node(2)
new.next = head.next
head.next = new
current = head
while current is not None:
    print(current.value)
    current = current.next`,
      },
    },
    {
      ...base,
      id: "python-linked-list-2-wrong-order",
      prompt: { id: "Apa yang dicetak program ini?", en: "What does this program print?" },
      code: `${node}
head = Node(1, Node(3))
new = Node(2)
head.next = new
new.next = head.next
current = head
for step in range(4):
    print(current.value)
    current = current.next`,
      choices: [
        {
          prompt: { id: "Output, satu nilai per baris", en: "Output, one value per line" },
          options: [
            { id: "1, 2, 3, lalu AttributeError", en: "1, 2, 3, then AttributeError" },
            { id: "1, 2, 2, 2", en: "1, 2, 2, 2" },
            { id: "1, 2, 3, 3", en: "1, 2, 3, 3" },
            { id: "1, 3, 2, 2", en: "1, 3, 2, 2" },
          ],
        },
      ],
      explanation: {
        id: "Setelah `head.next = new`, `head.next` adalah node baru itu sendiri. Jadi `new.next = head.next` membuat node itu menunjuk dirinya sendiri. Sambungan ke node 3 sudah hilang. Dengan loop `while current is not None`, program ini tidak akan pernah selesai.",
        en: "After `head.next = new`, `head.next` is the new node itself. So `new.next = head.next` makes that node point to itself. The link to node 3 is already lost. With a `while current is not None` loop, this program would never end.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "python-linked-list-2-trace-reverse",
      prompt: {
        id: "Program ini membalik linked list 4, 5, 6. `front` adalah nilai di depan bagian yang sudah dibalik, `ahead` adalah nilai node yang belum diproses (-1 jika sudah habis). Isi nilainya setelah baris yang diminta selesai dijalankan.",
        en: "This program reverses the linked list 4, 5, 6. `front` is the value at the front of the reversed part, `ahead` is the value of the next node to process (-1 when none is left). Fill them in right after the given line has run.",
      },
      explanation: {
        id: "Tiap putaran menyimpan `next`, membalik satu panah, lalu memajukan `prev` dan `current`. `front` bergerak 4, 5, 6, sedangkan `ahead` bergerak 5, 6, -1. Setelah loop, `prev` adalah head yang baru.",
        en: "Each turn saves `next`, turns one arrow around and then moves `prev` and `current` forward. `front` goes 4, 5, 6 and `ahead` goes 5, 6, -1. After the loop, `prev` is the new head.",
      },
      task: {
        type: "trace",
        code: `${node}
current = Node(4, Node(5, Node(6)))
prev = None
front = 0
ahead = 4
while current is not None:
    rest = current.next
    current.next = prev
    prev = current
    current = rest
    front = prev.value
    ahead = -1 if current is None else current.value
print(prev.value, prev.next.value)`,
        checkpoints: [
          { line: 16, visit: 1, variables: ["front", "ahead"] },
          { line: 16, visit: 2, variables: ["front", "ahead"] },
          { line: 16, visit: 3, variables: ["front", "ahead"] },
        ],
      },
    },
    {
      ...base,
      id: "python-linked-list-2-remove",
      prompt: {
        id: "Lengkapi `remove_value(head, target)` agar menghapus node pertama yang `value`-nya sama dengan `target`, lalu mengembalikan head dari linked list hasilnya. Hanya satu node yang dihapus. Jika `target` tidak ada atau list kosong, list tidak berubah. `from_list` dan `to_list` hanya untuk tes.",
        en: "Complete `remove_value(head, target)` so it removes the first node whose `value` equals `target` and returns the head of the resulting linked list. Remove only one node. If `target` is not found or the list is empty, the list stays the same. `from_list` and `to_list` are only for the tests.",
      },
      starter: `${helpers}
def remove_value(head, target):
    return head`,
      solution: `${helpers}
def remove_value(head, target):
    if head is None:
        return None
    if head.value == target:
        return head.next
    prev = head
    while prev.next is not None:
        if prev.next.value == target:
            prev.next = prev.next.next
            break
        prev = prev.next
    return head`,
      explanation: {
        id: "Menghapus head berbeda: tidak ada node sebelumnya, jadi kembalikan `head.next`. Untuk node lain, berhentilah satu langkah sebelumnya, lalu lompati node target dengan `prev.next = prev.next.next`.",
        en: "Removing the head is different: there is no node before it, so return `head.next`. For any other node, stop one step before it and skip the target with `prev.next = prev.next.next`.",
      },
      task: {
        type: "code",
        tests: [
          { call: "to_list(remove_value(from_list([1, 2, 3]), 2))", expected: "[1, 3]" },
          { call: "to_list(remove_value(from_list([1, 2, 3]), 1))", expected: "[2, 3]" },
          { call: "to_list(remove_value(from_list([4, 5, 4]), 4))", expected: "[5, 4]", hidden: true },
          { call: "to_list(remove_value(from_list([1, 2]), 9))", expected: "[1, 2]", hidden: true },
          { call: "to_list(remove_value(None, 1))", expected: "[]", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-linked-list-2-unlinked",
      prompt: predict,
      explanation: {
        id: "`head = head.next` membuang node 10 dari linked list. Lalu `head.next = head.next.next` melompati node 30, sehingga sisanya 20 dan 40. Node 10 masih dipegang `old` dan `next`-nya masih menunjuk node 20.",
        en: "`head = head.next` drops node 10 from the linked list. Then `head.next = head.next.next` skips node 30, which leaves 20 and 40. `old` still holds node 10, and its `next` still points to node 20.",
      },
      task: {
        type: "output",
        code: `${node}
fourth = Node(40)
head = Node(10, Node(20, Node(30, fourth)))
old = head
head = head.next
head.next = head.next.next
current = head
while current is not None:
    print(current.value)
    current = current.next
print(old.next.value)`,
      },
    },
    {
      ...base,
      id: "python-linked-list-2-to-tail",
      prompt: {
        id: "Hitung hanya pemanggilan `print()` saat `work(n)` dipanggil sekali, dengan n minimal 1. Berapa jumlahnya untuk n = 6, apa rumusnya, dan bagaimana pertumbuhannya?",
        en: "Count only the `print()` calls when `work(n)` is called once, with n at least 1. How many are there for n = 6, what is the formula, and how does it grow?",
      },
      explanation: {
        id: "Menyisipkan di depan mencetak sekali per node, jadi `n` kali. Berjalan ke node terakhir butuh `n - 1` langkah. Totalnya 2n - 1, dan tumbuh linear.",
        en: "Inserting at the front prints once per node, so `n` times. Walking to the last node takes `n - 1` steps. The total is 2n - 1, which grows linearly.",
      },
      task: {
        type: "complexity",
        code: `${node}
def work(n):
    head = None
    for i in range(n):
        head = Node(i, head)
        print("insert", i)
    current = head
    while current.next is not None:
        print("step")
        current = current.next`,
        call: "work(n)",
        n: 6,
        formula: "2n-1",
        growth: "linear",
      },
    },
  ],
};
