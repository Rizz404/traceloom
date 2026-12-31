import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "linked-list-1" };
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
`;

export const linkedList1: LevelContent = {
  lesson: {
    level: "linked-list-1",
    sections: [
      {
        title: { id: "Rantai petunjuk", en: "A chain of clues" },
        body: {
          id: "Bayangkan berburu harta. Setiap petunjuk berisi satu hadiah kecil dan alamat petunjuk berikutnya. Kamu hanya tahu alamat petunjuk pertama.\n\nLinked list bekerja begitu. Setiap node menyimpan `value` dan `next`, yaitu referensi ke node berikutnya. Node pertama disebut `head`. Node terakhir punya `next` bernilai `null`, artinya tidak ada lanjutan.\n\nDi sini node dibuat dari class kecil bernama `Node`. Bagian `Node(int value, Node next)` disebut constructor: ia berjalan saat `new Node(...)` dan menyimpan nilainya di `this`, yaitu node itu sendiri. `new Node(3, null)` membuat node tanpa lanjutan, dan `head.next.value` membaca berantai dengan titik.",
          en: "Think of a treasure hunt. Every clue holds a small prize and the address of the next clue. You only know the address of the first one.\n\nA linked list works like that. Every node stores a `value` and `next`, a reference to the following node. The first node is called `head`. The last node has `next` set to `null`, which means nothing follows.\n\nHere nodes come from a small class named `Node`. The part `Node(int value, Node next)` is called a constructor: it runs on `new Node(...)` and stores the values in `this`, which is the node itself. `new Node(3, null)` makes a node with nothing after it, and `head.next.value` reads in a chain with dots.",
        },
        code: `${node}
void main() {
    Node third = new Node(3, null);
    Node second = new Node(2, third);
    Node head = new Node(1, second);
    IO.println(head.value);
    IO.println(head.next.value);
    IO.println(head.next.next.next);
}`,
      },
      {
        title: { id: "Menelusuri list", en: "Walking the list" },
        body: {
          id: "Untuk mengunjungi semua node, pakai variabel yang bergerak. Mulai dari `head`, baca nilainya, lalu pindah dengan `current = current.next`. Berhenti saat `current` bernilai `null`.\n\nTrace program di bawah. Baris 14 membuat `current` menunjuk `head`. Baris 16 mencetak 5, lalu baris 17 pindah ke node kedua. Baris 16 mencetak 7, lalu baris 17 membuat `current` menjadi `null`. Kondisi baris 15 salah, dan baris 19 mencetak `5`, karena `head` tidak pernah dipindahkan.",
          en: "To visit every node, use a moving variable. Start at `head`, read the value, then move with `current = current.next`. Stop when `current` is `null`.\n\nTrace the program below. Line 14 points `current` at `head`. Line 16 prints 5, and line 17 moves to the second node. Line 16 prints 7, and line 17 makes `current` equal `null`. The condition on line 15 is false, and line 19 prints `5`, because `head` was never moved.",
        },
        code: `${node}
