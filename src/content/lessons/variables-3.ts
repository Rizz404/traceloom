import type { Lesson } from "../types";

export const variables3: Lesson = {
  level: "variables-3",
  sections: [
    {
      title: { id: "Scope: ruangan di dalam rumah", en: "Scope: rooms inside a house" },
      body: {
        id: `Bayangkan sebuah rumah dengan kamar, dan di dalam kamar ada lemari. Dari dalam lemari kamu bisa mengambil barang di kamar atau di ruang rumah. Sebaliknya, orang di ruang rumah tidak bisa melihat isi lemari yang tertutup.

Di program, setiap pasangan \`{\` dan \`}\` membuat ruangan baru yang disebut block scope. Variabel yang dibuat dengan \`let\` atau \`const\` hanya hidup di block tempat ia dideklarasikan, termasuk block di dalamnya.

Saat program bertemu sebuah nama, ia mencari di block sekarang dulu. Kalau tidak ada, ia naik satu level. Kalau masih tidak ada, ia naik lagi, terus sampai level paling luar. Pada program di bawah, baris 5 berada dua level di dalam, tetapi tetap bisa membaca \`house\` dan \`room\`. Baris 8 sudah di luar, jadi hanya \`house\` yang masih bisa dipakai.`,
        en: `Picture a house with a bedroom, and a wardrobe inside the bedroom. From inside the wardrobe you can use things in the bedroom or in the rest of the house. Someone in the house cannot see inside a closed wardrobe.

In a program, each pair of \`{\` and \`}\` creates a new room called a block scope. A variable made with \`let\` or \`const\` lives only in the block where it is declared, including the blocks inside it.

When the program meets a name, it looks in the current block first. If the name is not there, it goes one level out. If it is still not there, it goes out again, up to the outermost level. In the program below, line 5 is two levels deep but can still read \`house\` and \`room\`. Line 8 is outside again, so only \`house\` can be used.`,
      },
      code: `let house = "lamp";
{
  let room = "bed";
  {
    console.log(house, room);
  }
}
console.log(house);`,
    },
    {
      title: { id: "Shadowing atau reassignment?", en: "Shadowing or reassignment?" },
      body: {
        id: `Lihat apakah ada \`let\` atau \`const\` di depan nama. Ini satu-satunya pertanyaan yang perlu kamu jawab.

Dengan \`let\`, kamu membuat kotak baru. Kotak luar dengan nama yang sama tertutup sementara. Ini disebut shadowing. Tanpa \`let\`, kamu mengubah kotak yang sudah ada, yaitu kotak terdekat yang ditemukan saat mencari keluar.

Jejaki program di bawah. Baris 1 membuat \`hp\` luar berisi 100, lalu baris 2 membuat \`mp\` luar berisi 50. Baris 4 membuat \`hp\` baru berisi 1. Baris 5 menulis ke \`mp\` tanpa \`let\`, jadi \`mp\` luar menjadi 0. Baris 6 mencetak \`1 0\`. Setelah block selesai, \`hp\` baru hilang dan baris 8 mencetak \`100 0\`.

Perhatikan bahwa perubahan pada \`mp\` tidak dibatalkan. Akhir block hanya membuang kotak yang dibuat di dalamnya.`,
        en: `Check whether there is a \`let\` or \`const\` in front of the name. That is the only question you need to answer.

With \`let\`, you create a new box. The outer box with the same name is hidden for a while. This is called shadowing. Without \`let\`, you change a box that already exists, namely the nearest one found while looking outward.

Trace the program below. Line 1 creates the outer \`hp\` with 100, then line 2 creates the outer \`mp\` with 50. Line 4 creates a new \`hp\` holding 1. Line 5 writes to \`mp\` without \`let\`, so the outer \`mp\` becomes 0. Line 6 prints \`1 0\`. When the block ends, the new \`hp\` disappears and line 8 prints \`100 0\`.

Notice that the change to \`mp\` is not undone. The end of a block only throws away the boxes made inside it.`,
      },
      code: `let hp = 100;
let mp = 50;
{
  let hp = 1;
  mp = 0;
  console.log(hp, mp);
}
console.log(hp, mp);`,
    },
    {
      title: { id: "const: label yang tidak bisa dipindah", en: "const: a label that cannot move" },
      body: {
        id: `\`const\` membuat nama yang harus diisi saat dideklarasikan dan tidak boleh diberi nilai baru. Jika kamu mencobanya, program berhenti dengan \`TypeError\` tepat di baris itu. Baris sebelumnya sudah terlanjur berjalan.

\`const\` tetap mengikuti aturan scope. Block di dalam boleh membuat \`const\` atau \`let\` dengan nama yang sama, karena itu kotak lain.

Pakai \`const\` sebagai pilihan utama. Pakai \`let\` hanya saat nilainya memang akan berubah. Dengan begitu, pembaca tahu variabel mana yang perlu diikuti.`,
        en: `\`const\` creates a name that must get its value at the declaration and can never get a new one. If you try, the program stops with a \`TypeError\` on that line. The lines before it have already run.

\`const\` follows the same scope rules. An inner block may create its own \`const\` or \`let\` with the same name, because that is another box.

Use \`const\` as your first choice. Use \`let\` only when the value will really change. Then a reader knows which variables to follow.`,
      },
    },
    {
      title: { id: "Temporal dead zone", en: "Temporal dead zone" },
      body: {
        id: `Program berjalan dari atas ke bawah, tetapi sebuah block sudah tahu sejak awal nama apa saja yang akan dideklarasikan di dalamnya.

Jadi jika ada \`let level\` di dalam block, nama \`level\` di seluruh block itu merujuk ke kotak baru, bahkan pada baris di atas deklarasinya. Kotak itu belum boleh dipakai. Rentang dari awal block sampai baris deklarasi disebut temporal dead zone.

Membaca atau menulisnya di rentang itu menimbulkan \`ReferenceError\`. Program tidak meminjam \`level\` dari luar. Perbaikannya sederhana: deklarasikan variabel sebelum memakainya, atau beri nama yang berbeda.

Pada program di bawah, baris 3 sampai 5 aman karena \`level\` baru dipakai setelah dideklarasikan. Kalau baris 3 dan 4 ditukar, program akan error.`,
        en: `A program runs from top to bottom, but a block knows from the start which names will be declared inside it.

So if there is a \`let level\` inside a block, the name \`level\` means the new box in the whole block, even on lines above the declaration. That box cannot be used yet. The stretch from the start of the block to the declaration line is called the temporal dead zone.

Reading or writing it there throws a \`ReferenceError\`. The program does not borrow the outer \`level\`. The fix is simple: declare a variable before you use it, or give it a different name.

In the program below, lines 3 to 5 are safe because \`level\` is used only after it is declared. If you swapped lines 3 and 4, the program would fail.`,
      },
      code: `const level = 1;
{
  const level = 2;
  console.log(level);
}
console.log(level);`,
    },
    {
      title: { id: "Cara menelusuri tanpa bingung", en: "How to trace without getting lost" },
      body: {
        id: `Gambar satu kotak untuk setiap deklarasi, bukan untuk setiap nama. Dua \`let x\` berarti dua kotak.

Kelompokkan kotak menurut block. Saat sebuah baris memakai nama, cari dari block sekarang lalu naik level demi level.

Saat block selesai, coret hanya kotak milik block itu. Semua perubahan pada kotak luar tetap berlaku.`,
        en: `Draw one box for each declaration, not for each name. Two \`let x\` lines mean two boxes.

Group the boxes by block. When a line uses a name, search the current block, then go out level by level.

When a block ends, cross out only its own boxes. Every change to an outer box stays.`,
      },
    },
  ],
};
