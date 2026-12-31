import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "variables-1" };
const predict = {
  id: "Tulis semua output program, satu baris per print().",
  en: "Write everything the program prints, one line per print().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const variables1: LevelContent = {
  lesson: {
    level: "variables-1",
    sections: [
      {
        title: { id: "Variabel itu label pada nilai", en: "A variable is a label on a value" },
        body: {
          id: "Bayangkan label nama yang kamu tempel pada sebuah barang. Labelnya adalah nama variabel, dan barangnya adalah nilai. Saat kamu butuh nilainya, kamu cukup menyebut namanya.\n\nDi Python, kamu menempelkan label dengan tanda `=`, misalnya `age = 20`. Ini disebut assignment. Tidak ada kata khusus untuk membuat variabel. Assignment pertama langsung membuatnya.\n\nSatu nama hanya menunjuk satu nilai pada satu waktu. Kalau kamu mengisinya lagi dengan `age = 21`, label itu pindah ke nilai baru. Nama itu tidak menyimpan riwayat. Jika kamu masih butuh nilai lama, simpan dulu dengan nama lain.\n\nNama yang belum pernah diisi tidak bisa dibaca. Program berhenti dengan `NameError`. Huruf besar dan kecil juga dibedakan, jadi `Age` dan `age` adalah dua nama yang berbeda.",
          en: "Picture a name tag that you stick on an object. The tag is the variable name, and the object is the value. When you need the value, you just say its name.\n\nIn Python you attach the tag with the `=` sign, for example `age = 20`. This is called an assignment. There is no special word for creating a variable. The first assignment creates it.\n\nOne name refers to only one value at a time. When you assign again with `age = 21`, the tag moves to the new value. The name keeps no history. If you still need the old value, save it under another name first.\n\nA name that was never assigned cannot be read. The program stops with a `NameError`. Uppercase and lowercase are different too, so `Age` and `age` are two different names.",
        },
      },
      {
        title: { id: "Kanan dulu, baru kiri", en: "Right side first, then left" },
        body: {
          id: "Tanda `=` bukan berarti \"sama dengan\" seperti di matematika. Artinya: hitung bagian kanan, lalu simpan hasilnya ke nama di bagian kiri.\n\nKarena itu `coins = coins + 6` masuk akal. Program membaca nilai `coins` yang sekarang, menambah 6, lalu menaruh hasilnya kembali ke `coins`.\n\nProgram berjalan dari atas ke bawah. Setiap baris memakai nilai pada saat baris itu dijalankan. Pada program di bawah, baris 2 mencetak 12. Baris 3 mengubah `coins` menjadi 18. Baris 4 mencetak 18. Output baris 2 yang sudah tercetak tidak ikut berubah.",
          en: "The `=` sign does not mean \"equals\" as in maths. It means: work out the right side, then store the result under the name on the left.\n\nThat is why `coins = coins + 6` makes sense. The program reads the current value of `coins`, adds 6 and puts the result back into `coins`.\n\nA program runs from top to bottom. Each line uses the values at the moment it runs. In the program below, line 2 prints 12. Line 3 changes `coins` to 18. Line 4 prints 18. What line 2 already printed does not change.",
        },
        code: `coins = 12
print(coins)
coins = coins + 6
print(coins)`,
      },
      {
        title: { id: "Dua nama tidak saling terikat", en: "Two names are not tied together" },
        body: {
          id: "Saat kamu menulis `b = a`, program membaca nilai `a` lalu memberi nilai itu nama kedua, yaitu `b`. Kedua nama tidak saling terikat.\n\nLihat jejak program ini. Baris 1 memberi `a` nilai 4. Baris 2 memberi `b` nilai yang sama, yaitu 4. Baris 3 memindahkan `a` ke nilai 9. `b` tidak ikut pindah, jadi baris 4 mencetak `9 4`.\n\nKesalahan yang sering terjadi adalah menganggap `b` akan selalu mengikuti `a`. Tidak. `=` hanya bekerja sekali, pada saat baris itu dijalankan. Hal yang sama berlaku untuk hasil hitungan. Jika `total = a + 1`, mengisi ulang `a` belakangan tidak mengubah `total`.",
          en: "When you write `b = a`, the program reads the value of `a` and gives that value a second name, `b`. The two names are not tied together.\n\nFollow this program. Line 1 gives `a` the value 4. Line 2 gives `b` the same value, 4. Line 3 moves `a` to the value 9. `b` does not move along, so line 4 prints `9 4`.\n\nA common mistake is to think that `b` will always follow `a`. It will not. `=` works only once, when the line runs. The same is true for calculated results. If `total = a + 1`, assigning `a` again later does not change `total`.",
        },
        code: `a = 4
b = a
a = 9
print(a, b)`,
      },
      {
        title: { id: "Menukar dua nilai", en: "Swapping two values" },
        body: {
          id: "Kamu punya dua gelas berisi jus berbeda dan ingin menukar isinya. Kalau langsung dituang, jusnya tercampur. Kamu butuh gelas ketiga yang kosong.\n\nDi program, masalahnya mirip. Kalau kamu menulis `x = y` lalu `y = x`, nilai lama `x` sudah hilang di langkah pertama. Kedua variabel akan berisi nilai lama `y`.\n\nCara pertama memakai variabel sementara. Di program bawah, `temp` menyimpan 1, `x` menjadi 2, lalu `y` mengambil 1 dari `temp`. Baris 6 mencetak `2 1`.\n\nCara kedua lebih umum di Python: `x, y = y, x`. Bagian kanan membaca kedua nilai lebih dulu, baru keduanya diisikan. Baris 7 menukar lagi, sehingga baris 8 mencetak `1 2`.",
          en: "You have two glasses with different juice and want to swap them. If you pour one straight into the other, they mix. You need a third, empty glass.\n\nA program has a similar problem. If you write `x = y` and then `y = x`, the old value of `x` is already gone after the first step. Both variables end up with the old value of `y`.\n\nThe first way uses a temporary variable. In the program below, `temp` saves 1, `x` becomes 2, then `y` takes 1 from `temp`. Line 6 prints `2 1`.\n\nThe second way is more common in Python: `x, y = y, x`. The right side reads both values first, and only then are both assigned. Line 7 swaps again, so line 8 prints `1 2`.",
        },
        code: `x = 1
y = 2
temp = x
x = y
y = temp
print(x, y)
x, y = y, x
print(x, y)`,
      },
      {
        title: { id: "Checklist sebelum menebak output", en: "Checklist before you predict output" },
        body: {
          id: "Buat tabel kecil dengan satu kolom per variabel. Jalankan program baris demi baris, dan perbarui hanya kolom yang ada di sebelah kiri `=`.\n\nHitung bagian kanan memakai isi tabel saat itu. Jangan memakai nilai dari baris yang belum dijalankan.\n\nSaat ada `print()`, tulis nilai yang berlaku pada saat itu, bukan nilai terakhir di akhir program.\n\nIngat bahwa mengisi ulang satu nama tidak mengubah nama lain. Untuk menukar nilai, simpan dulu nilai lamanya, atau tukar keduanya dalam satu baris.",
          en: "Draw a small table with one column per variable. Run the program line by line, and update only the column that is on the left of `=`.\n\nWork out the right side with what the table holds at that moment. Do not use values from lines that have not run yet.\n\nAt a `print()`, write down the value at that moment, not the final value at the end of the program.\n\nRemember that assigning one name again does not change another name. To swap values, save the old value first, or swap both on one line.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "python-variables-1-latest-value",
      prompt: predict,
      explanation: {
        id: "Setiap print mencetak nilai score pada saat baris itu dijalankan. print pertama mencetak 12. Setelah itu score menjadi 20, lalu 20 + 7 = 27, jadi print kedua mencetak 27.",
        en: "Each print shows the value score has at the moment the line runs. The first print shows 12. After that score becomes 20 and then 20 + 7 = 27, so the second print shows 27.",
      },
      task: {
        type: "output",
        code: `score = 12
print(score)
score = 20
score = score + 7
print(score)`,
      },
    },
    {
      ...base,
      id: "python-variables-1-second-name",
      prompt: { id: "Apa output program ini?", en: "What does this program print?" },
      code: `price = 6
saved = price
price = 11
print(price, saved)`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "11 11", en: "11 11" },
            { id: "11 6", en: "11 6" },
            { id: "6 6", en: "6 6" },
            { id: "6 11", en: "6 11" },
          ],
        },
      ],
      explanation: {
        id: "Baris 2 memberi saved nilai 6, bukan mengikat saved pada price. Saat price diisi ulang dengan 11, saved tetap 6.",
        en: "Line 2 gives saved the value 6. It does not tie saved to price. When price is assigned 11, saved stays 6.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "python-variables-1-order",
      prompt: fill,
      explanation: {
        id: "Baris dijalankan dari atas ke bawah, dan ruas kanan dihitung dengan nilai saat itu. y menjadi 7, x menjadi 14, lalu y menjadi 9. Perubahan x di baris 3 tidak menghitung ulang baris 2 dengan sendirinya.",
        en: "Lines run from top to bottom, and the right side uses the values of that moment. y becomes 7, x becomes 14, then y becomes 9. Changing x on line 3 does not run line 2 again.",
      },
      task: {
        type: "trace",
        code: `x = 3
y = x + 4
x = y * 2
y = x - 5`,
        checkpoints: [
          { line: 2, visit: 1, variables: ["x", "y"] },
          { line: 3, visit: 1, variables: ["x", "y"] },
          { line: 4, visit: 1, variables: ["x", "y"] },
        ],
      },
    },
    {
      ...base,
      id: "python-variables-1-two-swaps",
      prompt: predict,
      explanation: {
        id: "left = right menimpa nilai 4 sebelum sempat disimpan, sehingga keduanya menjadi 9. Baris 7 membaca kedua nilai di kanan lebih dulu, baru mengisi variabel, jadi top dan bottom benar-benar tertukar.",
        en: "left = right overwrites 4 before it is saved anywhere, so both become 9. Line 7 reads both values on the right first and only then assigns, so top and bottom really swap.",
      },
      task: {
        type: "output",
        code: `left = 4
right = 9
left = right
right = left
top = 5
bottom = 6
top, bottom = bottom, top
print(left, right)
print(top, bottom)`,
      },
    },
    {
      ...base,
      id: "python-variables-1-temp",
      prompt: fill,
      explanation: {
        id: "temp menyimpan nilai lama a, yaitu 6. a mengambil nilai b, lalu b mengambil nilai lama a dari temp. Baris 7 menghitung 6 + 2 = 8 untuk a, tetapi temp tetap 6 karena tidak ada baris yang mengisinya lagi.",
        en: "temp keeps the old value of a, which is 6. a takes the value of b, then b takes the old value of a from temp. Line 7 works out 6 + 2 = 8 for a, but temp stays 6 because no line assigns it again.",
      },
      task: {
        type: "trace",
        code: `a = 6
b = 2
temp = a
a = b
b = temp
c = a
a = b + c`,
        checkpoints: [
          { line: 4, visit: 1, variables: ["a", "b", "temp"] },
          { line: 5, visit: 1, variables: ["a", "b"] },
          { line: 7, visit: 1, variables: ["a", "b", "c", "temp"] },
        ],
      },
    },
    {
      ...base,
      id: "python-variables-1-rotate",
      prompt: {
        id: "rotate harus menggeser nilai ke kanan: b mendapat nilai lama a, c mendapat nilai lama b, dan a mendapat nilai lama c. a, b, dan c adalah bilangan bulat 0 sampai 9. Baris return menggabungkan ketiganya menjadi satu angka, jadi jangan diubah. Perbaiki tiga baris assignment-nya.",
        en: "rotate must shift the values right: b gets the old a, c gets the old b, and a gets the old c. a, b and c are whole numbers from 0 to 9. The return line joins the three into one number, so leave it as it is. Fix the three assignment lines.",
      },
      starter: `def rotate(a, b, c):
    a = c
    c = b
    b = a
    return a * 100 + b * 10 + c`,
      solution: `def rotate(a, b, c):
    a, b, c = c, a, b
    return a * 100 + b * 10 + c`,
      explanation: {
        id: "Saat b = a dijalankan, a sudah berisi nilai c, jadi nilai lama a hilang. Isi ketiganya dalam satu baris dengan a, b, c = c, a, b, atau simpan dulu nilai a di variabel sementara.",
        en: "By the time b = a runs, a already holds the value of c, so the old a is lost. Assign all three on one line with a, b, c = c, a, b, or save a in a temporary variable first.",
      },
      task: {
        type: "code",
        tests: [
          { call: "rotate(1, 2, 3)", expected: "312" },
          { call: "rotate(4, 5, 6)", expected: "645" },
          { call: "rotate(0, 7, 2)", expected: "207", hidden: true },
          { call: "rotate(9, 1, 4)", expected: "491", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-variables-1-doubling",
      prompt: predict,
      ...varying(
        [4],
        (int) => [int(2, 40)],
        ([a]) => ({
          explanation: {
            id: `n = n + n membaca n yang sekarang di kedua sisi +. Pertama ${a} + ${a} = ${a * 2}, lalu ${a * 2} + ${a * 2} = ${a * 4}, bukan ${a * 3}. Assignment terakhir mengurangi nilai awal satu kali: ${a * 4} - ${a} = ${a * 3}.`,
            en: `n = n + n reads the current n on both sides of +. First ${a} + ${a} = ${a * 2}, then ${a * 2} + ${a * 2} = ${a * 4}, not ${a * 3}. The last assignment takes the first value off once: ${a * 4} - ${a} = ${a * 3}.`,
          },
          task: {
            type: "output",
            code: `n = ${a}
n = n + n
print(n)
n = n + n
print(n)
n = n - ${a}
print(n)`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-variables-1-quotes",
      prompt: predict,
      ...varying(
        [17, 5],
        (int) => [int(8, 40), int(2, 9)],
        ([a, b]) => ({
          explanation: {
            id: `Teks di dalam tanda kutip dicetak apa adanya, jadi baris pertama adalah age + ${b}. Tanpa kutip, age dibaca sebagai variabel: ${a} + ${b} = ${a + b}. Tidak ada tanda =, sehingga age tetap ${a}.`,
            en: `Text inside quotes is printed as it is, so the first line is age + ${b}. Without quotes, age is read as a variable: ${a} + ${b} = ${a + b}. There is no = sign, so age stays ${a}.`,
          },
          task: {
            type: "output",
            code: `age = ${a}
print("age + ${b}")
print(age + ${b})
print(age)`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-variables-1-together-or-one-by-one",
      prompt: predict,
      ...varying(
        [3, 4],
        (int) => [int(1, 9), int(1, 9)],
        ([a, gap]) => {
          const b = a + gap;
          return {
            explanation: {
              id: `a, b = b, a + b menghitung seluruh ruas kanan dulu, jadi a + b memakai a lama: ${a} + ${b} = ${a + b}. Kalau ditulis dua baris, c sudah berisi ${b} saat d dihitung, sehingga d = ${b} + ${b} = ${b * 2}.`,
              en: `a, b = b, a + b works out the whole right side first, so a + b uses the old a: ${a} + ${b} = ${a + b}. Written as two lines, c already holds ${b} when d is computed, so d = ${b} + ${b} = ${b * 2}.`,
            },
            task: {
              type: "output",
              code: `a = ${a}
b = ${b}
a, b = b, a + b
print(a, b)
c = ${a}
d = ${b}
c = d
d = c + d
print(c, d)`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "python-variables-1-running-total",
      prompt: fill,
      ...varying(
        [6, 3, 15],
        (int) => [int(1, 9), int(1, 9), int(10, 20)],
        ([a, b, c]) => ({
          explanation: {
            id: `total = total + item menambahkan nilai item pada saat itu: ${a}, lalu ${a} + ${b} = ${a + b}. Baris terakhir hanya mengganti item menjadi ${c}. total tidak ikut berubah karena tidak ada baris yang mengisinya lagi.`,
            en: `total = total + item adds the value of item at that moment: ${a}, then ${a} + ${b} = ${a + b}. The last line only changes item to ${c}. total does not change, because no line assigns it again.`,
          },
          task: {
            type: "trace",
            code: `total = 0
item = ${a}
total = total + item
item = ${b}
total = total + item
item = ${c}`,
            checkpoints: [
              { line: 3, visit: 1, variables: ["total", "item"] },
              { line: 5, visit: 1, variables: ["total", "item"] },
              { line: 6, visit: 1, variables: ["total", "item"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-variables-1-arithmetic-swap",
      prompt: fill,
      ...varying(
        [4, 5],
        (int) => [int(1, 9), int(1, 9)],
        ([a, gap]) => {
          const b = a + gap;
          return {
            explanation: {
              id: `a lebih dulu menyimpan jumlahnya, ${a + b}. b = a - b menghasilkan ${a + b} - ${b} = ${a}, yaitu a lama. Lalu a = a - b memakai b yang baru: ${a + b} - ${a} = ${b}. Kedua nilai tertukar tanpa variabel ketiga, karena setiap baris memakai nilai terbaru.`,
              en: `a first holds the sum, ${a + b}. b = a - b gives ${a + b} - ${b} = ${a}, which is the old a. Then a = a - b uses the new b: ${a + b} - ${a} = ${b}. The two values are swapped without a third variable, because each line uses the newest values.`,
            },
            task: {
              type: "trace",
              code: `a = ${a}
b = ${b}
a = a + b
b = a - b
a = a - b`,
              checkpoints: [
                { line: 3, visit: 1, variables: ["a", "b"] },
                { line: 4, visit: 1, variables: ["a", "b"] },
                { line: 5, visit: 1, variables: ["a", "b"] },
              ],
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "python-variables-1-capital-letter",
      prompt: { id: "Apa yang terjadi saat program ini dijalankan?", en: "What happens when this program runs?" },
      code: `total = 8
print(total)
total = total + 1
print(Total)`,
      choices: [
        {
          prompt: { id: "Perilaku program", en: "Program behavior" },
          options: [
            { id: "Mencetak 8, lalu 9", en: "Prints 8, then 9" },
            { id: "Error sebelum mencetak apa pun", en: "Fails before printing anything" },
            { id: "Mencetak 8, lalu 8", en: "Prints 8, then 8" },
            { id: "Mencetak 8, lalu berhenti dengan error", en: "Prints 8, then stops with an error" },
          ],
        },
      ],
      explanation: {
        id: "Huruf besar dan kecil dibedakan, jadi Total bukan total. Nama Total tidak pernah diisi. Baris 2 sudah mencetak 8, lalu baris 4 berhenti dengan NameError. Python tidak menebak nama yang mirip.",
        en: "Uppercase and lowercase are different, so Total is not total. The name Total was never assigned. Line 2 has already printed 8, then line 4 stops with a NameError. Python does not guess a similar name.",
      },
      task: { type: "choice", answers: [3] },
    },
    {
      ...base,
      id: "python-variables-1-line-order",
      prompt: {
        id: "Dua baris mana yang bisa ditukar posisinya tanpa mengubah output?",
        en: "Which two lines can trade places without changing the output?",
      },
      code: `a = 3
b = 7
a = a + 2
c = a * 3
b = b + 2
print(a, b, c)`,
      choices: [
        {
          prompt: { id: "Baris yang ditukar", en: "Lines to swap" },
          options: [
            { id: "Baris 4 dan 5", en: "Lines 4 and 5" },
            { id: "Baris 3 dan 4", en: "Lines 3 and 4" },
            { id: "Baris 1 dan 3", en: "Lines 1 and 3" },
            { id: "Baris 5 dan 6", en: "Lines 5 and 6" },
          ],
        },
      ],
      explanation: {
        id: "Baris 4 hanya memakai a dan membuat c, sedangkan baris 5 hanya memakai b. Keduanya tidak saling bergantung. Menukar 3 dan 4 membuat c memakai a lama. Menukar 1 dan 3 memakai a sebelum diisi. Menukar 5 dan 6 mencetak b sebelum ditambah.",
        en: "Line 4 only uses a and creates c, while line 5 only uses b. They do not depend on each other. Swapping 3 and 4 makes c use the old a. Swapping 1 and 3 uses a before it is assigned. Swapping 5 and 6 prints b before it is increased.",
      },
      task: { type: "choice", answers: [0] },
    },
    {
      ...base,
      id: "python-variables-1-score-steps",
      prompt: {
        id: "Tulis score_after(score, bonus, penalty). Mulai dari score: tambahkan bonus, lalu kalikan hasilnya dengan 3, lalu kurangi penalty. Kembalikan nilai akhirnya. Hasilnya boleh negatif.",
        en: "Write score_after(score, bonus, penalty). Start from score: add bonus, then multiply the result by 3, then subtract penalty. Return the final value. The result may be negative.",
      },
      starter: `def score_after(score, bonus, penalty):
    return score`,
      solution: `def score_after(score, bonus, penalty):
    score = score + bonus
    score = score * 3
    score = score - penalty
    return score`,
      explanation: {
        id: "Setiap langkah memakai hasil langkah sebelumnya, jadi simpan kembali ke score. Urutannya penting: bonus ikut dikalikan 3, sedangkan penalty tidak.",
        en: "Each step uses the result of the step before, so store it back into score. The order matters: the bonus is tripled too, while the penalty is not.",
      },
      task: {
        type: "code",
        tests: [
          { call: "score_after(5, 1, 2)", expected: "16" },
          { call: "score_after(0, 3, 1)", expected: "8" },
          { call: "score_after(10, 0, 0)", expected: "30", hidden: true },
          { call: "score_after(2, 2, 20)", expected: "-8", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-variables-1-stale-total",
      prompt: {
        id: "discount dipotong dari harga setiap barang, lalu total yang dibayar adalah harga baru dikali count. pay masih mengembalikan total tanpa diskon. Perbaiki. count bisa 0, dan discount tidak pernah lebih besar dari price.",
        en: "discount is taken off the price of each item, and the total to pay is the new price times count. pay still returns the total without the discount. Fix it. count can be 0, and discount is never larger than price.",
      },
      starter: `def pay(price, count, discount):
    total = price * count
    price = price - discount
    return total`,
      solution: `def pay(price, count, discount):
    price = price - discount
    total = price * count
    return total`,
      explanation: {
        id: "total dihitung sekali, pada saat barisnya dijalankan, dengan price lama. Mengubah price sesudahnya tidak menghitung ulang total. Ubah price dulu, baru hitung total.",
        en: "total is computed once, when its line runs, with the old price. Changing price afterwards does not recompute total. Change price first, then compute total.",
      },
      task: {
        type: "code",
        tests: [
          { call: "pay(12, 3, 2)", expected: "30" },
          { call: "pay(5, 4, 0)", expected: "20" },
          { call: "pay(7, 0, 3)", expected: "0", hidden: true },
          { call: "pay(4, 5, 4)", expected: "0", hidden: true },
          { call: "pay(9, 1, 1)", expected: "8", hidden: true },
        ],
      },
    },
  ],
};