void main() {
    Node second = new Node(7, null);
    Node head = new Node(5, second);
    Node current = head;
    while (current != null) {
        IO.println(current.value);
        current = current.next;
    }
    IO.println(head.value);
}`,
      },
      {
        title: { id: "Tidak ada index", en: "No index" },
        body: {
          id: "Array bisa langsung memberi `xs[2]`. Linked list tidak bisa, karena node tidak disimpan berdasarkan nomor urut. Untuk mencapai node ketiga, kamu harus melewati yang pertama dan kedua.\n\nAkibatnya, mengambil elemen ke-k butuh sekitar k langkah. Pada kasus terburuk, kamu berjalan melewati seluruh list, jadi biayanya O(n).",
          en: "An array can give you `xs[2]` right away. A linked list cannot, because nodes are not stored by position number. To reach the third node, you have to pass the first and the second.\n\nSo getting the element at position k takes about k steps. In the worst case you walk the whole list, so the cost is O(n).",
        },
      },
      {
        title: { id: "Referensi dan kehilangan head", en: "References and losing the head" },
        body: {
          id: "Variabel tidak menyalin node. Ia hanya menunjuk. Jika `a` dan `b` menunjuk node yang sama, perubahan lewat `b.value` terlihat juga dari `a.value`.\n\nSebaliknya, `b = b.next` hanya memindahkan `b`. List tidak berubah. Yang mengubah list adalah menulis ke field, misalnya `b.next = null`.\n\nHati-hati memindahkan `head` sendiri. Kalau tidak ada variabel lain yang menyimpan node pertama, node di depan tidak bisa dicapai lagi. Karena itu kita menelusuri dengan `current`.",
          en: "A variable does not copy a node. It only refers to it. If `a` and `b` refer to the same node, a change through `b.value` also shows up in `a.value`.\n\nOn the other hand, `b = b.next` only moves `b`. The list stays the same. What changes the list is writing to a field, such as `b.next = null`.\n\nBe careful about moving `head` itself. If no other variable keeps the first node, the front nodes can no longer be reached. That is why we walk with `current`.",
        },
      },
      {
        title: { id: "Ringkasan", en: "Summary" },
        body: {
          id: "Saat membaca kode linked list, gambar kotak dan panah. Beri label variabel pada kotak yang ditunjuknya. Pindahkan label saat variabel diisi ulang, dan ubah panah hanya saat `next` ditulis.\n\nPeriksa `null` sebelum membaca `value` atau `next`, termasuk saat list kosong. Membaca field dari `null` menimbulkan `NullPointerException`.\n\nContoh cepat: `head` menunjuk 5 yang menunjuk 7. Setelah `current = head.next`, `current.value` adalah 7, sedangkan `head.value` tetap 5.",
          en: "When you read linked list code, draw boxes and arrows. Label each box with the variables that refer to it. Move a label when a variable is assigned, and change an arrow only when `next` is written.\n\nCheck for `null` before you read `value` or `next`, including when the list is empty. Reading a field of `null` raises `NullPointerException`.\n\nA quick example: `head` refers to 5, which points to 7. After `current = head.next`, `current.value` is 7, while `head.value` is still 5.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "java-linked-list-1-walk",
      prompt: predict,
      explanation: {
        id: "`current` mulai di `head`, lalu pindah mengikuti `next`, bukan mengikuti urutan pembuatan node. Jadi outputnya 8, 5, 3. Loop berhenti saat `current` bernilai `null`, sehingga `IO.println` terakhir mencetak null.",
        en: "`current` starts at `head` and then follows `next`, not the order in which the nodes were created. So the output is 8, 5, 3. The loop stops when `current` is `null`, so the last `IO.println` shows null.",
      },
      task: {
        type: "output",
        code: `${node}
void main() {
    Node last = new Node(3, null);
    Node head = new Node(8, new Node(5, last));
    Node current = head;
    while (current != null) {
        IO.println(current.value);
        current = current.next;
    }
    IO.println(current);
}`,
      },
    },
    {
      ...base,
      id: "java-linked-list-1-same-node",
      prompt: { id: "Apa yang dicetak program ini?", en: "What does this program print?" },
      code: `${node}
void main() {
    Node second = new Node(2, null);
    Node head = new Node(1, second);
    Node other = head.next;
    other.value = 9;
    IO.println(second.value + " " + head.next.value);
}`,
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
      id: "java-linked-list-1-trace-sum",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Untuk `current`, tulis null jika tidak menunjuk node.",
        en: "Fill in the variables right after the given line has run. For `current`, write null when it refers to no node.",
      },
      explanation: {
        id: "Setiap putaran menambahkan `value` node saat ini, lalu pindah ke node berikutnya. Setelah node terakhir, `current.next` bernilai `null`, jadi `current` menjadi `null` dan `total` tetap 13.",
        en: "Each turn adds the `value` of the current node and then moves to the next one. After the last node, `current.next` is `null`, so `current` becomes `null` and `total` stays at 13.",
      },
      task: {
        type: "trace",
        code: `${node}
