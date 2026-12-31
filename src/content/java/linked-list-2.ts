import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "linked-list-2" };
const predict = {
  id: "Tulis semua output program, satu baris per IO.println().",
  en: "Write everything the program prints, one line per IO.println().",
};

const node = `class Node {
    int value;
    Node next;

    Node(int value, Node next) {
        this.value = value;
        this.next = next;
    }
}
`;

const helpers = `${node}
Node fromArray(int[] values) {
    Node head = null;
    for (int i = values.length - 1; i >= 0; i--) {
        head = new Node(values[i], head);
    }
    return head;
}

List<Integer> toList(Node head) {
    List<Integer> values = new ArrayList<>();
    for (Node current = head; current != null; current = current.next) {
        values.add(current.value);
    }
    return values;
}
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
          id: "Untuk menyisipkan `added` setelah `prev`, lakukan dua langkah. Pertama, `added.next = prev.next` supaya node baru memegang sisa list. Kedua, `prev.next = added`. Jika urutannya dibalik, `added` menunjuk dirinya sendiri.\n\nUntuk menghapus node setelah `prev`, tulis `prev.next = prev.next.next`. Node itu dilompati dan tidak lagi bisa dicapai dari `head`.\n\nHead tidak punya node sebelumnya. Untuk menghapusnya, tulis `head = head.next`. Di program ini, baris 13 dan 14 menyisipkan 2, baris 15 menghapus 1, lalu loop mencetak `2` dan `3`.",
          en: "To insert `added` after `prev`, take two steps. First, `added.next = prev.next`, so the new node holds the rest of the list. Second, `prev.next = added`. In the reverse order, `added` ends up pointing to itself.\n\nTo delete the node after `prev`, write `prev.next = prev.next.next`. That node is skipped and can no longer be reached from `head`.\n\nThe head has no node before it. To delete it, write `head = head.next`. In this program, lines 13 and 14 insert 2, line 15 deletes 1, and the loop then prints `2` and `3`.",
        },
        code: `${node}
void main() {
    Node head = new Node(1, new Node(3, null));
    Node added = new Node(2, head.next);
    head.next = added;
    head = head.next;
    for (Node current = head; current != null; current = current.next) {
        IO.println(current.value);
    }
}`,
      },
      {
        title: { id: "Membalik list", en: "Reversing a list" },
        body: {
          id: "Membalik linked list memakai tiga variabel. `prev` adalah bagian yang sudah terbalik, `current` node yang sedang diproses, dan `rest` menyimpan sisanya.\n\nDi setiap putaran: simpan `rest`, arahkan `current.next` ke `prev`, majukan `prev`, lalu majukan `current`. Baris 15 harus berjalan sebelum baris 16, kalau tidak sisa list hilang.\n\nTrace: putaran pertama membuat `prev` berisi 1, putaran kedua berisi 2 lalu 1. Saat `current` menjadi `null`, `prev` adalah head baru. Baris 20 mencetak `2 1`.",
          en: "Reversing a linked list uses three variables. `prev` is the part already reversed, `current` is the node being processed, and `rest` keeps the remainder.\n\nOn every turn: save `rest`, point `current.next` at `prev`, move `prev` forward, then move `current` forward. Line 15 must run before line 16, or the rest of the list is lost.\n\nTrace: after the first turn `prev` holds 1, after the second it holds 2 and then 1. When `current` becomes `null`, `prev` is the new head. Line 20 prints `2 1`.",
        },
        code: `${node}
