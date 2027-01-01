import type { LevelContent, Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "memoization-1" };
const predict = {
  id: "Tulis semua output program, satu baris per print().",
  en: "Write everything the program prints, one line per print().",
};
const options = (...texts: string[]) => texts.map((text) => ({ id: text, en: text }));

/** The inputs that split stores, in the order it stores them. */
const stored = (n: number): number[] => {
  const order: number[] = [];
  const go = (k: number) => {
    if (k < 2 || order.includes(k)) return;
    go(Math.floor(k / 2));
    go(Math.floor(k / 3));
    order.push(k);
  };
  go(n);
  return order;
};
const chainSum = (n: number): number => (n === 1 ? 1 : n + chainSum(n % 2 === 0 ? n / 2 : n - 1));
const chainLength = (n: number): number => (n === 1 ? 0 : 1 + chainLength(n % 2 === 0 ? n / 2 : n - 1));

const questions: Question[] = [
  {
    ...base,
    id: "python-memoization-1-compute-once",
    prompt: {
      id: "Tulis semua output program, satu baris per print().",
      en: "Write everything the program prints, one line per print().",
    },
    explanation: {
      id: "`compute` hanya dicetak saat hasil n belum ada di `memo`, yaitu untuk 5, 4, 3, dan 2. Pencetakan terjadi sebelum panggilan rekursif, jadi urutannya 5, 4, 3, 2. Panggilan `fib(5)` kedua langsung mengambil hasil tersimpan.",
      en: "`compute` is printed only when the result for n is not in `memo` yet, which is for 5, 4, 3 and 2. The print runs before the recursive calls, so the order is 5, 4, 3, 2. The second `fib(5)` takes the stored result right away.",
    },
    task: {
      type: "output",
      code: `memo = {}

def fib(n):
    if n < 2:
        return n
    if n in memo:
        return memo[n]
    print("compute", n)
    memo[n] = fib(n - 1) + fib(n - 2)
    return memo[n]

print(fib(5))
print(fib(5))`,
    },
  },
  {
    ...base,
    id: "python-memoization-1-zero-result",
    prompt: { id: "Apa output program ini?", en: "What does this program print?" },
    code: `work = 0
memo = {}

def parity(n):
    global work
    if memo.get(n):
        return memo[n]
    work += 1
    memo[n] = n % 2
    return memo[n]

parity(6)
parity(6)
parity(6)
parity(7)
parity(7)
print(work)`,
    choices: [
      {
        prompt: { id: "Output", en: "Output" },
        options: [
          { id: "2", en: "2" },
          { id: "4", en: "4" },
          { id: "5", en: "5" },
        ],
      },
    ],
    explanation: {
      id: "Hasil `parity(6)` adalah 0, dan 0 dianggap false oleh `if memo.get(n)`. Jadi 6 dihitung tiga kali, sedangkan 7 dihitung sekali. Periksa dengan `if n in memo`.",
      en: "The result of `parity(6)` is 0, and `if memo.get(n)` treats 0 as false. So 6 is computed three times while 7 is computed once. Check with `if n in memo`.",
    },
    task: { type: "choice", answers: [1] },
  },
  {
    ...base,
    id: "python-memoization-1-tiles",
    prompt: {
      id: "Sebuah baris sepanjang n diisi penuh dengan ubin sepanjang 1 atau 3. ways_to_fill(n) harus mengembalikan banyaknya susunan berbeda (urutan penting), dengan 0 ≤ n ≤ 60. Untuk n = 0 hasilnya 1. Waktunya harus O(n). Kode ini benar tetapi terlalu lambat untuk n besar.",
      en: "A row of length n is filled completely with tiles of length 1 or 3. ways_to_fill(n) must return the number of different arrangements (order matters), with 0 ≤ n ≤ 60. For n = 0 the result is 1. It must run in O(n). This code is correct but too slow for large n.",
    },
    starter: `def ways_to_fill(n):
    if n < 0:
        return 0
    if n == 0:
        return 1
    return ways_to_fill(n - 1) + ways_to_fill(n - 3)`,
    solution: `def ways_to_fill(n):
    memo = {}

    def go(left):
        if left < 0:
            return 0
        if left == 0:
            return 1
        if left not in memo:
            memo[left] = go(left - 1) + go(left - 3)
        return memo[left]

    return go(n)`,
    explanation: {
      id: "Ubin pertama panjangnya 1 atau 3, lalu sisanya adalah soal yang sama dengan panjang lebih kecil. Panjang sisa yang sama muncul berkali-kali, jadi simpan hasilnya di dict. Setiap panjang dihitung sekali saja.",
      en: "The first tile has length 1 or 3, and the rest is the same problem with a shorter length. The same remaining length shows up many times, so store its result in a dict. Each length is then computed only once.",
    },
    task: {
      type: "code",
      tests: [
        { call: "ways_to_fill(4)", expected: "3" },
        { call: "ways_to_fill(6)", expected: "6" },
        { call: "ways_to_fill(0)", expected: "1", hidden: true },
        { call: "ways_to_fill(2)", expected: "1", hidden: true },
        { call: "ways_to_fill(60) > 1000000000", expected: "True", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "python-memoization-1-hits",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "Hasil disimpan dari n terkecil ke terbesar: 2, 3, 4, 5, 6. `go(2)` diminta lagi oleh `go(4)`, `go(3)` oleh `go(5)`, dan `go(4)` oleh `go(6)`, sehingga `hits` naik saat itu. Kasus dasar tidak dihitung sebagai hit.",
      en: "Results are stored from the smallest n upward: 2, 3, 4, 5, 6. `go(2)` is asked again by `go(4)`, `go(3)` by `go(5)` and `go(4)` by `go(6)`, and that is when `hits` goes up. Base cases do not count as hits.",
    },
    task: {
      type: "trace",
      code: `memo = {}
hits = 0

def go(n):
    global hits
    if n <= 1:
        return 1
    if n in memo:
        hits += 1
        return memo[n]
    value = go(n - 1) + go(n - 2)
    memo[n] = value
    return value

result = go(6)`,
      checkpoints: [
        { line: 12, visit: 1, variables: ["n", "value", "hits"] },
        { line: 12, visit: 3, variables: ["n", "value", "hits"] },
        { line: 12, visit: 5, variables: ["n", "value", "hits"] },
      ],
    },
  },
  {
    ...base,
    id: "python-memoization-1-call-count",
    prompt: {
      id: "Hitung hanya pemanggilan print() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 9, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "Count only the print() calls when work(n) is called once. How many are there for n = 9, what is the formula, and how does it grow?",
    },
    explanation: {
      id: "`go(k - 1)` lebih dulu menghitung semua nilai kecil, sehingga `go(k - 2)` langsung berhenti setelah satu `print`. Setiap tambahan 1 pada n menambah dua panggilan. Totalnya 2n - 1, linear, bukan eksponensial.",
      en: "`go(k - 1)` runs first and computes all the smaller values, so `go(k - 2)` stops after one `print`. Each extra 1 in n adds two calls. The total is 2n - 1, linear and not exponential.",
    },
    task: {
      type: "complexity",
      code: `def work(n):
    done = set()

    def go(k):
        print(k)
        if k <= 1 or k in done:
            return
        go(k - 1)
        go(k - 2)
        done.add(k)

    go(n)`,
      call: "work(n)",
      n: 9,
      formula: "2n - 1",
      growth: "linear",
    },
  },
  {
    ...base,
    id: "python-memoization-1-reach",
    prompt: {
      id: "can_reach(target, sizes) harus mengembalikan True jika target bisa dibentuk dengan menjumlahkan angka dari sizes, dan setiap angka boleh dipakai berkali-kali. 0 ≤ target ≤ 300, semua angka di sizes bulat positif, dan sizes boleh kosong. target 0 selalu bisa. Kode ini benar tetapi terlalu lambat: tiap nilai sisa harus dihitung paling banyak sekali.",
      en: "can_reach(target, sizes) must return True when target can be made by adding numbers from sizes, and each number may be used many times. 0 ≤ target ≤ 300, all numbers in sizes are positive integers, and sizes may be empty. A target of 0 is always possible. This code is correct but too slow: each remaining value must be computed at most once.",
    },
    starter: `def can_reach(target, sizes):
    if target == 0:
        return True
    for size in sizes:
        if size <= target and can_reach(target - size, sizes):
            return True
    return False`,
    solution: `def can_reach(target, sizes):
    memo = {}

    def go(left):
        if left == 0:
            return True
        if left not in memo:
            memo[left] = any(size <= left and go(left - size) for size in sizes)
        return memo[left]

    return go(target)`,
    explanation: {
      id: "Jawaban hanya bergantung pada sisa nilai, jadi sisa itulah key memo. Hasil `False` juga harus disimpan, karena cabang yang gagal adalah yang paling sering diulang. `memo` dibuat di dalam `can_reach`, sehingga hasil untuk `sizes` lain tidak ikut terpakai.",
      en: "The answer depends only on the remaining value, so that value is the memo key. A `False` result must be stored too, because failing branches are the ones repeated most. `memo` is created inside `can_reach`, so results for other `sizes` are never reused.",
    },
    task: {
      type: "code",
      tests: [
        { call: "can_reach(7, [3, 4])", expected: "True" },
        { call: "can_reach(5, [3, 4])", expected: "False" },
        { call: "can_reach(0, [5])", expected: "True", hidden: true },
        { call: "can_reach(4, [])", expected: "False", hidden: true },
        { call: "can_reach(200, [6, 9, 3])", expected: "False", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "python-memoization-1-halving",
    prompt: predict,
    ...varying(
      30,
      (int) => int(12, 40),
      (n) => {
        const order = stored(n);
        return {
          explanation: {
            id: `Sebuah baris baru dicetak setelah hasilnya disimpan, jadi input dicetak setelah input yang dibutuhkannya: ${order.join(", ")}. ${Math.floor(n / 6)} dibutuhkan oleh ${Math.floor(n / 2)} dan oleh ${Math.floor(n / 3)}, tetapi dihitung sekali. Hanya ${order.length} input yang disimpan, bukan semua angka dari 2 sampai ${n}.`,
            en: `A line is printed only after its result is stored, so an input appears after the inputs it needs: ${order.join(", ")}. ${Math.floor(n / 6)} is needed by ${Math.floor(n / 2)} and by ${Math.floor(n / 3)}, but it is computed once. Only ${order.length} inputs are stored, not every number from 2 to ${n}.`,
          },
          task: {
            type: "output",
            code: `memo = {}

def split(n):
    if n < 2:
        return 1
    if n in memo:
        return memo[n]
    memo[n] = split(n // 2) + split(n // 3)
    print(n, memo[n])
    return memo[n]

split(${n})
print("stored", len(memo))`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "python-memoization-1-local-memo",
    prompt: {
      id: "work menghitung berapa kali fib benar-benar melakukan penjumlahan. Jawab dua hal tentang program ini.",
      en: "work counts how many times fib really does the addition. Answer two things about this program.",
    },
    code: `work = 0

def fib(n):
    global work
    memo = {}
    if n < 2:
        return n
    if n in memo:
        return memo[n]
    work += 1
    memo[n] = fib(n - 1) + fib(n - 2)
    return memo[n]

fib(6)
print(work)`,
    choices: [
      { prompt: { id: "Output program ini", en: "Output of this program" }, options: options("5", "12", "6") },
      {
        prompt: {
          id: "Output jika baris memo = {} dipindahkan ke luar fib",
          en: "Output if the memo = {} line moves outside fib",
        },
        options: options("12", "6", "5"),
      },
    ],
    explanation: {
      id: "Dict yang dibuat di dalam `fib` selalu baru dan kosong, jadi tidak ada hasil yang dipakai ulang. Penjumlahan terjadi 12 kali, sama seperti tanpa memo. Dengan satu dict di luar, n = 6, 5, 4, 3, dan 2 masing-masing dihitung sekali, yaitu 5 kali.",
      en: "A dict created inside `fib` is always new and empty, so no result is reused. The addition happens 12 times, the same as without a memo. With one dict outside, n = 6, 5, 4, 3 and 2 are each computed once, so 5 times.",
    },
    task: { type: "choice", answers: [1, 2] },
  },
  {
    ...base,
    id: "python-memoization-1-shared-chain",
    prompt: {
      id: "Tiga panggilan di level atas memakai memo yang sama. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Three top level calls use the same memo. Fill in the variables right after the given line has run.",
    },
    ...varying(
      9,
      (int) => int(5, 40),
      (k) => {
        const first = chainSum(2 * k);
        return {
          explanation: {
            id: `\`go(${2 * k})\` belum punya catatan, jadi seluruh rantainya dihitung: hasilnya ${first} dengan ${chainLength(2 * k)} hitungan. \`go(${2 * k + 1})\` hanya menghitung dirinya sendiri, karena ${2 * k} sudah tersimpan: ${2 * k + 1} + ${first}. \`go(${4 * k + 2})\` juga hanya satu hitungan baru, karena ${2 * k + 1} sudah tersimpan.`,
            en: `\`go(${2 * k})\` has no notes yet, so its whole chain is computed: the result is ${first} with ${chainLength(2 * k)} computations. \`go(${2 * k + 1})\` computes only itself, because ${2 * k} is stored: ${2 * k + 1} + ${first}. \`go(${4 * k + 2})\` is also just one new computation, because ${2 * k + 1} is stored.`,
          },
          task: {
            type: "trace",
            code: `memo = {}
computed = 0

def go(n):
    global computed
    if n == 1:
        return 1
    if n in memo:
        return memo[n]
    computed += 1
    memo[n] = n + go(n // 2 if n % 2 == 0 else n - 1)
    return memo[n]

first = go(${2 * k})
print(first)
second = go(${2 * k + 1})
print(second)
third = go(${4 * k + 2})
print(third)`,
            checkpoints: [
              { line: 15, visit: 1, variables: ["first", "computed"] },
              { line: 17, visit: 1, variables: ["second", "computed"] },
              { line: 19, visit: 1, variables: ["third", "computed"] },
            ],
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "python-memoization-1-missing-key-part",
    prompt: {
      id: "best mengembalikan bayaran terbesar mulai hari day. Kamu hanya boleh bekerja jika rested True, yaitu kemarin libur. Program ini salah karena key memo-nya.",
      en: "best returns the largest pay from day on. You may work only when rested is True, which means you took yesterday off. This program is wrong because of its memo key.",
    },
    code: `pay = [5, 10, 4, 9]
memo = {}

def best(day, rested):
    if day == len(pay):
        return 0
    key = day
    if key in memo:
        return memo[key]
    value = best(day + 1, True)
    if rested:
        value = max(value, pay[day] + best(day + 1, False))
    memo[key] = value
    return value

print(best(0, True))`,
    choices: [
      {
        prompt: { id: "Key mana yang benar?", en: "Which key is right?" },
        options: options("(day, rested)", "pay[day]", "(day, pay[day])", "rested"),
      },
      {
        prompt: { id: "Kenapa list pay tidak perlu ada di key?", en: "Why does the list pay not have to be in the key?" },
        options: [
          { id: "Dict sudah mengingat isi pay sendiri", en: "The dict already remembers what is in pay" },
          { id: "pay tidak pernah berubah selama pemanggilan", en: "pay never changes during the calls" },
          { id: "List tidak pernah memengaruhi hasil function", en: "A list never affects the result of a function" },
        ],
      },
    ],
    explanation: {
      id: "Hasil bergantung pada `day` dan `rested`, jadi keduanya harus ada di key. Dengan key `day` saja, panggilan dengan `rested` False mengambil jawaban milik `rested` True, dan program mencetak 28, bukan 19. `pay[day]` tidak membantu, karena ditentukan oleh `day`. `pay` sama di semua panggilan.",
      en: "The result depends on `day` and `rested`, so both must be in the key. With only `day`, a call with `rested` False takes the answer that belongs to `rested` True, and the program prints 28 instead of 19. `pay[day]` does not help, because `day` already decides it. `pay` is the same in every call.",
    },
    task: { type: "choice", answers: [0, 1] },
  },
  {
    ...base,
    id: "python-memoization-1-stale-note",
    prompt: predict,
    ...varying(
      [4, 6, 2, 2],
      (int) => [int(2, 5), int(6, 9), int(2, 4), int(1, 2)],
      ([a, b, m, k]) => ({
        explanation: {
          id: `Baris output pertama adalah ${m} x ${a} = ${a * m}. \`step\` lalu menjadi ${b}, tetapi \`total(${m})\` mengambil catatan lama, jadi tetap ${a * m}. \`total(${m + k})\` menghitung hanya bagian di atas ${m} dengan \`step\` baru: ${a * m} + ${k} x ${b} = ${a * m + b * k}. Hasil function ini bergantung pada \`step\`, bukan hanya pada \`n\`.`,
          en: `The first output line is ${m} x ${a} = ${a * m}. \`step\` then becomes ${b}, but \`total(${m})\` takes the old note, so it is still ${a * m}. \`total(${m + k})\` computes only the part above ${m} with the new \`step\`: ${a * m} + ${k} x ${b} = ${a * m + b * k}. The result of this function depends on \`step\`, not only on \`n\`.`,
        },
        task: {
          type: "output",
          code: `step = ${a}
memo = {}

def total(n):
    if n == 0:
        return 0
    if n not in memo:
        memo[n] = total(n - 1) + step
    return memo[n]

print(total(${m}))
step = ${b}
print(total(${m}))
print(total(${m + k}))`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "python-memoization-1-two-keys-cost",
    prompt: {
      id: "work(n) menjalankan go pada n baris dan beberapa kolom. Hitung hanya pemanggilan print(), yaitu satu per pemanggilan go. Berapa jumlahnya untuk nilai n pada panggilan, apa rumusnya, dan bagaimana pertumbuhannya terhadap n?",
      en: "work(n) runs go on n rows and a few columns. Count only the print() calls, one per call of go. How many are there for the n in the call, what is the formula, and how does it grow with n?",
    },
    ...varying(
      [4, 6],
      (int) => [int(2, 5), int(5, 12)],
      ([m, n]) => ({
        explanation: {
          id: `Jumlah kolom selalu ${m}, jadi pasangan \`(r, c)\` yang dihitung hanya ${m} x n. Setiap pasangan memanggil \`go\` dua kali, ditambah satu panggilan pertama: ${2 * m}n + 1. Dua parameter tidak otomatis berarti kuadratik, karena hanya satu yang tumbuh bersama n.`,
          en: `The number of columns is always ${m}, so only ${m} x n pairs \`(r, c)\` are computed. Each pair calls \`go\` twice, plus one first call: ${2 * m}n + 1. Two parameters do not automatically mean quadratic, because only one of them grows with n.`,
        },
        task: {
          type: "complexity",
          code: `def work(n):
    memo = {}

    def go(r, c):
        print(r, c)
        if r == 0 or c == 0:
            return 1
        if (r, c) not in memo:
            memo[(r, c)] = go(r - 1, c) + go(r, c - 1)
        return memo[(r, c)]

    go(n, ${m})`,
          call: "work(n)",
          n,
          formula: `${2 * m}*n+1`,
          growth: "linear",
        },
      }),
    ),
  },
  {
    ...base,
    id: "python-memoization-1-loop-per-input",
    prompt: {
      id: "Hitung hanya pemanggilan print() saat work(n) dipanggil sekali. Berapa jumlahnya untuk nilai n pada panggilan, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "Count only the print() calls when work(n) is called once. How many are there for the n in the call, what is the formula, and how does it grow?",
    },
    ...varying(
      12,
      (int) => int(6, 26),
      (n) => ({
        explanation: {
          id: `Setiap k dari 1 sampai ${n} dihitung sekali, tetapi satu hitungan menjalankan loop sebanyak k putaran. Jumlahnya 1 + 2 + ... + n = n(n + 1) / 2, yaitu ${(n * (n + 1)) / 2}. Memo tidak membuat semuanya O(n): kalikan banyaknya input dengan pekerjaan per input.`,
          en: `Every k from 1 to ${n} is computed once, but one computation runs a loop of k rounds. The total is 1 + 2 + ... + n = n(n + 1) / 2, which is ${(n * (n + 1)) / 2}. A memo does not make everything O(n): multiply the number of inputs by the work per input.`,
        },
        task: {
          type: "complexity",
          code: `def work(n):
    memo = {}

    def go(k):
        if k in memo:
            return memo[k]
        total = 1
        for j in range(k):
            print(k, j)
            total += go(j)
        memo[k] = total
        return total

    go(n)`,
          call: "work(n)",
          n,
          formula: "n*(n+1)/2",
          growth: "quadratic",
        },
      }),
    ),
  },
  {
    ...base,
    id: "python-memoization-1-count-routes",
    prompt: {
      id: "graph[u] berisi node yang bisa dicapai langsung dari node u. Edge selalu dari nomor kecil ke nomor besar, jadi tidak ada cycle. Ada 1 sampai 41 node, dan goal adalah salah satunya. Tulis count_paths(graph, goal) yang mengembalikan banyaknya jalur berbeda dari node 0 ke goal. Jika goal adalah 0, hasilnya 1. Jika goal tidak bisa dicapai, hasilnya 0. Setiap node harus dihitung paling banyak sekali.",
      en: "graph[u] holds the nodes you can reach directly from node u. Edges always go from a smaller number to a larger one, so there is no cycle. There are 1 to 41 nodes, and goal is one of them. Write count_paths(graph, goal), which returns the number of different paths from node 0 to goal. If goal is 0, the result is 1. If goal cannot be reached, the result is 0. Every node must be computed at most once.",
    },
    starter: `def count_paths(graph, goal):
    pass`,
    solution: `def count_paths(graph, goal):
    memo = {}

    def go(u):
        if u == goal:
            return 1
        if u not in memo:
            memo[u] = sum(go(v) for v in graph[u])
        return memo[u]

    return go(0)`,
    explanation: {
      id: "Banyaknya jalur dari `u` ke `goal` adalah jumlah jalur dari setiap node tujuan `u`. Hasil itu hanya bergantung pada `u`, jadi `u` menjadi key. Jangan pakai `seen` seperti DFS biasa: node yang dicapai lagi tetap menyumbang semua jalurnya. Node buntu punya 0 jalur, dan 0 juga harus disimpan, jadi periksa dengan `in`, bukan dengan `if memo.get(u)`.",
      en: "The number of paths from `u` to `goal` is the sum over every node `u` leads to. That result depends only on `u`, so `u` is the key. Do not use `seen` as in a plain DFS: a node reached again still adds all its paths. A dead end has 0 paths, and 0 must be stored too, so check with `in`, not with `if memo.get(u)`.",
    },
    task: {
      type: "code",
      tests: [
        { call: "count_paths([[1, 2], [3], [3], []], 3)", expected: "2" },
        { call: "count_paths([[1, 2, 3], [2, 3], [3], []], 3)", expected: "4" },
        { call: "count_paths([[]], 0)", expected: "1", hidden: true },
        { call: "count_paths([[1], [], [3], []], 3)", expected: "0", hidden: true },
        { call: "count_paths([[1, 2], [2, 3], [3], []], 2)", expected: "2", hidden: true },
        { call: "count_paths([[v for v in (i + 1, i + 2) if v < 40] for i in range(40)], 39)", expected: "102334155", hidden: true },
        { call: "count_paths([[1, 2, 40]] + [[v for v in (i + 1, i + 2) if v < 40] for i in range(1, 41)], 40)", expected: "1", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "python-memoization-1-shared-memo-bug",
    prompt: {
      id: "fewest_coins(amount, coins) harus mengembalikan banyaknya koin paling sedikit untuk membentuk amount, atau -1 jika tidak bisa. Setiap koin boleh dipakai berkali-kali. 0 ≤ amount ≤ 300, coins berisi paling banyak 5 angka bulat positif, dan boleh kosong. amount 0 butuh 0 koin. Dalam satu pemanggilan, tiap sisa nilai dihitung paling banyak sekali. Kode ini salah jika dipanggil lebih dari sekali. Perbaiki.",
      en: "fewest_coins(amount, coins) must return the smallest number of coins that make amount, or -1 if that is impossible. Each coin may be used many times. 0 ≤ amount ≤ 300, coins holds at most 5 positive integers and may be empty. An amount of 0 needs 0 coins. Within one call, each remaining value is computed at most once. This code is wrong when it is called more than once. Fix it.",
    },
    starter: `def fewest_coins(amount, coins, memo={}):
    if amount == 0:
        return 0
    if amount in memo:
        return memo[amount]
    best = -1
    for coin in coins:
        if coin > amount:
            continue
        rest = fewest_coins(amount - coin, coins, memo)
        if rest != -1 and (best == -1 or rest + 1 < best):
            best = rest + 1
    memo[amount] = best
    return best`,
    solution: `def fewest_coins(amount, coins):
    memo = {}

    def go(left):
        if left == 0:
            return 0
        if left in memo:
            return memo[left]
        best = -1
        for coin in coins:
            if coin > left:
                continue
            rest = go(left - coin)
            if rest != -1 and (best == -1 or rest + 1 < best):
                best = rest + 1
        memo[left] = best
        return best

    return go(amount)`,
    explanation: {
      id: "Hasil bergantung pada sisa nilai dan pada `coins`. Default argument `memo={}` dibuat sekali saat `def` dijalankan, lalu dipakai bersama, padahal key-nya hanya sisa nilai. Buat dict baru di setiap pemanggilan `fewest_coins`, lalu pakai function di dalamnya untuk rekursi.",
      en: "The result depends on the remaining value and on `coins`. The default argument `memo={}` is created once, when `def` runs, and then shared, while its key is only the remaining value. Create a new dict on every call of `fewest_coins` and let an inner function do the recursion.",
    },
    task: {
      type: "code",
      tests: [
        { call: "fewest_coins(10, [6, 5, 1])", expected: "2" },
        { call: "[fewest_coins(8, [1]), fewest_coins(8, [4])]", expected: "[8, 2]" },
        { call: "fewest_coins(5, [4, 3])", expected: "-1", hidden: true },
        { call: "[fewest_coins(0, []), fewest_coins(6, [])]", expected: "[0, -1]", hidden: true },
        { call: "[fewest_coins(12, [1, 6]), fewest_coins(12, [1, 3])]", expected: "[2, 4]", hidden: true },
        { call: "fewest_coins(300, [1, 2])", expected: "150", hidden: true },
      ],
    },
  },
];

export const memoization1: LevelContent = {
  lesson: {
    level: "memoization-1",
    sections: [
      {
        title: { id: "Catatan kecil di meja", en: "A note on the desk" },
        body: {
          id: "Seseorang bertanya berapa 37 x 48. Kamu menghitungnya, lalu menulis jawabannya di selembar catatan. Saat pertanyaan yang sama datang lagi, kamu cukup membaca catatan itu.\n\nMemoization adalah kebiasaan yang sama untuk fungsi. Sebelum menghitung, fungsi memeriksa apakah jawaban untuk input ini sudah tersimpan. Jika sudah, ia mengembalikannya. Jika belum, ia menghitung, menyimpan, lalu mengembalikan.\n\nTeknik ini berguna saat dua syarat terpenuhi. Pertama, input yang sama diminta berulang kali. Kedua, hasil fungsi hanya bergantung pada input itu. Jika hasilnya juga bergantung pada hal lain yang berubah, catatan lama bisa salah.\n\nMemoization tidak mengubah jawaban fungsi. Ia hanya menghindari pekerjaan yang sudah pernah dilakukan. Karena itu, tulis dulu versi rekursif yang benar, uji dengan input kecil, baru tambahkan memo.",
          en: "Someone asks what 37 x 48 is. You work it out and write the answer on a note. When the same question comes again, you just read the note.\n\nMemoization is the same habit for functions. Before computing, the function checks whether the answer for this input is already stored. If it is, it returns it. If not, it computes, stores and returns.\n\nThis helps when two conditions hold. First, the same input is asked for again and again. Second, the result depends only on that input. If it also depends on something else that changes, the old note can be wrong.\n\nMemoization does not change what a function answers. It only skips work that was already done. So write a correct recursive version first, test it on small inputs, and only then add the memo.",
        },
      },
      {
        title: { id: "Langkah demi langkah", en: "Step by step" },
        body: {
          id: "Biasanya memo adalah dict dari input ke hasil. Urutannya: kasus dasar, lihat memo, hitung, simpan.\n\nProgram di bawah menghitung cara menaiki n anak tangga dengan langkah 1 atau 2. Baris 4 sampai 5 adalah kasus dasar. Baris 6 sampai 7 memakai hasil lama. Baris 8 menghitung dan menyimpan.\n\nJejaknya untuk `climb(6)`: rekursi turun dulu sampai 1. Hasil tersimpan berurutan untuk 2, 3, 4, 5, lalu 6, bernilai 2, 3, 5, 8, dan 13. Saat cabang kedua meminta nilai yang sudah ada, baris 7 langsung menjawab.",
          en: "The memo is usually a dict from input to result. The order is: base case, check the memo, compute, store.\n\nThe program below counts the ways to climb n stairs with steps of 1 or 2. Lines 4 and 5 are the base case. Lines 6 and 7 reuse an old result. Line 8 computes and stores.\n\nThe trace for `climb(6)`: the recursion first goes down to 1. Results are then stored for 2, 3, 4, 5 and 6 in that order, with values 2, 3, 5, 8 and 13. When a second branch asks for a value that exists, line 7 answers at once.",
        },
        code: `memo = {}

def climb(n):
    if n <= 1:
        return 1
    if n in memo:
        return memo[n]
    memo[n] = climb(n - 1) + climb(n - 2)
    return memo[n]

print(climb(6))
print(climb(40))`,
      },
      {
        title: { id: "Kesalahan umum", en: "Common mistakes" },
        body: {
          id: "Memeriksa dengan `if memo.get(n)` salah jika hasil yang sah bisa 0 atau `False`. Pakai `if n in memo`.\n\nJebakan lain adalah default argument seperti `def count(n, memo={})`. Dict itu dibuat sekali saat `def` dijalankan, lalu dipakai bersama oleh semua panggilan. Kalau hasil juga bergantung pada argumen lain, catatan dari panggilan lama ikut terpakai. Buat dict di dalam fungsi pembungkus, atau pakai `memo=None` lalu isi dengan `{}`.\n\nKey harus memuat semua yang memengaruhi hasil. Jika fungsi bergantung pada baris dan kolom, pakai tuple `(r, c)`.",
          en: "Checking with `if memo.get(n)` is wrong when a valid result can be 0 or `False`. Use `if n in memo`.\n\nAnother trap is a default argument such as `def count(n, memo={})`. That dict is created once, when `def` runs, and then shared by all calls. If the result also depends on other arguments, notes from an old call get reused. Create the dict inside an outer function, or use `memo=None` and then fill it with `{}`.\n\nThe key must include everything that affects the result. If the function depends on a row and a column, use the tuple `(r, c)`.",
        },
      },
      {
        title: { id: "Berapa biayanya", en: "What it costs" },
        body: {
          id: "Tanpa memo, fungsi tangga di atas tumbuh eksponensial. Dengan memo, tiap n dihitung sekali, sehingga waktunya O(n).\n\nCara memperkirakannya: banyaknya input berbeda dikali pekerjaan untuk satu input. Harganya memori untuk semua hasil tersimpan, ditambah kedalaman rekursi. Rekursi yang terlalu dalam tetap bisa memunculkan `RecursionError`.\n\nPython juga punya `functools.cache`. Tulis `@cache` di atas fungsi, dan memo dibuat otomatis. Argumennya harus hashable, jadi list tidak bisa dipakai.",
          en: "Without a memo, the stair function above grows exponentially. With it, each n is computed once, so the time is O(n).\n\nTo estimate it: the number of different inputs times the work for one input. The price is memory for all stored results, plus the recursion depth. Recursion that is too deep can still raise `RecursionError`.\n\nPython also has `functools.cache`. Write `@cache` above the function and the memo is made for you. The arguments must be hashable, so a list cannot be used.",
        },
      },
    ],
  },
  questions,
};
