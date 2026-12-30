import type { Lesson } from "../types";

export const hashMap2: Lesson = {
  level: "hash-map-2",
  sections: [
    {
      title: { id: "Turus di kertas", en: "Tally marks on paper" },
      body: {
        id: "Saat menghitung suara ketua kelas, kamu menulis setiap nama sekali, lalu menambah satu garis tiap kali nama itu disebut. Di program, nama adalah key dan jumlah garis adalah value.\n\nPolanya satu baris: `counts.set(x, (counts.get(x) ?? 0) + 1)`. `get` mengambil jumlah lama. Kalau key belum ada, hasilnya `undefined`, lalu `?? 0` menggantinya dengan `0`. Setelah itu ditambah 1 dan disimpan lagi.\n\nPada contoh, `ani` muncul pertama di putaran 1 dan mendapat 1. Di putaran 3 jumlahnya naik menjadi 2. Di putaran 4 menjadi 3. `budi` tetap 1.",
        en: "When you count votes for a class president, you write each name once and add a mark every time the name is called. In a program, the name is the key and the number of marks is the value.\n\nThe pattern is one line: `counts.set(x, (counts.get(x) ?? 0) + 1)`. `get` reads the old count. When the key is missing the result is `undefined`, and `?? 0` turns it into `0`. Then 1 is added and the count is stored again.\n\nIn the example, `ani` first appears in turn 1 and gets 1. In turn 3 its count rises to 2. In turn 4 it becomes 3. `budi` stays at 1.",
      },
      code: `const counts = new Map<string, number>();
for (const name of ["ani", "budi", "ani", "ani"]) {
  counts.set(name, (counts.get(name) ?? 0) + 1);
}
for (const [name, count] of counts) {
  console.log(name, count);
}`,
    },
    {
      title: { id: "Mengelompokkan", en: "Grouping" },
      body: {
        id: "Untuk mengelompokkan, value-nya berupa array. Tentukan dulu key kelompoknya, misalnya huruf pertama sebuah kata.\n\nKalau kelompok itu belum ada, buat array kosong. Lalu `push` kata ke array tersebut. `get` mengembalikan array yang sama dengan yang tersimpan di `Map`, jadi `push` langsung mengubah isinya. Kamu tidak perlu memanggil `set` lagi.\n\nLoop `for (const [key, group] of groups)` memberi satu pasangan per putaran, menurut urutan key pertama kali dibuat.",
        en: "To group items, the value is an array. First decide the group key, for example the first letter of a word.\n\nWhen the group does not exist yet, create an empty array. Then `push` the word into it. `get` returns the same array that is stored in the `Map`, so `push` changes it directly. You do not need to call `set` again.\n\nThe loop `for (const [key, group] of groups)` gives one pair per turn, in the order in which the keys were first created.",
      },
      code: `const groups = new Map<string, string[]>();
for (const word of ["apple", "bean", "apricot"]) {
  const key = word[0];
  if (!groups.has(key)) groups.set(key, []);
  groups.get(key)!.push(word);
}
for (const [key, group] of groups) {
  console.log(key, group.join(" "));
}`,
    },
    {
      title: { id: "Mencari yang terbanyak", en: "Finding the most frequent" },
      body: {
        id: "Setelah semua dihitung, telusuri pasangannya sambil menyimpan pemenang sementara dan jumlah terbaik. Ganti keduanya kalau kamu menemukan jumlah yang lebih besar.\n\nPerhatikan kasus seri. Dengan `>`, key yang lebih awal tetap menang. Dengan `>=`, key yang lebih akhir mengambil alih. Tentukan aturan seri yang kamu mau sebelum menulis kondisinya.\n\nJangan menentukan pemenang hanya dari urutan `Map`. Urutan itu mengikuti kemunculan pertama, bukan besar jumlahnya.",
        en: "After everything is counted, walk through the pairs while keeping the current winner and the best count. Replace both when you find a larger count.\n\nWatch for ties. With `>` the earlier key keeps winning. With `>=` a later key takes over. Decide which tie rule you want before you write the condition.\n\nDo not pick a winner from the `Map` order alone. That order follows first appearance, not the size of the count.",
      },
    },
    {
      title: { id: "Pasangan dalam satu kali jalan", en: "Pairs in one pass" },
      body: {
        id: "Cari dua angka yang jumlahnya 9. Dua loop bersarang mencoba semua pasangan, yaitu O(n^2). Dengan `Map`, cukup satu loop: simpan setiap angka beserta index-nya.\n\nDi setiap putaran, hitung pasangan yang dibutuhkan, yaitu `9 - nums[i]`. Kalau sudah tersimpan, jawabannya ketemu. Kalau belum, simpan angka sekarang.\n\nUrutan ini penting: periksa dulu, baru simpan. Kalau dibalik, sebuah angka bisa berpasangan dengan dirinya sendiri. Di contoh, baru pada `i` sama dengan 2 pasangan 7 ditemukan di index 1. Karena lookup O(1) rata-rata, seluruh loop menjadi O(n) rata-rata.",
        en: "Find two numbers that add up to 9. Two nested loops try every pair, which is O(n^2). With a `Map`, one loop is enough: store each number with its index.\n\nIn every turn, compute the partner you need, `9 - nums[i]`. If it is already stored, you have the answer. If not, store the current number.\n\nThe order matters: check first, then store. The other way around, a number could pair with itself. In the example, only when `i` is 2 is the partner 7 found at index 1. Because lookup is O(1) on average, the whole loop is O(n) on average.",
      },
      code: `const nums = [4, 7, 2];
const seen = new Map<number, number>();
for (let i = 0; i < nums.length; i++) {
  const need = 9 - nums[i];
  if (seen.has(need)) console.log(seen.get(need), i);
  seen.set(nums[i], i);
}`,
    },
    {
      title: { id: "Daftar periksa", en: "Checklist" },
      body: {
        id: "Sebelum menulis kode, jawab tiga hal. Apa key-nya? Apa value-nya: jumlah, array, atau index? Apa yang terjadi saat key belum ada?",
        en: "Before writing code, answer three things. What is the key? What is the value: a count, an array or an index? What happens when the key is missing?",
      },
    },
  ],
};
