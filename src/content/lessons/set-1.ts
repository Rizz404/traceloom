import type { Lesson } from "../types";

export const set1: Lesson = {
  level: "set-1",
  sections: [
    {
      title: { id: "Set seperti daftar tamu", en: "A Set is like a guest list" },
      body: {
        id: `Daftar tamu di pintu pesta hanya mencatat setiap nama sekali. Kalau orang yang sama datang lagi, daftarnya tidak bertambah. Penjaga cukup menjawab: nama ini ada atau tidak?

\`Set\` adalah kumpulan nilai unik. Kamu membuatnya dengan \`new Set()\`, boleh kosong atau diisi dari array. \`add\` menambah nilai, \`has\` mengecek keanggotaan, \`delete\` menghapus, dan \`size\` memberi banyaknya nilai.

Perhatikan bahwa namanya \`size\`, bukan \`length\`, dan tidak pakai tanda kurung. Set juga tidak punya index, jadi \`set[0]\` tidak memberi nilai pertama.`,
        en: `The guest list at a party door records each name only once. If the same person arrives again, the list does not grow. The guard only answers: is this name on it or not?

A \`Set\` is a collection of unique values. You create one with \`new Set()\`, empty or filled from an array. \`add\` adds a value, \`has\` checks membership, \`delete\` removes, and \`size\` gives the number of values.

Note that it is \`size\`, not \`length\`, with no parentheses. A Set also has no indexes, so \`set[0]\` does not give the first value.`,
      },
      code: `const guests = new Set<string>();
guests.add("Ana");
guests.add("Budi");
guests.add("Ana");
console.log(guests.size);
console.log(guests.has("Ana"));
guests.delete("Ana");
console.log(guests.has("Ana"), guests.size);`,
    },
    {
      title: { id: "Urutan dan duplikat", en: "Order and duplicates" },
      body: {
        id: `Set mengingat urutan nilai pertama kali masuk. Saat kamu meloopnya dengan \`for...of\`, nilai keluar sesuai urutan itu, bukan urutan yang diurutkan. Menambah nilai yang sudah ada tidak memindahkannya. Tetapi nilai yang dihapus lalu ditambah lagi pindah ke akhir.

Sifat ini membuat menghapus duplikat jadi singkat. \`new Set(items)\` membuang pengulangan, lalu \`[...set]\` mengubahnya kembali menjadi array. Array asli tidak berubah.

Pada program di bawah, baris 3 mencetak array tanpa duplikat, dan baris 4 membuktikan bahwa \`items\` masih berisi lima nilai.`,
        en: `A Set remembers the order in which values were first added. When you loop over it with \`for...of\`, values come out in that order, not sorted. Adding a value that is already there does not move it. But a value you delete and add again moves to the end.

This makes removing duplicates short. \`new Set(items)\` drops the repeats, and \`[...set]\` turns it back into an array. The original array does not change.

In the program below, line 3 prints the array without duplicates, and line 4 shows that \`items\` still holds five values.`,
      },
      code: `const items = [5, 2, 5, 9, 2];
const set = new Set(items);
console.log([...set].join(","));
console.log(items.length);`,
    },
    {
      title: { id: "Mencari nilai yang sudah dilihat", en: "Finding values you have seen" },
      body: {
        id: `Untuk tahu apakah sebuah nilai ada di array, \`includes\` memeriksa elemen satu per satu. Makin panjang array, makin banyak pemeriksaan. \`has\` pada Set dirancang untuk menemukan nilai langsung tanpa menyisir semuanya, sehingga rata-rata waktunya tetap hampir sama walau isinya banyak.

Pola yang sering dipakai: selama meloop, cek dulu dengan \`has\`, lalu \`add\`. Temuan pertama yang sudah ada adalah nilai berulang pertama.

Jejaki programnya. \`k\` ditambah, lalu \`o\`, lalu \`d\`. Saat \`o\` muncul lagi, baris 4 mencetak \`o\` dan \`break\` menghentikan loop.`,
        en: `To find out whether a value is in an array, \`includes\` checks the elements one by one. The longer the array, the more checks. \`has\` on a Set is designed to find a value directly without scanning everything, so on average it takes about the same time even with many values.

A common pattern: while looping, check with \`has\` first, then \`add\`. The first value that is already there is the first repeated value.

Trace the program. \`k\` is added, then \`o\`, then \`d\`. When \`o\` appears again, line 4 prints \`o\` and \`break\` stops the loop.`,
      },
      code: `const seen = new Set<string>();
for (const ch of "kodok") {
  if (seen.has(ch)) {
    console.log(ch);
    break;
  }
  seen.add(ch);
}`,
    },
    {
      title: { id: "Object dibandingkan dari referensi", en: "Objects are compared by reference" },
      body: {
        id: `Untuk angka dan string, nilai yang sama dianggap sama. Untuk object dan array, Set melihat identitasnya. Dua object dengan isi persis sama tetap dua nilai yang berbeda.

Seperti dua kunci yang bentuknya mirip tetapi membuka pintu berbeda. Hanya variabel yang menunjuk object yang sama yang dianggap sama.

Kalau yang penting isinya, simpan sesuatu yang unik seperti \`id\`, bukan seluruh object.

Pada program di bawah, baris 3 mencetak \`true\` karena \`first\` adalah object yang sama. Baris 4 mencetak \`false\` karena \`[1]\` membuat array baru.`,
        en: `For numbers and strings, equal values count as the same. For objects and arrays, a Set looks at identity. Two objects with exactly the same content are still two different values.

Think of two keys that look alike but open different doors. Only variables that point to the same object count as the same.

If the content is what matters, store something unique such as an \`id\`, not the whole object.

In the program below, line 3 prints \`true\` because \`first\` is the same object. Line 4 prints \`false\` because \`[1]\` creates a new array.`,
      },
      code: `const first = [1];
const set = new Set([first]);
console.log(set.has(first));
console.log(set.has([1]));`,
    },
  ],
};