void main() {
    Node third = new Node(7, null);
    Node second = new Node(4, third);
    Node current = new Node(2, second);
    int total = 0;
    while (current != null) {
        total += current.value;
        current = current.next;
    }
    IO.println(total);
}`,
        checkpoints: [
          { line: 17, visit: 1, variables: ["total"] },
          { line: 17, visit: 2, variables: ["total"] },
          { line: 18, visit: 3, variables: ["current", "total"] },
        ],
      },
    },
    {
      ...base,
      id: "java-linked-list-1-value-at",
      prompt: {
        id: "Lengkapi `valueAt(head, index)` agar mengembalikan `value` node ke-`index`, dihitung dari 0. `index` adalah bilangan bulat 0 atau lebih. Jika list tidak sepanjang itu atau kosong (`head` bernilai `null`), kembalikan `null`. `fromArray` hanya membantu membuat list untuk tes.",
        en: "Complete `valueAt(head, index)` so it returns the `value` of the node at position `index`, counted from 0. `index` is a whole number, 0 or more. Return `null` when the list is not that long or is empty (`head` is `null`). `fromArray` only helps to build lists for the tests.",
      },
      starter: `${helpers}
Integer valueAt(Node head, int index) {
    return null;
}`,
      solution: `${helpers}
Integer valueAt(Node head, int index) {
    Node current = head;
    for (int step = 0; step < index && current != null; step++) {
        current = current.next;
    }
    if (current == null) return null;
    return current.value;
}`,
      explanation: {
        id: "Linked list tidak punya akses lewat index, jadi kamu harus melangkah `index` kali dari `head`. Periksa `null` sebelum membaca `next` atau `value`, karena `index` bisa melewati ujung list. Return type `Integer` dipakai supaya method bisa mengembalikan `null`.",
        en: "A linked list has no access by index, so you have to take `index` steps from `head`. Check for `null` before reading `next` or `value`, because `index` can pass the end of the list. The return type is `Integer` so that the method can return `null`.",
      },
      task: {
        type: "code",
        tests: [
          { call: "valueAt(fromArray(new int[]{4, 7, 9}), 1)", expected: "7" },
          { call: "valueAt(fromArray(new int[]{4, 7, 9}), 0)", expected: "4" },
          { call: "valueAt(fromArray(new int[]{4, 7, 9}), 3)", expected: "null", hidden: true },
          { call: "valueAt(null, 0)", expected: "null", hidden: true },
          { call: "valueAt(fromArray(new int[]{5, 0}), 1)", expected: "0", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-linked-list-1-lost-head",
      prompt: predict,
      explanation: {
        id: "Loop memindahkan `head` sampai node terakhir, yaitu 35. `first` masih menunjuk node pertama, jadi list masih bisa dijangkau lewat `first`. Dari `head` sendiri, node 15 dan 25 tidak bisa dicapai lagi.",
        en: "The loop moves `head` to the last node, which is 35. `first` still refers to the first node, so the list can still be reached through `first`. From `head` itself, nodes 15 and 25 can no longer be reached.",
      },
      task: {
        type: "output",
        code: `${node}
void main() {
    Node c = new Node(35, null);
    Node b = new Node(25, c);
    Node head = new Node(15, b);
    Node first = head;
    while (head.next != null) {
        head = head.next;
    }
    IO.println(head.value);
    IO.println(first.value);
    IO.println(first.next.value);
}`,
      },
    },
    {
      ...base,
      id: "java-linked-list-1-variable-none",
      prompt: { id: "Apa yang dicetak program ini?", en: "What does this program print?" },
      code: `${node}
