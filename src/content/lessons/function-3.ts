import type { Lesson } from "../types";

export const function3: Lesson = {
  level: "function-3",
  sections: [
    {
      title: { id: "Function di dalam function", en: "Functions inside functions" },
      body: {
        id: "Bayangkan jalur perakitan. Satu orang memotong, orang berikutnya mengecat hasil potongannya. Setiap orang punya satu tugas, dan hasilnya diteruskan.\n\nMenggabungkan function seperti ini disebut function composition. Nilai return satu function dipakai sebagai argument function lain, misalnya `format(square(4))`.\n\nKomputer menyelesaikan yang paling dalam dulu. `square(4)` berjalan lebih dulu dan menjadi 16. Baru kemudian `format(16)` berjalan. Jadi kamu membaca ekspresi seperti ini dari dalam ke luar.",
        en: "Picture an assembly line. One person cuts, and the next one paints the cut piece. Each person has one job and passes the result on.\n\nJoining functions like this is called function composition. The return value of one function becomes the argument of another, for example `format(square(4))`.\n\nThe computer finishes the innermost part first. `square(4)` runs first and turns into 16. Only then does `format(16)` run. So you read such an expression from the inside out.",
      },
      code: `function square(n: number): number {
  return n * n;
}
function format(n: number): string {
  return "Result: " + n;
}
console.log(format(square(4)));`,
    },
    {
      title: { id: "Call stack: tumpukan piring", en: "The call stack: a pile of plates" },
      body: {
        id: "Komputer harus ingat function mana yang sedang menunggu. Ia memakai call stack, yang bekerja seperti tumpukan piring. Piring terakhir yang ditaruh adalah piring pertama yang diambil. Urutan ini disebut last in, first out.\n\nSetiap pemanggilan menaruh satu frame di atas stack. Frame itu menyimpan parameter, variabel lokal, dan posisi baris. Saat `return` atau function selesai, frame paling atas dibuang.\n\nSetelah itu, function di bawahnya melanjutkan tepat di tempat ia berhenti. Ia tidak mulai dari awal lagi.",
        en: "The computer has to remember which functions are waiting. It uses the call stack, which works like a pile of plates. The last plate you put on is the first one you take off. This order is called last in, first out.\n\nEvery call puts one frame on top of the stack. The frame holds the parameters, the local variables and the current line. On `return`, or when the function ends, the top frame is removed.\n\nThen the function below goes on exactly where it paused. It does not start again from the top.",
      },
    },
    {
      title: { id: "Contoh trace: siapa menunggu siapa", en: "Worked trace: who waits for whom" },
      body: {
        id: "Program mulai di baris 11 yang memanggil `outer`. Stack berisi `outer`. Baris 6 mencetak `A`.\n\nBaris 7 memanggil `inner`, jadi `inner` ditaruh di atas `outer`. `outer` menunggu. Baris 2 mencetak `B`, lalu baris 3 mengembalikan 2. Frame `inner` dibuang.\n\n`outer` melanjutkan baris 7 dan menyimpan 2 di `x`. Baris 8 mencetak `C`, lalu baris 9 mengembalikan 3. Terakhir, baris 11 mencetak 3. Outputnya `A`, `B`, `C`, `3`.",
        en: "The program starts on line 11, which calls `outer`. The stack holds `outer`. Line 6 prints `A`.\n\nLine 7 calls `inner`, so `inner` goes on top of `outer`. `outer` waits. Line 2 prints `B`, then line 3 returns 2. The frame of `inner` is removed.\n\n`outer` goes on with line 7 and stores 2 in `x`. Line 8 prints `C`, then line 9 returns 3. Finally, line 11 prints 3. The output is `A`, `B`, `C`, `3`.",
      },
      code: `function inner(): number {
  console.log("B");
  return 2;
}
function outer(): number {
  console.log("A");
  const x = inner();
  console.log("C");
  return x + 1;
}
console.log(outer());`,
    },
    {
      title: { id: "Output dan return berjalan di waktu berbeda", en: "Output and return happen at different times" },
      body: {
        id: "`console.log` di dalam function mencetak seketika, saat baris itu berjalan. Nilai return baru bisa dicetak setelah function selesai dan kembali ke pemanggil.\n\nKarena itu, pada `console.log(sum(load(1), load(2)))`, pesan dari `load(1)` muncul dulu, lalu pesan `load(2)`, lalu `sum` berjalan, dan hasil akhirnya dicetak paling terakhir. Argument dihitung dari kiri ke kanan.",
        en: "A `console.log` inside a function prints right away, when that line runs. A return value can only be printed after the function has finished and gone back to the caller.\n\nSo in `console.log(sum(load(1), load(2)))`, the message of `load(1)` comes first, then the message of `load(2)`, then `sum` runs, and the final result is printed last. Arguments are computed from left to right.",
      },
      code: `function load(n: number): number {
  console.log("load", n);
  return n * 10;
}
function sum(a: number, b: number): number {
  console.log("sum");
  return a + b;
}
console.log(sum(load(1), load(2)));`,
    },
    {
      title: { id: "Kesalahan umum dan ringkasan", en: "Common mistakes and summary" },
      body: {
        id: "Kesalahan pertama: membaca panggilan bersarang dari luar ke dalam. Kedua: mengira function pemanggil selesai dulu sebelum function yang dipanggil berjalan. Ketiga: menaruh output nilai return di posisi yang salah.\n\nSaat menelusuri program, gambar stack di kertas. Tulis nama function saat dipanggil, dan coret saat ia kembali. Di samping setiap nama, catat parameternya dan baris tempat ia menunggu.\n\nIngat tiga hal: yang paling dalam berjalan dulu, yang terakhir dipanggil selesai duluan, dan output muncul sesuai urutan baris yang benar-benar dijalankan.",
        en: "First mistake: reading nested calls from the outside in. Second: thinking the caller finishes before the called function runs. Third: putting the printed return value at the wrong place in the output.\n\nWhen you trace a program, draw the stack on paper. Write the name of a function when it is called, and cross it out when it returns. Next to each name, note its parameters and the line where it waits.\n\nRemember three things: the innermost call runs first, the last call made finishes first, and output appears in the order in which lines really run.",
      },
    },
  ],
};
