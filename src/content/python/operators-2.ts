import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "operators-2" };
const predict = {
  id: "Tulis semua output program, satu baris per print().",
  en: "Write everything the program prints, one line per print().",
};

export const operators2: LevelContent = {
  lesson: {
    level: "operators-2",
    sections: [
      {
        title: { id: "Pertanyaan ya atau tidak", en: "Yes or no questions" },
        body: {
          id: "Penjaga pintu bioskop bertanya: apakah umurmu cukup? Jawabannya hanya ya atau tidak. Operator perbandingan juga begitu. Hasilnya boolean, yaitu `True` atau `False`.\n\nAda `>`, `<`, `>=`, `<=`, `==` untuk sama, dan `!=` untuk tidak sama. Angka tidak pernah sama dengan teks, jadi `5 == \"5\"` bernilai `False`. Tetapi `5 == 5.0` bernilai `True`, karena keduanya angka dengan nilai yang sama.\n\nPerbandingan bisa dirangkai. `13 <= age < 18` berarti `13 <= age and age < 18`, persis seperti di matematika.\n\nJangan tertukar: satu `=` menyimpan nilai, dua `==` membandingkan.",
          en: "A cinema doorkeeper asks: are you old enough? The answer is only yes or no. Comparison operators work the same way. Their result is a boolean, `True` or `False`.\n\nThere is `>`, `<`, `>=`, `<=`, `==` for equal, and `!=` for not equal. A number is never equal to a text, so `5 == \"5\"` is `False`. But `5 == 5.0` is `True`, because both are numbers with the same value.\n\nComparisons can be chained. `13 <= age < 18` means `13 <= age and age < 18`, just like in maths.\n\nDo not mix them up: one `=` stores a value, two `==` compare.",
        },
        code: `age = 16
print(age >= 17)
print(age == "16")
print(age != 18)
print(13 <= age < 18)`,
      },
      {
        title: { id: "and, or, not dan truth table", en: "and, or, not and truth tables" },
        body: {
          id: "Untuk nilai boolean, `a and b` bernilai true hanya jika keduanya true. `a or b` bernilai true jika minimal satu true. `not a` membalik nilai.\n\nIni truth table-nya, ditulis sebagai kalimat. Untuk `and`: true dan true menghasilkan true, sedangkan tiga kombinasi lain menghasilkan false. Untuk `or`: false dan false menghasilkan false, sedangkan tiga kombinasi lain menghasilkan true.\n\nUrutan pengerjaannya: perbandingan paling dulu, lalu `not`, lalu `and`, dan terakhir `or`. Jadi `not 2 > 1` berarti `not (2 > 1)`, dan `True or False and False` berarti `True or (False and False)`. Pakai tanda kurung agar maksudmu jelas.",
          en: "For boolean values, `a and b` is true only when both are true. `a or b` is true when at least one is true. `not a` flips the value.\n\nHere is the truth table, written as sentences. For `and`: true with true gives true, and the other three combinations give false. For `or`: false with false gives false, and the other three combinations give true.\n\nThe order is: comparisons first, then `not`, then `and`, and last `or`. So `not 2 > 1` means `not (2 > 1)`, and `True or False and False` means `True or (False and False)`. Use parentheses to make your meaning clear.",
        },
        code: `print(True or False and False)
print((True or False) and False)
print(not True or True)
print(not 2 > 1)`,
      },
      {
        title: { id: "Short-circuit", en: "Short-circuit" },
        body: {
          id: "Kalau sisi kiri sudah menentukan hasil, sisi kanan tidak dijalankan sama sekali. `and` berhenti jika kiri dianggap salah. `or` berhenti jika kiri dianggap benar.\n\nDi program bawah, `ask` mencetak sebuah nama, lalu memberikan `answer` sebagai hasilnya lewat `return`. Jadi nama yang tercetak menunjukkan sisi mana yang dijalankan.\n\nBaris 5 mencetak A, lalu berhenti karena hasilnya `False`. B tidak tercetak. Baris 6 mencetak C, lalu harus memeriksa D juga, dan hasilnya `True`. Baris 7 mencetak E dan berhenti di `True`, jadi F tidak tercetak.\n\nIni sering dipakai sebagai pengaman. `n != 0 and 10 / n > 2` aman untuk `n` bernilai 0, karena pembagian tidak pernah dijalankan. Kalau kedua sisi ditukar, program berhenti dengan `ZeroDivisionError`.",
          en: "When the left side already decides the result, the right side does not run at all. `and` stops when the left counts as false. `or` stops when the left counts as true.\n\nIn the program below, `ask` prints a name and then hands back `answer` as its result with `return`. So the printed names show which sides ran.\n\nLine 5 prints A, then stops because the result is `False`. B is not printed. Line 6 prints C, then has to check D too, and the result is `True`. Line 7 prints E and stops at `True`, so F is not printed.\n\nThis is often used as a guard. `n != 0 and 10 / n > 2` is safe when `n` is 0, because the division never runs. If you swapped the two sides, the program would stop with a `ZeroDivisionError`.",
        },
        code: `def ask(name, answer):
    print(name)
    return answer

print(ask("A", False) and ask("B", True))
print(ask("C", False) or ask("D", True))
print(ask("E", True) or ask("F", False))`,
      },
      {
        title: { id: "Nilai yang dikembalikan", en: "The returned value" },
        body: {
          id: "Setiap nilai bisa dianggap benar atau salah. Yang dianggap salah disebut falsy: `False`, angka 0, `None` (nilai khusus yang berarti tidak ada), teks kosong `\"\"`, dan koleksi kosong seperti `[]` dan `{}`. Hampir semua nilai lain truthy.\n\n`and` dan `or` tidak selalu memberi boolean. Mereka memberikan salah satu operand. `or` memberi operand truthy pertama, atau yang terakhir jika tidak ada. `and` memberi operand falsy pertama, atau yang terakhir jika semua truthy. Jadi `\"Ana\" and 42` menghasilkan 42. Sebaliknya, `not` selalu memberi `True` atau `False`.\n\n`or` sering dipakai untuk nilai cadangan, tetapi hati-hati kalau 0 adalah nilai yang sah. Di program bawah, baris 5 mengganti 0 dengan 10. Baris 6 hanya mengganti `None`, jadi hasilnya tetap 0. Bentuk `a if syarat else b` memberi `a` kalau syaratnya benar, dan `b` kalau salah.",
          en: "Every value can count as true or false. The ones that count as false are called falsy: `False`, the number 0, `None` (a special value that means nothing is there), empty text `\"\"`, and empty collections such as `[]` and `{}`. Almost every other value is truthy.\n\n`and` and `or` do not always give a boolean. They give one of their operands. `or` gives the first truthy operand, or the last one if there is none. `and` gives the first falsy operand, or the last one if all are truthy. So `\"Ana\" and 42` gives 42. In contrast, `not` always gives `True` or `False`.\n\n`or` is often used for a fallback value, but be careful when 0 is a valid value. In the program below, line 5 replaces 0 with 10. Line 6 only replaces `None`, so the result stays 0. The form `a if condition else b` gives `a` when the condition is true, and `b` when it is false.",
        },
        code: `print("Ana" and 42)
print([] or "empty")
print(not "")
count = 0
print(count or 10)
print(count if count is not None else 10)`,
      },
      {
        title: { id: "== atau is", en: "== or is" },
        body: {
          id: "Dua buku dengan judul yang sama punya isi yang sama, tetapi tetap dua buku. `==` bertanya apakah isinya sama. `is` bertanya apakah keduanya benar-benar barang yang sama.\n\nList adalah daftar nilai yang ditulis dalam kurung siku. Pada program di bawah, `a` dan `b` adalah dua list terpisah dengan isi yang sama. Jadi `a == b` bernilai `True` dan `a is b` bernilai `False`. `c = a` tidak membuat list baru, sehingga `a is c` bernilai `True`.\n\nPakai `==` untuk membandingkan nilai. Pakai `is` untuk memeriksa `None`, yaitu `x is None` atau `x is not None`. Jangan pakai `is` untuk angka atau teks, karena hasilnya bisa berbeda tergantung cara Python menyimpannya.",
          en: "Two books with the same title have the same content, but they are still two books. `==` asks whether the content is equal. `is` asks whether both are really the same object.\n\nA list is a series of values written in square brackets. In the program below, `a` and `b` are two separate lists with the same content. So `a == b` is `True` and `a is b` is `False`. `c = a` does not create a new list, so `a is c` is `True`.\n\nUse `==` to compare values. Use `is` to check for `None`, as in `x is None` or `x is not None`. Do not use `is` for numbers or text, because the result can depend on how Python stores them.",
        },
        code: `a = [1, 2]
b = [1, 2]
c = a
print(a == b)
print(a is b)
print(a is c)`,
      },
      {
        title: { id: "Ringkasan", en: "Summary" },
        body: {
          id: "Saat membaca kondisi, kerjakan perbandingan dulu, lalu `not`, `and`, baru `or`. Cek apakah sisi kanan benar-benar dijalankan.\n\nKesalahan yang sering terjadi: lupa tanda kurung saat mencampur `and` dan `or`, mengira `or` selalu memberi `True` atau `False`, memakai `or` untuk nilai cadangan padahal 0 sah, dan memakai `is` untuk membandingkan isi.",
          en: "When you read a condition, do comparisons first, then `not`, `and`, and then `or`. Check whether the right side really runs.\n\nCommon mistakes: forgetting parentheses when mixing `and` and `or`, thinking `or` always gives `True` or `False`, using `or` for a fallback value when 0 is valid, and using `is` to compare content.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "python-operators-2-compare",
      prompt: predict,
      explanation: {
        id: "a dan b punya isi yang sama, jadi == memberi True, tetapi keduanya dua list yang berbeda, jadi is memberi False. Angka 7 tidak sama dengan teks \"7\". 1 < 5 < 5 berarti 1 < 5 and 5 < 5, dan bagian kedua salah. Terakhir, 4 != 4 salah, lalu not membaliknya menjadi True.",
        en: "a and b have equal content, so == gives True, but they are two different lists, so is gives False. The number 7 is not equal to the text \"7\". 1 < 5 < 5 means 1 < 5 and 5 < 5, and the second part is false. Last, 4 != 4 is false, and not flips it to True.",
      },
      task: {
        type: "output",
        code: `a = [3, 4]
b = [3, 4]
print(a == b)
print(a is b)
print(7 == "7")
print(1 < 5 < 5)
print(not 4 != 4)`,
      },
    },
    {
      ...base,
      id: "python-operators-2-precedence",
      prompt: { id: "Tentukan nilai setiap variabel.", en: "Find the value of each variable." },
      code: `first = True or True and False
second = not 3 > 2 or False`,
      choices: [
        {
          prompt: { id: "Nilai first", en: "Value of first" },
          options: [
            { id: "True", en: "True" },
            { id: "False", en: "False" },
            { id: "None", en: "None" },
          ],
        },
        {
          prompt: { id: "Nilai second", en: "Value of second" },
          options: [
            { id: "True", en: "True" },
            { id: "False", en: "False" },
            { id: "None", en: "None" },
          ],
        },
      ],
      explanation: {
        id: "and dikerjakan sebelum or, jadi first adalah True or (True and False), yaitu True. Perbandingan dikerjakan sebelum not, jadi second adalah (not (3 > 2)) or False, yaitu False. Membaca dari kiri ke kanan saja memberi jawaban yang salah untuk first.",
        en: "and runs before or, so first is True or (True and False), which is True. Comparisons run before not, so second is (not (3 > 2)) or False, which is False. Reading strictly from left to right gives the wrong answer for first.",
      },
      task: { type: "choice", answers: [0, 1] },
    },
    {
      ...base,
      id: "python-operators-2-short-circuit",
      prompt: predict,
      explanation: {
        id: "check mencetak nama setiap kali dijalankan. or berhenti setelah lamp karena hasilnya True. and berhenti setelah door karena hasilnya False. Hanya baris c yang menjalankan kedua sisi, jadi lock dan key tercetak dan c bernilai False. fan dan window tidak pernah tercetak.",
        en: "check prints its name every time it runs. or stops after lamp because it gave True. and stops after door because it gave False. Only the line for c runs both sides, so lock and key are printed and c is False. fan and window are never printed.",
      },
      task: {
        type: "output",
        code: `def check(name, answer):
    print(name)
    return answer

a = check("lamp", True) or check("fan", False)
b = check("door", False) and check("window", True)
c = check("lock", True) and check("key", False)
print(a, b, c)`,
      },
    },
    {
      ...base,
      id: "python-operators-2-operands",
      prompt: predict,
      explanation: {
        id: "or dan and memberikan salah satu operand, bukan selalu True atau False. Teks kosong dan list kosong adalah falsy, jadi or memberi operand kedua. 3 truthy, jadi and memberi operand kedua, yaitu 0. Baris terakhir hanya mengganti None, dan 0 bukan None, jadi hasilnya tetap 0.",
        en: "Both \"or\" and \"and\" give one of their operands, not always True or False. Empty text and an empty list are falsy, so or gives the second operand. 3 is truthy, so and gives the second operand, 0. The last line only replaces None, and 0 is not None, so the result stays 0.",
      },
      task: {
        type: "output",
        code: `print("" or "guest")
print([] or [5])
print(3 and 0)
stock = 0
print(stock if stock is not None else 8)`,
      },
    },
    {
      ...base,
      id: "python-operators-2-operand-trace",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "Fill in the variables right after the given line has run.",
      },
      explanation: {
        id: "name adalah teks kosong, jadi or memberi \"guest\". stock bernilai 0, sehingga and berhenti di kiri dan share berisi 0. stock == 0 benar, sehingga or berhenti dengan True. Pembagian dengan 0 tidak pernah dijalankan. Di baris 6, 0 falsy, jadi stock menjadi 5, tetapi share tidak dihitung ulang.",
        en: "name is empty text, so or gives \"guest\". stock is 0, so and stops at the left and share holds 0. stock == 0 is true, so or stops with True. The division by 0 never runs. On line 6, 0 is falsy, so stock becomes 5, but share is not computed again.",
      },
      task: {
        type: "trace",
        code: `stock = 0
name = ""
shown = name or "guest"
share = stock and 12 / stock
is_empty = stock == 0 or 12 / stock > 3
stock = stock or 5`,
        checkpoints: [
          { line: 3, visit: 1, variables: ["shown"] },
          { line: 4, visit: 1, variables: ["share"] },
          { line: 5, visit: 1, variables: ["is_empty"] },
          { line: 6, visit: 1, variables: ["stock", "share"] },
        ],
      },
    },
    {
      ...base,
      id: "python-operators-2-free-delivery",
      prompt: {
        id: "free_delivery(total, is_member, is_far) harus mengembalikan True hanya jika total minimal 50 atau pembelinya member, dan alamatnya tidak jauh. Selain itu False. total adalah bilangan bulat 0 atau lebih. is_member dan is_far adalah boolean. Kode ini salah. Perbaiki.",
        en: "free_delivery(total, is_member, is_far) must return True only when total is at least 50 or the buyer is a member, and the address is not far. Otherwise it returns False. total is a whole number, 0 or more. is_member and is_far are booleans. This code is wrong. Fix it.",
      },
      starter: `def free_delivery(total, is_member, is_far):
    return total >= 50 or is_member and not is_far`,
      solution: `def free_delivery(total, is_member, is_far):
    return (total >= 50 or is_member) and not is_far`,
      explanation: {
        id: "and dikerjakan sebelum or, jadi kode lama hanya memeriksa jarak untuk member. Pesanan 50 ke atas selalu lolos. Tanda kurung membuat not is_far berlaku untuk kedua syarat.",
        en: "and runs before or, so the old code only checked the distance for members. Orders of 50 or more always passed. Parentheses make not is_far apply to both conditions.",
      },
      task: {
        type: "code",
        tests: [
          { call: "free_delivery(60, False, False)", expected: "True" },
          { call: "free_delivery(60, False, True)", expected: "False" },
          { call: "free_delivery(50, False, False)", expected: "True", hidden: true },
          { call: "free_delivery(49, False, False)", expected: "False", hidden: true },
          { call: "[free_delivery(10, True, False), free_delivery(10, True, True)]", expected: "[True, False]", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-operators-2-truthiness",
      prompt: predict,
      explanation: {
        id: "not memberi False untuk nilai truthy dan True untuk nilai falsy. Teks \"0\" tidak kosong dan list [0] punya satu isi, jadi keduanya truthy. 0.0 dan None falsy. Kesalahan umum adalah melihat isi \"0\" atau [0] sebagai nol.",
        en: "not gives False for a truthy value and True for a falsy one. The text \"0\" is not empty and the list [0] has one item, so both are truthy. 0.0 and None are falsy. A common mistake is to read \"0\" or [0] as zero.",
      },
      task: {
        type: "output",
        code: `print(not "0")
print(not [0])
print(not 0.0)
print(not None)
print(not not "False")`,
      },
    },
    {
      ...base,
      id: "python-operators-2-operand-chain",
      prompt: predict,
      ...varying(
        [4, 12, 21],
        (int) => [int(1, 9), int(10, 19), int(20, 29)],
        ([a, b, c]) => ({
          explanation: {
            id: `and dikerjakan sebelum or. Baris pertama: ${a} and ${b} memberi ${b}, yang truthy, jadi hasilnya ${b}. Di baris kedua dan ketiga hasil and adalah 0, jadi or memberi ${c}. Di baris terakhir ${a} sudah truthy, jadi ${b} and ${c} tidak dijalankan.`,
            en: `and runs before or. First line: ${a} and ${b} gives ${b}, which is truthy, so the result is ${b}. On the second and third lines and gives 0, so or gives ${c}. On the last line ${a} is already truthy, so ${b} and ${c} does not run.`,
          },
          task: {
            type: "output",
            code: `a = ${a}
b = ${b}
c = ${c}
print(a and b or c)
print(0 and b or c)
print(a and 0 or c)
print(a or b and c)`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-operators-2-chain",
      prompt: predict,
      ...varying(
        [10, 6],
        (int) => [int(1, 40), int(2, 20)],
        ([low, width]) => ({
          explanation: {
            id: `value dan high sama-sama ${low + width}. Perbandingan berantai berarti beberapa perbandingan yang digabung dengan and. < tidak menerima angka yang sama, <= menerimanya. Di baris ketiga high == value benar, tetapi value == low salah. Di baris terakhir low < high benar, tetapi high != value salah.`,
            en: `value and high are both ${low + width}. A chained comparison is several comparisons joined with and. < does not accept an equal number, <= does. On the third line high == value is true, but value == low is false. On the last line low < high is true, but high != value is false.`,
          },
          task: {
            type: "output",
            code: `low = ${low}
high = ${low + width}
value = high
print(low < value < high)
print(low < value <= high)
print(high == value == low)
print(low < high != value)`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-operators-2-stored-result",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "Fill in the variables right after the given line has run.",
      },
      ...varying(
        [6, 8],
        (int) => {
          const x = int(1, 9);
          return [x, 10 - x + int(0, 9)];
        },
        ([x, step]) => ({
          explanation: {
            id: `big dihitung saat x masih ${x}, jadi nilainya False dan tetap False walaupun x kemudian menjadi ${x + step}. both butuh keduanya True, jadi False. either cukup satu, dan x >= 10 sekarang benar. Kesalahan umum adalah mengira big ikut berubah.`,
            en: `big is computed while x is still ${x}, so it is False and stays False even when x becomes ${x + step}. both needs the two to be True, so it is False. either needs only one, and x >= 10 is now true. A common mistake is to think big changes too.`,
          },
          task: {
            type: "trace",
            code: `x = ${x}
big = x >= 10
x += ${step}
both = big and x >= 10
either = big or x >= 10`,
            checkpoints: [
              { line: 2, visit: 1, variables: ["big"] },
              { line: 4, visit: 1, variables: ["x", "big", "both"] },
              { line: 5, visit: 1, variables: ["either"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-operators-2-exactly-one",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "Fill in the variables right after the given line has run.",
      },
      ...varying(
        [18],
        (int) => [6 * int(1, 30)],
        ([n]) => ({
          explanation: {
            id: `${n} habis dibagi 2 dan 3, jadi even dan third True. (even or third) benar, tetapi not (even and third) salah, sehingga first False. ${n + 3} hanya habis dibagi 3, jadi kedua perbandingan berbeda dan != memberi True. Tanda kurungnya perlu supaya tidak menjadi perbandingan berantai.`,
            en: `${n} divides by both 2 and 3, so even and third are True. (even or third) is true, but not (even and third) is false, so first is False. ${n + 3} divides by 3 only, so the two comparisons differ and != gives True. The parentheses are needed so that it does not become a chained comparison.`,
          },
          task: {
            type: "trace",
            code: `n = ${n}
even = n % 2 == 0
third = n % 3 == 0
first = (even or third) and not (even and third)
n += 3
second = (n % 2 == 0) != (n % 3 == 0)`,
            checkpoints: [
              { line: 4, visit: 1, variables: ["even", "third", "first"] },
              { line: 6, visit: 1, variables: ["n", "second"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-operators-2-opposite",
      prompt: {
        id: "Kondisi age >= 13 and age <= 19 memeriksa apakah seseorang remaja. Kondisi mana yang bernilai True tepat saat ia bukan remaja?",
        en: "The condition age >= 13 and age <= 19 checks whether someone is a teenager. Which condition is True exactly when the person is not a teenager?",
      },
      choices: [
        {
          prompt: { id: "Kondisi", en: "Condition" },
          options: [
            { id: "age < 13 and age > 19", en: "age < 13 and age > 19" },
            { id: "not age >= 13 and age <= 19", en: "not age >= 13 and age <= 19" },
            { id: "age <= 13 or age >= 19", en: "age <= 13 or age >= 19" },
            { id: "age < 13 or age > 19", en: "age < 13 or age > 19" },
          ],
        },
      ],
      explanation: {
        id: "Saat membalik kondisi, and berubah menjadi or dan tiap perbandingan dibalik: >= menjadi <, dan <= menjadi >. not tanpa tanda kurung hanya membalik perbandingan pertama, karena not dikerjakan sebelum and.",
        en: "When you flip a condition, and becomes or and every comparison is flipped: >= becomes <, and <= becomes >. not without parentheses flips only the first comparison, because not runs before and.",
      },
      task: { type: "choice", answers: [3] },
    },
    {
      ...base,
      id: "python-operators-2-implies",
      prompt: {
        id: "Kapan not paid or sent bernilai False?",
        en: "When is not paid or sent False?",
      },
      choices: [
        {
          prompt: { id: "Nilai paid dan sent", en: "Values of paid and sent" },
          options: [
            { id: "paid False, sent False", en: "paid False, sent False" },
            { id: "paid False, sent True", en: "paid False, sent True" },
            { id: "paid True, sent False", en: "paid True, sent False" },
            { id: "paid True, sent True", en: "paid True, sent True" },
          ],
        },
      ],
      explanation: {
        id: "or bernilai False hanya jika kedua sisi salah. not paid salah berarti paid True, dan sisi kanan salah berarti sent False. not hanya berlaku untuk paid, bukan untuk seluruh ekspresi.",
        en: "or is False only when both sides are false. not paid is false when paid is True, and the right side is false when sent is False. not applies only to paid, not to the whole expression.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "python-operators-2-leap-year",
      prompt: {
        id: "Tulis is_leap_year(year) yang mengembalikan True jika year tahun kabisat. Tahun kabisat habis dibagi 4. Tetapi tahun yang habis dibagi 100 bukan kabisat, kecuali habis dibagi 400. year adalah bilangan bulat 1 atau lebih.",
        en: "Write is_leap_year(year), which returns True when year is a leap year. A leap year divides by 4. But a year that divides by 100 is not a leap year, unless it divides by 400. year is a whole number, 1 or more.",
      },
      starter: `def is_leap_year(year):
    return year % 4 == 0`,
      solution: `def is_leap_year(year):
    return year % 400 == 0 or (year % 4 == 0 and year % 100 != 0)`,
      explanation: {
        id: "Ada dua jalan menjadi kabisat: habis dibagi 400, atau habis dibagi 4 tetapi tidak habis dibagi 100. Kesalahan umum adalah hanya memeriksa % 4, sehingga 1900 ikut dianggap kabisat.",
        en: "There are two ways to be a leap year: divide by 400, or divide by 4 but not by 100. A common mistake is to check only % 4, which also accepts 1900.",
      },
      task: {
        type: "code",
        tests: [
          { call: "is_leap_year(2024)", expected: "True" },
          { call: "is_leap_year(1900)", expected: "False" },
          { call: "is_leap_year(2000)", expected: "True", hidden: true },
          { call: "is_leap_year(2023)", expected: "False", hidden: true },
          { call: "is_leap_year(2100)", expected: "False", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-operators-2-majority",
      prompt: {
        id: "Tulis majority(a, b, c) yang mengembalikan True jika minimal dua dari tiga nilai boolean itu True. Selain itu False.",
        en: "Write majority(a, b, c), which returns True when at least two of the three boolean values are True. Otherwise it returns False.",
      },
      starter: `def majority(a, b, c):
    return a and b`,
      solution: `def majority(a, b, c):
    return (a and b) or (a and c) or (b and c)`,
      explanation: {
        id: "Ada tiga pasangan yang mungkin, dan cukup satu pasangan yang keduanya True. Hubungkan pasangan dengan or. Memeriksa a and b saja melewatkan pasangan yang memakai c.",
        en: "There are three possible pairs, and one pair with both True is enough. Join the pairs with or. Checking only a and b misses the pairs that use c.",
      },
      task: {
        type: "code",
        tests: [
          { call: "majority(True, True, False)", expected: "True" },
          { call: "majority(True, False, False)", expected: "False" },
          { call: "majority(True, False, True)", expected: "True", hidden: true },
          { call: "majority(False, True, True)", expected: "True", hidden: true },
          { call: "majority(False, False, False)", expected: "False", hidden: true },
        ],
      },
    },
  ],
};
