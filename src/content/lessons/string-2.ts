import type { Lesson } from "../types";

export const string2: Lesson = {
  level: "string-2",
  sections: [
    {
      title: { id: "Merangkai string baru", en: "Building a new string" },
      body: {
        id: `Bayangkan kamu membuat gelang manik-manik. Kamu mulai dari tali kosong dan menambah manik satu per satu. Di program, tali kosong itu adalah \`""\`.

Karena string tidak bisa diubah, \`result += ch\` sebenarnya membuat string baru yang berisi isi lama ditambah \`ch\`, lalu menyimpannya di \`result\`.

Posisi menentukan urutan. \`result += ch\` menaruh karakter di belakang. \`result = ch + result\` menaruhnya di depan, sehingga hasilnya terbalik. Program di bawah menampilkan keduanya. Baris 7 mencetak \`cat tac\`.`,
        en: `Imagine making a bead bracelet. You start with an empty thread and add beads one at a time. In a program, the empty thread is \`""\`.

Because a string cannot be changed, \`result += ch\` really creates a new string holding the old content plus \`ch\`, then stores it in \`result\`.

The position decides the order. \`result += ch\` puts the character at the back. \`result = ch + result\` puts it in front, so the result is reversed. The program below shows both. Line 7 prints \`cat tac\`.`,
      },
      code: `let same = "";
let back = "";
for (const ch of "cat") {
  same += ch;
  back = ch + back;
}
console.log(same, back);`,
    },
    {
      title: { id: "split dan join", en: "split and join" },
      body: {
        id: `\`split\` memotong string menjadi array. \`join\` menggabungkan array kembali menjadi string. Pemisah yang kamu beri menentukan hasilnya.

\`split(" ")\` memberi daftar kata. \`split("")\` memberi daftar karakter. Pada \`join\`, pemisah hanya muncul di antara bagian, tidak di awal atau akhir.

Untuk hasil yang panjang, banyak programmer mengumpulkan potongan dulu di array dengan \`push\`, lalu memanggil \`join\` sekali di akhir. Cara ini rapi karena pemisahnya diurus otomatis. Dengan \`+=\`, kamu harus mencegah sendiri koma sisa di ujung. Untuk string pendek, \`+=\` sudah cukup.`,
        en: `\`split\` cuts a string into an array. \`join\` glues an array back into a string. The separator you give decides the result.

\`split(" ")\` gives a list of words. \`split("")\` gives a list of characters. With \`join\`, the separator appears only between parts, never at the start or end.

For longer results, many programmers first collect the pieces in an array with \`push\`, then call \`join\` once at the end. This is tidy because the separators are handled for you. With \`+=\`, you must avoid a leftover comma at the end yourself. For short strings, \`+=\` is fine.`,
      },
      code: `const parts: string[] = [];
for (const word of "one two three".split(" ")) {
  parts.push(word.toUpperCase());
}
console.log(parts.join(", "));`,
    },
    {
      title: { id: "Membalik dan mengecek palindrome", en: "Reversing and checking palindromes" },
      body: {
        id: `Palindrome adalah teks yang sama dibaca dari dua arah, seperti \`level\`. Salah satu cara mengeceknya: balik teksnya, lalu bandingkan dengan aslinya. Array punya \`reverse\`, string tidak. Jadi urutannya \`split\`, \`reverse\`, \`join\`.

Cara lain memakai dua penunjuk, satu di awal dan satu di akhir. Bandingkan, lalu geser keduanya ke tengah. Begitu ada pasangan berbeda, jawabannya sudah pasti bukan.

Huruf besar berbeda dari huruf kecil, jadi \`Level\` perlu diubah dulu dengan \`toLowerCase\`. Di program bawah, baris 3 mencetak \`false\` dan baris 5 mencetak \`true\`.`,
        en: `A palindrome is a text that reads the same in both directions, like \`level\`. One way to check: reverse the text and compare it with the original. Arrays have \`reverse\`, strings do not. So the order is \`split\`, \`reverse\`, \`join\`.

Another way uses two pointers, one at the start and one at the end. Compare, then move both toward the middle. As soon as a pair differs, the answer is definitely no.

Uppercase differs from lowercase, so \`Level\` needs \`toLowerCase\` first. In the program below, line 3 prints \`false\` and line 5 prints \`true\`.`,
      },
      code: `const word = "Level";
const flipped = word.split("").reverse().join("");
console.log(flipped === word);
const low = word.toLowerCase();
console.log(low.split("").reverse().join("") === low);`,
    },
    {
      title: { id: "Membandingkan urutan string", en: "Comparing string order" },
      body: {
        id: `\`<\` dan \`>\` pada string membandingkan kode karakter dari kiri ke kanan. Perbandingan selesai pada karakter pertama yang berbeda. Kalau satu string habis lebih dulu, yang lebih pendek dianggap lebih kecil.

Akibatnya, \`"10" < "9"\` bernilai \`true\`, karena \`1\` lebih kecil dari \`9\`. Ini bukan perbandingan angka. Ubah dengan \`Number\` jika kamu ingin nilai angkanya.

Semua huruf besar punya kode lebih kecil dari huruf kecil. Jadi \`"Zoo" < "ant"\` juga \`true\`.`,
        en: `\`<\` and \`>\` on strings compare character codes from left to right. The comparison ends at the first character that differs. If one string runs out first, the shorter one counts as smaller.

So \`"10" < "9"\` is \`true\`, because \`1\` is smaller than \`9\`. This is not a number comparison. Convert with \`Number\` if you want the numeric values.

All uppercase letters have smaller codes than lowercase ones. So \`"Zoo" < "ant"\` is also \`true\`.`,
      },
      code: `console.log("10" < "9");
console.log(Number("10") < Number("9"));
console.log("Zoo" < "ant");
console.log("car" < "cart");`,
    },
    {
      title: { id: "Ringkasan", en: "Summary" },
      body: {
        id: `Perhatikan sisi mana karakter baru ditempel.

Cek pemisah pada \`split\` dan \`join\`, karena string kosong dan spasi memberi hasil yang sangat berbeda.

Sebelum membandingkan teks, samakan huruf besar kecilnya, dan pastikan kamu memang ingin urutan karakter, bukan urutan angka.`,
        en: `Watch which side a new character is attached to.

Check the separator in \`split\` and \`join\`, because an empty string and a space give very different results.

Before you compare texts, make the letter case the same, and make sure you really want character order, not number order.`,
      },
    },
  ],
};
