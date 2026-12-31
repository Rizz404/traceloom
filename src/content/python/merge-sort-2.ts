import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "merge-sort-2" };
const options = (...texts: string[]) => texts.map((text) => ({ id: text, en: text }));
const merge = `def merge(a, b):
    out = []
    i = 0
    j = 0
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            out.append(a[i])
            i += 1
        else:
            out.append(b[j])
            j += 1
    out.extend(a[i:])
    out.extend(b[j:])
    return out`;

export const mergeSort2: LevelContent = {
  lesson: {
    level: "merge-sort-2",
    sections: [
      {
        title: { id: "Bagi dulu, baru gabung", en: "Split first, merge after" },
        body: {
          id: `Mengurutkan 100 kertas ujian sendirian itu melelahkan. Lebih mudah membaginya menjadi dua tumpukan, mengurutkan tiap tumpukan, lalu menggabungkannya. Tumpukan itu juga bisa kamu bagi lagi, sampai tiap tumpukan hanya satu kertas.

Satu kertas sudah pasti terurut. Dari sini kamu hanya perlu merge, yang sudah kamu pelajari.

Ini disebut merge sort: bagi list menjadi dua, urutkan kedua bagian dengan cara yang sama, lalu gabungkan.`,
          en: `Sorting 100 exam papers alone is tiring. It is easier to split them into two piles, sort each pile, then merge them. You can split those piles again, until each pile holds just one paper.

One paper is surely sorted. From there you only need the merge you already learned.

This is called merge sort: split the list in two, sort both parts the same way, then merge them.`,
        },
      },
      {
        title: { id: "Function yang memanggil dirinya", en: "A function that calls itself" },
        body: {
          id: `\`merge_sort\` memanggil dirinya sendiri. Ini disebut rekursi. Caranya sama dengan call stack yang kamu kenal: tiap pemanggilan punya variabel sendiri, dan pemanggil menunggu sampai yang dipanggil mengembalikan nilai.

Rekursi butuh base case, yaitu titik berhenti. Di sini: list dengan 0 atau 1 elemen langsung dikembalikan. Tanpa itu, pemanggilan terus bertambah sampai Python menimbulkan \`RecursionError\`.

Di program ini slice \`items[:mid]\` dan \`items[mid:]\` menyalin tiap setengah. \`merge\` sama dengan level sebelumnya. Baris 23 mencetak setiap kali dua bagian digabung. Outputnya \`[2, 6]\`, lalu \`[3, 5]\`, lalu \`[2, 3, 5, 6]\`.`,
          en: `\`merge_sort\` calls itself. This is called recursion. It works with the call stack you already know: each call has its own variables, and the caller waits until the called one returns.

Recursion needs a base case, a point to stop. Here: a list with 0 or 1 element is returned as it is. Without it, the calls keep piling up until Python raises \`RecursionError\`.

In this program the slices \`items[:mid]\` and \`items[mid:]\` copy each half. \`merge\` is the same as in the last level. Line 23 prints every time two parts are joined. The output is \`[2, 6]\`, then \`[3, 5]\`, then \`[2, 3, 5, 6]\`.`,
        },
        code: `${merge}

def merge_sort(items):
    if len(items) <= 1:
        return items
    mid = len(items) // 2
    left = merge_sort(items[:mid])
    right = merge_sort(items[mid:])
    result = merge(left, right)
    print(result)
    return result

merge_sort([6, 2, 5, 3])`,
      },
      {
        title: { id: "Urutan yang terjadi", en: "The order things happen" },
        body: {
          id: `Untuk \`[6, 2, 5, 3]\`, sisi kiri \`[6, 2]\` diselesaikan penuh dulu: dipecah menjadi \`[6]\` dan \`[2]\`, lalu digabung menjadi \`[2, 6]\`. Baru sisi kanan \`[5, 3]\` menjadi \`[3, 5]\`. Terakhir keduanya digabung.

Pembagian tidak mengubah urutan apa pun. Semua pengurutan terjadi saat merge, dalam perjalanan kembali.`,
          en: `For \`[6, 2, 5, 3]\`, the left side \`[6, 2]\` is finished completely first: split into \`[6]\` and \`[2]\`, then merged into \`[2, 6]\`. Only then the right side \`[5, 3]\` becomes \`[3, 5]\`. Last, the two are merged.

Splitting does not reorder anything. All the sorting happens in the merges, on the way back.`,
        },
      },
      {
        title: { id: "Biaya dan ringkasan", en: "Cost and summary" },
        body: {
          id: `List dibagi dua sampai berukuran 1, jadi ada sekitar \`log n\` level. Setiap level menyalin dan menggabung total sekitar \`n\` elemen. Dengan merge dua penunjuk, waktunya \`O(n log n)\` untuk best, average, dan worst case. Memori tambahannya \`O(n)\`.

Kesalahan umum: base case hanya \`len(items) == 1\`, sehingga list kosong tidak berhenti, lupa \`return\` hasil, dan lupa mengurutkan salah satu setengah.`,
          en: `The list is halved until size 1, so there are about \`log n\` levels. Each level copies and merges about \`n\` elements in total. With the two-pointer merge, the time is \`O(n log n)\` for the best, average and worst case. The extra memory is \`O(n)\`.

Common mistakes: a base case of only \`len(items) == 1\`, so an empty list never stops, forgetting to \`return\` the result, and forgetting to sort one of the halves.`,
        },
      },
      {
        title: { id: "Cara menelusuri rekursi", en: "How to trace recursion" },
        body: {
          id: `Jangan mencoba mengingat semua pemanggilan sekaligus. Gambar sebagai pohon: tulis list di atas, lalu dua setengahnya di bawah, sampai tinggal satu elemen. Setelah itu naik lagi dan tulis hasil merge di setiap titik. Kerjakan cabang kiri sampai selesai sebelum pindah ke kanan, sama seperti yang dilakukan program.`,
          en: `Do not try to remember all the calls at once. Draw them as a tree: write the list at the top, then its two halves below, until one element is left. Then climb back up and write the merge result at every node. Finish the left branch before moving to the right one, just like the program does.`,
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "python-merge-sort-2-split-order",
      prompt: {
        id: "Slice items[:mid] menyalin elemen sebelum index mid, dan items[mid:] dari mid sampai akhir. Tulis semua output program, satu baris per print().",
        en: "The slice items[:mid] copies the elements before index mid, and items[mid:] from mid to the end. Write everything the program prints, one line per print().",
      },
      explanation: {
        id: "Setiap pemanggilan mencetak bagiannya dulu, lalu menyelesaikan seluruh sisi kiri sebelum mulai sisi kanan. Jadi 7 dan 3 dicetak sebelum [9, 4]. Kesalahan umum adalah mencetak level demi level.",
        en: "Each call prints its own part first, then finishes the whole left side before starting the right side. So 7 and 3 are printed before [9, 4]. A common mistake is to print level by level.",
      },
      task: {
        type: "output",
        code: `def split(items):
    print(items)
    if len(items) <= 1:
        return
    mid = len(items) // 2
    split(items[:mid])
    split(items[mid:])

split([7, 3, 9, 4])`,
      },
    },
    {
      ...base,
      id: "python-merge-sort-2-halves",
      prompt: {
        id: "Merge sort membagi [8, 4, 6, 2, 9] dengan mid = len(items) // 2. Bagian kiri adalah items[:mid], sisanya bagian kanan. Jawab kedua pertanyaan.",
        en: "Merge sort splits [8, 4, 6, 2, 9] with mid = len(items) // 2. The left part is items[:mid], and the rest is the right part. Answer both questions.",
      },
      choices: [
        {
          prompt: { id: "Dua bagian pertama", en: "The first two parts" },
          options: options("[8, 4, 6] | [2, 9]", "[8, 4] | [6, 2, 9]", "[2, 4] | [6, 8, 9]"),
        },
        {
          prompt: { id: "Dua list yang digabung pada merge terakhir", en: "The two lists joined by the last merge" },
          options: options("[4, 8] | [2, 6, 9]", "[8, 4] | [6, 2, 9]", "[2, 4] | [6, 8, 9]"),
        },
      ],
      explanation: {
        id: "mid = 5 // 2 = 2, jadi kiri berisi 2 elemen dan kanan 3 elemen. Sebelum merge terakhir, masing-masing bagian sudah diurutkan sendiri, tanpa bertukar elemen dengan bagian lain.",
        en: "mid = 5 // 2 = 2, so the left part has 2 elements and the right has 3. Before the last merge each part has been sorted on its own, without swapping elements with the other part.",
      },
      task: { type: "choice", answers: [1, 0] },
    },
    {
      ...base,
      id: "python-merge-sort-2-write",
      prompt: {
        id: "merge(a, b) sudah jadi dan menggabungkan dua list terurut. Lengkapi merge_sort(items) agar mengembalikan list yang terurut naik tanpa mengubah items, memakai rekursi dan merge. List boleh kosong, berisi duplikat, atau angka negatif.",
        en: "merge(a, b) is ready and joins two sorted lists. Complete merge_sort(items) so that it returns an ascending list without changing items, using recursion and merge. The list may be empty or contain duplicates or negative numbers.",
      },
      starter: `${merge}

def merge_sort(items):
    return items`,
      solution: `${merge}

def merge_sort(items):
    if len(items) <= 1:
        return items
    mid = len(items) // 2
    return merge(merge_sort(items[:mid]), merge_sort(items[mid:]))`,
      explanation: {
        id: "Base case adalah list berisi 0 atau 1 elemen, karena sudah terurut. Selain itu, urutkan kedua setengah lalu gabungkan. Base case yang hanya memeriksa len(items) == 1 tidak pernah berhenti untuk list kosong dan berakhir dengan RecursionError.",
        en: "The base case is a list with 0 or 1 element, because it is already sorted. Otherwise sort both halves and merge them. A base case that only checks len(items) == 1 never stops for an empty list and ends with RecursionError.",
      },
      task: {
        type: "code",
        tests: [
          { call: "merge_sort([6, 3, 5, 2])", expected: "[2, 3, 5, 6]" },
          { call: "merge_sort([9, 4, 7])", expected: "[4, 7, 9]" },
          { call: "merge_sort([])", expected: "[]", hidden: true },
          { call: "merge_sort([8])", expected: "[8]", hidden: true },
          { call: "merge_sort([3, -2, 3, 12, -2])", expected: "[-2, -2, 3, 3, 12]", hidden: true },
          { call: "(lambda a: [merge_sort(a), a])([2, 1])", expected: "[[1, 2], [2, 1]]", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-merge-sort-2-trace",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Baris itu berjalan di beberapa pemanggilan, dihitung sesuai urutan selesainya.",
        en: "Fill in the variables right after the given line has run. The line runs in several calls, counted in the order they finish it.",
      },
      explanation: {
        id: "Merge pertama terjadi pada pasangan kiri [7, 2], lalu pasangan kanan [6, 5], dan merge seluruh list paling akhir. Saat baris itu berjalan, left dan right sudah terurut.",
        en: "The first merge happens on the left pair [7, 2], then on the right pair [6, 5], and the merge of the whole list comes last. When that line runs, left and right are already sorted.",
      },
      task: {
        type: "trace",
        code: `${merge}

def merge_sort(items):
    if len(items) <= 1:
        return items
    mid = len(items) // 2
    left = merge_sort(items[:mid])
    right = merge_sort(items[mid:])
    result = merge(left, right)
    return result

merge_sort([7, 2, 6, 5])`,
        checkpoints: [
          { line: 23, visit: 1, variables: ["left", "right", "result"] },
          { line: 23, visit: 2, variables: ["result"] },
          { line: 23, visit: 3, variables: ["left", "right", "result"] },
        ],
      },
    },
    {
      ...base,
      id: "python-merge-sort-2-merge-count",
      prompt: {
        id: "Hitung hanya pemanggilan print() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 12, apa rumus tepatnya untuk n ≥ 1, dan bagaimana pertumbuhannya?",
        en: "Count only the print() calls when work(n) is called once. How many are there for n = 12, what is the exact formula for n ≥ 1, and how does it grow?",
      },
      explanation: {
        id: "Setiap print mewakili satu merge, dan setiap merge menyatukan dua bagian menjadi satu. Dari n bagian berisi satu elemen dibutuhkan n - 1 merge. Ini jumlah merge, bukan total kerjanya: total elemen yang digabung tumbuh n log n.",
        en: "Each print stands for one merge, and each merge turns two parts into one. Going from n one-element parts takes n - 1 merges. This is the number of merges, not their total work: the total elements merged grows as n log n.",
      },
      task: {
        type: "complexity",
        code: `def work(n):
    if n <= 1:
        return
    mid = n // 2
    work(mid)
    work(n - mid)
    print("merge", n)`,
        call: "work(n)",
        n: 12,
        formula: "n-1",
        growth: "linear",
      },
    },
    {
      ...base,
      id: "python-merge-sort-2-cost",
      prompt: {
        id: "Merge sort ini membuat salinan dengan slice dan list baru di setiap merge. Untuk n elemen, pilih batas paling ketat. Memori tambahan mencakup salinan, list hasil, dan call stack yang ada pada saat yang sama, tidak termasuk input.",
        en: "This merge sort makes copies with slices and a new list in every merge. For n elements, pick the tightest bound. Extra memory includes the copies, result lists and call stack that exist at the same time, not the input.",
      },
      choices: [
        { prompt: { id: "Waktu worst case", en: "Worst case time" }, options: options("O(n)", "O(n log n)", "O(n²)") },
        { prompt: { id: "Waktu untuk input yang sudah terurut", en: "Time for already sorted input" }, options: options("O(n)", "O(n log n)", "O(n²)") },
        { prompt: { id: "Memori tambahan", en: "Extra memory" }, options: options("O(n)", "O(1)", "O(n²)") },
      ],
      explanation: {
        id: "Ada sekitar log n level dan tiap level memproses n elemen, apa pun urutan inputnya. List yang dipakai di satu jalur rekursi berukuran sekitar n, n/2, n/4, dan seterusnya, sehingga totalnya tetap O(n).",
        en: "There are about log n levels and each level handles n elements, whatever the input order is. The lists held along one recursion path have sizes of about n, n/2, n/4 and so on, so the total stays O(n).",
      },
      task: { type: "choice", answers: [1, 1, 0] },
    },
    {
      ...base,
      id: "python-merge-sort-2-merge-order",
      prompt: {
        id: "Program ini mencetak hasil setiap merge. Tulis semua output program, satu baris per print().",
        en: "This program prints the result of every merge. Write everything the program prints, one line per print().",
      },
      ...varying(
        [8, 1, 12, 7, 3],
        (int) => [int(8, 9), int(1, 2), int(10, 12), int(5, 7), int(3, 4)],
        ([p, q, r, s, t]) => ({
          explanation: {
            id: `mid = 2, jadi kiri [${p}, ${q}] selesai dulu. Kanan [${r}, ${s}, ${t}] dibagi menjadi [${r}] dan [${s}, ${t}], sehingga ${s} dan ${t} digabung sebelum ${r} ikut. Merge seluruh list terjadi paling akhir.`,
            en: `mid = 2, so the left side [${p}, ${q}] is finished first. The right side [${r}, ${s}, ${t}] splits into [${r}] and [${s}, ${t}], so ${s} and ${t} are merged before ${r} joins them. The merge of the whole list comes last.`,
          },
          task: {
            type: "output",
            code: `${merge}

def merge_sort(items):
    if len(items) <= 1:
        return items
    mid = len(items) // 2
    result = merge(merge_sort(items[:mid]), merge_sort(items[mid:]))
    print(result)
    return result

merge_sort([${p}, ${q}, ${r}, ${s}, ${t}])`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-merge-sort-2-ignored-return",
      prompt: {
        id: "Perhatikan apa yang dilakukan dengan nilai kembalian merge_sort. Tulis semua output program, satu baris per print().",
        en: "Look at what happens to the return value of merge_sort. Write everything the program prints, one line per print().",
      },
      ...varying(
        [9, 3, 4, 10],
        (int) => [int(7, 9), int(1, 3), int(4, 6), int(10, 12)],
        ([p, q, r, s]) => ({
          explanation: {
            id: `merge_sort mengembalikan list baru dan tidak mengubah items. Pemanggilan pertama membuang hasilnya, jadi baris output pertama masih [${p}, ${q}, ${r}, ${s}]. Hasil urut harus disimpan, seperti pada ordered.`,
            en: `merge_sort returns a new list and does not change items. The first call throws its result away, so the first output line is still [${p}, ${q}, ${r}, ${s}]. The sorted result has to be stored, as with ordered.`,
          },
          task: {
            type: "output",
            code: `${merge}

def merge_sort(items):
    if len(items) <= 1:
        return items
    mid = len(items) // 2
    return merge(merge_sort(items[:mid]), merge_sort(items[mid:]))

items = [${p}, ${q}, ${r}, ${s}]
merge_sort(items)
print(items)
ordered = merge_sort(items)
print(ordered)`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-merge-sort-2-sizes",
      prompt: {
        id: "sizes mencatat panjang hasil setiap merge. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis list seperti [1, 2, 3].",
        en: "sizes records the length of the result of every merge. Fill in the variables right after the given line has run. Write a list like [1, 2, 3].",
      },
      ...varying(
        [18, 4, 47, 33, 25],
        (int) => [int(11, 19), int(1, 9), int(41, 49), int(31, 39), int(21, 29)],
        ([p, q, r, s, t]) => ({
          explanation: {
            id: "Panjang hasil merge adalah 2, 2, 3, lalu 5. Jumlahnya 12, jauh lebih dari 5, karena setiap elemen ikut digabung lagi di tiap level. Itu sebabnya total kerjanya n log n, bukan n.",
            en: "The merge results have lengths 2, 2, 3 and then 5. The total is 12, far more than 5, because every element is merged again on each level. That is why the total work is n log n, not n.",
          },
          task: {
            type: "trace",
            code: `${merge}

sizes = []

def merge_sort(items):
    if len(items) <= 1:
        return items
    mid = len(items) // 2
    result = merge(merge_sort(items[:mid]), merge_sort(items[mid:]))
    sizes.append(len(result))
    return result

merge_sort([${p}, ${q}, ${r}, ${s}, ${t}])`,
            checkpoints: [
              { line: 23, visit: 2, variables: ["result", "sizes"] },
              { line: 23, visit: 3, variables: ["result", "sizes"] },
              { line: 23, visit: 4, variables: ["result", "sizes"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-merge-sort-2-call-stack",
      prompt: {
        id: "waiting menyimpan panjang list dari setiap pemanggilan yang belum selesai: diisi saat masuk, dibuang saat selesai. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis list seperti [1, 2, 3].",
        en: "waiting holds the list length of every call that is not finished yet: added on entry, removed on exit. Fill in the variables right after the given line has run. Write a list like [1, 2, 3].",
      },
      explanation: {
        id: "Pemanggil menunggu di stack sampai yang dipanggil selesai. Pada kunjungan ke-5, seluruh sisi kiri sudah selesai dan dibuang, jadi hanya 5 dan 3 yang ada. Isi terdalam muncul di sisi kanan, dengan 4 pemanggilan sekaligus.",
        en: "A caller waits on the stack until the called one finishes. At visit 5 the whole left side is done and removed, so only 5 and 3 are there. The deepest point is on the right side, with 4 calls at once.",
      },
      task: {
        type: "trace",
        code: `${merge}

waiting = []

def merge_sort(items):
    waiting.append(len(items))
    result = items
    if len(items) > 1:
        mid = len(items) // 2
        result = merge(merge_sort(items[:mid]), merge_sort(items[mid:]))
    waiting.pop()
    return result

merge_sort([8, 3, 7, 1, 5])`,
        checkpoints: [
          { line: 19, visit: 3, variables: ["waiting"] },
          { line: 19, visit: 5, variables: ["waiting"] },
          { line: 19, visit: 8, variables: ["waiting"] },
        ],
      },
    },
    {
      ...base,
      id: "python-merge-sort-2-base-zero",
      prompt: {
        id: "Base case di kode ini hanya memeriksa list kosong. Apa yang terjadi saat merge_sort([3, 1]) dipanggil? Anggap merge sudah benar.",
        en: "The base case in this code only checks for an empty list. What happens when merge_sort([3, 1]) is called? Assume merge is correct.",
      },
      code: `def merge_sort(items):
    if len(items) == 0:
        return items
    mid = len(items) // 2
    left = merge_sort(items[:mid])
    right = merge_sort(items[mid:])
    return merge(left, right)`,
      choices: [
        {
          prompt: { id: "Yang terjadi", en: "What happens" },
          options: [
            { id: "Mengembalikan [1, 3]", en: "It returns [1, 3]" },
            { id: "Mengembalikan [3, 1] tanpa perubahan", en: "It returns [3, 1] unchanged" },
            { id: "Mengembalikan list kosong", en: "It returns an empty list" },
            {
              id: "Pemanggilan tidak berhenti sampai RecursionError",
              en: "The calls never stop until RecursionError",
            },
          ],
        },
      ],
      explanation: {
        id: "Untuk satu elemen, mid = 0. Bagian kiri kosong, tetapi bagian kanan adalah list satu elemen yang sama lagi. Masalahnya tidak mengecil, sehingga rekursi tidak pernah selesai. Base case harus mencakup panjang 1.",
        en: "For one element, mid = 0. The left part is empty, but the right part is the same one-element list again. The problem does not shrink, so the recursion never ends. The base case must include length 1.",
      },
      task: { type: "choice", answers: [3] },
    },
    {
      ...base,
      id: "python-merge-sort-2-call-count",
      prompt: {
        id: "work(n) membagi seperti merge sort dan mencetak sekali di awal setiap pemanggilan. Hitung hanya pemanggilan print(). Berapa jumlahnya untuk n = 9, apa rumus tepatnya untuk n ≥ 1, dan bagaimana pertumbuhannya?",
        en: "work(n) splits like merge sort and prints once at the start of every call. Count only the print() calls. How many are there for n = 9, what is the exact formula for n ≥ 1, and how does it grow?",
      },
      explanation: {
        id: "Ada n pemanggilan base case, satu per elemen, ditambah n - 1 pemanggilan yang membagi. Totalnya 2n - 1. Kesalahan umum adalah lupa menghitung base case.",
        en: "There are n base case calls, one per element, plus n - 1 calls that split. The total is 2n - 1. A common mistake is to forget the base cases.",
      },
      task: {
        type: "complexity",
        code: `def work(n):
    print("sort", n)
    if n <= 1:
        return
    mid = n // 2
    work(mid)
    work(n - mid)`,
        call: "work(n)",
        n: 9,
        formula: "2n-1",
        growth: "linear",
      },
    },
    {
      ...base,
      id: "python-merge-sort-2-descending",
      prompt: {
        id: "Tulis sort_descending(items) yang mengembalikan list baru terurut menurun dengan merge sort, tanpa mengubah items. Kamu juga perlu menulis langkah merge-nya sendiri. List boleh kosong, berisi duplikat, atau angka negatif.",
        en: "Write sort_descending(items), which returns a new list in descending order using merge sort, without changing items. You also write the merge step yourself. The list may be empty or contain duplicates or negative numbers.",
      },
      starter: `def sort_descending(items):
    return items`,
      solution: `def sort_descending(items):
    if len(items) <= 1:
        return items
    mid = len(items) // 2
    a = sort_descending(items[:mid])
    b = sort_descending(items[mid:])
    out = []
    i = 0
    j = 0
    while i < len(a) and j < len(b):
        if a[i] >= b[j]:
            out.append(a[i])
            i += 1
        else:
            out.append(b[j])
            j += 1
    out.extend(a[i:])
    out.extend(b[j:])
    return out`,
      explanation: {
        id: "Pembagiannya sama. Hanya perbandingan di merge yang dibalik: elemen terdepan yang lebih besar diambil dulu. Kedua setengah juga harus sudah menurun, dan rekursi menjaminnya.",
        en: "The splitting is the same. Only the comparison in the merge is turned around: the larger front element is taken first. Both halves must be descending too, and the recursion makes sure of that.",
      },
      task: {
        type: "code",
        tests: [
          { call: "sort_descending([3, 9, 6, 2])", expected: "[9, 6, 3, 2]" },
          { call: "sort_descending([4, 8, 5])", expected: "[8, 5, 4]" },
          { call: "sort_descending([])", expected: "[]", hidden: true },
          { call: "sort_descending([7])", expected: "[7]", hidden: true },
          { call: "sort_descending([-2, 5, -2, 11, 5])", expected: "[11, 5, 5, -2, -2]", hidden: true },
          { call: "(lambda a: [sort_descending(a), a])([1, 3])", expected: "[[3, 1], [1, 3]]", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-merge-sort-2-fix-lost-element",
      prompt: {
        id: "merge_sort(items) harus mengembalikan list baru terurut naik berisi semua elemen. List boleh kosong atau berisi duplikat. merge sudah benar, tetapi elemen hilang. Perbaiki merge_sort.",
        en: "merge_sort(items) must return a new ascending list with all elements. The list may be empty or contain duplicates. merge is correct, but elements get lost. Fix merge_sort.",
      },
      starter: `${merge}

def merge_sort(items):
    if len(items) <= 1:
        return items
    mid = len(items) // 2
    left = merge_sort(items[:mid])
    right = merge_sort(items[mid + 1:])
    return merge(left, right)`,
      solution: `${merge}

def merge_sort(items):
    if len(items) <= 1:
        return items
    mid = len(items) // 2
    left = merge_sort(items[:mid])
    right = merge_sort(items[mid:])
    return merge(left, right)`,
      explanation: {
        id: "items[:mid] berhenti sebelum index mid, jadi bagian kanan harus mulai dari mid. Dengan mid + 1, elemen di mid tidak masuk ke bagian mana pun. Itu terjadi di setiap level rekursi.",
        en: "items[:mid] stops before index mid, so the right part has to start at mid. With mid + 1, the element at mid is in neither part. This happens on every level of the recursion.",
      },
      task: {
        type: "code",
        tests: [
          { call: "merge_sort([8, 5, 7, 6])", expected: "[5, 6, 7, 8]" },
          { call: "merge_sort([4, 2])", expected: "[2, 4]" },
          { call: "merge_sort([])", expected: "[]", hidden: true },
          { call: "merge_sort([9])", expected: "[9]", hidden: true },
          { call: "merge_sort([3, 3, 1, 3, 1])", expected: "[1, 1, 3, 3, 3]", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-merge-sort-2-levels",
      prompt: {
        id: "Merge sort mengurutkan 32 elemen. Sebuah level berisi semua merge yang menghasilkan bagian berukuran sama.",
        en: "Merge sort sorts 32 elements. One level holds all merges that produce parts of the same size.",
      },
      choices: [
        { prompt: { id: "Banyak level merge", en: "Number of merge levels" }, options: options("16", "5", "31") },
        {
          prompt: {
            id: "Elemen yang ditulis semua merge pada satu level",
            en: "Elements written by all merges on one level",
          },
          options: options("32", "16", "2"),
        },
      ],
      explanation: {
        id: "Ukuran bagian naik 2, 4, 8, 16, 32, jadi ada 5 level. Di tiap level setiap elemen ditulis tepat sekali, yaitu 32. Totalnya 5 × 32 = 160, sesuai n log n. Angka 31 adalah banyaknya merge, bukan level.",
        en: "The part sizes grow 2, 4, 8, 16, 32, so there are 5 levels. On each level every element is written exactly once, which is 32. The total is 5 × 32 = 160, matching n log n. 31 is the number of merges, not of levels.",
      },
      task: { type: "choice", answers: [1, 0] },
    },
  ],
};
