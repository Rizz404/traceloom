import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "cases-1" };
const options = (...texts: string[]) => texts.map((text) => ({ id: text, en: text }));
const search = `def find(items, target):
    for i in range(len(items)):
        if items[i] == target:
            return i
    return -1`;

export const cases1: LevelContent = {
  lesson: {
    level: "cases-1",
    sections: [
      {
        title: { id: "Ukuran sama, nasib berbeda", en: "Same size, different luck" },
        body: {
          id: "Kamu mencari satu kartu di tumpukan 50 kartu, satu per satu dari atas. Kalau beruntung, kartunya paling atas. Kalau sial, ada di paling bawah. Tumpukannya sama besar, tetapi kerjamu jauh berbeda.\n\nProgram juga begitu. Untuk ukuran `n` yang sama, best case adalah input yang membuat kerja paling sedikit. Worst case membuat kerja paling banyak. Average case adalah rata-rata kerja menurut suatu anggapan tentang input.\n\nBest case bukan berarti `n` kecil. `n` ditahan tetap, yang berubah isi inputnya.",
          en: "You look for one card in a pile of 50, one by one from the top. With luck the card is on top. Without it, the card is at the bottom. The pile is the same size, but your work is very different.\n\nPrograms are like that too. For the same size `n`, the best case is the input that causes the least work. The worst case causes the most. The average case is the mean work under an assumption about the inputs.\n\nThe best case does not mean a small `n`. `n` stays fixed, and what changes is the content of the input.",
        },
      },
      {
        title: { id: "Linear search langkah demi langkah", en: "Linear search step by step" },
        body: {
          id: "Linear search memeriksa elemen dari depan sampai target ketemu atau list habis. Di program ini `items` berisi 4 angka.\n\nMencari 8: baris 5 langsung cocok, jadi 1 perbandingan. Itu best case. Mencari 5: gagal tiga kali, lalu cocok pada elemen keempat, jadi 4 perbandingan. Mencari 4: tidak ada yang cocok, loop habis, juga 4 perbandingan. Dua yang terakhir adalah worst case.\n\nOutputnya 1, 4, lalu 4. Secara umum best case 1 perbandingan, yaitu `O(1)`, dan worst case `n` perbandingan, yaitu `O(n)`. `target in items` dan `items.index(target)` pada list bekerja dengan cara yang sama.",
          en: "Linear search checks elements from the front until the target is found or the list ends. In this program `items` holds 4 numbers.\n\nSearching for 8: line 5 matches at once, so 1 comparison. That is the best case. Searching for 5: three misses, then a match on the fourth element, so 4 comparisons. Searching for 4: nothing matches and the loop ends, also 4 comparisons. The last two are worst cases.\n\nThe output is 1, 4, then 4. In general the best case is 1 comparison, which is `O(1)`, and the worst case is `n` comparisons, which is `O(n)`. `target in items` and `items.index(target)` on a list work the same way.",
        },
        code: `def steps(items, target):
    count = 0
    for item in items:
        count += 1
        if item == target:
            break
    print(count)

items = [8, 2, 6, 5]
steps(items, 8)
steps(items, 5)
steps(items, 4)`,
      },
      {
        title: { id: "Average case butuh anggapan", en: "The average case needs an assumption" },
        body: {
          id: "Rata-rata tidak bisa dihitung tanpa tahu input mana yang sering muncul. Misalnya kita anggap target pasti ada dan setiap posisi sama mungkinnya. Untuk `n` elemen, rata-ratanya `(1 + 2 + ... + n) / n = (n + 1) / 2`.\n\nProgram ini menghitungnya untuk `n` = 5: `(1 + 2 + 3 + 4 + 5) / 5`. Outputnya `3.0`, karena `/` di Python selalu menghasilkan float.\n\nKalau target sering tidak ada, rata-ratanya naik mendekati `n`. Anggapan berubah, hasil berubah. Dengan anggapan pertama, pertumbuhannya tetap `O(n)`.",
          en: "You cannot compute an average without knowing which inputs show up often. Say we assume the target is always present and every position is equally likely. For `n` elements, the average is `(1 + 2 + ... + n) / n = (n + 1) / 2`.\n\nThis program computes it for `n` = 5: `(1 + 2 + 3 + 4 + 5) / 5`. The output is `3.0`, because `/` in Python always gives a float.\n\nIf the target is often missing, the average moves up toward `n`. Change the assumption and the result changes. Under the first assumption, the growth is still `O(n)`.",
        },
        code: `n = 5
total = 0
for position in range(1, n + 1):
    total += position
print(total / n)`,
      },
      {
        title: { id: "Case bukan Big O", en: "A case is not Big O" },
        body: {
          id: "Case dan Big O menjawab pertanyaan berbeda. Case menjawab: input mana yang dibahas? Big O menjawab: seberapa cepat kerja bertambah, sebagai batas atas?\n\nJadi kamu bisa bilang best case linear search `O(1)`, average case `O(n)`, dan worst case `O(n)`. Big O tidak otomatis berarti worst case, walaupun orang sering memakainya begitu.",
          en: "Cases and Big O answer different questions. A case answers: which inputs are we talking about? Big O answers: how fast does the work grow, as an upper bound?\n\nSo you can say the best case of linear search is `O(1)`, the average case is `O(n)`, and the worst case is `O(n)`. Big O does not automatically mean worst case, although people often use it that way.",
        },
      },
      {
        title: { id: "Checklist", en: "Checklist" },
        body: {
          id: "Tetapkan `n`, lalu pilih apa yang dihitung. Cari input yang membuat program berhenti paling cepat dan paling lambat. Untuk rata-rata, tulis anggapanmu dulu.\n\nKesalahan umum: menyebut list kosong sebagai best case, lupa target yang tidak ada, dan menganggap program tanpa `break` atau `return` di tengah punya best case yang lebih cepat. Kalau loop selalu berjalan sampai habis, semua case sama.",
          en: "Fix `n`, then pick what you count. Find the input that makes the program stop soonest and latest. For an average, write your assumption first.\n\nCommon mistakes: calling the empty list the best case, forgetting the missing target, and thinking a program with no early `break` or `return` has a faster best case. If the loop always runs to the end, all cases are the same.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "python-cases-1-best-worst",
      prompt: {
        id: "items berisi n angka berbeda, dan n besar. Satu perbandingan adalah satu kali items[i] == target dijalankan. Berapa perbandingan pada best case dan worst case?",
        en: "items holds n different numbers, and n is large. One comparison is one run of items[i] == target. How many comparisons happen in the best case and in the worst case?",
      },
      code: search,
      choices: [
        { prompt: { id: "Best case", en: "Best case" }, options: options("0", "1", "n / 2", "n") },
        { prompt: { id: "Worst case", en: "Worst case" }, options: options("1", "n / 2", "n", "n²") },
      ],
      explanation: {
        id: "Best case terjadi saat target ada di index 0, jadi cukup 1 perbandingan. Worst case terjadi saat target ada di posisi terakhir atau tidak ada, jadi n perbandingan. Keduanya memakai ukuran input n yang sama, hanya isinya yang berbeda.",
        en: "The best case is when the target is at index 0, so 1 comparison is enough. The worst case is when the target is last or absent, so n comparisons. Both use the same input size n, only the contents differ.",
      },
      task: { type: "choice", answers: [1, 2] },
    },
    {
      ...base,
      id: "python-cases-1-steps",
      prompt: { id: "Tulis semua output program.", en: "Write everything the program prints." },
      explanation: {
        id: "5 ada di depan sehingga hanya perlu 1 langkah. 4 ada di posisi terakhir dan 7 tidak ada, jadi keduanya 5 langkah. Target yang tidak ada tetap membuat seluruh list diperiksa.",
        en: "5 is at the front, so it takes 1 step. 4 is last and 7 is absent, so both take 5 steps. A missing target still makes the whole list get checked.",
      },
      task: {
        type: "output",
        code: `def steps(items, target):
    count = 0
    for item in items:
        count += 1
        if item == target:
            break
    return count

items = [5, 9, 2, 8, 4]
print(steps(items, 5))
print(steps(items, 4))
print(steps(items, 7))`,
      },
    },
    {
      ...base,
      id: "python-cases-1-not-small-n",
      prompt: {
        id: "Linear search mencari target dari depan di list berisi n elemen. Mana deskripsi best case yang benar?",
        en: "A linear search looks for a target from the front of a list with n elements. Which describes the best case correctly?",
      },
      choices: [
        {
          prompt: { id: "Best case", en: "Best case" },
          options: [
            { id: "List hanya berisi 1 elemen", en: "The list has only 1 element" },
            { id: "List kosong", en: "The list is empty" },
            { id: "Untuk n berapa pun, target ada di elemen pertama", en: "For any n, the target is the first element" },
            { id: "Komputernya paling cepat", en: "The computer is the fastest one" },
          ],
        },
      ],
      explanation: {
        id: "Best, average, dan worst case membandingkan input yang ukurannya sama. Kita tidak boleh memilih n kecil. Pertanyaannya: untuk n tertentu, isi input mana yang membuat kerja paling sedikit.",
        en: "Best, average and worst case compare inputs of the same size. We may not pick a small n. The question is: for a given n, which contents cause the least work.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "python-cases-1-trace-search",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "Fill in the variables right after the given line has run.",
      },
      explanation: {
        id: "Perbandingan dihitung sebelum dicek, dan loop berhenti begitu 9 ditemukan di index 2. Jadi ada 3 perbandingan, bukan 5. 9 yang kedua tidak pernah diperiksa.",
        en: "Each comparison is counted before the check, and the loop stops as soon as 9 is found at index 2. So there are 3 comparisons, not 5. The second 9 is never checked.",
      },
      task: {
        type: "trace",
        code: `items = [3, 7, 9, 1, 9]
checks = 0
found = -1
for i in range(len(items)):
    checks += 1
    if items[i] == 9:
        found = i
        break
print(found, checks)`,
        checkpoints: [
          { line: 5, visit: 2, variables: ["i", "checks", "found"] },
          { line: 7, visit: 1, variables: ["i", "checks", "found"] },
          { line: 9, visit: 1, variables: ["checks", "found"] },
        ],
      },
    },
    {
      ...base,
      id: "python-cases-1-worst-pairs",
      prompt: {
        id: "Semua angka di items berbeda, jadi ini worst case untuk has_duplicate. Hitung hanya pemanggilan print() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 7, apa rumus tepatnya, dan bagaimana pertumbuhannya?",
        en: "All numbers in items are different, so this is the worst case for has_duplicate. Count only the print() calls when work(n) is called once. How many are there for n = 7, what is the exact formula, and how does it grow?",
      },
      explanation: {
        id: "Tanpa angka kembar, return True tidak pernah tercapai, jadi setiap pasangan diperiksa sekali. Jumlahnya (n - 1) + (n - 2) + ... + 0 = n(n - 1) / 2, yaitu 21 untuk n = 7, dan tumbuh kuadratik.",
        en: "Without equal numbers, return True is never reached, so every pair is checked once. The count is (n - 1) + (n - 2) + ... + 0 = n(n - 1) / 2, which is 21 for n = 7, and it grows quadratically.",
      },
      task: {
        type: "complexity",
        code: `def has_duplicate(items):
    for i in range(len(items)):
        for j in range(i + 1, len(items)):
            print("compare", i, j)
            if items[i] == items[j]:
                return True
    return False

def work(n):
    items = list(range(n))
    has_duplicate(items)`,
        call: "work(n)",
        n: 7,
        formula: "n(n-1)/2",
        growth: "quadratic",
      },
    },
    {
      ...base,
      id: "python-cases-1-average",
      prompt: {
        id: "Linear search dijalankan pada 9 angka berbeda. Anggap target pasti ada, dan setiap posisi sama mungkinnya. Jawab kedua pertanyaan.",
        en: "A linear search runs on 9 different numbers. Assume the target is always present and every position is equally likely. Answer both questions.",
      },
      code: search,
      choices: [
        { prompt: { id: "Rata-rata banyaknya perbandingan", en: "Average number of comparisons" }, options: options("4", "4.5", "5", "9") },
        {
          prompt: { id: "Pernyataan yang benar", en: "The true statement" },
          options: [
            { id: "Big O selalu berarti worst case", en: "Big O always means the worst case" },
            { id: "Big O bisa dipakai untuk menggambarkan best, average, maupun worst case", en: "Big O can describe the best, the average or the worst case" },
            { id: "Best case selalu ditulis O(1)", en: "The best case is always written O(1)" },
          ],
        },
      ],
      explanation: {
        id: "Rata-ratanya (1 + 2 + ... + 9) / 9 = 5, dan angka ini hanya berlaku dengan asumsi tadi. Case menentukan input mana yang dibahas, sedangkan Big O adalah batas pertumbuhan yang bisa dipasang pada case mana pun.",
        en: "The average is (1 + 2 + ... + 9) / 9 = 5, and it only holds under that assumption. The case says which inputs we discuss, while Big O is a growth bound that can be put on any case.",
      },
      task: { type: "choice", answers: [2, 1] },
    },
    {
      ...base,
      id: "python-cases-1-frequent-target",
      prompt: {
        id: "Tulis semua output program.",
        en: "Write everything the program prints.",
      },
      ...varying(
        [6, 4],
        (int) => [int(4, 8), int(2, 7)],
        ([size, often]) => {
          const items = Array.from({ length: size }, (_, i) => 10 + 3 * i);
          const first = items[0];
          const last = items[size - 1];
          const front = [...Array<number>(often).fill(first), last];
          const back = [...Array<number>(often).fill(last), first];
          return {
            explanation: {
              id: `Kedua baris output berasal dari ${often + 1} pencarian pada data yang sama. Saat target depan sering dicari, totalnya ${often} x 1 + ${size} = ${often + size}. Saat target belakang sering dicari, totalnya ${often} x ${size} + 1 = ${often * size + 1}. Rata-rata bergantung pada target mana yang sering muncul, bukan hanya pada datanya.`,
              en: `Both output lines come from ${often + 1} searches on the same data. When the front target is asked for often, the total is ${often} x 1 + ${size} = ${often + size}. When the back target is asked for often, it is ${often} x ${size} + 1 = ${often * size + 1}. The average depends on which targets show up often, not only on the data.`,
            },
            task: {
              type: "output",
              code: `def comparisons(items, target):
    for i in range(len(items)):
        if items[i] == target:
            return i + 1
    return len(items)

def total(items, targets):
    result = 0
    for target in targets:
        result += comparisons(items, target)
    return result

items = [${items.join(", ")}]
print(total(items, [${front.join(", ")}]))
print(total(items, [${back.join(", ")}]))`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "python-cases-1-sorted-is-worst",
      prompt: {
        id: "Tulis semua output program.",
        en: "Write everything the program prints.",
      },
      ...varying(
        [5, 2, 7],
        (int) => [int(5, 7), int(2, 3), int(1, 20)],
        ([size, at, low]) => {
          const sorted = Array.from({ length: size }, (_, i) => low + 2 * i);
          const swapped = (p: number) => sorted.map((x, i) => (i === p - 1 ? sorted[p] : i === p ? sorted[p - 1] : x));
          return {
            explanation: {
              id: `Loop berhenti pada pasangan pertama yang urutannya salah. Output pertama ${size - 1}: data sudah urut, break tidak pernah jalan, jadi ini worst case. Output kedua 1: pasangan pertama sudah salah, ini best case. Output ketiga ${at}: pasangan yang salah ada di perbandingan ke-${at}.`,
              en: `The loop stops at the first pair in the wrong order. The first output is ${size - 1}: the data is already sorted, break never runs, so this is the worst case. The second output is 1: the first pair is already wrong, the best case. The third output is ${at}: the wrong pair is at comparison number ${at}.`,
            },
            task: {
              type: "output",
              code: `def check(items):
    checks = 0
    for i in range(1, len(items)):
        checks += 1
        if items[i] < items[i - 1]:
            break
    return checks

print(check([${sorted.join(", ")}]))
print(check([${swapped(1).join(", ")}]))
print(check([${swapped(at).join(", ")}]))`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "python-cases-1-max-updates",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "Fill in the variables right after the given line has run.",
      },
      ...varying(
        [1, 7, 4, 8],
        (int) => [int(1, 3), int(5, 7), int(2, 4), int(8, 12)],
        ([a, b, c, d]) => {
          return {
            explanation: {
              id: `Untuk mencari nilai terbesar, semua elemen harus dilihat, jadi checks selalu 3 untuk 4 elemen. updates bergantung pada urutan: di sini 2, karena ${c} tidak lebih besar dari ${b}. Data menurun memberi 0 update, data menaik memberi 3. Apakah best dan worst case berbeda, itu tergantung apa yang kamu hitung.`,
              en: `To find the largest value every element has to be seen, so checks is always 3 for 4 elements. updates depends on the order: here it is 2, because ${c} is not greater than ${b}. Falling data gives 0 updates, rising data gives 3. Whether the best and worst case differ depends on what you count.`,
            },
            task: {
              type: "trace",
              code: `items = [${a}, ${b}, ${c}, ${d}]
best = items[0]
checks = 0
updates = 0
for i in range(1, len(items)):
    checks += 1
    if items[i] > best:
        best = items[i]
        updates += 1
print(best, checks, updates)`,
              checkpoints: [
                { line: 9, visit: 1, variables: ["best", "checks", "updates"] },
                { line: 6, visit: 2, variables: ["best", "checks", "updates"] },
                { line: 9, visit: 2, variables: ["best", "checks", "updates"] },
              ],
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "python-cases-1-mirror-check",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "Fill in the variables right after the given line has run.",
      },
      ...varying(
        [3, 8, 1, 6, 15],
        (int) => [int(1, 9), int(1, 9), int(1, 9), int(1, 9), int(10, 20)],
        ([a, b, c, d, other]) => {
          const list = [a, b, c, d, d, c, other, a].join(", ");
          return {
            explanation: {
              id: `Program membandingkan elemen dari kedua ujung. Pasangan pertama sama. Pasangan kedua ${b} dan ${other} berbeda, jadi same menjadi False dan break berjalan saat checks = 2. Data 8 elemen ini punya 4 pasangan, tetapi 2 sisanya tidak diperiksa. Worst case terjadi saat semua pasangan sama.`,
              en: `The program compares elements from both ends. The first pair is equal. The second pair, ${b} and ${other}, differs, so same becomes False and break runs when checks = 2. This data of 8 elements has 4 pairs, but the other 2 are never checked. The worst case is when all pairs are equal.`,
            },
            task: {
              type: "trace",
              code: `items = [${list}]
checks = 0
same = True
for i in range(len(items) // 2):
    checks += 1
    if items[i] != items[len(items) - 1 - i]:
        same = False
        break
print(same, checks)`,
              checkpoints: [
                { line: 5, visit: 1, variables: ["i", "checks", "same"] },
                { line: 7, visit: 1, variables: ["i", "checks", "same"] },
                { line: 9, visit: 1, variables: ["checks", "same"] },
              ],
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "python-cases-1-best-nested",
      prompt: {
        id: "items selalu diawali dua angka 0. Hitung hanya pemanggilan print() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 300, apa rumus tepatnya, dan bagaimana pertumbuhannya?",
        en: "items always starts with two zeros. Count only the print() calls when work(n) is called once. How many are there for n = 300, what is the exact formula, and how does it grow?",
      },
      explanation: {
        id: "Pasangan pertama sudah sama, jadi has_duplicate mencetak satu baris compare lalu return True. Ditambah baris found, jumlahnya selalu 2, yaitu O(1), berapa pun n. Ini best case. Loop bersarang tidak membuat setiap case kuadratik. Loop di work tidak mencetak apa pun.",
        en: "The first pair is already equal, so has_duplicate prints one compare line and returns True. With the found line the count is always 2, which is O(1), whatever n is. This is the best case. Nested loops do not make every case quadratic. The loop in work prints nothing.",
      },
      task: {
        type: "complexity",
        code: `def has_duplicate(items):
    for i in range(len(items)):
        for j in range(i + 1, len(items)):
            print("compare", i, j)
            if items[i] == items[j]:
                return True
    return False

def work(n):
    items = [0]
    for k in range(n):
        items.append(k)
    print("found", has_duplicate(items))`,
        call: "work(n)",
        n: 300,
        formula: "2",
        growth: "constant",
      },
    },
    {
      ...base,
      id: "python-cases-1-every-target",
      prompt: {
        id: "work(n) mencari setiap angka dari 0 sampai n - 1 tepat satu kali. Hitung hanya pemanggilan print() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = 8, apa rumus tepatnya, dan bagaimana pertumbuhannya?",
        en: "work(n) searches for each number from 0 to n - 1 exactly once. Count only the print() calls when work(n) is called once. How many are there for n = 8, what is the exact formula, and how does it grow?",
      },
      explanation: {
        id: "Target di index 0 butuh 1 cek, di index 1 butuh 2, dan seterusnya. Totalnya 1 + 2 + ... + n = n(n + 1) / 2, yaitu 36 untuk n = 8: kuadratik untuk n pencarian. Dibagi n, rata-rata satu pencarian adalah (n + 1) / 2, yang tetap linear.",
        en: "A target at index 0 needs 1 check, at index 1 it needs 2, and so on. The total is 1 + 2 + ... + n = n(n + 1) / 2, which is 36 for n = 8: quadratic for n searches. Divided by n, one search takes (n + 1) / 2 on average, which is still linear.",
      },
      task: {
        type: "complexity",
        code: `def find(items, target):
    for i in range(len(items)):
        print("check", i)
        if items[i] == target:
            return i
    return -1

def work(n):
    items = list(range(n))
    for target in range(n):
        find(items, target)`,
        call: "work(n)",
        n: 8,
        formula: "n(n+1)/2",
        growth: "quadratic",
      },
    },
    {
      ...base,
      id: "python-cases-1-which-differ",
      prompt: {
        id: "items berisi n angka. Yang dihitung adalah banyaknya putaran loop. Untuk tiap function, apakah best case dan worst case berbeda, untuk n yang sama dan besar?",
        en: "items holds n numbers. What is counted is the number of loop turns. For each function, do the best case and the worst case differ, for the same large n?",
      },
      code: `def total(items):
    result = 0
    for x in items:
        result += x
    return result

def has(items, target):
    for x in items:
        if x == target:
            return True
    return False

def count_of(items, target):
    count = 0
    for x in items:
        if x == target:
            count += 1
    return count`,
      choices: ["total", "has", "count_of"].map((name) => ({
        prompt: { id: name, en: name },
        options: [
          { id: "Berbeda", en: "They differ" },
          { id: "Sama", en: "They are the same" },
        ],
      })),
      explanation: {
        id: "total dan count_of tidak punya return atau break di dalam loop, jadi selalu n putaran apa pun isinya. count_of punya if, tetapi if itu tidak menghentikan loop. Hanya has yang bisa berhenti lebih awal: 1 putaran di best case, n di worst case.",
        en: "total and count_of have no return or break inside the loop, so they always take n turns, whatever the contents. count_of has an if, but that if does not stop the loop. Only has can stop early: 1 turn in the best case, n in the worst case.",
      },
      task: { type: "choice", answers: [1, 0, 1] },
    },
    {
      ...base,
      id: "python-cases-1-half-missing",
      prompt: {
        id: "Linear search dijalankan pada 8 angka berbeda. Setengah dari pencarian mencari target yang ada, dengan setiap posisi sama mungkinnya. Setengah lagi mencari target yang tidak ada. Jawab kedua pertanyaan.",
        en: "A linear search runs on 8 different numbers. Half of the searches look for a target that is present, every position being equally likely. The other half look for a missing target. Answer both questions.",
      },
      choices: [
        {
          prompt: { id: "Rata-rata banyaknya perbandingan", en: "Average number of comparisons" },
          options: [
            { id: "4", en: "4" },
            { id: "4.5", en: "4.5" },
            { id: "6.25", en: "6.25" },
            { id: "8", en: "8" },
          ],
        },
        {
          prompt: { id: "Jika target yang tidak ada makin sering, rata-ratanya", en: "If missing targets become more frequent, the average" },
          options: [
            { id: "Tetap sama", en: "Stays the same" },
            { id: "Naik mendekati 8", en: "Rises towards 8" },
            { id: "Turun mendekati 1", en: "Falls towards 1" },
          ],
        },
      ],
      explanation: {
        id: "Target yang ada rata-rata butuh (8 + 1) / 2 = 4.5 perbandingan. Target yang tidak ada selalu butuh 8. Karena masing-masing setengah, rata-ratanya (4.5 + 8) / 2 = 6.25. Makin sering target tidak ada, makin besar bobot angka 8.",
        en: "A present target takes (8 + 1) / 2 = 4.5 comparisons on average. A missing one always takes 8. As each is half, the average is (4.5 + 8) / 2 = 6.25. The more often the target is missing, the more weight 8 gets.",
      },
      task: { type: "choice", answers: [2, 1] },
    },
    {
      ...base,
      id: "python-cases-1-count-comparisons",
      prompt: {
        id: "Tulis comparisons(items, target) yang mengembalikan berapa elemen yang dibandingkan linear search dari depan sebelum berhenti. Pencarian berhenti pada kecocokan pertama. Jika target tidak ada, semua elemen dibandingkan. Untuk items kosong, kembalikan 0.",
        en: "Write comparisons(items, target), which returns how many elements a linear search from the front compares before it stops. The search stops at the first match. If target is missing, every element is compared. For empty items, return 0.",
      },
      starter: `def comparisons(items, target):
    pass`,
      solution: `def comparisons(items, target):
    count = 0
    for item in items:
        count += 1
        if item == target:
            break
    return count`,
      explanation: {
        id: "Hitung dulu, baru cek apakah cocok, supaya elemen yang cocok ikut terhitung. Hasilnya 1 di best case dan sama dengan panjang data di worst case. Kesalahan umum adalah mengembalikan index, yang kurang 1.",
        en: "Count first and then check for a match, so the matching element is counted too. The result is 1 in the best case and the length of the data in the worst case. A common mistake is to return the index, which is 1 too small.",
      },
      task: {
        type: "code",
        tests: [
          { call: "comparisons([6, 2, 8, 1], 8)", expected: "3" },
          { call: "comparisons([4, 7, 9], 5)", expected: "3" },
          { call: "comparisons([], 1)", expected: "0", hidden: true },
          { call: "comparisons([2, 2, 2, 2], 2)", expected: "1", hidden: true },
          { call: "comparisons([9, 8, 7, 6, 5], 5)", expected: "5", hidden: true },
        ],
      },
    },
  ],
};
