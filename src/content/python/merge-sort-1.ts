import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "merge-sort-1" };
const options = (...texts: string[]) => texts.map((text) => ({ id: text, en: text }));

export const mergeSort1: LevelContent = {
  lesson: {
    level: "merge-sort-1",
    sections: [
      {
        title: { id: "Dua antrean yang sudah rapi", en: "Two tidy queues" },
        body: {
          id: `Bayangkan dua antrean anak yang masing-masing sudah berbaris dari yang terpendek. Kamu ingin membuat satu barisan. Kamu tidak perlu mengacak semuanya. Cukup lihat anak paling depan di tiap antrean, ambil yang lebih pendek, lalu ulangi.

Itulah merge: menggabungkan dua list terurut menjadi satu list terurut. Syaratnya penting. Kedua input harus sudah terurut. Kalau tidak, elemen terdepan belum tentu yang terkecil, dan hasilnya bisa salah.

Merge adalah bagian utama dari merge sort, yang kamu pelajari di level berikutnya.`,
          en: `Picture two queues of children, each already lined up from shortest to tallest. You want a single line. You do not need to reshuffle everyone. Just look at the child at the front of each queue, take the shorter one, and repeat.

That is a merge: joining two sorted lists into one sorted list. The condition matters. Both inputs must already be sorted. Otherwise the front element may not be the smallest one, and the result can be wrong.

Merge is the main part of merge sort, which you learn in the next level.`,
        },
      },
      {
        title: { id: "Dua penunjuk dan satu hasil", en: "Two pointers and one result" },
        body: {
          id: `Kita tidak menghapus elemen dari depan list, karena \`pop(0)\` mahal. Sebagai gantinya, index \`i\` menunjuk elemen berikutnya di \`a\`, dan \`j\` di \`b\`.

Selama keduanya masih punya elemen, bandingkan \`a[i]\` dengan \`b[j]\`. Masukkan yang lebih kecil ke \`result\`, lalu naikkan index sisi itu saja. Kalau sama, ambil dari \`a\`. Aturan ini membuat urutan asli nilai yang sama tetap terjaga, atau disebut stable.

Ikuti program ini. Baris 8 mengambil 3, lalu baris 11 mengambil 4 dan 5. Sesudahnya \`b\` habis dan loop berhenti, dengan \`result\` berisi \`[3, 4, 5]\`. Baris 13 menyalin sisa \`a\`, yaitu 8 dan 10. \`a[i:]\` adalah slice dari index \`i\` sampai akhir.`,
          en: `We do not remove elements from the front of a list, because \`pop(0)\` is expensive. Instead, index \`i\` points at the next element of \`a\`, and \`j\` at the next one of \`b\`.

While both still have elements, compare \`a[i]\` with \`b[j]\`. Append the smaller one to \`result\`, then raise only the index of that side. If they are equal, take from \`a\`. This rule keeps equal values in their original order, which is called stable.

Follow this program. Line 8 takes 3, then line 11 takes 4 and 5. After that \`b\` is used up and the loop stops, with \`result\` equal to \`[3, 4, 5]\`. Line 13 copies the rest of \`a\`, which is 8 and 10. \`a[i:]\` is a slice from index \`i\` to the end.`,
        },
        code: `a = [3, 8, 10]
b = [4, 5]
result = []
i = 0
j = 0
while i < len(a) and j < len(b):
    if a[i] <= b[j]:
        result.append(a[i])
        i += 1
    else:
        result.append(b[j])
        j += 1
result.extend(a[i:])
result.extend(b[j:])
print(result)`,
      },
      {
        title: { id: "Berapa biayanya", en: "What it costs" },
        body: {
          id: `Misalkan \`a\` berisi \`n\` elemen dan \`b\` berisi \`m\` elemen. Setiap elemen masuk ke \`result\` tepat satu kali, lewat \`append\` atau \`extend\`. Jadi waktunya \`O(n + m)\`.

Perbandingan paling banyak \`n + m - 1\` jika keduanya tidak kosong. Kalau semua elemen \`a\` lebih kecil, cukup \`n\` perbandingan, lalu sisanya disalin.

\`result\` adalah memori tambahan sebesar \`O(n + m)\`. Slice sisa juga membuat salinan sementara.`,
          en: `Say \`a\` has \`n\` elements and \`b\` has \`m\`. Every element goes into \`result\` exactly once, through \`append\` or \`extend\`. So the time is \`O(n + m)\`.

There are at most \`n + m - 1\` comparisons when both are non-empty. If every element of \`a\` is smaller, only \`n\` comparisons are needed, and the rest is copied.

\`result\` is extra memory of size \`O(n + m)\`. The leftover slice also makes a temporary copy.`,
        },
      },
      {
        title: { id: "Kesalahan umum dan checklist", en: "Common mistakes and checklist" },
        body: {
          id: `Kesalahan yang sering: lupa menyalin sisa, menaikkan \`i\` dan \`j\` sekaligus, dan membaca \`a[i]\` setelah \`a\` habis. Membaca di luar list menimbulkan \`IndexError\`.

Checklist: kedua input terurut, loop utama memakai \`and\`, sisa kedua list disalin, lalu uji dengan list kosong dan duplikat.`,
          en: `Frequent mistakes: forgetting to copy the leftover, raising \`i\` and \`j\` together, and reading \`a[i]\` after \`a\` is used up. Reading outside a list raises \`IndexError\`.

Checklist: both inputs are sorted, the main loop uses \`and\`, the leftover of both lists is copied, then test with empty lists and duplicates.`,
        },
      },
      {
        title: { id: "Coba di kepalamu", en: "Try it in your head" },
        body: {
          id: `Sebelum lanjut, coba merge \`[2, 7]\` dengan \`[3, 4, 9]\` di kertas. Tulis \`i\`, \`j\`, dan \`result\` setiap putaran. Urutan yang diambil adalah 2, 3, 4, lalu 7. Setelah itu \`a\` habis, jadi loop utama berhenti dan 9 disalin sebagai sisa. Kalau jawabanmu berbeda, cek index mana yang kamu naikkan.`,
          en: `Before moving on, try merging \`[2, 7]\` with \`[3, 4, 9]\` on paper. Write \`i\`, \`j\` and \`result\` on every turn. The values are taken in the order 2, 3, 4, then 7. After that \`a\` is used up, so the main loop stops and 9 is copied as the leftover. If your answer differs, check which index you raised.`,
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "python-merge-sort-1-trace",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "Fill in the variables right after the given line has run.",
      },
      explanation: {
        id: "Setiap putaran hanya membandingkan elemen terdepan yang belum diambil, lalu hanya index sisi yang diambil yang naik. Urutan yang diambil adalah 1, 2, 4, lalu loop berhenti karena b habis. Kesalahan umum adalah menaikkan i dan j sekaligus.",
        en: "Each turn compares only the first untaken element of each side, and only the index of the side that was taken moves. The values are taken in the order 1, 2, 4, and then the loop stops because b is used up. A common mistake is to raise both i and j at once.",
      },
      task: {
        type: "trace",
        code: `a = [1, 6, 9]
b = [2, 4]
result = []
i = 0
j = 0
while i < len(a) and j < len(b):
    if a[i] <= b[j]:
        result.append(a[i])
        i += 1
    else:
        result.append(b[j])
        j += 1`,
        checkpoints: [
          { line: 9, visit: 1, variables: ["result", "i", "j"] },
          { line: 12, visit: 1, variables: ["result", "i", "j"] },
          { line: 12, visit: 2, variables: ["result", "i", "j"] },
        ],
      },
    },
    {
      ...base,
      id: "python-merge-sort-1-leftover",
      prompt: {
        id: "a = [2, 5, 7, 8] dan b = [3, 4] sudah terurut naik. Loop merge berjalan selama kedua list masih punya elemen yang belum diambil. Saat loop itu selesai, apa isi result dan elemen mana yang belum diambil?",
        en: "a = [2, 5, 7, 8] and b = [3, 4] are sorted in ascending order. The merge loop runs while both lists still have untaken elements. When that loop ends, what is in result and which elements are still untaken?",
      },
      choices: [
        { prompt: { id: "Isi result", en: "Content of result" }, options: options("[2, 3, 4, 5]", "[2, 3, 4]", "[2, 3, 4, 5, 7, 8]") },
        { prompt: { id: "Belum diambil", en: "Still untaken" }, options: options("[8]", "[7, 8]", "[5, 7, 8]") },
      ],
      explanation: {
        id: "Yang diambil berturut-turut 2, 3, 4, lalu b habis sehingga loop berhenti sebelum 5 diambil. Sisa 5, 7, 8 sudah terurut, jadi cukup disalin ke belakang result.",
        en: "The values taken are 2, 3, 4, then b is used up, so the loop stops before 5 is taken. The leftover 5, 7, 8 is already sorted, so it is simply copied to the end of result.",
      },
      task: { type: "choice", answers: [1, 2] },
    },
    {
      ...base,
      id: "python-merge-sort-1-fix-leftover",
      prompt: {
        id: "merge(a, b) menerima dua list angka yang terurut naik dan mengembalikan satu list terurut naik berisi semua elemen keduanya, termasuk duplikat. Salah satu atau keduanya boleh kosong. Kode ini kehilangan sebagian elemen. Perbaiki.",
        en: "merge(a, b) takes two lists of numbers sorted in ascending order and returns one ascending list with all elements of both, duplicates included. Either or both may be empty. This code loses some elements. Fix it.",
      },
      starter: `def merge(a, b):
    result = []
    i = 0
    j = 0
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            result.append(a[i])
            i += 1
        else:
            result.append(b[j])
            j += 1
    return result`,
      solution: `def merge(a, b):
    result = []
    i = 0
    j = 0
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            result.append(a[i])
            i += 1
        else:
            result.append(b[j])
            j += 1
    result.extend(a[i:])
    result.extend(b[j:])
    return result`,
      explanation: {
        id: "Loop pertama berhenti begitu satu list habis, sehingga sisa list yang lain belum disalin. Tambahkan sisa a[i:] dan b[j:] ke result. Slice dari list yang sudah habis kosong, jadi hanya salah satunya yang menambah elemen.",
        en: "The loop stops as soon as one list is used up, so the rest of the other one is not copied. Add the leftovers a[i:] and b[j:] to result. The slice of a used up list is empty, so only one of them adds elements.",
      },
      task: {
        type: "code",
        tests: [
          { call: "merge([2, 6], [3, 8])", expected: "[2, 3, 6, 8]" },
          { call: "merge([5, 7], [4])", expected: "[4, 5, 7]" },
          { call: "merge([], [])", expected: "[]", hidden: true },
          { call: "merge([], [-3, 1])", expected: "[-3, 1]", hidden: true },
          { call: "merge([4, 4], [4])", expected: "[4, 4, 4]", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-merge-sort-1-count",
      prompt: {
        id: "Hitung hanya pemanggilan print() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 6, apa rumus tepatnya untuk n ≥ 1, dan bagaimana pertumbuhannya?",
        en: "Count only the print() calls when work(n) is called once. How many are there for n = 6, what is the exact formula for n ≥ 1, and how does it grow?",
      },
      explanation: {
        id: "a berisi angka genap dan b berisi angka ganjil, jadi pengambilan bergantian. Loop berhenti saat a habis dan b masih punya satu elemen. Itu berarti 2n - 1 perbandingan, dan pertumbuhannya linear.",
        en: "a holds even numbers and b holds odd numbers, so the takes alternate. The loop stops when a is used up and b still has one element. That is 2n - 1 comparisons, which grows linearly.",
      },
      task: {
        type: "complexity",
        code: `def work(n):
    a = list(range(0, 2 * n, 2))
    b = list(range(1, 2 * n, 2))
    i = 0
    j = 0
    while i < len(a) and j < len(b):
        print("compare", a[i], b[j])
        if a[i] <= b[j]:
            i += 1
        else:
            j += 1`,
        call: "work(n)",
        n: 6,
        formula: "2n-1",
        growth: "linear",
      },
    },
    {
      ...base,
      id: "python-merge-sort-1-ties",
      prompt: {
        id: "Tulis semua output program, satu baris per print().",
        en: "Write everything the program prints, one line per print().",
      },
      explanation: {
        id: "Karena perbandingannya <=, nilai yang sama diambil dari a lebih dulu. Ini membuat merge stable. Setelah a habis, sisa b dari index j dicetak oleh loop terakhir.",
        en: "Because the comparison is <=, equal values are taken from a first. This makes the merge stable. After a is used up, the last loop prints the rest of b from index j.",
      },
      task: {
        type: "output",
        code: `a = [2, 7]
b = [2, 7, 9]
i = 0
j = 0
while i < len(a) and j < len(b):
    if a[i] <= b[j]:
        print("a", a[i])
        i += 1
    else:
        print("b", b[j])
        j += 1
for x in b[j:]:
    print("rest", x)`,
      },
    },
    {
      ...base,
      id: "python-merge-sort-1-union",
      prompt: {
        id: "a dan b terurut naik dan masing-masing boleh berisi duplikat atau kosong. Lengkapi union(a, b) agar mengembalikan list terurut naik berisi setiap nilai dari a atau b tepat satu kali.",
        en: "a and b are sorted in ascending order, and each may contain duplicates or be empty. Complete union(a, b) so that it returns an ascending list with every value from a or b exactly once.",
      },
      starter: `def union(a, b):
    result = []
    return result`,
      solution: `def union(a, b):
    result = []
    i = 0
    j = 0
    while i < len(a) or j < len(b):
        if j >= len(b) or (i < len(a) and a[i] <= b[j]):
            value = a[i]
            i += 1
        else:
            value = b[j]
            j += 1
        if not result or value != result[-1]:
            result.append(value)
    return result`,
      explanation: {
        id: "Merge seperti biasa menghasilkan nilai dalam urutan naik, jadi duplikat selalu bersebelahan. Cukup bandingkan nilai yang diambil dengan result[-1], setelah memastikan result tidak kosong. Jangan lupa duplikat di dalam satu list dan sisa setelah satu list habis.",
        en: "A normal merge yields values in ascending order, so duplicates are always next to each other. Just compare the taken value with result[-1], after making sure result is not empty. Do not forget duplicates inside one list and the leftover after one list is used up.",
      },
      task: {
        type: "code",
        tests: [
          { call: "union([2, 4, 6], [4, 5])", expected: "[2, 4, 5, 6]" },
          { call: "union([1, 3], [4])", expected: "[1, 3, 4]" },
          { call: "union([], [])", expected: "[]", hidden: true },
          { call: "union([5, 5, 5], [])", expected: "[5]", hidden: true },
          { call: "union([-4, 1, 1], [-4, -2, 8, 8])", expected: "[-4, -2, 1, 8]", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-merge-sort-1-few-comparisons",
      prompt: {
        id: "Tulis semua output program, satu baris per print().",
        en: "Write everything the program prints, one line per print().",
      },
      ...varying(
        [7, 12, 13, 3, 4],
        (int) => [int(7, 9), int(10, 12), int(13, 15), int(1, 3), int(4, 6)],
        ([p, q, r, s, t]) => ({
          explanation: {
            id: `Kedua elemen b (${s} dan ${t}) lebih kecil dari ${p}, jadi hanya ada 2 perbandingan. Sesudah itu b habis, dan sisa a disalin tanpa dibandingkan. Batas n + m - 1 = 4 adalah jumlah paling banyak, bukan jumlah yang selalu terjadi.`,
            en: `Both elements of b (${s} and ${t}) are smaller than ${p}, so there are only 2 comparisons. After that b is used up, and the rest of a is copied without comparing. The bound n + m - 1 = 4 is the largest possible count, not what always happens.`,
          },
          task: {
            type: "output",
            code: `a = [${p}, ${q}, ${r}]
b = [${s}, ${t}]
result = []
i = 0
j = 0
comparisons = 0
while i < len(a) and j < len(b):
    comparisons += 1
    if a[i] <= b[j]:
        result.append(a[i])
        i += 1
    else:
        result.append(b[j])
        j += 1
result.extend(a[i:])
result.extend(b[j:])
print(comparisons)
print(result)`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-merge-sort-1-unsorted-input",
      prompt: {
        id: "Perhatikan isi kedua input. Tulis semua output program, satu baris per print().",
        en: "Look at the two inputs. Write everything the program prints, one line per print().",
      },
      ...varying(
        [7, 1, 4, 9],
        (int) => [int(6, 7), int(1, 2), int(3, 5), int(8, 9)],
        ([x, y, z, w]) => ({
          explanation: {
            id: `a tidak terurut. Merge hanya melihat elemen terdepan, jadi ${y} yang tersembunyi di belakang ${x} baru diambil sesudah ${x}. Hasilnya tidak terurut. Merge butuh kedua input yang sudah terurut.`,
            en: `a is not sorted. Merge only looks at the front elements, so ${y}, hidden behind ${x}, is taken only after ${x}. The result is not sorted. Merge needs two inputs that are already sorted.`,
          },
          task: {
            type: "output",
            code: `a = [${x}, ${y}]
b = [${z}, ${w}]
result = []
i = 0
j = 0
while i < len(a) and j < len(b):
    if a[i] <= b[j]:
        result.append(a[i])
        i += 1
    else:
        result.append(b[j])
        j += 1
result.extend(a[i:])
result.extend(b[j:])
print(result)`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-merge-sort-1-descending",
      prompt: {
        id: "Di sini kedua input terurut menurun. Tulis semua output program, satu baris per print().",
        en: "Here both inputs are sorted in descending order. Write everything the program prints, one line per print().",
      },
      ...varying(
        [19, 7, 15, 10, 2],
        (int) => [int(17, 19), int(7, 9), int(13, 15), int(10, 12), int(1, 5)],
        ([h, l, m, n, bottom]) => ({
          explanation: {
            id: `Dengan >=, elemen terdepan yang lebih besar diambil lebih dulu, sehingga hasilnya menurun: ${h} dari a, ${m} dan ${n} dari b, lalu ${l} dari a. Sisa b, yaitu ${bottom}, disalin paling akhir.`,
            en: `With >=, the larger front element is taken first, so the result is descending: ${h} from a, ${m} and ${n} from b, then ${l} from a. The rest of b, which is ${bottom}, is copied last.`,
          },
          task: {
            type: "output",
            code: `a = [${h}, ${l}]
b = [${m}, ${n}, ${bottom}]
result = []
i = 0
j = 0
while i < len(a) and j < len(b):
    if a[i] >= b[j]:
        result.append(a[i])
        i += 1
    else:
        result.append(b[j])
        j += 1
result.extend(a[i:])
result.extend(b[j:])
print(result)`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-merge-sort-1-one-loop",
      prompt: {
        id: "Versi ini memakai satu loop: elemen diambil dari a jika b sudah habis, atau jika a masih ada dan a[i] <= b[j]. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis list seperti [1, 2, 3].",
        en: "This version uses one loop: an element is taken from a if b is used up, or if a still has one and a[i] <= b[j]. Fill in the variables right after the given line has run. Write a list like [1, 2, 3].",
      },
      ...varying(
        [1, 8, 5, 7],
        (int) => [int(1, 3), int(8, 9), int(4, 5), int(6, 7)],
        ([p, q, r, s]) => ({
          explanation: {
            id: `Urutan yang diambil: ${p} dari a, ${r} dan ${s} dari b, lalu ${q} dari a. Pada putaran keempat j sama dengan len(b), jadi bagian kiri or sudah benar dan b[j] tidak dibaca. Satu loop ini menggantikan loop utama dan penyalinan sisa.`,
            en: `The values are taken in this order: ${p} from a, ${r} and ${s} from b, then ${q} from a. In the fourth turn j equals len(b), so the left side of or is already true and b[j] is not read. This single loop replaces the main loop and the leftover copying.`,
          },
          task: {
            type: "trace",
            code: `a = [${p}, ${q}]
b = [${r}, ${s}]
result = []
i = 0
j = 0
for k in range(4):
    if j == len(b) or (i < len(a) and a[i] <= b[j]):
        result.append(a[i])
        i += 1
    else:
        result.append(b[j])
        j += 1
    print(k)`,
            checkpoints: [
              { line: 13, visit: 2, variables: ["result", "i", "j"] },
              { line: 13, visit: 3, variables: ["result", "i", "j"] },
              { line: 13, visit: 4, variables: ["result", "i", "j"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-merge-sort-1-from-back",
      prompt: {
        id: "nums punya dua tempat kosong (berisi 0) di belakang untuk menampung b. Merge berjalan dari belakang: nilai terbesar ditulis lebih dulu di index k. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis list seperti [1, 2, 3].",
        en: "nums has two free slots (holding 0) at the end to take b. The merge runs from the back: the largest value is written first at index k. Fill in the variables right after the given line has run. Write a list like [1, 2, 3].",
      },
      ...varying(
        [2, 6, 10, 4, 8],
        (int) => [int(1, 2), int(5, 6), int(9, 12), int(3, 4), int(7, 8)],
        ([p, q, r, s, t]) => ({
          explanation: {
            id: `${r} ditulis di index 4, lalu ${t} dari b di index 3, lalu ${q} di index 2, dan ${s} di index 1. ${p} sudah di tempatnya. Karena menulis dari belakang, elemen nums yang belum dibaca tidak tertimpa.`,
            en: `${r} is written at index 4, then ${t} from b at index 3, then ${q} at index 2, and ${s} at index 1. ${p} is already in place. Writing from the back never overwrites an element of nums that was not read yet.`,
          },
          task: {
            type: "trace",
            code: `nums = [${p}, ${q}, ${r}, 0, 0]
b = [${s}, ${t}]
i = 2
j = 1
k = 4
while j >= 0:
    if i >= 0 and nums[i] > b[j]:
        nums[k] = nums[i]
        i -= 1
    else:
        nums[k] = b[j]
        j -= 1
    k -= 1`,
            checkpoints: [
              { line: 13, visit: 1, variables: ["nums", "i", "j"] },
              { line: 13, visit: 2, variables: ["nums", "i", "j"] },
              { line: 13, visit: 4, variables: ["nums", "i", "j"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-merge-sort-1-push-cost",
      prompt: {
        id: "b berisi dua kali lebih banyak elemen daripada a. Hitung hanya pemanggilan print() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 7, apa rumus tepatnya untuk n ≥ 1, dan bagaimana pertumbuhannya?",
        en: "b holds twice as many elements as a. Count only the print() calls when work(n) is called once. How many are there for n = 7, what is the exact formula for n ≥ 1, and how does it grow?",
      },
      explanation: {
        id: "Loop utama dan kedua loop sisa bersama-sama mencetak satu kali untuk setiap elemen. Itu n dari a dan 2n dari b, jadi 3n. Perbandingannya hanya n, tetapi elemen sisa tetap harus diproses.",
        en: "The main loop and the two leftover loops together print once for every element. That is n from a and 2n from b, so 3n. There are only n comparisons, but the leftover elements still have to be handled.",
      },
      task: {
        type: "complexity",
        code: `def work(n):
    a = list(range(n))
    b = list(range(n, 3 * n))
    i = 0
    j = 0
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            print(a[i])
            i += 1
        else:
            print(b[j])
            j += 1
    for x in a[i:]:
        print(x)
    for x in b[j:]:
        print(x)`,
        call: "work(n)",
        n: 7,
        formula: "3n",
        growth: "linear",
      },
    },
    {
      ...base,
      id: "python-merge-sort-1-or-condition",
      prompt: {
        id: "Kondisi loop utama salah ditulis dengan or, bukan and. Apa yang terjadi saat kode ini dijalankan?",
        en: "The main loop condition was wrongly written with or instead of and. What happens when this code runs?",
      },
      code: `a = [5]
b = [1, 2]
result = []
i = 0
j = 0
while i < len(a) or j < len(b):
    if a[i] <= b[j]:
        result.append(a[i])
        i += 1
    else:
        result.append(b[j])
        j += 1
print(result)`,
      choices: [
        {
          prompt: { id: "Yang terjadi", en: "What happens" },
          options: [
            { id: "Program mencetak [1, 2, 5]", en: "The program prints [1, 2, 5]" },
            { id: "Loop tidak berhenti dan terus menambahkan None", en: "The loop never stops and keeps adding None" },
            { id: "IndexError saat membaca b[2]", en: "IndexError when b[2] is read" },
            { id: "Program mencetak [1, 2]", en: "The program prints [1, 2]" },
          ],
        },
      ],
      explanation: {
        id: "Sesudah 1 dan 2 diambil, i masih 0 sehingga or tetap benar. Perbandingan lalu membaca b[2], yang berada di luar list, jadi Python menimbulkan IndexError. Loop utama harus memakai and.",
        en: "After 1 and 2 are taken, i is still 0, so or is still true. The comparison then reads b[2], which is outside the list, so Python raises IndexError. The main loop must use and.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "python-merge-sort-1-common",
      prompt: {
        id: "a dan b terurut naik dan boleh kosong atau berisi duplikat. Tulis common(a, b) yang mengembalikan list terurut naik berisi nilai yang ada di a dan juga di b, masing-masing tepat satu kali. Jika tidak ada, kembalikan list kosong. Pakai dua index seperti pada merge.",
        en: "a and b are sorted in ascending order and may be empty or contain duplicates. Write common(a, b), which returns an ascending list of the values found in both a and b, each exactly once. If there are none, return an empty list. Use two indexes as in a merge.",
      },
      starter: `def common(a, b):
    result = []
    return result`,
      solution: `def common(a, b):
    result = []
    i = 0
    j = 0
    while i < len(a) and j < len(b):
        if a[i] < b[j]:
            i += 1
        elif a[i] > b[j]:
            j += 1
        else:
            if not result or result[-1] != a[i]:
                result.append(a[i])
            i += 1
            j += 1
    return result`,
      explanation: {
        id: "Index pada nilai yang lebih kecil dinaikkan, karena nilai itu tidak mungkin muncul lagi di sisi lain. Kalau sama, simpan nilainya jika belum tersimpan, lalu naikkan keduanya. Sisa di akhir tidak punya pasangan, jadi tidak perlu disalin.",
        en: "Raise the index at the smaller value, because that value cannot appear on the other side any more. If they are equal, store the value if it is not stored yet, then raise both. What is left at the end has no partner, so nothing is copied.",
      },
      task: {
        type: "code",
        tests: [
          { call: "common([2, 4, 6, 8], [4, 5, 8])", expected: "[4, 8]" },
          { call: "common([1, 6], [2, 6, 7])", expected: "[6]" },
          { call: "common([], [3])", expected: "[]", hidden: true },
          { call: "common([7, 7, 7], [7, 7])", expected: "[7]", hidden: true },
          { call: "common([1, 3], [2, 4])", expected: "[]", hidden: true },
          { call: "common([-9, -2, 0], [-9, 0, 0])", expected: "[-9, 0]", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-merge-sort-1-fix-index",
      prompt: {
        id: "merge(a, b) harus mengembalikan list baru terurut naik berisi semua elemen dari dua list yang terurut naik. Salah satu atau keduanya boleh kosong. Kode ini kadang salah atau error. Cari dan perbaiki bug-nya.",
        en: "merge(a, b) must return a new ascending list with all elements of two ascending lists. Either or both may be empty. This code is sometimes wrong or crashes. Find and fix the bug.",
      },
      starter: `def merge(a, b):
    result = []
    i = 0
    j = 0
    while i < len(a) and j < len(b):
        if a[i] <= b[i]:
            result.append(a[i])
            i += 1
        else:
            result.append(b[j])
            j += 1
    result.extend(a[i:])
    result.extend(b[j:])
    return result`,
      solution: `def merge(a, b):
    result = []
    i = 0
    j = 0
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            result.append(a[i])
            i += 1
        else:
            result.append(b[j])
            j += 1
    result.extend(a[i:])
    result.extend(b[j:])
    return result`,
      explanation: {
        id: "Perbandingannya membaca b[i], padahal elemen terdepan b adalah b[j]. Tiap list punya index sendiri. Bug ini tidak terlihat selama i dan j kebetulan sama, dan bisa menimbulkan IndexError kalau b lebih pendek.",
        en: "The comparison reads b[i], but the front element of b is b[j]. Each list has its own index. The bug stays hidden while i and j happen to be equal, and it can raise IndexError when b is shorter.",
      },
      task: {
        type: "code",
        tests: [
          { call: "merge([2, 6], [3, 9])", expected: "[2, 3, 6, 9]" },
          { call: "merge([2, 3, 4], [1, 8])", expected: "[1, 2, 3, 4, 8]" },
          { call: "merge([], [5])", expected: "[5]", hidden: true },
          { call: "merge([5], [])", expected: "[5]", hidden: true },
          { call: "merge([4, 9, 10], [-2, 5, 7])", expected: "[-2, 4, 5, 7, 9, 10]", hidden: true },
        ],
      },
    },
  ],
};
