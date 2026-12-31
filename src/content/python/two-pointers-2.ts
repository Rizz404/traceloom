import type { LevelContent } from "../types";

const base = { version: 1, level: "two-pointers-2" };
const predict = {
  id: "Tulis semua output program, satu baris per `print()`.",
  en: "Write everything the program prints, one line per `print()`.",
};

export const twoPointers2: LevelContent = {
  lesson: {
    level: "two-pointers-2",
    sections: [
      {
        title: { id: "Pembaca dan penulis", en: "A reader and a writer" },
        body: {
          id: "Bayangkan dua orang merapikan rak buku. Orang pertama memeriksa setiap buku dari kiri ke kanan. Orang kedua berdiri di slot kosong berikutnya dan hanya menerima buku yang mau disimpan.\n\nKeduanya berjalan ke arah yang sama. Di kode, mereka menjadi dua index. `read` memeriksa setiap elemen. `write` menunjuk tempat untuk elemen berikutnya yang disimpan.\n\nDengan cara ini kamu bisa menyaring list di tempat, tanpa membuat list baru.",
          en: "Picture two people tidying a bookshelf. The first checks every book from left to right. The second stands at the next free slot and only takes books that are worth keeping.\n\nBoth walk in the same direction. In code, they become two indexes. `read` checks every element. `write` points at the place for the next element you keep.\n\nThis way you can filter a list in place, without building a new one.",
        },
      },
      {
        title: { id: "Contoh trace: menyaring di tempat", en: "Worked trace: filtering in place" },
        body: {
          id: "Program ini menyimpan angka genap. Pada `read = 0`, 7 ganjil, jadi `write` tetap 0. Pada `read = 1`, 2 genap, ditulis ke index 0, dan `write` menjadi 1.\n\nPada `read = 2`, 9 ganjil. Pada `read = 3`, 8 genap dan ditulis ke index 1, sehingga `write` menjadi 2.\n\nBaris 7 mencetak `[2, 8, 9, 8]`. Dua elemen pertama adalah hasilnya. Sisanya nilai lama. Baris 8, `del a[write:]`, membuang sisa itu, lalu baris 9 mencetak `[2, 8]`.",
          en: "This program keeps the even numbers. At `read = 0`, 7 is odd, so `write` stays 0. At `read = 1`, 2 is even, is written to index 0, and `write` becomes 1.\n\nAt `read = 2`, 9 is odd. At `read = 3`, 8 is even and is written to index 1, so `write` becomes 2.\n\nLine 7 prints `[2, 8, 9, 8]`. The first two elements are the result. The rest are old values. Line 8, `del a[write:]`, removes the rest, then line 9 prints `[2, 8]`.",
        },
        code: `a = [7, 2, 9, 8]
write = 0
for read in range(len(a)):
    if a[read] % 2 == 0:
        a[write] = a[read]
        write += 1
print(a)
del a[write:]
print(a)`,
      },
      {
        title: { id: "Duplikat di list terurut", en: "Duplicates in a sorted list" },
        body: {
          id: "Di list terurut, nilai yang sama selalu bersebelahan. Jadi kita cukup membandingkan elemen yang dibaca dengan nilai unik terakhir.\n\nPointer `slow` menunjuk nilai unik terakhir, dan `fast` mencari nilai yang berbeda. Kalau ketemu, `slow` maju satu lalu nilai itu ditulis di sana. Hasil program ini `3`.",
          en: "In a sorted list, equal values are always next to each other. So we only compare the element being read with the last unique value.\n\nThe pointer `slow` points at the last unique value, and `fast` looks for a different one. When it finds one, `slow` moves one step and the value is written there. This program prints `3`.",
        },
        code: `a = [2, 2, 5, 9, 9]
slow = 0
for fast in range(1, len(a)):
    if a[fast] != a[slow]:
        slow += 1
        a[slow] = a[fast]
print(slow + 1)`,
      },
      {
        title: { id: "Kenapa aman dan cepat", en: "Why it is safe and fast" },
        body: {
          id: "`write` tidak pernah mendahului `read`, jadi elemen yang belum dibaca tidak tertimpa. Setiap elemen dibaca sekali, sehingga waktunya O(n) dan memori tambahannya O(1).\n\nBandingkan dengan memanggil `a.pop(i)` untuk setiap elemen yang dibuang. Setiap `pop(i)` menggeser sisa list, sehingga totalnya bisa O(n²).",
          en: "`write` never gets ahead of `read`, so an element that has not been read is never overwritten. Every element is read once, so the time is O(n) and the extra memory is O(1).\n\nCompare that with calling `a.pop(i)` for every element you remove. Each `pop(i)` shifts the rest of the list, so the total can be O(n²).",
        },
      },
      {
        title: { id: "Kesalahan umum dan ringkasan", en: "Common mistakes and summary" },
        body: {
          id: "Jangan lupa bahwa panjang list tidak berubah sendiri. Cek list kosong sebelum memakai pola `slow`, karena `slow + 1` akan memberi 1. Dan tentukan arti setiap pointer sebelum menulis loop.\n\nSaat menelusuri, buat tabel dengan kolom `read`, `write`, dan isi list. Tambah satu baris untuk setiap putaran, termasuk putaran yang tidak menyimpan apa pun. Di akhir, hanya bagian sebelum `write` yang merupakan hasil. Pada pola `slow`, bagian hasil berakhir di index `slow` itu sendiri, jadi panjangnya satu lebih besar.",
          en: "Do not forget that the length of the list does not change by itself. Check for an empty list before using the `slow` pattern, because `slow + 1` would give 1. And decide what each pointer means before you write the loop.\n\nWhen you trace, make a table with columns for `read`, `write` and the list. Add one row for every round, including rounds that keep nothing. At the end, only the part before `write` is the result. In the `slow` pattern, the result ends at index `slow` itself, so its length is one larger.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "python-two-pointers-2-leftover",
      prompt: predict,
      explanation: {
        id: "`write` hanya maju saat elemen disimpan, jadi ia berhenti di 2. Program menimpa bagian depan dengan 4 dan 6, tetapi panjang list tidak berubah. Sisa lama di index 2 dan 3 masih ada.",
        en: "`write` only moves when an element is kept, so it ends at 2. The program overwrites the front with 4 and 6, but the length of the list does not change. The old values at indexes 2 and 3 are still there.",
      },
      task: {
        type: "output",
        code: `a = [0, 4, 0, 6]
write = 0
for read in range(len(a)):
    if a[read] != 0:
        a[write] = a[read]
        write += 1
print(write)
print(a)`,
      },
    },
    {
      ...base,
      id: "python-two-pointers-2-unique-trace",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis list seperti [1, 2, 3].",
        en: "Fill in the variables right after the given line has run. Write a list like [1, 2, 3].",
      },
      explanation: {
        id: "`slow` menunjuk nilai unik terakhir, `fast` mencari nilai baru. Saat `fast` menemukan nilai berbeda, `slow` maju dulu, baru nilai itu ditulis. Banyaknya nilai unik adalah `slow + 1`.",
        en: "`slow` points at the last unique value, `fast` looks for a new one. When `fast` finds a different value, `slow` moves first and then the value is written. The number of unique values is `slow + 1`.",
      },
      task: {
        type: "trace",
        code: `a = [2, 2, 3, 5, 5]
slow = 0
for fast in range(1, len(a)):
    if a[fast] != a[slow]:
        slow += 1
        a[slow] = a[fast]
print(slow + 1)`,
        checkpoints: [
          { line: 6, visit: 1, variables: ["fast", "slow", "a"] },
          { line: 6, visit: 2, variables: ["fast", "slow", "a"] },
          { line: 7, visit: 1, variables: ["slow"] },
        ],
      },
    },
    {
      ...base,
      id: "python-two-pointers-2-invariant",
      prompt: {
        id: "Loop ini menyimpan angka positif di bagian depan list. Pernyataan mana yang selalu benar di awal setiap putaran, untuk list apa pun?",
        en: "This loop keeps the positive numbers at the front of the list. Which statement is always true at the start of every round, for any list?",
      },
      code: `write = 0
for read in range(len(a)):
    if a[read] > 0:
        a[write] = a[read]
        write += 1`,
      choices: [
        {
          prompt: { id: "Pernyataan", en: "Statement" },
          options: [
            { id: "`write == read`", en: "`write == read`" },
            { id: "`write > read`", en: "`write > read`" },
            { id: "`write + read == len(a)`", en: "`write + read == len(a)`" },
            { id: "`write <= read`", en: "`write <= read`" },
          ],
        },
      ],
      explanation: {
        id: "`read` maju setiap putaran, sedangkan `write` maju paling banyak sekali per putaran. Jadi `write` tidak pernah mendahului `read`. Karena itu menimpa `a[write]` tidak menghilangkan elemen yang belum dibaca.",
        en: "`read` moves every round, while `write` moves at most once per round. So `write` never gets ahead of `read`. That is why overwriting `a[write]` never loses an element that has not been read.",
      },
      task: { type: "choice", answers: [3] },
    },
    {
      ...base,
      id: "python-two-pointers-2-count",
      prompt: {
        id: "Hitung hanya pemanggilan `print()` saat `work(n)` dipanggil sekali: satu per elemen yang dibaca dan satu per elemen yang disimpan. Berapa jumlahnya untuk n = 9, apa rumusnya, dan bagaimana pertumbuhannya?",
        en: "Count only the `print()` calls when `work(n)` is called once: one per element read and one per element kept. How many are there for n = 9, what is the formula, and how does it grow?",
      },
      explanation: {
        id: "Setiap elemen dibaca sekali, jadi ada n output. Nilai `i % 2` bergantian 0 dan 1, sehingga floor(n / 2) elemen disimpan. Totalnya n + floor(n / 2), tetap linear walaupun ada dua pointer.",
        en: "Every element is read once, so there are n lines of output. The values `i % 2` alternate between 0 and 1, so floor(n / 2) elements are kept. The total is n + floor(n / 2), still linear even with two pointers.",
      },
      task: {
        type: "complexity",
        code: `def work(n):
    a = []
    for i in range(n):
        a.append(i % 2)
    write = 0
    for read in range(len(a)):
        print("read", read)
        if a[read] != 0:
            print("keep", write)
            a[write] = a[read]
            write += 1`,
        call: "work(n)",
        n: 9,
        formula: "n+floor(n/2)",
        growth: "linear",
      },
    },
    {
      ...base,
      id: "python-two-pointers-2-shrink",
      prompt: predict,
      explanation: {
        id: "Elemen selain 5 dipindah ke depan, lalu `del a[write:]` memotong sisanya. `same` dan `nums` menunjuk list yang sama, jadi perubahannya terlihat lewat keduanya.",
        en: "The elements other than 5 move to the front, then `del a[write:]` cuts off the rest. `same` and `nums` point to the same list, so the change is visible through both.",
      },
      task: {
        type: "output",
        code: `def remove_value(a, target):
    write = 0
    for read in range(len(a)):
        if a[read] != target:
            a[write] = a[read]
            write += 1
    del a[write:]
    return write

nums = [5, 2, 5, 7, 5]
same = nums
print(remove_value(nums, 5))
print(same)`,
      },
    },
    {
      ...base,
      id: "python-two-pointers-2-dedupe",
      prompt: {
        id: "`values` terurut menaik. Tulis `remove_duplicates(values)` yang mengubah list itu sendiri sehingga setiap nilai muncul sekali dengan urutan tetap, lalu mengembalikan panjang barunya. Elemen sisa harus dibuang, misalnya dengan `del`. List kosong menghasilkan 0. Waktunya harus O(n).",
        en: "`values` is sorted in ascending order. Write `remove_duplicates(values)`, which changes the list itself so that each value appears once in the same order, then returns the new length. Leftover elements must be removed, for example with `del`. An empty list gives 0. It must run in O(n) time.",
      },
      starter: `def remove_duplicates(values):
    pass`,
      solution: `def remove_duplicates(values):
    if not values:
        return 0
    slow = 0
    for fast in range(1, len(values)):
        if values[fast] != values[slow]:
            slow += 1
            values[slow] = values[fast]
    del values[slow + 1:]
    return len(values)`,
      explanation: {
        id: "Karena terurut, nilai kembar selalu bersebelahan, jadi cukup membandingkan dengan nilai unik terakhir. Memanggil `pop(i)` untuk setiap duplikat atau mencari dengan `in` pada list untuk setiap elemen bisa menjadi O(n²).",
        en: "Because the list is sorted, equal values are next to each other, so comparing with the last unique value is enough. Calling `pop(i)` for every duplicate, or searching a list with `in` for every element, can become O(n²).",
      },
      task: {
        type: "code",
        tests: [
          { call: "(lambda a: (remove_duplicates(a), a))([1, 1, 2])", expected: "(2, [1, 2])" },
          { call: "(lambda a: (remove_duplicates(a), a))([1, 2, 3])", expected: "(3, [1, 2, 3])" },
          { call: "(lambda a: (remove_duplicates(a), a))([])", expected: "(0, [])", hidden: true },
          { call: "(lambda a: (remove_duplicates(a), a))([4])", expected: "(1, [4])", hidden: true },
          { call: "(lambda a: (remove_duplicates(a), a))([-3, -3, -3, 0, 0])", expected: "(2, [-3, 0])", hidden: true },
          { call: "remove_duplicates([1] * 8000)", expected: "1", hidden: true },
          { call: "remove_duplicates(list(range(8000)))", expected: "8000", hidden: true },
        ],
      },
    },
  ],
};
