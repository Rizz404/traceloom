import type { Lesson } from "../types";

export const callStack1: Lesson = {
  level: "call-stack-1",
  sections: [
    {
      title: { id: "Catatan yang ditumpuk", en: "A pile of notes" },
      body: {
        id: "Bayangkan kamu sedang mengerjakan tugas, lalu ada tugas lain yang harus selesai dulu. Kamu menulis catatan tentang posisimu, menaruhnya di meja, dan mengerjakan tugas baru. Kalau ada gangguan lagi, catatan berikutnya ditaruh di atasnya. Kamu selalu kembali ke catatan paling atas.\n\nProgram melakukan hal yang sama. Setiap pemanggilan fungsi membuat sebuah frame yang berisi parameter, variabel lokal, dan tempat untuk melanjutkan. Tumpukan frame itu disebut call stack.",
        en: "Imagine you work on a task, and another task has to be done first. You write a note about where you are, put it on the desk, and start the new task. If you are interrupted again, the next note goes on top. You always return to the top note.\n\nA program does the same. Every function call creates a frame that holds the parameters, the local variables and the place to continue. The pile of frames is called the call stack.",
      },
    },
    {
      title: { id: "Push dan pop", en: "Push and pop" },
      body: {
        id: "Memanggil fungsi menaruh frame di atas stack. `return` atau akhir fungsi melepasnya. Hanya frame paling atas yang berjalan. Frame di bawahnya menunggu.\n\nDi program ini, baris 7 menaruh frame `area`. Baris 2 di dalamnya menaruh frame `square`. `square` mengembalikan 9 lalu dilepas, baru `area` menghitung 18. Outputnya `18`.",
        en: "Calling a function puts a frame on the stack. `return`, or the end of the function, removes it. Only the top frame runs. The frames below wait.\n\nIn this program, line 7 pushes the frame of `area`. Line 2 inside it pushes the frame of `square`. `square` returns 9 and is popped, and then `area` computes 18. The output is `18`.",
      },
      code: `function area(side: number): number {
  return square(side) * 2;
}
function square(x: number): number {
  return x * x;
}
console.log(area(3));`,
    },
    {
      title: { id: "Setiap frame punya variabel sendiri", en: "Every frame has its own variables" },
      body: {
        id: "Pada rekursi, fungsi yang sama bisa punya banyak frame sekaligus. Masing-masing punya `n` dan `label` sendiri. Mengisi variabel di satu frame tidak mengubah frame lain.\n\nSaat `count(2)` memanggil `count(1)`, frame pertama tetap menyimpan `label` berisi `L2`. Setelah pemanggilan di dalamnya selesai, ia mencetak nilai miliknya. Jadi outputnya `L1` lalu `L2`.",
        en: "With recursion, the same function can have many frames at once. Each one has its own `n` and `label`. Assigning a variable in one frame does not change another.\n\nWhen `count(2)` calls `count(1)`, the first frame still keeps `label` as `L2`. After the inner call is done, it prints its own value. So the output is `L1` and then `L2`.",
      },
      code: `function count(n: number): void {
  if (n === 0) return;
  const label = "L" + n;
  count(n - 1);
  console.log(label);
}
count(2);`,
    },
    {
      title: { id: "Kedalaman", en: "Depth" },
      body: {
        id: "Kedalaman adalah banyaknya frame yang ada pada saat yang sama. Ini berbeda dari jumlah pemanggilan. Seratus pemanggilan berurutan di dalam loop hanya menambah satu tingkat, karena setiap frame dilepas sebelum yang berikutnya dibuat.\n\nStack punya batas. Rekursi yang terlalu dalam menghasilkan error stack overflow. Di TraceLoom batasnya sekitar 400 pemanggilan bersarang. Untuk kedalaman besar, pakai loop dengan stack buatanmu sendiri dari array.",
        en: "Depth is the number of frames that exist at the same time. It is not the number of calls. A hundred calls one after another in a loop add only one level, because each frame is popped before the next one is made.\n\nThe stack has a limit. Recursion that goes too deep ends in a stack overflow error. In TraceLoom the limit is about 400 nested calls. For large depths, use a loop with your own stack made from an array.",
      },
    },
    {
      title: { id: "Ringkasan", en: "Summary" },
      body: {
        id: "Saat trace, gambar stack. Tambah kotak saat fungsi dipanggil, tulis variabelnya di kotak itu, dan hapus kotaknya saat return. Lanjutkan pemanggil tepat dari titik pemanggilan.\n\nKesalahan yang sering terjadi adalah mengira `return` mengakhiri seluruh rekursi. `return` hanya melepas frame paling atas. Pemanggilnya tetap ada dan lanjut bekerja. Kesalahan lain adalah mencampur variabel dari dua frame, padahal nama yang sama di frame berbeda adalah variabel yang berbeda.\n\nContoh pada `count(2)`: stack berisi `count(2)`, lalu `count(1)`, lalu `count(0)`. Frame `count(0)` dilepas lebih dulu.",
        en: "When you trace, draw the stack. Add a box when a function is called, write its variables in that box, and erase the box on return. Continue the caller from exactly where it made the call.\n\nA common mistake is thinking that `return` ends the whole recursion. `return` only removes the top frame. Its caller is still there and keeps working. Another mistake is mixing up variables of two frames, when the same name in different frames is a different variable.\n\nAn example with `count(2)`: the stack holds `count(2)`, then `count(1)`, then `count(0)`. The frame of `count(0)` is removed first.",
      },
    },
  ],
};
