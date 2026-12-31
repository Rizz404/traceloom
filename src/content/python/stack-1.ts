import type { LevelContent } from "../types";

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
  ],
};
