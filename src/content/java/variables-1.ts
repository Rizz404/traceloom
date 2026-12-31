import type { LevelContent } from "../types";

const base = { version: 1, level: "variables-1" };
const predict = {
  id: "Tulis semua output program, satu baris per IO.println().",
  en: "Write everything the program prints, one line per IO.println().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const variables1: LevelContent = {
  lesson: {
    level: "variables-1",
    sections: [
      {
        title: { id: "Variabel itu kotak berlabel", en: "A variable is a labelled box" },
        body: {
          id: "Bayangkan sebuah kotak penyimpanan dengan label di luarnya. Labelnya adalah nama variabel, dan isinya adalah nilai. Saat kamu butuh isinya, kamu cukup menyebut namanya.\n\nDi Java, kamu juga menulis jenis isi kotak itu. `int age = 20;` membuat kotak bernama `age` untuk bilangan bulat dan mengisinya dengan 20. Membuat kotak disebut declaration. Mengisinya dengan tanda `=` disebut assignment. Setiap perintah seperti ini diakhiri titik koma.\n\nSatu kotak hanya memuat satu nilai pada satu waktu. Untuk mengisinya lagi, tulis namanya tanpa `int`, misalnya `age = 21;`. Nilai lama hilang. Menulis `int age` dua kali di tempat yang sama ditolak oleh compiler, yaitu alat yang memeriksa seluruh kode sebelum program berjalan.\n\nProgram mulai dari `void main()`. Isinya ada di antara kurung kurawal. `IO.println()` mencetak satu nilai, lalu pindah baris.",
          en: "Picture a storage box with a label on the outside. The label is the variable name, and the content is the value. When you need the content, you just say the name.\n\nIn Java you also write what kind of content the box holds. `int age = 20;` creates a box called `age` for whole numbers and fills it with 20. Creating the box is called a declaration. Filling it with the `=` sign is called an assignment. Each statement like this ends with a semicolon.\n\nOne box holds only one value at a time. To fill it again, write its name without `int`, for example `age = 21;`. The old value is gone. Writing `int age` twice in the same place is rejected by the compiler, the tool that checks all the code before the program runs.\n\nA program starts at `void main()`. Its body sits between the curly braces. `IO.println()` prints one value and then moves to a new line.",
        },
      },
      {
        title: { id: "Kanan dulu, baru kiri", en: "Right side first, then left" },
        body: {
          id: "Tanda `=` bukan berarti \"sama dengan\" seperti di matematika. Artinya: hitung bagian kanan, lalu simpan hasilnya ke variabel di bagian kiri.\n\nKarena itu `coins = coins + 8;` masuk akal. Program membaca nilai `coins` yang sekarang, menambah 8, lalu menaruh hasilnya kembali ke `coins`.\n\nProgram berjalan dari atas ke bawah. Setiap baris memakai nilai pada saat baris itu dijalankan. Pada program di bawah, baris 3 mencetak 15. Baris 4 mengubah `coins` menjadi 23. Baris 5 mencetak 23. Output baris 3 yang sudah tercetak tidak ikut berubah.",
          en: "The `=` sign does not mean \"equals\" as in maths. It means: work out the right side, then store the result in the variable on the left.\n\nThat is why `coins = coins + 8;` makes sense. The program reads the current value of `coins`, adds 8 and puts the result back into `coins`.\n\nA program runs from top to bottom. Each line uses the values at the moment it runs. In the program below, line 3 prints 15. Line 4 changes `coins` to 23. Line 5 prints 23. What line 3 already printed does not change.",
        },
        code: `void main() {
  int coins = 15;
  IO.println(coins);
  coins = coins + 8;
  IO.println(coins);
}`,
      },
      {
        title: { id: "Menyalin nilai tidak membuat ikatan", en: "Copying a value creates no link" },
        body: {
          id: "Saat kamu menulis `int b = a;`, program membaca isi `a` lalu menyalinnya ke kotak baru `b`. Untuk angka, salinan itu berdiri sendiri.\n\nLihat jejak program ini. Baris 2 membuat `a` berisi 5. Baris 3 membuat `b` berisi 5. Baris 4 mengganti isi `a` menjadi 12. `b` tidak ikut berubah.\n\nBaris 5 mencetak `12 5`. Tanda `+` di sini menggabungkan nilai dengan teks `\" \"` yang berisi satu spasi, supaya dua angka tercetak dalam satu baris.\n\nKesalahan yang sering terjadi adalah menganggap `b` akan selalu mengikuti `a`. Tidak. `=` hanya bekerja sekali, pada saat baris itu dijalankan. Hal yang sama berlaku untuk hasil hitungan. Setelah `int total = a + 1;`, mengubah `a` belakangan tidak mengubah `total`.",
          en: "When you write `int b = a;`, the program reads the content of `a` and copies it into a new box `b`. For numbers, that copy stands on its own.\n\nFollow this program. Line 2 creates `a` with 5. Line 3 creates `b` with 5. Line 4 replaces the content of `a` with 12. `b` does not change along with it.\n\nLine 5 prints `12 5`. The `+` sign here joins the values with the text `\" \"`, which holds one space, so that two numbers are printed on one line.\n\nA common mistake is to think that `b` will always follow `a`. It will not. `=` works only once, when the line runs. The same is true for calculated results. After `int total = a + 1;`, changing `a` later does not change `total`.",
        },
        code: `void main() {
  int a = 5;
  int b = a;
  a = 12;
  IO.println(a + " " + b);
}`,
      },
      {
        title: { id: "Menukar dua nilai", en: "Swapping two values" },
        body: {
          id: "Kamu punya dua gelas berisi jus berbeda dan ingin menukar isinya. Kalau langsung dituang, jusnya tercampur. Kamu butuh gelas ketiga yang kosong.\n\nDi program, masalahnya mirip. Kalau kamu menulis `x = y;` lalu `y = x;`, nilai lama `x` sudah hilang di langkah pertama. Kedua variabel akan berisi nilai lama `y`.\n\nSolusinya adalah variabel sementara. Di program bawah, baris 4 menyimpan 3 ke `temp`. Baris 5 mengubah `x` menjadi 7. Baris 6 mengambil 3 dari `temp` untuk `y`. Baris 7 mencetak `7 3`.\n\nUrutannya penting. Simpan dulu nilai yang akan ditimpa, baru timpa.",
          en: "You have two glasses with different juice and want to swap them. If you pour one straight into the other, they mix. You need a third, empty glass.\n\nA program has a similar problem. If you write `x = y;` and then `y = x;`, the old value of `x` is already gone after the first step. Both variables end up with the old value of `y`.\n\nThe solution is a temporary variable. In the program below, line 4 saves 3 in `temp`. Line 5 changes `x` to 7. Line 6 takes 3 from `temp` for `y`. Line 7 prints `7 3`.\n\nThe order matters. First save the value that will be overwritten, then overwrite it.",
        },
        code: `void main() {
  int x = 3;
  int y = 7;
  int temp = x;
  x = y;
  y = temp;
  IO.println(x + " " + y);
}`,
      },
      {
        title: { id: "Checklist sebelum menebak output", en: "Checklist before you predict output" },
        body: {
          id: "Buat tabel kecil dengan satu kolom per variabel. Jalankan program baris demi baris, dan perbarui hanya kolom yang ada di sebelah kiri `=`.\n\nHitung bagian kanan memakai isi tabel saat itu. Jangan memakai nilai dari baris yang belum dijalankan.\n\nSaat ada `IO.println()`, tulis nilai yang berlaku pada saat itu, bukan nilai terakhir di akhir program.\n\nIngat bahwa salinan angka tidak terhubung dengan aslinya. Untuk menukar nilai, pastikan nilai lama disimpan sebelum ditimpa.",
          en: "Draw a small table with one column per variable. Run the program line by line, and update only the column that is on the left of `=`.\n\nWork out the right side with what the table holds at that moment. Do not use values from lines that have not run yet.\n\nAt an `IO.println()`, write down the value at that moment, not the final value at the end of the program.\n\nRemember that a copy of a number is not linked to the original. To swap values, make sure the old value is saved before it is overwritten.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "java-variables-1-latest-value",
      prompt: predict,
      explanation: {
        id: "Setiap IO.println mencetak nilai score pada saat baris itu dijalankan. Yang pertama mencetak 14. Setelah itu score menjadi 30, lalu 30 + 9 = 39, jadi yang kedua mencetak 39.",
        en: "Each IO.println prints the value score has at the moment the line runs. The first one prints 14. After that score becomes 30 and then 30 + 9 = 39, so the second one prints 39.",
      },
      task: {
        type: "output",
        code: `void main() {
  int score = 14;
  IO.println(score);
  score = 30;
  score = score + 9;
  IO.println(score);
}`,
      },
    },
    {
      ...base,
      id: "java-variables-1-copy",
      prompt: { id: "Apa output program ini?", en: "What does this program print?" },
      code: `void main() {
  int price = 7;
  int saved = price;
  price = 12;
  IO.println(price + " " + saved);
}`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "12 12", en: "12 12" },
            { id: "7 7", en: "7 7" },
            { id: "7 12", en: "7 12" },
            { id: "12 7", en: "12 7" },
          ],
        },
      ],
      explanation: {
        id: "Baris 3 menyalin nilai 7 ke saved, bukan menghubungkan saved dengan price. Saat price berubah menjadi 12, saved tetap 7.",
        en: "Line 3 copies the value 7 into saved. It does not link saved to price. When price becomes 12, saved stays 7.",
      },
      task: { type: "choice", answers: [3] },
    },
    {
      ...base,
      id: "java-variables-1-order",
      prompt: fill,
      explanation: {
        id: "Baris dijalankan dari atas ke bawah, dan ruas kanan dihitung dengan nilai saat itu. y menjadi 7, x menjadi 14, lalu y menjadi 8. Perubahan x di baris 4 tidak menghitung ulang baris 3 dengan sendirinya.",
        en: "Lines run from top to bottom, and the right side uses the values of that moment. y becomes 7, x becomes 14, then y becomes 8. Changing x on line 4 does not run line 3 again.",
      },
      task: {
        type: "trace",
        code: `void main() {
  int x = 4;
  int y = x + 3;
  x = y * 2;
  y = x - 6;
}`,
        checkpoints: [
          { line: 3, visit: 1, variables: ["x", "y"] },
          { line: 4, visit: 1, variables: ["x", "y"] },
          { line: 5, visit: 1, variables: ["x", "y"] },
        ],
      },
    },
    {
      ...base,
      id: "java-variables-1-two-swaps",
      prompt: predict,
      explanation: {
        id: "left = right menimpa nilai 2 sebelum sempat disimpan, sehingga keduanya menjadi 6. Untuk top dan bottom, temp menyimpan 8 lebih dulu, jadi keduanya benar-benar tertukar.",
        en: "left = right overwrites 2 before it is saved anywhere, so both become 6. For top and bottom, temp saves 8 first, so the two really swap.",
      },
      task: {
        type: "output",
        code: `void main() {
  int left = 2;
  int right = 6;
  left = right;
  right = left;
  int top = 8;
  int bottom = 1;
  int temp = top;
  top = bottom;
  bottom = temp;
  IO.println(left + " " + right);
  IO.println(top + " " + bottom);
}`,
      },
    },
    {
      ...base,
      id: "java-variables-1-temp",
      prompt: fill,
      explanation: {
        id: "temp menyimpan nilai lama a, yaitu 9. a mengambil nilai b, lalu b mengambil nilai lama a dari temp. temp adalah salinan, jadi tetap 9 walaupun a berubah lagi menjadi 9 + 4 = 13 di baris 8.",
        en: "temp keeps the old value of a, which is 9. a takes the value of b, then b takes the old value of a from temp. temp is a copy, so it stays 9 even when a changes again to 9 + 4 = 13 on line 8.",
      },
      task: {
        type: "trace",
        code: `void main() {
  int a = 9;
  int b = 4;
  int temp = a;
  a = b;
  b = temp;
  int c = a;
  a = b + c;
}`,
        checkpoints: [
          { line: 5, visit: 1, variables: ["a", "b", "temp"] },
          { line: 6, visit: 1, variables: ["a", "b"] },
          { line: 8, visit: 1, variables: ["a", "b", "c", "temp"] },
        ],
      },
    },
    {
      ...base,
      id: "java-variables-1-rotate",
      prompt: {
        id: "rotate adalah method, yaitu kumpulan baris yang punya nama. Ia menerima a, b, dan c, lalu memberikan hasilnya lewat return. rotate harus menggeser nilai ke kanan: b mendapat nilai lama a, c mendapat nilai lama b, dan a mendapat nilai lama c. a, b, dan c adalah bilangan bulat 0 sampai 9. Baris return menggabungkan ketiganya menjadi satu angka, jadi jangan diubah. Perbaiki baris assignment-nya.",
        en: "rotate is a method, a group of lines with a name. It receives a, b and c and gives back its result with return. rotate must shift the values right: b gets the old a, c gets the old b, and a gets the old c. a, b and c are whole numbers from 0 to 9. The return line joins the three into one number, so leave it as it is. Fix the assignment lines.",
      },
      starter: `int rotate(int a, int b, int c) {
  c = b;
  b = a;
  a = c;
  return a * 100 + b * 10 + c;
}`,
      solution: `int rotate(int a, int b, int c) {
  int last = c;
  c = b;
  b = a;
  a = last;
  return a * 100 + b * 10 + c;
}`,
      explanation: {
        id: "Saat a = c dijalankan, c sudah berisi nilai b, jadi nilai lama c hilang. Simpan dulu nilai c di variabel sementara sebelum baris pertama menimpanya.",
        en: "By the time a = c runs, c already holds the value of b, so the old c is lost. Save c in a temporary variable before the first line overwrites it.",
      },
      task: {
        type: "code",
        tests: [
          { call: "rotate(1, 2, 3)", expected: "312" },
          { call: "rotate(5, 0, 8)", expected: "850" },
          { call: "rotate(0, 7, 2)", expected: "207", hidden: true },
          { call: "rotate(9, 9, 4)", expected: "499", hidden: true },
        ],
      },
    },
  ],
};
