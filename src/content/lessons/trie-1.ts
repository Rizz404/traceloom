import type { Lesson } from "../types";

export const trie1: Lesson = {
  level: "trie-1",
  sections: [
    {
      title: { id: "Pohon dari huruf", en: "A tree made of letters" },
      body: {
        id: "Bayangkan kamus yang disusun sebagai jalan bercabang. Dari titik awal, kamu memilih huruf pertama, lalu huruf kedua, dan seterusnya. Kata yang awalnya sama memakai jalan yang sama, lalu berpisah di huruf yang berbeda.\n\nStruktur ini disebut trie atau prefix tree. Titik awalnya adalah root, yang tidak mewakili huruf apa pun. Setiap node punya daftar anak, satu untuk setiap huruf lanjutan, dan sebuah tanda `end`.\n\nTanda `end` penting. Tanpanya kamu tidak bisa tahu apakah `car` memang disimpan, atau hanya bagian awal dari `cart`.",
        en: "Picture a dictionary laid out as a road that forks. From the starting point you pick the first letter, then the second, and so on. Words with the same beginning use the same road and split at the first different letter.\n\nThis structure is called a trie or prefix tree. The starting point is the root, which stands for no letter. Every node has a list of children, one for each next letter, and an `end` mark.\n\nThe `end` mark matters. Without it you cannot tell whether `car` was really stored or is only the start of `cart`.",
      },
    },
    {
      title: { id: "Memasukkan dan mencari", en: "Inserting and searching" },
      body: {
        id: "Untuk insert, mulai di root. Untuk setiap huruf, buat anak jika belum ada, lalu pindah ke anak itu. Di akhir, pasang `end = true` pada node terakhir.\n\nUntuk mencari, ikuti huruf yang sama tanpa membuat apa pun. Jika ada huruf yang tidak punya anak, jawabannya tidak ada. Pencarian prefix cukup sampai di sini. Pencarian kata juga harus memeriksa `end`.\n\nKetiga operasi ini memakan waktu O(L), dengan L panjang teks. Jumlah kata yang tersimpan tidak berpengaruh.",
        en: "To insert, start at the root. For each letter, create the child if it is missing, then move to it. At the end, set `end = true` on the last node.\n\nTo search, follow the same letters without creating anything. If some letter has no child, the answer is no. A prefix search stops here. A word search must also check `end`.\n\nAll three operations take O(L) time, where L is the length of the text. The number of stored words does not matter.",
      },
    },
    {
      title: { id: "Contoh trace", en: "Worked trace" },
      body: {
        id: "Program memasukkan `at` dan `an`. Untuk `at`, node a belum ada sehingga dibuat, lalu node t dibuat. Baris 9 menandai t sebagai akhir kata.\n\nUntuk `an`, node a sudah ada, jadi hanya node n yang dibuat. Sekarang node a punya dua anak.\n\nBaris 13 mengambil node a. Baris 14 mencetak `t,n` sesuai urutan anak dibuat. Baris 15 mencetak `false`, karena `a` sendiri tidak pernah dimasukkan sebagai kata.",
        en: "The program inserts `at` and `an`. For `at`, node a is missing, so it is created, then node t is created. Line 9 marks t as the end of a word.\n\nFor `an`, node a already exists, so only node n is created. Now node a has two children.\n\nLine 13 gets node a. Line 14 prints `t,n`, in the order the children were created. Line 15 prints `false`, because `a` itself was never inserted as a word.",
      },
      code: `const root = { next: {}, end: false };
function insert(word: string) {
  let node = root;
  for (const ch of word) {
    if (!node.next[ch])
      node.next[ch] = { next: {}, end: false };
    node = node.next[ch];
  }
  node.end = true;
}
insert("at");
insert("an");
const a = root.next["a"];
console.log(Object.keys(a.next).join(","));
console.log(a.end);`,
    },
    {
      title: { id: "Kesalahan umum dan ringkasan", en: "Common mistakes and summary" },
      body: {
        id: "Kesalahan pertama: menganggap setiap prefix sebagai kata. Kedua: lupa memasang `end`. Ketiga: membuat node baru padahal anak sudah ada, sehingga seluruh cabang lama hilang.\n\nTrie cocok saat kamu sering bertanya tentang awalan, misalnya saran kata saat mengetik. Harganya adalah memori, karena setiap huruf di jalur baru menjadi satu node dengan daftar anaknya sendiri. Kalau kamu hanya perlu tahu apakah sebuah kata ada, Set lebih sederhana.\n\nSaat menelusuri dengan tangan, gambar root sebagai titik, lalu tambahkan cabang satu huruf demi satu. Beri lingkaran pada node yang bertanda `end`. Gambar itu langsung menunjukkan kata mana yang tersimpan.",
        en: "First mistake: treating every prefix as a word. Second: forgetting to set `end`. Third: creating a new node when the child already exists, which loses the whole old branch.\n\nA trie fits when you often ask about beginnings, such as word suggestions while typing. The price is memory, because every letter on a new path becomes a node with its own list of children. If you only need to know whether a word exists, a Set is simpler.\n\nWhen you trace by hand, draw the root as a dot, then add branches one letter at a time. Circle the nodes marked `end`. The drawing shows at once which words are stored.",
      },
    },
  ],
};
