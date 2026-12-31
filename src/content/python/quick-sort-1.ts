import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "quick-sort-1" };
const options = (...texts: string[]) => texts.map((text) => ({ id: text, en: text }));

export const quickSort1: LevelContent = {
  lesson: {
    level: "quick-sort-1",
    sections: [
      {
        title: { id: "Satu patokan, dua kelompok", en: "One reference, two groups" },
        body: {
          id: `Guru olahraga menunjuk satu siswa. Yang lebih pendek pindah ke kiri, sisanya ke kanan. Sekarang siswa yang ditunjuk sudah berada di tempat akhirnya, walaupun kedua kelompok belum rapi.

Itulah partition, bagian utama quick sort. Elemen patokan disebut pivot. Setelah partition, semua yang lebih kecil ada di kiri pivot, dan sisanya di kanan.

Partition tidak mengurutkan seluruh list. Yang dijamin hanya posisi pivot yang benar.`,
          en: `A sports teacher points at one student. Shorter ones move left, the rest move right. The chosen student is now in the final spot, even though neither group is in order.

That is partitioning, the main part of quick sort. The reference element is called the pivot. After partitioning, everything smaller is left of the pivot, and the rest is on the right.

Partitioning does not sort the whole list. It only guarantees that the pivot is in the right position.`,
        },
      },
      {
        title: { id: "Skema Lomuto", en: "The Lomuto scheme" },
        body: {
          id: `Kita memakai skema Lomuto dengan pivot di elemen terakhir. Index \`j\` memeriksa elemen satu per satu. Index \`i\` menandai tempat berikutnya untuk elemen kecil.

Kalau \`a[j] < pivot\`, tukar \`a[i]\` dengan \`a[j]\`, lalu naikkan \`i\`. Setelah loop, tukar pivot dengan \`a[i]\`.

Ikuti program ini. Pivotnya 6. Untuk 8 tidak terjadi apa-apa. Saat \`j\` = 1, angka 3 ditukar ke index 0, dan \`i\` menjadi 1. Saat \`j\` = 3, angka 1 ditukar ke index 1, dan \`i\` menjadi 2. Baris 8 menaruh 6 di index 2. Outputnya \`[3, 1, 6, 8, 9]\`, lalu 2.`,
          en: `We use the Lomuto scheme with the last element as the pivot. Index \`j\` checks the elements one by one. Index \`i\` marks the next slot for a small element.

If \`a[j] < pivot\`, swap \`a[i]\` with \`a[j]\`, then raise \`i\`. After the loop, swap the pivot with \`a[i]\`.

Follow this program. The pivot is 6. Nothing happens for 8. When \`j\` = 1, the 3 is swapped to index 0, and \`i\` becomes 1. When \`j\` = 3, the 1 is swapped to index 1, and \`i\` becomes 2. Line 8 puts 6 at index 2. The output is \`[3, 1, 6, 8, 9]\`, then 2.`,
        },
        code: `a = [8, 3, 9, 1, 6]
pivot = a[4]
i = 0
for j in range(4):
    if a[j] < pivot:
        a[i], a[j] = a[j], a[i]
        i += 1
a[i], a[4] = a[4], a[i]
print(a)
print(i)`,
      },
      {
        title: { id: "Invariant dan biaya", en: "The invariant and the cost" },
        body: {
          id: `Selama loop berjalan, selalu berlaku: elemen sebelum index \`i\` lebih kecil dari pivot, dan elemen dari \`i\` sampai sebelum \`j\` tidak lebih kecil. Memahami ini lebih berguna daripada menghafal kode.

Setiap elemen selain pivot dibandingkan sekali, jadi waktunya \`O(n)\`. Penukaran dilakukan di tempat, sehingga memori tambahannya \`O(1)\`.

Hasil yang seimbang tidak dijamin. Kalau pivot adalah nilai terbesar dan hanya muncul sekali, semua elemen lain pergi ke kiri.`,
          en: `While the loop runs, this always holds: elements before index \`i\` are smaller than the pivot, and elements from \`i\` up to just before \`j\` are not smaller. Understanding this helps more than memorizing the code.

Every element except the pivot is compared once, so the time is \`O(n)\`. Swaps happen in place, so the extra memory is \`O(1)\`.

A balanced result is not guaranteed. If the pivot is the largest value and appears only once, every other element goes left.`,
        },
      },
      {
        title: { id: "Kesalahan umum dan checklist", en: "Common mistakes and checklist" },
        body: {
          id: `Kesalahan umum: loop \`j\` ikut memeriksa pivot, lupa menaikkan \`i\`, lupa penukaran terakhir, dan menukar dengan dua assignment terpisah sehingga satu nilai hilang. Pakai \`a[i], a[j] = a[j], a[i]\`.

Checklist: pilih pivot, mulai \`i\` di awal bagian, proses setiap elemen selain pivot, tukar pivot ke \`i\`, lalu kembalikan \`i\`. Uji juga list dengan satu elemen dan nilai yang sama.`,
          en: `Common mistakes: letting the \`j\` loop check the pivot, forgetting to raise \`i\`, forgetting the last swap, and swapping with two separate assignments so one value is lost. Use \`a[i], a[j] = a[j], a[i]\`.

Checklist: pick the pivot, start \`i\` at the beginning of the part, process every element except the pivot, swap the pivot to \`i\`, then return \`i\`. Also test a one-element list and equal values.`,
        },
      },
      {
        title: { id: "Coba di kepalamu", en: "Try it in your head" },
        body: {
          id: `Coba partition \`[7, 2, 9, 4]\` di kertas dengan pivot 4. Hanya 2 yang lebih kecil. Angka 2 ditukar dengan 7 di index 0, sehingga \`i\` menjadi 1. Di akhir, pivot 4 ditukar dengan elemen di index 1. Hasilnya \`[2, 4, 9, 7]\` dan posisi pivot adalah 1. Perhatikan bahwa sisi kanan belum terurut.`,
          en: `Try partitioning \`[7, 2, 9, 4]\` on paper with pivot 4. Only 2 is smaller. The 2 is swapped with the 7 at index 0, so \`i\` becomes 1. At the end, the pivot 4 is swapped with the element at index 1. The result is \`[2, 4, 9, 7]\` and the pivot position is 1. Notice that the right side is still unsorted.`,
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "python-quick-sort-1-meaning",
      prompt: {
        id: "Partition selesai pada list angka berbeda, dengan pivot di index p. Elemen lebih kecil dipindah ke kiri. Mana yang pasti benar?",
        en: "Partition has finished on a list of distinct numbers, with the pivot at index p. Smaller elements were moved to the left. Which is certainly true?",
      },
      choices: [
        {
          prompt: { id: "Pernyataan", en: "Statement" },
          options: [
            { id: "Seluruh list sudah terurut", en: "The whole list is now sorted" },
            { id: "Pivot selalu berada di tengah", en: "The pivot is always in the middle" },
            {
              id: "Pivot sudah di posisi akhirnya, tetapi kedua sisi belum tentu terurut",
              en: "The pivot is in its final position, but the two sides may not be sorted",
            },
            { id: "Sisi kiri sudah terurut", en: "The left side is sorted" },
          ],
        },
      ],
      explanation: {
        id: "Semua yang di kiri lebih kecil dan semua yang di kanan lebih besar, jadi pivot tidak perlu pindah lagi. Urutan di dalam tiap sisi belum diatur. Posisi pivot bergantung pada nilainya.",
        en: "Everything on the left is smaller and everything on the right is larger, so the pivot never has to move again. The order inside each side is not arranged yet. Where the pivot lands depends on its value.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "python-quick-sort-1-trace",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "Fill in the variables right after the given line has run.",
      },
      explanation: {
        id: "Pivot adalah 6. Hanya 4 dan 2 yang lebih kecil, jadi i naik dua kali. i menunjuk tempat berikutnya untuk elemen kecil, dan di akhir pivot ditukar ke sana.",
        en: "The pivot is 6. Only 4 and 2 are smaller, so i moves twice. i marks the next slot for a small element, and at the end the pivot is swapped there.",
      },
      task: {
        type: "trace",
        code: `a = [9, 4, 8, 2, 6]
pivot = a[4]
i = 0
for j in range(4):
    if a[j] < pivot:
        a[i], a[j] = a[j], a[i]
        i += 1
a[i], a[4] = a[4], a[i]`,
        checkpoints: [
          { line: 7, visit: 1, variables: ["a", "i", "j"] },
          { line: 7, visit: 2, variables: ["a", "i", "j"] },
          { line: 8, visit: 1, variables: ["a", "i"] },
        ],
      },
    },
    {
      ...base,
      id: "python-quick-sort-1-write",
      prompt: {
        id: "Lengkapi partition(a) dengan skema Lomuto. Pivot adalah elemen terakhir. i mulai dari 0, dan j berjalan dari kiri sampai sebelum pivot. Jika a[j] < pivot, tukar a[i] dengan a[j] lalu naikkan i. Terakhir, tukar a[i] dengan pivot dan kembalikan i. Ubah a di tempat. Untuk list kosong, kembalikan -1.",
        en: "Complete partition(a) with the Lomuto scheme. The pivot is the last element. i starts at 0, and j goes from the left up to just before the pivot. If a[j] < pivot, swap a[i] with a[j] and raise i. Finally swap a[i] with the pivot and return i. Change a in place. For an empty list, return -1.",
      },
      starter: `def partition(a):
    return 0`,
      solution: `def partition(a):
    if not a:
        return -1
    high = len(a) - 1
    pivot = a[high]
    i = 0
    for j in range(high):
        if a[j] < pivot:
            a[i], a[j] = a[j], a[i]
            i += 1
    a[i], a[high] = a[high], a[i]
    return i`,
      explanation: {
        id: "i memisahkan elemen yang lebih kecil dari yang lain. Setiap elemen kecil ditukar ke posisi i. List kosong perlu diperiksa dulu karena tidak punya pivot.",
        en: "i separates the smaller elements from the rest. Each small element is swapped into position i. The empty list has to be checked first because it has no pivot.",
      },
      task: {
        type: "code",
        tests: [
          { call: "(lambda a: [partition(a), a])([8, 3, 9, 1, 6])", expected: "[2, [3, 1, 6, 8, 9]]" },
          { call: "(lambda a: [partition(a), a])([6, 2, 4])", expected: "[1, [2, 4, 6]]" },
          { call: "(lambda a: [partition(a), a])([])", expected: "[-1, []]", hidden: true },
          { call: "(lambda a: [partition(a), a])([5])", expected: "[0, [5]]", hidden: true },
          { call: "(lambda a: [partition(a), a])([7, 7, 7])", expected: "[0, [7, 7, 7]]", hidden: true },
          { call: "(lambda a: [partition(a), a])([0, -5, 6, -1])", expected: "[1, [-5, -1, 6, 0]]", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-quick-sort-1-output",
      prompt: {
        id: "Tulis semua output program, satu baris per print().",
        en: "Write everything the program prints, one line per print().",
      },
      explanation: {
        id: "Pivot 5. Angka 2 dan 3 lebih kecil, jadi pivot berakhir di index 2. Penukaran juga memindahkan elemen lain: 6 berakhir paling belakang, sehingga sisi kanan menjadi 7, 8, 9, 6.",
        en: "The pivot is 5. 2 and 3 are smaller, so the pivot ends at index 2. The swaps also move other elements: 6 ends up last, so the right side is 7, 8, 9, 6.",
      },
      task: {
        type: "output",
        code: `def partition(a):
    high = len(a) - 1
    pivot = a[high]
    i = 0
    for j in range(high):
        if a[j] < pivot:
            a[i], a[j] = a[j], a[i]
            i += 1
    a[i], a[high] = a[high], a[i]
    return i

items = [6, 9, 2, 7, 8, 3, 5]
print(partition(items))
print(items)`,
      },
    },
    {
      ...base,
      id: "python-quick-sort-1-count",
      prompt: {
        id: "Hitung hanya pemanggilan print() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 12, apa rumus tepatnya untuk n ≥ 1, dan bagaimana pertumbuhannya?",
        en: "Count only the print() calls when work(n) is called once. How many are there for n = 12, what is the exact formula for n ≥ 1, and how does it grow?",
      },
      explanation: {
        id: "j berjalan dari index 0 sampai sebelum pivot, jadi setiap elemen selain pivot dibandingkan sekali. Jumlahnya n - 1, apa pun isi list. Satu partition bersifat linear.",
        en: "j goes from index 0 up to just before the pivot, so every element except the pivot is compared once. The count is n - 1, whatever the list holds. One partition is linear.",
      },
      task: {
        type: "complexity",
        code: `def work(n):
    a = list(range(n, 0, -1))
    pivot = a[n - 1]
    i = 0
    for j in range(n - 1):
        print("compare", a[j], pivot)
        if a[j] < pivot:
            i += 1`,
        call: "work(n)",
        n: 12,
        formula: "n-1",
        growth: "linear",
      },
    },
    {
      ...base,
      id: "python-quick-sort-1-sorted-input",
      prompt: {
        id: "Partition Lomuto memakai elemen terakhir sebagai pivot dan memindahkan elemen yang lebih kecil (<) ke kiri. Inputnya [2, 4, 6, 8, 10]. Berapa elemen di tiap sisi pivot sesudahnya?",
        en: "Lomuto partition uses the last element as the pivot and moves smaller elements (<) to the left. The input is [2, 4, 6, 8, 10]. How many elements are on each side of the pivot afterwards?",
      },
      choices: [
        {
          prompt: { id: "Kiri dan kanan", en: "Left and right" },
          options: [
            { id: "0 di kiri, 4 di kanan", en: "0 on the left, 4 on the right" },
            { id: "4 di kiri, 0 di kanan", en: "4 on the left, 0 on the right" },
            { id: "2 di kiri, 2 di kanan", en: "2 on the left, 2 on the right" },
          ],
        },
      ],
      explanation: {
        id: "Pivot 10 adalah nilai terbesar, jadi empat elemen lain semuanya ke kiri dan sisi kanan kosong. List yang sudah terurut justru memberi pembagian paling tidak seimbang untuk pivot terakhir.",
        en: "The pivot 10 is the largest value, so the other four go left and the right side is empty. An already sorted list gives the most unbalanced split for a last-element pivot.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "python-quick-sort-1-smallest-pivot",
      prompt: {
        id: "Tulis semua output program, satu baris per print().",
        en: "Write everything the program prints, one line per print().",
      },
      ...varying(
        [9, 7, 12, 3],
        (int) => [int(8, 9), int(5, 7), int(10, 12), int(1, 4)],
        ([p, q, r, s]) => ({
          explanation: {
            id: `Tidak ada elemen yang lebih kecil dari pivot ${s}, jadi loop tidak menukar apa pun dan i tetap 0. Penukaran terakhir menaruh pivot di index 0 dan memindahkan ${p} ke ujung. Elemen lain tidak bergeser.`,
            en: `No element is smaller than the pivot ${s}, so the loop swaps nothing and i stays 0. The last swap puts the pivot at index 0 and moves ${p} to the end. The other elements do not shift.`,
          },
          task: {
            type: "output",
            code: `def partition(a):
    high = len(a) - 1
    pivot = a[high]
    i = 0
    for j in range(high):
        if a[j] < pivot:
            a[i], a[j] = a[j], a[i]
            i += 1
    a[i], a[high] = a[high], a[i]
    return i

items = [${p}, ${q}, ${r}, ${s}]
print(partition(items))
print(items)`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-quick-sort-1-equal-to-pivot",
      prompt: {
        id: "Perhatikan nilai yang sama dengan pivot. Tulis semua output program, satu baris per print().",
        en: "Watch the values equal to the pivot. Write everything the program prints, one line per print().",
      },
      ...varying(
        [11, 3, 5],
        (int) => [int(9, 12), int(1, 4), int(5, 8)],
        ([x, y, z]) => ({
          explanation: {
            id: `Kondisinya a[j] < pivot, jadi ${x} yang sama dengan pivot tidak dipindah ke kiri. Hanya ${y} dan ${z} yang lebih kecil, sehingga pivot berakhir di index 2 dan semua ${x} ada di posisi 2 sampai 4.`,
            en: `The condition is a[j] < pivot, so a ${x} equal to the pivot is not moved left. Only ${y} and ${z} are smaller, so the pivot ends at index 2 and every ${x} is in positions 2 to 4.`,
          },
          task: {
            type: "output",
            code: `def partition(a):
    high = len(a) - 1
    pivot = a[high]
    i = 0
    for j in range(high):
        if a[j] < pivot:
            a[i], a[j] = a[j], a[i]
            i += 1
    a[i], a[high] = a[high], a[i]
    return i

items = [${x}, ${y}, ${x}, ${z}, ${x}]
print(partition(items))
print(items)`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-quick-sort-1-lost-value",
      prompt: {
        id: "Penukaran di dalam loop ini ditulis sebagai dua assignment terpisah. Tulis semua output program, satu baris per print().",
        en: "The swap inside this loop is written as two separate assignments. Write everything the program prints, one line per print().",
      },
      ...varying(
        [9, 3, 4],
        (int) => [int(7, 9), int(1, 3), int(4, 6)],
        ([x, y, z]) => ({
          explanation: {
            id: `Saat ${y} ditemukan, a[0] = a[1] menimpa ${x}. Baris berikutnya hanya menyalin ${y} kembali. ${x} hilang dan ${y} muncul dua kali. Tulis a[i], a[j] = a[j], a[i] supaya kedua nilai lama terbaca dulu.`,
            en: `When ${y} is found, a[0] = a[1] overwrites ${x}. The next line only copies ${y} back. ${x} is lost and ${y} appears twice. Write a[i], a[j] = a[j], a[i] so both old values are read first.`,
          },
          task: {
            type: "output",
            code: `a = [${x}, ${y}, ${z}]
pivot = a[2]
i = 0
for j in range(2):
    if a[j] < pivot:
        a[i] = a[j]
        a[j] = a[i]
        i += 1
a[i], a[2] = pivot, a[i]
print(a)`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-quick-sort-1-self-swap",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis list seperti [1, 2, 3].",
        en: "Fill in the variables right after the given line has run. Write a list like [1, 2, 3].",
      },
      ...varying(
        [23, 31, 75, 4, 58],
        (int) => [int(20, 29), int(30, 39), int(70, 89), int(1, 9), int(50, 59)],
        ([p, q, big, small, pivot]) => ({
          explanation: {
            id: `${p} dan ${q} lebih kecil dari pivot, dan saat itu i sama dengan j, jadi elemen ditukar dengan dirinya sendiri. Baru setelah ${big} dilewati, i tertinggal dari j dan ${small} benar-benar pindah.`,
            en: `${p} and ${q} are smaller than the pivot, and at that time i equals j, so each element is swapped with itself. Only after ${big} is skipped does i fall behind j, and ${small} really moves.`,
          },
          task: {
            type: "trace",
            code: `a = [${p}, ${q}, ${big}, ${small}, ${pivot}]
pivot = a[4]
i = 0
for j in range(4):
    if a[j] < pivot:
        a[i], a[j] = a[j], a[i]
        i += 1
a[i], a[4] = a[4], a[i]`,
            checkpoints: [
              { line: 7, visit: 2, variables: ["a", "i", "j"] },
              { line: 7, visit: 3, variables: ["a", "i", "j"] },
              { line: 8, visit: 1, variables: ["a", "i"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-quick-sort-1-first-pivot",
      prompt: {
        id: "Kali ini pivot yang dipilih adalah elemen pertama. Ia ditukar dulu ke posisi terakhir, lalu loop Lomuto berjalan seperti biasa. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis list seperti [1, 2, 3].",
        en: "This time the chosen pivot is the first element. It is first swapped into the last position, then the usual Lomuto loop runs. Fill in the variables right after the given line has run. Write a list like [1, 2, 3].",
      },
      ...varying(
        [56, 68, 21, 85, 43],
        (int) => [int(50, 59), int(60, 79), int(10, 29), int(80, 99), int(30, 49)],
        ([pivot, big, small, bigger, low]) => ({
          explanation: {
            id: `Penukaran pertama menaruh ${pivot} di ujung dan ${low} di depan. ${low} dan ${small} lebih kecil dari pivot. Setelah loop, ${pivot} ditukar ke index 2, menggantikan ${big} yang pindah ke ujung.`,
            en: `The first swap puts ${pivot} at the end and ${low} in front. ${low} and ${small} are smaller than the pivot. After the loop, ${pivot} is swapped into index 2, replacing ${big}, which moves to the end.`,
          },
          task: {
            type: "trace",
            code: `a = [${pivot}, ${big}, ${small}, ${bigger}, ${low}]
pivot = a[0]
a[0], a[4] = a[4], a[0]
i = 0
for j in range(4):
    if a[j] < pivot:
        a[i], a[j] = a[j], a[i]
        i += 1
a[i], a[4] = a[4], a[i]`,
            checkpoints: [
              { line: 3, visit: 1, variables: ["a"] },
              { line: 8, visit: 2, variables: ["a", "i", "j"] },
              { line: 9, visit: 1, variables: ["a", "i"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-quick-sort-1-possible-result",
      prompt: {
        id: "List berisi 1, 3, 5, 8, 9 diacak, dengan 5 di posisi terakhir. Setelah partition dengan pivot 5, list mana yang mungkin menjadi hasilnya, dan index berapa yang dikembalikan?",
        en: "A list holding 1, 3, 5, 8, 9 is shuffled, with 5 in the last position. After partition with pivot 5, which list can be the result, and which index is returned?",
      },
      choices: [
        {
          prompt: { id: "Hasil yang mungkin", en: "Possible result" },
          options: options("[3, 1, 5, 9, 8]", "[1, 3, 8, 5, 9]", "[5, 3, 1, 9, 8]", "[3, 8, 5, 1, 9]"),
        },
        { prompt: { id: "Index yang dikembalikan", en: "Returned index" }, options: options("3", "2", "4") },
      ],
      explanation: {
        id: "Hasil yang sah punya semua nilai lebih kecil di kiri 5 dan semua nilai lebih besar di kanannya. Urutan di dalam tiap sisi boleh acak. Ada dua nilai yang lebih kecil, jadi 5 berada di index 2.",
        en: "A valid result has every smaller value left of 5 and every larger value right of it. The order inside each side may be anything. There are two smaller values, so 5 is at index 2.",
      },
      task: { type: "choice", answers: [0, 1] },
    },
    {
      ...base,
      id: "python-quick-sort-1-less-or-equal",
      prompt: {
        id: "partition dijalankan pada [7, 7, 7, 7, 7]. Index berapa yang dikembalikan untuk tiap kondisi di dalam loop?",
        en: "partition runs on [7, 7, 7, 7, 7]. Which index is returned for each condition inside the loop?",
      },
      choices: [
        { prompt: { id: "Dengan a[j] < pivot", en: "With a[j] < pivot" }, options: options("4", "0", "2") },
        { prompt: { id: "Dengan a[j] <= pivot", en: "With a[j] <= pivot" }, options: options("4", "0", "2") },
      ],
      explanation: {
        id: "Dengan <, tidak ada yang lolos sehingga i tetap 0. Dengan <=, keempat elemen sebelum pivot lolos sehingga i menjadi 4. Keduanya membuat salah satu sisi kosong, jadi banyak nilai sama membuat pembagian tidak seimbang.",
        en: "With <, nothing passes, so i stays 0. With <=, all four elements before the pivot pass, so i becomes 4. Both leave one side empty, so many equal values give an unbalanced split.",
      },
      task: { type: "choice", answers: [1, 0] },
    },
    {
      ...base,
      id: "python-quick-sort-1-move-smaller",
      prompt: {
        id: "Lengkapi move_smaller(a, value). Pindahkan semua elemen yang lebih kecil dari value ke depan dengan cara Lomuto: i mulai dari 0, j memeriksa semua elemen, dan jika a[j] < value, tukar a[i] dengan a[j] lalu naikkan i. Kembalikan banyaknya elemen yang lebih kecil. value belum tentu ada di a. Untuk list kosong, kembalikan 0.",
        en: "Complete move_smaller(a, value). Move every element smaller than value to the front the Lomuto way: i starts at 0, j checks all elements, and if a[j] < value, swap a[i] with a[j] and raise i. Return how many elements are smaller. value does not have to be in a. For an empty list, return 0.",
      },
      starter: `def move_smaller(a, value):
    return 0`,
      solution: `def move_smaller(a, value):
    i = 0
    for j in range(len(a)):
        if a[j] < value:
            a[i], a[j] = a[j], a[i]
            i += 1
    return i`,
      explanation: {
        id: "Di sini patokannya bukan elemen list, jadi loop memeriksa semua elemen dan tidak ada penukaran terakhir. Nilai akhir i sama dengan banyaknya elemen yang lebih kecil.",
        en: "Here the reference is not an element of the list, so the loop checks every element and there is no last swap. The final i equals the number of smaller elements.",
      },
      task: {
        type: "code",
        tests: [
          { call: "(lambda a: [move_smaller(a, 6), a])([8, 3, 9, 5])", expected: "[2, [3, 5, 9, 8]]" },
          { call: "(lambda a: [move_smaller(a, 5), a])([2, 9, 4])", expected: "[2, [2, 4, 9]]" },
          { call: "(lambda a: [move_smaller(a, 4), a])([])", expected: "[0, []]", hidden: true },
          { call: "(lambda a: [move_smaller(a, 6), a])([6, 7])", expected: "[0, [6, 7]]", hidden: true },
          { call: "(lambda a: [move_smaller(a, 20), a])([4, 2])", expected: "[2, [4, 2]]", hidden: true },
          { call: "(lambda a: [move_smaller(a, 0), a])([0, -5, 3, -2])", expected: "[2, [-5, -2, 3, 0]]", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-quick-sort-1-fix-compare",
      prompt: {
        id: "partition(a) harus memakai skema Lomuto dengan elemen terakhir sebagai pivot, mengubah a di tempat, dan mengembalikan index pivot. Untuk list kosong hasilnya -1. Kode ini kadang salah. Cari dan perbaiki bug-nya.",
        en: "partition(a) must use the Lomuto scheme with the last element as the pivot, change a in place and return the pivot index. For an empty list the result is -1. This code is sometimes wrong. Find and fix the bug.",
      },
      starter: `def partition(a):
    if not a:
        return -1
    high = len(a) - 1
    pivot = a[high]
    i = 0
    for j in range(high):
        if a[j] < a[i]:
            a[i], a[j] = a[j], a[i]
            i += 1
    a[i], a[high] = a[high], a[i]
    return i`,
      solution: `def partition(a):
    if not a:
        return -1
    high = len(a) - 1
    pivot = a[high]
    i = 0
    for j in range(high):
        if a[j] < pivot:
            a[i], a[j] = a[j], a[i]
            i += 1
    a[i], a[high] = a[high], a[i]
    return i`,
      explanation: {
        id: "a[i] hanyalah tempat berikutnya untuk elemen kecil, bukan patokan. Nilainya berubah-ubah selama loop. Setiap elemen harus dibandingkan dengan pivot.",
        en: "a[i] is only the next slot for a small element, not the reference. Its value changes during the loop. Every element has to be compared with pivot.",
      },
      task: {
        type: "code",
        tests: [
          { call: "(lambda a: [partition(a), a])([8, 6, 1, 4])", expected: "[1, [1, 4, 8, 6]]" },
          { call: "(lambda a: [partition(a), a])([9, 7, 2])", expected: "[0, [2, 7, 9]]" },
          { call: "(lambda a: [partition(a), a])([])", expected: "[-1, []]", hidden: true },
          { call: "(lambda a: [partition(a), a])([3])", expected: "[0, [3]]", hidden: true },
          { call: "(lambda a: [partition(a), a])([2, 4, 6])", expected: "[2, [2, 4, 6]]", hidden: true },
          { call: "(lambda a: [partition(a), a])([5, 5, 2, 5])", expected: "[1, [2, 5, 5, 5]]", hidden: true },
        ],
      },
    },
  ],
};
