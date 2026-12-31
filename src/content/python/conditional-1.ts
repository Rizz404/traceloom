import type { LevelContent } from "../types";
import { varying } from "../vary";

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
    {
      ...base,
      id: "python-conditional-1-silent-chain",
      prompt: predict,
      ...varying(
        14,
        (int) => int(1, 40),
        (seats) => ({
          explanation: {
            id: `${seats} > 60 dan ${seats} > 45 sama-sama salah, dan rantai pertama tidak punya else, jadi tidak ada yang dicetak dari situ. Pada if / else, ${seats} == 0 salah sehingga else mencetak Open. Kesalahan yang umum adalah mengira setiap rantai pasti mencetak sesuatu.`,
            en: `${seats} > 60 and ${seats} > 45 are both false, and the first chain has no else, so it prints nothing. In the if / else, ${seats} == 0 is false, so else prints Open. A common mistake is to think every chain must print something.`,
          },
          task: {
            type: "output",
            code: `seats = ${seats}
if seats > 60:
    print("Huge")
elif seats > 45:
    print("Large")
print("Seats", seats)
if seats == 0:
    print("Full")
else:
    print("Open")`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-conditional-1-condition-only-reads",
      prompt: predict,
      ...varying(
        23,
        (int) => int(11, 50),
        (n) => ({
          explanation: {
            id: `Menghitung di dalam kondisi tidak mengubah variabel. pages - 10 dan pages * 3 hanya dipakai untuk memeriksa, jadi pages tetap ${n}. Baris output kedua berisi ${n * 3} karena perkalian itu ditulis di dalam print.`,
            en: `Calculating inside a condition does not change the variable. pages - 10 and pages * 3 are only used for the check, so pages stays ${n}. The second output line shows ${n * 3} because that multiplication is written inside print.`,
          },
          task: {
            type: "output",
            code: `pages = ${n}
if pages - 10 > 0:
    print("More than ten", pages)
if pages * 3 < 30:
    print("Thin")
else:
    print("Thick", pages * 3)
print(pages)`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-conditional-1-overwritten-label",
      prompt: predict,
      ...varying(
        86,
        (int) => int(70, 99),
        (speed) => ({
          explanation: {
            id: `Ketiga if berdiri sendiri. ${speed} >= 70 benar, jadi label menjadi "fast". Lalu ${speed} >= 40 juga benar, sehingga label ditimpa menjadi "normal". Kondisi terakhir salah. Kalau ditulis sebagai rantai elif, hasilnya "fast".`,
            en: `The three ifs stand alone. ${speed} >= 70 is true, so label becomes "fast". Then ${speed} >= 40 is true too, so label is overwritten with "normal". The last condition is false. Written as an elif chain, the result would be "fast".`,
          },
          task: {
            type: "output",
            code: `speed = ${speed}
label = "none"
if speed >= 70:
    label = "fast"
if speed >= 40:
    label = "normal"
if speed < 20:
    label = "slow"
print(label)`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-conditional-1-bigger-smaller",
      prompt: fill,
      ...varying(
        [6, 11],
        (int) => [int(1, 20), int(1, 20)],
        ([a, gap]) => ({
          explanation: {
            id: `${a} > ${a + gap} salah, jadi hanya blok else yang berjalan: high menjadi ${a + gap} dan low menjadi ${a}. Blok pertama tidak dijalankan sama sekali. Setelah itu, gap = ${a + gap} - ${a} = ${gap}.`,
            en: `${a} > ${a + gap} is false, so only the else block runs: high becomes ${a + gap} and low becomes ${a}. The first block does not run at all. After it, gap = ${a + gap} - ${a} = ${gap}.`,
          },
          task: {
            type: "trace",
            code: `left = ${a}
right = ${a + gap}
high = 0
low = 0
if left > right:
    high = left
    low = right
else:
    high = right
    low = left
gap = high - low`,
            checkpoints: [
              { line: 10, visit: 1, variables: ["high", "low"] },
              { line: 11, visit: 1, variables: ["gap"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-conditional-1-if-runs-once",
      prompt: fill,
      ...varying(
        [12, 5],
        (int) => [int(10, 20), int(1, 9)],
        ([cup, rest]) => ({
          explanation: {
            id: `if bukan loop: setiap if berjalan paling banyak sekali. water awal ${2 * cup + rest} turun menjadi ${cup + rest}, lalu ${rest}. if ketiga memeriksa ${rest} > ${cup}, yang salah, jadi cups tetap 2.`,
            en: `An if is not a loop: each if runs at most once. water starts at ${2 * cup + rest}, drops to ${cup + rest} and then to ${rest}. The third if checks ${rest} > ${cup}, which is false, so cups stays 2.`,
          },
          task: {
            type: "trace",
            code: `water = ${2 * cup + rest}
cups = 0
if water > ${cup}:
    water = water - ${cup}
    cups = cups + 1
if water > ${cup}:
    water = water - ${cup}
    cups = cups + 1
if water > ${cup}:
    water = water - ${cup}
    cups = cups + 1
left = water`,
            checkpoints: [
              { line: 5, visit: 1, variables: ["water", "cups"] },
              { line: 8, visit: 1, variables: ["water", "cups"] },
              { line: 12, visit: 1, variables: ["left", "cups"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-conditional-1-dead-branch",
      prompt: {
        id: "x adalah bilangan bulat apa saja. Pesan mana yang tidak akan pernah dicetak?",
        en: "x can be any whole number. Which message can never be printed?",
      },
      code: `if x < 50:
    print("Cheap")
elif x > 500:
    print("Luxury")
elif x < 20:
    print("Bargain")
else:
    print("Normal")`,
      choices: [
        {
          prompt: { id: "Tidak pernah dicetak", en: "Never printed" },
          options: [
            { id: "Cheap", en: "Cheap" },
            { id: "Luxury", en: "Luxury" },
            { id: "Bargain", en: "Bargain" },
            { id: "Normal", en: "Normal" },
          ],
        },
      ],
      explanation: {
        id: "Setiap angka di bawah 20 juga di bawah 50, jadi sudah diambil cabang pertama. Bargain tidak pernah tercapai. Luxury masih bisa dicetak, karena angka di atas 500 gagal di kondisi pertama.",
        en: "Every number below 20 is also below 50, so the first branch already takes it. Bargain is never reached. Luxury can still be printed, because a number above 500 fails the first condition.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "python-conditional-1-false-values",
      prompt: {
        id: "Nilai data yang mana membuat program ini mencetak No?",
        en: "Which value of data makes this program print No?",
      },
      code: `if data:
    print("Yes")
else:
    print("No")`,
      choices: [
        {
          prompt: { id: "Nilai data", en: "Value of data" },
          options: [
            { id: "0", en: "0" },
            { id: "\"0\"", en: "\"0\"" },
            { id: "\"False\"", en: "\"False\"" },
            { id: "[0]", en: "[0]" },
          ],
        },
      ],
      explanation: {
        id: "Angka 0 dianggap salah. \"0\" dan \"False\" adalah teks yang tidak kosong, dan [0] adalah list yang punya satu elemen, jadi ketiganya dianggap benar. Kesalahan yang umum adalah menilai isinya, bukan apakah ia kosong.",
        en: "The number 0 counts as false. \"0\" and \"False\" are texts that are not empty, and [0] is a list with one element, so all three count as true. A common mistake is to judge the content instead of whether it is empty.",
      },
      task: { type: "choice", answers: [0] },
    },
    {
      ...base,
      id: "python-conditional-1-speed-order",
      prompt: {
        id: "Perbaiki fine_level(speed). Hasilnya \"high\" untuk 100 ke atas, \"medium\" untuk 80 sampai 99, \"low\" untuk 61 sampai 79, dan \"none\" untuk 60 ke bawah. speed adalah bilangan bulat 0 atau lebih.",
        en: "Fix fine_level(speed). It returns \"high\" for 100 and above, \"medium\" for 80 to 99, \"low\" for 61 to 79, and \"none\" for 60 and below. speed is a whole number, 0 or more.",
      },
      starter: `def fine_level(speed):
    if speed > 60:
        return "low"
    elif speed >= 80:
        return "medium"
    elif speed >= 100:
        return "high"
    return "none"`,
      solution: `def fine_level(speed):
    if speed >= 100:
        return "high"
    elif speed >= 80:
        return "medium"
    elif speed > 60:
        return "low"
    return "none"`,
      explanation: {
        id: "Kondisi speed > 60 menangkap semua kecepatan tinggi, jadi cabang di bawahnya tidak pernah berjalan. Taruh syarat yang paling ketat lebih dulu: 100, lalu 80, lalu di atas 60.",
        en: "The condition speed > 60 catches every high speed, so the branches below it never run. Put the strictest rule first: 100, then 80, then above 60.",
      },
      task: {
        type: "code",
        tests: [
          { call: "fine_level(120)", expected: "\"high\"" },
          { call: "fine_level(90)", expected: "\"medium\"" },
          { call: "[fine_level(100), fine_level(99)]", expected: "[\"high\", \"medium\"]", hidden: true },
          { call: "[fine_level(80), fine_level(79)]", expected: "[\"medium\", \"low\"]", hidden: true },
          { call: "[fine_level(61), fine_level(60), fine_level(0)]", expected: "[\"low\", \"none\", \"none\"]", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-conditional-1-parking-fee",
      prompt: {
        id: "Lengkapi parking_fee(hours, lost_ticket). Biaya dasar 2. Kalau hours lebih dari 3, tambah 5. Kalau lost_ticket True, tambah 20. Kedua tambahan bisa berlaku sekaligus. hours adalah bilangan bulat 0 atau lebih.",
        en: "Complete parking_fee(hours, lost_ticket). The base fee is 2. Add 5 when hours is more than 3. Add 20 when lost_ticket is True. Both extras can apply at once. hours is a whole number, 0 or more.",
      },
      starter: `def parking_fee(hours, lost_ticket):
    fee = 2
    return fee`,
      solution: `def parking_fee(hours, lost_ticket):
    fee = 2
    if hours > 3:
        fee = fee + 5
    if lost_ticket:
        fee = fee + 20
    return fee`,
      explanation: {
        id: "Kedua tambahan tidak saling bergantung, jadi pakai dua if terpisah. Dengan elif, parkir lama dengan tiket hilang hanya mendapat satu tambahan. Tepat 3 jam belum lebih dari 3.",
        en: "The two extras do not depend on each other, so use two separate ifs. With elif, a long stay with a lost ticket would get only one extra. Exactly 3 hours is not more than 3.",
      },
      task: {
        type: "code",
        tests: [
          { call: "parking_fee(5, False)", expected: "7" },
          { call: "parking_fee(1, True)", expected: "22" },
          { call: "parking_fee(5, True)", expected: "27", hidden: true },
          { call: "[parking_fee(3, False), parking_fee(4, False)]", expected: "[2, 7]", hidden: true },
          { call: "parking_fee(0, False)", expected: "2", hidden: true },
        ],
      },
    },
  ],
};
