import type { LevelContent } from "../types";

const base = { version: 1, level: "bubble-sort-1" };
const predict = {
  id: "Tulis semua output program, satu baris per print().",
  en: "Write everything the program prints, one line per print().",
};

export const bubbleSort1: LevelContent = {
  lesson: {
    level: "bubble-sort-1",
    sections: [
      {
        title: { id: "Gelembung yang naik", en: "Rising bubbles" },
        body: {
          id: `Bayangkan beberapa orang berbaris dan ingin urut dari yang pendek ke yang tinggi. Aturannya sederhana: lihat dua orang yang bersebelahan. Kalau yang kiri lebih tinggi, mereka bertukar tempat. Lalu geser perhatianmu satu langkah ke kanan.

Setelah satu kali jalan sampai ujung, orang paling tinggi pasti sudah ada di paling kanan. Ia terbawa terus, seperti gelembung yang naik ke permukaan.

Satu kali jalan ini disebut pass. Bubble sort mengulang pass sampai list terurut.`,
          en: `Picture a few people in a line who want to stand from shortest to tallest. The rule is simple: look at two neighbors. If the left one is taller, they swap places. Then move your attention one step to the right.

After one walk to the end, the tallest person is surely at the far right. They were carried along, like a bubble rising to the surface.

One such walk is called a pass. Bubble sort repeats passes until the list is sorted.`,
        },
      },
      {
        title: { id: "Menukar dua nilai", en: "Swapping two values" },
        body: {
          id: `Kalau kamu menulis \`a[0] = a[1]\` lalu \`a[1] = a[0]\`, nilai lama di index 0 hilang dan kedua elemen menjadi sama.

Python bisa menukar dalam satu baris: \`a[0], a[1] = a[1], a[0]\`. Sisi kanan dibaca dulu, yaitu 4 dan 9. Baru keduanya disimpan ke sisi kiri. Jadi tidak ada nilai yang hilang, dan baris 3 mencetak \`[4, 9]\`.`,
          en: `If you write \`a[0] = a[1]\` and then \`a[1] = a[0]\`, the old value at index 0 is lost and both elements become the same.

Python can swap in one line: \`a[0], a[1] = a[1], a[0]\`. The right side is read first, which gives 4 and 9. Only then are both stored into the left side. So no value is lost, and line 3 prints \`[4, 9]\`.`,
        },
        code: `a = [9, 4]
a[0], a[1] = a[1], a[0]
print(a)`,
      },
      {
        title: { id: "Contoh trace dengan early exit", en: "Worked trace with early exit" },
        body: {
          id: `Variabel \`swapped\` mencatat apakah pass ini menukar sesuatu. Kalau tidak ada swap, semua pasangan sudah berurutan, jadi kita boleh berhenti. Ini disebut early exit.

Variabel \`end\` adalah index terakhir yang masih perlu dibandingkan. Ia berkurang setelah setiap pass karena ujung kanan sudah final.

Pass pertama: 6 dan 2 ditukar, lalu 6 dan 4 ditukar. List menjadi \`[2, 4, 6]\`. Pass kedua hanya membandingkan 2 dan 4, tidak ada swap. \`swapped\` tetap False, loop berhenti, dan baris 11 mencetak \`[2, 4, 6]\`.`,
          en: `The variable \`swapped\` records whether this pass swapped anything. If there was no swap, every pair is already in order, so we may stop. This is called early exit.

The variable \`end\` is the last index that still has to be compared. It goes down after every pass because the right end is final.

First pass: 6 and 2 swap, then 6 and 4 swap. The list becomes \`[2, 4, 6]\`. The second pass only compares 2 and 4, with no swap. \`swapped\` stays False, the loop stops, and line 11 prints \`[2, 4, 6]\`.`,
        },
        code: `a = [6, 2, 4]
end = len(a) - 1
swapped = True
while swapped:
    swapped = False
    for i in range(end):
        if a[i] > a[i + 1]:
            a[i], a[i + 1] = a[i + 1], a[i]
            swapped = True
    end -= 1
print(a)`,
      },
      {
        title: { id: "Biaya", en: "Cost" },
        body: {
          id: `Pada input terbalik, setiap pass hanya memfinalkan satu nilai lagi. Jumlah perbandingannya \`n - 1\`, lalu \`n - 2\`, sampai 1. Totalnya sekitar setengah dari n kuadrat, jadi O(n²).

Pada input yang sudah terurut, satu pass tanpa swap cukup. Itu O(n). Memori tambahannya O(1) karena list diubah di tempat. Di program sehari-hari, pakai \`a.sort()\` atau \`sorted(a)\` yang jauh lebih cepat. Bubble sort dipelajari untuk memahami cara mengurutkan.`,
          en: `On reversed input, each pass makes only one more value final. The comparisons are \`n - 1\`, then \`n - 2\`, down to 1. The total is about half of n squared, so O(n²).

On sorted input, one pass with no swap is enough. That is O(n). The extra memory is O(1) because the list is changed in place. In everyday programs, use \`a.sort()\` or \`sorted(a)\`, which are much faster. You study bubble sort to understand how sorting works.`,
        },
      },
      {
        title: { id: "Kesalahan umum dan ringkasan", en: "Common mistakes and summary" },
        body: {
          id: `Perhatikan tiga hal. Inner loop harus memakai \`range(end)\`, sehingga \`a[i + 1]\` tidak pernah melewati ujung list. \`swapped\` harus diatur ulang ke False di awal setiap pass. Bandingkan dengan \`>\`, bukan \`>=\`, supaya nilai yang sama tidak ditukar dan urutannya tetap.

Saat menelusuri dengan tangan, tulis isi list setelah setiap swap, bukan hanya di akhir pass. Tandai juga bagian kanan yang sudah final. Ingat bahwa \`range(end)\` dibuat saat \`for\` mulai, jadi setiap pass memakai nilai \`end\` pada saat itu. Di akhir setiap pass, cek nilai \`swapped\` sebelum memutuskan apakah loop masih berlanjut.`,
          en: `Watch three things. The inner loop must use \`range(end)\`, so that \`a[i + 1]\` never goes past the end of the list. \`swapped\` must be reset to False at the start of every pass. Compare with \`>\`, not \`>=\`, so equal values are not swapped and keep their order.

When you trace by hand, write the list after every swap, not only at the end of a pass. Also mark the right part that is already final. Remember that \`range(end)\` is built when the \`for\` starts, so each pass uses the value of \`end\` at that moment. At the end of every pass, check \`swapped\` before you decide whether the loop goes on.`,
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "python-bubble-sort-1-one-pass",
      prompt: predict,
      explanation: {
        id: "Loop ini hanya satu pass. Angka 6 terus ditukar ke kanan sampai di ujung, tetapi elemen lain belum tentu terurut: 5 masih di kiri 3. Kesalahan umum adalah mengira satu pass sudah mengurutkan semuanya.",
        en: "This loop is only one pass. The 6 keeps swapping to the right until it reaches the end, but the other elements are not sorted yet: 5 is still left of 3. The common mistake is to think one pass sorts everything.",
      },
      task: {
        type: "output",
        code: `a = [6, 2, 5, 3]
for i in range(len(a) - 1):
    if a[i] > a[i + 1]:
        a[i], a[i + 1] = a[i + 1], a[i]
print(a)`,
      },
    },
    {
      ...base,
      id: "python-bubble-sort-1-two-passes",
      prompt: {
        id: "Bubble sort menaik membandingkan pasangan bersebelahan dari kiri ke kanan. Apa isi [8, 6, 4, 2] setelah tepat dua pass penuh?",
        en: "An ascending bubble sort compares neighbor pairs from left to right. What does [8, 6, 4, 2] hold after exactly two full passes?",
      },
      choices: [
        {
          prompt: { id: "Isi list", en: "List contents" },
          options: [
            { id: "2, 4, 6, 8", en: "2, 4, 6, 8" },
            { id: "6, 4, 2, 8", en: "6, 4, 2, 8" },
            { id: "4, 2, 6, 8", en: "4, 2, 6, 8" },
            { id: "2, 4, 8, 6", en: "2, 4, 8, 6" },
          ],
        },
      ],
      explanation: {
        id: "Pass pertama membawa 8 ke ujung: 6, 4, 2, 8. Pass kedua membawa 6 ke posisi sebelum 8: 4, 2, 6, 8. Setiap pass menjamin satu nilai terbesar lagi berada di tempatnya.",
        en: "The first pass carries 8 to the end: 6, 4, 2, 8. The second pass carries 6 to the place before 8: 4, 2, 6, 8. Each pass guarantees that one more large value is in its final place.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "python-bubble-sort-1-trace",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis list seperti [1, 2, 3].",
        en: "Fill in the variables right after the given line has run. Write a list like [1, 2, 3].",
      },
      explanation: {
        id: "Pass pertama melakukan dua swap, lalu end berkurang. Pass kedua tidak menukar apa pun, sehingga swapped tetap False dan loop berhenti. swapped diatur ulang menjadi False di awal setiap pass.",
        en: "The first pass makes two swaps, then end goes down. The second pass swaps nothing, so swapped stays False and the loop stops. swapped is reset to False at the start of every pass.",
      },
      task: {
        type: "trace",
        code: `a = [4, 1, 3]
end = len(a) - 1
swapped = True
while swapped:
    swapped = False
    for i in range(end):
        if a[i] > a[i + 1]:
            a[i], a[i + 1] = a[i + 1], a[i]
            swapped = True
    end -= 1`,
        checkpoints: [
          { line: 8, visit: 1, variables: ["i", "a"] },
          { line: 8, visit: 2, variables: ["i", "a"] },
          { line: 10, visit: 2, variables: ["end", "swapped"] },
        ],
      },
    },
    {
      ...base,
      id: "python-bubble-sort-1-sorted-cost",
      prompt: {
        id: "Input work(n) sudah terurut menaik. Hitung hanya pemanggilan print(), yaitu satu per perbandingan. Berapa jumlahnya untuk n = 9, apa rumusnya untuk n ≥ 1, dan bagaimana pertumbuhannya?",
        en: "The input in work(n) is already sorted in ascending order. Count only the print() calls, one per comparison. How many are there for n = 9, what is the formula for n ≥ 1, and how does it grow?",
      },
      explanation: {
        id: "Pass pertama membuat n - 1 perbandingan dan tidak menukar apa pun. swapped tetap False, jadi tidak ada pass kedua. Karena early exit, input terurut hanya butuh waktu linear, bukan kuadratik.",
        en: "The first pass makes n - 1 comparisons and swaps nothing. swapped stays False, so there is no second pass. Thanks to the early exit, sorted input takes linear time, not quadratic.",
      },
      task: {
        type: "complexity",
        code: `def work(n):
    a = list(range(n))
    end = len(a) - 1
    swapped = True
    while swapped:
        swapped = False
        for i in range(end):
            print("compare", i)
            if a[i] > a[i + 1]:
                a[i], a[i + 1] = a[i + 1], a[i]
                swapped = True
        end -= 1`,
        call: "work(n)",
        n: 9,
        formula: "n-1",
        growth: "linear",
      },
    },
    {
      ...base,
      id: "python-bubble-sort-1-swap-count",
      prompt: predict,
      explanation: {
        id: "Pass 1 menukar (5, 2) dan (5, 4), pass 2 menukar (3, 2). List sudah terurut setelah pass 2, tetapi loop baru tahu setelah pass 3 tidak menukar apa pun. Pass terakhir itu sering terlupa.",
        en: "Pass 1 swaps (5, 2) and (5, 4), pass 2 swaps (3, 2). The list is sorted after pass 2, but the loop only knows after pass 3 swaps nothing. That last pass is often forgotten.",
      },
      task: {
        type: "output",
        code: `a = [3, 5, 2, 4]
passes = 0
swaps = 1
while swaps > 0:
    swaps = 0
    passes += 1
    for i in range(len(a) - 1):
        if a[i] > a[i + 1]:
            a[i], a[i + 1] = a[i + 1], a[i]
            swaps += 1
    print(passes, swaps)`,
      },
    },
    {
      ...base,
      id: "python-bubble-sort-1-pass",
      prompt: {
        id: "Tulis bubble_pass(values) yang menjalankan satu pass bubble sort menaik, dari kiri ke kanan, langsung pada list itu. Tukar pasangan bersebelahan hanya jika yang kiri lebih besar. Kembalikan banyaknya swap. Untuk list kosong atau satu elemen, kembalikan 0.",
        en: "Write bubble_pass(values), which runs one pass of an ascending bubble sort, from left to right, on the list itself. Swap a neighbor pair only if the left one is larger. Return the number of swaps. For an empty list or a single element, return 0.",
      },
      starter: `def bubble_pass(values):
    pass`,
      solution: `def bubble_pass(values):
    swaps = 0
    for i in range(len(values) - 1):
        if values[i] > values[i + 1]:
            values[i], values[i + 1] = values[i + 1], values[i]
            swaps += 1
    return swaps`,
      explanation: {
        id: "Batasnya range(len(values) - 1) karena setiap langkah membaca values[i + 1]. Tukar dengan satu baris tuple swap supaya tidak ada nilai yang hilang. Nilai yang sama tidak perlu ditukar.",
        en: "The limit is range(len(values) - 1) because every step reads values[i + 1]. Swap with a one-line tuple swap so no value is lost. Equal values do not need a swap.",
      },
      task: {
        type: "code",
        tests: [
          { call: "(lambda a: [bubble_pass(a), a])([5, 2, 4])", expected: "[2, [2, 4, 5]]" },
          { call: "(lambda a: [bubble_pass(a), a])([2, 4, 6])", expected: "[0, [2, 4, 6]]" },
          { call: "(lambda a: [bubble_pass(a), a])([])", expected: "[0, []]", hidden: true },
          { call: "(lambda a: [bubble_pass(a), a])([8])", expected: "[0, [8]]", hidden: true },
          { call: "(lambda a: [bubble_pass(a), a])([3, 3, 1])", expected: "[1, [3, 1, 3]]", hidden: true },
          { call: "(lambda a: [bubble_pass(a), a])([-2, -6, -4])", expected: "[2, [-6, -4, -2]]", hidden: true },
        ],
      },
    },
  ],
};