void main() {
    Node current = new Node(1, new Node(2, null));
    Node prev = null;
    while (current != null) {
        Node rest = current.next;
        current.next = prev;
        prev = current;
        current = rest;
    }
    IO.println(prev.value + " " + prev.next.value);
}`,
      },
      {
        title: { id: "Biaya dibanding ArrayList", en: "Cost compared with an ArrayList" },
        body: {
          id: "Jika kamu sudah memegang node yang tepat, menyisipkan atau menghapus setelahnya adalah O(1). Di depan `ArrayList`, `add(0, x)` dan `remove(0)` menggeser semua elemen, jadi O(n).\n\nTetapi mencari posisinya di linked list tetap O(n), sedangkan `ArrayList` membaca index dengan `get(i)` dalam O(1). Setiap node juga menyimpan referensi tambahan. Jadi pilih sesuai operasi yang paling sering.",
          en: "If you already hold the right node, inserting or deleting after it is O(1). At the front of an `ArrayList`, `add(0, x)` and `remove(0)` move every element, so they are O(n).\n\nBut finding the position in a linked list is still O(n), while an `ArrayList` reads an index with `get(i)` in O(1). Every node also stores an extra reference. So choose by the operation you do most.",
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
      id: "java-linked-list-2-insert",
      prompt: predict,
      explanation: {
        id: "`added.next` lebih dulu menunjuk node 4, baru `head.next` menunjuk `added`. Urutannya menjadi 1, 2, 4. Node baru disisipkan di tengah, bukan di ujung.",
        en: "`added.next` first points to node 4, and then `head.next` points to `added`. The order becomes 1, 2, 4. The new node goes into the middle, not at the end.",
      },
      task: {
        type: "output",
        code: `${node}
void main() {
    Node head = new Node(1, new Node(4, null));
    Node added = new Node(2, null);
    added.next = head.next;
    head.next = added;
    for (Node current = head; current != null; current = current.next) {
        IO.println(current.value);
    }
}`,
      },
    },
    {
      ...base,
      id: "java-linked-list-2-wrong-order",
      prompt: { id: "Apa yang dicetak program ini?", en: "What does this program print?" },
      code: `${node}
void main() {
    Node head = new Node(1, new Node(3, null));
    Node added = new Node(2, null);
    head.next = added;
    added.next = head.next;
    Node current = head;
    for (int step = 0; step < 4; step++) {
        IO.println(current.value);
        current = current.next;
    }
}`,
      choices: [
        {
          prompt: { id: "Output, satu nilai per baris", en: "Output, one value per line" },
          options: [
            { id: "1, 2, 3, lalu NullPointerException", en: "1, 2, 3, then NullPointerException" },
            { id: "1, 2, 2, 2", en: "1, 2, 2, 2" },
            { id: "1, 2, 3, 3", en: "1, 2, 3, 3" },
            { id: "1, 3, 2, 2", en: "1, 3, 2, 2" },
          ],
        },
      ],
      explanation: {
        id: "Setelah `head.next = added`, `head.next` adalah node baru itu sendiri. Jadi `added.next = head.next` membuat node itu menunjuk dirinya sendiri. Sambungan ke node 3 sudah hilang. Dengan loop `while (current != null)`, program ini tidak akan pernah selesai.",
        en: "After `head.next = added`, `head.next` is the new node itself. So `added.next = head.next` makes that node point to itself. The link to node 3 is already lost. With a `while (current != null)` loop, this program would never end.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "java-linked-list-2-trace-reverse",
      version: 2,
      prompt: {
        id: "Program ini membalik linked list 4, 5, 6. `front` adalah nilai di depan bagian yang sudah dibalik, `ahead` adalah nilai node yang belum diproses (-1 jika sudah habis). `kondisi ? a : b` berarti `a` jika kondisinya benar, selain itu `b`. Isi nilainya setelah baris yang diminta selesai dijalankan.",
        en: "This program reverses the linked list 4, 5, 6. `front` is the value at the front of the reversed part, `ahead` is the value of the next node to process (-1 when none is left). `condition ? a : b` means `a` when the condition is true, otherwise `b`. Fill them in right after the given line has run.",
      },
      explanation: {
        id: "Tiap putaran menyimpan `current.next` di `rest`, membalik satu panah, lalu memajukan `prev` dan `current`. `front` bergerak 4, 5, 6, sedangkan `ahead` bergerak 5, 6, -1. Setelah loop, `prev` adalah head yang baru.",
        en: "Each turn saves `current.next` in `rest`, turns one arrow around and then moves `prev` and `current` forward. `front` goes 4, 5, 6 and `ahead` goes 5, 6, -1. After the loop, `prev` is the new head.",
      },
      task: {
        type: "trace",
        code: `${node}
