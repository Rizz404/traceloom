import type { LevelContent } from "../types";

const base = { version: 1, level: "space-complexity-2" };
const predict = {
  id: "Tulis semua output program.",
  en: "Write everything the program prints.",
};
const growth = [
  { id: "Konstan", en: "Constant" },
  { id: "Linear", en: "Linear" },
  { id: "Kuadratik", en: "Quadratic" },
];
const numbers = (...texts: string[]) => texts.map((text) => ({ id: text, en: text }));

export const spaceComplexity2: LevelContent = {
  lesson: {
    level: "space-complexity-2",
    sections: [
      {
        title: { id: "Panggilan yang menunggu", en: "Calls that wait" },
        body: {
          id: "Bayangkan tumpukan piring. Setiap kali function dipanggil, satu piring ditaruh di atas. Saat function selesai, piring teratas diambil. Piring itu disebut frame.\n\nFrame menyimpan parameter, variabel lokal, dan tempat untuk kembali. Kalau `outer` memanggil `inner`, frame `outer` belum hilang. Ia menunggu di bawah. Jadi frame juga memakai memori, walaupun kamu tidak membuat list apa pun.",
          en: "Imagine a stack of plates. Every time a function is called, one plate goes on top. When the function finishes, the top plate is taken away. That plate is called a frame.\n\nA frame holds the parameters, the local variables and the place to return to. When `outer` calls `inner`, the frame of `outer` does not disappear. It waits underneath. So frames use memory too, even if you never create a list.",
        },
      },
      {
        title: { id: "Bersarang atau berurutan", en: "Nested or in sequence" },
        body: {
          id: "Di program ini baris 8 memanggil `first`. Frame `first` ditaruh, lalu baris 5 memanggil `second`. Sekarang ada dua frame function. Setelah `second` selesai, framenya dibuang.\n\nBaris 6 memanggil `second` lagi. Frame baru dipakai, dan tumpukannya kembali setinggi dua, bukan tiga. Panggilan berurutan memakai ulang tempat yang sama.\n\nJadi yang dihitung adalah tumpukan tertinggi, bukan banyaknya panggilan. Loop yang memanggil function `n` kali secara bergantian tetap memakai memori frame yang konstan.",
          en: "In this program line 8 calls `first`. The frame of `first` goes on the stack, then line 5 calls `second`. Now there are two function frames. After `second` finishes, its frame is removed.\n\nLine 6 calls `second` again. A new frame is used, and the stack is two high again, not three. Calls in sequence reuse the same space.\n\nSo what counts is the highest stack, not the number of calls. A loop that calls a function `n` times, one after another, still uses constant frame memory.",
        },
        code: `def second():
    print("second")

def first():
    second()
    second()

first()`,
      },
      {
        title: { id: "Function yang memanggil dirinya", en: "A function that calls itself" },
        body: {
          id: "Function boleh memanggil dirinya sendiri. Ini disebut rekursi, dan kamu akan mempelajarinya lebih dalam nanti. Sekarang cukup lihat tumpukannya.\n\n`dive(3)` memanggil `dive(2)`, lalu `dive(1)`, lalu `dive(0)`. Saat `dive(0)` berjalan, tiga panggilan lain masih menunggu, jadi ada 4 frame. Kondisi di baris 2 menghentikan rantai itu.\n\nSetelah `dive(0)` selesai, yang lain melanjutkan baris 4 satu per satu. Karena itu outputnya 1, 2, 3. Untuk input `n` ada `n + 1` frame, sehingga memorinya linear. Python membatasi kedalaman ini, biasanya sekitar 1000 frame. Lewat dari batas itu muncul `RecursionError`.",
          en: "A function may call itself. This is called recursion, and you will study it in depth later. For now just watch the stack.\n\n`dive(3)` calls `dive(2)`, then `dive(1)`, then `dive(0)`. While `dive(0)` runs, three other calls are still waiting, so there are 4 frames. The condition on line 2 stops the chain.\n\nAfter `dive(0)` finishes, the others continue on line 4 one by one. That is why the output is 1, 2, 3. For input `n` there are `n + 1` frames, so the memory is linear. Python limits this depth, usually to about 1000 frames. Going past the limit raises `RecursionError`.",
        },
        code: `def dive(n):
    if n > 0:
        dive(n - 1)
        print(n)

dive(3)`,
      },
      {
        title: { id: "Menukar memori dengan waktu", en: "Trading memory for time" },
        body: {
          id: "Kadang memori tambahan menghemat pekerjaan. Misalnya kamu sering butuh jumlah 1 sampai `k`. Tanpa catatan, setiap pertanyaan dihitung ulang dengan loop sepanjang `k`.\n\nDengan tabel `totals`, kamu menghitung sekali: setiap elemen adalah elemen sebelumnya ditambah satu angka. Sesudahnya, jawaban tinggal dibaca. Program ini membaca `totals[4]` dan mencetak 10.\n\nHarganya memori linear. Pertukaran ini layak kalau pertanyaannya banyak. Kalau kamu hanya bertanya sekali, satu variabel untuk jumlahnya lebih hemat.",
          en: "Sometimes extra memory saves work. Say you often need the sum from 1 to `k`. Without notes, every question is computed again with a loop of length `k`.\n\nWith the table `totals`, you compute once: every element is the one before plus one number. After that you just read the answer. This program reads `totals[4]` and prints 10.\n\nThe price is linear memory. The trade is worth it when there are many questions. If you ask only once, a single variable for the sum is cheaper.",
        },
        code: `totals = [0]
for i in range(1, 6):
    totals.append(totals[i - 1] + i)
print(totals[4])
print(totals[5])`,
      },
      {
        title: { id: "Checklist", en: "Checklist" },
        body: {
          id: "Untuk menghitung memori, tanyakan dua hal. Data apa yang tetap hidup, dan berapa frame yang menunggu bersamaan.\n\nJangan menghitung panggilan berurutan sebagai tumpukan. Jangan lupa bahwa rekursi memakai memori walaupun tidak ada list. Sebelum menyimpan hasil, pastikan hasil itu memang akan dipakai lagi.",
          en: "To work out memory, ask two things. Which data stays alive, and how many frames wait at the same time.\n\nDo not count calls in sequence as a stack. Remember that recursion uses memory even without a list. Before you save results, make sure they will really be used again.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "python-space-complexity-2-open-calls",
      prompt: {
        id: "running menghitung function yang sedang berjalan atau menunggu. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "running counts the functions that are running or waiting. Fill in the variables right after the given line has run.",
      },
      explanation: {
        id: "Saat inner berjalan, outer masih menunggu, jadi ada 2 frame. Panggilan inner kedua baru dimulai setelah yang pertama selesai. Karena itu peak tetap 2, bukan 3.",
        en: "While inner runs, outer is still waiting, so there are 2 frames. The second call of inner starts only after the first one has finished. So peak stays 2, not 3.",
      },
      task: {
        type: "trace",
        code: `running = 0
peak = 0
def inner():
    global running, peak
    running += 1
    peak = max(peak, running)
    running -= 1
def outer():
    global running
    running += 1
    inner()
    inner()
    running -= 1
outer()
print(running, peak)`,
        checkpoints: [
          { line: 6, visit: 1, variables: ["running", "peak"] },
          { line: 7, visit: 2, variables: ["running", "peak"] },
          { line: 13, visit: 1, variables: ["running", "peak"] },
        ],
      },
    },
    {
      ...base,
      id: "python-space-complexity-2-down-up",
      prompt: predict,
      explanation: {
        id: "Setiap panggilan mencetak down, lalu menunggu panggilan berikutnya selesai. Panggilan terdalam selesai lebih dulu, jadi urutan up terbalik: 4, 3, 2. Kesalahan yang sering terjadi adalah mengira up 2 langsung dicetak setelah down 2.",
        en: "Each call prints down and then waits for the next call to finish. The deepest call finishes first, so the up lines come in reverse: 4, 3, 2. A common mistake is to think up 2 is printed right after down 2.",
      },
      task: {
        type: "output",
        code: `def dive(level):
    print("down", level)
    if level < 4:
        dive(level + 1)
    print("up", level)

dive(2)`,
      },
    },
    {
      ...base,
      id: "python-space-complexity-2-nested-or-sequence",
      prompt: {
        id: "Hitung frame function saja, tanpa frame program utama. Berapa frame terbanyak yang ada pada saat yang sama?",
        en: "Count only function frames, not the frame of the main program. What is the largest number of frames that exist at the same time?",
      },
      code: `def a():
    pass

def b():
    a()

def c():
    b()

def d():
    c()

def run_nested():
    d()

def run_sequence():
    a()
    a()
    a()
    a()
    a()`,
      choices: [
        { prompt: { id: "Saat run_nested() dipanggil", en: "When run_nested() is called" }, options: numbers("1", "4", "5") },
        { prompt: { id: "Saat run_sequence() dipanggil", en: "When run_sequence() is called" }, options: numbers("2", "5", "6") },
      ],
      explanation: {
        id: "Pada run_nested, frame run_nested, d, c, b, dan a ada bersamaan, jadi 5. Pada run_sequence, setiap a selesai sebelum a berikutnya dimulai, jadi paling banyak 2. Banyaknya panggilan tidak sama dengan kedalaman.",
        en: "In run_nested, the frames of run_nested, d, c, b and a exist together, so 5. In run_sequence, each a finishes before the next one starts, so there are at most 2. The number of calls is not the same as the depth.",
      },
      task: { type: "choice", answers: [2, 0] },
    },
    {
      ...base,
      id: "python-space-complexity-2-reuse-totals",
      prompt: predict,
      explanation: {
        id: "Tanpa tabel, pekerjaannya 1 + 2 + 3 + 4 + 5 = 15 penjumlahan. Dengan tabel, setiap total dibuat dari total sebelumnya, jadi hanya 5 penjumlahan untuk total. Harganya adalah list berisi 6 angka, termasuk angka 0 di awal.",
        en: "Without a table the work is 1 + 2 + 3 + 4 + 5 = 15 additions. With a table each total is built from the one before, so only 5 additions for the totals. The price is a list of 6 numbers, including the 0 at the start.",
      },
      task: {
        type: "output",
        code: `work = 0
for k in range(1, 6):
    total = 0
    for i in range(1, k + 1):
        total += i
        work += 1
print(work)
totals = [0]
for i in range(1, 6):
    totals.append(totals[i - 1] + i)
print(len(totals) - 1, len(totals))`,
      },
    },
    {
      ...base,
      id: "python-space-complexity-2-depth",
      prompt: {
        id: "Memori tambahan di sini adalah frame function yang ada pada saat yang sama. n adalah bilangan bulat positif yang masih di bawah batas rekursi.",
        en: "Extra memory here means the function frames that exist at the same time. n is a positive whole number below the recursion limit.",
      },
      code: `def count_down(n):
    if n > 0:
        count_down(n - 1)

def count_loop(n):
    for i in range(n, 0, -1):
        pass`,
      choices: [
        { prompt: { id: "Memori tambahan count_down(n)", en: "Extra memory of count_down(n)" }, options: growth },
        { prompt: { id: "Memori tambahan count_loop(n)", en: "Extra memory of count_loop(n)" }, options: growth },
      ],
      explanation: {
        id: "count_down(n) memanggil dirinya sampai 0, sehingga n + 1 frame menunggu bersamaan. count_loop(n) hanya memakai satu frame dengan variabel yang sama. Keduanya berulang sekitar n kali, tetapi memorinya berbeda.",
        en: "count_down(n) calls itself down to 0, so n + 1 frames wait at the same time. count_loop(n) uses a single frame with the same variables. Both repeat about n times, but their memory differs.",
      },
      task: { type: "choice", answers: [1, 0] },
    },
    {
      ...base,
      id: "python-space-complexity-2-build-totals",
      prompt: {
        id: "Tulis build_totals(n) untuk bilangan bulat n ≥ 0. Kembalikan list sepanjang n + 1, dengan elemen ke-i (mulai dari 0) berisi 0 + 1 + ... + i. Contoh: build_totals(3) menghasilkan [0, 1, 3, 6]. Buat setiap elemen dari elemen sebelumnya, karena n bisa sebesar 1000.",
        en: "Write build_totals(n) for a whole number n ≥ 0. Return a list of length n + 1 where element i (starting at 0) is 0 + 1 + ... + i. Example: build_totals(3) gives [0, 1, 3, 6]. Build each element from the one before, because n can be as large as 1000.",
      },
      starter: `def build_totals(n):
    pass`,
      solution: `def build_totals(n):
    totals = [0]
    for i in range(1, n + 1):
        totals.append(totals[i - 1] + i)
    return totals`,
      explanation: {
        id: "Elemen sebelumnya sudah menyimpan jumlah sampai i - 1, jadi cukup tambahkan i. List itu memakai memori linear, tetapi setelah jadi, setiap total bisa dibaca tanpa menghitung ulang.",
        en: "The element before already holds the sum up to i - 1, so you only add i. The list uses linear memory, but once it exists every total can be read without computing it again.",
      },
      task: {
        type: "code",
        tests: [
          { call: "build_totals(3)", expected: "[0, 1, 3, 6]" },
          { call: "build_totals(6)", expected: "[0, 1, 3, 6, 10, 15, 21]" },
          { call: "build_totals(0)", expected: "[0]", hidden: true },
          { call: "build_totals(1)", expected: "[0, 1]", hidden: true },
          { call: "build_totals(1000)[1000]", expected: "500500", hidden: true },
        ],
      },
    },
  ],
};
