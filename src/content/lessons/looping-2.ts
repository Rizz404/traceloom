import type { Lesson } from "../types";

export const looping2: Lesson = {
  level: "looping-2",
  sections: [
    {
      title: { id: "While: ulangi selama benar", en: "While: repeat as long as it is true" },
      body: {
        id: "Bayangkan kamu mengisi ember. Kamu melihat dulu apakah embernya sudah penuh. Kalau belum, kamu tuang satu gayung, lalu melihat lagi.\n\nLoop `while` sama. Ia hanya punya kondisi. Selama kondisinya benar, isinya diulang. Inisialisasi kamu tulis sebelum loop, dan perubahan nilai kamu tulis sendiri di dalam isi.\n\nKondisi diperiksa hanya di awal setiap putaran. Jika kondisi menjadi salah di tengah isi, sisa isi tetap dijalankan. Jika tidak ada yang membuat kondisi salah, loop tidak pernah selesai.",
        en: "Imagine you fill a bucket. First you look whether it is full. If not, you pour one scoop and look again.\n\nA `while` loop is the same. It only has a condition. As long as the condition is true, the body repeats. You write the initialization before the loop, and you change the value yourself inside the body.\n\nThe condition is checked only at the start of each turn. If it becomes false in the middle of the body, the rest of the body still runs. If nothing makes it false, the loop never ends.",
      },
    },
    {
      title: { id: "Nilai cetakan terakhir dan nilai akhir", en: "Last printed value and final value" },
      body: {
        id: "Di program ini, baris 3 mencetak `water` dulu, lalu baris 4 menaikkannya. Jadi output di dalam loop adalah `0`, `4`, dan `8`.\n\nSetelah mencetak 8, `water` menjadi 12. Kondisi di baris 2 diperiksa: 12 < 10 salah. Loop berhenti, dan baris 6 mencetak `12`.\n\nAngka terakhir yang dicetak di dalam loop adalah 8, tetapi nilai akhirnya 12. Nilai `water` juga boleh melewati 10, karena kondisi tidak memotong putaran yang sedang berjalan. Coba tukar baris 3 dan 4: outputnya menjadi `4`, `8`, `12`, lalu `12`.",
        en: "In this program, line 3 prints `water` first, and then line 4 raises it. So the output inside the loop is `0`, `4` and `8`.\n\nAfter printing 8, `water` becomes 12. The condition on line 2 is checked: 12 < 10 is false. The loop stops, and line 6 prints `12`.\n\nThe last number printed inside the loop is 8, but the final value is 12. `water` can also pass 10, because the condition does not cut off a turn that is running. Try swapping lines 3 and 4: the output becomes `4`, `8`, `12` and then `12`.",
      },
      code: `let water = 0;
while (water < 10) {
  console.log(water);
  water += 4;
}
console.log(water);`,
    },
    {
      title: { id: "Do-while dan break", en: "Do-while and break" },
      body: {
        id: "`do ... while` menjalankan isi dulu, baru memeriksa kondisi di bawah. Jadi isinya berjalan minimal sekali, walaupun kondisinya salah sejak awal.\n\n`break` menghentikan loop saat itu juga. Baris setelah `break` di dalam loop dilewati, dan kondisi tidak diperiksa lagi. Perubahan yang sudah terjadi tidak dibatalkan. Posisi `break` sangat menentukan.\n\nDi program di bawah, log ada sebelum `break`, jadi outputnya `1`, `2`, `3`, lalu `End 3`. Saat `n` bernilai 3, angka itu sempat dicetak sebelum loop berhenti.",
        en: "`do ... while` runs the body first and checks the condition at the bottom. So the body runs at least once, even if the condition is false from the start.\n\n`break` stops the loop right away. The lines after `break` inside the loop are skipped, and the condition is not checked again. Changes that already happened are not undone. The position of `break` matters a lot.\n\nIn the program below, the log comes before the `break`, so the output is `1`, `2`, `3` and then `End 3`. When `n` is 3, it gets printed before the loop stops.",
      },
      code: `let n = 0;
do {
  n++;
  console.log(n);
  if (n === 3) break;
} while (n < 5);
console.log("End", n);`,
    },
    {
      title: { id: "Pindahkan log ke bawah break", en: "Move the log below break" },
      body: {
        id: "Ini program yang sama dengan satu perubahan: baris 4 dan 5 bertukar tempat.\n\nSekarang saat `n` bernilai 3, `break` di baris 4 berjalan lebih dulu. Log di baris 5 tidak sempat dijalankan. Outputnya `1`, `2`, lalu `End 3`.\n\nNilai `n` tetap 3 di kedua program. Yang berbeda hanya apa yang sempat dicetak. Lakukan trace baris demi baris.",
        en: "This is the same program with one change: lines 4 and 5 swapped places.\n\nNow when `n` is 3, the `break` on line 4 runs first. The log on line 5 never gets its turn. The output is `1`, `2` and then `End 3`.\n\n`n` ends at 3 in both programs. Only what got printed differs. Trace line by line.",
      },
      code: `let n = 0;
do {
  n++;
  if (n === 3) break;
  console.log(n);
} while (n < 5);
console.log("End", n);`,
    },
    {
      title: { id: "Continue di for dan while", en: "Continue in for and while" },
      body: {
        id: "`continue` tidak menghentikan loop. Ia hanya melewati sisa isi pada putaran itu, lalu lanjut ke putaran berikutnya.\n\nTujuannya berbeda. Pada `for`, `continue` menuju update dulu, baru kondisi. Jadi `i++` tetap jalan. Program di bawah mencetak `1` dan `3`, karena 2 dilewati.\n\nPada `while`, `continue` langsung menuju kondisi. Jika `i++` ditulis di bawah `continue`, baris itu ikut terlewati, `i` tidak berubah, dan loop tidak pernah selesai. Naikkan `i` sebelum `continue`.",
        en: "`continue` does not stop the loop. It only skips the rest of the body in that turn, and then goes to the next turn.\n\nWhere it goes differs. In a `for` loop, `continue` goes to the update first and then to the condition. So `i++` still runs. The program below prints `1` and `3`, because 2 is skipped.\n\nIn a `while` loop, `continue` goes straight to the condition. If `i++` is written below the `continue`, that line is skipped too, `i` does not change, and the loop never ends. Raise `i` before the `continue`.",
      },
      code: `for (let i = 1; i <= 3; i++) {
  if (i === 2) continue;
  console.log(i);
}`,
    },
    {
      title: { id: "Ringkasan", en: "Summary" },
      body: {
        id: "`while` memeriksa dulu, `do ... while` menjalankan dulu. `break` keluar dari loop. `continue` hanya melewati sisa putaran.\n\nSaat membaca loop, tanyakan: kapan kondisi diperiksa, baris mana yang sudah jalan sebelum `break` atau `continue`, dan berapa nilai variabel setelah loop. Jangan menebak nilai akhir dari output terakhir.",
        en: "`while` checks first, `do ... while` runs first. `break` leaves the loop. `continue` only skips the rest of the turn.\n\nWhen you read a loop, ask: when is the condition checked, which lines ran before the `break` or `continue`, and what is the variable after the loop. Do not guess the final value from the last output.",
      },
    },
  ],
};
