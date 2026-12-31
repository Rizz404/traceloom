import type { LevelContent, Question } from "../types";

const base = { version: 1, level: "greedy-1" };
const predict = {
  id: "Tulis semua output program, satu baris per print().",
  en: "Write everything the program prints, one line per print().",
};

const questions: Question[] = [
  {
    ...base,
    id: "python-greedy-1-coins",
    prompt: predict,
    explanation: {
      id: "Greedy mengambil koin terbesar sebanyak mungkin, lalu pindah ke koin berikutnya. 89 = 3x25 + 1x10 + 0x5 + 4x1. Koin 5 tetap dicetak dengan jumlah 0, karena sisa 4 lebih kecil dari 5.",
      en: "Greedy takes as many of the largest coin as it can, then moves to the next coin. 89 = 3x25 + 1x10 + 0x5 + 4x1. The coin 5 is still printed with a count of 0, because the 4 left is smaller than 5.",
    },
    task: {
      type: "output",
      code: `rest = 89
for coin in [25, 10, 5, 1]:
    count = rest // coin
    print(coin, count)
    rest -= count * coin`,
    },
  },
  {
    ...base,
    id: "python-greedy-1-counterexample",
    prompt: {
      id: "Koin yang tersedia bernilai 6, 5, dan 1, masing-masing tanpa batas. Untuk jumlah 10, greedy selalu mengambil koin terbesar yang masih muat. Berapa koin yang dipakai greedy, dan berapa koin paling sedikit yang mungkin?",
      en: "The coins are worth 6, 5 and 1, each without limit. For the amount 10, greedy always takes the largest coin that still fits. How many coins does greedy use, and what is the fewest possible?",
    },
    choices: [
      {
        prompt: { id: "Greedy dan paling sedikit", en: "Greedy and fewest" },
        options: [
          { id: "Greedy 2, paling sedikit 2", en: "Greedy 2, fewest 2" },
          { id: "Greedy 5, paling sedikit 5", en: "Greedy 5, fewest 5" },
          { id: "Greedy 5, paling sedikit 2", en: "Greedy 5, fewest 2" },
          { id: "Greedy 10, paling sedikit 2", en: "Greedy 10, fewest 2" },
        ],
      },
    ],
    explanation: {
      id: "Greedy mengambil 6, lalu 1 sebanyak empat kali, jadi 5 koin. Padahal 5 + 5 hanya 2 koin. Pilihan yang terbaik saat ini tidak selalu menghasilkan jawaban terbaik secara keseluruhan.",
      en: "Greedy takes 6, then 1 four times, so 5 coins. But 5 + 5 is only 2 coins. The best choice right now does not always lead to the best answer overall.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "python-greedy-1-cheapest",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "Setelah `sort()`, harga menjadi 2, 4, 6, 9. Tiga barang pertama menghabiskan 12, menyisakan 1. Barang berharga 9 tidak muat, dan `break` menghentikan loop.",
      en: "After `sort()`, the prices are 2, 4, 6, 9. The first three items cost 12 and leave 1. The item priced 9 does not fit, and `break` ends the loop.",
    },
    task: {
      type: "trace",
      code: `prices = [6, 2, 9, 4]
prices.sort()
money = 13
bought = 0
for price in prices:
    if price > money:
        break
    money -= price
    bought += 1
print(bought)`,
      checkpoints: [
        { line: 9, visit: 1, variables: ["price", "money", "bought"] },
        { line: 9, visit: 3, variables: ["price", "money", "bought"] },
      ],
    },
  },
  {
    ...base,
    id: "python-greedy-1-ratio-fails",
    prompt: predict,
    explanation: {
      id: "Setiap barang adalah (nama, berat, nilai). Barang A punya nilai per berat tertinggi, jadi diambil dulu. Sisa kapasitas 3 tidak cukup untuk B atau C. Total 42, padahal B + C bernilai 50, sehingga greedy gagal saat barang harus diambil utuh.",
      en: "Every item is (name, weight, value). Item A has the highest value per weight, so it is taken first. The remaining capacity 3 is too small for B or C. The total is 42, while B + C are worth 50, so greedy fails when items must be taken whole.",
    },
    task: {
      type: "output",
      code: `items = [("B", 5, 25), ("A", 7, 42), ("C", 5, 25)]
items.sort(key=lambda item: item[2] / item[1], reverse=True)
room = 10
total = 0
for name, weight, value in items:
    if weight > room:
        continue
    print(name)
    room -= weight
    total += value
print(total, room)`,
    },
  },
  {
    ...base,
    id: "python-greedy-1-coin-cost",
    prompt: {
      id: "work(n) membayar jumlah n dengan koin 4 dan 1, koin terbesar dulu. Hitung hanya pemanggilan print(), yaitu satu per koin. Berapa jumlahnya untuk n = 15, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "work(n) pays the amount n with coins 4 and 1, largest coin first. Count only the print() calls, one per coin. How many are there for n = 15, what is the formula, and how does it grow?",
    },
    explanation: {
      id: "Ada floor(n / 4) koin 4 dan n - 4 x floor(n / 4) koin 1. Jumlahnya n - 3 x floor(n / 4). Nilainya naik turun, tetapi secara keseluruhan tumbuh linear, kira-kira n / 4.",
      en: "There are floor(n / 4) coins of 4 and n - 4 x floor(n / 4) coins of 1. The total is n - 3 x floor(n / 4). The value goes up and down, but overall it grows linearly, about n / 4.",
    },
    task: {
      type: "complexity",
      code: `def work(n):
    rest = n
    for coin in [4, 1]:
        while rest >= coin:
            print("coin", coin)
            rest -= coin`,
      call: "work(n)",
      n: 15,
      formula: "n-3*floor(n/4)",
      growth: "linear",
    },
  },
  {
    ...base,
    id: "python-greedy-1-fill-bag",
    prompt: {
      id: "Sebuah tas memuat capacity kg. Setiap elemen goods adalah [harga_per_kg, kg], dengan angka bulat tidak negatif. Kamu boleh mengambil sebagian dari sebuah barang, dalam kg bulat. Tulis best_value(goods, capacity) yang mengembalikan nilai total terbesar yang bisa dibawa. Tas boleh tidak penuh.",
      en: "A bag holds capacity kg. Every element of goods is [price_per_kg, kg], with whole numbers that are not negative. You may take part of an item, in whole kg. Write best_value(goods, capacity), which returns the largest total value you can carry. The bag does not have to be full.",
    },
    starter: `def best_value(goods, capacity):
    pass`,
    solution: `def best_value(goods, capacity):
    room = capacity
    total = 0
    for price, kg in sorted(goods, reverse=True):
        take = min(kg, room)
        total += take * price
        room -= take
    return total`,
    explanation: {
      id: "Ambil harga per kg tertinggi lebih dulu. Karena barang boleh dipecah, menukar 1 kg murah dengan 1 kg mahal tidak pernah merugikan, jadi greedy di sini benar. `sorted(goods, reverse=True)` mengurutkan menurut elemen pertama, yaitu harga per kg.",
      en: "Take the highest price per kg first. Because items can be split, swapping 1 kg of a cheap one for 1 kg of an expensive one never hurts, so greedy is correct here. `sorted(goods, reverse=True)` sorts by the first element, which is the price per kg.",
    },
    task: {
      type: "code",
      tests: [
        { call: "best_value([[2, 5], [8, 3], [4, 4]], 6)", expected: "36" },
        { call: "best_value([[3, 2]], 10)", expected: "6" },
        { call: "best_value([], 5)", expected: "0", hidden: true },
        { call: "best_value([[9, 4]], 0)", expected: "0", hidden: true },
        { call: "best_value([[5, 2], [5, 2], [1, 9]], 5)", expected: "21", hidden: true },
        { call: "best_value([[1, 1], [10, 0], [6, 8]], 3)", expected: "18", hidden: true },
      ],
    },
  },
];

