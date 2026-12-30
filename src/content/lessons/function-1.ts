import type { Lesson } from "../types";

export const function1: Lesson = {
  level: "function-1",
  sections: [
    {
      title: { id: "Function itu seperti resep", en: "A function is like a recipe" },
      body: {
        id: "Resep ditulis sekali, lalu bisa dimasak berkali-kali. Kamu bisa mengganti bahannya, dan setiap kali memasak kamu mendapat hasil. Function bekerja dengan cara yang sama.\n\nKamu menulis langkahnya sekali dengan kata kunci `function`, memberinya nama, lalu memanggilnya kapan saja. Menulis function belum menjalankannya. Isinya baru berjalan saat dipanggil dengan tanda kurung, misalnya `double(5)`.\n\nProgram di bawah memanggil `double` dua kali. Tanpa function, kamu harus menulis rumusnya dua kali.",
        en: "You write a recipe once and then cook it many times. You can change the ingredients, and each time you cook you get a result. A function works the same way.\n\nYou write the steps once with the keyword `function`, give them a name, and call them whenever you want. Writing a function does not run it. Its body only runs when you call it with parentheses, for example `double(5)`.\n\nThe program below calls `double` twice. Without a function, you would have to write the formula twice.",
      },
      code: `function double(n: number): number {
  return n * 2;
}
console.log(double(5));
console.log(double(8));`,
    },
    {
      title: { id: "Parameter, argument, dan return", en: "Parameters, arguments and return" },
      body: {
        id: "Parameter adalah nama di dalam tanda kurung saat function ditulis. Argument adalah nilai yang kamu kirim saat memanggilnya. Pada `double(5)`, parameternya `n` dan argumentnya `5`.\n\nSaat function dipanggil, urutannya begini. Pertama, setiap argument dimasukkan ke parameter sesuai posisinya. Kedua, isi function berjalan dari atas ke bawah. Ketiga, `return` mengirim sebuah nilai kembali, dan pemanggilan itu berubah menjadi nilai tersebut.\n\nUrutan penting. Jika function ditulis `subtract(a, b)`, maka `subtract(10, 3)` memberi `a` nilai 10 dan `b` nilai 3.",
        en: "A parameter is a name inside the parentheses where the function is written. An argument is the value you pass when you call it. In `double(5)`, the parameter is `n` and the argument is `5`.\n\nA call happens in this order. First, each argument goes into the parameter at the same position. Second, the body runs from top to bottom. Third, `return` sends a value back, and the call turns into that value.\n\nOrder matters. If the function is written as `subtract(a, b)`, then `subtract(10, 3)` gives `a` the value 10 and `b` the value 3.",
      },
    },
    {
      title: { id: "Contoh trace: return mengakhiri function", en: "Worked trace: return ends the function" },
      body: {
        id: "Program dimulai di baris 6, karena baris 1 sampai 5 hanya mendeklarasikan `sign`. Pemanggilan `sign(-4)` memberi `n` nilai -4 dan masuk ke baris 2.\n\nKondisi `n < 0` benar, jadi baris 2 langsung mengembalikan `\"negative\"`. Function selesai di situ. Baris 3 dan 4 tidak dijalankan, lalu baris 6 mencetak `negative`.\n\nDi baris 7, `n` bernilai 0. Baris 2 salah, baris 3 benar, sehingga hasilnya `zero`. Di baris 8, `n` bernilai 9. Dua kondisi salah, jadi baris 4 mengembalikan `positive`.",
        en: "The program starts at line 6, because lines 1 to 5 only declare `sign`. The call `sign(-4)` gives `n` the value -4 and goes to line 2.\n\nThe condition `n < 0` is true, so line 2 returns `\"negative\"` at once. The function ends there. Lines 3 and 4 do not run, and line 6 prints `negative`.\n\nOn line 7, `n` is 0. Line 2 is false and line 3 is true, so the result is `zero`. On line 8, `n` is 9. Both conditions are false, so line 4 returns `positive`.",
      },
      code: `function sign(n: number): string {
  if (n < 0) return "negative";
  if (n === 0) return "zero";
  return "positive";
}
console.log(sign(-4));
console.log(sign(0));
console.log(sign(9));`,
    },
    {
      title: { id: "return tidak sama dengan mencetak", en: "return is not printing" },
      body: {
        id: "`console.log` menampilkan teks di layar. `return` memberikan nilai kepada kode yang memanggil. Keduanya berbeda dan tidak saling menggantikan.\n\nFunction tanpa `return` tetap mengembalikan sesuatu, yaitu `undefined`. Di program ini, baris 4 menjalankan `show` yang mencetak `7`, tetapi `a` berisi `undefined`. Baris 7 hanya menghitung dan tidak mencetak apa pun.\n\nJadi outputnya `7`, lalu `undefined`, lalu `8`. Angka 9 dari `give(8)` di baris 7 dibuang karena tidak disimpan atau dicetak.",
        en: "`console.log` shows text on the screen. `return` gives a value to the code that made the call. They are different, and one cannot replace the other.\n\nA function without `return` still gives something back: `undefined`. In this program, line 4 runs `show`, which prints `7`, but `a` holds `undefined`. Line 7 only computes and prints nothing.\n\nSo the output is `7`, then `undefined`, then `8`. The 9 from `give(8)` on line 7 is thrown away because nothing stores or prints it.",
      },
      code: `function show(n: number) {
  console.log(n);
}
const a = show(7);
console.log(a);
function give(n: number): number { return n + 1; }
give(8);
console.log(give(7));`,
    },
    {
      title: { id: "Kesalahan umum dan ringkasan", en: "Common mistakes and summary" },
      body: {
        id: "Kesalahan pertama: mencetak hasil di dalam function, padahal pemanggil membutuhkan nilainya. Kedua: menulis kode setelah `return` dan mengira kode itu akan berjalan. Ketiga: menaruh `return` di dalam loop tanpa sadar bahwa function selesai pada putaran pertama yang mencapainya.\n\nKeempat: lupa bahwa ada jalur tanpa `return`. Jika semua `if` salah dan tidak ada `return` di akhir, hasilnya `undefined`.\n\nSebelum lanjut, cek empat hal. Apa parameternya? Argument apa yang dikirim? `return` mana yang tercapai? Apa yang benar-benar dicetak?",
        en: "First mistake: printing the result inside the function when the caller needs the value. Second: writing code after `return` and expecting it to run. Third: putting `return` inside a loop without noticing that the function ends in the first round that reaches it.\n\nFourth: forgetting a path with no `return`. If every `if` is false and there is no `return` at the end, the result is `undefined`.\n\nBefore you go on, check four things. What are the parameters? Which arguments are passed? Which `return` is reached? What is actually printed?",
      },
    },
  ],
};
