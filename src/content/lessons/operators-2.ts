import type { Lesson } from "../types";

export const operators2: Lesson = {
  level: "operators-2",
  sections: [
    {
      title: { id: "Pertanyaan ya atau tidak", en: "Yes or no questions" },
      body: {
        id: "Penjaga pintu bioskop bertanya: apakah umurmu cukup? Jawabannya hanya ya atau tidak. Operator perbandingan juga begitu. Hasilnya boolean, yaitu `true` atau `false`.\n\nAda `>`, `<`, `>=`, `<=`, `===` untuk sama, dan `!==` untuk tidak sama. `===` memeriksa tipe sekaligus nilai, jadi `5 === \"5\"` bernilai `false`. Pakai `===` dan `!==`, bukan `==` dan `!=`, karena dua yang terakhir mengubah tipe secara diam-diam.\n\nJangan tertukar: satu `=` menyimpan nilai, tiga `===` membandingkan.",
        en: "A cinema doorkeeper asks: are you old enough? The answer is only yes or no. Comparison operators work the same way. Their result is a boolean, `true` or `false`.\n\nThere is `>`, `<`, `>=`, `<=`, `===` for equal, and `!==` for not equal. `===` checks both type and value, so `5 === \"5\"` is `false`. Use `===` and `!==`, not `==` and `!=`, because the last two convert types silently.\n\nDo not mix them up: one `=` stores a value, three `===` compare.",
      },
      code: `const age = 17;
console.log(age >= 17);
console.log(age === "17");
console.log(age !== 18);`,
    },
    {
      title: { id: "AND, OR, NOT dan truth table", en: "AND, OR, NOT and truth tables" },
      body: {
        id: "`a && b` bernilai true hanya jika keduanya true. `a || b` bernilai true jika minimal satu true. `!a` membalik nilai.\n\nIni truth table-nya, ditulis sebagai kalimat. Untuk `&&`: true dan true menghasilkan true, sedangkan tiga kombinasi lain menghasilkan false. Untuk `||`: false dan false menghasilkan false, sedangkan tiga kombinasi lain menghasilkan true.\n\nUrutan kekuatannya: `!` paling dulu, lalu perbandingan, lalu `&&`, dan terakhir `||`. Jadi `true || false && false` berarti `true || (false && false)`. Pakai tanda kurung agar maksudmu jelas.",
        en: "`a && b` is true only when both are true. `a || b` is true when at least one is true. `!a` flips the value.\n\nHere is the truth table, written as sentences. For `&&`: true with true gives true, and the other three combinations give false. For `||`: false with false gives false, and the other three combinations give true.\n\nThe order of strength is: `!` first, then comparisons, then `&&`, and last `||`. So `true || false && false` means `true || (false && false)`. Use parentheses to make your meaning clear.",
      },
      code: `console.log(true || false && false);
console.log((true || false) && false);
console.log(!true || true);`,
    },
    {
      title: { id: "Short-circuit", en: "Short-circuit" },
      body: {
        id: "Kalau syarat pertama sudah menentukan hasil, sisi kanan tidak dijalankan sama sekali. `&&` berhenti jika kiri falsy. `||` berhenti jika kiri truthy.\n\nSisi yang dilewati tidak berarti dianggap true. `false && apa saja` tetap false.\n\nIkuti program di bawah. Baris 2 berhenti di `false`, jadi `n` tetap 0 dan `a` berisi false. Baris 3 harus membaca sisi kanan, sehingga `n` menjadi 1 dan `b` bernilai true. Baris 4 berhenti di `true`, jadi `n` tetap 1. Output: `false true true 1`.",
        en: "When the first condition already decides the result, the right side does not run at all. `&&` stops when the left is falsy. `||` stops when the left is truthy.\n\nA skipped side is not treated as true. `false && anything` is still false.\n\nFollow the program below. Line 2 stops at `false`, so `n` stays 0 and `a` holds false. Line 3 has to read the right side, so `n` becomes 1 and `b` is true. Line 4 stops at `true`, so `n` stays 1. Output: `false true true 1`.",
      },
      code: `let n = 0;
const a = false && ++n > 0;
const b = false || ++n > 0;
const c = true || ++n > 0;
console.log(a, b, c, n);`,
    },
    {
      title: { id: "Nilai yang dikembalikan, dan ??", en: "The returned value, and ??" },
      body: {
        id: "`&&` dan `||` tidak selalu memberi boolean. Mereka mengembalikan salah satu operand. Nilai falsy adalah `false`, `0`, `\"\"`, `null`, `undefined`, dan `NaN`. Selain itu truthy.\n\n`||` memberi operand truthy pertama, atau yang terakhir jika tidak ada. `&&` memberi operand falsy pertama, atau yang terakhir jika semua truthy. Jadi `\"Ana\" && 42` menghasilkan 42.\n\n`??` mirip `||`, tetapi hanya mengganti `null` dan `undefined`. Ini penting kalau `0` atau string kosong adalah nilai yang sah.",
        en: "`&&` and `||` do not always give a boolean. They return one of their operands. The falsy values are `false`, `0`, `\"\"`, `null`, `undefined`, and `NaN`. Everything else is truthy.\n\n`||` gives the first truthy operand, or the last one if there is none. `&&` gives the first falsy operand, or the last one if all are truthy. So `\"Ana\" && 42` gives 42.\n\n`??` is like `||`, but it only replaces `null` and `undefined`. This matters when `0` or an empty string is a valid value.",
      },
      code: `console.log(0 || 10);
console.log(0 ?? 10);
console.log("Ana" && 42);
console.log(null ?? "guest");`,
    },
    {
      title: { id: "Ringkasan", en: "Summary" },
      body: {
        id: "Saat membaca kondisi, kerjakan `!` dulu, lalu perbandingan, `&&`, baru `||`. Cek apakah sisi kanan benar-benar dijalankan.\n\nKesalahan yang sering terjadi: lupa tanda kurung saat mencampur `&&` dan `||`, mengira `||` selalu memberi `true` atau `false`, dan memakai `||` untuk nilai default padahal `0` sah. Untuk kasus terakhir, pakai `??`.",
        en: "When you read a condition, do `!` first, then comparisons, `&&`, and then `||`. Check whether the right side really runs.\n\nCommon mistakes: forgetting parentheses when mixing `&&` and `||`, thinking `||` always gives `true` or `false`, and using `||` for a default value when `0` is valid. In that last case, use `??`.",
      },
    },
  ],
};