void main() {
    Node head = new Node(1, new Node(2, new Node(3, new Node(4, null))));
    Node pointer = head.next;
    pointer = null;
    int count = 0;
    for (Node current = head; current != null; current = current.next) {
        count++;
    }
    IO.println(count);
}`,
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
        id: "`pointer = null` hanya mengganti apa yang ditunjuk variabel `pointer`. `head.next` tidak diubah, jadi list tetap punya empat node. Untuk memutus list, kamu harus menulis `head.next = null`.",
        en: "`pointer = null` only changes what the variable `pointer` refers to. `head.next` is not touched, so the list still has four nodes. To cut the list you would have to write `head.next = null`.",
      },
      task: { type: "choice", answers: [3] },
    },
    {
      ...base,
      id: "java-linked-list-1-link-later",
      prompt: predict,
      ...varying(
        [5, 9, 3],
        (int) => [int(1, 3), int(4, 6), int(7, 9)],
        ([x, y, z]) => ({
          explanation: {
            id: `Urutan list ditentukan oleh \`next\`, bukan oleh urutan pembuatan node. \`a.next\` menunjuk \`c\`, lalu \`c.next\` menunjuk \`b\`, jadi outputnya ${x}, ${z}, ${y}. \`b.next\` tetap \`null\` sehingga loop berhenti di \`b\`.`,
            en: `The order of a list is set by \`next\`, not by the order the nodes were created. \`a.next\` points to \`c\` and \`c.next\` points to \`b\`, so the output is ${x}, ${z}, ${y}. \`b.next\` stays \`null\`, so the loop stops at \`b\`.`,
          },
          task: {
            type: "output",
            code: `${node}
void main() {
    Node a = new Node(${x}, null);
    Node b = new Node(${y}, null);
    Node c = new Node(${z}, null);
    a.next = c;
    c.next = b;
    for (Node current = a; current != null; current = current.next) {
        IO.println(current.value);
    }
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-linked-list-1-before-last",
      prompt: predict,
      ...varying(
        [6, 14, 21],
        (int) => [int(1, 9), int(10, 19), int(20, 29)],
        ([x, y, z]) => ({
          explanation: {
            id: `Kondisinya memeriksa \`current.next\`, jadi loop berhenti saat \`current\` berada di node terakhir, sebelum nilainya dicetak di dalam loop. Loop hanya mencetak ${x} dan ${y}. Baris setelah loop mencetak last ${z}.`,
            en: `The condition checks \`current.next\`, so the loop stops while \`current\` is on the last node, before that value is printed inside the loop. The loop prints only ${x} and ${y}. The line after the loop prints last ${z}.`,
          },
          task: {
            type: "output",
            code: `${node}
void main() {
    Node current = new Node(${x}, new Node(${y}, new Node(${z}, null)));
    while (current.next != null) {
        IO.println(current.value);
        current = current.next;
    }
    IO.println("last " + current.value);
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-linked-list-1-trace-max",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "Fill in the variables right after the given line has run.",
      },
      ...varying(
        [3, 7, 2],
        (int) => [int(3, 5), int(6, 9), int(1, 2)],
        ([x, y, z]) => ({
          explanation: {
            id: `\`best\` dibandingkan dengan setiap node. Ia menjadi ${x}, lalu ${y}. Node terakhir bernilai ${z}, lebih kecil, jadi \`best\` tetap ${y}. \`best\` menyimpan nilai terbesar, bukan nilai terakhir.`,
            en: `\`best\` is compared with every node. It becomes ${x} and then ${y}. The last node holds ${z}, which is smaller, so \`best\` stays ${y}. \`best\` keeps the largest value, not the last one.`,
          },
          task: {
            type: "trace",
            code: `${node}
void main() {
    Node third = new Node(${z}, null);
    Node second = new Node(${y}, third);
    Node current = new Node(${x}, second);
    int best = 0;
    while (current != null) {
        if (current.value > best) best = current.value;
        current = current.next;
    }
    IO.println(best);
}`,
            checkpoints: [
              { line: 18, visit: 1, variables: ["best"] },
              { line: 18, visit: 2, variables: ["best"] },
              { line: 18, visit: 3, variables: ["best"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-linked-list-1-same-value",
      prompt: {
        id: "Untuk object, `==` bernilai `true` hanya jika kedua sisi menunjuk node yang sama. Apa yang dicetak program ini?",
        en: "For objects, `==` is `true` only when both sides refer to the same node. What does this program print?",
      },
      code: `${node}
void main() {
    Node a = new Node(5, null);
    Node b = new Node(5, null);
    Node c = a;
    IO.println((a == b) + " " + (a == c));
}`,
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
        id: "`a` dan `b` adalah dua node berbeda yang kebetulan isinya sama, jadi `a == b` bernilai `false`. `c = a` tidak membuat node baru, sehingga `a == c` bernilai `true`.",
        en: "`a` and `b` are two different nodes that happen to hold the same content, so `a == b` is `false`. `c = a` creates no new node, so `a == c` is `true`.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "java-linked-list-1-cut-through-alias",
      prompt: { id: "Apa yang dicetak program ini?", en: "What does this program print?" },
      code: `${node}
void main() {
    Node third = new Node(3, null);
    Node head = new Node(1, new Node(2, third));
    Node middle = head.next;
    middle.next = null;
    int count = 0;
    for (Node current = head; current != null; current = current.next) {
        count++;
    }
    IO.println(count + " " + third.value);
}`,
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
        id: "`middle` menunjuk node kedua yang asli. Menulis `middle.next = null` mengubah node itu, jadi dari `head` hanya ada dua node. Node ketiga tidak hilang karena variabel `third` masih menunjuknya.",
        en: "`middle` refers to the real second node. Writing `middle.next = null` changes that node, so only two nodes are reachable from `head`. The third node is not gone, because the variable `third` still refers to it.",
      },
      task: { type: "choice", answers: [0] },
    },
    {
      ...base,
      id: "java-linked-list-1-build-front",
      prompt: predict,
      ...varying(
        [1, 4, 9],
        (int) => [int(1, 3), int(4, 6), int(7, 9)],
        ([x, y, z]) => ({
          explanation: {
            id: `Setiap putaran membuat node baru yang menunjuk \`head\` lama, lalu \`head\` pindah ke node baru. Angka yang masuk terakhir, ${z}, berada paling depan, jadi outputnya ${z}, ${y}, ${x}.`,
            en: `Every turn creates a new node that points to the old \`head\`, and \`head\` moves to the new node. The number added last, ${z}, ends up in front, so the output is ${z}, ${y}, ${x}.`,
          },
          task: {
            type: "output",
            code: `${node}
void main() {
    Node head = null;
    for (int value : new int[]{${x}, ${y}, ${z}}) {
        head = new Node(value, head);
    }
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
      id: "java-linked-list-1-trace-digits",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "Fill in the variables right after the given line has run.",
      },
      ...varying(
        [1, 6, 7],
        (int) => [int(1, 3), int(4, 6), int(7, 9)],
        ([x, y, z]) => ({
          explanation: {
            id: `Tiap node menggeser \`number\` satu digit ke kiri dengan mengali 10, lalu menambah \`value\`. Jadi \`number\` menjadi ${x}, lalu ${10 * x + y}, lalu ${100 * x + 10 * y + z}. Digit mengikuti urutan \`next\` dari depan.`,
            en: `Each node shifts \`number\` one digit to the left by multiplying by 10 and then adds its \`value\`. So \`number\` becomes ${x}, then ${10 * x + y}, then ${100 * x + 10 * y + z}. The digits follow the \`next\` order from the front.`,
          },
          task: {
            type: "trace",
            code: `${node}
void main() {
    Node third = new Node(${z}, null);
    Node second = new Node(${y}, third);
    Node current = new Node(${x}, second);
    int number = 0;
    while (current != null) {
        number = number * 10 + current.value;
        current = current.next;
    }
    IO.println(number);
}`,
            checkpoints: [
              { line: 17, visit: 1, variables: ["number"] },
              { line: 17, visit: 2, variables: ["number"] },
              { line: 17, visit: 3, variables: ["number"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-linked-list-1-count-above",
      prompt: {
        id: "Lengkapi `countAbove(head, limit)` agar mengembalikan banyaknya node yang `value`-nya lebih besar dari `limit`. `value` yang sama dengan `limit` tidak dihitung. List kosong (`head` bernilai `null`) menghasilkan 0. `fromArray` hanya untuk tes.",
        en: "Complete `countAbove(head, limit)` so it returns how many nodes have a `value` greater than `limit`. A `value` equal to `limit` does not count. An empty list (`head` is `null`) gives 0. `fromArray` is only for the tests.",
      },
      starter: `${helpers}
int countAbove(Node head, int limit) {
    return 0;
}`,
      solution: `${helpers}
int countAbove(Node head, int limit) {
    int count = 0;
    for (Node current = head; current != null; current = current.next) {
        if (current.value > limit) count++;
    }
    return count;
}`,
      explanation: {
        id: "Telusuri semua node, dan naikkan `count` hanya jika `value` lebih besar dari `limit`. Kondisi `current != null` membuat node terakhir ikut diperiksa dan aman untuk list kosong.",
        en: "Walk every node and raise `count` only when the `value` is greater than `limit`. The condition `current != null` also checks the last node and is safe for an empty list.",
      },
      task: {
        type: "code",
        tests: [
          { call: "countAbove(fromArray(new int[]{4, 9, 2, 7}), 3)", expected: "3" },
          { call: "countAbove(fromArray(new int[]{5, 5}), 5)", expected: "0" },
          { call: "countAbove(null, 1)", expected: "0", hidden: true },
          { call: "countAbove(fromArray(new int[]{-1, -5}), -3)", expected: "1", hidden: true },
          { call: "countAbove(fromArray(new int[]{1, 8}), 0)", expected: "2", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-linked-list-1-contains-bug",
      prompt: {
        id: "`contains(head, target)` seharusnya mengembalikan `true` jika ada node yang `value`-nya sama dengan `target`, selain itu `false` (juga untuk list kosong). Kode ini salah. Temukan dan perbaiki. `fromArray` hanya untuk tes.",
        en: "`contains(head, target)` should return `true` when some node has a `value` equal to `target`, otherwise `false` (also for an empty list). This code is wrong. Find the bug and fix it. `fromArray` is only for the tests.",
      },
      starter: `${helpers}
boolean contains(Node head, int target) {
    for (Node current = head; current != null; current = current.next) {
        if (current.value == target) {
            return true;
        } else {
            return false;
        }
    }
    return false;
}`,
      solution: `${helpers}
boolean contains(Node head, int target) {
    for (Node current = head; current != null; current = current.next) {
        if (current.value == target) return true;
    }
    return false;
}`,
      explanation: {
        id: "Cabang `else` mengembalikan `false` di node pertama, jadi node lain tidak pernah diperiksa. `false` baru boleh dikembalikan setelah loop selesai.",
        en: "The `else` branch returns `false` at the first node, so no other node is ever checked. `false` may only be returned after the loop has finished.",
      },
      task: {
        type: "code",
        tests: [
          { call: "contains(fromArray(new int[]{3, 8}), 8)", expected: "true" },
          { call: "contains(fromArray(new int[]{3, 8}), 5)", expected: "false" },
          { call: "contains(null, 1)", expected: "false", hidden: true },
          { call: "contains(fromArray(new int[]{1, 2, 6}), 6)", expected: "true", hidden: true },
          { call: "contains(fromArray(new int[]{4}), 4)", expected: "true", hidden: true },
        ],
      },
    },
  ],
};
