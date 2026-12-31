import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "variables-2" };
const predict = {
  id: "Tulis semua output program, satu baris per print().",
  en: "Write everything the program prints, one line per print().",
};

export const variables2: LevelContent = {
  lesson: {
    level: "variables-2",
    sections: [
      {
        title: { id: "Setiap nilai punya tipe", en: "Every value has a type" },
        body: {
          id: "Angka 5 di kalkulator bisa dihitung. Tulisan \"5\" di pintu kamar hanya label. Bentuknya sama, tapi kegunaannya berbeda. Program juga membedakannya lewat tipe.\n\nEmpat tipe yang sering kamu temui adalah `int` untuk bilangan bulat, `float` untuk angka dengan titik desimal, `str` untuk teks dalam tanda kutip, dan `bool` untuk `True` atau `False`. Fungsi `type()` memberi tahu tipe sebuah nilai. Untuk `int`, hasilnya dicetak sebagai `<class 'int'>`.\n\nKamu tidak perlu menulis tipe variabel. Python mengetahuinya dari nilai yang sedang dipakai. Tipe melekat pada nilai, bukan pada nama. Jadi setelah `age = 20`, baris `age = \"twenty\"` boleh saja, dan `age` sekarang menunjuk sebuah `str`. Python tidak memperingatkanmu, jadi usahakan satu nama selalu berisi jenis data yang sama.",
          en: "The number 5 on a calculator can be used in sums. The \"5\" on a room door is only a label. They look the same but serve different purposes. A program tells them apart by type.\n\nFour types you meet often are `int` for whole numbers, `float` for numbers with a decimal point, `str` for text in quotes, and `bool` for `True` or `False`. The `type()` function tells you the type of a value. For an `int`, the result is printed as `<class 'int'>`.\n\nYou do not have to write the type of a variable. Python knows it from the value in use. The type belongs to the value, not to the name. So after `age = 20`, the line `age = \"twenty\"` is allowed, and `age` now refers to a `str`. Python does not warn you, so try to keep the same kind of data under one name.",
        },
        code: `age = 20
height = 1.7
city = "Bandung"
ready = True
print(type(age))
print(type(height))
print(type(city))
print(type(ready))`,
      },
      {
        title: { id: "Dua macam pembagian", en: "Two kinds of division" },
        body: {
          id: "Operator `/` selalu menghasilkan `float`, walaupun hasilnya bulat. `7 / 2` adalah 3.5, dan `8 / 2` adalah 4.0, bukan 4.\n\nOperator `//` membulatkan hasil bagi ke bawah. Dengan dua `int`, hasilnya juga `int`. Contoh nyata: kamu punya 17 kue dan setiap kotak muat 5. Jumlah kotak yang penuh adalah `17 // 5`, yaitu 3.\n\nHati-hati dengan angka negatif. Ke bawah berarti menjauhi nol, jadi `-7 // 2` adalah -4. Berbeda dengan itu, `int()` membuang angka di belakang titik, jadi `int(-3.5)` adalah -3.\n\nKalau `int` dan `float` bertemu dalam satu hitungan `+`, `-`, atau `*`, hasilnya `float`. `2 + 1.0` adalah 3.0.",
          en: "The `/` operator always gives a `float`, even when the result is whole. `7 / 2` is 3.5, and `8 / 2` is 4.0, not 4.\n\nThe `//` operator rounds the quotient down. With two `int` values, the result is an `int` too. A real example: you have 17 cookies and each box holds 5. The number of full boxes is `17 // 5`, which is 3.\n\nBe careful with negative numbers. Down means away from zero, so `-7 // 2` is -4. In contrast, `int()` drops everything after the point, so `int(-3.5)` is -3.\n\nWhen an `int` and a `float` meet in one calculation with `+`, `-` or `*`, the result is a `float`. `2 + 1.0` is 3.0.",
        },
        code: `print(8 / 2)
print(17 // 5)
print(-7 // 2)
print(int(-7 / 2))
print(2 + 1.0)`,
      },
      {
        title: { id: "Tanda plus punya dua tugas", en: "The plus sign has two jobs" },
        body: {
          id: "Operator `+` menjumlahkan dua angka, atau menggabungkan dua teks. Python tidak mau menebak kalau keduanya bercampur. `\"4\" + 2` menghentikan program dengan `TypeError`.\n\nKarena itu kamu harus mengubah tipenya sendiri. `int()` mengubah teks menjadi bilangan bulat, `float()` menjadi angka desimal, dan `str()` mengubah nilai menjadi teks.\n\nDi program bawah, baris 2 menggabungkan dua teks menjadi `41`. Baris 3 mengubah `qty` menjadi angka dulu, hasilnya 5. Baris 4 menghitung `2 + 3` menjadi 5, mengubahnya menjadi teks, lalu menggabungkannya menjadi `54`.\n\nTeks juga bisa dikali dengan `int`. Artinya teks itu diulang, bukan dihitung. Karena itu baris 5 mencetak `44`, bukan 8. Kesalahan ini tidak menimbulkan error, jadi mudah terlewat. Data dari `input()` selalu berupa teks, jadi ubah dulu sebelum menghitung.",
          en: "The `+` operator adds two numbers, or joins two texts. Python refuses to guess when they are mixed. `\"4\" + 2` stops the program with a `TypeError`.\n\nThat is why you must convert the type yourself. `int()` turns text into a whole number, `float()` into a decimal number, and `str()` turns a value into text.\n\nIn the program below, line 2 joins two texts into `41`. Line 3 turns `qty` into a number first, which gives 5. Line 4 adds `2 + 3` into 5, turns it into text, then joins it into `54`.\n\nText can also be multiplied by an `int`. That repeats the text, it does not calculate. So line 5 prints `44`, not 8. This mistake causes no error, so it is easy to miss. Data from `input()` is always text, so convert it before you calculate.",
        },
        code: `qty = "4"
print(qty + "1")
print(int(qty) + 1)
print(str(2 + 3) + qty)
print(qty * 2)`,
      },
      {
        title: { id: "Konversi yang gagal", en: "Conversions that fail" },
        body: {
          id: "Jika `int()` tidak bisa membaca teks sebagai bilangan bulat, program berhenti dengan `ValueError`. Contohnya `int(\"ten\")`, `int(\"12px\")`, dan `int(\"\")`.\n\nJebakan yang sering terjadi: `int(\"12.5\")` juga gagal, karena teksnya bukan bilangan bulat. Pakai `float(\"12.5\")`. Kalau kamu ingin bagian bulatnya, tulis `int(float(\"12.5\"))`, hasilnya 12. Sebaliknya, `int(12.5)` tidak masalah karena 12.5 sudah berupa angka.\n\nSatu jebakan lagi: `bool()` tidak membaca arti teks. Teks kosong menjadi `False`, dan semua teks lain menjadi `True`. Jadi `bool(\"False\")` adalah `True`.",
          en: "When `int()` cannot read a text as a whole number, the program stops with a `ValueError`. Examples are `int(\"ten\")`, `int(\"12px\")` and `int(\"\")`.\n\nA common trap: `int(\"12.5\")` fails too, because the text is not a whole number. Use `float(\"12.5\")`. If you want the whole part, write `int(float(\"12.5\"))`, which gives 12. On the other hand, `int(12.5)` is fine because 12.5 is already a number.\n\nOne more trap: `bool()` does not read the meaning of a text. Empty text becomes `False`, and every other text becomes `True`. So `bool(\"False\")` is `True`.",
        },
        code: `print(float("12.5"))
print(int(float("12.5")))
print(int(12.9))
print(bool("False"))
print(bool(""))`,
      },
      {
        title: { id: "Ringkasan", en: "Summary" },
        body: {
          id: "Sebelum menebak hasil sebuah ekspresi, tanyakan tipe setiap nilainya. Teks dalam tanda kutip tetap teks walaupun isinya angka.\n\nUntuk `/`, hasilnya selalu `float`. Untuk `//`, hasilnya dibulatkan ke bawah. Untuk `+`, kedua sisi harus sama-sama angka atau sama-sama teks.\n\nKonversi dengan `int()`, `float()`, dan `str()` memberi hasil baru. Variabel aslinya tidak berubah kecuali kamu menyimpan hasilnya kembali.",
          en: "Before you predict the result of an expression, ask for the type of each value. Text in quotes stays text even when it holds digits.\n\nFor `/`, the result is always a `float`. For `//`, the result is rounded down. For `+`, both sides must be numbers or both must be texts.\n\nConverting with `int()`, `float()` and `str()` gives a new result. The original variable does not change unless you store the result back.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "python-variables-2-division",
      prompt: predict,
      explanation: {
        id: "/ selalu memberi float, jadi 9 / 2 adalah 4.5 dan 8 / 2 adalah 4.0, bukan 4. // membulatkan ke bawah, sehingga -9 // 2 menjadi -5. int() membuang bagian desimal ke arah nol, jadi -4.5 menjadi -4.",
        en: "/ always gives a float, so 9 / 2 is 4.5 and 8 / 2 is 4.0, not 4. // rounds down, so -9 // 2 becomes -5. int() drops the decimal part toward zero, so -4.5 becomes -4.",
      },
      task: {
        type: "output",
        code: `print(9 / 2)
print(9 // 2)
print(-9 // 2)
print(int(-9 / 2))
print(8 / 2)`,
      },
    },
    {
      ...base,
      id: "python-variables-2-repeat",
      prompt: { id: "Apa output program ini?", en: "What does this program print?" },
      code: `text = "7"
print(text * 2, int(text) * 2)`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "14 14", en: "14 14" },
            { id: "77 77", en: "77 77" },
            { id: "77 14", en: "77 14" },
            { id: "Berhenti dengan TypeError", en: "Stops with a TypeError" },
          ],
        },
      ],
      explanation: {
        id: "text adalah str, dan str dikali 2 berarti teksnya diulang dua kali menjadi \"77\". int(text) mengubah teks menjadi angka 7 lebih dulu, sehingga hasilnya 14. TypeError baru muncul kalau teks dan angka digabung dengan +.",
        en: "text is a str, and a str times 2 repeats the text twice into \"77\". int(text) turns the text into the number 7 first, so the result is 14. A TypeError would appear if you joined text and a number with +.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "python-variables-2-convert-trace",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "Fill in the variables right after the given line has run.",
      },
      explanation: {
        id: "count adalah angka 15, jadi count + 2 adalah 17. str mengubahnya menjadi teks \"17\". Setelah itu label + text menggabungkan teks menjadi \"1715\", bukan 32. Baris 5 mengubahnya kembali menjadi angka: 1715 - 15 = 1700.",
        en: "count is the number 15, so count + 2 is 17. str turns it into the text \"17\". Then label + text joins text into \"1715\", not 32. Line 5 turns it back into a number: 1715 - 15 = 1700.",
      },
      task: {
        type: "trace",
        code: `text = "15"
count = int(text)
label = str(count + 2)
label = label + text
total = int(label) - count`,
        checkpoints: [
          { line: 3, visit: 1, variables: ["count", "label"] },
          { line: 4, visit: 1, variables: ["label"] },
          { line: 5, visit: 1, variables: ["total"] },
        ],
      },
    },
    {
      ...base,
      id: "python-variables-2-result-types",
      prompt: predict,
      explanation: {
        id: "Dua teks digabung dengan +, jadi hasilnya 23, bukan 5. int ditambah float menghasilkan float, yaitu 5.0. / juga selalu memberi float, walaupun 4 / 2 hasilnya bulat. Teks yang dikali tetap str.",
        en: "Two texts are joined by +, so the result is 23, not 5. An int plus a float gives a float, 5.0. / always gives a float too, even though 4 / 2 is whole. A multiplied text is still a str.",
      },
      task: {
        type: "output",
        code: `print("2" + "3")
print(2 + 3.0)
print(type(4 / 2))
print(type("4" * 2))`,
      },
    },
    {
      ...base,
      id: "python-variables-2-failed-conversion",
      prompt: { id: "Apa yang terjadi di tiap baris print?", en: "What happens on each print line?" },
      code: `size = "12.5"
print(float(size) * 2)
print(int(size) * 2)`,
      choices: [
        {
          prompt: { id: "Baris 2", en: "Line 2" },
          options: [
            { id: "Mencetak 25.0", en: "Prints 25.0" },
            { id: "Mencetak 25", en: "Prints 25" },
            { id: "Mencetak 12.512.5", en: "Prints 12.512.5" },
            { id: "Berhenti dengan error", en: "Stops with an error" },
          ],
        },
        {
          prompt: { id: "Baris 3", en: "Line 3" },
          options: [
            { id: "Mencetak 24", en: "Prints 24" },
            { id: "Mencetak 25", en: "Prints 25" },
            { id: "Mencetak 26", en: "Prints 26" },
            { id: "Berhenti dengan error", en: "Stops with an error" },
          ],
        },
      ],
      explanation: {
        id: "float membaca \"12.5\" menjadi 12.5, dan hasil kalinya tetap float, yaitu 25.0. int hanya menerima teks yang berisi bilangan bulat, jadi int(\"12.5\") menimbulkan ValueError. int tidak membulatkan teks. Untuk mendapat 12, tulis int(float(size)).",
        en: "float reads \"12.5\" as 12.5, and the product is still a float, 25.0. int accepts only text that holds a whole number, so int(\"12.5\") raises a ValueError. int does not round text. To get 12, write int(float(size)).",
      },
      task: { type: "choice", answers: [0, 3] },
    },
    {
      ...base,
      id: "python-variables-2-sum-text",
      prompt: {
        id: "a dan b adalah teks yang selalu berisi angka yang valid, bisa negatif atau desimal. sum_text harus mengembalikan jumlahnya sebagai float. Kode ini malah menggabungkan teksnya. Perbaiki.",
        en: "a and b are texts that always hold a valid number, possibly negative or decimal. sum_text must return their sum as a float. This code joins the texts instead. Fix it.",
      },
      starter: `def sum_text(a, b):
    return float(a + b)`,
      solution: `def sum_text(a, b):
    return float(a) + float(b)`,
      explanation: {
        id: "a + b berjalan lebih dulu dan menggabungkan teks, baru float mengubah hasilnya. Ubah tiap teks menjadi angka sebelum dijumlahkan. int tidak cukup karena teksnya bisa berisi desimal.",
        en: "a + b runs first and joins the texts, and only then does float convert the result. Convert each text to a number before adding. int is not enough because the text may hold decimals.",
      },
      task: {
        type: "code",
        tests: [
          { call: 'sum_text("3", "4")', expected: "7.0" },
          { call: 'sum_text("20", "5")', expected: "25.0" },
          { call: 'sum_text("2.5", "0.5")', expected: "3.0", hidden: true },
          { call: 'sum_text("-6", "1.5")', expected: "-4.5", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-variables-2-floor-order",
      prompt: predict,
      ...varying(
        [4, 3],
        (int) => [int(2, 12), int(2, 3)],
        ([q, r]) => {
          const cookies = q * 4 + r;
          return {
            explanation: {
              id: `Baris 2 membulatkan ${cookies} // 4 ke bawah lebih dulu menjadi ${q}, baru dikali 2 menjadi ${q * 2}. Baris 3 mengali dulu: ${cookies * 2} // 4 = ${q * 2 + 1}. Bagian yang sudah dibuang tidak bisa kembali.`,
              en: `Line 2 first rounds ${cookies} // 4 down to ${q}, and only then multiplies by 2 into ${q * 2}. Line 3 multiplies first: ${cookies * 2} // 4 = ${q * 2 + 1}. A part that was dropped cannot come back.`,
            },
            task: {
              type: "output",
              code: `cookies = ${cookies}
print(cookies // 4 * 2)
print(cookies * 2 // 4)`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "python-variables-2-str-of-result",
      prompt: predict,
      ...varying(
        [6, 3],
        (int) => [int(2, 12), int(2, 5)],
        ([q, per]) => ({
          explanation: {
            id: `// pada dua int memberi int ${q}, jadi str menghasilkan "${q}". / selalu memberi float ${q}.0, jadi str menghasilkan "${q}.0". Setelah menjadi teks, + "0" hanya menempelkan karakter 0.`,
            en: `// on two ints gives the int ${q}, so str gives "${q}". / always gives the float ${q}.0, so str gives "${q}.0". Once it is text, + "0" only attaches the character 0.`,
          },
          task: {
            type: "output",
            code: `total = ${q * per}
per_box = ${per}
print(str(total // per_box) + "0")
print(str(total / per_box) + "0")`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-variables-2-store-conversion",
      prompt: predict,
      ...varying(
        [8],
        (int) => [int(2, 30)],
        ([a]) => ({
          explanation: {
            id: `int(raw) membuat angka baru dan tidak mengubah raw, jadi baris 2 mencetak ${a + 1} tetapi baris 3 masih mengulang teks menjadi ${a}${a}. Baris 4 menyimpan hasil konversi ke raw, sehingga baris 5 menghitung ${a} * 2 = ${a * 2}.`,
            en: `int(raw) creates a new number and does not change raw, so line 2 prints ${a + 1} but line 3 still repeats the text into ${a}${a}. Line 4 stores the converted value in raw, so line 5 calculates ${a} * 2 = ${a * 2}.`,
          },
          task: {
            type: "output",
            code: `raw = "${a}"
print(int(raw) + 1)
print(raw * 2)
raw = int(raw)
print(raw * 2)`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-variables-2-type-changes-trace",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "Fill in the variables right after the given line has run.",
      },
      ...varying(
        [7, 4],
        (int) => [int(1, 9), int(1, 9)],
        ([a, b]) => ({
          explanation: {
            id: `joined adalah teks "${a}${b}". int mengubah kedua teks menjadi angka, jadi rest = ${a}${b} - ${a} = ${9 * a + b}. str mengubah rest menjadi teks lagi, sehingga + menggabungkan menjadi "${9 * a + b}${b}".`,
            en: `joined is the text "${a}${b}". int turns both texts into numbers, so rest = ${a}${b} - ${a} = ${9 * a + b}. str turns rest into text again, so + joins into "${9 * a + b}${b}".`,
          },
          task: {
            type: "trace",
            code: `first = "${a}"
second = "${b}"
joined = first + second
rest = int(joined) - int(first)
back = str(rest) + second`,
            checkpoints: [
              { line: 3, visit: 1, variables: ["joined"] },
              { line: 4, visit: 1, variables: ["rest"] },
              { line: 5, visit: 1, variables: ["back"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-variables-2-int-or-float-trace",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis float dengan titiknya, misalnya 3.0.",
        en: "Fill in the variables right after the given line has run. Write a float with its point, for example 3.0.",
      },
      ...varying(
        [4],
        (int) => [int(2, 30)],
        ([k]) => ({
          explanation: {
            id: `/ memberi float ${k}.5, dan ${k}.5 * 2 tetap float, yaitu ${2 * k + 1}.0, bukan ${2 * k + 1}. // pada dua int memberi int ${k}. Ditambah 1.0, hasilnya float ${k + 1}.0.`,
            en: `/ gives the float ${k}.5, and ${k}.5 * 2 is still a float, ${2 * k + 1}.0, not ${2 * k + 1}. // on two ints gives the int ${k}. Adding 1.0 gives the float ${k + 1}.0.`,
          },
          task: {
            type: "trace",
            code: `price = ${2 * k + 1}
half = price / 2
back = half * 2
down = price // 2
mixed = down + 1.0`,
            checkpoints: [
              { line: 2, visit: 1, variables: ["half"] },
              { line: 3, visit: 1, variables: ["back"] },
              { line: 5, visit: 1, variables: ["down", "mixed"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-variables-2-bool-text",
      prompt: { id: "Apa output tiap baris print?", en: "What does each print line show?" },
      code: `count = "0"
note = ""
print(bool(count))
print(bool(note))`,
      choices: [
        {
          prompt: { id: "Baris 3", en: "Line 3" },
          options: [
            { id: "False", en: "False" },
            { id: "True", en: "True" },
            { id: "0", en: "0" },
          ],
        },
        {
          prompt: { id: "Baris 4", en: "Line 4" },
          options: [
            { id: "True", en: "True" },
            { id: "False", en: "False" },
            { id: "Berhenti dengan error", en: "Stops with an error" },
          ],
        },
      ],
      explanation: {
        id: "bool tidak membaca arti teks. \"0\" adalah teks yang tidak kosong, jadi True, walaupun isinya angka nol. Teks kosong adalah False, dan itu bukan error.",
        en: "bool does not read the meaning of a text. \"0\" is a text that is not empty, so it is True, even though it holds the digit zero. The empty text is False, and it is not an error.",
      },
      task: { type: "choice", answers: [1, 1] },
    },
    {
      ...base,
      id: "python-variables-2-which-line-fails",
      prompt: {
        id: "Empat baris ini dijalankan secara terpisah. Mana yang menghentikan program dengan error?",
        en: "These four lines are run separately. Which one stops the program with an error?",
      },
      choices: [
        {
          prompt: { id: "Baris yang error", en: "Line with the error" },
          options: [
            { id: 'print("3" * 2)', en: 'print("3" * 2)' },
            { id: 'print("3" + 2)', en: 'print("3" + 2)' },
            { id: 'print(int("3") + 2.5)', en: 'print(int("3") + 2.5)' },
            { id: 'print("3" + str(2))', en: 'print("3" + str(2))' },
          ],
        },
      ],
      explanation: {
        id: "+ tidak mau menebak antara teks dan angka, jadi \"3\" + 2 menimbulkan TypeError. Teks dikali int boleh dan mencetak 33. int ditambah float mencetak 5.5, dan dua teks digabung menjadi 32.",
        en: "+ refuses to guess between text and number, so \"3\" + 2 raises a TypeError. Text times an int is allowed and prints 33. An int plus a float prints 5.5, and two texts join into 32.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "python-variables-2-receipt",
      prompt: {
        id: "price dan qty adalah teks berisi bilangan bulat 0 atau lebih. receipt(price, qty) harus mengembalikan teks seperti \"3 x 5 = 15\", yaitu qty, price, lalu hasil kalinya. Kode ini menghasilkan total yang salah. Perbaiki.",
        en: "price and qty are texts holding whole numbers of 0 or more. receipt(price, qty) must return a text like \"3 x 5 = 15\": qty, price, then their product. This code gives the wrong total. Fix it.",
      },
      starter: `def receipt(price, qty):
    return qty + " x " + price + " = " + qty + price`,
      solution: `def receipt(price, qty):
    total = int(price) * int(qty)
    return qty + " x " + price + " = " + str(total)`,
      explanation: {
        id: "+ pada teks hanya menggabungkan, jadi total tidak pernah dihitung. Ubah ke int untuk menghitung, lalu ubah hasilnya kembali ke teks dengan str sebelum digabung.",
        en: "+ on text only joins, so the total is never computed. Convert to int to calculate, then turn the result back into text with str before joining.",
      },
      task: {
        type: "code",
        tests: [
          { call: 'receipt("5", "3")', expected: '"3 x 5 = 15"' },
          { call: 'receipt("10", "2")', expected: '"2 x 10 = 20"' },
          { call: 'receipt("7", "0")', expected: '"0 x 7 = 0"', hidden: true },
          { call: 'receipt("12", "12")', expected: '"12 x 12 = 144"', hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-variables-2-leftover",
      prompt: {
        id: "Tulis leftover(items, per_box): banyaknya barang yang tersisa setelah semua kotak yang penuh diisi. items adalah bilangan bulat 0 atau lebih, per_box 1 atau lebih. Contoh: 17 barang, kotak isi 5, sisanya 2.",
        en: "Write leftover(items, per_box): the number of items left after all full boxes are filled. items is a whole number of 0 or more, per_box is 1 or more. Example: 17 items in boxes of 5 leaves 2.",
      },
      starter: `def leftover(items, per_box):
    return items // per_box`,
      solution: `def leftover(items, per_box):
    full = items // per_box
    return items - full * per_box`,
      explanation: {
        id: "// memberi banyaknya kotak penuh, bukan sisanya. Kalikan dengan per_box untuk tahu berapa barang yang sudah masuk kotak, lalu kurangkan dari items.",
        en: "// gives the number of full boxes, not the leftover. Multiply it by per_box to see how many items went into boxes, then subtract that from items.",
      },
      task: {
        type: "code",
        tests: [
          { call: "leftover(17, 5)", expected: "2" },
          { call: "leftover(20, 4)", expected: "0" },
          { call: "leftover(3, 8)", expected: "3", hidden: true },
          { call: "leftover(0, 6)", expected: "0", hidden: true },
          { call: "leftover(29, 10)", expected: "9", hidden: true },
        ],
      },
    },
  ],
};