void main() {
    Node current = new Node(4, new Node(5, new Node(6, null)));
    Node prev = null;
    int front = 0;
    int ahead = 4;
    while (current != null) {
        Node rest = current.next;
        current.next = prev;
        prev = current;
        current = rest;
        front = prev.value;
        ahead = current == null ? -1 : current.value;
    }
    IO.println(prev.value + " " + prev.next.value);
}`,
        checkpoints: [
          { line: 22, visit: 1, variables: ["front", "ahead"] },
          { line: 22, visit: 2, variables: ["front", "ahead"] },
          { line: 22, visit: 3, variables: ["front", "ahead"] },
        ],
      },
    },
    {
      ...base,
      id: "java-linked-list-2-remove",
      prompt: {
        id: "Lengkapi `removeValue(head, target)` agar menghapus node pertama yang `value`-nya sama dengan `target`, lalu mengembalikan head dari linked list hasilnya. Hanya satu node yang dihapus. Jika `target` tidak ada atau list kosong, list tidak berubah. `fromArray` dan `toList` hanya untuk tes.",
        en: "Complete `removeValue(head, target)` so it removes the first node whose `value` equals `target` and returns the head of the resulting linked list. Remove only one node. If `target` is not found or the list is empty, the list stays the same. `fromArray` and `toList` are only for the tests.",
      },
      starter: `${helpers}
Node removeValue(Node head, int target) {
    return head;
}`,
      solution: `${helpers}
Node removeValue(Node head, int target) {
    if (head == null) return null;
    if (head.value == target) return head.next;
    Node prev = head;
    while (prev.next != null) {
        if (prev.next.value == target) {
            prev.next = prev.next.next;
            break;
        }
        prev = prev.next;
    }
    return head;
}`,
      explanation: {
        id: "Menghapus head berbeda: tidak ada node sebelumnya, jadi kembalikan `head.next`. Untuk node lain, berhentilah satu langkah sebelumnya, lalu lompati node target dengan `prev.next = prev.next.next`.",
        en: "Removing the head is different: there is no node before it, so return `head.next`. For any other node, stop one step before it and skip the target with `prev.next = prev.next.next`.",
      },
      task: {
        type: "code",
        tests: [
          { call: "toList(removeValue(fromArray(new int[]{1, 2, 3}), 2))", expected: "List.of(1, 3)" },
          { call: "toList(removeValue(fromArray(new int[]{1, 2, 3}), 1))", expected: "List.of(2, 3)" },
          { call: "toList(removeValue(fromArray(new int[]{4, 5, 4}), 4))", expected: "List.of(5, 4)", hidden: true },
          { call: "toList(removeValue(fromArray(new int[]{1, 2}), 9))", expected: "List.of(1, 2)", hidden: true },
          { call: "toList(removeValue(null, 1))", expected: "List.of()", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-linked-list-2-unlinked",
      prompt: predict,
      explanation: {
        id: "`head = head.next` membuang node 10 dari linked list. Lalu `head.next = head.next.next` melompati node 30, sehingga sisanya 20 dan 40. Node 10 masih dipegang `old` dan `next`-nya masih menunjuk node 20.",
        en: "`head = head.next` drops node 10 from the linked list. Then `head.next = head.next.next` skips node 30, which leaves 20 and 40. `old` still holds node 10, and its `next` still points to node 20.",
      },
      task: {
        type: "output",
        code: `${node}
void main() {
    Node fourth = new Node(40, null);
    Node head = new Node(10, new Node(20, new Node(30, fourth)));
    Node old = head;
    head = head.next;
    head.next = head.next.next;
    for (Node current = head; current != null; current = current.next) {
        IO.println(current.value);
    }
    IO.println(old.next.value);
}`,
      },
    },
    {
      ...base,
      id: "java-linked-list-2-to-tail",
      prompt: {
        id: "Hitung hanya pemanggilan `IO.println()` saat `work(n)` dipanggil sekali, dengan n minimal 1. Berapa jumlahnya untuk n = 6, apa rumusnya, dan bagaimana pertumbuhannya?",
        en: "Count only the `IO.println()` calls when `work(n)` is called once, with n at least 1. How many are there for n = 6, what is the formula, and how does it grow?",
      },
      explanation: {
        id: "Menyisipkan di depan mencetak sekali per node, jadi `n` kali. Berjalan ke node terakhir butuh `n - 1` langkah. Totalnya 2n - 1, dan tumbuh linear.",
        en: "Inserting at the front prints once per node, so `n` times. Walking to the last node takes `n - 1` steps. The total is 2n - 1, which grows linearly.",
      },
      task: {
        type: "complexity",
        code: `${node}
