import type { Lesson } from "../types";

export const conditional3: Lesson = {
  level: "conditional-3",
  sections: [
    {
      title: { id: "Satu nilai, banyak pilihan", en: "One value, many choices" },
      body: {
        id: "Bayangkan mesin minuman. Kamu menekan satu nomor, lalu mesin langsung menuju minuman dengan nomor itu. `switch` bekerja mirip: ia mengambil satu nilai dan mencari label yang cocok.\n\n`switch` menulis nilai yang diperiksa di dalam kurung. Setiap `case` berisi satu nilai pembanding. Program masuk di `case` pertama yang cocok.\n\n`break` mengakhiri `switch`. `default` dipakai kalau tidak ada `case` yang cocok, dan sifatnya opsional.",
        en: "Picture a drink machine. You press one number, and the machine goes straight to the drink with that number. `switch` works in a similar way: it takes one value and looks for the matching label.\n\n`switch` puts the value to check inside parentheses. Each `case` holds one value to compare with. The program enters at the first `case` that matches.\n\n`break` ends the `switch`. `default` is used when no `case` matches, and it is optional.",
      },
      code: `const choice = 2;
switch (choice) {
  case 1:
    console.log("Water");
    break;
  case 2:
    console.log("Tea");
    break;
  default:
    console.log("No drink");
}
console.log("Thank you");`,
    },
    {
      title: { id: "Perbandingan ketat", en: "Strict comparison" },
      body: {
        id: "`switch` membandingkan dengan aturan yang sama seperti `===`. Nilai dan type harus sama. String `\"2\"` tidak cocok dengan `case 2`.\n\nHuruf besar dan kecil juga dibedakan. `\"yes\"` tidak cocok dengan `case \"Yes\"`. Kalau tidak ada yang cocok dan tidak ada `default`, `switch` tidak melakukan apa pun.\n\nPada contoh, `answer` adalah string. Baris 3 tidak cocok karena berisi number, jadi program masuk ke `default`.",
        en: "`switch` compares with the same rules as `===`. The value and the type must both match. The string `\"2\"` does not match `case 2`.\n\nUppercase and lowercase are different too. `\"yes\"` does not match `case \"Yes\"`. When nothing matches and there is no `default`, the `switch` does nothing.\n\nIn the example, `answer` is a string. Line 3 does not match because it holds a number, so the program goes to `default`.",
      },
      code: `const answer = "2";
switch (answer) {
  case 2:
    console.log("number");
    break;
  default:
    console.log("no match");
}`,
    },
    {
      title: { id: "Fall-through", en: "Fall-through" },
      body: {
        id: "`case` hanya menentukan titik masuk, bukan batas akhir. Tanpa `break`, program terus menjalankan isi `case` berikutnya tanpa memeriksa nilainya. Ini disebut fall-through.\n\nPada contoh, `step` bernilai 1. Baris 4 mencetak Wash. Tidak ada `break`, jadi baris 6 mencetak Rinse. Baris 8 mencetak Dry, lalu `break` di baris 9 keluar. Baris 11 tidak berjalan.\n\nFall-through berguna untuk mengelompokkan `case`. Tulis beberapa label berurutan tanpa isi, lalu satu isi bersama, misalnya `case 6:` diikuti `case 7:` untuk akhir pekan.",
        en: "A `case` only sets the entry point, not the end. Without `break`, the program keeps running the body of the next `case` without checking its value. This is called fall-through.\n\nIn the example, `step` is 1. Line 4 prints Wash. There is no `break`, so line 6 prints Rinse. Line 8 prints Dry, then the `break` on line 9 leaves. Line 11 does not run.\n\nFall-through is useful for grouping cases. Write several labels in a row with no body, then one shared body, for example `case 6:` followed by `case 7:` for the weekend.",
      },
      code: `const step = 1;
switch (step) {
  case 1:
    console.log("Wash");
  case 2:
    console.log("Rinse");
  case 3:
    console.log("Dry");
    break;
  case 4:
    console.log("Fold");
}`,
    },
    {
      title: { id: "default dan baris setelah switch", en: "default and the lines after switch" },
      body: {
        id: "`default` boleh ditulis di mana saja. Program tetap memeriksa semua `case` dulu. `default` baru dipilih kalau tidak ada yang cocok, walaupun letaknya di atas `case` lain.\n\nAturan fall-through juga berlaku untuk `default`. Kalau `default` ada di tengah dan tidak punya `break`, program jatuh ke `case` di bawahnya.\n\n`break` hanya keluar dari `switch`. Baris setelah kurung kurawal penutup tetap berjalan. Mengubah variabel di dalam `case` juga tidak membuat `switch` memilih ulang.",
        en: "`default` may be written anywhere. The program still checks every `case` first. `default` is chosen only when nothing matches, even when it sits above other cases.\n\nThe fall-through rule applies to `default` too. When `default` is in the middle and has no `break`, the program falls into the `case` below it.\n\n`break` only leaves the `switch`. The lines after the closing brace still run. Changing a variable inside a `case` does not make the `switch` choose again either.",
      },
    },
    {
      title: { id: "Daftar periksa", en: "Checklist" },
      body: {
        id: "Saat menelusuri `switch`, cari dulu nilainya. Lalu cari `case` yang sama persis, termasuk type-nya. Kalau tidak ada, cari `default`.\n\nDari titik masuk itu, jalankan baris ke bawah sampai menemukan `break` atau akhir `switch`. Setelah itu lanjutkan ke baris di bawahnya.\n\nKesalahan yang paling sering adalah lupa `break`. Kalau kamu memang sengaja membiarkan fall-through, beri komentar supaya pembaca lain tahu.",
        en: "When you trace a `switch`, find the value first. Then find the `case` that is exactly equal, type included. If there is none, find `default`.\n\nFrom that entry point, run the lines downward until you reach a `break` or the end of the `switch`. Then continue with the line below it.\n\nThe most common mistake is forgetting `break`. When you leave fall-through on purpose, add a comment so other readers know.",
      },
    },
  ],
};
