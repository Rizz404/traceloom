import type { LevelContent } from "../types";
import { varying } from "../vary";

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
    {
      ...base,
      id: "go-hash-map-1-old-value",
      prompt: predict,
      ...varying(
        [18, 4],
        (int) => [int(10, 50), int(1, 9)],
        ([a, b]) => ({
          explanation: {
            id: `\`before\` menyimpan angka ${a} yang dibaca saat itu. Penyimpanan sesudahnya mengganti value di map menjadi ${a + b}, tetapi \`before\` tidak ikut berubah. Jumlah pasangan tetap 1.`,
            en: `\`before\` holds the number ${a} that was read at that moment. The later store replaces the value in the map with ${a + b}, but \`before\` does not change with it. The number of pairs stays 1.`,
          },
          task: {
            type: "output",
            code: `package main

import "fmt"

func main() {
	wallet := make(map[string]int)
	wallet["ana"] = ${a}
	before := wallet["ana"]
	wallet["ana"] = before + ${b}
	fmt.Println(before)
	fmt.Println(wallet["ana"], len(wallet))
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-hash-map-1-same-value",
      prompt: predict,
      ...varying(
        [6, 2],
        (int) => [int(2, 30), int(1, 9)],
        ([a, b]) => ({
          explanation: {
            id: `Dua key boleh punya value yang sama, dan tiap pasangan berdiri sendiri. Menghapus \`"ana"\` tidak menghapus \`"budi"\`. Membaca ana sesudahnya memberi 0. Value \`"budi"\` masih ${a}, lalu diganti ${a + b}.`,
            en: `Two keys may have the same value, and each pair stands on its own. Deleting \`"ana"\` does not delete \`"budi"\`. Reading ana afterwards gives 0. The value of \`"budi"\` is still ${a}, then it is replaced by ${a + b}.`,
          },
          task: {
            type: "output",
            code: `package main

import "fmt"

func main() {
	floor := make(map[string]int)
	floor["ana"] = ${a}
	floor["budi"] = ${a}
	fmt.Println(len(floor))
	delete(floor, "ana")
	fmt.Println(floor["ana"], floor["budi"])
	floor["budi"] = ${a + b}
	fmt.Println(floor["budi"], len(floor))
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-hash-map-1-values-not-keys",
      prompt: { id: "Apa output program ini?", en: "What does this program print?" },
      code: `package main

import "fmt"

func main() {
	colors := map[string]string{"ana": "red", "budi": "blue"}
	_, first := colors["red"]
	_, second := colors["ana"]
	fmt.Println(first, second)
}`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "true true", en: "true true" },
            { id: "false false", en: "false false" },
            { id: "true false", en: "true false" },
            { id: "false true", en: "false true" },
          ],
        },
      ],
      explanation: {
        id: "Membaca map hanya mencari di key. `\"red\"` adalah value, bukan key, jadi `first` bernilai `false`. `\"ana\"` adalah key, jadi `second` bernilai `true`.",
        en: "Reading a map only searches the keys. `\"red\"` is a value, not a key, so `first` is `false`. `\"ana\"` is a key, so `second` is `true`.",
      },
      task: { type: "choice", answers: [3] },
    },
    {
      ...base,
      id: "go-hash-map-1-alias-copy",
      prompt: predict,
      ...varying(
        [5, 17, 23],
        (int) => [int(1, 9), int(11, 19), int(21, 29)],
        ([a, b, c]) => ({
          explanation: {
            id: `\`alias\` menunjuk map yang sama dengan \`menu\`, jadi perubahan lewat \`alias\` terlihat di \`menu\`: tea menjadi ${b} dan \`len\` 2. \`backup\` adalah salinan yang diisi sebelumnya, jadi tea masih ${a} dan \`len\` 1.`,
            en: `\`alias\` points to the same map as \`menu\`, so changes through \`alias\` show in \`menu\`: tea becomes ${b} and \`len\` is 2. \`backup\` is a copy filled earlier, so tea is still ${a} and its \`len\` is 1.`,
          },
          task: {
            type: "output",
            code: `package main

import "fmt"

func main() {
	menu := make(map[string]int)
	menu["tea"] = ${a}
	alias := menu
	backup := make(map[string]int)
	for item, price := range menu {
		backup[item] = price
	}
	alias["tea"] = ${b}
	alias["milk"] = ${c}
	fmt.Println(menu["tea"], len(menu))
	fmt.Println(backup["tea"], len(backup))
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-hash-map-1-struct-key",
      prompt: { id: "Apa output program ini?", en: "What does this program print?" },
      code: `package main

import "fmt"

type Point struct {
	x int
	y int
}

func main() {
	places := make(map[Point]string)
	places[Point{1, 2}] = "home"
	_, same := places[Point{1, 2}]
	_, swapped := places[Point{2, 1}]
	fmt.Println(same, swapped)
}`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "true false", en: "true false" },
            { id: "true true", en: "true true" },
            { id: "false false", en: "false false" },
            { id: "false true", en: "false true" },
          ],
        },
      ],
      explanation: {
        id: "Struct dibandingkan dari isi field-nya, jadi `Point{1, 2}` yang ditulis lagi ditemukan. `Point{2, 1}` punya `x` dan `y` yang berbeda, jadi itu key lain yang tidak ada.",
        en: "Structs are compared by their fields, so a newly written `Point{1, 2}` is found. `Point{2, 1}` has a different `x` and `y`, so it is another key, and it is not there.",
      },
      task: { type: "choice", answers: [0] },
    },
    {
      ...base,
      id: "go-hash-map-1-chain",
      prompt: fill,
      ...varying(
        [4, 13, 22, 31],
        (int) => [int(1, 9), int(11, 19), int(21, 29), int(31, 39)],
        ([a, b, c, d]) => ({
          explanation: {
            id: `Value yang dibaca dipakai lagi sebagai key: ${a}, lalu ${b}, ${c}, ${d}. ${d} bukan key, jadi \`ok\` bernilai \`false\` dan loop berhenti setelah 3 lompatan. Urutan penulisan pasangan tidak menentukan urutan lompatan.`,
            en: `The value that was read is used as the next key: ${a}, then ${b}, ${c}, ${d}. ${d} is not a key, so \`ok\` is \`false\` and the loop stops after 3 hops. The order in which the pairs are written does not decide the order of the hops.`,
          },
          task: {
            type: "trace",
            code: `package main

import "fmt"

func main() {
	boss := make(map[int]int)
	boss[${c}] = ${d}
	boss[${a}] = ${b}
	boss[${b}] = ${c}
	at := ${a}
	hops := 0
	for {
		next, ok := boss[at]
		if !ok {
			break
		}
		at = next
		hops++
	}
	fmt.Println(at, hops)
}`,
            checkpoints: [
              { line: 18, visit: 1, variables: ["at", "hops"] },
              { line: 18, visit: 3, variables: ["at", "hops"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-hash-map-1-invert",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis string seperti \"budi\".",
        en: "Fill in the variables right after the given line has run. Write a string like \"budi\".",
      },
      ...varying(
        [35, 55],
        (int) => [int(10, 40), int(50, 90)],
        ([x, y]) => ({
          explanation: {
            id: `Loop memakai slice nama, jadi urutannya pasti. Di \`byScore\`, skor menjadi key. ana dan cici sama-sama punya skor ${x}, jadi penyimpanan untuk cici menimpa ana. Karena itu \`size\` tetap 2 pada putaran ketiga, dan \`owner\` adalah \`"cici"\`.`,
            en: `The loop uses a slice of names, so the order is fixed. In \`byScore\` the score becomes the key. ana and cici both have the score ${x}, so the store for cici overwrites ana. That is why \`size\` stays 2 on the third pass, and \`owner\` is \`"cici"\`.`,
          },
          task: {
            type: "trace",
            code: `package main

import "fmt"

func main() {
	scores := map[string]int{"ana": ${x}, "budi": ${y}, "cici": ${x}}
	byScore := make(map[int]string)
	size := 0
	for _, name := range []string{"ana", "budi", "cici"} {
		byScore[scores[name]] = name
		size = len(byScore)
	}
	owner := byScore[${x}]
	fmt.Println(size, owner)
}`,
            checkpoints: [
              { line: 11, visit: 2, variables: ["name", "size"] },
              { line: 11, visit: 3, variables: ["name", "size"] },
              { line: 13, visit: 1, variables: ["owner"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-hash-map-1-translate",
      prompt: {
        id: "Tulis `translate(words, dictionary)`. Kembalikan slice baru: setiap kata yang ada di `dictionary` diganti dengan value-nya, dan kata lain tetap. `words` boleh kosong, dan `words` tidak boleh diubah.",
        en: "Write `translate(words, dictionary)`. Return a new slice: every word that is in `dictionary` is replaced by its value, and other words stay. `words` may be empty, and `words` must not be changed.",
      },
      starter: `func translate(words []string, dictionary map[string]string) []string {
	return words
}`,
      solution: `func translate(words []string, dictionary map[string]string) []string {
	result := []string{}
	for _, word := range words {
		if meaning, ok := dictionary[word]; ok {
			result = append(result, meaning)
		} else {
			result = append(result, word)
		}
	}
	return result
}`,
      explanation: {
        id: "Comma-ok memberi tahu apakah key itu ada. Kalau ada, pakai value-nya. Kalau tidak, pakai kata aslinya, supaya tidak muncul string kosong.",
        en: "Comma-ok tells whether the key exists. If it does, use the value. If not, keep the original word, so no empty string appears.",
      },
      task: {
        type: "code",
        tests: [
          { call: `translate([]string{"i", "eat"}, map[string]string{"i": "saya", "eat": "makan"})`, expected: `[]string{"saya", "makan"}` },
          { call: `translate([]string{"i", "run"}, map[string]string{"i": "saya"})`, expected: `[]string{"saya", "run"}` },
          { call: `translate([]string{}, map[string]string{"i": "saya"})`, expected: "[]string{}", hidden: true },
          { call: `translate([]string{"a", "b", "a"}, map[string]string{"a": "x"})`, expected: `[]string{"x", "b", "x"}`, hidden: true },
          { call: `translate([]string{"tea"}, nil)`, expected: `[]string{"tea"}`, hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "go-hash-map-1-rename-key",
      prompt: {
        id: "Perbaiki `rename(table, oldKey, newKey)`. Function ini memindahkan value dari key `oldKey` ke key `newKey`, lalu mengembalikan `table`. Kalau `oldKey` tidak ada, atau `oldKey` sama dengan `newKey`, `table` tidak berubah. Kalau `newKey` sudah ada, value-nya diganti.",
        en: "Fix `rename(table, oldKey, newKey)`. It moves the value from the key `oldKey` to the key `newKey`, then returns `table`. When `oldKey` is missing, or `oldKey` equals `newKey`, `table` does not change. When `newKey` already exists, its value is replaced.",
      },
      starter: `func rename(table map[string]int, oldKey string, newKey string) map[string]int {
	table[newKey] = table[oldKey]
	delete(table, oldKey)
	return table
}`,
      solution: `func rename(table map[string]int, oldKey string, newKey string) map[string]int {
	value, ok := table[oldKey]
	if !ok || oldKey == newKey {
		return table
	}
	table[newKey] = value
	delete(table, oldKey)
	return table
}`,
      explanation: {
        id: "Tanpa pemeriksaan, `oldKey` yang tidak ada membuat key `newKey` berisi 0. Saat `oldKey` sama dengan `newKey`, `delete` membuang pasangan yang baru saja disimpan.",
        en: "Without a check, a missing `oldKey` creates the key `newKey` holding 0. When `oldKey` equals `newKey`, `delete` throws away the pair that was just stored.",
      },
      task: {
        type: "code",
        tests: [
          { call: `rename(map[string]int{"a": 1}, "a", "b")`, expected: `map[string]int{"b": 1}` },
          { call: `rename(map[string]int{"a": 1}, "x", "y")`, expected: `map[string]int{"a": 1}` },
          { call: `rename(map[string]int{"a": 1}, "a", "a")`, expected: `map[string]int{"a": 1}`, hidden: true },
          { call: `rename(map[string]int{"a": 0, "b": 5}, "a", "b")`, expected: `map[string]int{"b": 0}`, hidden: true },
          { call: `rename(map[string]int{}, "a", "b")`, expected: "map[string]int{}", hidden: true },
        ],
      },
    },
  ],
};
