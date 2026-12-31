import type { LevelContent } from "../types";

const base = { version: 1, level: "conditional-1" };
const predict = {
  id: "Tulis semua output program, satu baris per print().",
  en: "Write everything the program prints, one line per print().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const conditional1: LevelContent = {
  lesson: {
    level: "conditional-1",
    sections: [
      {
        title: { id: "Program yang bisa memilih", en: "A program that can choose" },
        body: {
          id: "Sebelum keluar rumah, kamu melihat langit. Kalau hujan, kamu membawa payung. Kalau tidak, kamu langsung berangkat. Program memilih dengan cara yang sama.\n\n`if` memeriksa sebuah kondisi. Kondisi adalah ekspresi yang hasilnya dianggap benar atau salah, misalnya `age >= 17`. Setelah kondisi ada titik dua. Baris-baris yang menjorok di bawahnya adalah bloknya. Kalau kondisi benar, blok itu berjalan. Kalau salah, blok itu dilewati.\n\n`else` adalah jalan lain yang berjalan hanya saat kondisi `if` salah. Dari blok `if` dan blok `else`, tepat satu yang berjalan.\n\nJarak menjorok, biasanya empat spasi, menentukan isi blok. Pada contoh, baris 6 tidak menjorok, jadi baris itu berada di luar kedua blok dan selalu berjalan.",
          en: "Before you leave home, you look at the sky. If it rains, you take an umbrella. If not, you just go. A program chooses in the same way.\n\n`if` checks a condition. A condition is an expression whose result counts as true or false, for example `age >= 17`. A colon follows the condition. The indented lines below it are its block. When the condition is true, the block runs. When it is false, the block is skipped.\n\n`else` is the other path, which runs only when the `if` condition is false. Of the `if` block and the `else` block, exactly one runs.\n\nThe indentation, usually four spaces, decides what belongs to a block. In the example, line 6 is not indented, so it is outside both blocks and always runs.",
        },
        code: `is_raining = False
if is_raining:
    print("Take an umbrella")
else:
    print("Just go")
print("Leaving")`,
      },
      {
        title: { id: "Rantai elif", en: "The elif chain" },
        body: {
          id: "Kalau pilihannya lebih dari dua, sambung dengan `elif`, singkatan dari \"else if\". Program memeriksa kondisi satu per satu dari atas ke bawah.\n\nBegitu ada kondisi yang benar, bloknya berjalan dan seluruh sisa rantai dilewati. Kondisi di bawahnya tidak diperiksa sama sekali. `else` di akhir bersifat opsional dan berjalan kalau semua kondisi salah.\n\nPada contoh ini `score` bernilai 78. Baris 2 salah karena 78 kurang dari 90. Baris 4 benar, jadi baris 5 mencetak B. Baris 6 tidak diperiksa walaupun 78 >= 60 juga benar. Program lalu lompat ke baris 10 dan mencetak Done.",
          en: "When there are more than two choices, chain them with `elif`, short for \"else if\". The program checks the conditions one by one from top to bottom.\n\nAs soon as a condition is true, its block runs and the whole rest of the chain is skipped. The conditions below it are not checked at all. The `else` at the end is optional and runs when every condition is false.\n\nIn this example `score` is 78. Line 2 is false because 78 is below 90. Line 4 is true, so line 5 prints B. Line 6 is not checked even though 78 >= 60 is also true. The program then jumps to line 10 and prints Done.",
        },
        code: `score = 78
if score >= 90:
    print("A")
elif score >= 70:
    print("B")
elif score >= 60:
    print("C")
else:
    print("D")
print("Done")`,
      },
      {
        title: { id: "Banyak if terpisah", en: "Several separate ifs" },
        body: {
          id: "Beberapa `if` yang ditulis terpisah adalah pertanyaan yang berdiri sendiri. Semuanya diperiksa, dan lebih dari satu blok bisa berjalan.\n\nSetiap `if` memakai nilai variabel saat baris itu dijalankan. Kalau blok sebelumnya mengubah variabel, `if` berikutnya melihat nilai yang baru.\n\nPada contoh, `energy` awalnya 2. Baris 2 benar, sehingga baris 3 mengubahnya menjadi 8. Baris 4 sekarang benar, jadi Ready dicetak. Kalau baris 4 ditulis sebagai `elif`, Ready tidak akan dicetak di sini.",
          en: "Several `if`s written separately are questions that stand on their own. All of them are checked, and more than one block can run.\n\nEach `if` uses the value the variable has when that line runs. When an earlier block changes a variable, the next `if` sees the new value.\n\nIn the example, `energy` starts at 2. Line 2 is true, so line 3 changes it to 8. Line 4 is now true, so Ready is printed. If line 4 were written as `elif`, Ready would not be printed here.",
        },
        code: `energy = 2
if energy < 5:
    energy = energy + 6
if energy > 5:
    print("Ready")
print(energy)`,
      },
      {
        title: { id: "Nilai sebagai kondisi", en: "Values as conditions" },
        body: {
          id: "Kondisi tidak harus berupa perbandingan. Python menganggap 0, `None`, teks kosong, dan koleksi kosong seperti `[]` sebagai salah. Angka selain 0, teks yang berisi, dan koleksi yang berisi dianggap benar.\n\nKarena itu `if items:` adalah cara yang umum untuk bertanya apakah sebuah list ada isinya. Pada contoh, list-nya kosong, jadi baris 5 berjalan dan mencetak Empty. Teks `\"0\"` dan `\"False\"` tetap dianggap benar, karena keduanya bukan teks kosong.",
          en: "A condition does not have to be a comparison. Python counts 0, `None`, empty text and empty collections such as `[]` as false. Numbers other than 0, text with content and collections with content count as true.\n\nThat is why `if items:` is a common way to ask whether a list has anything in it. In the example the list is empty, so line 5 runs and prints Empty. The texts `\"0\"` and `\"False\"` still count as true, because neither is empty.",
        },
        code: `items = []
if items:
    print("Has items")
else:
    print("Empty")`,
      },
      {
        title: { id: "Kesalahan dan ringkasan", en: "Mistakes and summary" },
        body: {
          id: "Urutan kondisi itu penting. Kalau `score >= 60` ditulis sebelum `score >= 90`, nilai 95 berhenti di cabang pertama. Cabang untuk 90 tidak pernah berjalan. Taruh syarat yang paling ketat lebih dulu.\n\nPerhatikan batas. `age > 17` salah untuk umur 17, sedangkan `age >= 17` benar. Selalu coba nilai yang tepat berada di batas.\n\n`=` mengisi nilai, sedangkan `==` membandingkan. Menulis `if x = 5:` adalah syntax error.\n\nSaat menelusuri, tanyakan empat hal. Apa nilai variabel sekarang? Apakah ini `if` baru atau bagian dari rantai? Kondisi mana yang pertama benar? Baris mana yang tidak menjorok lagi? Dalam satu rantai paling banyak satu blok berjalan, sedangkan `if` yang terpisah diperiksa semuanya.",
          en: "The order of the conditions matters. When `score >= 60` comes before `score >= 90`, a score of 95 stops at the first branch. The branch for 90 never runs. Put the strictest rule first.\n\nWatch the limits. `age > 17` is false for age 17, while `age >= 17` is true. Always try the value that sits exactly on the limit.\n\n`=` assigns a value, while `==` compares. Writing `if x = 5:` is a syntax error.\n\nWhen you trace, ask four things. What is the value of the variable now? Is this a new `if` or part of a chain? Which condition is the first true one? Which line is no longer indented? In one chain at most one block runs, while separate `if`s are all checked.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "python-conditional-1-separate-ifs",
      prompt: predict,
      explanation: {
        id: "Tiga if pertama berdiri sendiri. Pass dan Great dicetak, tetapi list kosong dianggap salah sehingga Tagged tidak dicetak. Dalam rantai if / elif, hanya cabang benar yang pertama yang berjalan, yaitu C. Cabang A tidak diperiksa walaupun kondisinya juga benar, lalu Done tetap dicetak.",
        en: "The first three ifs stand alone. Pass and Great are printed, but an empty list counts as false, so Tagged is not. In the if / elif chain only the first true branch runs, which is C. Branch A is never checked even though its condition is also true, and Done is still printed.",
      },
      task: {
        type: "output",
        code: `score = 88
tags = []
if score >= 60:
    print("Pass")
if score >= 80:
    print("Great")
if tags:
    print("Tagged")
if score >= 60:
    print("C")
elif score >= 80:
    print("A")
print("Done")`,
      },
    },
    {
      ...base,
      id: "python-conditional-1-points",
      prompt: fill,
      explanation: {
        id: "if pertama mengubah points dari 7 menjadi 13. if kedua adalah pemeriksaan baru yang memakai nilai 13, jadi bonus menjadi 3, bukan 1. Kesalahan yang umum adalah tetap memakai nilai awal 7.",
        en: "The first if changes points from 7 to 13. The second if is a new check that uses 13, so bonus becomes 3, not 1. A common mistake is to keep using the starting value 7.",
      },
      task: {
        type: "trace",
        code: `points = 7
bonus = 0
if points > 5:
    points = points + 6
if points > 12:
    bonus = 3
else:
    bonus = 1
points = points + bonus`,
        checkpoints: [
          { line: 4, visit: 1, variables: ["points", "bonus"] },
          { line: 6, visit: 1, variables: ["points", "bonus"] },
          { line: 9, visit: 1, variables: ["points", "bonus"] },
        ],
      },
    },
    {
      ...base,
      id: "python-conditional-1-weather",
      prompt: { id: "Apa output program ini?", en: "What does this program print?" },
      code: `temperature = 25
if temperature > 30:
    print("Hot")
elif temperature > 20:
    print("Warm")
elif temperature > 10:
    print("Cool")
else:
    print("Cold")
print("Checked")`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "Hanya Warm", en: "Only Warm" },
            { id: "Warm, lalu Checked", en: "Warm, then Checked" },
            { id: "Warm, Cool, lalu Checked", en: "Warm, Cool, then Checked" },
            { id: "Hanya Checked", en: "Only Checked" },
          ],
        },
      ],
      explanation: {
        id: "25 > 30 salah dan 25 > 20 benar, jadi Warm dicetak dan sisa rantai dilewati, walaupun 25 > 10 juga benar. Baris terakhir tidak menjorok, jadi berada di luar rantai dan Checked selalu dicetak.",
        en: "25 > 30 is false and 25 > 20 is true, so Warm is printed and the rest of the chain is skipped, even though 25 > 10 is also true. The last line is not indented, so it is outside the chain and Checked is always printed.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "python-conditional-1-rooms",
      prompt: predict,
      explanation: {
        id: "Cabang pertama mengubah room menjadi 5, tetapi elif di rantai yang sama tidak diperiksa lagi. if berikutnya adalah pemeriksaan baru, jadi C dicetak dan room menjadi 7. Kondisi terakhir salah, sehingga else mencetak E 7.",
        en: "The first branch changes room to 5, but the elif in the same chain is not checked anymore. The next if is a new check, so C is printed and room becomes 7. The last condition is false, so else prints E 7.",
      },
      task: {
        type: "output",
        code: `room = 4
if room == 4:
    room = 5
    print("A")
elif room == 5:
    room = 6
    print("B")
if room == 5:
    room = 7
    print("C")
if room == 5:
    print("D", room)
else:
    print("E", room)`,
      },
    },
    {
      ...base,
      id: "python-conditional-1-discount",
      prompt: fill,
      explanation: {
        id: "80 > 80 salah, sedangkan 80 >= 80 benar, jadi discount menjadi 10 dan cabang >= 40 dilewati. price lalu turun menjadi 70. if terakhir memakai nilai 70, sehingga fee menjadi 6.",
        en: "80 > 80 is false while 80 >= 80 is true, so discount becomes 10 and the >= 40 branch is skipped. price then drops to 70. The last if uses 70, so fee becomes 6.",
      },
      task: {
        type: "trace",
        code: `price = 80
discount = 0
fee = 0
if price > 80:
    discount = 20
elif price >= 80:
    discount = 10
elif price >= 40:
    discount = 5
price = price - discount
if price < 80:
    fee = 6`,
        checkpoints: [
          { line: 7, visit: 1, variables: ["price", "discount"] },
          { line: 10, visit: 1, variables: ["price", "discount"] },
          { line: 12, visit: 1, variables: ["price", "fee"] },
        ],
      },
    },
    {
      ...base,
      id: "python-conditional-1-ticket-price",
      prompt: {
        id: "Lengkapi ticket_price(age). Harganya: 0 untuk umur di bawah 3, 4 untuk umur 3 sampai 11, 9 untuk umur 12 sampai 59, dan 6 untuk umur 60 ke atas. age adalah bilangan bulat 0 atau lebih.",
        en: "Complete ticket_price(age). The price is 0 below age 3, 4 for ages 3 to 11, 9 for ages 12 to 59, and 6 for age 60 and above. age is a whole number, 0 or more.",
      },
      starter: `def ticket_price(age):
    return 9`,
      solution: `def ticket_price(age):
    if age < 3:
        return 0
    elif age <= 11:
        return 4
    elif age <= 59:
        return 9
    else:
        return 6`,
      explanation: {
        id: "Susun kondisi dari batas terkecil ke terbesar, sehingga setiap cabang hanya perlu memeriksa batas atasnya. Perhatikan nilai di sekitar batas: 2, 3, 11, 12, 59, dan 60. Salah memakai < atau <= akan menggeser satu umur ke harga yang salah.",
        en: "Order the conditions from the lowest limit to the highest, so each branch only checks its upper limit. Watch the values around the limits: 2, 3, 11, 12, 59 and 60. Mixing up < and <= moves one age into the wrong price.",
      },
      task: {
        type: "code",
        tests: [
          { call: "ticket_price(7)", expected: "4" },
          { call: "ticket_price(30)", expected: "9" },
          { call: "[ticket_price(0), ticket_price(2), ticket_price(3)]", expected: "[0, 0, 4]", hidden: true },
          { call: "[ticket_price(11), ticket_price(12)]", expected: "[4, 9]", hidden: true },
          { call: "[ticket_price(59), ticket_price(60)]", expected: "[9, 6]", hidden: true },
        ],
      },
    },
  ],
};
