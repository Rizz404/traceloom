import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "stack-1" };
const predict = {
  id: "Tulis semua output program, satu baris per IO.println().",
  en: "Write everything the program prints, one line per IO.println().",
};

export const stack1: LevelContent = {
  lesson: {
    level: "stack-1",
    sections: [
      {
        title: { id: "Tumpukan piring", en: "A pile of plates" },
        body: {
          id: "Bayangkan tumpukan piring. Piring baru ditaruh di atas, dan kamu juga mengambil dari atas. Piring yang terakhir ditaruh diambil paling dulu.\n\nItulah stack, dengan aturan last in, first out atau LIFO. Stack adalah cara memakai data. Di Java, pakai `ArrayDeque`, sebuah deretan yang bisa diubah dari kedua ujungnya. `Deque` adalah nama umum untuk type-nya.",
          en: "Picture a pile of plates. A new plate goes on top, and you also take from the top. The plate placed last is taken first.\n\nThat is a stack, with the rule last in, first out, or LIFO. A stack is a way of using data. In Java, use an `ArrayDeque`, a row that can be changed at both ends. `Deque` is the general name for its type.",
        },
      },
      {
        title: { id: "Push, pop, dan peek", en: "Push, pop and peek" },
        body: {
          id: "`push` menaruh elemen di atas. `pop` melepas elemen teratas dan mengembalikannya. `peek` hanya melihat elemen teratas tanpa melepasnya.\n\nPada stack kosong, `pop` menimbulkan `NoSuchElementException`, sedangkan `peek` mengembalikan `null`. Periksa dulu dengan `isEmpty()`. Saat stack dicetak, elemen teratas muncul paling kiri.\n\nDi program ini, baris 5 mencetak `[20, 10]`. Baris 6 mencetak `20` tanpa mengubah apa pun. Baris 7 dan 8 mencetak `20` dan `10`. Baris 9 mencetak `0`. Ketiga operasi ini bekerja di ujung saja, jadi masing-masing biasanya O(1).",
          en: "`push` puts an element on top. `pop` removes the top element and returns it. `peek` only looks at the top without removing it.\n\nOn an empty stack, `pop` raises `NoSuchElementException`, while `peek` returns `null`. Check first with `isEmpty()`. When the stack is printed, the top element appears on the left.\n\nIn this program, line 5 prints `[20, 10]`. Line 6 prints `20` and changes nothing. Lines 7 and 8 print `20` and `10`. Line 9 prints `0`. All three operations work at one end only, so each is usually O(1).",
        },
        code: `void main() {
    Deque<Integer> stack = new ArrayDeque<>();
    stack.push(10);
    stack.push(20);
    IO.println(stack);
    IO.println(stack.peek());
    IO.println(stack.pop());
    IO.println(stack.pop());
    IO.println(stack.size());
}`,
      },
      {
        title: { id: "Kurung seimbang dan undo", en: "Balanced brackets and undo" },
        body: {
          id: "Pada teks `([])`, kurung yang dibuka terakhir harus ditutup lebih dulu. Jadi setiap kurung buka di-push. Saat bertemu penutup, pop dan cocokkan pasangannya. Di akhir, stack harus kosong.\n\nProgram ini hanya memakai kurung bulat. `(()` menyisakan satu kurung, jadi hasilnya `false`. Kalau penutup datang saat stack kosong, hasilnya juga `false`.\n\nUndo bekerja serupa: setiap aksi di-push, dan undo mem-pop aksi paling baru.\n\nMenghitung jumlah kurung buka dan tutup saja tidak cukup. Teks `)(` punya satu dari masing-masing, tetapi urutannya salah. Stack menangkap kesalahan ini karena penutup datang sebelum ada yang dibuka.",
          en: "In the text `([])`, the bracket opened last must be closed first. So every opening bracket is pushed. When you meet a closer, pop and compare the pair. At the end the stack must be empty.\n\nThis program only uses round brackets. `(()` leaves one bracket behind, so the result is `false`. A closer that arrives when the stack is empty also gives `false`.\n\nUndo works the same way: every action is pushed, and undo pops the newest one.\n\nOnly counting opening and closing brackets is not enough. The text `)(` has one of each, but the order is wrong. The stack catches this because the closer arrives before anything was opened.",
        },
        code: `boolean check(String text) {
    Deque<Character> opened = new ArrayDeque<>();
    for (char ch : text.toCharArray()) {
        if (ch == '(') {
            opened.push(ch);
        } else if (opened.isEmpty()) {
            return false;
        } else {
            opened.pop();
        }
    }
    return opened.isEmpty();
}

void main() {
    IO.println(check("(())"));
    IO.println(check("(()"));
    IO.println(check(")("));
}`,
      },
      {
        title: { id: "Call stack", en: "The call stack" },
        body: {
          id: "Program juga memakai stack saat memanggil method. Setiap pemanggilan ditaruh di atas call stack, dan dilepas saat method selesai.\n\nJika `a` memanggil `b`, maka `b` ada di atas `a`. `a` baru lanjut setelah `b` selesai. Karena itu `end a` tercetak setelah `b`.",
          en: "Your program also uses a stack to call methods. Every call is put on top of the call stack and removed when the method ends.\n\nIf `a` calls `b`, then `b` sits on top of `a`. `a` continues only after `b` is done. That is why `end a` is printed after `b`.",
        },
        code: `void b() {
    IO.println("b");
}

void a() {
    IO.println("start a");
    b();
    IO.println("end a");
}

void main() {
    a();
}`,
      },
      {
        title: { id: "Ringkasan", en: "Summary" },
        body: {
          id: "Pakai stack saat hal yang paling baru harus ditangani lebih dulu. Saat trace, tulis isi stack setelah setiap operasi, dengan elemen teratas di kiri seperti saat dicetak. Ingat: `pop` menghapus, `peek` tidak.\n\nKesalahan yang sering terjadi adalah mengambil dari ujung yang salah, misalnya memakai `pollLast` sehingga yang keluar elemen tertua, atau lupa memeriksa sisa isi stack di akhir.",
          en: "Use a stack when the newest item must be handled first. When you trace, write the stack after every operation, with the top on the left as it is printed. Remember: `pop` removes, `peek` does not.\n\nCommon mistakes are taking from the wrong end, for example using `pollLast` so that the oldest element comes out, and forgetting to check what is left in the stack at the end.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "java-stack-1-push-pop",
      prompt: predict,
      explanation: {
        id: "`pop` selalu mengambil elemen yang paling akhir masuk. Pop pertama memberi B. Setelah C masuk, pop berikutnya memberi C, lalu yang tersisa adalah A. Setelah A diambil, stack kosong.",
        en: "`pop` always takes the element that was added last. The first pop gives B. After C is pushed, the next pop gives C, and what is left is A. Once A is taken, the stack is empty.",
      },
      task: {
        type: "output",
        code: `void main() {
    Deque<String> stack = new ArrayDeque<>();
    stack.push("A");
    stack.push("B");
    IO.println(stack.pop());
    stack.push("C");
    IO.println(stack.pop());
    IO.println(stack.pop());
    IO.println(stack.size());
}`,
      },
    },
    {
      ...base,
      id: "java-stack-1-peek",
      prompt: { id: "Apa yang dicetak program ini?", en: "What does this program print?" },
      code: `void main() {
    Deque<Integer> stack = new ArrayDeque<>();
    stack.push(3);
    stack.push(9);
    stack.push(14);
    int top = stack.peek();
    int taken = stack.pop();
    int below = stack.peek();
    IO.println((top + taken) + " " + below + " " + stack.size());
}`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "23 3 1", en: "23 3 1" },
            { id: "28 9 2", en: "28 9 2" },
            { id: "28 14 3", en: "28 14 3" },
            { id: "1414 9 2", en: "1414 9 2" },
          ],
        },
      ],
      explanation: {
        id: "`peek` tidak menghapus, jadi `top` dan `taken` sama-sama 14. Tanda kurung membuat `top + taken` dijumlahkan sebagai angka, yaitu 28. Setelah `pop`, elemen teratas adalah 9 dan `size()` bernilai 2. Kalau `peek` dianggap menghapus, kamu mendapat 23.",
        en: "`peek` does not remove anything, so `top` and `taken` are both 14. The parentheses make `top + taken` a number addition, giving 28. After `pop`, the top is 9 and `size()` is 2. If you think `peek` removes, you get 23.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "java-stack-1-trace-undo",
      prompt: {
        id: "Di sini `\"<\"` berarti undo. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis stack dengan elemen teratas di kiri, seperti [c, b, a].",
        en: "Here `\"<\"` means undo. Fill in the variables right after the given line has run. Write the stack with the top on the left, like [c, b, a].",
      },
      explanation: {
        id: "Setiap huruf di-push, sedangkan `\"<\"` membuang huruf paling atas. Huruf terbaru ada di kiri. Dua undo berturut-turut membuang g lalu o, sehingga tersisa d. Terakhir i masuk di atas d, jadi isinya [i, d].",
        en: "Every letter is pushed, and `\"<\"` drops the top letter. The newest letter is on the left. Two undos in a row drop g and then o, which leaves d. Finally i goes on top of d, giving [i, d].",
      },
      task: {
        type: "trace",
        code: `void main() {
    Deque<String> history = new ArrayDeque<>();
    for (String key : List.of("d", "o", "g", "<", "<", "i")) {
        if (key.equals("<")) {
            history.pop();
        } else {
            history.push(key);
        }
        IO.println(history.size());
    }
}`,
        checkpoints: [
          { line: 9, visit: 3, variables: ["history"] },
          { line: 9, visit: 5, variables: ["history"] },
          { line: 9, visit: 6, variables: ["history"] },
        ],
      },
    },
    {
      ...base,
      id: "java-stack-1-balanced",
      prompt: {
        id: "Lengkapi `isBalanced(text)`. `text` hanya berisi karakter `()[]{}`. Kembalikan `true` jika setiap kurung buka ditutup oleh pasangan yang sejenis dengan urutan yang benar, dan tidak ada kurung yang tersisa. String kosong dianggap seimbang.",
        en: "Complete `isBalanced(text)`. `text` contains only the characters `()[]{}`. Return `true` when every opening bracket is closed by the matching kind in the right order and no bracket is left over. An empty string is balanced.",
      },
      starter: `boolean isBalanced(String text) {
    return false;
}`,
      solution: `boolean isBalanced(String text) {
    Deque<Character> stack = new ArrayDeque<>();
    for (char ch : text.toCharArray()) {
        if (ch == '(') {
            stack.push(')');
        } else if (ch == '[') {
            stack.push(']');
        } else if (ch == '{') {
            stack.push('}');
        } else if (stack.isEmpty() || stack.pop() != ch) {
            return false;
        }
    }
    return stack.isEmpty();
}`,
      explanation: {
        id: "Kurung yang dibuka terakhir harus ditutup lebih dulu, persis urutan stack. Solusi ini menyimpan penutup yang diharapkan. Periksa tiga kegagalan: penutup saat stack kosong, penutup yang tidak cocok dengan elemen teratas, dan kurung buka yang tersisa di akhir.",
        en: "The bracket opened last must be closed first, which is exactly stack order. This solution stores the closer it expects. Check three failures: a closer on an empty stack, a closer that does not match the top, and an opener left over at the end.",
      },
      task: {
        type: "code",
        tests: [
          { call: `isBalanced("([]{})")`, expected: "true" },
          { call: `isBalanced("([)]")`, expected: "false" },
          { call: `isBalanced("")`, expected: "true", hidden: true },
          { call: `isBalanced("((")`, expected: "false", hidden: true },
          { call: `isBalanced(")(")`, expected: "false", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-stack-1-call-stack",
      prompt: predict,
      explanation: {
        id: "Setiap pemanggilan `visit` menunggu di call stack sampai pemanggilan di dalamnya selesai. Pemanggilan terakhir selesai lebih dulu, sehingga baris out tercetak dengan urutan terbalik: 1, 2, 3.",
        en: "Each call of `visit` waits on the call stack until the call inside it is done. The last call finishes first, so the out lines appear in reverse order: 1, 2, 3.",
      },
      task: {
        type: "output",
        code: `void visit(int n) {
    if (n == 0) return;
    IO.println("in " + n);
    visit(n - 1);
    IO.println("out " + n);
}

void main() {
    visit(3);
}`,
      },
    },
    {
      ...base,
      id: "java-stack-1-remove-pairs",
      prompt: {
        id: "Lengkapi `removePairs(text)`: hapus dua karakter sama yang bersebelahan, dan ulangi sampai tidak ada pasangan seperti itu. Karakter yang menjadi bersebelahan setelah penghapusan juga dihitung. Kembalikan string sisanya. Contoh: `\"abbac\"` menjadi `\"c\"`.",
        en: "Complete `removePairs(text)`: remove two equal characters that are next to each other, and repeat until no such pair is left. Characters that become neighbors after a removal count too. Return the remaining string. Example: `\"abbac\"` becomes `\"c\"`.",
      },
      starter: `String removePairs(String text) {
    return text;
}`,
      solution: `String removePairs(String text) {
    StringBuilder stack = new StringBuilder();
    for (char ch : text.toCharArray()) {
        int last = stack.length() - 1;
        if (last >= 0 && stack.charAt(last) == ch) {
            stack.deleteCharAt(last);
        } else {
            stack.append(ch);
        }
    }
    return stack.toString();
}`,
      explanation: {
        id: "Stack menyimpan karakter yang belum punya pasangan. Jika karakter baru sama dengan elemen teratas, buang elemen itu. Di sini `StringBuilder` dipakai sebagai stack: `append` adalah push dan `deleteCharAt` pada index terakhir adalah pop, sehingga hasilnya sudah dalam urutan yang benar.",
        en: "The stack keeps the characters that have no partner yet. If the new character equals the top, remove it. Here a `StringBuilder` serves as the stack: `append` is push and `deleteCharAt` on the last index is pop, so the result is already in the right order.",
      },
      task: {
        type: "code",
        tests: [
          { call: `removePairs("abbac")`, expected: `"c"` },
          { call: `removePairs("abc")`, expected: `"abc"` },
          { call: `removePairs("")`, expected: `""`, hidden: true },
          { call: `removePairs("xyyx")`, expected: `""`, hidden: true },
          { call: `removePairs("aaa")`, expected: `"a"`, hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-stack-1-drain",
      prompt: predict,
      ...varying(
        [3, 4, 7],
        (int) => [int(1, 3), int(4, 6), int(7, 9)],
        ([a, b, c]) => ({
          explanation: {
            id: `Yang masuk terakhir keluar lebih dulu, jadi urutan \`pop\` adalah ${c}, ${b}, ${a}. Setiap \`pop\` menambah satu digit di kanan, sehingga hasilnya ${c}${b}${a}, bukan ${a}${b}${c}.`,
            en: `The last one in comes out first, so the \`pop\` order is ${c}, ${b}, ${a}. Every \`pop\` adds one digit on the right, so the result is ${c}${b}${a}, not ${a}${b}${c}.`,
          },
          task: {
            type: "output",
            code: `void main() {
    Deque<Integer> stack = new ArrayDeque<>();
    for (int digit : new int[]{${a}, ${b}, ${c}}) {
        stack.push(digit);
    }
    int number = 0;
    while (!stack.isEmpty()) {
        number = number * 10 + stack.pop();
    }
    IO.println(number);
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-stack-1-empty-pops",
      prompt: predict,
      ...varying(
        [2, 8],
        (int) => [int(1, 5), int(6, 10)],
        ([a, b]) => ({
          explanation: {
            id: `Hanya ada dua elemen. Dua putaran pertama mengeluarkan ${b} lalu ${a}. Di dua putaran terakhir \`isEmpty()\` bernilai \`true\`, jadi yang tercetak empty dan \`pop\` tidak dipanggil.`,
            en: `There are only two elements. The first two turns take out ${b} and then ${a}. In the last two turns \`isEmpty()\` is \`true\`, so empty is printed and \`pop\` is not called.`,
          },
          task: {
            type: "output",
            code: `void main() {
    Deque<Integer> stack = new ArrayDeque<>();
    stack.push(${a});
    stack.push(${b});
    for (int i = 0; i < 4; i++) {
        if (!stack.isEmpty()) {
            IO.println(stack.pop());
        } else {
            IO.println("empty");
        }
    }
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-stack-1-call-order",
      prompt: predict,
      ...varying(
        12,
        (int) => int(1, 30),
        (x) => ({
          explanation: {
            id: `Method yang dipanggil selalu selesai sebelum pemanggilnya lanjut. \`work\` memanggil \`step(${x})\` dan baru mencetak work out. Setelah \`work\` selesai, \`run\` memanggil \`step(${x + 1})\`, lalu mencetak run out.`,
            en: `A called method always finishes before its caller goes on. \`work\` calls \`step(${x})\` and only then prints work out. After \`work\` is done, \`run\` calls \`step(${x + 1})\` and then prints run out.`,
          },
          task: {
            type: "output",
            code: `void step(int n) {
    IO.println("step " + n);
}

void work(int n) {
    IO.println("work in");
    step(n);
    IO.println("work out");
}

void run(int n) {
    IO.println("run in");
    work(n);
    step(n + 1);
    IO.println("run out");
}

void main() {
    run(${x});
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-stack-1-trace-subtract",
      prompt: {
        id: "Di program ini 0 berarti: ambil dua angka teratas dan push hasil pengurangannya. Tulis isi stack dengan elemen teratas di kiri, seperti `[3, 2, 1]`, setelah baris yang diminta selesai dijalankan.",
        en: "In this program 0 means: take the two top numbers and push their difference. Fill in the stack with the top on the left, like `[3, 2, 1]`, right after the given line has run.",
      },
      ...varying(
        [15, 9, 4],
        (int) => [int(10, 20), int(6, 9), int(1, 5)],
        ([a, b, c]) => ({
          explanation: {
            id: `\`pop\` pertama memberi angka paling atas sebagai \`right\`, yang kedua memberi yang di bawahnya sebagai \`left\`. Jadi ${b} - ${c} = ${b - c} dihitung dulu, lalu ${a} - ${b - c} = ${a - b + c}. Kalau urutannya dibalik, hasilnya salah.`,
            en: `The first \`pop\` gives the top number as \`right\`, the second gives the one below it as \`left\`. So ${b} - ${c} = ${b - c} is computed first, then ${a} - ${b - c} = ${a - b + c}. Swapping the order gives a wrong result.`,
          },
          task: {
            type: "trace",
            code: `void main() {
    Deque<Integer> stack = new ArrayDeque<>();
    for (int token : new int[]{${a}, ${b}, ${c}, 0, 0}) {
        if (token == 0) {
            int right = stack.pop();
            int left = stack.pop();
            stack.push(left - right);
        } else {
            stack.push(token);
        }
    }
    IO.println(stack.peek());
}`,
            checkpoints: [
              { line: 9, visit: 3, variables: ["stack"] },
              { line: 7, visit: 1, variables: ["stack"] },
              { line: 7, visit: 2, variables: ["stack"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-stack-1-trace-depth",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "Fill in the variables right after the given line has run.",
      },
      explanation: {
        id: "`size` adalah banyaknya kurung yang masih terbuka, jadi naik saat `push` dan turun saat `pop`. `deepest` hanya naik: ia menyimpan `size` terbesar yang pernah ada, yaitu 3, walaupun di akhir stack kosong.",
        en: "`size` is the number of brackets still open, so it goes up on `push` and down on `pop`. `deepest` only goes up: it keeps the largest `size` seen, 3, even though the stack is empty at the end.",
      },
      task: {
        type: "trace",
        code: `void main() {
    Deque<Character> opened = new ArrayDeque<>();
    int deepest = 0;
    for (char ch : "(()(()))".toCharArray()) {
        if (ch == '(') {
            opened.push(ch);
        } else {
            opened.pop();
        }
        int size = opened.size();
        if (size > deepest) deepest = size;
        IO.println(size);
    }
}`,
        checkpoints: [
          { line: 12, visit: 2, variables: ["size", "deepest"] },
          { line: 12, visit: 3, variables: ["size", "deepest"] },
          { line: 12, visit: 5, variables: ["size", "deepest"] },
          { line: 12, visit: 8, variables: ["size", "deepest"] },
        ],
      },
    },
    {
      ...base,
      id: "java-stack-1-swap-top",
      prompt: { id: "Apa yang dicetak program ini?", en: "What does this program print?" },
      code: `void main() {
    Deque<Integer> stack = new ArrayDeque<>();
    stack.push(2);
    stack.push(4);
    stack.push(6);
    int first = stack.pop();
    int second = stack.pop();
    stack.push(first);
    stack.push(second);
    IO.println(stack.pop() + " " + stack.pop() + " " + stack.pop());
}`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "6 4 2", en: "6 4 2" },
            { id: "4 6 2", en: "4 6 2" },
            { id: "2 6 4", en: "2 6 4" },
            { id: "2 4 6", en: "2 4 6" },
          ],
        },
      ],
      explanation: {
        id: "`first` adalah 6 dan `second` adalah 4. Karena `first` di-push lebih dulu, ia sekarang ada di bawah `second`. Stack dari atas menjadi 4, 6, 2, sehingga itu juga urutan `pop`.",
        en: "`first` is 6 and `second` is 4. Because `first` is pushed back first, it now sits below `second`. From the top the stack is 4, 6, 2, so that is also the `pop` order.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "java-stack-1-no-end-check",
      prompt: {
        id: "Pemeriksa kurung ini lupa melihat sisa stack di akhir. Apa hasil tiap pemanggilan?",
        en: "This bracket checker forgets to look at what is left in the stack. What does each call give?",
      },
      code: `boolean check(String text) {
    Deque<Character> opened = new ArrayDeque<>();
    for (char ch : text.toCharArray()) {
        if (ch == '(') {
            opened.push(ch);
        } else if (opened.isEmpty()) {
            return false;
        } else {
            opened.pop();
        }
    }
    return true;
}

void main() {
    IO.println(check("(()"));
    IO.println(check("())"));
}`,
      choices: [
        {
          prompt: { id: '`check("(()")`', en: '`check("(()")`' },
          options: [
            { id: "true", en: "true" },
            { id: "false", en: "false" },
          ],
        },
        {
          prompt: { id: '`check("())")`', en: '`check("())")`' },
          options: [
            { id: "true", en: "true" },
            { id: "false", en: "false" },
          ],
        },
      ],
      explanation: {
        id: '`"(()"` menyisakan satu kurung buka, tetapi method tidak memeriksanya, jadi hasilnya `true` padahal salah. `"())"` tetap tertangkap, karena penutup terakhir datang saat stack kosong, sehingga hasilnya `false`.',
        en: '`"(()"` leaves one opening bracket behind, but the method never checks for it, so it gives `true`, which is wrong. `"())"` is still caught, because the last closer arrives when the stack is empty, so it gives `false`.',
      },
      task: { type: "choice", answers: [0, 1] },
    },
    {
      ...base,
      id: "java-stack-1-unmatched-index",
      prompt: {
        id: '`text` hanya berisi `(` dan `)`. Lengkapi `unmatchedIndex(text)`: jika ada `")"` tanpa pasangan, kembalikan index `")"` pertama yang seperti itu. Jika tidak ada tetapi masih ada `"("` yang tidak ditutup, kembalikan index `"("` paling kiri yang tersisa. Jika seimbang (termasuk string kosong), kembalikan -1. `peekLast` melihat elemen paling bawah stack.',
        en: '`text` contains only `(` and `)`. Complete `unmatchedIndex(text)`: if some `")"` has no partner, return the index of the first such `")"`. Otherwise, if some `"("` is never closed, return the index of the leftmost one left over. If balanced (including an empty string), return -1. `peekLast` looks at the bottom element of the stack.',
      },
      starter: `int unmatchedIndex(String text) {
    return -1;
}`,
      solution: `int unmatchedIndex(String text) {
    Deque<Integer> opened = new ArrayDeque<>();
    for (int i = 0; i < text.length(); i++) {
        if (text.charAt(i) == '(') {
            opened.push(i);
        } else if (opened.isEmpty()) {
            return i;
        } else {
            opened.pop();
        }
    }
    if (opened.isEmpty()) return -1;
    return opened.peekLast();
}`,
      explanation: {
        id: "Simpan index, bukan karakter, di stack. Penutup saat stack kosong langsung memberi jawaban. Di akhir, sisa paling kiri ada di dasar stack, bukan di puncaknya.",
        en: "Store the index on the stack, not the character. A closer on an empty stack gives the answer right away. At the end, the leftmost leftover is at the bottom of the stack, not on top.",
      },
      task: {
        type: "code",
        tests: [
          { call: `unmatchedIndex("(()")`, expected: "0" },
          { call: `unmatchedIndex("())(")`, expected: "2" },
          { call: `unmatchedIndex("")`, expected: "-1", hidden: true },
          { call: `unmatchedIndex("()(()")`, expected: "2", hidden: true },
          { call: `unmatchedIndex("(())")`, expected: "-1", hidden: true },
          { call: `unmatchedIndex("((()")`, expected: "0", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-stack-1-path-bug",
      prompt: {
        id: '`resolvePath(parts)` membaca bagian path satu per satu dan mengembalikan folder yang tersisa. `".."` berarti kembali satu folder (diabaikan jika sudah kosong), `"."` berarti tetap di tempat, selain itu nama folder yang dimasuki. Di sini `ArrayList` dipakai sebagai stack dengan puncak di ujung belakang. Kode ini salah. Temukan dan perbaiki.',
        en: '`resolvePath(parts)` reads the parts of a path one by one and returns the folders that remain. `".."` means go back one folder (ignored when already empty), `"."` means stay, anything else is a folder to enter. Here an `ArrayList` serves as the stack, with the top at the back end. This code is wrong. Find the bug and fix it.',
      },
      starter: `List<String> resolvePath(List<String> parts) {
    List<String> stack = new ArrayList<>();
    for (String part : parts) {
        if (part.equals("..")) {
            if (!stack.isEmpty()) stack.remove(0);
        } else if (!part.equals(".")) {
            stack.add(part);
        }
    }
    return stack;
}`,
      solution: `List<String> resolvePath(List<String> parts) {
    List<String> stack = new ArrayList<>();
    for (String part : parts) {
        if (part.equals("..")) {
            if (!stack.isEmpty()) stack.remove(stack.size() - 1);
        } else if (!part.equals(".")) {
            stack.add(part);
        }
    }
    return stack;
}`,
      explanation: {
        id: "Kembali satu folder berarti keluar dari folder yang paling baru dimasuki, yaitu puncak stack. `remove(0)` membuang folder tertua, jadi buang elemen di index `size() - 1`.",
        en: "Going back means leaving the folder entered last, which is the top of the stack. `remove(0)` drops the oldest folder, so remove the element at index `size() - 1`.",
      },
      task: {
        type: "code",
        tests: [
          { call: `resolvePath(List.of("a", "b", "..", "c"))`, expected: `List.of("a", "c")` },
          { call: `resolvePath(List.of("a", ".", "b"))`, expected: `List.of("a", "b")` },
          { call: `resolvePath(List.of("..", "a"))`, expected: `List.of("a")`, hidden: true },
          { call: `resolvePath(List.of())`, expected: `List.of()`, hidden: true },
          { call: `resolvePath(List.of("x", "y", "..", ".."))`, expected: `List.of()`, hidden: true },
        ],
      },
    },
  ],
};
