import type { LevelContent } from "../types";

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
  ],
};