void work(int n) {
    Node head = null;
    for (int i = 0; i < n; i++) {
        head = new Node(i, head);
        IO.println("insert " + i);
    }
    Node current = head;
    while (current.next != null) {
        IO.println("step");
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
      id: "java-linked-list-2-append-tail",
      prompt: predict,
      ...varying(
        [1, 5, 9],
        (int) => [int(1, 3), int(4, 6), int(7, 9)],
        ([x, y, z]) => ({
          explanation: {
            id: `Loop memeriksa \`last.next\`, jadi ia berhenti di node terakhir, yaitu ${y}, bukan di \`null\`. Node baru disambung ke \`next\` milik node itu, sehingga list menjadi ${x}, ${y}, ${z}.`,
            en: `The loop checks \`last.next\`, so it stops on the last node, ${y}, not on \`null\`. The new node is linked to the \`next\` of that node, so the list becomes ${x}, ${y}, ${z}.`,
          },
          task: {
            type: "output",
            code: `${node}
void main() {
    Node head = new Node(${x}, new Node(${y}, null));
    Node last = head;
    while (last.next != null) {
        last = last.next;
    }
    last.next = new Node(${z}, null);
    for (Node current = head; current != null; current = current.next) {
        IO.println(current.value);
    }
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-linked-list-2-delete-tail",
      prompt: predict,
      ...varying(
        [1, 4, 8, 12],
        (int) => [int(1, 3), int(4, 6), int(7, 9), int(10, 12)],
        ([a, b, c, d]) => ({
          explanation: {
            id: `\`prev.next.next\` bernilai \`null\` saat \`prev\` berada di node sebelum node terakhir, yaitu ${c}. Menulis \`prev.next = null\` melepas ${d}. Yang tercetak adalah ${a}, ${b}, ${c}, lalu tail ${c}.`,
            en: `\`prev.next.next\` is \`null\` when \`prev\` is on the node before the last one, ${c}. Writing \`prev.next = null\` removes ${d}. The program prints ${a}, ${b}, ${c}, then tail ${c}.`,
          },
          task: {
            type: "output",
            code: `${node}
void main() {
    Node head = new Node(${a}, new Node(${b}, new Node(${c}, new Node(${d}, null))));
    Node prev = head;
    while (prev.next.next != null) {
        prev = prev.next;
    }
    prev.next = null;
    for (Node current = head; current != null; current = current.next) {
        IO.println(current.value);
    }
    IO.println("tail " + prev.value);
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-linked-list-2-swap-front",
      prompt: predict,
      ...varying(
        [3, 5, 7],
        (int) => [int(1, 3), int(4, 6), int(7, 9)],
        ([a, b, c]) => ({
          explanation: {
            id: `Node pertama dibuat menunjuk node ketiga, node kedua dibuat menunjuk node pertama, lalu \`head\` pindah ke node kedua. Dua node terdepan bertukar tempat: ${b}, ${a}, ${c}.`,
            en: `The first node is made to point to the third, the second is made to point to the first, and then \`head\` moves to the second node. The two front nodes swap places: ${b}, ${a}, ${c}.`,
          },
          task: {
            type: "output",
            code: `${node}
void main() {
    Node head = new Node(${a}, new Node(${b}, new Node(${c}, null)));
    Node second = head.next;
    head.next = second.next;
    second.next = head;
    head = second;
    for (Node current = head; current != null; current = current.next) {
        IO.println(current.value);
    }
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-linked-list-2-trace-sorted-insert",
      prompt: {
        id: "Program ini menyisipkan `x` ke linked list yang terurut. `at` adalah nilai node `prev`, `after` adalah nilai node tepat setelah node baru. Isi nilainya setelah baris yang diminta selesai dijalankan.",
        en: "This program inserts `x` into a sorted linked list. `at` is the value of the node `prev`, `after` is the value of the node right after the new one. Fill them in right after the given line has run.",
      },
      ...varying(
        [1, 4, 5, 10, 7],
        (int) => [int(1, 2), int(3, 4), int(5, 6), int(10, 11), int(7, 9)],
        ([a, b, c, d, x]) => ({
          explanation: {
            id: `Loop maju selama nilai node berikutnya masih lebih kecil dari ${x}. \`prev\` pindah ke ${b}, lalu ke ${c}, dan berhenti karena ${d} tidak lebih kecil. Node baru disisipkan di antara ${c} dan ${d}, jadi \`after\` bernilai ${d}.`,
            en: `The loop moves on while the next value is still smaller than ${x}. \`prev\` goes to ${b}, then to ${c}, and stops because ${d} is not smaller. The new node goes between ${c} and ${d}, so \`after\` is ${d}.`,
          },
          task: {
            type: "trace",
            code: `${node}
void main() {
    Node head = new Node(${a}, new Node(${b}, new Node(${c}, new Node(${d}, null))));
    int x = ${x};
    Node prev = head;
    int at = prev.value;
    while (prev.next != null && prev.next.value < x) {
        prev = prev.next;
        at = prev.value;
    }
    Node added = new Node(x, prev.next);
    prev.next = added;
    int after = added.next.value;
    IO.println(at + " " + x + " " + after);
}`,
            checkpoints: [
              { line: 18, visit: 1, variables: ["at"] },
              { line: 18, visit: 2, variables: ["at"] },
              { line: 22, visit: 1, variables: ["at", "after"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-linked-list-2-trace-remove-all",
      prompt: {
        id: "Program ini menghapus semua node bernilai `target` setelah head. `removed` menghitung node yang dihapus, `at` adalah nilai node `prev`. Isi nilainya setelah baris yang diminta selesai dijalankan.",
        en: "This program deletes every node with the value `target` after the head. `removed` counts the deleted nodes, `at` is the value of the node `prev`. Fill them in right after the given line has run.",
      },
      ...varying(
        [3, 6, 7],
        (int) => [int(1, 3), int(4, 6), int(7, 9)],
        ([h, t, k]) => ({
          explanation: {
            id: `Setelah menghapus, \`prev\` tidak maju, karena \`prev.next\` sekarang node lain yang belum diperiksa. Itu sebabnya dua ${t} yang berurutan sama-sama terhapus: \`at\` tetap ${h} selama dua putaran, baru menjadi ${k}.`,
            en: `After a deletion \`prev\` does not move, because \`prev.next\` is now another node that is not checked yet. That is why both ${t} nodes in a row are deleted: \`at\` stays ${h} for two turns and only then becomes ${k}.`,
          },
          task: {
            type: "trace",
            code: `${node}
void main() {
    Node head = new Node(${h}, new Node(${t}, new Node(${t}, new Node(${k}, null))));
    int target = ${t};
    Node prev = head;
    int removed = 0;
    int at = prev.value;
    while (prev.next != null) {
        if (prev.next.value == target) {
            prev.next = prev.next.next;
            removed++;
        } else {
            prev = prev.next;
        }
        at = prev.value;
    }
    IO.println(removed + " " + at);
}`,
            checkpoints: [
              { line: 24, visit: 1, variables: ["removed", "at"] },
              { line: 24, visit: 2, variables: ["removed", "at"] },
              { line: 24, visit: 3, variables: ["removed", "at"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-linked-list-2-save-too-late",
      prompt: {
        id: "Pembalikan linked list ini menyimpan `rest` terlambat. Apa yang dicetak?",
        en: "This linked list reversal saves `rest` too late. What does it print?",
      },
      code: `${node}
void main() {
    Node current = new Node(1, new Node(2, new Node(3, null)));
    Node prev = null;
    while (current != null) {
        current.next = prev;
        Node rest = current.next;
        prev = current;
        current = rest;
    }
    for (Node node = prev; node != null; node = node.next) {
        IO.println(node.value);
    }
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
        id: "`current.next` sudah diganti dengan `prev` sebelum disimpan, jadi `rest` berisi `prev`, yaitu `null` pada putaran pertama. Loop berhenti setelah satu putaran, dan `prev` hanya berisi node 1.",
        en: "`current.next` is already replaced by `prev` before it is saved, so `rest` holds `prev`, which is `null` on the first turn. The loop stops after one turn and `prev` holds only node 1.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "java-linked-list-2-cost",
      prompt: {
        id: "Sebuah linked list berisi n node. Kamu punya `head`, dan `prev` yang menunjuk sebuah node di tengah. Tidak ada referensi ke node terakhir. Pilih biaya waktu tiap operasi.",
        en: "A linked list has n nodes. You have `head`, and `prev` which refers to a node in the middle. There is no reference to the last node. Pick the time cost of each operation.",
      },
      choices: [
        {
          prompt: { id: "Menghapus node setelah `prev`", en: "Deleting the node after `prev`" },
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
        id: "Menghapus setelah `prev` hanya menulis satu `next`, berapa pun panjang list. Menambah di ujung juga satu penulisan, tetapi node terakhir harus dicari dulu dengan berjalan dari `head`, sehingga O(n).",
        en: "Deleting after `prev` writes a single `next`, however long the list is. Adding at the end is also one write, but the last node must first be found by walking from `head`, so it is O(n).",
      },
      task: { type: "choice", answers: [0, 1] },
    },
    {
      ...base,
      id: "java-linked-list-2-dedupe",
      prompt: {
        id: "Lengkapi `removeDuplicates(head)`. Linked list sudah terurut naik. Sisakan satu node untuk tiap nilai dan kembalikan head. List kosong tetap kosong. `fromArray` dan `toList` hanya untuk tes.",
        en: "Complete `removeDuplicates(head)`. The linked list is sorted in ascending order. Keep one node for each value and return the head. An empty list stays empty. `fromArray` and `toList` are only for the tests.",
      },
      starter: `${helpers}
Node removeDuplicates(Node head) {
    return head;
}`,
      solution: `${helpers}
Node removeDuplicates(Node head) {
    Node current = head;
    while (current != null && current.next != null) {
        if (current.next.value == current.value) {
            current.next = current.next.next;
        } else {
            current = current.next;
        }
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
          { call: "toList(removeDuplicates(fromArray(new int[]{1, 1, 2})))", expected: "List.of(1, 2)" },
          { call: "toList(removeDuplicates(fromArray(new int[]{1, 2, 3})))", expected: "List.of(1, 2, 3)" },
          { call: "toList(removeDuplicates(null))", expected: "List.of()", hidden: true },
          { call: "toList(removeDuplicates(fromArray(new int[]{5, 5, 5, 5})))", expected: "List.of(5)", hidden: true },
          { call: "toList(removeDuplicates(fromArray(new int[]{1, 2, 2, 3, 3})))", expected: "List.of(1, 2, 3)", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-linked-list-2-insert-at-bug",
      prompt: {
        id: "`insertAt(head, index, value)` seharusnya menyisipkan node baru sehingga berada di posisi `index` (dihitung dari 0), lalu mengembalikan head. `index` berkisar dari 0 sampai panjang list. Kode ini salah untuk sebagian `index`. Temukan dan perbaiki. `fromArray` dan `toList` hanya untuk tes.",
        en: "`insertAt(head, index, value)` should insert a new node so that it ends up at position `index` (counted from 0), then return the head. `index` goes from 0 to the length of the list. This code is wrong for some `index`. Find the bug and fix it. `fromArray` and `toList` are only for the tests.",
      },
      starter: `${helpers}
Node insertAt(Node head, int index, int value) {
    Node prev = head;
    for (int i = 1; i < index; i++) {
        prev = prev.next;
    }
    prev.next = new Node(value, prev.next);
    return head;
}`,
      solution: `${helpers}
Node insertAt(Node head, int index, int value) {
    if (index == 0) return new Node(value, head);
    Node prev = head;
    for (int i = 1; i < index; i++) {
        prev = prev.next;
    }
    prev.next = new Node(value, prev.next);
    return head;
}`,
      explanation: {
        id: "Posisi 0 tidak punya node sebelumnya. Kode lama malah menyisipkan setelah head, dan gagal pada list kosong. Untuk `index` 0, kembalikan node baru yang menunjuk head lama.",
        en: "Position 0 has no node before it. The old code inserts after the head instead, and it fails on an empty list. For `index` 0, return a new node that points to the old head.",
      },
      task: {
        type: "code",
        tests: [
          { call: "toList(insertAt(fromArray(new int[]{1, 3}), 1, 2))", expected: "List.of(1, 2, 3)" },
          { call: "toList(insertAt(fromArray(new int[]{2, 3}), 0, 1))", expected: "List.of(1, 2, 3)" },
          { call: "toList(insertAt(null, 0, 7))", expected: "List.of(7)", hidden: true },
          { call: "toList(insertAt(fromArray(new int[]{1, 2}), 2, 3))", expected: "List.of(1, 2, 3)", hidden: true },
          { call: "toList(insertAt(fromArray(new int[]{5}), 0, 4))", expected: "List.of(4, 5)", hidden: true },
        ],
      },
    },
  ],
};
