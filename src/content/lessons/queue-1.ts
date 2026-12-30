import type { Lesson } from "../types";

export const queue1: Lesson = {
  level: "queue-1",
  sections: [
    {
      title: { id: "Antrean di kasir", en: "A line at the counter" },
      body: {
        id: "Bayangkan antrean di kasir. Orang baru berdiri di belakang, dan yang dilayani adalah yang paling depan. Siapa datang lebih dulu, dilayani lebih dulu.\n\nItulah queue, dengan aturan first in, first out atau FIFO. Menambah di belakang disebut enqueue. Mengambil dari depan disebut dequeue. Bedakan dengan stack, yang mengambil elemen paling baru.",
        en: "Picture a line at a shop counter. A new person stands at the back, and the one at the front is served. Whoever came first is served first.\n\nThat is a queue, with the rule first in, first out, or FIFO. Adding at the back is called enqueue. Taking from the front is called dequeue. Compare it with a stack, which takes the newest element.",
      },
    },
    {
      title: { id: "Queue dengan array", en: "A queue with an array" },
      body: {
        id: "Cara paling singkat: `push` untuk enqueue dan `shift` untuk dequeue. `shift` melepas elemen indeks 0 dan mengembalikannya. Pada queue kosong, hasilnya `undefined`.\n\nTetapi setelah indeks 0 pergi, semua elemen lain harus turun satu indeks. Dalam model biaya biasa, itu O(n) per dequeue. Mesin JavaScript kadang mengoptimalkannya, tetapi jangan bergantung pada itu.\n\nMengosongkan n elemen dengan `shift` bisa menghabiskan sekitar n²/2 pergeseran.",
        en: "The shortest way: `push` to enqueue and `shift` to dequeue. `shift` removes the element at index 0 and returns it. On an empty queue it gives `undefined`.\n\nBut once index 0 is gone, every other element has to move down one index. In the usual cost model that is O(n) per dequeue. JavaScript engines sometimes optimize it, but do not rely on that.\n\nEmptying n elements with `shift` can take about n²/2 moves.",
      },
      code: `const queue = [];
queue.push("A");
queue.push("B");
console.log(queue.shift());
console.log(queue);
console.log(queue.shift());
console.log(queue.shift());`,
    },
    {
      title: { id: "Indeks head", en: "A head index" },
      body: {
        id: "Daripada menggeser elemen, geser penunjuknya. Variabel `head` menyimpan indeks elemen terdepan. Dequeue berarti membaca `queue[head]` lalu `head++`. Biayanya O(1).\n\nQueue kosong saat `head` sama dengan `queue.length`. Elemen lama tetap ada di array, jadi memorinya tidak langsung bebas. Untuk program yang pendek, ini tidak masalah.\n\nDi program ini, baris 6 mencetak `7` lalu `9`, dan baris 9 mencetak `2 2`.\n\nKesalahan yang sering terjadi adalah menulis `queue.length > 0` sebagai kondisi. Dengan indeks head, panjang array tidak pernah berkurang, jadi loop tidak berhenti dengan benar. Bandingkan `head` dengan `queue.length`. Banyaknya elemen yang masih menunggu adalah `queue.length - head`.",
        en: "Instead of moving the elements, move the pointer. The variable `head` keeps the index of the front element. Dequeue means reading `queue[head]` and then `head++`. It costs O(1).\n\nThe queue is empty when `head` equals `queue.length`. Old elements stay in the array, so their memory is not freed right away. For a short program that is fine.\n\nIn this program, line 6 prints `7` and then `9`, and line 9 prints `2 2`.\n\nA common mistake is writing `queue.length > 0` as the condition. With a head index the array never gets shorter, so the loop does not stop properly. Compare `head` with `queue.length`. The number of elements still waiting is `queue.length - head`.",
      },
      code: `const queue = [7, 9];
let head = 0;
while (head < queue.length) {
  const item = queue[head];
  head++;
  console.log(item);
}

console.log(head, queue.length);`,
    },
    {
      title: { id: "Menambah saat diproses", en: "Adding while processing" },
      body: {
        id: "Saat memproses queue, kamu boleh menambah pekerjaan baru. Pekerjaan itu masuk di belakang dan menunggu gilirannya.\n\nTrace program ini. Queue berisi `A` dan `B`. `A` diproses dan menambah `C`, jadi urutan tunggunya `B`, `C`. Lalu `B` diproses, baru `C`. Outputnya `A`, `B`, `C`.\n\nPastikan penambahan punya batas. Jika setiap item selalu menambah item baru, loop tidak pernah selesai.",
        en: "While you process a queue, you may add new work. That work joins at the back and waits for its turn.\n\nTrace this program. The queue holds `A` and `B`. `A` is processed and adds `C`, so the waiting order is `B`, `C`. Then `B` is processed, and only then `C`. The output is `A`, `B`, `C`.\n\nMake sure the adding has a limit. If every item always adds a new one, the loop never ends.",
      },
      code: `const queue = ["A", "B"];
while (queue.length > 0) {
  const task = queue.shift();
  console.log(task);
  if (task === "A") queue.push("C");
}`,
    },
    {
      title: { id: "Ringkasan", en: "Summary" },
      body: {
        id: "Pakai queue saat urutan kedatangan harus dijaga. Saat trace, tulis antrean dari depan ke belakang, coret dari depan, dan tambahkan di belakang.\n\nContoh pemakaiannya adalah antrean cetak di printer, atau pesanan di dapur yang dikerjakan sesuai urutan masuk. Kesalahan yang sering terjadi adalah memakai `pop`, sehingga pesanan terbaru malah dikerjakan dulu.",
        en: "Use a queue when the order of arrival must be kept. When you trace, write the line from front to back, cross off at the front and add at the back.\n\nExamples are the job list of a printer, or orders in a kitchen that are cooked in the order they arrive. A common mistake is using `pop`, so the newest order gets handled first.",
      },
    },
  ],
};
