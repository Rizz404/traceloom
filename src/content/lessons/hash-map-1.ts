import type { Lesson } from "../types";

export const hashMap1: Lesson = {
  level: "hash-map-1",
  sections: [
    {
      title: { id: "Mencari lewat nama", en: "Looking up by name" },
      body: {
        id: "Di penitipan tas, kamu memberi nomor tiket dan petugas langsung mengambil tasmu. Petugas tidak membuka semua tas satu per satu. Hash map bekerja dengan ide yang sama: kamu memberi key, lalu mendapat value yang berpasangan dengannya.\n\nDi TypeScript, kamu bisa memakai `Map`. `set` menyimpan pasangan, `get` mengambil value, `has` memeriksa apakah sebuah key ada, `delete` menghapus pasangan, dan `size` memberi jumlah pasangan.\n\nSatu key hanya punya satu value. Kalau kamu memanggil `set` pada key yang sudah ada, value lama diganti. Jumlah pasangan tidak bertambah.",
        en: "At a bag counter, you hand over a ticket number and the clerk fetches your bag directly. The clerk does not open every bag one by one. A hash map uses the same idea: you give a key and get back the value paired with it.\n\nIn TypeScript you can use a `Map`. `set` stores a pair, `get` reads a value, `has` checks whether a key exists, `delete` removes a pair, and `size` gives the number of pairs.\n\nOne key has only one value. When you call `set` on a key that already exists, the old value is replaced. The number of pairs does not grow.",
      },
      code: `const ages = new Map<string, number>();
ages.set("Ana", 20);
ages.set("Budi", 25);
ages.set("Ana", 21);
console.log(ages.get("Ana"), ages.size);
ages.delete("Budi");
console.log(ages.has("Budi"), ages.size);`,
    },
    {
      title: { id: "Key yang tidak ada", en: "A missing key" },
      body: {
        id: "`get` pada key yang tidak ada tidak menimbulkan error. Hasilnya `undefined`.\n\nMasalahnya, sebuah key juga bisa menyimpan `undefined` sebagai value. `get` tidak bisa membedakan keduanya, tetapi `has` bisa. Value `0` juga sah. Kalau kamu menulis `if (map.get(key))`, angka `0` dianggap salah, seolah key itu tidak ada.\n\nPada contoh, baris 3 dan baris 4 sama-sama mencetak `undefined` untuk kolom pertama. Hanya `has` di kolom kedua yang membedakan. Baris 5 menunjukkan bahwa `0` tersimpan dengan benar.",
        en: "`get` on a missing key does not raise an error. The result is `undefined`.\n\nThe catch is that a key can also store `undefined` as its value. `get` cannot tell the two apart, but `has` can. The value `0` is real too. If you write `if (map.get(key))`, the number `0` counts as false, as if the key were missing.\n\nIn the example, line 3 and line 4 both print `undefined` in the first column. Only `has` in the second column tells them apart. Line 5 shows that `0` is stored correctly.",
      },
      code: `const notes = new Map<string, number | undefined>();
notes.set("x", undefined).set("y", 0);
console.log(notes.get("x"), notes.has("x"));
console.log(notes.get("z"), notes.has("z"));
console.log(notes.get("y"), notes.has("y"));`,
    },
    {
      title: { id: "Dari key ke tempat", en: "From key to place" },
      body: {
        id: "Di balik layar, ada fungsi hash. Fungsi ini mengubah key menjadi sebuah angka, lalu angka itu menunjuk ke sebuah tempat di dalam tabel. Saat mencari, program menghitung angka yang sama dan langsung pergi ke tempat itu.\n\nDua key berbeda kadang mendapat tempat yang sama. Ini disebut collision. Program lalu harus memeriksa key yang ada di tempat itu.\n\nKarena itu lookup disebut O(1) rata-rata. Kalau key tersebar merata, tiap tempat hanya berisi sedikit key, berapa pun besar Map. Dalam kasus buruk, banyak key menumpuk di satu tempat dan pencarian menjadi O(n).",
        en: "Behind the scenes there is a hash function. It turns a key into a number, and that number points to a place in a table. When searching, the program computes the same number and goes straight to that place.\n\nTwo different keys sometimes get the same place. This is called a collision. The program then has to check the keys in that place.\n\nThat is why lookup is called O(1) on average. When keys are spread evenly, each place holds only a few keys, however large the Map is. In a bad case many keys pile up in one place and a search becomes O(n).",
      },
    },
    {
      title: { id: "Type key dan plain object", en: "Key types and plain objects" },
      body: {
        id: "`Map` menyimpan key apa adanya. Number `1` dan string `\"1\"` adalah dua key yang berbeda.\n\nPlain object juga bisa menyimpan pasangan key dan value, tetapi key angkanya diubah menjadi string. Jadi `1` dan `\"1\"` menunjuk ke property yang sama. Object cocok untuk data dengan field yang sudah pasti, seperti `name` dan `age`. `Map` cocok untuk key yang datang saat program berjalan, dan punya `size`.",
        en: "A `Map` keeps keys as they are. The number `1` and the string `\"1\"` are two different keys.\n\nA plain object can also store key and value pairs, but it turns number keys into strings. So `1` and `\"1\"` point to the same property. An object suits data with fixed fields, such as `name` and `age`. A `Map` suits keys that arrive while the program runs, and it has `size`.",
      },
      code: `const map = new Map();
map.set(1, "a").set("1", "b");
const obj: Record<string, string> = {};
obj[1] = "a";
obj["1"] = "b";
console.log(map.size, map.get(1));
console.log(Object.keys(obj).length, obj[1]);`,
    },
    {
      title: { id: "Ringkasan", en: "Summary" },
      body: {
        id: "`Map` mengingat urutan key pertama kali dimasukkan. Mengganti value tidak memindahkan key, tetapi menghapus lalu memasukkan lagi memindahkannya ke akhir.\n\nSaat menelusuri program, catat isi `Map` setelah setiap `set` dan `delete`. Tanyakan: apakah key ini sudah ada? Apa type-nya? Apakah value `0` atau `undefined` mungkin muncul?",
        en: "A `Map` remembers the order in which keys were first inserted. Replacing a value does not move the key, but deleting it and inserting it again moves it to the end.\n\nWhen you trace a program, write down the `Map` after every `set` and `delete`. Ask: does this key already exist? What is its type? Can the value be `0` or `undefined`?",
      },
    },
  ],
};
