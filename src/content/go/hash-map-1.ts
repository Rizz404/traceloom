import type { LevelContent } from "../types";

const base = { version: 1, level: "hash-map-1" };
const predict = {
  id: "Tulis semua output program, satu baris per fmt.Println().",
  en: "Write everything the program prints, one line per fmt.Println().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const hashMap1: LevelContent = {
  lesson: {
    level: "hash-map-1",
    sections: [
      {
        title: { id: "Mencari lewat nama", en: "Looking up by name" },
        body: {
          id: "Di penitipan tas, kamu memberi nomor tiket dan petugas langsung mengambil tasmu. Petugas tidak membuka semua tas satu per satu. Hash map bekerja dengan ide yang sama: kamu memberi key, lalu mendapat value yang berpasangan dengannya.\n\nDi Go, hash map bernama `map`. `map[string]int` berarti key berupa string dan value berupa angka. Buat dengan `make`. `ages[\"Ana\"] = 20` menyimpan pasangan, `ages[\"Ana\"]` mengambil value, `delete` menghapus pasangan, dan `len` memberi jumlah pasangan.\n\nSatu key hanya punya satu value. Kalau kamu menyimpan ke key yang sudah ada, value lama diganti. Jumlah pasangan tidak bertambah.",
          en: "At a bag counter, you hand over a ticket number and the clerk fetches your bag directly. The clerk does not open every bag one by one. A hash map uses the same idea: you give a key and get back the value paired with it.\n\nIn Go, the hash map is called `map`. `map[string]int` means string keys and number values. Create it with `make`. `ages[\"Ana\"] = 20` stores a pair, `ages[\"Ana\"]` reads a value, `delete` removes a pair, and `len` gives the number of pairs.\n\nOne key has only one value. When you store into a key that already exists, the old value is replaced. The number of pairs does not grow.",
        },
        code: `package main

import "fmt"

func main() {
	ages := make(map[string]int)
	ages["Ana"] = 20
	ages["Budi"] = 25
	ages["Ana"] = 21
	fmt.Println(ages["Ana"], len(ages))
	delete(ages, "Budi")
	fmt.Println(ages["Budi"], len(ages))
}`,
      },
      {
        title: { id: "Key yang tidak ada", en: "A missing key" },
        body: {
          id: "Membaca key yang tidak ada tidak menimbulkan error. Hasilnya zero value dari type value: 0 untuk angka, `\"\"` untuk string, `false` untuk bool.\n\nAkibatnya, 0 bisa berarti dua hal: nilainya memang 0, atau key-nya tidak ada. Untuk membedakannya, ambil dua nilai: `value, ok := notes[key]`. `ok` bernilai `true` hanya kalau key itu ada. Bentuk ini disebut comma-ok.\n\nHati-hati juga dengan map yang belum dibuat. `var notes map[string]int` bernilai `nil`. Membacanya aman, tetapi menulis ke sana menimbulkan panic.",
          en: "Reading a missing key raises no error. The result is the zero value of the value type: 0 for numbers, `\"\"` for strings, `false` for bools.\n\nSo 0 can mean two things: the value really is 0, or the key is missing. To tell them apart, take two values: `value, ok := notes[key]`. `ok` is `true` only when the key exists. This form is called comma-ok.\n\nAlso be careful with a map that was not created. `var notes map[string]int` is `nil`. Reading it is safe, but writing to it raises a panic.",
        },
        code: `package main

import "fmt"

func main() {
	notes := map[string]int{"y": 0}
	fmt.Println(notes["y"])
	fmt.Println(notes["z"])
	value, ok := notes["y"]
	fmt.Println(value, ok)
	value, ok = notes["z"]
	fmt.Println(value, ok)
}`,
      },
      {
        title: { id: "Dari key ke tempat", en: "From key to place" },
        body: {
          id: "Di balik layar, ada fungsi hash. Fungsi ini mengubah key menjadi sebuah angka, lalu angka itu menunjuk ke sebuah tempat di dalam tabel. Saat mencari, program menghitung angka yang sama dan langsung pergi ke tempat itu.\n\nDua key berbeda kadang mendapat tempat yang sama. Ini disebut collision. Program lalu harus memeriksa lebih dari satu key.\n\nKarena itu lookup disebut O(1) rata-rata. Kalau key tersebar merata, pencarian hanya memeriksa sedikit key, berapa pun besar map-nya. Dalam kasus buruk, banyak key bertabrakan dan pencarian menjadi jauh lebih lambat.",
          en: "Behind the scenes there is a hash function. It turns a key into a number, and that number points to a place in a table. When searching, the program computes the same number and goes straight to that place.\n\nTwo different keys sometimes get the same place. This is called a collision. The program then has to check more than one key.\n\nThat is why lookup is called O(1) on average. When keys are spread evenly, a search checks only a few keys, however large the map is. In a bad case many keys collide and a search becomes much slower.",
        },
      },
      {
        title: { id: "Jenis key", en: "Kinds of keys" },
        body: {
          id: "Key sebuah map harus bisa dibandingkan dengan `==`. Angka, string, dan bool bisa. Slice dan map tidak bisa. Biasanya semua key punya type yang sama, dan compiler menolak type lain.\n\n`any` adalah type yang bisa menampung nilai apa pun. Dengan `map[any]string`, angka `1` (sebuah `int`), angka `int64(1)` (type angka lain), dan string `\"1\"` adalah tiga key yang berbeda.\n\nDi program ini, baris 10 mencetak `3`, baris 11 mengganti value milik key `1`, lalu baris 12 mencetak `3 d`.",
          en: "The key of a map must be comparable with `==`. Numbers, strings and bools are. Slices and maps are not. Usually all keys have the same type, and the compiler refuses another type.\n\n`any` is a type that can hold any value. With a `map[any]string`, the number `1` (an `int`), the number `int64(1)` (another number type) and the string `\"1\"` are three different keys.\n\nIn this program, line 10 prints `3`, line 11 replaces the value of key `1`, then line 12 prints `3 d`.",
        },
        code: `package main

import "fmt"

func main() {
	table := make(map[any]string)
	table[1] = "a"
	table["1"] = "b"
	table[int64(1)] = "c"
	fmt.Println(len(table))
	table[1] = "d"
	fmt.Println(len(table), table[1])
}`,
      },
      {
        title: { id: "Ringkasan", en: "Summary" },
        body: {
          id: "Map tidak punya urutan. `for name, age := range ages` memberi satu pasangan per putaran, tetapi urutannya bisa berbeda setiap kali. Kalau urutan penting, simpan key di sebuah slice, atau urutkan key-nya dulu.\n\nSaat menelusuri program, catat isi map setelah setiap penyimpanan dan `delete`. Tanyakan: apakah key ini sudah ada? Apakah hasil 0 berarti nilainya 0 atau key-nya tidak ada?",
          en: "A map has no order. `for name, age := range ages` gives one pair per turn, but the order can differ each time. When order matters, keep the keys in a slice, or sort them first.\n\nWhen you trace a program, write down the map after every store and `delete`. Ask: does this key already exist? Does a result of 0 mean the value is 0 or the key is missing?",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "go-hash-map-1-overwrite",
      prompt: predict,
      explanation: {
        id: "Menyimpan ke key `\"apple\"` yang sudah ada mengganti nilainya menjadi 8, bukan menambah pasangan baru. Jadi `len` tetap 2. Key `\"kiwi\"` tidak pernah disimpan, sehingga hasilnya 0 dan `ok` bernilai `false`.",
        en: "Storing into the existing key `\"apple\"` replaces its value with 8 instead of adding a pair. So `len` stays 2. The key `\"kiwi\"` was never stored, so the result is 0 and `ok` is `false`.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

func main() {
	stock := make(map[string]int)
	stock["apple"] = 3
	stock["banana"] = 5
	stock["apple"] = 8
	fmt.Println(len(stock))
	fmt.Println(stock["apple"])
	fmt.Println(stock["kiwi"])
	value, ok := stock["kiwi"]
	fmt.Println(value, ok)
}`,
      },
    },
    {
      ...base,
      id: "go-hash-map-1-key-types",
      prompt: {
        id: "`any` bisa menampung nilai apa pun, jadi key di map ini boleh berbeda type. Apa output program ini?",
        en: "`any` can hold any value, so the keys of this map may have different types. What does this program print?",
      },
      code: `package main

import "fmt"

func main() {
	names := make(map[any]string)
	names[1] = "number"
	names["1"] = "string"
	fmt.Println(len(names), names[1])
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
        id: "Angka `1` dan string `\"1\"` punya type berbeda, jadi keduanya adalah key yang berbeda. `len` bernilai 2 dan `names[1]` tetap `\"number\"`.",
        en: "The number `1` and the string `\"1\"` have different types, so they are different keys. `len` is 2 and `names[1]` is still `\"number\"`.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "go-hash-map-1-zero",
      prompt: fill,
      explanation: {
        id: "Nilai milik `\"Ana\"` adalah 0, yaitu nilai yang sah, dan `found` bernilai `true` karena key itu ada. `delete` menghapus seluruh pasangan `\"Budi\"`, sehingga `len` turun menjadi 1. Membaca Budi setelahnya memberi 0 dan `false`.",
        en: "The value of `\"Ana\"` is 0, which is a real value, and `found` is `true` because the key exists. `delete` removes the whole `\"Budi\"` pair, so `len` drops to 1. Reading Budi afterwards gives 0 and `false`.",
      },
      task: {
        type: "trace",
        code: `package main

import "fmt"

func main() {
	scores := make(map[string]int)
	scores["Ana"] = 0
	scores["Budi"] = 8
	_, found := scores["Ana"]
	first := scores["Ana"]
	delete(scores, "Budi")
	left := len(scores)
	gone, ok := scores["Budi"]
	fmt.Println(found, first, left, gone, ok)
}`,
        checkpoints: [
          { line: 10, visit: 1, variables: ["found", "first"] },
          { line: 13, visit: 1, variables: ["left", "gone", "ok"] },
        ],
      },
    },
    {
      ...base,
      id: "go-hash-map-1-order",
      prompt: predict,
      explanation: {
        id: "Map tidak punya urutan, jadi slice `keys` yang menyimpan urutannya. Key hanya ditambahkan ke `keys` saat pertama kali muncul: b, c, a. Setiap kemunculan menambah hitungan, sehingga b mendapat 3, c 2, dan a 1.",
        en: "A map has no order, so the slice `keys` keeps the order. A key is added to `keys` only when it first appears: b, c, a. Every appearance raises the count, so b gets 3, c 2 and a 1.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

func main() {
	counts := make(map[string]int)
	keys := []string{}
	for _, key := range []string{"b", "c", "a", "b", "c", "b"} {
		if _, ok := counts[key]; !ok {
			keys = append(keys, key)
		}
		counts[key]++
	}
	for _, key := range keys {
		fmt.Println(key, counts[key])
	}
}`,
      },
    },
    {
      ...base,
      id: "go-hash-map-1-bucket",
      prompt: {
        id: "Ini tabel hash sederhana: nomor tempat sebuah key adalah panjang key modulo 4. Setiap tempat menyimpan sebuah slice. Tempat yang belum ada memberi slice kosong, jadi `append` langsung bisa dipakai. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "This is a toy hash table: the slot of a key is its length modulo 4. Each slot holds a slice. A missing slot gives an empty slice, so `append` works right away. Fill in the variables right after the given line has run.",
      },
      explanation: {
        id: "`\"bee\"` punya panjang 3, jadi tempatnya 3. `\"zebra\"` punya panjang 5, jadi tempatnya 1. `\"ant\"` juga 3, sehingga bertabrakan dengan `\"bee\"` dan tempat itu berisi dua key. Tabrakan seperti ini alasan lookup disebut O(1) rata-rata, bukan selalu.",
        en: "`\"bee\"` has length 3, so its slot is 3. `\"zebra\"` has length 5, so its slot is 1. `\"ant\"` also gives 3, so it collides with `\"bee\"` and that slot holds two keys. Collisions like this are why lookup is O(1) on average, not always.",
      },
      task: {
        type: "trace",
        code: `package main

import "fmt"

func main() {
	table := make(map[int][]string)
	slot := 0
	size := 0
	for _, key := range []string{"bee", "zebra", "ant"} {
		slot = len(key) % 4
		table[slot] = append(table[slot], key)
		size = len(table)
	}
	fmt.Println(slot, size)
}`,
        checkpoints: [
          { line: 12, visit: 1, variables: ["slot", "size"] },
          { line: 12, visit: 2, variables: ["slot", "size"] },
          { line: 12, visit: 3, variables: ["slot", "size"] },
        ],
      },
    },
    {
      ...base,
      id: "go-hash-map-1-price-of",
      prompt: {
        id: "Perbaiki `priceOf(prices, item)`. Function ini harus mengembalikan harga yang tersimpan, termasuk 0. Kalau `item` tidak ada di map, kembalikan -1. Harga tidak pernah negatif, dan map bisa `nil`.",
        en: "Fix `priceOf(prices, item)`. It must return the stored price, including 0. When `item` is not in the map, return -1. Prices are never negative, and the map may be `nil`.",
      },
      starter: `func priceOf(prices map[string]int, item string) int {
	price := prices[item]
	if price == 0 {
		return -1
	}
	return price
}`,
      solution: `func priceOf(prices map[string]int, item string) int {
	price, ok := prices[item]
	if !ok {
		return -1
	}
	return price
}`,
      explanation: {
        id: "Membaca map memberi 0 baik untuk key yang tidak ada maupun untuk harga 0, jadi memeriksa hasilnya tidak cukup. Yang harus ditanyakan adalah apakah key itu ada, yaitu dengan comma-ok. Membaca map `nil` aman dan memberi `ok` bernilai `false`.",
        en: "Reading the map gives 0 both for a missing key and for a price of 0, so checking the result is not enough. The question to ask is whether the key exists, with comma-ok. Reading a `nil` map is safe and gives `ok` equal to `false`.",
      },
      task: {
        type: "code",
        tests: [
          { call: `priceOf(map[string]int{"tea": 5}, "tea")`, expected: "5" },
          { call: `priceOf(map[string]int{"water": 0}, "water")`, expected: "0" },
          { call: `priceOf(map[string]int{"tea": 5}, "milk")`, expected: "-1", hidden: true },
          { call: `priceOf(map[string]int{}, "tea")`, expected: "-1", hidden: true },
          { call: `priceOf(nil, "tea")`, expected: "-1", hidden: true },
        ],
      },
    },
  ],
};
