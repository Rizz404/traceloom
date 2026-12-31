import type { LevelContent, Question } from "../types";

const base = { version: 1, level: "pattern-recognition-1" };
const which = { id: "Pendekatan", en: "Approach" };

const questions: Question[] = [
  {
    ...base,
    id: "go-pattern-recognition-1-parcels",
    prompt: {
      id: "Berat paket sudah diurutkan naik. Cari apakah ada dua paket berbeda yang beratnya berjumlah tepat sama dengan kapasitas sebuah loker. Waktu harus O(n) dan memori tambahan O(1). Pendekatan mana yang cocok?",
      en: "Parcel weights are already sorted in ascending order. Find whether two different parcels add up to exactly the capacity of a locker. Time must be O(n) and extra memory O(1). Which approach fits?",
    },
    choices: [
      {
        prompt: which,
        options: [
          { id: "Simpan berat yang sudah dilihat di map", en: "Store the weights seen so far in a map" },
          { id: "Dua pointer dari kedua ujung", en: "Two pointers from both ends" },
          { id: "Coba semua pasangan paket", en: "Try every pair of parcels" },
          { id: "Breadth-first search", en: "Breadth-first search" },
        ],
      },
    ],
    explanation: {
      id: "Petunjuknya adalah data sudah terurut, mencari pasangan, dan memori O(1). Dua pointer dari kedua ujung memenuhi semuanya. Map sebagai set juga O(n) rata-rata, tetapi memakai memori O(n).",
      en: "The clues are sorted data, a search for a pair and O(1) memory. Two pointers from both ends meet all of them. A map used as a set is also O(n) on average but uses O(n) memory.",
    },
    task: { type: "choice", answers: [1] },
  },
  {
    ...base,
    id: "go-pattern-recognition-1-doors",
    prompt: {
      id: "Sebuah museum punya banyak ruang yang dihubungkan pintu dua arah. Cari jumlah pintu paling sedikit yang harus dilewati dari pintu masuk ke ruang lukisan. Pendekatan mana yang cocok?",
      en: "A museum has many rooms connected by two-way doors. Find the smallest number of doors you must pass to get from the entrance to the painting room. Which approach fits?",
    },
    choices: [
      {
        prompt: which,
        options: [
          { id: "Depth-first search, lalu pakai jalur pertama yang ditemukan", en: "Depth-first search, then take the first path found" },
          { id: "Binary search pada nomor ruang", en: "Binary search on the room numbers" },
          { id: "Breadth-first search dari pintu masuk", en: "Breadth-first search from the entrance" },
          { id: "Prefix sum atas daftar ruang", en: "Prefix sums over the list of rooms" },
        ],
      },
    ],
    explanation: {
      id: "Petunjuknya adalah langkah paling sedikit saat setiap langkah berbiaya sama. BFS menjelajah lapis demi lapis dengan slice sebagai queue, jadi pertama kali sampai berarti jalur terpendek. Jalur pertama dari DFS bisa jauh lebih panjang.",
      en: "The clue is the fewest steps when every step costs the same. BFS explores layer by layer with a slice as its queue, so the first arrival is a shortest path. The first path DFS finds can be much longer.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "go-pattern-recognition-1-meet",
    prompt: {
      id: "Tulis semua output program, satu baris per fmt.Println().",
      en: "Write everything the program prints, one line per fmt.Println().",
    },
    explanation: {
      id: "Karena slice terurut, jumlah yang terlalu kecil diperbaiki dengan menaikkan `left`, dan yang terlalu besar dengan menurunkan `right`. Pasangan yang diperiksa adalah 3+15, 3+13, 3+9, 4+9, lalu 6+9 yang berjumlah 15.",
      en: "Because the slice is sorted, a sum that is too small is fixed by raising `left`, and one that is too large by lowering `right`. The pairs checked are 3+15, 3+13, 3+9, 4+9, then 6+9, which adds up to 15.",
    },
    task: {
      type: "output",
      code: `package main

import "fmt"

func main() {
	weights := []int{3, 4, 6, 9, 13, 15}
	left := 0
	right := len(weights) - 1
	for left < right {
		sum := weights[left] + weights[right]
		fmt.Println(sum)
		if sum == 15 {
			break
		}
		if sum < 15 {
			left++
		} else {
			right--
		}
	}
	fmt.Println(left, right)
}`,
    },
  },
  {
    ...base,
    id: "go-pattern-recognition-1-sales",
    prompt: {
      id: "Sebuah toko punya catatan untung rugi harian yang tidak berubah lagi. Angkanya bisa negatif. Akan ada ribuan pertanyaan berbentuk: berapa total dari hari a sampai hari b? Pendekatan mana yang cocok?",
      en: "A shop has a record of daily profit and loss that no longer changes. The numbers can be negative. There will be thousands of questions of the form: what is the total from day a to day b? Which approach fits?",
    },
    choices: [
      {
        prompt: which,
        options: [
          { id: "Bangun prefix sum sekali, lalu kurangkan dua entry", en: "Build prefix sums once, then subtract two entries" },
          { id: "Sliding window berukuran tetap", en: "A fixed size sliding window" },
          { id: "Simpan semua angka di heap", en: "Keep all the numbers in a heap" },
          { id: "Union find atas hari-hari", en: "Union find over the days" },
        ],
      },
    ],
    explanation: {
      id: "Petunjuknya adalah data tetap, banyak pertanyaan, dan jumlah sebuah rentang. Prefix sum menjawab tiap pertanyaan dalam O(1), juga untuk angka negatif. Panjang rentangnya berbeda-beda, jadi satu window berukuran tetap tidak cukup.",
      en: "The clues are fixed data, many questions and the sum of a range. Prefix sums answer each question in O(1), negative numbers included. The range lengths differ, so one fixed size window is not enough.",
    },
    task: { type: "choice", answers: [0] },
  },
  {
    ...base,
    id: "go-pattern-recognition-1-folders",
    prompt: {
      id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "Nama folder ditumpuk, dan `\"..\"` membuang yang paling akhir masuk. Itu petunjuk stack: yang terakhir masuk, pertama keluar. Di Go, slice sudah cukup sebagai stack: `append` menambah, dan `path[:len(path)-1]` membuang yang terakhir.",
      en: "Folder names pile up, and `\"..\"` removes the one added last. That is the clue for a stack: last in, first out. In Go, a slice is enough for a stack: `append` adds, and `path[:len(path)-1]` removes the last one.",
    },
    task: {
      type: "trace",
      code: `package main

import "fmt"

func main() {
	steps := []string{"work", "notes", "..", "games", "..", ".."}
	path := []string{}
	for _, step := range steps {
		if step == ".." {
			path = path[:len(path)-1]
		} else {
			path = append(path, step)
		}
	}
	fmt.Println(len(path))
}`,
      checkpoints: [
        { line: 12, visit: 2, variables: ["path"] },
        { line: 10, visit: 1, variables: ["path"] },
        { line: 12, visit: 3, variables: ["path"] },
        { line: 10, visit: 3, variables: ["path"] },
      ],
    },
  },
  {
    ...base,
    id: "go-pattern-recognition-1-first-repeat",
    prompt: {
      id: "Pengunjung memindai kartu satu per satu. Tulis firstRepeat(ids) yang mengembalikan dua nilai: id pertama yang dipindai untuk kedua kalinya (menurut posisi pemindaian kedua itu) dan true. Kalau tidak ada yang berulang, kembalikan 0 dan false. Function `result` di starter hanya untuk test, jangan diubah. Id berupa bilangan int apa saja, dan ada paling banyak 10000 id. Solusimu harus O(n) rata-rata. Membandingkan setiap pasangan akan melewati batas operasi pada input besar.",
      en: "Visitors scan their cards one by one. Write firstRepeat(ids), which returns two values: the first id that is scanned a second time (judged by where that second scan happens) and true. Return 0 and false when nothing repeats. The function `result` in the starter is only for the tests, leave it as it is. An id is any int, and there are at most 10000 ids. Your solution must be O(n) on average. Comparing every pair will exceed the operation limit on large input.",
    },
    starter: `func firstRepeat(ids []int) (int, bool) {
	return 0, true
}

// Hanya untuk test. Only for the tests.
func result(id int, ok bool) []any {
	return []any{id, ok}
}`,
    solution: `func firstRepeat(ids []int) (int, bool) {
	seen := map[int]bool{}
	for _, id := range ids {
		if seen[id] {
			return id, true
		}
		seen[id] = true
	}
	return 0, false
}

func result(id int, ok bool) []any {
	return []any{id, ok}
}`,
    explanation: {
      id: "Petunjuknya adalah pertanyaan \"sudah pernah lihat ini?\" di setiap langkah. Map bertipe `map[int]bool` menjawabnya dalam O(1) rata-rata. Nilai kedua yang `bool` membedakan \"tidak ada\" dari id 0.",
      en: "The clue is the question \"have I seen this before?\" at every step. A `map[int]bool` answers it in O(1) on average. The second `bool` result tells \"nothing\" apart from the id 0.",
    },
    task: {
      type: "code",
      tests: [
        { call: "result(firstRepeat([]int{4, 7, 4, 7}))", expected: "[]any{4, true}" },
        { call: "result(firstRepeat([]int{1, 2, 3}))", expected: "[]any{0, false}" },
        { call: "result(firstRepeat([]int{5, 8, 8, 5}))", expected: "[]any{8, true}", hidden: true },
        { call: "[]any{result(firstRepeat([]int{})), result(firstRepeat([]int{9}))}", expected: "[]any{[]any{0, false}, []any{0, false}}", hidden: true },
        { call: "result(firstRepeat([]int{0, -1, 0}))", expected: "[]any{0, true}", hidden: true },
        { call: "result(firstRepeat(func() []int { xs := make([]int, 8000); for i := range xs { xs[i] = i }; return xs }()))", expected: "[]any{0, false}", hidden: true },
      ],
    },
  },
];

export const patternRecognition1: LevelContent = {
  lesson: {
    level: "pattern-recognition-1",
    sections: [
      {
        title: { id: "Membaca seperti detektif", en: "Reading like a detective" },
        body: {
          id: "Seorang dokter tidak menebak obat sebelum mendengar gejala. Demam, batuk, dan lamanya sakit mengarahkan ke beberapa kemungkinan saja. Soal pemrograman juga punya gejala.\n\nSebelum menulis kode, baca soalnya dan tandai petunjuk. Apa bentuk datanya: slice, string, tree, atau graph? Apakah sudah terurut? Apa yang diminta: satu pasangan, rentang berurutan, jumlah terkecil, atau urutan? Berapa batas waktu dan memorinya?\n\nPetunjuk tidak memberi jawaban otomatis. Ia memberi kandidat yang harus kamu periksa.",
          en: "A doctor does not guess a medicine before hearing the symptoms. Fever, a cough and how long it has lasted point to only a few possibilities. Programming problems have symptoms too.\n\nBefore writing code, read the problem and mark the clues. What shape is the data: slice, string, tree or graph? Is it already sorted? What is asked: one pair, a consecutive range, a smallest number or an order? What are the time and memory limits?\n\nA clue does not give the answer automatically. It gives a candidate that you have to check.",
        },
      },
      {
        title: { id: "Petunjuk dan kandidatnya", en: "Clues and their candidates" },
        body: {
          id: "Data terurut dan kamu mencari satu nilai: pikirkan binary search. Data terurut dan kamu mencari pasangan: pikirkan dua pointer.\n\nPertanyaan \"sudah pernah lihat ini?\" atau \"berapa kali muncul?\": pikirkan map, sebagai set atau penghitung.\n\nElemen berurutan dengan aturan tertentu: pikirkan sliding window. Banyak pertanyaan jumlah rentang pada data tetap: pikirkan prefix sum.\n\nYang terakhir masuk harus keluar dulu: stack, cukup dengan slice. Yang pertama datang dilayani dulu: queue, juga bisa dengan slice. Langkah paling sedikit dengan biaya sama: breadth-first search. Berkali-kali mengambil yang terkecil: heap, pakai `container/heap`.",
          en: "Sorted data and you look for one value: think of binary search. Sorted data and you look for a pair: think of two pointers.\n\nThe question \"have I seen this?\" or \"how often does it occur?\": think of a map, as a set or as a counter.\n\nConsecutive elements with a rule: think of a sliding window. Many range sum questions on fixed data: think of prefix sums.\n\nThe last item in must come out first: a stack, a slice is enough. The first to arrive is served first: a queue, a slice works too. The fewest steps with equal cost: breadth-first search. Repeatedly taking the smallest: a heap, use `container/heap`.",
        },
      },
      {
        title: { id: "Telusuri satu contoh", en: "Trace one example" },
        body: {
          id: "Soalnya: diberikan harga barang yang sudah terurut, cari dua barang dengan total tepat 15. Petunjuknya adalah terurut dan pasangan, jadi kita coba dua pointer.\n\nBaris 7 dan 8 menaruh `left` di awal dan `right` di akhir. Pasangan pertama 4 + 13 = 17, terlalu besar, jadi `right` turun. Pasangan 4 + 9 = 13 terlalu kecil, jadi `left` naik. Pasangan 6 + 9 = 15 cocok. Program mencetak `6 9`.",
          en: "The problem: given item prices that are already sorted, find two items with a total of exactly 15. The clues are sorted and pair, so we try two pointers.\n\nLines 7 and 8 put `left` at the start and `right` at the end. The first pair 4 + 13 = 17 is too large, so `right` goes down. The pair 4 + 9 = 13 is too small, so `left` goes up. The pair 6 + 9 = 15 matches. The program prints `6 9`.",
        },
        code: `package main

import "fmt"

func main() {
	prices := []int{4, 6, 9, 13}
	left := 0
	right := len(prices) - 1
	for left < right && prices[left]+prices[right] != 15 {
		if prices[left]+prices[right] > 15 {
			right--
		} else {
			left++
		}
	}
	fmt.Println(prices[left], prices[right])
}`,
      },
      {
        title: { id: "Jebakan dan daftar periksa", en: "Traps and checklist" },
        body: {
          id: "Jebakan pertama adalah memilih dari satu kata saja. Kata \"terpendek\" tidak selalu berarti breadth-first search. Kalau tiap langkah berbiaya berbeda, kamu butuh Dijkstra.\n\nJebakan kedua adalah melupakan syarat pola. Dua pointer pada pencarian pasangan butuh data terurut. Mengurutkan dulu boleh, tetapi itu menambah O(n log n) dan mengubah index.\n\nDaftar periksa: apa input dan outputnya, petunjuk apa yang ada, syarat apa yang dibutuhkan kandidat, dan apakah biayanya memenuhi batas.",
          en: "The first trap is choosing from a single word. The word \"shortest\" does not always mean breadth-first search. When steps have different costs, you need Dijkstra.\n\nThe second trap is forgetting what a pattern requires. Two pointers for a pair search needs sorted data. Sorting first is allowed, but it adds O(n log n) and changes the indices.\n\nChecklist: what are the input and output, which clues are there, what does the candidate require, and does its cost meet the limit.",
        },
      },
      {
        title: { id: "Latihan kecil", en: "A small drill" },
        body: {
          id: "Untuk melatih mata, ambil soal yang sudah pernah kamu selesaikan. Tutup solusinya, lalu tulis satu kalimat: petunjuk apa yang menunjuk ke pola itu. Setelah itu, ubah satu syarat soal dan tanyakan apakah pola yang sama masih berlaku.",
          en: "To train your eye, take a problem you have already solved. Cover the solution and write one sentence: which clue points to that pattern. Then change one condition of the problem and ask whether the same pattern still works.",
        },
      },
    ],
  },
  questions,
};
