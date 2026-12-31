import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "sliding-window-1" };
const predict = {
  id: "Tulis semua output program, satu baris per `print()`.",
  en: "Write everything the program prints, one line per `print()`.",
};

export const slidingWindow1: LevelContent = {
  lesson: {
    level: "sliding-window-1",
    sections: [
      {
        title: { id: "Jendela yang bergeser", en: "A window that slides" },
        body: {
          id: "Bayangkan kamu duduk di kereta dan melihat deretan rumah lewat jendela. Saat kereta maju, satu rumah baru muncul di depan dan satu rumah lama hilang di belakang. Rumah di tengah tetap terlihat.\n\nSliding window memakai ide yang sama untuk subarray, yaitu elemen yang berurutan di dalam list. Pada fixed window, ukurannya selalu `k`. Contoh pertanyaannya: berapa jumlah terbesar dari 3 angka berurutan?\n\nCara polos menjumlahkan ulang setiap window dari awal. Untuk `n` elemen ada `n - k + 1` window, dan tiap window butuh `k` langkah. Totalnya bisa sebesar O(n * k).",
          en: "Picture yourself on a train, watching a row of houses through the window. As the train moves, one new house appears in front and one old house disappears behind. The houses in the middle stay visible.\n\nA sliding window uses the same idea for subarrays, which are consecutive elements of a list. In a fixed window the size is always `k`. An example question: what is the largest sum of 3 consecutive numbers?\n\nThe plain way adds up every window from scratch. For `n` elements there are `n - k + 1` windows, and each one takes `k` steps. The total can be as large as O(n * k).",
        },
      },
      {
        title: { id: "Cukup dua operasi", en: "Only two operations" },
        body: {
          id: "Dua window yang bersebelahan hampir sama. Bedanya hanya satu elemen yang masuk dan satu elemen yang keluar.\n\nJadi hitung jumlah window pertama sekali. Untuk setiap geseran, tambahkan `nums[right]` dan kurangi `nums[right - k]`. Di sini `right` adalah index ujung kanan yang baru.\n\nWindow pertama butuh `k` langkah, lalu setiap geseran butuh waktu tetap. Totalnya O(n), berapa pun `k`. Memori tambahannya O(1), karena kita hanya menyimpan jumlah dan jawaban terbaik.",
          en: "Two neighboring windows are almost the same. The only difference is one element coming in and one going out.\n\nSo compute the sum of the first window once. For every slide, add `nums[right]` and subtract `nums[right - k]`. Here `right` is the index of the new right end.\n\nThe first window takes `k` steps, and every slide takes constant time. The total is O(n), whatever `k` is. The extra memory is O(1), because we store only the sum and the best answer.",
        },
      },
      {
        title: { id: "Telusuri satu program", en: "Trace one program" },
        body: {
          id: "Pada program ini `k` bernilai 2. Baris 2 mengisi `total` dengan window pertama, yaitu 4 + 1 = 5. Baris 3 menyalinnya ke `best`.\n\nSaat `right` bernilai 2, baris 5 menambahkan 5 dan mengurangi 4, jadi `total` menjadi 6. Saat `right` bernilai 3, masuk 2 dan keluar 1, jadi `total` menjadi 7. Saat `right` bernilai 4, masuk 6 dan keluar 5, jadi `total` menjadi 8.\n\nBaris 6 menyimpan jumlah terbesar. Program mencetak 8.",
          en: "In this program `k` is 2. Line 2 fills `total` with the first window, 4 + 1 = 5. Line 3 copies it into `best`.\n\nWhen `right` is 2, line 5 adds 5 and subtracts 4, so `total` becomes 6. When `right` is 3, 2 comes in and 1 goes out, so `total` becomes 7. When `right` is 4, 6 comes in and 5 goes out, so `total` becomes 8.\n\nLine 6 keeps the largest sum. The program prints 8.",
        },
        code: `nums = [4, 1, 5, 2, 6]
total = nums[0] + nums[1]
best = total
for right in range(2, len(nums)):
    total += nums[right] - nums[right - 2]
    best = max(best, total)
print(best)`,
      },
      {
        title: { id: "Kesalahan yang sering terjadi", en: "Common mistakes" },
        body: {
          id: "Pertama, salah mengambil elemen yang keluar. Yang keluar adalah index `right - k`, bukan `right - k + 1`. Hati-hati juga dengan index negatif: `nums[-1]` tidak error di Python, tetapi mengambil elemen terakhir.\n\nKedua, memulai `best` dari 0. Kalau semua angka negatif, 0 lebih besar dari semua window, padahal tidak ada window berjumlah 0. Mulai dari jumlah window pertama.\n\nKetiga, lupa kasus `k` lebih besar dari panjang list. Di situ tidak ada window sama sekali, jadi tentukan apa yang harus dikembalikan.",
          en: "First, taking the wrong leaving element. The one that leaves is at index `right - k`, not `right - k + 1`. Watch out for negative indexes too: `nums[-1]` is not an error in Python, it reads the last element.\n\nSecond, starting `best` at 0. When all numbers are negative, 0 beats every window, yet no window adds up to 0. Start from the sum of the first window.\n\nThird, forgetting the case where `k` is larger than the list. There is no window at all, so decide what to return.",
        },
      },
      {
        title: { id: "Ringkasan", en: "Summary" },
        body: {
          id: "Pakai fixed window saat soal menyebut ukuran yang tetap dan elemen yang berurutan. Hitung window pertama, geser dengan satu masuk dan satu keluar, lalu perbarui jawaban setelah window berukuran `k`.",
          en: "Use a fixed window when the problem gives a set size and consecutive elements. Compute the first window, slide with one in and one out, and update the answer once the window has size `k`.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "python-sliding-window-1-slide-sum",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "Fill in the variables right after the given line has run.",
      },
      explanation: {
        id: "Window awal berisi 5, 1, 6 dengan jumlah 12. Setiap geseran menambah elemen baru di kanan dan mengurangi elemen yang keluar di kiri. `best` hanya berubah kalau `total` lebih besar, jadi ia bisa tetap saat `total` turun.",
        en: "The first window holds 5, 1, 6 with sum 12. Each slide adds the new element on the right and subtracts the one leaving on the left. `best` changes only when `total` is larger, so it can stay while `total` drops.",
      },
      task: {
        type: "trace",
        code: `nums = [5, 1, 6, 2, 9, 3]
k = 3
total = 0
for i in range(k):
    total += nums[i]
best = total
for right in range(k, len(nums)):
    total += nums[right] - nums[right - k]
    best = max(best, total)`,
        checkpoints: [
          { line: 9, visit: 1, variables: ["total", "best"] },
          { line: 9, visit: 2, variables: ["total", "best"] },
          { line: 9, visit: 3, variables: ["total", "best"] },
        ],
      },
    },
    {
      ...base,
      id: "python-sliding-window-1-leaving",
      prompt: {
        id: "Sebuah window berukuran `k` digeser sehingga ujung kanan barunya ada di index `right` (`right >= k`). Index elemen mana yang keluar dari window?",
        en: "A window of size `k` slides so that its new right end is at index `right` (`right >= k`). Which index leaves the window?",
      },
      choices: [
        {
          prompt: { id: "Index yang keluar", en: "Leaving index" },
          options: [
            { id: "`right - k + 1`", en: "`right - k + 1`" },
            { id: "`right - 1`", en: "`right - 1`" },
            { id: "`right - k`", en: "`right - k`" },
            { id: "`k - 1`", en: "`k - 1`" },
          ],
        },
      ],
      explanation: {
        id: "Window baru berisi index `right - k + 1` sampai `right`, yaitu tepat `k` elemen. Elemen tepat sebelum awal window itu, yaitu `right - k`, baru saja keluar. `right - k + 1` adalah elemen pertama yang masih di dalam.",
        en: "The new window holds indexes `right - k + 1` through `right`, exactly `k` elements. The one just before that start, `right - k`, has just left. `right - k + 1` is the first element still inside.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "python-sliding-window-1-vowels",
      prompt: predict,
      explanation: {
        id: "Window berukuran 3 pertama selesai saat `i` bernilai 2, jadi output pertama terjadi di sana. Setelah itu huruf yang keluar dikurangi sebelum dicetak. Teks 6 huruf punya 6 - 3 + 1 = 4 window.",
        en: "The first window of size 3 is complete when `i` is 2, so the first output happens there. From then on the leaving letter is subtracted before printing. A text of 6 letters has 6 - 3 + 1 = 4 windows.",
      },
      task: {
        type: "output",
        code: `text = "kelapa"
vowels = "aiueo"
count = 0
for i in range(len(text)):
    if text[i] in vowels:
        count += 1
    if i >= 3 and text[i - 3] in vowels:
        count -= 1
    if i >= 2:
        print(i - 2, count)`,
      },
    },
    {
      ...base,
      id: "python-sliding-window-1-wrong-leaver",
      prompt: predict,
      explanation: {
        id: "Kode ini punya bug: yang dikurangi `nums[right - k + 1]`, padahal seharusnya `nums[right - k]`. Pada `right` = 2, `total` = 6 + 6 - 2 = 10, lalu pada `right` = 3 menjadi 10 + 1 - 6 = 5. Jumlah window yang benar adalah 8 dan 7.",
        en: "This code has a bug: it subtracts `nums[right - k + 1]` but should subtract `nums[right - k]`. At `right` = 2, `total` = 6 + 6 - 2 = 10, and at `right` = 3 it becomes 10 + 1 - 6 = 5. The correct window sums are 8 and 7.",
      },
      task: {
        type: "output",
        code: `nums = [4, 2, 6, 1]
k = 2
total = nums[0] + nums[1]
print(total)
for right in range(k, len(nums)):
    total += nums[right] - nums[right - k + 1]
    print(total)`,
      },
    },
    {
      ...base,
      id: "python-sliding-window-1-max-sum",
      prompt: {
        id: "Tulis `max_sum(nums, k)` yang mengembalikan jumlah terbesar dari `k` elemen yang berurutan. `k` >= 1. Angka boleh negatif. Kalau `k` lebih besar dari panjang `nums`, kembalikan `None`. Solusimu harus O(n). Menghitung ulang setiap window akan melewati batas operasi pada input besar.",
        en: "Write `max_sum(nums, k)`, which returns the largest sum of `k` consecutive elements. `k` >= 1. Numbers may be negative. When `k` is larger than the length of `nums`, return `None`. Your solution must be O(n). Recomputing every window will exceed the operation limit on large input.",
      },
      starter: `def max_sum(nums, k):
    pass`,
      solution: `def max_sum(nums, k):
    if k > len(nums):
        return None
    total = 0
    for i in range(k):
        total += nums[i]
    best = total
    for right in range(k, len(nums)):
        total += nums[right] - nums[right - k]
        best = max(best, total)
    return best`,
      explanation: {
        id: "Hitung window pertama sekali, lalu perbarui dengan satu penambahan dan satu pengurangan. Mulai `best` dari window pertama, bukan 0, supaya list yang semuanya negatif tetap benar.",
        en: "Compute the first window once, then update it with one addition and one subtraction. Start `best` from the first window, not 0, so an all-negative list is still right.",
      },
      task: {
        type: "code",
        tests: [
          { call: "max_sum([2, 1, 5, 1, 3], 2)", expected: "6" },
          { call: "max_sum([4, 4, 4], 3)", expected: "12" },
          { call: "[max_sum([-5, -2, -9], 2), max_sum([7], 1)]", expected: "[-7, 7]", hidden: true },
          { call: "[max_sum([], 1), max_sum([1, 2], 3)]", expected: "[None, None]", hidden: true },
          { call: "max_sum([1] * 10000, 5000)", expected: "5000", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-sliding-window-1-count-windows",
      prompt: {
        id: "Tulis `count_above(nums, k, limit)` yang mengembalikan banyaknya window berukuran `k` (`k` >= 1) dengan jumlah lebih besar dari `limit`. Jumlah yang sama dengan `limit` tidak dihitung. Kalau tidak ada window berukuran `k`, hasilnya 0.",
        en: "Write `count_above(nums, k, limit)`, which returns how many windows of size `k` (`k` >= 1) have a sum greater than `limit`. A sum equal to `limit` does not count. When there is no window of size `k`, the result is 0.",
      },
      starter: `def count_above(nums, k, limit):
    return 0`,
      solution: `def count_above(nums, k, limit):
    total = 0
    count = 0
    for right in range(len(nums)):
        total += nums[right]
        if right >= k:
            total -= nums[right - k]
        if right >= k - 1 and total > limit:
            count += 1
    return count`,
      explanation: {
        id: "Satu loop cukup: tambah elemen kanan, buang elemen kiri setelah window penuh, lalu periksa hanya window yang sudah berukuran `k`. Memeriksa window yang belum penuh bisa membuat hitungannya salah.",
        en: "One loop is enough: add the right element, drop the left one once the window is full, then check only windows of size `k`. Checking windows that are not full yet can give a wrong count.",
      },
      task: {
        type: "code",
        tests: [
          { call: "count_above([1, 4, 2, 6], 2, 5)", expected: "2" },
          { call: "count_above([5, 5, 5], 1, 4)", expected: "3" },
          { call: "[count_above([], 2, 0), count_above([9], 2, 0)]", expected: "[0, 0]", hidden: true },
          { call: "count_above([9, 0, 0], 2, 5)", expected: "1", hidden: true },
          { call: "count_above([-3, -1, -2], 2, -4)", expected: "1", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-sliding-window-1-from-zero",
      prompt: {
        id: `Tulis semua output program, satu baris per \`print()\`.`,
        en: `Write everything the program prints, one line per \`print()\`.`,
      },
      ...varying(
        [5, 1, 3, 7],
        (int) => [int(1, 9), int(1, 9), int(1, 9), int(1, 9)],
        ([a, b, c, d]) => {
          const best = -Math.min(a + b, b + c, c + d);
          return {
            explanation: {
              id: `Jumlah ketiga window adalah -${a + b}, -${b + c}, dan -${c + d}, semuanya negatif. \`from_zero\` mulai dari 0, yang lebih besar dari semuanya, jadi tetap 0 padahal tidak ada window berjumlah 0. \`from_first\` mulai dari window pertama dan memberi jawaban yang benar, ${best}.`,
              en: `The three window sums are -${a + b}, -${b + c} and -${c + d}, all negative. \`from_zero\` starts at 0, which beats all of them, so it stays 0 although no window adds up to 0. \`from_first\` starts from the first window and gives the right answer, ${best}.`,
            },
            task: {
              type: "output",
              code: `nums = [-${a}, -${b}, -${c}, -${d}]
total = nums[0] + nums[1]
from_zero = 0
from_first = total
for right in range(2, len(nums)):
    total += nums[right] - nums[right - 2]
    from_zero = max(from_zero, total)
    from_first = max(from_first, total)
print(from_zero, from_first)`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "python-sliding-window-1-average",
      prompt: {
        id: `Rata-rata window terbesar berasal dari window dengan jumlah terbesar, jadi cukup membagi sekali di akhir. Tulis semua output program, satu baris per \`print()\`.`,
        en: `The largest window average comes from the window with the largest sum, so one division at the end is enough. Write everything the program prints, one line per \`print()\`.`,
      },
      ...varying(
        [1, 3, 5, 2, 8, 6],
        (int) => {
          const [c, d, e] = [int(1, 5), int(1, 5), int(6, 9)];
          // f is picked so that the best sum is never a multiple of 4.
          const f = 6 + ((((int(1, 3) - (c + d + e + 6)) % 4) + 4) % 4);
          return [int(1, 3), int(1, 3), c, d, e, f];
        },
        ([a, b, c, d, e, f]) => {
          const best = c + d + e + f;
          return {
            explanation: {
              id: `Window berukuran 4 punya jumlah ${a + b + c + d}, ${b + c + d + e}, lalu ${best}. Jadi \`best\` = ${best}. \`best // 4\` membulatkan ke bawah: ${Math.floor(best / 4)}, sedangkan \`best / 4\` menyimpan bagian desimalnya: ${best / 4}.`,
              en: `The windows of size 4 add up to ${a + b + c + d}, ${b + c + d + e} and then ${best}. So \`best\` = ${best}. \`best // 4\` rounds down: ${Math.floor(best / 4)}, while \`best / 4\` keeps the decimal part: ${best / 4}.`,
            },
            task: {
              type: "output",
              code: `nums = [${a}, ${b}, ${c}, ${d}, ${e}, ${f}]
total = nums[0] + nums[1] + nums[2] + nums[3]
best = total
for right in range(4, len(nums)):
    total += nums[right] - nums[right - 4]
    best = max(best, total)
print(best // 4)
print(best / 4)`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "python-sliding-window-1-circular",
      prompt: {
        id: `Di sini list dianggap melingkar: setelah elemen terakhir, window lanjut ke elemen pertama lewat \`right % 4\`. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.`,
        en: `Here the list is treated as a circle: after the last element the window goes on to the first one through \`right % 4\`. Fill in the variables right after the given line has run.`,
      },
      ...varying(
        [7, 1, 5, 9],
        (int) => [int(6, 7), int(1, 3), int(4, 5), int(8, 9)],
        ([a, b, c, d]) => {
          return {
            explanation: {
              id: `Saat \`right\` = 3, 4, 5, yang masuk adalah index 3, 0, 1 dan yang keluar index 0, 1, 2. Jumlahnya ${b + c + d}, ${c + d + a}, lalu ${d + a + b}. Yang terbesar, ${c + d + a}, berasal dari window yang menyambung dari akhir ke awal. Window biasa tidak pernah memeriksanya.`,
              en: `When \`right\` = 3, 4, 5, indexes 3, 0, 1 come in and indexes 0, 1, 2 go out. The sums are ${b + c + d}, ${c + d + a} and then ${d + a + b}. The largest, ${c + d + a}, comes from a window that wraps from the end to the start. A normal window never checks it.`,
            },
            task: {
              type: "trace",
              code: `nums = [${a}, ${b}, ${c}, ${d}]
total = nums[0] + nums[1] + nums[2]
best = total
for right in range(3, 6):
    total += nums[right % 4] - nums[right - 3]
    best = max(best, total)
print(best)`,
              checkpoints: [
                  { line: 6, visit: 1, variables: ["right", "total", "best"] },
                  { line: 6, visit: 2, variables: ["right", "total", "best"] },
                  { line: 6, visit: 3, variables: ["right", "total", "best"] },
                ],
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "python-sliding-window-1-product",
      prompt: {
        id: `Window ini menyimpan hasil kali, bukan jumlah. Tidak ada angka 0. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.`,
        en: `This window keeps a product instead of a sum. There is no 0 in the numbers. Fill in the variables right after the given line has run.`,
      },
      ...varying(
        [3, 2, 7, 4, 3],
        (int) => [int(2, 5), int(2, 5), int(6, 7), int(2, 5), int(2, 5)],
        ([a, b, c, d, e]) => {
          return {
            explanation: {
              id: `Elemen yang masuk dikalikan, elemen yang keluar dibagi. Hasil kali window berturut-turut adalah ${a * b}, ${b * c}, ${c * d}, dan ${d * e}. \`best\` menyimpan yang terbesar. Mengurangi elemen yang keluar akan salah, karena ia masuk dengan perkalian, jadi harus dibatalkan dengan pembagian.`,
              en: `The entering element is multiplied in and the leaving one is divided out. The products of the windows are ${a * b}, ${b * c}, ${c * d} and ${d * e}. \`best\` keeps the largest. Subtracting the leaving element would be wrong, because it came in by multiplication, so it must be undone by division.`,
            },
            task: {
              type: "trace",
              code: `nums = [${a}, ${b}, ${c}, ${d}, ${e}]
product = nums[0] * nums[1]
best = product
for right in range(2, len(nums)):
    product = product * nums[right] // nums[right - 2]
    best = max(best, product)
print(best)`,
              checkpoints: [
                  { line: 6, visit: 1, variables: ["product", "best"] },
                  { line: 6, visit: 2, variables: ["product", "best"] },
                  { line: 6, visit: 3, variables: ["product", "best"] },
                ],
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "python-sliding-window-1-how-many",
      prompt: {
        id: `Sebuah list punya 12 elemen. Berapa banyak window yang ada untuk tiap ukuran?`,
        en: `A list has 12 elements. How many windows are there for each size?`,
      },
      choices: [
        {
          prompt: { id: `Ukuran window 5`, en: `Window size 5` },
          options: [
            { id: `7`, en: `7` },
            { id: `8`, en: `8` },
            { id: `2`, en: `2` },
          ],
        },
        {
          prompt: { id: `Ukuran window 12`, en: `Window size 12` },
          options: [
            { id: `1`, en: `1` },
            { id: `0`, en: `0` },
            { id: `12`, en: `12` },
          ],
        },
        {
          prompt: { id: `Ukuran window 13`, en: `Window size 13` },
          options: [
            { id: `1`, en: `1` },
            { id: `-1`, en: `-1` },
            { id: `0`, en: `0` },
          ],
        },
      ],
      explanation: {
        id: `Window pertama mulai di index 0 dan yang terakhir di index 12 - k, jadi ada 12 - k + 1 window: 8 untuk ukuran 5 dan 1 untuk ukuran 12. Untuk ukuran 13 tidak ada window sama sekali. Kesalahan umum adalah lupa menambah 1.`,
        en: `The first window starts at index 0 and the last one at index 12 - k, so there are 12 - k + 1 windows: 8 for size 5 and 1 for size 12. For size 13 there is no window at all. A common mistake is to forget the 1.`,
      },
      task: { type: "choice", answers: [1, 0, 2] },
    },
    {
      ...base,
      id: "python-sliding-window-1-update-rule",
      prompt: {
        id: `Window berukuran k digeser satu langkah, sehingga \`nums[right]\` masuk.`,
        en: `A window of size k slides one step, so \`nums[right]\` comes in.`,
      },
      choices: [
        {
          prompt: { id: `Jumlah window menjadi lebih besar tepat saat`, en: `The window sum gets larger exactly when` },
          options: [
            { id: `\`nums[right] > 0\``, en: `\`nums[right] > 0\`` },
            { id: `\`nums[right] > nums[right - k]\``, en: `\`nums[right] > nums[right - k]\`` },
            { id: `\`nums[right] > nums[right - 1]\``, en: `\`nums[right] > nums[right - 1]\`` },
          ],
        },
        {
          prompt: { id: `Nilai yang tidak selalu bisa diperbarui hanya dari elemen masuk, elemen keluar, dan nilai lama`, en: `The value that cannot always be updated from just the entering element, the leaving element and the old value` },
          options: [
            { id: `Jumlah elemen`, en: `The sum of the elements` },
            { id: `Banyak angka genap`, en: `The number of even numbers` },
            { id: `Elemen terbesar`, en: `The largest element` },
          ],
        },
      ],
      explanation: {
        id: `Jumlah berubah sebesar elemen masuk dikurangi elemen keluar, jadi naik hanya kalau yang masuk lebih besar dari yang keluar. Banyak angka genap juga mudah diperbarui. Elemen terbesar tidak: kalau yang keluar adalah yang terbesar, nilai lama tidak memberi tahu siapa yang terbesar berikutnya.`,
        en: `The sum changes by the entering element minus the leaving one, so it rises only when the one coming in is larger than the one going out. A count of even numbers is also easy to update. The largest element is not: when the leaving one was the largest, the old value does not say which is largest next.`,
      },
      task: { type: "choice", answers: [1, 2] },
    },
    {
      ...base,
      id: "python-sliding-window-1-recompute-cost",
      prompt: {
        id: `Program ini menjumlahkan ulang setiap window dari awal, dengan ukuran window setengah dari n. Hitung hanya pemanggilan \`print()\` saat \`work(n)\` dipanggil sekali. Berapa jumlahnya untuk n di bawah, apa rumusnya, dan bagaimana pertumbuhannya?`,
        en: `This program adds up every window from scratch, with a window size of half of n. Count only the \`print()\` calls when \`work(n)\` is called once. How many are there for the n below, what is the formula, and how does it grow?`,
      },
      ...varying(
        [12],
        (int) => [int(7, 32)],
        ([n]) => {
          const k = Math.floor(n / 2);
          return {
            explanation: {
              id: `Untuk n = ${n}, \`k\` = ${k}. Ada n - k + 1 = ${n - k + 1} window dan tiap window dibaca \`k\` kali, jadi totalnya ${(n - k + 1) * k}. Keduanya tumbuh sekitar n / 2, sehingga hasil kalinya quadratic. Window yang digeser hanya butuh O(n).`,
              en: `For n = ${n}, \`k\` = ${k}. There are n - k + 1 = ${n - k + 1} windows and each is read \`k\` times, so the total is ${(n - k + 1) * k}. Both grow about like n / 2, so their product is quadratic. A sliding window needs only O(n).`,
            },
            task: {
              type: "complexity",
              code: `def work(n):
    k = n // 2
    for start in range(n - k + 1):
        total = 0
        for i in range(start, start + k):
            print(i)
            total += i`,
              call: "work(n)",
              n,
              formula: "(n-floor(n/2)+1)*floor(n/2)",
              growth: "quadratic",
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "python-sliding-window-1-lowest-start",
      prompt: {
        id: `Tulis \`lowest_start(nums, k)\` yang mengembalikan index awal window berukuran \`k\` (\`k\` >= 1) dengan jumlah terkecil. Kalau ada beberapa yang sama kecil, pilih yang paling kiri. Kalau \`k\` lebih besar dari panjang \`nums\`, kembalikan -1. Angka boleh negatif. Waktunya harus O(n): ada test dengan 10000 angka.`,
        en: `Write \`lowest_start(nums, k)\`, which returns the start index of the window of size \`k\` (\`k\` >= 1) with the smallest sum. When several are equally small, take the leftmost one. When \`k\` is larger than the length of \`nums\`, return -1. Numbers may be negative. It must run in O(n): one test has 10000 numbers.`,
      },
      starter: `def lowest_start(nums, k):
    return 0`,
      solution: `def lowest_start(nums, k):
    if k > len(nums):
        return -1
    total = 0
    for i in range(k):
        total += nums[i]
    best = total
    start = 0
    for right in range(k, len(nums)):
        total += nums[right] - nums[right - k]
        if total < best:
            best = total
            start = right - k + 1
    return start`,
      explanation: {
        id: `Simpan dua hal: jumlah terkecil dan index awalnya, \`right - k + 1\`. Pakai \`<\`, bukan \`<=\`, supaya window paling kiri menang saat sama. Jumlah terkecil mulai dari window pertama, bukan 0.`,
        en: `Keep two things: the smallest sum and its start index, \`right - k + 1\`. Use \`<\`, not \`<=\`, so the leftmost window wins a tie. The smallest sum starts from the first window, not from 0.`,
      },
      task: {
        type: "code",
        tests: [
          { call: "lowest_start([5, 2, 1, 6, 3], 2)", expected: "1" },
          { call: "lowest_start([4, 9, 8, 1, 1, 1], 3)", expected: "3" },
          { call: "lowest_start([3, 1, 3, 1], 2)", expected: "0", hidden: true },
          { call: "lowest_start([-1, -2, -8, 4], 2)", expected: "1", hidden: true },
          { call: "lowest_start([7], 1)", expected: "0", hidden: true },
          { call: "lowest_start([1, 2], 3)", expected: "-1", hidden: true },
          { call: "lowest_start([], 1)", expected: "-1", hidden: true },
          { call: "lowest_start([1] * 10000, 5000)", expected: "0", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-sliding-window-1-window-sums",
      prompt: {
        id: `\`window_sums(nums, k)\` harus mengembalikan list berisi jumlah setiap window berukuran \`k\` (\`k\` >= 1), dari kiri ke kanan. Kalau \`k\` lebih besar dari panjang \`nums\`, hasilnya kosong. Ada satu hasil yang hilang. Perbaiki.`,
        en: `\`window_sums(nums, k)\` must return a list with the sum of every window of size \`k\` (\`k\` >= 1), from left to right. When \`k\` is larger than the length of \`nums\`, the result is empty. One result is missing. Fix it.`,
      },
      starter: `def window_sums(nums, k):
    if k > len(nums):
        return []
    total = 0
    for i in range(k):
        total += nums[i]
    result = []
    for right in range(k, len(nums)):
        total += nums[right] - nums[right - k]
        result.append(total)
    return result`,
      solution: `def window_sums(nums, k):
    if k > len(nums):
        return []
    total = 0
    for i in range(k):
        total += nums[i]
    result = [total]
    for right in range(k, len(nums)):
        total += nums[right] - nums[right - k]
        result.append(total)
    return result`,
      explanation: {
        id: `Loop geser hanya menghasilkan window kedua dan seterusnya. Window pertama dihitung oleh loop sebelumnya, jadi jumlahnya harus disimpan sekali sebelum geser. Hasil yang benar punya \`n - k + 1\` elemen, sedangkan kode yang salah hanya \`n - k\`.`,
        en: `The sliding loop only produces the second window onward. The first window is added up by the loop before it, so its sum must be saved once before sliding. The right result has \`n - k + 1\` elements, while the broken code has only \`n - k\`.`,
      },
      task: {
        type: "code",
        tests: [
          { call: "window_sums([2, 4, 1, 5], 2)", expected: "[6, 5, 6]" },
          { call: "window_sums([3, 3, 3], 3)", expected: "[9]" },
          { call: "window_sums([7, -2], 1)", expected: "[7, -2]", hidden: true },
          { call: "window_sums([1, 2], 3)", expected: "[]", hidden: true },
          { call: "window_sums([], 1)", expected: "[]", hidden: true },
          { call: "window_sums([1, 2, 3, 4, 5], 4)", expected: "[10, 14]", hidden: true },
        ],
      },
    },
  ],
};
