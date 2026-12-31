import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "fast-slow-pointers-1" };
const predict = {
  id: "Tulis semua output program, satu baris per `IO.println()`.",
  en: "Write everything the program prints, one line per `IO.println()`.",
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
// back is the index the last node points to, or -1 for no cycle.
Node makeList(int[] values, int back) {
    Node[] nodes = new Node[values.length];
    for (int i = values.length - 1; i >= 0; i--) {
        nodes[i] = new Node(values[i], i + 1 < values.length ? nodes[i + 1] : null);
    }
    if (back >= 0) {
        nodes[values.length - 1].next = nodes[back];
    }
    return values.length > 0 ? nodes[0] : null;
}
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
          id: "Sebelum `fast` melompat, pastikan `fast != null` dan `fast.next != null`. Kalau tidak, `fast.next.next` berhenti dengan `NullPointerException`.\n\nTrace program di bawah dengan linked list 1, 2, 3, 4. Setelah putaran pertama, `slow` di 2 dan `fast` di 3. Setelah putaran kedua, `slow` di 3 dan `fast` menjadi `null`. Program mencetak `3`.\n\nPada panjang genap ada dua node tengah. Kondisi ini memilih yang kedua. Jika kondisinya `fast.next != null && fast.next.next != null`, hasilnya tengah pertama, tetapi list kosong harus diperiksa sendiri.",
          en: "Before `fast` jumps, make sure `fast != null` and `fast.next != null`. Otherwise `fast.next.next` stops with `NullPointerException`.\n\nTrace the program below with the linked list 1, 2, 3, 4. After the first turn, `slow` is at 2 and `fast` at 3. After the second turn, `slow` is at 3 and `fast` becomes `null`. The program prints `3`.\n\nWith an even length there are two middle nodes. This condition picks the second one. With `fast.next != null && fast.next.next != null` you get the first middle, but an empty list then needs its own check.",
        },
        code: `${node}
void main() {
    Node head = null;
    for (int v = 4; v >= 1; v--) {
        head = new Node(v, head);
    }
    Node slow = head;
    Node fast = head;
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
    }
    IO.println(slow.value);
}`,
      },
      {
        title: { id: "Mendeteksi cycle", en: "Detecting a cycle" },
        body: {
          id: "Cycle terjadi jika `next` sebuah node menunjuk kembali ke node sebelumnya. Penelusuran biasa tidak akan pernah sampai ke `null`.\n\nDengan dua penunjuk, ada dua kemungkinan. Jika `fast` sampai ke `null`, tidak ada cycle. Jika `slow == fast` setelah keduanya bergerak, ada cycle. Di dalam cycle, jarak antara keduanya berkurang satu setiap putaran, jadi `fast` tidak bisa melompati `slow` selamanya.\n\nDi program ini node `c` menunjuk kembali ke `b`. Loop `do while` bergerak dulu, baru membandingkan. Posisi (slow, fast) menjadi (b, c), lalu (c, c). Jadi program mencetak `meet 3`.",
          en: "A cycle happens when the `next` of a node points back to an earlier node. A normal walk never reaches `null`.\n\nWith two pointers there are two outcomes. If `fast` reaches `null`, there is no cycle. If `slow == fast` after both have moved, there is a cycle. Inside the cycle, the gap between them shrinks by one each turn, so `fast` cannot jump past `slow` forever.\n\nIn this program node `c` points back to `b`. The `do while` loop moves first and compares afterwards. The positions (slow, fast) become (b, c) and then (c, c). So the program prints `meet 3`.",
        },
        code: `${node}
void main() {
    Node c = new Node(3, null);
    Node b = new Node(2, c);
    Node a = new Node(1, b);
    c.next = b;
    Node slow = a;
    Node fast = a;
    do {
        slow = slow.next;
        fast = fast.next.next;
    } while (slow != fast);
    IO.println("meet " + slow.value);
}`,
      },
      {
        title: { id: "Kesalahan dan ringkasan", en: "Mistakes and summary" },
        body: {
          id: "Kesalahan umum: membandingkan `value` padahal yang harus dibandingkan adalah node, membandingkan sebelum bergerak sehingga langsung dianggap bertemu di `head`, dan lupa memeriksa `fast.next`. Untuk dua variabel object, `==` bertanya apakah keduanya menunjuk object yang sama. Itu yang kita mau di sini.\n\nPerhatikan bahwa titik temu belum tentu awal cycle. Ia hanya pasti berada di dalam cycle. Untuk menghitung panjang cycle, berjalanlah dari titik temu sampai kembali ke sana.\n\nRingkasnya: satu langkah dan dua langkah. Untuk tengah, berhenti saat `fast` tidak bisa melompat. Untuk cycle, berhenti saat bertemu atau saat mencapai `null`. Waktunya O(n).",
          en: "Common mistakes: comparing `value` when you must compare nodes, comparing before moving so they seem to meet at `head`, and forgetting to check `fast.next`. For two object variables, `==` asks whether both point to the same object. That is what we want here.\n\nNote that the meeting point is not always the start of the cycle. It is only sure to be inside the cycle. To count the cycle length, walk from the meeting point until you return to it.\n\nIn short: one step and two steps. For the middle, stop when `fast` cannot jump. For a cycle, stop when they meet or when you reach `null`. The time is O(n).",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "java-fast-slow-pointers-1-middle",
      prompt: predict,
      explanation: {
        id: "Linked list-nya 20, 30, 40, 50, 60. `slow` maju satu node dan `fast` maju dua node. Setelah putaran pertama `slow` di 30 dan `fast` di 40. Setelah putaran kedua `slow` di 40 dan `fast` di 60, lalu loop berhenti karena `fast.next` bernilai `null`.",
        en: "The linked list is 20, 30, 40, 50, 60. `slow` moves one node and `fast` moves two. After the first turn `slow` is at 30 and `fast` at 40. After the second turn `slow` is at 40 and `fast` at 60, and the loop stops because `fast.next` is `null`.",
      },
      task: {
        type: "output",
        code: `${node}
void main() {
    Node head = null;
    for (int v = 60; v >= 20; v -= 10) {
        head = new Node(v, head);
    }
    Node slow = head;
    Node fast = head;
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
        IO.println(slow.value + " " + fast.value);
    }
}`,
      },
    },
    {
      ...base,
      id: "java-fast-slow-pointers-1-meet",
      prompt: {
        id: "`nextPos[i]` adalah posisi setelah posisi `i`. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "`nextPos[i]` is the position that follows position `i`. Fill in the variables right after the given line has run.",
      },
      explanation: {
        id: "Jalurnya 0, 1, 2, 3, 4, 5, lalu kembali ke 2. Pasangan (slow, fast) menjadi (1, 2), (2, 4), (3, 2), lalu (4, 4). Keduanya bertemu di dalam cycle, tetapi bukan di awal cycle.",
        en: "The path is 0, 1, 2, 3, 4, 5 and then back to 2. The pair (slow, fast) becomes (1, 2), (2, 4), (3, 2) and then (4, 4). They meet inside the cycle, but not at its start.",
      },
      task: {
        type: "trace",
        code: `void main() {
    int[] nextPos = {1, 2, 3, 4, 5, 2};
    int slow = 0;
    int fast = 0;
    do {
        slow = nextPos[slow];
        fast = nextPos[nextPos[fast]];
    } while (slow != fast);
    IO.println(slow);
}`,
        checkpoints: [
          { line: 7, visit: 1, variables: ["slow", "fast"] },
          { line: 7, visit: 3, variables: ["slow", "fast"] },
          { line: 7, visit: 4, variables: ["slow", "fast"] },
        ],
      },
    },
    {
      ...base,
      id: "java-fast-slow-pointers-1-has-cycle",
      prompt: {
        id: "Lengkapi `hasCycle(Node head)` agar mengembalikan `true` jika mengikuti `next` dari `head` akhirnya kembali ke node yang sudah dikunjungi, dan `false` jika sampai ke `null`. List boleh kosong dan `value` boleh sama. Latih teknik fast dan slow. `makeList` hanya untuk tes.",
        en: "Complete `hasCycle(Node head)` so it returns `true` when following `next` from `head` eventually returns to a node already visited, and `false` when it reaches `null`. The list may be empty and values may repeat. Practice the fast and slow technique. `makeList` is only for the tests.",
      },
      starter: `${helpers}
boolean hasCycle(Node head) {
    return false;
}`,
      solution: `${helpers}
boolean hasCycle(Node head) {
    Node slow = head;
    Node fast = head;
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
        if (slow == fast) {
            return true;
        }
    }
    return false;
}`,
      explanation: {
        id: "Tanpa cycle, `fast` sampai ke `null`. Dengan cycle, `fast` mendekati `slow` satu node per putaran sehingga keduanya pasti bertemu. Bandingkan node dengan `==`, bukan `value`, dan bandingkan setelah keduanya bergerak.",
        en: "Without a cycle, `fast` reaches `null`. With a cycle, `fast` closes in on `slow` by one node per turn, so they must meet. Compare nodes with `==`, not values, and compare after both have moved.",
      },
      task: {
        type: "code",
        tests: [
          { call: "hasCycle(makeList(new int[]{1, 2, 3}, 0))", expected: "true" },
          { call: "hasCycle(makeList(new int[]{1, 2, 3}, -1))", expected: "false" },
          { call: "hasCycle(null)", expected: "false", hidden: true },
          { call: "hasCycle(makeList(new int[]{7}, 0))", expected: "true", hidden: true },
          { call: "hasCycle(makeList(new int[]{5, 5, 5, 5}, -1))", expected: "false", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-fast-slow-pointers-1-even-middle",
      prompt: {
        id: "Linked list berisi 2, 4, 6, 8, 10, 12 berurutan tanpa cycle. `slow` dan `fast` mulai di `head`. Apa `slow.value` setelah loop di `main` selesai?",
        en: "The linked list holds 2, 4, 6, 8, 10, 12 in order, with no cycle. `slow` and `fast` start at `head`. What is `slow.value` after the loop in `main` ends?",
      },
      code: `${node}
void main() {
    Node head = null;
    for (int v = 12; v >= 2; v -= 2) {
        head = new Node(v, head);
    }
    Node slow = head;
    Node fast = head;
    while (fast.next != null && fast.next.next != null) {
        slow = slow.next;
        fast = fast.next.next;
    }
}`,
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
        id: "`fast` berpindah dari 2 ke 6 lalu 10. Di node 10, `fast.next.next` bernilai `null` sehingga loop berhenti dengan `slow` di 6, yaitu tengah pertama. Kondisi `fast != null && fast.next != null` akan memberi tengah kedua, yaitu 8.",
        en: "`fast` goes from 2 to 6 and then 10. At node 10, `fast.next.next` is `null`, so the loop stops with `slow` at 6, the first middle. The condition `fast != null && fast.next != null` would give the second middle, 8.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "java-fast-slow-pointers-1-gap",
      prompt: predict,
      explanation: {
        id: "Linked list-nya 7, 2, 9, 4, 6, 1. Sebelum loop `while`, `lead` sudah 2 langkah di depan, di 9. Lalu keduanya maju satu langkah sampai `lead` menjadi `null`. `trail` berhenti 2 node dari ujung, yaitu di 6.",
        en: "The linked list is 7, 2, 9, 4, 6, 1. Before the `while` loop, `lead` is 2 steps ahead, at 9. Then both move one step until `lead` is `null`. `trail` stops 2 nodes from the end, at 6.",
      },
      task: {
        type: "output",
        code: `${node}
void main() {
    int[] values = {1, 6, 4, 9, 2, 7};
    Node head = null;
    for (int v : values) {
        head = new Node(v, head);
    }
    Node lead = head;
    Node trail = head;
    for (int i = 0; i < 2; i++) {
        lead = lead.next;
    }
    IO.println(lead.value);
    while (lead != null) {
        lead = lead.next;
        trail = trail.next;
    }
    IO.println(trail.value);
}`,
      },
    },
    {
      ...base,
      id: "java-fast-slow-pointers-1-cycle-length",
      prompt: {
        id: "Lengkapi `cycleLength(Node head)` agar mengembalikan banyaknya node di dalam cycle, atau 0 jika tidak ada cycle. `value` boleh sama. List bisa berisi 5000 node, jadi waktunya harus O(n). `makeList` hanya untuk tes.",
        en: "Complete `cycleLength(Node head)` so it returns the number of nodes inside the cycle, or 0 when there is no cycle. Values may repeat. The list can hold 5000 nodes, so the time must be O(n). `makeList` is only for the tests.",
      },
      starter: `${helpers}
int cycleLength(Node head) {
    return 0;
}`,
      solution: `${helpers}
int cycleLength(Node head) {
    Node slow = head;
    Node fast = head;
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
        if (slow == fast) {
            int length = 1;
            for (Node node = slow.next; node != slow; node = node.next) {
                length++;
            }
            return length;
        }
    }
    return 0;
}`,
      explanation: {
        id: "Setelah `slow` dan `fast` bertemu, node itu pasti berada di cycle. Berjalan dari sana sampai kembali lagi memberi panjangnya. Menyimpan node di `ArrayList` lalu mencarinya dengan `contains` butuh O(n²) dan terlalu lambat.",
        en: "Once `slow` and `fast` meet, that node is inside the cycle. Walking from there until you return gives the length. Keeping nodes in an `ArrayList` and searching it with `contains` takes O(n²) and is too slow.",
      },
      task: {
        type: "code",
        tests: [
          { call: "cycleLength(makeList(new int[]{1, 2, 3, 4, 5}, 2))", expected: "3" },
          { call: "cycleLength(makeList(new int[]{1, 2, 3}, -1))", expected: "0" },
          { call: "cycleLength(null)", expected: "0", hidden: true },
          { call: "cycleLength(makeList(new int[]{9}, 0))", expected: "1", hidden: true },
          { call: "cycleLength(makeList(new int[]{2, 2, 2, 2}, 0))", expected: "4", hidden: true },
          { call: "cycleLength(makeList(IntStream.range(0, 5000).toArray(), 10))", expected: "4990", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-fast-slow-pointers-1-fast-end",
      prompt: predict,
      ...varying(
        [3, 4, 5],
        (int) => [int(1, 9), int(2, 9), int(0, 1) * 2 + 5],
        ([start, step, n]) => {
          const values = Array.from({ length: n + 1 }, (_, i) => start + i * step);
          const half = (n - 1) / 2;
          return {
            explanation: {
              id: `Pada list dengan panjang ganjil (${n} node), \`fast\` berhenti di node terakhir, ${values[n - 1]}, dan \`slow\` tepat di tengah, ${values[half]}. Pada panjang genap (${n + 1} node), \`fast\` melompat keluar list menjadi \`null\`, dan \`slow\` berada di tengah kedua, ${values[half + 1]}.`,
              en: `With an odd length (${n} nodes), \`fast\` stops on the last node, ${values[n - 1]}, and \`slow\` is exactly in the middle, ${values[half]}. With an even length (${n + 1} nodes), \`fast\` jumps off the list and becomes \`null\`, and \`slow\` is on the second middle, ${values[half + 1]}.`,
            },
            task: {
              type: "output",
              code: `${node}
void show(int[] values) {
    Node head = null;
    for (int i = values.length - 1; i >= 0; i--) {
        head = new Node(values[i], head);
    }
    Node slow = head;
    Node fast = head;
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
    }
    if (fast == null) {
        IO.println(slow.value + " null");
    } else {
        IO.println(slow.value + " " + fast.value);
    }
}

void main() {
    show(new int[]{${values.slice(0, n).join(", ")}});
    show(new int[]{${values.join(", ")}});
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-fast-slow-pointers-1-delete-middle",
      prompt: predict,
      ...varying(
        [1, 5],
        (int) => [int(1, 9), int(1, 9)],
        ([s, d]) => {
          const values = [3, 0, 5, 1, 4, 2].map((k) => s + k * d);
          return {
            explanation: {
              id: `\`prev\` selalu berada satu node di belakang \`slow\`. Loop berhenti dengan \`slow\` di node keempat, ${values[3]}, yaitu tengah kedua dari 6 node. \`prev.next = slow.next\` melewati node itu, jadi ${values[3]} tidak dicetak.`,
              en: `\`prev\` always stays one node behind \`slow\`. The loop stops with \`slow\` on the fourth node, ${values[3]}, the second middle of 6 nodes. \`prev.next = slow.next\` skips that node, so ${values[3]} is not printed.`,
            },
            task: {
              type: "output",
              code: `${node}
void main() {
    int[] values = {${values.join(", ")}};
    Node head = null;
    for (int i = values.length - 1; i >= 0; i--) {
        head = new Node(values[i], head);
    }
    Node prev = null;
    Node slow = head;
    Node fast = head;
    while (fast != null && fast.next != null) {
        prev = slow;
        slow = slow.next;
        fast = fast.next.next;
    }
    prev.next = slow.next;
    for (Node current = head; current != null; current = current.next) {
        IO.println(current.value);
    }
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-fast-slow-pointers-1-three-steps",
      prompt: predict,
      ...varying(
        [6, 2, 11],
        (int) => [int(1, 9), int(2, 5), int(7, 12)],
        ([start, step, n]) => {
          const values = Array.from({ length: n }, (_, i) => start + i * step);
          const turns = Math.floor(n / 3);
          return {
            explanation: {
              id: `Di sini \`fast\` maju tiga node setiap \`slow\` maju satu, jadi \`slow\` berhenti di sekitar sepertiga list, bukan di tengah. Loop berjalan ${turns} kali, dan \`slow\` berada di index ${turns}, yaitu ${values[turns]}.`,
              en: `Here \`fast\` moves three nodes each time \`slow\` moves one, so \`slow\` stops about a third of the way, not in the middle. The loop runs ${turns} times, and \`slow\` is at index ${turns}, which holds ${values[turns]}.`,
            },
            task: {
              type: "output",
              code: `${node}
void main() {
    int[] values = {${values.join(", ")}};
    Node head = null;
    for (int i = values.length - 1; i >= 0; i--) {
        head = new Node(values[i], head);
    }
    Node slow = head;
    Node fast = head;
    while (fast != null && fast.next != null && fast.next.next != null) {
        slow = slow.next;
        fast = fast.next.next.next;
    }
    IO.println(slow.value);
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-fast-slow-pointers-1-cycle-start",
      prompt: {
        id: "`nextPos[i]` adalah posisi setelah posisi `i`. Setelah `slow` dan `fast` bertemu, penunjuk `a` mulai dari 0 dan `b` dari titik temu, lalu keduanya maju SATU langkah sampai bertemu. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "`nextPos[i]` is the position that follows position `i`. After `slow` and `fast` meet, pointer `a` starts at 0 and `b` at the meeting point, then both move ONE step until they meet. Fill in the variables right after the given line has run.",
      },
      ...varying(
        [5, 2],
        (int) => [int(3, 6), int(1, 6)],
        ([tail, extra]) => {
          const size = tail + extra;
          const next = Array.from({ length: tail + size }, (_, i) => (i + 1 < tail + size ? i + 1 : tail));
          const code = `void main() {
    int[] nextPos = {${next.join(", ")}};
    int slow = 0;
    int fast = 0;
    do {
        slow = nextPos[slow];
        fast = nextPos[nextPos[fast]];
    } while (slow != fast);
    int a = 0;
    int b = slow;
    while (a != b) {
        a = nextPos[a];
        b = nextPos[b];
    }
    IO.println(a);
}`;
          const line = code.split("\n").indexOf("        b = nextPos[b];") + 1;
          return {
            explanation: {
              id: `\`slow\` dan \`fast\` bertemu di posisi ${size}, masih di tengah cycle. Dari sana, \`b\` dan \`a\` yang sama-sama maju satu langkah bertemu di posisi ${tail}, yaitu awal cycle. Ini berlaku untuk bentuk list apa pun yang punya cycle.`,
              en: `\`slow\` and \`fast\` meet at position ${size}, somewhere inside the cycle. From there, \`b\` and \`a\`, both moving one step, meet at position ${tail}, the start of the cycle. This works for any list shape that has a cycle.`,
            },
            task: {
              type: "trace",
              code,
              checkpoints: [
                { line, visit: 1, variables: ["a", "b"] },
                { line, visit: 2, variables: ["a", "b"] },
                { line, visit: 3, variables: ["a", "b"] },
              ],
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-fast-slow-pointers-1-first-half-sum",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "Fill in the variables right after the given line has run.",
      },
      ...varying(
        [2, 9, 4, 6, 3, 8, 1],
        (int) => Array.from({ length: 7 }, () => int(1, 9)),
        (values) => {
          const code = `${node}
void main() {
    int[] values = {${values.join(", ")}};
    Node head = null;
    for (int i = values.length - 1; i >= 0; i--) {
        head = new Node(values[i], head);
    }
    Node slow = head;
    Node fast = head;
    int sum = 0;
    while (fast != null && fast.next != null) {
        int v = slow.value;
        sum += v;
        slow = slow.next;
        fast = fast.next.next;
    }
    IO.println(sum);
}`;
          const line = code.split("\n").indexOf("        sum += v;") + 1;
          return {
            explanation: {
              id: `\`slow\` dibaca sebelum maju, jadi \`sum\` mengumpulkan node di depan tengah. Loop berjalan 3 kali untuk 7 node, sehingga hasil akhirnya ${values[0] + values[1] + values[2]}. Node tengah, ${values[3]}, tidak ikut dijumlahkan.`,
              en: `\`slow\` is read before it moves, so \`sum\` collects the nodes before the middle. The loop runs 3 times for 7 nodes, so the final result is ${values[0] + values[1] + values[2]}. The middle node, ${values[3]}, is not added.`,
            },
            task: {
              type: "trace",
              code,
              checkpoints: [
                { line, visit: 1, variables: ["v", "sum"] },
                { line, visit: 2, variables: ["v", "sum"] },
                { line, visit: 3, variables: ["v", "sum"] },
              ],
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-fast-slow-pointers-1-two-bugs",
      prompt: {
        id: "Dua method deteksi cycle di bawah ini salah. `slow` dan `fast` mulai di `head`.",
        en: "Both cycle detection methods below are wrong. `slow` and `fast` start at `head`.",
      },
      code: `${node}
boolean checkA(Node head) {
    Node slow = head;
    Node fast = head;
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
        if (fast != null && slow.value == fast.value) {
            return true;
        }
    }
    return false;
}

boolean checkB(Node head) {
    Node slow = head;
    Node fast = head;
    while (fast != null && fast.next != null) {
        if (slow == fast) {
            return true;
        }
        slow = slow.next;
        fast = fast.next.next;
    }
    return false;
}

void main() {}`,
      choices: [
        {
          prompt: { id: "Hasil `checkA` untuk list 4, 7, 4, 7, 4 tanpa cycle", en: "Result of `checkA` for the list 4, 7, 4, 7, 4 with no cycle" },
          options: [
            { id: "`false`", en: "`false`" },
            { id: "Loop tidak pernah berhenti", en: "The loop never ends" },
            { id: "`true`", en: "`true`" },
          ],
        },
        {
          prompt: { id: "List mana yang membuat `checkB` mengembalikan `true`?", en: "For which lists does `checkB` return `true`?" },
          options: [
            { id: "Hanya list yang punya cycle", en: "Only lists with a cycle" },
            { id: "Semua list dengan minimal 2 node", en: "Every list with at least 2 nodes" },
            { id: "Hanya list dengan panjang genap", en: "Only lists of even length" },
            { id: "Tidak ada list", en: "No list" },
          ],
        },
      ],
      explanation: {
        id: "`checkA` membandingkan `value`, jadi dua node berbeda yang sama-sama berisi 4 dianggap bertemu pada putaran kedua. `checkB` membandingkan sebelum bergerak, padahal keduanya mulai di node yang sama, jadi langsung `true` begitu loop dimasuki.",
        en: "`checkA` compares `value`, so two different nodes that both hold 4 count as a meeting in the second turn. `checkB` compares before moving, but both start on the same node, so it returns `true` as soon as the loop is entered.",
      },
      task: { type: "choice", answers: [2, 1] },
    },
    {
      ...base,
      id: "java-fast-slow-pointers-1-turns",
      prompt: {
        id: "`slow` maju 1 node dan `fast` maju 2 node per putaran.",
        en: "`slow` moves 1 node and `fast` moves 2 nodes per turn.",
      },
      choices: [
        {
          prompt: { id: "Keduanya sudah di dalam cycle berisi 10 node. Dengan mengikuti `next`, `fast` perlu 7 langkah untuk sampai ke node `slow`. Berapa putaran lagi sampai bertemu?", en: "Both are inside a cycle of 10 nodes. Following `next`, `fast` is 7 steps behind the node of `slow`. How many more turns until they meet?" },
          options: [
            { id: "3", en: "3" },
            { id: "4", en: "4" },
            { id: "10", en: "10" },
            { id: "7", en: "7" },
          ],
        },
        {
          prompt: { id: "List tanpa cycle berisi 9 node. Berapa kali loop pencari tengah berjalan?", en: "A list with no cycle has 9 nodes. How many times does the middle finding loop run?" },
          options: [
            { id: "5", en: "5" },
            { id: "8", en: "8" },
            { id: "4", en: "4" },
            { id: "9", en: "9" },
          ],
        },
      ],
      explanation: {
        id: "Setiap putaran, `fast` mendekat tepat 1 langkah (maju 2, sementara `slow` maju 1), jadi jarak 7 habis dalam 7 putaran. Pada 9 node, `fast` berada di index 0, 2, 4, 6, 8, yaitu 4 kali melompat.",
        en: "Each turn `fast` gains exactly 1 step (it moves 2 while `slow` moves 1), so a gap of 7 is gone in 7 turns. With 9 nodes, `fast` is at index 0, 2, 4, 6, 8, which is 4 jumps.",
      },
      task: { type: "choice", answers: [3, 2] },
    },
    {
      ...base,
      id: "java-fast-slow-pointers-1-happy",
      prompt: {
        id: "Ganti sebuah angka dengan jumlah kuadrat digitnya, berulang-ulang (19 menjadi 82, lalu 68, 100, 1). Angka disebut happy jika akhirnya mencapai 1. Kalau tidak, deretnya berputar terus dalam sebuah cycle. Tulis `isHappy(int n)` untuk `n` >= 1. `squareSum` sudah disediakan. Latih teknik fast dan slow pada deret angka ini.",
        en: "Replace a number with the sum of the squares of its digits, again and again (19 becomes 82, then 68, 100, 1). A number is happy when this reaches 1. Otherwise the sequence goes around a cycle forever. Write `isHappy(int n)` for `n` >= 1. `squareSum` is given. Practice the fast and slow technique on this sequence.",
      },
      starter: `int squareSum(int x) {
    int total = 0;
    while (x > 0) {
        total += (x % 10) * (x % 10);
        x /= 10;
    }
    return total;
}

boolean isHappy(int n) {
    return false;
}`,
      solution: `int squareSum(int x) {
    int total = 0;
    while (x > 0) {
        total += (x % 10) * (x % 10);
        x /= 10;
    }
    return total;
}

boolean isHappy(int n) {
    int slow = n;
    int fast = squareSum(n);
    while (fast != 1 && slow != fast) {
        slow = squareSum(slow);
        fast = squareSum(squareSum(fast));
    }
    return fast == 1;
}`,
      explanation: {
        id: "Deret angka ini seperti linked list: `squareSum` berperan sebagai `next`. Kalau `fast` sampai ke 1, angkanya happy. Kalau `slow` bertemu `fast` sebelum itu, deretnya terjebak di cycle.",
        en: "This sequence is like a linked list: `squareSum` plays the part of `next`. When `fast` reaches 1 the number is happy. When `slow` meets `fast` before that, the sequence is stuck in a cycle.",
      },
      task: {
        type: "code",
        tests: [
          { call: "isHappy(19)", expected: "true" },
          { call: "isHappy(2)", expected: "false" },
          { call: "isHappy(1)", expected: "true", hidden: true },
          { call: "isHappy(7)", expected: "true", hidden: true },
          { call: "isHappy(4)", expected: "false", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-fast-slow-pointers-1-fix-middle",
      prompt: {
        id: "`middleValue(Node head)` harus mengembalikan `value` node tengah (tengah kedua jika panjangnya genap), atau -1 jika list kosong. List tidak punya cycle. Kode ini berhenti dengan error pada sebagian list. Perbaiki. `makeList` hanya untuk tes.",
        en: "`middleValue(Node head)` must return the `value` of the middle node (the second middle for an even length), or -1 when the list is empty. The list has no cycle. This code stops with an error on some lists. Fix it. `makeList` is only for the tests.",
      },
      starter: `${helpers}
int middleValue(Node head) {
    Node slow = head;
    Node fast = head;
    while (fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
    }
    return slow.value;
}`,
      solution: `${helpers}
int middleValue(Node head) {
    if (head == null) {
        return -1;
    }
    Node slow = head;
    Node fast = head;
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
    }
    return slow.value;
}`,
      explanation: {
        id: "Pada panjang genap, `fast` menjadi `null`, lalu `fast.next` menimbulkan `NullPointerException`. Periksa `fast != null` dulu, baru `fast.next`. List kosong tidak punya node, jadi ditangani sebelum loop.",
        en: "With an even length `fast` becomes `null`, and then `fast.next` raises `NullPointerException`. Check `fast != null` first, then `fast.next`. An empty list has no node, so it is handled before the loop.",
      },
      task: {
        type: "code",
        tests: [
          { call: "middleValue(makeList(new int[]{1, 2, 3}, -1))", expected: "2" },
          { call: "middleValue(makeList(new int[]{1, 2, 3, 4}, -1))", expected: "3" },
          { call: "middleValue(null)", expected: "-1", hidden: true },
          { call: "middleValue(makeList(new int[]{7}, -1))", expected: "7", hidden: true },
          { call: "middleValue(makeList(new int[]{4, 9}, -1))", expected: "9", hidden: true },
        ],
      },
    },
  ],
};