export const greedy1: LevelContent = {
  lesson: {
    level: "greedy-1",
    sections: [
      {
        title: { id: "Pilih yang terbaik sekarang", en: "Take the best for now" },
        body: {
          id: "Bayangkan kasir yang menyiapkan uang kembalian. Ia mengambil pecahan terbesar yang masih muat, lalu mengulanginya untuk sisanya. Ia tidak pernah kembali mengubah pilihan.\n\nItulah greedy. Di setiap langkah, algoritma mengambil pilihan yang terlihat paling baik saat ini, memperbarui sisa masalah, lalu lanjut.\n\nCirinya sederhana dan cepat. Biasanya data diurutkan dulu, lalu dilewati sekali. Totalnya O(n log n) karena pengurutan.",
          en: "Picture a cashier preparing change. They take the largest note or coin that still fits, then repeat for the rest. They never go back to change a choice.\n\nThat is greedy. At every step the algorithm takes the choice that looks best right now, updates what is left of the problem, and moves on.\n\nIt is simple and fast. Usually you sort the data first and then pass over it once. The total is O(n log n) because of the sorting.",
        },
      },
      {
        title: { id: "Contoh trace: kembalian", en: "Worked trace: change" },
        body: {
          id: "Program membayar 38 dengan koin 20, 10, 5, dan 1.\n\nKoin 20 muat sekali, sisa 18. Koin 10 muat sekali, sisa 8. Koin 5 muat sekali, sisa 3. Koin 1 dipakai tiga kali, sisa 0.\n\nBaris 7 mencetak koin satu per satu, lalu baris 8 mencetak `6` sebagai jumlah koin.",
          en: "The program pays 38 with coins 20, 10, 5 and 1.\n\nThe 20 fits once, leaving 18. The 10 fits once, leaving 8. The 5 fits once, leaving 3. The 1 is used three times, leaving 0.\n\nLine 7 prints the coins one by one, then line 8 prints `6` as the number of coins.",
        },
        code: `rest = 38
used = 0
for coin in [20, 10, 5, 1]:
    while rest >= coin:
        rest -= coin
        used += 1
        print(coin)
print(used)`,
      },
      {
        title: { id: "Greedy tidak selalu benar", en: "Greedy is not always right" },
        body: {
          id: "Ganti koinnya menjadi 4, 3, dan 1, lalu bayar 6. Greedy mengambil 4, 1, 1. Jawaban terbaik adalah 3, 3. Satu contoh seperti ini sudah cukup untuk membuktikan sebuah aturan greedy salah.\n\nSebaliknya, mencoba beberapa contoh yang berhasil tidak membuktikan aturan itu benar. Kamu butuh alasan yang berlaku untuk semua input, biasanya dengan menunjukkan bahwa pilihan greedy bisa ditukar ke dalam jawaban optimal tanpa merugikan.\n\nBarang yang boleh dipecah cocok untuk greedy. Barang yang harus utuh sering tidak cocok, karena sisa ruang bisa terbuang.",
          en: "Change the coins to 4, 3 and 1, then pay 6. Greedy takes 4, 1, 1. The best answer is 3, 3. One example like this is enough to prove a greedy rule wrong.\n\nIn contrast, a few examples that work do not prove a rule right. You need a reason that holds for every input, usually by showing that the greedy choice can be swapped into an optimal answer without making it worse.\n\nItems that can be split suit greedy. Items that must stay whole often do not, because room can be left over.",
        },
      },
      {
        title: { id: "Ringkasan", en: "Summary" },
        body: {
          id: "Tanyakan tiga hal sebelum memakai greedy. Apa yang dipilih di setiap langkah? Berdasarkan urutan apa? Kenapa pilihan itu tidak pernah merusak jawaban akhir? Coba cari contoh yang mematahkan aturanmu, terutama input kecil dengan nilai yang hampir sama. Kalau tidak bisa menjawab pertanyaan ketiga, mungkin kamu perlu cara lain yang memeriksa lebih banyak kemungkinan.\n\nContoh lain adalah membeli barang sebanyak mungkin dengan uang terbatas. Setiap barang dihitung satu, jadi yang termurah diambil lebih dulu. Begitu barang termurah berikutnya tidak muat, semua barang yang lebih mahal juga tidak muat, sehingga kamu boleh berhenti dengan `break`.\n\nUntuk urutan, `sorted(data)` membuat list baru, sedangkan `data.sort()` mengubah list aslinya. Argumen `key` menentukan nilai yang dibandingkan.",
          en: "Ask three things before you use greedy. What do you pick at each step? By which order? Why does that pick never ruin the final answer? Try to find an example that breaks your rule, especially small inputs with values that are close together. If you cannot answer the third question, you may need another method that checks more possibilities.\n\nAnother example is buying as many items as possible with limited money. Every item counts as one, so the cheapest goes first. Once the next cheapest item does not fit, no more expensive item fits either, so you may stop with `break`.\n\nFor the order, `sorted(data)` builds a new list, while `data.sort()` changes the original list. The `key` argument decides which value is compared.",
        },
      },
    ],
  },
  questions,
};
