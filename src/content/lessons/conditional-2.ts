import type { Lesson } from "../types";

export const conditional2: Lesson = {
  level: "conditional-2",
  sections: [
    {
      title: { id: "Pemeriksaan bertingkat", en: "Checks inside checks" },
      body: {
        id: "Di bandara, petugas memeriksa tiket dulu. Hanya orang yang punya tiket yang sampai ke pemeriksaan bagasi. Orang tanpa tiket tidak pernah ditanya soal bagasi.\n\n`if` di dalam `if` bekerja seperti itu. Kondisi dalam hanya diperiksa kalau program masuk ke blok luar. Kalau kondisi luar salah, seluruh isi blok luar dilewati, termasuk semua `else` di dalamnya.\n\nPada contoh, `hasTicket` bernilai false. Baris 3 salah, jadi program lompat ke `else` milik blok luar di baris 9. `bagWeight` tidak pernah diperiksa.",
        en: "At an airport, staff check your ticket first. Only people with a ticket reach the baggage check. Someone without a ticket is never asked about bags.\n\nAn `if` inside an `if` works like that. The inner condition is checked only when the program enters the outer block. When the outer condition is false, everything inside the outer block is skipped, including every `else` in it.\n\nIn the example, `hasTicket` is false. Line 3 is false, so the program jumps to the `else` of the outer block on line 9. `bagWeight` is never checked.",
      },
      code: `const hasTicket = false;
const bagWeight = 30;
if (hasTicket) {
  if (bagWeight > 20) {
    console.log("Pay extra");
  } else {
    console.log("Board");
  }
} else {
  console.log("Buy a ticket");
}`,
    },
    {
      title: { id: "AND, OR, dan NOT", en: "AND, OR and NOT" },
      body: {
        id: "`&&` berarti AND: hasilnya benar kalau kedua sisi benar. `||` berarti OR: cukup salah satu sisi benar. `!` berarti NOT: ia membalik true menjadi false, dan sebaliknya.\n\nUrutan hitungnya adalah `!` dulu, lalu `&&`, lalu `||`. Jadi `a || b && c` dibaca sebagai `a || (b && c)`. Pakai tanda kurung kalau kamu ingin urutan lain, atau kalau ingin kodenya mudah dibaca.\n\nProgram juga berhenti lebih awal. Pada `&&`, kalau sisi kiri salah, sisi kanan tidak dihitung. Pada `||`, kalau sisi kiri benar, sisi kanan tidak dihitung.",
        en: "`&&` means AND: the result is true when both sides are true. `||` means OR: one true side is enough. `!` means NOT: it turns true into false, and the other way around.\n\nThe order is `!` first, then `&&`, then `||`. So `a || b && c` is read as `a || (b && c)`. Use parentheses when you want another order, or when you want the code to be easy to read.\n\nThe program also stops early. With `&&`, when the left side is false, the right side is not evaluated. With `||`, when the left side is true, the right side is not evaluated.",
      },
      code: `const a = true;
const b = false;
const c = false;
console.log(a || b && c);
console.log((a || b) && c);
console.log(!a || b);
console.log(!(a && b));`,
    },
    {
      title: { id: "Hukum De Morgan", en: "De Morgan's laws" },
      body: {
        id: "Membalik kondisi gabungan punya aturan. `!(a && b)` sama dengan `!a || !b`. `!(a || b)` sama dengan `!a && !b`. Setiap bagian dibalik, lalu `&&` dan `||` ditukar.\n\nPerbandingan juga punya kebalikan. Untuk angka biasa, kebalikan `x > 10` adalah `x <= 10`, dan kebalikan `x === 3` adalah `x !== 3`.\n\nContoh sehari-hari: \"tidak (punya uang dan punya waktu)\" berarti kamu tidak punya uang, atau tidak punya waktu. Satu saja sudah cukup untuk membatalkan rencana.",
        en: "Negating a combined condition follows a rule. `!(a && b)` equals `!a || !b`. `!(a || b)` equals `!a && !b`. Negate each part, then swap `&&` and `||`.\n\nComparisons have opposites too. For ordinary numbers, the opposite of `x > 10` is `x <= 10`, and the opposite of `x === 3` is `x !== 3`.\n\nAn everyday example: \"not (have money and have time)\" means you have no money, or no time. One of them is enough to cancel the plan.",
      },
    },
    {
      title: { id: "Telusuri satu program", en: "Trace one program" },
      body: {
        id: "Baris 3 memeriksa `balance >= 50 && !isLocked`. Keduanya benar, jadi program masuk. Baris 4 mengurangi `balance` menjadi 10.\n\nBaris 5 adalah kondisi dalam. Ia memakai nilai baru, yaitu 10, jadi `balance < 20` benar dan `isLocked` menjadi true.\n\nBaris 9 ada di luar blok. Nilai `isLocked` sekarang true, sehingga `!isLocked` salah. Kondisi `balance >= 10 && !isLocked` salah, dan yang dicetak adalah Stop 10.",
        en: "Line 3 checks `balance >= 50 && !isLocked`. Both are true, so the program enters. Line 4 lowers `balance` to 10.\n\nLine 5 is the inner condition. It uses the new value, 10, so `balance < 20` is true and `isLocked` becomes true.\n\nLine 9 is outside the block. `isLocked` is now true, so `!isLocked` is false. The condition `balance >= 10 && !isLocked` is false, and Stop 10 is printed.",
      },
      code: `let balance = 60;
let isLocked = false;
if (balance >= 50 && !isLocked) {
  balance = balance - 50;
  if (balance < 20) {
    isLocked = true;
  }
}
if (balance >= 10 && !isLocked) {
  console.log("Go", balance);
} else {
  console.log("Stop", balance);
}`,
    },
    {
      title: { id: "Kesalahan dan daftar periksa", en: "Mistakes and checklist" },
      body: {
        id: "Kesalahan yang paling sering: melewatkan satu tanda `!`, lupa tanda kurung saat mencampur `&&` dan `||`, dan memakai nilai lama setelah sebuah blok mengubahnya.\n\nSaat menelusuri, hitung setiap bagian kondisi menjadi true atau false dulu, lalu gabungkan. Perhatikan `else` itu milik `if` yang mana dengan melihat kurung kurawalnya. Setelah blok selesai, catat nilai terbaru sebelum membaca baris berikutnya.",
        en: "The most common mistakes: missing one `!`, forgetting parentheses when mixing `&&` and `||`, and using an old value after a block has changed it.\n\nWhen you trace, turn each part of a condition into true or false first, then combine them. Look at the curly braces to see which `if` an `else` belongs to. After a block ends, write down the latest values before reading the next line.",
      },
    },
  ],
};
