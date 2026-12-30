import type { Lesson } from "../types";

export const array2: Lesson = {
  level: "array-2",
  sections: [
    {
      title: { id: "Antrean orang", en: "A line of people" },
      body: {
        id: "Bayangkan antrean dengan nomor posisi. Kalau seseorang datang di belakang, yang lain diam saja. Kalau seseorang menyelip di depan, semua orang harus mundur satu posisi.\n\nArray juga begitu. `push` menambah dan `pop` membuang di akhir. Keduanya tidak menggeser elemen lain, jadi biasanya O(1). `unshift` menambah dan `shift` membuang di awal. Setiap elemen lain mendapat index baru, jadi biayanya O(n).\n\n`pop` dan `shift` mengembalikan elemen yang dibuang, sehingga kamu bisa menyimpannya.",
        en: "Picture a line with numbered positions. If someone arrives at the back, the others stay put. If someone squeezes in at the front, everyone has to move back one position.\n\nAn array is the same. `push` adds and `pop` removes at the end. Neither moves other elements, so they are usually O(1). `unshift` adds and `shift` removes at the front. Every other element gets a new index, so the cost is O(n).\n\n`pop` and `shift` return the removed element, so you can store it.",
      },
      code: `const line = ["B", "C"];
line.push("D");
line.unshift("A");
console.log(line.join(","));
console.log(line.shift(), line.pop());
console.log(line.join(","));`,
    },
    {
      title: { id: "slice dan splice", en: "slice and splice" },
      body: {
        id: "Namanya mirip, tetapi efeknya berbeda. `slice(start, end)` membuat salinan dari index `start` sampai sebelum `end`. Array asal tidak berubah.\n\n`splice(start, count)` membuang `count` elemen mulai dari `start` pada array asal, lalu mengembalikan elemen yang dibuang. Argumen tambahan akan disisipkan di posisi itu.\n\nHati-hati saat membuang elemen di dalam loop maju. Setelah `splice`, elemen berikutnya pindah ke index `i`, lalu `i++` melewatinya. Cara paling mudah: telusuri dari belakang.",
        en: "The names look alike, but the effects differ. `slice(start, end)` makes a copy from index `start` up to but not including `end`. The original array does not change.\n\n`splice(start, count)` removes `count` elements from `start` in the original array and returns the removed ones. Extra arguments are inserted at that position.\n\nBe careful when you remove elements inside a forward loop. After `splice`, the next element moves to index `i`, and `i++` skips it. The easiest fix is to walk from the back.",
      },
    },
    {
      title: { id: "Contoh trace: dua nama, satu array", en: "Worked trace: two names, one array" },
      body: {
        id: "Variabel menyimpan referensi ke array, bukan isinya. Baris 2 menyalin referensi itu, jadi `a` dan `b` menunjuk array yang sama. Baris 3 memakai spread untuk membuat array baru dengan isi yang sama.\n\nBaris 4 menambah 3 lewat `b`. Perubahan itu terlihat dari `a`. Baris 5 menambah 4 ke `c`, yang berdiri sendiri. Karena itu baris 6 mencetak `1,2,3` dan baris 7 mencetak `1,2,4`.\n\nMengirim array ke function sama saja. Parameter menerima referensi, jadi mengubah isinya terlihat oleh pemanggil. Mengisi ulang parameter dengan array lain tidak berpengaruh ke luar.",
        en: "A variable stores a reference to an array, not its contents. Line 2 copies that reference, so `a` and `b` point to the same array. Line 3 uses spread to make a new array with the same contents.\n\nLine 4 adds 3 through `b`. That change is visible through `a`. Line 5 adds 4 to `c`, which stands on its own. So line 6 prints `1,2,3` and line 7 prints `1,2,4`.\n\nPassing an array to a function is the same. The parameter receives the reference, so changing the contents is visible to the caller. Assigning another array to the parameter has no effect outside.",
      },
      code: `const a = [1, 2];
const b = a;
const c = [...a];
b.push(3);
c.push(4);
console.log(a.join(","));
console.log(c.join(","));`,
    },
    {
      title: { id: "Salinan dangkal", en: "Shallow copies" },
      body: {
        id: "Spread dan `slice` hanya menyalin satu lapisan. Pada array bersarang, array luarnya baru, tetapi array di dalamnya masih sama.\n\nDi sini `copy[0]` dan `grid[0]` adalah array yang sama, jadi `push` terlihat dari keduanya. Sebaliknya, `copy[1] = [9]` hanya mengganti isi slot pada array luar `copy`.",
        en: "Spread and `slice` copy only one layer. With nested arrays, the outer array is new, but the inner arrays are still the same ones.\n\nHere `copy[0]` and `grid[0]` are the same array, so `push` is visible through both. In contrast, `copy[1] = [9]` only replaces a slot in the outer array of `copy`.",
      },
      code: `const grid = [[1], [2]];
const copy = [...grid];
copy[0].push(5);
copy[1] = [9];
console.log(grid[0].join(","));
console.log(grid[1].join(","));`,
    },
    {
      title: { id: "Ringkasan", en: "Summary" },
      body: {
        id: "Ujung belakang murah, ujung depan mahal. `slice` menyalin, `splice` mengubah. Tanda `=` tidak menyalin array.\n\nSaat menelusuri, gambar setiap array sebagai kotak, lalu tarik panah dari setiap nama ke kotaknya. Dua panah ke satu kotak berarti satu perubahan terlihat dari dua nama.",
        en: "The back end is cheap, the front end is costly. `slice` copies, `splice` changes. The `=` sign does not copy an array.\n\nWhen you trace, draw each array as a box, then draw an arrow from each name to its box. Two arrows to one box means one change is visible through two names.",
      },
    },
  ],
};
