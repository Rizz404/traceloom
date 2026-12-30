import type { Lesson } from "../types";

export const fastSlowPointers1: Lesson = {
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
        id: "Sebelum `fast` melompat, pastikan `fast` dan `fast.next` tidak `null`. Kalau tidak, `fast.next.next` akan error.\n\nTrace program di bawah dengan list 1, 2, 3, 4. Setelah putaran pertama, `slow` di 2 dan `fast` di 3. Setelah putaran kedua, `slow` di 3 dan `fast` menjadi `null`. Baris 9 mencetak `3`.\n\nPada panjang genap ada dua node tengah. Kondisi ini memilih yang kedua. Jika kondisinya `fast.next !== null && fast.next.next !== null`, hasilnya tengah pertama, tetapi list kosong harus diperiksa sendiri.",
        en: "Before `fast` jumps, make sure `fast` and `fast.next` are not `null`. Otherwise `fast.next.next` fails.\n\nTrace the program below with the list 1, 2, 3, 4. After the first turn, `slow` is at 2 and `fast` at 3. After the second turn, `slow` is at 3 and `fast` becomes `null`. Line 9 prints `3`.\n\nWith an even length there are two middle nodes. This condition picks the second one. With `fast.next !== null && fast.next.next !== null` you get the first middle, but an empty list then needs its own check.",
      },
      code: `let head = null;
for (let v = 4; v >= 1; v--) head = { value: v, next: head };
let slow = head;
let fast = head;
while (fast !== null && fast.next !== null) {
  slow = slow.next;
  fast = fast.next.next;
}
console.log(slow.value);`,
    },
    {
      title: { id: "Mendeteksi cycle", en: "Detecting a cycle" },
      body: {
        id: "Cycle terjadi jika `next` sebuah node menunjuk kembali ke node sebelumnya. Penelusuran biasa tidak akan pernah sampai ke `null`.\n\nDengan dua penunjuk, ada dua kemungkinan. Jika `fast` sampai ke `null`, tidak ada cycle. Jika `slow === fast` setelah keduanya bergerak, ada cycle. Di dalam cycle, jarak antara keduanya berkurang satu setiap putaran, jadi `fast` tidak bisa melompati `slow` selamanya.\n\nDi program ini node `c` menunjuk kembali ke `b`. Posisi (slow, fast) menjadi (b, c), lalu (c, c). Jadi program mencetak `meet 3`.",
        en: "A cycle happens when the `next` of a node points back to an earlier node. A normal walk never reaches `null`.\n\nWith two pointers there are two outcomes. If `fast` reaches `null`, there is no cycle. If `slow === fast` after both have moved, there is a cycle. Inside the cycle, the gap between them shrinks by one each turn, so `fast` cannot jump past `slow` forever.\n\nIn this program node `c` points back to `b`. The positions (slow, fast) become (b, c) and then (c, c). So the program prints `meet 3`.",
      },
      code: `const c = { value: 3, next: null };
const b = { value: 2, next: c };
const a = { value: 1, next: b };
c.next = b;
let slow = a;
let fast = a;
do {
  slow = slow.next;
  fast = fast.next.next;
} while (slow !== fast);
console.log("meet", slow.value);`,
    },
    {
      title: { id: "Kesalahan dan ringkasan", en: "Mistakes and summary" },
      body: {
        id: "Kesalahan umum: membandingkan `value` padahal yang harus dibandingkan adalah node, membandingkan sebelum bergerak sehingga langsung dianggap bertemu di `head`, dan lupa memeriksa `fast.next`.\n\nPerhatikan bahwa titik temu belum tentu awal cycle. Ia hanya pasti berada di dalam cycle. Untuk menghitung panjang cycle, berjalanlah dari titik temu sampai kembali ke sana.\n\nRingkasnya: satu langkah dan dua langkah. Untuk tengah, berhenti saat `fast` tidak bisa melompat. Untuk cycle, berhenti saat bertemu atau saat mencapai `null`. Waktunya O(n).",
        en: "Common mistakes: comparing `value` when you must compare nodes, comparing before moving so they seem to meet at `head`, and forgetting to check `fast.next`.\n\nNote that the meeting point is not always the start of the cycle. It is only sure to be inside the cycle. To count the cycle length, walk from the meeting point until you return to it.\n\nIn short: one step and two steps. For the middle, stop when `fast` cannot jump. For a cycle, stop when they meet or when you reach `null`. The time is O(n).",
      },
    },
  ],
};
