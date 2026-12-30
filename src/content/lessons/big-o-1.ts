import type { Lesson } from "../types";

export const bigO1: Lesson = {
  level: "big-o-1",
  sections: [
    {
      title: { id: "Dari hitungan tepat ke gambaran besar", en: "From an exact count to the big picture" },
      body: {
        id: "Kalau temanmu bertanya berapa lama perjalanan ke luar kota, kamu menjawab \"sekitar tiga jam\", bukan menyebut setiap detik. Big O juga begitu. Ia membuang detail kecil dan menyimpan cara pekerjaan bertambah saat input membesar.\n\nKamu sudah bisa menghitung jumlah tepat, misalnya `3n + 2`. Big O meringkasnya menjadi `O(n)`.\n\nDi program ini baris 2 dan baris 7 berjalan sekali, sedangkan baris 4 dan 5 berjalan `n` kali. Totalnya `2n + 2`. Untuk `n` = 3 ada 8 log. Big O-nya `O(n)`.",
        en: "When a friend asks how long the trip out of town takes, you say \"about three hours\", not every second of it. Big O works the same way. It drops small details and keeps how the work grows as the input gets bigger.\n\nYou can already find an exact count, such as `3n + 2`. Big O sums it up as `O(n)`.\n\nIn this program lines 2 and 7 run once, while lines 4 and 5 run `n` times. The total is `2n + 2`. For `n` = 3 there are 8 logs. Its Big O is `O(n)`.",
      },
      code: `function show(n: number): void {
  console.log("start");
  for (let i = 0; i < n; i++) {
    console.log("item", i);
    console.log("ok");
  }
  console.log("end");
}
show(3);`,
    },
    {
      title: { id: "Dua aturan penyederhanaan", en: "Two rules for simplifying" },
      body: {
        id: "Pertama, simpan suku yang tumbuh paling cepat. Di `n² + 100n + 500`, suku `n²` yang menang. Kedua, buang faktor konstanta. `5n²` menjadi `n²`. Hasilnya `O(n²)`.\n\nMengapa adil? Untuk `n` = 10, `100n` bernilai 1000 dan `n²` hanya 100. Untuk `n` = 1000, `100n` bernilai 100000, tetapi `n²` sudah 1000000. Konstanta hanya menunda saat suku yang lebih cepat menyalip.\n\nIngat batasnya: untuk input kecil, konstanta tetap bisa berpengaruh.",
        en: "First, keep the term that grows fastest. In `n² + 100n + 500`, the `n²` term wins. Second, drop constant factors. `5n²` becomes `n²`. The result is `O(n²)`.\n\nWhy is this fair? For `n` = 10, `100n` is 1000 and `n²` is only 100. For `n` = 1000, `100n` is 100000, but `n²` is already 1000000. A constant only delays the moment the faster term takes over.\n\nRemember the limit: on small inputs, constants can still matter.",
      },
    },
    {
      title: { id: "Keluarga pertumbuhan", en: "The growth families" },
      body: {
        id: "Dari yang paling lambat tumbuh: `O(1)` tetap, misalnya mengambil satu elemen lewat index. `O(log n)` muncul saat masalah dibagi dua tiap langkah. `O(n)` menyentuh tiap elemen sekali. `O(n log n)` adalah `n` kali pekerjaan logaritmik. `O(n²)` memasangkan setiap elemen dengan setiap elemen. `O(2^n)` menjadi dua kali lipat setiap `n` bertambah 1.\n\nProgram ini membagi dua angka 20. Yang dicetak 20, 10, 5, 2, 1, hanya 5 langkah. Lalu program mencetak `2 ** 10` = 1024, contoh betapa cepatnya pertumbuhan eksponensial.",
        en: "From slowest growing: `O(1)` stays fixed, such as reading one element by index. `O(log n)` appears when the problem is halved at every step. `O(n)` touches each element once. `O(n log n)` is `n` times a logarithmic amount of work. `O(n²)` pairs every element with every element. `O(2^n)` doubles each time `n` grows by 1.\n\nThis program halves the number 20. It prints 20, 10, 5, 2, 1, only 5 steps. Then it prints `2 ** 10` = 1024, an example of how fast exponential growth is.",
      },
      code: `let n = 20;
while (n > 0) {
  console.log(n);
  n = Math.floor(n / 2);
}
console.log(2 ** 10);`,
    },
    {
      title: { id: "Big O adalah batas atas", en: "Big O is an upper bound" },
      body: {
        id: "`O(n)` artinya: untuk `n` yang cukup besar, pekerjaan tidak melebihi suatu konstanta kali `n`. Ini batas atas. Jadi program linear secara teknis juga `O(n²)`, seperti orang bertinggi 170 cm juga \"di bawah 3 meter\".\n\nJawaban itu benar tetapi tidak berguna. Kebiasaannya, kita menyebut batas paling ketat yang berguna, yaitu `O(n)`.",
        en: "`O(n)` means: for large enough `n`, the work is at most some constant times `n`. It is an upper bound. So a linear program is technically also `O(n²)`, just as a person 170 cm tall is also \"under 3 meters\".\n\nThat answer is true but not useful. The habit is to name the tightest useful bound, which is `O(n)`.",
      },
    },
    {
      title: { id: "Checklist dan kesalahan umum", en: "Checklist and common mistakes" },
      body: {
        id: "Checklist: tulis hitungannya, pilih suku tercepat, buang konstantanya, lalu cek apakah itu batas yang ketat.\n\nKesalahan umum: menulis `O(3n)` padahal cukup `O(n)`, menganggap setiap loop bersarang pasti `O(n²)` padahal batas loop dalam bisa tetap atau logaritmik, dan menyimpulkan pola hanya dari beberapa nilai `n`. Beberapa contoh membantu menebak, tetapi alasannya datang dari membaca kodenya.",
        en: "Checklist: write the count, pick the fastest term, drop its constant, then check that the bound is tight.\n\nCommon mistakes: writing `O(3n)` when `O(n)` is enough, assuming every nested loop is `O(n²)` when the inner limit may be fixed or logarithmic, and concluding the pattern from a few values of `n`. Examples help you guess, but the reason comes from reading the code.",
      },
    },
  ],
};
