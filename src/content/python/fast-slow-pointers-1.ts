import type { LevelContent } from "../types";

const base = { version: 1, level: "fast-slow-pointers-1" };
const predict = {
  id: "Tulis semua output program, satu baris per `print()`.",
  en: "Write everything the program prints, one line per `print()`.",
};

const node = `class Node:
    def __init__(self, value, next=None):
        self.value = value
        self.next = next
`;

const helpers = `${node}
# back is the index the last node points to, or -1 for no cycle.
def make_list(values, back=-1):
    nodes = [Node(value) for value in values]
    for i in range(1, len(nodes)):
        nodes[i - 1].next = nodes[i]
    if back >= 0:
        nodes[-1].next = nodes[back]
    return nodes[0] if nodes else None
`;

export const fastSlowPointers1: LevelContent = {
  lesson: {
    level: "fast-slow-pointers-1",
    sections: [
      {
        title: { id: "Dua pelari", en: "Two runners" },
        body: {
          id: "Bayangkan dua pelari di lintasan. Yang satu dua kali lebih cepat. Di lintasan lurus, pelari cepat sampai di garis akhir saat pelari lambat baru di tengah. Di lintasan melingkar, pelari cepat akhirnya menyusul pelari lambat dari belakang.\n\nTeknik fast and slow pointers memakai ide itu pada linked list. `slow` maju satu node per putaran, dan `fast` maju dua node. Keduanya hanya dua variabel, jadi memori tambahannya O(1), berapa pun panjang list.",
          en: "Picture two runners on a track. One is twice as fast. On a straight track, the fast runner reaches the finish when the slow one is only halfway. On a circular track, the fast runner eventually catches the slow one from behind.\n\nThe fast and slow pointers technique uses that idea on a linked list. `slow` moves one node per turn, and `fast` moves two nodes. They are only two variables, so the extra memory is O(1), however long the list is.",
        },
      },
      {
        title: { id: "Mencari tengah", en: "Finding the middle" },
        body: {
          id: "Sebelum `fast` melompat, pastikan `fast is not None` dan `fast.next is not None`. Kalau tidak, `fast.next.next` akan error.\n\nTrace program di bawah dengan linked list 1, 2, 3, 4. Setelah putaran pertama, `slow` di 2 dan `fast` di 3. Setelah putaran kedua, `slow` di 3 dan `fast` menjadi `None`. Baris terakhir mencetak `3`.\n\nPada panjang genap ada dua node tengah. Kondisi ini memilih yang kedua. Jika kondisinya `fast.next is not None and fast.next.next is not None`, hasilnya tengah pertama, tetapi list kosong harus diperiksa sendiri.",
          en: "Before `fast` jumps, make sure `fast is not None` and `fast.next is not None`. Otherwise `fast.next.next` fails.\n\nTrace the program below with the linked list 1, 2, 3, 4. After the first turn, `slow` is at 2 and `fast` at 3. After the second turn, `slow` is at 3 and `fast` becomes `None`. The last line prints `3`.\n\nWith an even length there are two middle nodes. This condition picks the second one. With `fast.next is not None and fast.next.next is not None` you get the first middle, but an empty list then needs its own check.",
        },
        code: `${node}
head = None
for v in [4, 3, 2, 1]:
    head = Node(v, head)
slow = head
fast = head
while fast is not None and fast.next is not None:
    slow = slow.next
    fast = fast.next.next
print(slow.value)`,
      },
      {
        title: { id: "Mendeteksi cycle", en: "Detecting a cycle" },
        body: {
          id: "Cycle terjadi jika `next` sebuah node menunjuk kembali ke node sebelumnya. Penelusuran biasa tidak akan pernah sampai ke `None`.\n\nDengan dua penunjuk, ada dua kemungkinan. Jika `fast` sampai ke `None`, tidak ada cycle. Jika `slow is fast` setelah keduanya bergerak, ada cycle. Di dalam cycle, jarak antara keduanya berkurang satu setiap putaran, jadi `fast` tidak bisa melompati `slow` selamanya.\n\nDi program ini node `c` menunjuk kembali ke `b`. Posisi (slow, fast) menjadi (b, c), lalu (c, c). Jadi program mencetak `meet 3`.",
          en: "A cycle happens when the `next` of a node points back to an earlier node. A normal walk never reaches `None`.\n\nWith two pointers there are two outcomes. If `fast` reaches `None`, there is no cycle. If `slow is fast` after both have moved, there is a cycle. Inside the cycle, the gap between them shrinks by one each turn, so `fast` cannot jump past `slow` forever.\n\nIn this program node `c` points back to `b`. The positions (slow, fast) become (b, c) and then (c, c). So the program prints `meet 3`.",
        },
        code: `${node}
c = Node(3)
b = Node(2, c)
a = Node(1, b)
c.next = b
slow = a
fast = a
while True:
    slow = slow.next
    fast = fast.next.next
    if slow is fast:
        break
print("meet", slow.value)`,
      },
      {
        title: { id: "Kesalahan dan ringkasan", en: "Mistakes and summary" },
        body: {
          id: "Kesalahan umum: membandingkan `value` padahal yang harus dibandingkan adalah node, membandingkan sebelum bergerak sehingga langsung dianggap bertemu di `head`, dan lupa memeriksa `fast.next`. Untuk bertanya apakah dua variabel menunjuk node yang sama, pakai `is`.\n\nPerhatikan bahwa titik temu belum tentu awal cycle. Ia hanya pasti berada di dalam cycle. Untuk menghitung panjang cycle, berjalanlah dari titik temu sampai kembali ke sana.\n\nRingkasnya: satu langkah dan dua langkah. Untuk tengah, berhenti saat `fast` tidak bisa melompat. Untuk cycle, berhenti saat bertemu atau saat mencapai `None`. Waktunya O(n).",
          en: "Common mistakes: comparing `value` when you must compare nodes, comparing before moving so they seem to meet at `head`, and forgetting to check `fast.next`. To ask whether two variables point to the same node, use `is`.\n\nNote that the meeting point is not always the start of the cycle. It is only sure to be inside the cycle. To count the cycle length, walk from the meeting point until you return to it.\n\nIn short: one step and two steps. For the middle, stop when `fast` cannot jump. For a cycle, stop when they meet or when you reach `None`. The time is O(n).",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "python-fast-slow-pointers-1-middle",
      prompt: predict,
      explanation: {
        id: "Linked list-nya 20, 30, 40, 50, 60. `slow` maju satu node dan `fast` maju dua node. Setelah putaran pertama `slow` di 30 dan `fast` di 40. Setelah putaran kedua `slow` di 40 dan `fast` di 60, lalu loop berhenti karena `fast.next` bernilai `None`.",
        en: "The linked list is 20, 30, 40, 50, 60. `slow` moves one node and `fast` moves two. After the first turn `slow` is at 30 and `fast` at 40. After the second turn `slow` is at 40 and `fast` at 60, and the loop stops because `fast.next` is `None`.",
      },
      task: {
        type: "output",
        code: `${node}
head = None
for v in range(60, 10, -10):
    head = Node(v, head)
slow = head
fast = head
while fast is not None and fast.next is not None:
    slow = slow.next
    fast = fast.next.next
    print(slow.value, fast.value)`,
      },
    },
    {
      ...base,
      id: "python-fast-slow-pointers-1-meet",
      prompt: {
        id: "`next_pos[i]` adalah posisi setelah posisi `i`. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "`next_pos[i]` is the position that follows position `i`. Fill in the variables right after the given line has run.",
      },
      explanation: {
        id: "Jalurnya 0, 1, 2, 3, 4, 5, lalu kembali ke 2. Pasangan (slow, fast) menjadi (1, 2), (2, 4), (3, 2), lalu (4, 4). Keduanya bertemu di dalam cycle, tetapi bukan di awal cycle.",
        en: "The path is 0, 1, 2, 3, 4, 5 and then back to 2. The pair (slow, fast) becomes (1, 2), (2, 4), (3, 2) and then (4, 4). They meet inside the cycle, but not at its start.",
      },
      task: {
        type: "trace",
        code: `next_pos = [1, 2, 3, 4, 5, 2]
slow = 0
fast = 0
while True:
    slow = next_pos[slow]
    fast = next_pos[next_pos[fast]]
    if slow == fast:
        break
print(slow)`,
        checkpoints: [
          { line: 6, visit: 1, variables: ["slow", "fast"] },
          { line: 6, visit: 3, variables: ["slow", "fast"] },
          { line: 6, visit: 4, variables: ["slow", "fast"] },
        ],
      },
    },
    {
      ...base,
      id: "python-fast-slow-pointers-1-has-cycle",
      prompt: {
        id: "Lengkapi `has_cycle(head)` agar mengembalikan `True` jika mengikuti `next` dari `head` akhirnya kembali ke node yang sudah dikunjungi, dan `False` jika sampai ke `None`. List boleh kosong dan `value` boleh sama. Latih teknik fast dan slow. `make_list` hanya untuk tes.",
        en: "Complete `has_cycle(head)` so it returns `True` when following `next` from `head` eventually returns to a node already visited, and `False` when it reaches `None`. The list may be empty and values may repeat. Practice the fast and slow technique. `make_list` is only for the tests.",
      },
      starter: `${helpers}
def has_cycle(head):
    pass`,
      solution: `${helpers}
def has_cycle(head):
    slow = head
    fast = head
    while fast is not None and fast.next is not None:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            return True
    return False`,
      explanation: {
        id: "Tanpa cycle, `fast` sampai ke `None`. Dengan cycle, `fast` mendekati `slow` satu node per putaran sehingga keduanya pasti bertemu. Bandingkan node dengan `is`, bukan `value`, dan bandingkan setelah keduanya bergerak.",
        en: "Without a cycle, `fast` reaches `None`. With a cycle, `fast` closes in on `slow` by one node per turn, so they must meet. Compare nodes with `is`, not values, and compare after both have moved.",
      },
      task: {
        type: "code",
        tests: [
          { call: "has_cycle(make_list([1, 2, 3], 0))", expected: "True" },
          { call: "has_cycle(make_list([1, 2, 3]))", expected: "False" },
          { call: "has_cycle(None)", expected: "False", hidden: true },
          { call: "has_cycle(make_list([7], 0))", expected: "True", hidden: true },
          { call: "has_cycle(make_list([5, 5, 5, 5]))", expected: "False", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-fast-slow-pointers-1-even-middle",
      prompt: {
        id: "Linked list berisi 2, 4, 6, 8, 10, 12 berurutan tanpa cycle. `slow` dan `fast` mulai di `head`. Apa `slow.value` setelah loop ini selesai?",
        en: "The linked list holds 2, 4, 6, 8, 10, 12 in order, with no cycle. `slow` and `fast` start at `head`. What is `slow.value` after this loop ends?",
      },
      code: `while fast.next is not None and fast.next.next is not None:
    slow = slow.next
    fast = fast.next.next`,
      choices: [
        {
          prompt: { id: "`slow.value`", en: "`slow.value`" },
          options: [
            { id: "4", en: "4" },
            { id: "6", en: "6" },
            { id: "8", en: "8" },
            { id: "10", en: "10" },
          ],
        },
      ],
      explanation: {
        id: "`fast` berpindah dari 2 ke 6 lalu 10. Di node 10, `fast.next.next` bernilai `None` sehingga loop berhenti dengan `slow` di 6, yaitu tengah pertama. Kondisi `fast is not None and fast.next is not None` akan memberi tengah kedua, yaitu 8.",
        en: "`fast` goes from 2 to 6 and then 10. At node 10, `fast.next.next` is `None`, so the loop stops with `slow` at 6, the first middle. The condition `fast is not None and fast.next is not None` would give the second middle, 8.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "python-fast-slow-pointers-1-gap",
      prompt: predict,
      explanation: {
        id: "Sebelum loop `while`, `lead` sudah 2 langkah di depan. Lalu keduanya maju satu langkah sampai `lead` menjadi `None`. `trail` berhenti 2 node dari ujung, yaitu di 6.",
        en: "Before the `while` loop, `lead` is 2 steps ahead. Then both move one step until `lead` is `None`. `trail` stops 2 nodes from the end, at 6.",
      },
      task: {
        type: "output",
        code: `${node}
head = None
for v in [1, 6, 4, 9, 2, 7]:
    head = Node(v, head)
lead = head
trail = head
for i in range(2):
    lead = lead.next
print(lead.value)
while lead is not None:
    lead = lead.next
    trail = trail.next
print(trail.value)`,
      },
    },
    {
      ...base,
      id: "python-fast-slow-pointers-1-cycle-length",
      prompt: {
        id: "Lengkapi `cycle_length(head)` agar mengembalikan banyaknya node di dalam cycle, atau 0 jika tidak ada cycle. `value` boleh sama. List bisa berisi 5000 node, jadi waktunya harus O(n). `make_list` hanya untuk tes.",
        en: "Complete `cycle_length(head)` so it returns the number of nodes inside the cycle, or 0 when there is no cycle. Values may repeat. The list can hold 5000 nodes, so the time must be O(n). `make_list` is only for the tests.",
      },
      starter: `${helpers}
def cycle_length(head):
    pass`,
      solution: `${helpers}
def cycle_length(head):
    slow = head
    fast = head
    while fast is not None and fast.next is not None:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            length = 1
            node = slow.next
            while node is not slow:
                node = node.next
                length += 1
            return length
    return 0`,
      explanation: {
        id: "Setelah `slow` dan `fast` bertemu, node itu pasti berada di cycle. Berjalan dari sana sampai kembali lagi memberi panjangnya. Menyimpan node di list lalu mencarinya dengan `in` butuh O(n²) dan terlalu lambat.",
        en: "Once `slow` and `fast` meet, that node is inside the cycle. Walking from there until you return gives the length. Keeping nodes in a list and searching it with `in` takes O(n²) and is too slow.",
      },
      task: {
        type: "code",
        tests: [
          { call: "cycle_length(make_list([1, 2, 3, 4, 5], 2))", expected: "3" },
          { call: "cycle_length(make_list([1, 2, 3]))", expected: "0" },
          { call: "cycle_length(None)", expected: "0", hidden: true },
          { call: "cycle_length(make_list([9], 0))", expected: "1", hidden: true },
          { call: "cycle_length(make_list([2, 2, 2, 2], 0))", expected: "4", hidden: true },
          { call: "cycle_length(make_list(range(5000), 10))", expected: "4990", hidden: true },
        ],
      },
    },
  ],
};
