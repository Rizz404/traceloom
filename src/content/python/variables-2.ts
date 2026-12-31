import type { LevelContent } from "../types";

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
  ],
};
