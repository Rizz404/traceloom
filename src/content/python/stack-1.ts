import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "stack-1" };
const predict = {
  id: "Tulis semua output program, satu baris per print().",
  en: "Write everything the program prints, one line per print().",
};

export const stack1: LevelContent = {
  lesson: {
    level: "stack-1",
    sections: [
      {
        title: { id: "Tumpukan piring", en: "A pile of plates" },
        body: {
          id: "Bayangkan tumpukan piring. Piring baru ditaruh di atas, dan kamu juga mengambil dari atas. Piring yang terakhir ditaruh diambil paling dulu.\n\nItulah stack, dengan aturan last in, first out atau LIFO. Stack adalah cara memakai data, bukan sintaks khusus. Di Python, `list` sudah cukup, asalkan kamu hanya menyentuh ujung belakangnya.",
          en: "Picture a pile of plates. A new plate goes on top, and you also take from the top. The plate placed last is taken first.\n\nThat is a stack, with the rule last in, first out, or LIFO. A stack is a way of using data, not special syntax. In Python a `list` is enough, as long as you only touch its back end.",
        },
      },
      {
        title: { id: "Push, pop, dan peek", en: "Push, pop and peek" },
        body: {
          id: "Push dilakukan dengan `append`, yang menaruh elemen di atas. `pop()` melepas elemen teratas dan mengembalikannya. Peek hanya melihat elemen teratas tanpa melepasnya, yaitu `stack[-1]`.\n\nPada stack kosong, `pop()` dan `stack[-1]` menimbulkan `IndexError`. Periksa dulu dengan `if stack:`, karena list kosong dianggap salah.\n\nDi program ini, baris 2 dan 3 membuat stack berisi 10 lalu 20. Baris 4 mencetak `20` tanpa mengubah apa pun. Baris 5 dan 6 mencetak `20` dan `10`. Baris 7 mencetak `0`. Ketiga operasi ini bekerja di ujung saja, jadi masing-masing O(1).",
          en: "Push is done with `append`, which puts an element on top. `pop()` removes the top element and returns it. Peek only looks at the top without removing it, which is `stack[-1]`.\n\nOn an empty stack, `pop()` and `stack[-1]` raise `IndexError`. Check first with `if stack:`, because an empty list counts as false.\n\nIn this program, lines 2 and 3 build a stack with 10 and then 20. Line 4 prints `20` and changes nothing. Lines 5 and 6 print `20` and `10`. Line 7 prints `0`. All three operations work at the end only, so each is O(1).",
        },
        code: `stack = []
stack.append(10)
stack.append(20)
print(stack[-1])
print(stack.pop())
print(stack.pop())
print(len(stack))`,
      },
      {
        title: { id: "Kurung seimbang dan undo", en: "Balanced brackets and undo" },
        body: {
          id: "Pada teks `([])`, kurung yang dibuka terakhir harus ditutup lebih dulu. Jadi setiap kurung buka di-push. Saat bertemu penutup, pop dan cocokkan pasangannya. Di akhir, stack harus kosong.\n\nProgram ini hanya memakai kurung bulat. `(()` menyisakan satu kurung, jadi hasilnya `False`. Kalau penutup datang saat stack kosong, hasilnya juga `False`.\n\nUndo bekerja serupa: setiap aksi di-push, dan undo mem-pop aksi paling baru.\n\nMenghitung jumlah kurung buka dan tutup saja tidak cukup. Teks `)(` punya satu dari masing-masing, tetapi urutannya salah. Stack menangkap kesalahan ini karena penutup datang sebelum ada yang dibuka.",
          en: "In the text `([])`, the bracket opened last must be closed first. So every opening bracket is pushed. When you meet a closer, pop and compare the pair. At the end the stack must be empty.\n\nThis program only uses round brackets. `(()` leaves one bracket behind, so the result is `False`. A closer that arrives when the stack is empty also gives `False`.\n\nUndo works the same way: every action is pushed, and undo pops the newest one.\n\nOnly counting opening and closing brackets is not enough. The text `)(` has one of each, but the order is wrong. The stack catches this because the closer arrives before anything was opened.",
        },
        code: `def check(text):
    opened = []
    for ch in text:
        if ch == "(":
            opened.append(ch)
        elif not opened:
            return False
        else:
            opened.pop()
    return len(opened) == 0

print(check("(())"))
print(check("(()"))
print(check(")("))`,
      },
      {
        title: { id: "Call stack", en: "The call stack" },
        body: {
          id: "Program juga memakai stack saat memanggil function. Setiap pemanggilan ditaruh di atas call stack, dan dilepas saat function selesai.\n\nJika `a` memanggil `b`, maka `b` ada di atas `a`. `a` baru lanjut setelah `b` selesai. Karena itu `end a` tercetak setelah `b`.",
          en: "Your program also uses a stack to call functions. Every call is put on top of the call stack and removed when the function ends.\n\nIf `a` calls `b`, then `b` sits on top of `a`. `a` continues only after `b` is done. That is why `end a` is printed after `b`.",
        },
        code: `def b():
    print("b")

def a():
    print("start a")
    b()
    print("end a")

a()`,
      },
      {
        title: { id: "Ringkasan", en: "Summary" },
        body: {
          id: "Pakai stack saat hal yang paling baru harus ditangani lebih dulu. Saat trace, tulis isi stack dari bawah ke atas setelah setiap operasi. Ingat: pop menghapus, peek tidak.\n\nKesalahan yang sering terjadi adalah membaca stack dari bawah, memakai `pop(0)` sehingga yang keluar elemen tertua, atau lupa memeriksa sisa isi stack di akhir.",
          en: "Use a stack when the newest item must be handled first. When you trace, write the stack from bottom to top after every operation. Remember: pop removes, peek does not.\n\nCommon mistakes are reading the stack from the bottom, using `pop(0)` so that the oldest element comes out, and forgetting to check what is left in the stack at the end.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "python-stack-1-push-pop",
      prompt: predict,
      explanation: {
        id: "`pop()` selalu mengambil elemen yang paling akhir masuk. Pop pertama memberi B. Setelah C masuk, pop berikutnya memberi C, lalu yang tersisa adalah A. Setelah A diambil, stack kosong.",
        en: "`pop()` always takes the element that was added last. The first pop gives B. After C is pushed, the next pop gives C, and what is left is A. Once A is taken, the stack is empty.",
      },
      task: {
        type: "output",
        code: `stack = []
stack.append("A")
stack.append("B")
print(stack.pop())
stack.append("C")
print(stack.pop())
print(stack.pop())
print(len(stack))`,
      },
    },
    {
      ...base,
      id: "python-stack-1-peek",
      prompt: { id: "Apa yang dicetak program ini?", en: "What does this program print?" },
      code: `stack = [3, 9, 14]
top = stack[-1]
taken = stack.pop()
below = stack[-1]
print(top + taken, below, len(stack))`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "23 3 1", en: "23 3 1" },
            { id: "28 9 2", en: "28 9 2" },
            { id: "28 14 3", en: "28 14 3" },
            { id: "9 9 2", en: "9 9 2" },
          ],
        },
      ],
      explanation: {
        id: "Membaca `stack[-1]` (peek) tidak menghapus, jadi `top` dan `taken` sama-sama 14. Setelah `pop()`, elemen teratas adalah 9 dan panjangnya 2. Kalau peek dianggap menghapus, kamu mendapat 23.",
        en: "Reading `stack[-1]` (peek) does not remove anything, so `top` and `taken` are both 14. After `pop()`, the top is 9 and the length is 2. If you think peek removes, you get 23.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "python-stack-1-trace-undo",
      prompt: {
        id: "Di sini `\"<\"` berarti undo. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "Here `\"<\"` means undo. Fill in the variables right after the given line has run.",
      },
      explanation: {
        id: "Setiap huruf di-push, sedangkan `\"<\"` membuang huruf paling atas. Dua undo berturut-turut membuang g lalu o, sehingga tersisa d. Terakhir i masuk di atas d.",
        en: "Every letter is pushed, and `\"<\"` drops the top letter. Two undos in a row drop g and then o, which leaves d. Finally i goes on top of d.",
      },
      task: {
        type: "trace",
        code: `history = []
for key in ["d", "o", "g", "<", "<", "i"]:
    if key == "<":
        history.pop()
    else:
        history.append(key)
    print(len(history))`,
        checkpoints: [
          { line: 7, visit: 3, variables: ["history"] },
          { line: 7, visit: 5, variables: ["history"] },
          { line: 7, visit: 6, variables: ["history"] },
        ],
      },
    },
    {
      ...base,
      id: "python-stack-1-balanced",
      prompt: {
        id: "Lengkapi `is_balanced(text)`. `text` hanya berisi karakter `()[]{}`. Kembalikan `True` jika setiap kurung buka ditutup oleh pasangan yang sejenis dengan urutan yang benar, dan tidak ada kurung yang tersisa. String kosong dianggap seimbang.",
        en: "Complete `is_balanced(text)`. `text` contains only the characters `()[]{}`. Return `True` when every opening bracket is closed by the matching kind in the right order and no bracket is left over. An empty string is balanced.",
      },
      starter: `def is_balanced(text):
    pass`,
      solution: `def is_balanced(text):
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []
    for ch in text:
        if ch in "([{":
            stack.append(ch)
        elif not stack or stack.pop() != pairs[ch]:
            return False
    return not stack`,
      explanation: {
        id: "Kurung yang dibuka terakhir harus ditutup lebih dulu, persis urutan stack. Periksa tiga kegagalan: penutup saat stack kosong, penutup yang tidak cocok dengan elemen teratas, dan kurung buka yang tersisa di akhir.",
        en: "The bracket opened last must be closed first, which is exactly stack order. Check three failures: a closer on an empty stack, a closer that does not match the top, and an opener left over at the end.",
      },
      task: {
        type: "code",
        tests: [
          { call: 'is_balanced("([]{})")', expected: "True" },
          { call: 'is_balanced("([)]")', expected: "False" },
          { call: 'is_balanced("")', expected: "True", hidden: true },
          { call: 'is_balanced("((")', expected: "False", hidden: true },
          { call: 'is_balanced(")(")', expected: "False", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-stack-1-call-stack",
      prompt: predict,
      explanation: {
        id: "Setiap pemanggilan `visit` menunggu di call stack sampai pemanggilan di dalamnya selesai. Pemanggilan terakhir selesai lebih dulu, sehingga baris out tercetak dengan urutan terbalik: 1, 2, 3.",
        en: "Each call of `visit` waits on the call stack until the call inside it is done. The last call finishes first, so the out lines appear in reverse order: 1, 2, 3.",
      },
      task: {
        type: "output",
        code: `def visit(n):
    if n == 0:
        return
    print("in", n)
    visit(n - 1)
    print("out", n)

visit(3)`,
      },
    },
    {
      ...base,
      id: "python-stack-1-remove-pairs",
      prompt: {
        id: "Lengkapi `remove_pairs(text)`: hapus dua karakter sama yang bersebelahan, dan ulangi sampai tidak ada pasangan seperti itu. Karakter yang menjadi bersebelahan setelah penghapusan juga dihitung. Kembalikan string sisanya. Contoh: `\"abbac\"` menjadi `\"c\"`.",
        en: "Complete `remove_pairs(text)`: remove two equal characters that are next to each other, and repeat until no such pair is left. Characters that become neighbors after a removal count too. Return the remaining string. Example: `\"abbac\"` becomes `\"c\"`.",
      },
      starter: `def remove_pairs(text):
    pass`,
      solution: `def remove_pairs(text):
    stack = []
    for ch in text:
        if stack and stack[-1] == ch:
            stack.pop()
        else:
            stack.append(ch)
    return "".join(stack)`,
      explanation: {
        id: "Stack menyimpan karakter yang belum punya pasangan. Jika karakter baru sama dengan elemen teratas, pop. Cara ini menangani pasangan baru yang muncul setelah penghapusan dalam satu kali jalan.",
        en: "The stack keeps the characters that have no partner yet. If the new character equals the top, pop it. This handles new pairs that appear after a removal in a single pass.",
      },
      task: {
        type: "code",
        tests: [
          { call: 'remove_pairs("abbac")', expected: "'c'" },
          { call: 'remove_pairs("abc")', expected: "'abc'" },
          { call: 'remove_pairs("")', expected: "''", hidden: true },
          { call: 'remove_pairs("xyyx")', expected: "''", hidden: true },
          { call: 'remove_pairs("aaa")', expected: "'a'", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-stack-1-drain",
      prompt: predict,
      ...varying(
        [1, 6, 9],
        (int) => [int(1, 3), int(4, 6), int(7, 9)],
        ([a, b, c]) => ({
          explanation: {
            id: `Yang masuk terakhir keluar lebih dulu, jadi urutan pop adalah ${c}, ${b}, ${a}. Setiap pop menambah satu digit di kanan, sehingga hasilnya ${c}${b}${a}, bukan ${a}${b}${c}.`,
            en: `The last one in comes out first, so the pop order is ${c}, ${b}, ${a}. Every pop adds one digit on the right, so the result is ${c}${b}${a}, not ${a}${b}${c}.`,
          },
          task: {
            type: "output",
            code: `stack = []
for digit in [${a}, ${b}, ${c}]:
    stack.append(digit)
number = 0
while stack:
    number = number * 10 + stack.pop()
print(number)`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-stack-1-empty-pops",
      prompt: predict,
      ...varying(
        [4, 9],
        (int) => [int(1, 5), int(6, 10)],
        ([a, b]) => ({
          explanation: {
            id: `Hanya ada dua elemen. Dua putaran pertama mengeluarkan ${b} lalu ${a}. Di dua putaran terakhir list kosong dianggap salah, jadi yang tercetak empty dan \`pop()\` tidak dipanggil.`,
            en: `There are only two elements. The first two turns take out ${b} and then ${a}. In the last two turns the empty list counts as false, so empty is printed and \`pop()\` is not called.`,
          },
          task: {
            type: "output",
            code: `stack = [${a}, ${b}]
for i in range(4):
    if stack:
        print(stack.pop())
    else:
        print("empty")`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-stack-1-call-order",
      prompt: predict,
      ...varying(
        8,
        (int) => int(1, 30),
        (x) => ({
          explanation: {
            id: `Function yang dipanggil selalu selesai sebelum pemanggilnya lanjut. \`work\` memanggil \`step(${x})\` dan baru mencetak work out. Setelah \`work\` selesai, \`run\` memanggil \`step(${x + 1})\`, lalu mencetak run out.`,
            en: `A called function always finishes before its caller goes on. \`work\` calls \`step(${x})\` and only then prints work out. After \`work\` is done, \`run\` calls \`step(${x + 1})\` and then prints run out.`,
          },
          task: {
            type: "output",
            code: `def step(n):
    print("step", n)

def work(n):
    print("work in")
    step(n)
    print("work out")

def run(n):
    print("run in")
    work(n)
    step(n + 1)
    print("run out")

run(${x})`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-stack-1-trace-subtract",
      prompt: {
        id: "Di program ini 0 berarti: ambil dua angka teratas dan push hasil pengurangannya. Tulis isi stack dari bawah ke atas, seperti `[1, 2, 3]`, setelah baris yang diminta selesai dijalankan.",
        en: "In this program 0 means: take the two top numbers and push their difference. Fill in the stack from bottom to top, like `[1, 2, 3]`, right after the given line has run.",
      },
      ...varying(
        [12, 8, 3],
        (int) => [int(10, 20), int(6, 9), int(1, 5)],
        ([a, b, c]) => ({
          explanation: {
            id: `\`pop()\` pertama memberi angka paling atas sebagai \`right\`, yang kedua memberi yang di bawahnya sebagai \`left\`. Jadi ${b} - ${c} = ${b - c} dihitung dulu, lalu ${a} - ${b - c} = ${a - b + c}. Kalau urutannya dibalik, hasilnya salah.`,
            en: `The first \`pop()\` gives the top number as \`right\`, the second gives the one below it as \`left\`. So ${b} - ${c} = ${b - c} is computed first, then ${a} - ${b - c} = ${a - b + c}. Swapping the order gives a wrong result.`,
          },
          task: {
            type: "trace",
            code: `stack = []
for token in [${a}, ${b}, ${c}, 0, 0]:
    if token == 0:
        right = stack.pop()
        left = stack.pop()
        stack.append(left - right)
    else:
        stack.append(token)
print(stack[0])`,
            checkpoints: [
              { line: 8, visit: 3, variables: ["stack"] },
              { line: 6, visit: 1, variables: ["stack"] },
              { line: 6, visit: 2, variables: ["stack"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "python-stack-1-trace-depth",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "Fill in the variables right after the given line has run.",
      },
      explanation: {
        id: "`size` adalah banyaknya kurung yang masih terbuka, jadi naik saat push dan turun saat pop. `deepest` hanya naik: ia menyimpan `size` terbesar yang pernah ada, yaitu 3, walaupun di akhir stack kosong.",
        en: "`size` is the number of brackets still open, so it goes up on push and down on pop. `deepest` only goes up: it keeps the largest `size` seen, 3, even though the stack is empty at the end.",
      },
      task: {
        type: "trace",
        code: `opened = []
deepest = 0
for ch in "(()(()))":
    if ch == "(":
        opened.append(ch)
    else:
        opened.pop()
    size = len(opened)
    if size > deepest:
        deepest = size
    print(size)`,
        checkpoints: [
          { line: 11, visit: 2, variables: ["size", "deepest"] },
          { line: 11, visit: 3, variables: ["size", "deepest"] },
          { line: 11, visit: 5, variables: ["size", "deepest"] },
          { line: 11, visit: 8, variables: ["size", "deepest"] },
        ],
      },
    },
    {
      ...base,
      id: "python-stack-1-swap-top",
      prompt: { id: "Apa yang dicetak program ini?", en: "What does this program print?" },
      code: `stack = [4, 5, 6]
first = stack.pop()
second = stack.pop()
stack.append(first)
stack.append(second)
print(stack.pop(), stack.pop(), stack.pop())`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "6 5 4", en: "6 5 4" },
            { id: "5 6 4", en: "5 6 4" },
            { id: "4 6 5", en: "4 6 5" },
            { id: "4 5 6", en: "4 5 6" },
          ],
        },
      ],
      explanation: {
        id: "`first` adalah 6 dan `second` adalah 5. Karena `first` di-push lebih dulu, ia sekarang ada di bawah `second`. Stack dari bawah menjadi 4, 6, 5, sehingga pop memberi 5, 6, 4.",
        en: "`first` is 6 and `second` is 5. Because `first` is pushed back first, it now sits below `second`. From the bottom the stack is 4, 6, 5, so popping gives 5, 6, 4.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "python-stack-1-no-end-check",
      prompt: {
        id: "Pemeriksa kurung ini lupa melihat sisa stack di akhir. Apa hasil tiap pemanggilan?",
        en: "This bracket checker forgets to look at what is left in the stack. What does each call give?",
      },
      code: `def check(text):
    opened = []
    for ch in text:
        if ch == "(":
            opened.append(ch)
        elif not opened:
            return False
        else:
            opened.pop()
    return True

print(check("(()"))
print(check("())"))`,
      choices: [
        {
          prompt: { id: '`check("(()")`', en: '`check("(()")`' },
          options: [
            { id: "True", en: "True" },
            { id: "False", en: "False" },
          ],
        },
        {
          prompt: { id: '`check("())")`', en: '`check("())")`' },
          options: [
            { id: "True", en: "True" },
            { id: "False", en: "False" },
          ],
        },
      ],
      explanation: {
        id: '`"(()"` menyisakan satu kurung buka, tetapi function tidak memeriksanya, jadi hasilnya `True` padahal salah. `"())"` tetap tertangkap, karena penutup terakhir datang saat stack kosong, sehingga hasilnya `False`.',
        en: '`"(()"` leaves one opening bracket behind, but the function never checks for it, so it gives `True`, which is wrong. `"())"` is still caught, because the last closer arrives when the stack is empty, so it gives `False`.',
      },
      task: { type: "choice", answers: [0, 1] },
    },
    {
      ...base,
      id: "python-stack-1-unmatched-index",
      prompt: {
        id: '`text` hanya berisi `(` dan `)`. Lengkapi `unmatched_index(text)`: jika ada `")"` tanpa pasangan, kembalikan index `")"` pertama yang seperti itu. Jika tidak ada tetapi masih ada `"("` yang tidak ditutup, kembalikan index `"("` paling kiri yang tersisa. Jika seimbang (termasuk string kosong), kembalikan -1.',
        en: '`text` contains only `(` and `)`. Complete `unmatched_index(text)`: if some `")"` has no partner, return the index of the first such `")"`. Otherwise, if some `"("` is never closed, return the index of the leftmost one left over. If balanced (including an empty string), return -1.',
      },
      starter: `def unmatched_index(text):
    return -1`,
      solution: `def unmatched_index(text):
    opened = []
    for i in range(len(text)):
        if text[i] == "(":
            opened.append(i)
        elif not opened:
            return i
        else:
            opened.pop()
    if opened:
        return opened[0]
    return -1`,
      explanation: {
        id: "Simpan index, bukan karakter, di stack. Penutup saat stack kosong langsung memberi jawaban. Di akhir, sisa paling kiri ada di dasar stack, bukan di puncaknya.",
        en: "Store the index on the stack, not the character. A closer on an empty stack gives the answer right away. At the end, the leftmost leftover is at the bottom of the stack, not on top.",
      },
      task: {
        type: "code",
        tests: [
          { call: 'unmatched_index("(()")', expected: "0" },
          { call: 'unmatched_index("())(")', expected: "2" },
          { call: 'unmatched_index("")', expected: "-1", hidden: true },
          { call: 'unmatched_index("()(()")', expected: "2", hidden: true },
          { call: 'unmatched_index("(())")', expected: "-1", hidden: true },
          { call: 'unmatched_index("((()")', expected: "0", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "python-stack-1-path-bug",
      prompt: {
        id: '`resolve_path(parts)` membaca bagian path satu per satu dan mengembalikan folder yang tersisa. `".."` berarti kembali satu folder (diabaikan jika sudah kosong), `"."` berarti tetap di tempat, selain itu nama folder yang dimasuki. Kode ini salah. Temukan dan perbaiki.',
        en: '`resolve_path(parts)` reads the parts of a path one by one and returns the folders that remain. `".."` means go back one folder (ignored when already empty), `"."` means stay, anything else is a folder to enter. This code is wrong. Find the bug and fix it.',
      },
      starter: `def resolve_path(parts):
    stack = []
    for part in parts:
        if part == "..":
            if stack:
                stack.pop(0)
        elif part != ".":
            stack.append(part)
    return stack`,
      solution: `def resolve_path(parts):
    stack = []
    for part in parts:
        if part == "..":
            if stack:
                stack.pop()
        elif part != ".":
            stack.append(part)
    return stack`,
      explanation: {
        id: "Kembali satu folder berarti keluar dari folder yang paling baru dimasuki, yaitu puncak stack. `pop(0)` membuang folder tertua, jadi ambil dari ujung belakang dengan `pop()`.",
        en: "Going back means leaving the folder entered last, which is the top of the stack. `pop(0)` drops the oldest folder, so take from the back end with `pop()`.",
      },
      task: {
        type: "code",
        tests: [
          { call: 'resolve_path(["a", "b", "..", "c"])', expected: "['a', 'c']" },
          { call: 'resolve_path(["a", ".", "b"])', expected: "['a', 'b']" },
          { call: 'resolve_path(["..", "a"])', expected: "['a']", hidden: true },
          { call: "resolve_path([])", expected: "[]", hidden: true },
          { call: 'resolve_path(["x", "y", "..", ".."])', expected: "[]", hidden: true },
        ],
      },
    },
  ],
};
