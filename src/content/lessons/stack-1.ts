import type { Lesson } from "../types";

export const stack1: Lesson = {
  level: "stack-1",
  sections: [
    {
      title: { id: "Tumpukan piring", en: "A pile of plates" },
      body: {
        id: "Bayangkan tumpukan piring. Piring baru ditaruh di atas, dan kamu juga mengambil dari atas. Piring yang terakhir ditaruh diambil paling dulu.\n\nItulah stack, dengan aturan last in, first out atau LIFO. Stack adalah cara memakai data, bukan sintaks khusus. Di TypeScript, array sudah cukup, asalkan kamu hanya menyentuh ujung belakangnya.",
        en: "Picture a pile of plates. A new plate goes on top, and you also take from the top. The plate placed last is taken first.\n\nThat is a stack, with the rule last in, first out, or LIFO. A stack is a way of using data, not special syntax. In TypeScript an array is enough, as long as you only touch its back end.",
      },
    },
    {
      title: { id: "Push, pop, dan peek", en: "Push, pop and peek" },
      body: {
        id: "`push` menaruh elemen di atas. `pop` melepas elemen teratas dan mengembalikannya. Peek hanya melihat elemen teratas tanpa melepasnya, yaitu `stack[stack.length - 1]`.\n\nPada stack kosong, `pop` dan peek memberi `undefined`, tanpa error. Periksa `stack.length` jika itu penting.\n\nDi program ini, baris 2 dan 3 membuat stack berisi 10 lalu 20. Baris 4 mencetak `20` tanpa mengubah apa pun. Baris 5 dan 6 mencetak `20` dan `10`. Baris 7 mencetak `undefined`. Ketiga operasi ini bekerja di ujung saja, jadi masing-masing O(1).",
        en: "`push` puts an element on top. `pop` removes the top element and returns it. Peek only looks at the top without removing it, which is `stack[stack.length - 1]`.\n\nOn an empty stack, `pop` and peek give `undefined`, with no error. Check `stack.length` if that matters.\n\nIn this program, lines 2 and 3 build a stack with 10 and then 20. Line 4 prints `20` and changes nothing. Lines 5 and 6 print `20` and `10`. Line 7 prints `undefined`. All three operations work at the end only, so each is O(1).",
      },
      code: `const stack = [];
stack.push(10);
stack.push(20);
console.log(stack[stack.length - 1]);
console.log(stack.pop());
console.log(stack.pop());
console.log(stack.pop());`,
    },
    {
      title: { id: "Kurung seimbang dan undo", en: "Balanced brackets and undo" },
      body: {
        id: "Pada teks `([])`, kurung yang dibuka terakhir harus ditutup lebih dulu. Jadi setiap kurung buka di-push. Saat bertemu penutup, pop dan cocokkan pasangannya. Di akhir, stack harus kosong.\n\nProgram ini hanya memakai kurung bulat. `(()` menyisakan satu kurung, jadi hasilnya `false`. Kalau penutup datang saat stack kosong, hasilnya juga `false`.\n\nUndo bekerja serupa: setiap aksi di-push, dan undo mem-pop aksi paling baru.\n\nPerhatikan bahwa menghitung jumlah kurung buka dan tutup saja tidak cukup. Teks `)(` punya satu dari masing-masing, tetapi urutannya salah. Stack menangkap kesalahan ini karena penutup datang sebelum ada yang dibuka.",
        en: "In the text `([])`, the bracket opened last must be closed first. So every opening bracket is pushed. When you meet a closer, pop and compare the pair. At the end the stack must be empty.\n\nThis program only uses round brackets. `(()` leaves one bracket behind, so the result is `false`. A closer that arrives when the stack is empty also gives `false`.\n\nUndo works the same way: every action is pushed, and undo pops the newest one.\n\nNote that only counting opening and closing brackets is not enough. The text `)(` has one of each, but the order is wrong. The stack catches this because the closer arrives before anything was opened.",
      },
      code: `function check(text: string): boolean {
  const open = [];
  for (const ch of text) {
    if (ch === "(") open.push(ch);
    else if (open.pop() === undefined) return false;
  }
  return open.length === 0;
}
console.log(check("(())"));
console.log(check("(()"));
console.log(check(")("));`,
    },
    {
      title: { id: "Call stack", en: "The call stack" },
      body: {
        id: "Program juga memakai stack saat memanggil fungsi. Setiap pemanggilan ditaruh di atas call stack, dan dilepas saat fungsi selesai.\n\nJika `a` memanggil `b`, maka `b` ada di atas `a`. `a` baru lanjut setelah `b` selesai. Karena itu `end a` tercetak setelah `b`.",
        en: "Your program also uses a stack to call functions. Every call is put on top of the call stack and removed when the function ends.\n\nIf `a` calls `b`, then `b` sits on top of `a`. `a` continues only after `b` is done. That is why `end a` is printed after `b`.",
      },
      code: `function b(): void {
  console.log("b");
}
function a(): void {
  console.log("start a");
  b();
  console.log("end a");
}
a();`,
    },
    {
      title: { id: "Ringkasan", en: "Summary" },
      body: {
        id: "Pakai stack saat hal yang paling baru harus ditangani lebih dulu. Saat trace, tulis isi stack dari bawah ke atas setelah setiap operasi. Ingat: pop menghapus, peek tidak.\n\nKesalahan yang sering terjadi adalah membaca stack dari bawah, memakai `shift` sehingga yang keluar elemen tertua, atau lupa memeriksa sisa isi stack di akhir.",
        en: "Use a stack when the newest item must be handled first. When you trace, write the stack from bottom to top after every operation. Remember: pop removes, peek does not.\n\nCommon mistakes are reading the stack from the bottom, using `shift` so that the oldest element comes out, and forgetting to check what is left in the stack at the end.",
      },
    },
  ],
};
