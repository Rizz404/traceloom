import type { Lesson } from "../types";

export const greedy2: Lesson = {
  level: "greedy-2",
  sections: [
    {
      title: { id: "Menjadwalkan satu ruangan", en: "Scheduling one room" },
      body: {
        id: "Bayangkan satu ruang rapat dan banyak permintaan. Setiap acara punya waktu mulai dan selesai. Kamu ingin menerima acara sebanyak mungkin tanpa bentrok.\n\nPilihan yang menggoda adalah acara yang mulai paling awal, atau yang paling pendek. Keduanya bisa gagal. Acara yang mulai awal bisa berlangsung seharian. Acara pendek bisa duduk tepat di tengah dua acara lain.\n\nAturan yang benar: ambil acara yang selesai paling awal. Ruangan kosong secepat mungkin, sehingga pilihan berikutnya paling banyak.",
        en: "Picture one meeting room and many requests. Every event has a start and an end time. You want to accept as many events as possible without a clash.\n\nTempting choices are the event that starts first or the shortest one. Both can fail. An event that starts early may last all day. A short event may sit right across two others.\n\nThe rule that works: take the event that ends first. The room is free as early as possible, so you keep the most choices.",
      },
    },
    {
      title: { id: "Contoh trace", en: "Worked trace" },
      body: {
        id: "Baris 2 mengurutkan acara menurut waktu selesai: `[2, 4]`, `[1, 6]`, `[4, 7]`, `[8, 9]`.\n\nVariabel `end` menyimpan waktu selesai acara terakhir yang diterima. `[2, 4]` diterima, jadi `end` menjadi 4. `[1, 6]` mulai sebelum 4 dan ditolak. `[4, 7]` mulai tepat di 4 dan diterima. `[8, 9]` juga diterima.\n\nBaris 10 mencetak `3`. Di sini acara yang hanya bersentuhan dianggap tidak bentrok, karena itu kondisinya `>=`.",
        en: "Line 2 sorts the events by end time: `[2, 4]`, `[1, 6]`, `[4, 7]`, `[8, 9]`.\n\nThe variable `end` holds the end time of the last accepted event. `[2, 4]` is accepted, so `end` becomes 4. `[1, 6]` starts before 4 and is rejected. `[4, 7]` starts exactly at 4 and is accepted. `[8, 9]` is accepted too.\n\nLine 10 prints `3`. Here events that only touch do not clash, which is why the condition is `>=`.",
      },
      code: `const events = [[1, 6], [8, 9], [2, 4], [4, 7]];
events.sort((a, b) => a[1] - b[1]);
let end = 0;
let count = 0;
for (const [start, finish] of events) {
  if (start < end) continue;
  end = finish;
  count++;
}
console.log(count);`,
    },
    {
      title: { id: "Kenapa aturan ini benar", en: "Why this rule is right" },
      body: {
        id: "Ambil jawaban optimal apa saja. Lihat acara pertamanya. Ganti dengan acara yang selesai paling awal dari semua acara.\n\nPengganti itu selesai tidak lebih lambat, jadi acara-acara setelahnya tetap tidak bentrok. Jumlahnya juga sama. Artinya selalu ada jawaban optimal yang dimulai dengan pilihan greedy.\n\nSetelah itu, sisa acara membentuk masalah yang sama dengan ukuran lebih kecil, dan alasan yang sama berlaku lagi. Cara berpikir ini disebut exchange argument.",
        en: "Take any optimal answer. Look at its first event. Replace it with the event that ends first among all events.\n\nThe replacement ends no later, so the events after it still do not clash. The count is also the same. So there is always an optimal answer that begins with the greedy choice.\n\nAfter that, the remaining events form the same problem at a smaller size, and the same reason applies again. This way of thinking is called an exchange argument.",
      },
    },
    {
      title: { id: "Kesalahan umum dan ringkasan", en: "Common mistakes and summary" },
      body: {
        id: "Perhatikan urutan: waktu selesai, bukan waktu mulai. Tentukan apakah ujung yang bersentuhan dihitung bentrok, lalu pilih `>` atau `>=` sesuai aturan itu. Perbarui `end` hanya saat acara diterima.\n\nPengurutan memakan O(n log n), dan satu kali lewat memakan O(n). Pola yang sama dipakai untuk memilih titik waktu paling sedikit yang menyentuh semua interval: urutkan menurut akhir, lalu letakkan titik di akhir interval yang belum tersentuh.\n\nSaat menelusuri dengan tangan, tulis acara yang sudah diurutkan dalam satu kolom. Di sampingnya, catat nilai `end` sebelum setiap pemeriksaan, lalu tandai diterima atau ditolak. Kesalahan hitung biasanya terlihat di kolom itu.",
        en: "Mind the order: end time, not start time. Decide whether touching ends count as a clash, then choose `>` or `>=` to match. Update `end` only when an event is accepted.\n\nSorting takes O(n log n) and the single pass takes O(n). The same pattern picks the fewest time points that touch every interval: sort by end, then place a point at the end of an interval that is not touched yet.\n\nWhen you trace by hand, write the sorted events in one column. Next to it, note the value of `end` before every check, then mark accepted or rejected. Counting mistakes usually show up in that column.",
      },
    },
  ],
};
