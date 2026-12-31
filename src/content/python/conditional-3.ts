import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "conditional-3" };
const predict = {
  id: "Tulis semua output program, satu baris per print().",
  en: "Write everything the program prints, one line per print().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const conditional3: LevelContent = {
  lesson: {
    level: "conditional-3",
    sections: [
      {
        title: { id: "Satu nilai, banyak pilihan", en: "One value, many choices" },
        body: {
          id: "Bayangkan mesin minuman. Kamu menekan satu nomor, lalu mesin memberi minuman dengan nomor itu. Di Python, pilihan seperti ini ditulis dengan `match`. Bahasa lain sering menyebutnya switch.\n\nSetelah `match` ada nilai yang diperiksa. Setiap `case` berisi satu pola. Program memeriksa `case` dari atas ke bawah dan menjalankan blok pertama yang cocok.\n\n`case _` cocok dengan nilai apa pun. Ia dipakai di akhir untuk semua nilai lain, dan sifatnya opsional.\n\nPada contoh, `choice` bernilai 2. Baris 3 tidak cocok, baris 5 cocok, jadi Tea dicetak. Setelah itu program langsung ke baris 9.",
          en: "Picture a drink machine. You press one number, and the machine gives the drink with that number. In Python, a choice like this is written with `match`. Other languages often call it a switch.\n\nAfter `match` comes the value to check. Each `case` holds one pattern. The program checks the cases from top to bottom and runs the first block that matches.\n\n`case _` matches any value. It is used at the end for all other values, and it is optional.\n\nIn the example, `choice` is 2. Line 3 does not match, line 5 matches, so Tea is printed. After that the program goes straight to line 9.",
        },
        code: `choice = 2
match choice:
    case 1:
        print("Water")
    case 2:
        print("Tea")
    case _:
        print("No drink")
print("Thank you")`,
      },
      {
        title: { id: "Bagaimana nilai dibandingkan", en: "How values are compared" },
        body: {
          id: "Untuk angka dan teks, `case` membandingkan seperti `==`. Teks tidak diubah menjadi angka, jadi `\"2\"` tidak cocok dengan `case 2`.\n\nHuruf besar dan kecil juga dibedakan. `\"yes\"` tidak cocok dengan `case \"Yes\"`. Kalau tidak ada yang cocok dan tidak ada `case _`, `match` tidak melakukan apa pun dan tidak menimbulkan error.\n\nPada contoh, `answer` adalah teks. Baris 3 tidak cocok karena berisi angka, jadi program masuk ke `case _`. Ini sering terjadi dengan data dari `input()`, yang selalu berupa teks.",
          en: "For numbers and text, a `case` compares like `==`. Text is not turned into a number, so `\"2\"` does not match `case 2`.\n\nUppercase and lowercase are different too. `\"yes\"` does not match `case \"Yes\"`. When nothing matches and there is no `case _`, the `match` does nothing and raises no error.\n\nIn the example, `answer` is text. Line 3 does not match because it holds a number, so the program goes to `case _`. This happens often with data from `input()`, which is always text.",
        },
        code: `answer = "2"
match answer:
    case 2:
        print("number")
    case _:
        print("no match")`,
      },
      {
        title: { id: "Hanya satu case yang berjalan", en: "Only one case runs" },
        body: {
          id: "Setelah satu blok `case` selesai, program keluar dari `match`. Blok `case` di bawahnya tidak ikut berjalan, dan kamu tidak perlu menulis `break`.\n\nKalau beberapa nilai butuh blok yang sama, gabungkan dengan `|`, yang di sini berarti \"atau\". Jangan memakai kata `or` di dalam pola, karena itu syntax error.\n\nPada contoh, `day` bernilai 6. Baris 5 cocok karena 6 ada di `6 | 7`. Baris 6 mencetak Weekend dan baris 7 mengubah `day` menjadi 1. `match` tidak memilih ulang, jadi Monday tidak dicetak. Baris 8 lalu mencetak 1.",
          en: "When one `case` block ends, the program leaves the `match`. The blocks of the cases below it do not run, and you do not need to write `break`.\n\nWhen several values need the same block, join them with `|`, which means \"or\" here. Do not use the word `or` inside a pattern, because that is a syntax error.\n\nIn the example, `day` is 6. Line 5 matches because 6 is in `6 | 7`. Line 6 prints Weekend and line 7 changes `day` to 1. The `match` does not choose again, so Monday is not printed. Line 8 then prints 1.",
        },
        code: `day = 6
match day:
    case 1:
        print("Monday")
    case 6 | 7:
        print("Weekend")
        day = 1
print(day)`,
      },
      {
        title: { id: "Nama dan syarat tambahan di case", en: "Names and extra conditions in a case" },
        body: {
          id: "Kalau kamu menulis nama biasa di `case`, Python tidak membandingkan. Nama itu cocok dengan nilai apa pun dan menyimpan nilainya. Jadi `case n` menyimpan nilai yang diperiksa ke `n`.\n\nKamu bisa menambah syarat dengan `if`, misalnya `case n if n > 10`. Blok ini hanya berjalan kalau syaratnya benar. Kalau salah, program lanjut ke `case` berikutnya.\n\nPada contoh, `size` bernilai 12. Baris 3 tidak cocok. Baris 5 menyimpan 12 ke `n`, dan 12 > 10 benar, jadi baris 6 mencetak `Large 12`.\n\nJebakannya: kalau kamu punya konstanta `LIMIT = 10`, `case LIMIT` tidak membandingkan dengan 10. Sebagai `case` terakhir, ia mengisi ulang `LIMIT`. Di atas `case` lain, ia menimbulkan syntax error. Tulis angkanya langsung, atau pakai `case n if n == LIMIT`.",
          en: "When you write a plain name in a `case`, Python does not compare. The name matches any value and stores it. So `case n` stores the checked value in `n`.\n\nYou can add a condition with `if`, for example `case n if n > 10`. The block runs only when the condition is true. When it is false, the program goes on to the next `case`.\n\nIn the example, `size` is 12. Line 3 does not match. Line 5 stores 12 in `n`, and 12 > 10 is true, so line 6 prints `Large 12`.\n\nThe trap: if you have a constant `LIMIT = 10`, `case LIMIT` does not compare with 10. As the last `case`, it assigns `LIMIT` again. Above another `case`, it is a syntax error. Write the number itself, or use `case n if n == LIMIT`.",
        },
        code: `size = 12
match size:
    case 0:
        print("Empty")
    case n if n > 10:
        print("Large", n)
    case _:
        print("Small")`,
      },
      {
        title: { id: "Daftar periksa", en: "Checklist" },
        body: {
          id: "Saat menelusuri `match`, cari dulu nilainya. Lalu periksa `case` dari atas dan berhenti di yang pertama cocok. Perhatikan beda angka dan teks. Kalau ada `if` di `case`, periksa juga syaratnya.\n\nJalankan hanya blok itu, lalu lanjut ke baris setelah `match`. Kalau tidak ada yang cocok, lanjut tanpa menjalankan apa pun.\n\nTaruh `case _` di paling akhir. Kalau ditaruh di atas `case` lain, Python menolak programnya dengan syntax error.\n\nPakai `match` saat satu nilai dibandingkan dengan beberapa nilai tetap. Untuk rentang angka atau kondisi dengan beberapa variabel, `if` dan `elif` biasanya lebih jelas. `match` ada sejak Python 3.10.",
          en: "When you trace a `match`, find the value first. Then check the cases from the top and stop at the first one that matches. Mind the difference between numbers and text. If a `case` has an `if`, check its condition too.\n\nRun only that block, then continue with the line after the `match`. If nothing matches, continue without running anything.\n\nPut `case _` at the very end. If it sits above another `case`, Python rejects the program with a syntax error.\n\nUse `match` when one value is compared with several fixed values. For number ranges or conditions with several variables, `if` and `elif` are usually clearer. `match` exists since Python 3.10.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "python-conditional-3-weekday",
      prompt: predict,
      explanation: {
        id: "case 3 cocok, jadi Wed dicetak dan day menjadi 4. Setelah blok itu selesai, program keluar dari match. case 4 tidak diperiksa lagi walaupun day sekarang 4. Baris terakhir memakai nilai baru dan mencetak Done 4.",
        en: "case 3 matches, so Wed is printed and day becomes 4. When that block ends, the program leaves the match. case 4 is not checked anymore even though day is now 4. The last line uses the new value and prints Done 4.",
      },
      task: {
        type: "output",
        code: `day = 3
match day:
    case 1:
        print("Mon")
    case 3:
        print("Wed")
        day = 4
    case 4:
        print("Thu")
    case _:
        print("Other")
print("Done", day)`,
      },
    },
    {
      ...base,
      id: "python-conditional-3-text-or-number",
      prompt: { id: "Apa output program ini?", en: "What does this program print?" },
      code: `value = "3"
match value:
    case 3:
        print("Number")
    case "three":
        print("Word")
    case _:
        print("Unknown")`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "Number", en: "Number" },
            { id: "Word", en: "Word" },
            { id: "Number, lalu Unknown", en: "Number, then Unknown" },
            { id: "Unknown", en: "Unknown" },
          ],
        },
      ],
      explanation: {
        id: "case membandingkan seperti ==, jadi teks \"3\" tidak sama dengan angka 3. \"3\" juga tidak sama dengan \"three\". Karena tidak ada yang cocok sebelumnya, case _ berjalan.",
        en: "A case compares like ==, so the text \"3\" is not equal to the number 3. \"3\" is not equal to \"three\" either. Nothing before it matches, so case _ runs.",
      },
      task: { type: "choice", answers: [3] },
    },
    {
      ...base,
      id: "python-conditional-3-month",
      prompt: fill,
      explanation: {
        id: "month bernilai 9, dan 9 ada di pola 4 | 6 | 9 | 11, jadi blok itu berjalan. Tepat setelah baris 9, note masih \"long\" karena baris 10 belum dijalankan. Baris 11 berada di luar match dan menambah days menjadi 31.",
        en: "month is 9, and 9 is in the pattern 4 | 6 | 9 | 11, so that block runs. Right after line 9, note is still \"long\" because line 10 has not run yet. Line 11 is outside the match and raises days to 31.",
      },
      task: {
        type: "trace",
        code: `month = 9
days = 31
note = "long"
match month:
    case 2:
        days = 28
        note = "shortest"
    case 4 | 6 | 9 | 11:
        days = 30
        note = "short"
days = days + 1`,
        checkpoints: [
          { line: 9, visit: 1, variables: ["days", "note"] },
          { line: 10, visit: 1, variables: ["days", "note"] },
          { line: 11, visit: 1, variables: ["days", "note"] },
        ],
      },
    },
    {
      ...base,
      id: "python-conditional-3-guards",
      prompt: predict,
      explanation: {
        id: "15 tidak sama dengan 10. case berikutnya menyimpan 15 ke n, tetapi 15 > 20 salah, jadi program lanjut. 15 > 10 benar, sehingga medium 15 dicetak. n > 5 juga benar, tetapi hanya case pertama yang cocok yang berjalan. Mengubah x menjadi 10 tidak membuat match memilih ulang, jadi ten tidak dicetak.",
        en: "15 is not equal to 10. The next case stores 15 in n, but 15 > 20 is false, so the program goes on. 15 > 10 is true, so medium 15 is printed. n > 5 is true as well, but only the first matching case runs. Changing x to 10 does not make the match choose again, so ten is not printed.",
      },
      task: {
        type: "output",
        code: `x = 15
match x:
    case 10:
        print("ten")
    case n if n > 20:
        print("large", n)
    case n if n > 10:
        print("medium", n)
        x = 10
    case n if n > 5:
        print("small", n)
    case _:
        print("tiny")
print(x)`,
      },
    },
    {
      ...base,
      id: "python-conditional-3-tier",
      prompt: fill,
      explanation: {
        id: "tier bernilai 2, jadi hanya blok case 2 yang berjalan. total menjadi 5 + 10 = 15, lalu tier menjadi 1. case 1 tidak ikut berjalan, jadi total tidak ditambah 1. Baris terakhir menghitung 15 * 2 + 1 = 31.",
        en: "tier is 2, so only the block of case 2 runs. total becomes 5 + 10 = 15, then tier becomes 1. case 1 does not run as well, so 1 is not added to total. The last line computes 15 * 2 + 1 = 31.",
      },
      task: {
        type: "trace",
        code: `total = 5
tier = 2
match tier:
    case 3:
        total += 100
    case 2:
        total += 10
        tier = 1
    case 1:
        total += 1
    case _:
        total = -1
total = total * 2 + tier`,
        checkpoints: [
          { line: 7, visit: 1, variables: ["total", "tier"] },
          { line: 8, visit: 1, variables: ["total", "tier"] },
          { line: 13, visit: 1, variables: ["total", "tier"] },
        ],
      },
    },
    {
      ...base,
      id: "python-conditional-3-shipping",
      prompt: {
        id: "Perbaiki shipping_cost(zone). Ongkos untuk zona \"A\" dan \"B\" adalah 6, zona \"C\" adalah 12, dan zona \"D\" adalah 25. Teks lain menghasilkan -1. Huruf kecil dihitung sebagai teks lain. zone selalu berupa teks.",
        en: "Fix shipping_cost(zone). Zones \"A\" and \"B\" cost 6, zone \"C\" costs 12 and zone \"D\" costs 25. Any other text gives -1. Lowercase letters count as other text. zone is always text.",
      },
      starter: `def shipping_cost(zone):
    match zone:
        case "A":
            return 6
        case "C":
            return 12
        case _:
            return 25`,
      solution: `def shipping_cost(zone):
    match zone:
        case "A" | "B":
            return 6
        case "C":
            return 12
        case "D":
            return 25
        case _:
            return -1`,
      explanation: {
        id: "case _ menangkap semua nilai yang belum cocok, jadi kode lama memberi 25 untuk \"B\" dan juga untuk zona yang tidak ada. Gabungkan \"A\" dan \"B\" dengan |, beri \"D\" case sendiri, dan sisakan case _ untuk -1.",
        en: "case _ catches every value that has not matched yet, so the old code gave 25 for \"B\" and also for zones that do not exist. Join \"A\" and \"B\" with |, give \"D\" its own case, and keep case _ for -1.",
      },
      task: {
        type: "code",
        tests: [
          { call: 'shipping_cost("B")', expected: "6" },
          { call: 'shipping_cost("C")', expected: "12" },
          { call: '[shipping_cost("A"), shipping_cost("D")]', expected: "[6, 25]", hidden: true },
          { call: '[shipping_cost("E"), shipping_cost("")]', expected: "[-1, -1]", hidden: true },
          { call: 'shipping_cost("a")', expected: "-1", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-conditional-3-no-match",
      prompt: predict,
      ...varying(
        8,
        (int) => int(4, 40),
        (status) => ({
          explanation: {
            id: `Tidak ada case yang cocok dengan ${status} dan tidak ada case _, jadi match tidak melakukan apa pun. Itu bukan error. label tetap "unset".`,
            en: `No case matches ${status} and there is no case _, so the match does nothing. That is not an error. label stays "unset".`,
          },
          task: {
            type: "output",
            code: `status = ${status}
label = "unset"
match status:
    case 1:
        label = "new"
    case 2:
        label = "sent"
    case 3:
        label = "done"
print(label, status)`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-conditional-3-remainder",
      prompt: predict,
      ...varying(
        7,
        (int) => int(3, 40),
        (q) => {
          const number = 3 * q + 2;
          return {
            explanation: {
              id: `match memeriksa hasil ekspresi setelahnya, yaitu ${number} % 3 = 2, bukan ${number}. Jadi case 2 yang berjalan. number sendiri tidak berubah.`,
              en: `match checks the result of the expression after it, ${number} % 3 = 2, not ${number}. So case 2 runs. number itself does not change.`,
            },
            task: {
              type: "output",
              code: `number = ${number}
match number % 3:
    case 0:
        print("red team", number)
    case 1:
        print("green team", number)
    case 2:
        print("blue team", number)
    case _:
        print("no team", number)`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "python-conditional-3-capture",
      prompt: predict,
      ...varying(
        17,
        (int) => int(3, 40),
        (code) => ({
          explanation: {
            id: `case other adalah nama, jadi cocok dengan nilai apa pun dan menyimpan ${code} di other. Variabel itu tetap ada setelah match. Menambah other menjadi ${code + 1} tidak mengubah code.`,
            en: `case other is a name, so it matches any value and stores ${code} in other. That variable still exists after the match. Raising other to ${code + 1} does not change code.`,
          },
          task: {
            type: "output",
            code: `code = ${code}
match code:
    case 1:
        print("one")
    case 2:
        print("two")
    case other:
        print("unknown", other)
other = other + 1
print(other, code)`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-conditional-3-two-matches",
      prompt: fill,
      ...varying(
        12,
        (int) => int(1, 40),
        (score) => ({
          explanation: {
            id: `match pertama masuk di case 1: score menjadi ${score + 5} dan stage menjadi 2. match kedua adalah pemeriksaan baru yang membaca stage sekarang, yaitu 2, sehingga score menjadi ${(score + 5) * 2}.`,
            en: `The first match enters case 1: score becomes ${score + 5} and stage becomes 2. The second match is a new check that reads the current stage, 2, so score becomes ${(score + 5) * 2}.`,
          },
          task: {
            type: "trace",
            code: `stage = 1
score = ${score}
match stage:
    case 1:
        score = score + 5
        stage = 2
    case 2:
        score = 0
match stage:
    case 1:
        score = -1
    case 2:
        score = score * 2`,
            checkpoints: [
              { line: 6, visit: 1, variables: ["score", "stage"] },
              { line: 13, visit: 1, variables: ["score", "stage"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-conditional-3-if-in-case",
      prompt: fill,
      ...varying(
        [4, 15],
        (int) => [int(2, 9), int(13, 22)],
        ([start, hour]) => ({
          explanation: {
            id: `kind cocok dengan "car", jadi fee menjadi ${start + 6}. if di dalam case itu benar karena ${hour} > 12, sehingga fee menjadi ${(start + 6) * 2}. case "bike" tidak berjalan, lalu total adalah ${(start + 6) * 2} + ${hour} = ${(start + 6) * 2 + hour}.`,
            en: `kind matches "car", so fee becomes ${start + 6}. The if inside that case is true because ${hour} > 12, so fee becomes ${(start + 6) * 2}. case "bike" does not run, and total is ${(start + 6) * 2} + ${hour} = ${(start + 6) * 2 + hour}.`,
          },
          task: {
            type: "trace",
            code: `hour = ${hour}
fee = ${start}
kind = "car"
match kind:
    case "car":
        fee = fee + 6
        if hour > 12:
            fee = fee * 2
    case "bike":
        fee = 1
total = fee + hour`,
            checkpoints: [
              { line: 6, visit: 1, variables: ["fee"] },
              { line: 8, visit: 1, variables: ["fee"] },
              { line: 11, visit: 1, variables: ["fee", "total"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-conditional-3-constant-name",
      prompt: { id: "Apa output program ini?", en: "What does this program print?" },
      code: `LIMIT = 10
value = 3
match value:
    case LIMIT:
        print("limit", LIMIT)`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "Tidak ada output", en: "No output" },
            { id: "limit 3", en: "limit 3" },
            { id: "limit 10", en: "limit 10" },
            { id: "Syntax error", en: "A syntax error" },
          ],
        },
      ],
      explanation: {
        id: "Nama biasa di case tidak membandingkan. LIMIT cocok dengan nilai apa pun dan diisi ulang dengan 3, jadi yang dicetak limit 3. Karena ini case terakhir, Python tidak menolaknya.",
        en: "A plain name in a case does not compare. LIMIT matches any value and is assigned 3, so limit 3 is printed. Because it is the last case, Python does not reject it.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "python-conditional-3-guard-order",
      prompt: {
        id: "Untuk nilai n yang mana program ini mencetak big?",
        en: "For which value of n does this program print big?",
      },
      code: `match n:
    case x if x % 2 == 0:
        print("even")
    case x if x > 10:
        print("big")
    case _:
        print("other")`,
      choices: [
        {
          prompt: { id: "Nilai n", en: "Value of n" },
          options: [
            { id: "12", en: "12" },
            { id: "8", en: "8" },
            { id: "15", en: "15" },
            { id: "7", en: "7" },
          ],
        },
      ],
      explanation: {
        id: "big butuh syarat pertama salah dan syarat kedua benar: ganjil dan lebih dari 10, yaitu 15. 12 juga lebih dari 10, tetapi genap, jadi sudah diambil case pertama.",
        en: "big needs the first condition false and the second true: odd and above 10, which is 15. 12 is also above 10, but it is even, so the first case takes it.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "python-conditional-3-days-in-month",
      prompt: {
        id: "Lengkapi days_in_month(month) memakai match. Bulan 2 menghasilkan 28. Bulan 4, 6, 9, dan 11 menghasilkan 30. Bulan lain dari 1 sampai 12 menghasilkan 31. Angka di luar 1 sampai 12 menghasilkan -1. month adalah bilangan bulat.",
        en: "Complete days_in_month(month) with a match. Month 2 gives 28. Months 4, 6, 9 and 11 give 30. The other months from 1 to 12 give 31. A number outside 1 to 12 gives -1. month is a whole number.",
      },
      starter: `def days_in_month(month):
    return 31`,
      solution: `def days_in_month(month):
    match month:
        case 2:
            return 28
        case 4 | 6 | 9 | 11:
            return 30
        case 1 | 3 | 5 | 7 | 8 | 10 | 12:
            return 31
        case _:
            return -1`,
      explanation: {
        id: "Gabungkan bulan yang hasilnya sama dengan |. Bulan 31 hari perlu case sendiri, karena case _ dipakai untuk angka yang tidak sah.",
        en: "Join months with the same result with |. The 31 day months need their own case, because case _ is for invalid numbers.",
      },
      task: {
        type: "code",
        tests: [
          { call: "days_in_month(2)", expected: "28" },
          { call: "days_in_month(9)", expected: "30" },
          { call: "[days_in_month(1), days_in_month(7), days_in_month(8), days_in_month(12)]", expected: "[31, 31, 31, 31]", hidden: true },
          { call: "[days_in_month(4), days_in_month(6), days_in_month(11)]", expected: "[30, 30, 30]", hidden: true },
          { call: "[days_in_month(0), days_in_month(13), days_in_month(-2)]", expected: "[-1, -1, -1]", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-conditional-3-apply-command",
      prompt: {
        id: "Lengkapi apply_command(command, count) memakai match. \"add\" menghasilkan count + 1. \"sub\" menghasilkan count - 1, tetapi tidak boleh di bawah 0. \"double\" menghasilkan count * 2. \"reset\" menghasilkan 0. Perintah lain menghasilkan count tanpa perubahan. count adalah bilangan bulat 0 atau lebih.",
        en: "Complete apply_command(command, count) with a match. \"add\" gives count + 1. \"sub\" gives count - 1, but never below 0. \"double\" gives count * 2. \"reset\" gives 0. Any other command gives count unchanged. count is a whole number, 0 or more.",
      },
      starter: `def apply_command(command, count):
    return count`,
      solution: `def apply_command(command, count):
    match command:
        case "add":
            return count + 1
        case "sub":
            if count > 0:
                return count - 1
            return 0
        case "double":
            return count * 2
        case "reset":
            return 0
        case _:
            return count`,
      explanation: {
        id: "Satu case boleh berisi if. Di sini \"sub\" harus berhenti di 0. case _ mengembalikan count apa adanya untuk perintah yang tidak dikenal.",
        en: "A case may contain an if. Here \"sub\" has to stop at 0. case _ returns count as it is for an unknown command.",
      },
      task: {
        type: "code",
        tests: [
          { call: "apply_command(\"add\", 4)", expected: "5" },
          { call: "apply_command(\"double\", 6)", expected: "12" },
          { call: "[apply_command(\"sub\", 3), apply_command(\"sub\", 0)]", expected: "[2, 0]", hidden: true },
          { call: "apply_command(\"reset\", 9)", expected: "0", hidden: true },
          { call: "[apply_command(\"jump\", 7), apply_command(\"ADD\", 7)]", expected: "[7, 7]", hidden: true },
        ],
      },
    },
  ],
};
