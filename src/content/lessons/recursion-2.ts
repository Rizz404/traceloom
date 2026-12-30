import type { Lesson } from "../types";

export const recursion2: Lesson = {
  level: "recursion-2",
  sections: [
    {
      title: { id: "Lebih dari satu cabang", en: "More than one branch" },
      body: {
        id: "Bayangkan silsilah keluarga. Kamu punya dua orang tua, dan masing-masing juga punya dua orang tua. Untuk menghitung semuanya, kamu menelusuri satu sisi sampai habis, lalu sisi yang lain.\n\nBranching recursion memanggil dirinya lebih dari satu kali dalam satu pemanggilan. Pemanggilannya membentuk pohon. Program tidak menjalankan cabang secara bersamaan. Cabang pertama selesai seluruhnya, baru cabang kedua mulai.",
        en: "Think of a family tree. You have two parents, and each of them also has two parents. To count everyone, you follow one side to the end, and then the other side.\n\nBranching recursion calls itself more than once inside one call. The calls form a tree. The program does not run the branches at the same time. The first branch finishes completely, and only then does the second one start.",
      },
    },
    {
      title: { id: "Trace sebuah pohon", en: "Tracing a tree" },
      body: {
        id: "Program di bawah menyusun semua string biner sepanjang 2. Pemanggilan pertama punya `text` kosong. Ia memanggil cabang \"0\" dulu. Cabang itu memanggil \"00\" dan \"01\", yang keduanya base case. Setelah cabang \"0\" selesai, barulah cabang \"1\" berjalan.\n\nOutputnya `00`, `01`, `10`, `11`. Saat trace, gambar pohonnya dan telusuri dari kiri ke kanan. Setiap pemanggilan punya `text` sendiri, jadi cabang tidak saling mengganggu.",
        en: "The program below builds all binary strings of length 2. The first call has an empty `text`. It calls the \"0\" branch first. That branch calls \"00\" and \"01\", which are both base cases. Only after the \"0\" branch is done does the \"1\" branch run.\n\nThe output is `00`, `01`, `10`, `11`. When you trace, draw the tree and walk it from left to right. Each call has its own `text`, so the branches do not disturb each other.",
      },
      code: `function build(text: string): void {
  if (text.length === 2) {
    console.log(text);
    return;
  }
  build(text + "0");
  build(text + "1");
}
build("");`,
    },
    {
      title: { id: "Menggabungkan hasil", en: "Combining results" },
      body: {
        id: "Sering kali setiap cabang mengembalikan nilai, lalu pemanggil menggabungkannya, misalnya dengan menjumlahkan. `paths(a, b)` menghitung jalan di kisi yang hanya boleh bergerak ke kanan atau ke bawah.\n\nBase case: jika tidak ada lagi langkah ke salah satu arah, hanya ada 1 jalan. Selain itu, jumlahkan jalan setelah bergerak ke kanan dan setelah bergerak ke bawah. `paths(2, 2)` menghasilkan `6`.",
        en: "Often each branch returns a value, and the caller combines them, for example by adding. `paths(a, b)` counts routes in a grid where you may only move right or down.\n\nBase case: when no move is left in one direction, there is only 1 route. Otherwise, add the routes after moving right and after moving down. `paths(2, 2)` gives `6`.",
      },
      code: `function paths(right: number, down: number): number {
  if (right === 0 || down === 0) return 1;
  return paths(right - 1, down) + paths(right, down - 1);
}
console.log(paths(2, 2));`,
    },
    {
      title: { id: "Biaya pohon", en: "The cost of the tree" },
      body: {
        id: "Dua cabang dengan kedalaman n bisa menghasilkan sekitar 2 pangkat n pemanggilan. Itu eksponensial. Menambah n sebesar 1 bisa menggandakan pekerjaan.\n\nMemori call stack berbeda. Yang menumpuk hanya satu jalur dari akar ke ujung, jadi O(n), bukan sebanyak seluruh pemanggilan. Beberapa cabang juga bisa menghitung hal yang sama berulang kali. Menyimpan hasilnya akan kamu pelajari di topik lain.",
        en: "Two branches with depth n can produce about 2 to the power n calls. That is exponential. Raising n by 1 can double the work.\n\nCall stack memory is different. Only one path from the root to a leaf is stacked, so it is O(n), not the number of all calls. Some branches may also compute the same thing again and again. Saving those results is a later topic.",
      },
    },
    {
      title: { id: "Ringkasan", en: "Summary" },
      body: {
        id: "Tentukan base case, pilihan di setiap cabang, dan cara menggabungkan hasil. Kesalahan umum adalah lupa salah satu base case, misalnya saat input menjadi negatif.\n\nSaat trace, beri setiap pemanggilan satu kotak di pohon dan tulis argumennya. Gambar anak kiri dulu sampai ke ujung, baru anak kanan. Jika fungsinya mengembalikan nilai, tulis nilai itu di samping kotak saat pemanggilannya selesai. Dengan begitu kamu tidak kehilangan hasil cabang yang sudah selesai.",
        en: "Decide the base case, the choices in each branch and how to combine results. A common mistake is missing one base case, such as when the input turns negative.\n\nWhen you trace, give every call one box in the tree and write its argument. Draw the left child first all the way down, then the right child. If the function returns a value, write it next to the box when that call ends. That way you do not lose the result of a finished branch.",
      },
    },
  ],
};
