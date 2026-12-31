import type { LevelContent } from "../types";

const base = { version: 1, level: "hash-map-1" };
const predict = {
  id: "Tulis semua output program, satu baris per IO.println().",
  en: "Write everything the program prints, one line per IO.println().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

const helper = `Map<String, Integer> one(String item, Integer price) {
    Map<String, Integer> prices = new HashMap<>();
    prices.put(item, price);
    return prices;
}
`;

export const hashMap1: LevelContent = {
  lesson: {
    level: "hash-map-1",
    sections: [
      {
        title: { id: "Mencari lewat nama", en: "Looking up by name" },
        body: {
          id: "Di penitipan tas, kamu memberi nomor tiket dan petugas langsung mengambil tasmu. Petugas tidak membuka semua tas satu per satu. Hash map bekerja dengan ide yang sama: kamu memberi key, lalu mendapat value yang berpasangan dengannya.\n\nDi Java, hash map bernama `HashMap`. `Map<String, Integer>` berarti key berupa string dan value berupa angka. `put` menyimpan pasangan, `get` mengambil value, `containsKey` memeriksa apakah sebuah key ada, `remove` menghapus pasangan, dan `size()` memberi jumlah pasangan.\n\nSatu key hanya punya satu value. Kalau kamu `put` ke key yang sudah ada, value lama diganti. Jumlah pasangan tidak bertambah.",
          en: "At a bag counter, you hand over a ticket number and the clerk fetches your bag directly. The clerk does not open every bag one by one. A hash map uses the same idea: you give a key and get back the value paired with it.\n\nIn Java, the hash map is called `HashMap`. `Map<String, Integer>` means string keys and number values. `put` stores a pair, `get` reads a value, `containsKey` checks whether a key exists, `remove` deletes a pair, and `size()` gives the number of pairs.\n\nOne key has only one value. When you `put` into a key that already exists, the old value is replaced. The number of pairs does not grow.",
        },
        code: `void main() {
    Map<String, Integer> ages = new HashMap<>();
    ages.put("Ana", 20);
    ages.put("Budi", 25);
    ages.put("Ana", 21);
    IO.println(ages.get("Ana") + " " + ages.size());
    ages.remove("Budi");
    IO.println(ages.containsKey("Budi") + " " + ages.size());
}`,
      },
      {
        title: { id: "Key yang tidak ada", en: "A missing key" },
        body: {
          id: "`get` untuk key yang tidak ada mengembalikan `null`, artinya tidak ada object. `getOrDefault(key, cadangan)` memberi nilai cadangan.\n\nHati-hati: `int age = ages.get(\"Zed\");` menimbulkan `NullPointerException`, karena `null` tidak bisa diubah menjadi `int`. Simpan dulu sebagai `Integer`, atau periksa dengan `containsKey`.\n\nSebuah key juga bisa menyimpan `null` sebagai value. `get` tidak bisa membedakan itu dari key yang tidak ada, tetapi `containsKey` bisa. `getOrDefault` hanya memakai cadangan saat key tidak ada.",
          en: "`get` for a missing key returns `null`, which means no object. `getOrDefault(key, fallback)` gives the fallback instead.\n\nBe careful: `int age = ages.get(\"Zed\");` raises `NullPointerException`, because `null` cannot be turned into an `int`. Store it as an `Integer` first, or check with `containsKey`.\n\nA key can also store `null` as its value. `get` cannot tell that from a missing key, but `containsKey` can. `getOrDefault` uses the fallback only when the key is missing.",
        },
        code: `void main() {
    Map<String, Integer> notes = new HashMap<>();
    notes.put("x", null);
    notes.put("y", 0);
    IO.println(notes.get("x") + " " + notes.containsKey("x"));
    IO.println(notes.get("z") + " " + notes.containsKey("z"));
    IO.println(notes.get("y") + " " + notes.containsKey("y"));
    IO.println(notes.getOrDefault("z", -1));
}`,
      },
      {
        title: { id: "Dari key ke tempat", en: "From key to place" },
        body: {
          id: "Di balik layar, ada fungsi hash. Fungsi ini mengubah key menjadi sebuah angka, lalu angka itu menunjuk ke sebuah tempat di dalam tabel. Saat mencari, program menghitung angka yang sama dan langsung pergi ke tempat itu.\n\nDua key berbeda kadang mendapat tempat yang sama. Ini disebut collision. Program lalu harus memeriksa lebih dari satu key di tempat itu.\n\nKarena itu lookup disebut O(1) rata-rata. Kalau key tersebar merata, pencarian hanya memeriksa sedikit key, berapa pun besar map-nya. Dalam kasus buruk, banyak key bertabrakan dan pencarian menjadi jauh lebih lambat.",
          en: "Behind the scenes there is a hash function. It turns a key into a number, and that number points to a place in a table. When searching, the program computes the same number and goes straight to that place.\n\nTwo different keys sometimes get the same place. This is called a collision. The program then has to check more than one key in that place.\n\nThat is why lookup is called O(1) on average. When keys are spread evenly, a search checks only a few keys, however large the map is. In a bad case many keys collide and a search becomes much slower.",
        },
      },
      {
        title: { id: "Jenis key", en: "Kinds of keys" },
        body: {
          id: "`HashMap` membandingkan key dengan `equals`. Biasanya semua key punya type yang sama, dan compiler menolak type lain pada `put`.\n\n`Object` adalah type yang bisa menampung object apa pun. Dengan `Map<Object, String>`, angka `1` (sebuah `Integer`), angka `1L` (sebuah `Long`, yaitu angka bulat berukuran besar), dan string `\"1\"` adalah tiga key yang berbeda.\n\nDi program ini, baris 7 mengganti value milik key `1`. Baris 8 mencetak `3 d`.",
          en: "A `HashMap` compares keys with `equals`. Usually all keys have the same type, and the compiler refuses another type in `put`.\n\n`Object` is a type that can hold any object. With a `Map<Object, String>`, the number `1` (an `Integer`), the number `1L` (a `Long`, a larger kind of whole number) and the string `\"1\"` are three different keys.\n\nIn this program, line 7 replaces the value of key `1`. Line 8 prints `3 d`.",
        },
        code: `void main() {
    Map<Object, String> table = new HashMap<>();
    table.put(1, "a");
    table.put("1", "b");
    table.put(1L, "c");
    IO.println(table.size());
    table.put(1, "d");
    IO.println(table.size() + " " + table.get(1));
}`,
      },
      {
        title: { id: "Ringkasan", en: "Summary" },
        body: {
          id: "`HashMap` tidak menjanjikan urutan. `LinkedHashMap` mengingat urutan key pertama kali dimasukkan: mengganti value tidak memindahkan key, tetapi menghapus lalu memasukkan lagi memindahkannya ke akhir. `TreeMap` mengurutkan key.\n\nLoop `for (var entry : ages.entrySet())` memberi satu pasangan per putaran, dibaca dengan `entry.getKey()` dan `entry.getValue()`. `var` membiarkan compiler menentukan type-nya.\n\nSaat menelusuri program, catat isi map setelah setiap `put` dan `remove`. Tanyakan: apakah key ini sudah ada? Apakah hasil `get` bisa `null`?",
          en: "A `HashMap` does not promise any order. A `LinkedHashMap` remembers the order in which keys were first inserted: replacing a value does not move the key, but removing it and inserting it again moves it to the end. A `TreeMap` sorts the keys.\n\nThe loop `for (var entry : ages.entrySet())` gives one pair per turn, read with `entry.getKey()` and `entry.getValue()`. `var` lets the compiler work out the type.\n\nWhen you trace a program, write down the map after every `put` and `remove`. Ask: does this key already exist? Can the result of `get` be `null`?",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "java-hash-map-1-overwrite",
      prompt: predict,
      explanation: {
        id: "`put` ke key `\"apple\"` yang sudah ada mengganti nilainya menjadi 8, bukan menambah pasangan baru. Jadi `size()` tetap 2. Key `\"kiwi\"` tidak pernah disimpan, sehingga `get` mengembalikan `null`, dan `getOrDefault` memberi cadangannya, 0.",
        en: "`put` into the existing key `\"apple\"` replaces its value with 8 instead of adding a pair. So `size()` stays 2. The key `\"kiwi\"` was never stored, so `get` returns `null`, and `getOrDefault` gives its fallback, 0.",
      },
      task: {
        type: "output",
        code: `void main() {
    Map<String, Integer> stock = new HashMap<>();
    stock.put("apple", 3);
    stock.put("banana", 5);
    stock.put("apple", 8);
    IO.println(stock.size());
    IO.println(stock.get("apple"));
    IO.println(stock.get("kiwi"));
    IO.println(stock.getOrDefault("kiwi", 0));
}`,
      },
    },
    {
      ...base,
      id: "java-hash-map-1-key-types",
      prompt: {
        id: "`Object` bisa menampung object apa pun, jadi key di map ini boleh berbeda type. Apa output program ini?",
        en: "`Object` can hold any object, so the keys of this map may have different types. What does this program print?",
      },
      code: `void main() {
    Map<Object, String> names = new HashMap<>();
    names.put(1, "number");
    names.put("1", "string");
    IO.println(names.size() + " " + names.get(1));
}`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "1 string", en: "1 string" },
            { id: "2 number", en: "2 number" },
            { id: "2 string", en: "2 string" },
            { id: "1 number", en: "1 number" },
          ],
        },
      ],
      explanation: {
        id: "Angka `1` dan string `\"1\"` tidak sama menurut `equals`, jadi keduanya adalah key yang berbeda. `size()` bernilai 2 dan `get(1)` tetap `\"number\"`.",
        en: "The number `1` and the string `\"1\"` are not equal according to `equals`, so they are different keys. `size()` is 2 and `get(1)` is still `\"number\"`.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "java-hash-map-1-zero",
      prompt: fill,
      explanation: {
        id: "Nilai milik `\"Ana\"` adalah 0, yaitu nilai yang sah, dan `containsKey` tetap `true` karena key itu ada. `remove` menghapus seluruh pasangan `\"Budi\"`, sehingga `size()` turun menjadi 1 dan `get` memberi `null`. `gone` bertipe `Integer` supaya bisa menyimpan `null`.",
        en: "The value of `\"Ana\"` is 0, which is a real value, and `containsKey` is still `true` because the key exists. `remove` deletes the whole `\"Budi\"` pair, so `size()` drops to 1 and `get` gives `null`. `gone` is an `Integer` so that it can hold `null`.",
      },
      task: {
        type: "trace",
        code: `void main() {
    Map<String, Integer> scores = new HashMap<>();
    scores.put("Ana", 0);
    scores.put("Budi", 8);
    boolean found = scores.containsKey("Ana");
    int first = scores.get("Ana");
    scores.remove("Budi");
    int left = scores.size();
    Integer gone = scores.get("Budi");
}`,
        checkpoints: [
          { line: 6, visit: 1, variables: ["found", "first"] },
          { line: 9, visit: 1, variables: ["left", "gone"] },
        ],
      },
    },
    {
      ...base,
      id: "java-hash-map-1-order",
      prompt: {
        id: "`LinkedHashMap` mengingat urutan key dimasukkan. `entry.getKey()` dan `entry.getValue()` membaca satu pasangan. Tulis semua output program, satu baris per IO.println().",
        en: "A `LinkedHashMap` remembers the order in which keys were inserted. `entry.getKey()` and `entry.getValue()` read one pair. Write everything the program prints, one line per IO.println().",
      },
      explanation: {
        id: "Mengganti nilai `\"a\"` tidak memindahkannya. Sebaliknya, `\"b\"` dihapus lalu dimasukkan lagi, sehingga ia pindah ke urutan terakhir.",
        en: "Replacing the value of `\"a\"` does not move it. `\"b\"` is removed and inserted again, so it moves to the end.",
      },
      task: {
        type: "output",
        code: `void main() {
    Map<String, Integer> jobs = new LinkedHashMap<>();
    jobs.put("a", 1);
    jobs.put("b", 2);
    jobs.put("c", 3);
    jobs.put("a", 10);
    jobs.remove("b");
    jobs.put("b", 20);
    for (var entry : jobs.entrySet()) {
        IO.println(entry.getKey() + " " + entry.getValue());
    }
}`,
      },
    },
    {
      ...base,
      id: "java-hash-map-1-bucket",
      prompt: {
        id: "Ini tabel hash sederhana: nomor tempat sebuah key adalah panjang key modulo 4. Setiap tempat menyimpan sebuah list. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "This is a toy hash table: the slot of a key is its length modulo 4. Each slot holds a list. Fill in the variables right after the given line has run.",
      },
      explanation: {
        id: "`\"bee\"` punya panjang 3, jadi tempatnya 3. `\"zebra\"` punya panjang 5, jadi tempatnya 1. `\"ant\"` juga 3, sehingga bertabrakan dengan `\"bee\"` dan tempat itu berisi dua key. Tabrakan seperti ini alasan lookup disebut O(1) rata-rata, bukan selalu.",
        en: "`\"bee\"` has length 3, so its slot is 3. `\"zebra\"` has length 5, so its slot is 1. `\"ant\"` also gives 3, so it collides with `\"bee\"` and that slot holds two keys. Collisions like this are why lookup is O(1) on average, not always.",
      },
      task: {
        type: "trace",
        code: `void main() {
    Map<Integer, List<String>> table = new HashMap<>();
    int slot = 0;
    int size = 0;
    for (String key : List.of("bee", "zebra", "ant")) {
        slot = key.length() % 4;
        if (!table.containsKey(slot)) {
            table.put(slot, new ArrayList<>());
        }
        table.get(slot).add(key);
        size = table.size();
    }
}`,
        checkpoints: [
          { line: 11, visit: 1, variables: ["slot", "size"] },
          { line: 11, visit: 2, variables: ["slot", "size"] },
          { line: 11, visit: 3, variables: ["slot", "size"] },
        ],
      },
    },
    {
      ...base,
      id: "java-hash-map-1-price-of",
      prompt: {
        id: "Perbaiki `priceOf(prices, item)`. Method ini harus mengembalikan harga yang tersimpan, termasuk 0 dan `null`. Kalau `item` tidak ada di map, kembalikan -1. `one` hanya untuk tes.",
        en: "Fix `priceOf(prices, item)`. It must return the stored price, including 0 and `null`. When `item` is not in the map, return -1. `one` is only for the tests.",
      },
      starter: `${helper}
Integer priceOf(Map<String, Integer> prices, String item) {
    Integer price = prices.get(item);
    if (price == null) return -1;
    return price;
}`,
      solution: `${helper}
Integer priceOf(Map<String, Integer> prices, String item) {
    if (!prices.containsKey(item)) return -1;
    return prices.get(item);
}`,
      explanation: {
        id: "`get` mengembalikan `null` untuk key yang tidak ada dan juga untuk value `null`, jadi memeriksa hasilnya tidak cukup. Yang harus ditanyakan adalah apakah key itu ada, yaitu dengan `containsKey`. `prices.getOrDefault(item, -1)` juga benar.",
        en: "`get` returns `null` both for a missing key and for a stored `null`, so checking its result is not enough. The question to ask is whether the key exists, with `containsKey`. `prices.getOrDefault(item, -1)` is also correct.",
      },
      task: {
        type: "code",
        tests: [
          { call: `priceOf(one("tea", 5), "tea")`, expected: "5" },
          { call: `priceOf(one("cake", null), "cake")`, expected: "null" },
          { call: `priceOf(one("tea", 5), "milk")`, expected: "-1", hidden: true },
          { call: `priceOf(one("water", 0), "water")`, expected: "0", hidden: true },
          { call: `priceOf(new HashMap<>(), "tea")`, expected: "-1", hidden: true },
        ],
      },
    },
  ],
};
