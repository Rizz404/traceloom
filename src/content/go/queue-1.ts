import type { LevelContent } from "../types";

const base = { version: 1, level: "queue-1" };
const predict = {
  id: "Tulis semua output program, satu baris per fmt.Println().",
  en: "Write everything the program prints, one line per fmt.Println().",
};

export const queue1: LevelContent = {
  lesson: {
    level: "queue-1",
    sections: [
      {
        title: { id: "Antrean di kasir", en: "A line at the counter" },
        body: {
          id: "Bayangkan antrean di kasir. Orang baru berdiri di belakang, dan yang dilayani adalah yang paling depan. Siapa datang lebih dulu, dilayani lebih dulu.\n\nItulah queue, dengan aturan first in, first out atau FIFO. Menambah di belakang disebut enqueue. Mengambil dari depan disebut dequeue. Bedakan dengan stack, yang mengambil elemen paling baru.",
          en: "Picture a line at a shop counter. A new person stands at the back, and the one at the front is served. Whoever came first is served first.\n\nThat is a queue, with the rule first in, first out, or FIFO. Adding at the back is called enqueue. Taking from the front is called dequeue. Compare it with a stack, which takes the newest element.",
        },
      },
      {
        title: { id: "Queue dengan slice", en: "A queue with a slice" },
        body: {
          id: "Go tidak punya type queue bawaan, jadi slice sering dipakai. Enqueue adalah `queue = append(queue, x)`. Dequeue berarti membaca `queue[0]`, lalu `queue = queue[1:]`. Pada queue kosong, `queue[0]` menimbulkan panic, jadi periksa `len(queue)` dulu.\n\n`queue[1:]` tidak memindahkan elemen apa pun: slice hanya mulai satu posisi lebih jauh, jadi biayanya O(1). Tempat elemen lama masih ada di array di belakang layar, dan memori array itu belum bisa dibebaskan selama slice masih memakainya. Kalau suatu saat `append` butuh ruang lebih, Go membuat array baru dan hanya menyalin elemen yang masih ada di slice.\n\nDi program ini, baris 9 mencetak `A`, baris 11 mencetak `[B]`, baris 12 mencetak `B`, dan baris 14 mencetak `0`.",
          en: "Go has no built-in queue type, so a slice is often used. Enqueue is `queue = append(queue, x)`. Dequeue means reading `queue[0]`, then `queue = queue[1:]`. On an empty queue, `queue[0]` raises a panic, so check `len(queue)` first.\n\n`queue[1:]` moves no element: the slice only starts one position further, so it costs O(1). The place of the old element is still in the array behind the scenes, and the memory of that array cannot be freed while the slice uses it. When `append` later needs more room, Go makes a new array and copies only the elements still in the slice.\n\nIn this program, line 9 prints `A`, line 11 prints `[B]`, line 12 prints `B`, and line 14 prints `0`.",
        },
        code: `package main

import "fmt"

func main() {
	queue := []string{}
	queue = append(queue, "A")
	queue = append(queue, "B")
	fmt.Println(queue[0])
	queue = queue[1:]
	fmt.Println(queue)
	fmt.Println(queue[0])
	queue = queue[1:]
	fmt.Println(len(queue))
}`,
      },
      {
        title: { id: "Index head", en: "A head index" },
        body: {
          id: "Cara lain: biarkan slice-nya, geser penunjuknya. Variabel `head` menyimpan index elemen terdepan. Dequeue berarti membaca `queue[head]` lalu `head++`. Biayanya O(1).\n\nQueue kosong saat `head` sama dengan `len(queue)`. Elemen lama tetap ada di slice. Untuk program yang pendek, ini tidak masalah.\n\nDi program ini, baris 10 mencetak `7` lalu `9`, dan baris 13 mencetak `2 2`.\n\nKesalahan yang sering terjadi adalah menulis `len(queue) > 0` sebagai kondisi. Dengan index head, slice tidak pernah mengecil, jadi loop akhirnya membaca di luar jangkauan. Banyaknya elemen yang masih menunggu adalah `len(queue) - head`.",
          en: "Another way: leave the slice alone and move the pointer. The variable `head` keeps the index of the front element. Dequeue means reading `queue[head]` and then `head++`. It costs O(1).\n\nThe queue is empty when `head` equals `len(queue)`. Old elements stay in the slice. For a short program that is fine.\n\nIn this program, line 10 prints `7` and then `9`, and line 13 prints `2 2`.\n\nA common mistake is writing `len(queue) > 0` as the condition. With a head index the slice never gets shorter, so the loop ends up reading out of range. The number of elements still waiting is `len(queue) - head`.",
        },
        code: `package main

import "fmt"

func main() {
	queue := []int{7, 9}
	head := 0
	for head < len(queue) {
		item := queue[head]
		fmt.Println(item)
		head++
	}
	fmt.Println(head, len(queue))
}`,
      },
      {
        title: { id: "Menambah saat diproses", en: "Adding while processing" },
        body: {
          id: "Saat memproses queue, kamu boleh menambah pekerjaan baru. Pekerjaan itu masuk di belakang dan menunggu gilirannya.\n\nTrace program ini. Queue berisi `A` dan `B`. `A` diproses dan menambah `C`, jadi urutan tunggunya `B`, `C`. Lalu `B` diproses, baru `C`. Outputnya `A`, `B`, `C`.\n\nPastikan penambahan punya batas. Jika setiap item selalu menambah item baru, loop tidak pernah selesai.",
          en: "While you process a queue, you may add new work. That work joins at the back and waits for its turn.\n\nTrace this program. The queue holds `A` and `B`. `A` is processed and adds `C`, so the waiting order is `B`, `C`. Then `B` is processed, and only then `C`. The output is `A`, `B`, `C`.\n\nMake sure the adding has a limit. If every item always adds a new one, the loop never ends.",
        },
        code: `package main

import "fmt"

func main() {
	queue := []string{"A", "B"}
	for len(queue) > 0 {
		task := queue[0]
		queue = queue[1:]
		fmt.Println(task)
		if task == "A" {
			queue = append(queue, "C")
		}
	}
}`,
      },
      {
        title: { id: "Ringkasan", en: "Summary" },
        body: {
          id: "Pakai queue saat urutan kedatangan harus dijaga. Saat trace, tulis antrean dari depan ke belakang, coret dari depan, dan tambahkan di belakang.\n\nContoh pemakaiannya adalah antrean cetak di printer, atau pesanan di dapur yang dikerjakan sesuai urutan masuk. Kesalahan yang sering terjadi adalah mengambil `queue[len(queue)-1]`, yang bekerja sebagai stack, sehingga pesanan terbaru malah dikerjakan dulu.",
          en: "Use a queue when the order of arrival must be kept. When you trace, write the line from front to back, cross off at the front and add at the back.\n\nExamples are the job list of a printer, or orders in a kitchen that are cooked in the order they arrive. A common mistake is taking `queue[len(queue)-1]`, which works as a stack, so the newest order gets handled first.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "go-queue-1-enqueue-dequeue",
      prompt: predict,
      explanation: {
        id: "`append` menambah di belakang, sedangkan `queue[0]` dan `queue[1:]` mengambil dari depan. Jadi Dewi keluar dulu, lalu Eko. Fajar masih menunggu, sehingga `len` bernilai 1.",
        en: "`append` adds at the back, while `queue[0]` and `queue[1:]` take from the front. So Dewi leaves first and then Eko. Fajar is still waiting, so `len` is 1.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

func main() {
	queue := []string{}
	queue = append(queue, "Dewi")
	queue = append(queue, "Eko")
	fmt.Println(queue[0])
	queue = queue[1:]
	queue = append(queue, "Fajar")
	fmt.Println(queue[0])
	queue = queue[1:]
	fmt.Println(len(queue))
}`,
      },
    },
    {
      ...base,
      id: "go-queue-1-add-while-emptying",
      prompt: { id: "Urutan angka yang dicetak program ini?", en: "In which order does this program print the numbers?" },
      code: `package main

import "fmt"

func main() {
	queue := []int{2, 3, 4}
	for len(queue) > 0 {
		x := queue[0]
		queue = queue[1:]
		fmt.Println(x)
		if x < 4 {
			queue = append(queue, x*10)
		}
	}
}`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "2, 20, 3, 30, 4", en: "2, 20, 3, 30, 4" },
            { id: "2, 3, 4", en: "2, 3, 4" },
            { id: "4, 3, 30, 2, 20", en: "4, 3, 30, 2, 20" },
            { id: "2, 3, 4, 20, 30", en: "2, 3, 4, 20, 30" },
          ],
        },
      ],
      explanation: {
        id: "Elemen baru masuk di belakang, di belakang semua yang sudah menunggu. Kondisi `len(queue) > 0` diperiksa lagi setiap putaran, jadi 20 dan 30 ikut diproses setelah 4.",
        en: "A new element joins at the back, behind everything already waiting. The condition `len(queue) > 0` is checked again on every turn, so 20 and 30 are processed after 4.",
      },
      task: { type: "choice", answers: [3] },
    },
    {
      ...base,
      id: "go-queue-1-trace-head",
      prompt: {
        id: "Queue ini memakai index `head`, bukan memotong slice. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis slice seperti [1 2 3].",
        en: "This queue uses a `head` index instead of cutting the slice. Fill in the variables right after the given line has run. Write a slice like [1 2 3].",
      },
      explanation: {
        id: "`head` maju, tetapi elemen lama tetap ada di slice. Saat job 9 diproses, 4 ditambahkan di belakang, sehingga loop berjalan sekali lagi. `total` menjadi 6, 15, lalu 19.",
        en: "`head` moves forward, but old elements stay in the slice. While job 9 is processed, 4 is added at the back, so the loop runs once more. `total` becomes 6, 15 and then 19.",
      },
      task: {
        type: "trace",
        code: `package main

import "fmt"

func main() {
	queue := []int{6, 9}
	head := 0
	total := 0
	for head < len(queue) {
		job := queue[head]
		head++
		total += job
		if job > 7 {
			queue = append(queue, job-5)
		}
	}
	fmt.Println(total)
}`,
        checkpoints: [
          { line: 12, visit: 2, variables: ["head", "total", "queue"] },
          { line: 12, visit: 3, variables: ["head", "total", "queue"] },
        ],
      },
    },
    {
      ...base,
      id: "go-queue-1-round-robin",
      prompt: {
        id: "Tugas ke-i butuh `work[i]` giliran (minimal 1). Semua tugas antre sesuai index. Tugas terdepan memakai satu giliran; jika belum selesai, ia kembali ke belakang antrean. Lengkapi `finishOrder(work)` agar mengembalikan index tugas sesuai urutan selesainya. Jangan mengubah slice `work`.",
        en: "Task i needs `work[i]` turns (at least 1). All tasks queue up in index order. The task at the front uses one turn, and if it is not done it goes to the back of the queue. Complete `finishOrder(work)` so it returns the task indexes in the order they finish. Do not change the slice `work`.",
      },
      starter: `func finishOrder(work []int) []int {
	return []int{}
}`,
      solution: `func finishOrder(work []int) []int {
	left := make([]int, len(work))
	copy(left, work)
	queue := []int{}
	for i := range work {
		queue = append(queue, i)
	}
	done := []int{}
	for len(queue) > 0 {
		i := queue[0]
		queue = queue[1:]
		left[i]--
		if left[i] == 0 {
			done = append(done, i)
		} else {
			queue = append(queue, i)
		}
	}
	return done
}`,
      explanation: {
        id: "Masukkan index ke queue, lalu proses dari depan sambil mengurangi sisa gilirannya pada salinan. Tugas yang belum selesai di-enqueue lagi. Menulis `left := work` tidak menyalin elemen, sehingga slice milik pemanggil ikut berubah.",
        en: "Put the indexes in a queue, then process from the front and lower the remaining turns on a copy. Unfinished tasks are enqueued again. Writing `left := work` does not copy the elements, so the caller's slice would change too.",
      },
      task: {
        type: "code",
        tests: [
          { call: "finishOrder([]int{3, 1, 2})", expected: "[]int{1, 2, 0}" },
          { call: "finishOrder([]int{1, 1, 1})", expected: "[]int{0, 1, 2}" },
          { call: "finishOrder([]int{})", expected: "[]int{}", hidden: true },
          { call: "finishOrder([]int{4})", expected: "[]int{0}", hidden: true },
          { call: "func() []int { work := []int{2, 1}; finishOrder(work); return work }()", expected: "[]int{2, 1}", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "go-queue-1-pop-front-cost",
      prompt: {
        id: "`slices.Delete(queue, 0, 1)` membuang elemen depan dengan menggeser semua yang tersisa. `work(n)` menulis sendiri pergeseran itu. Hitung hanya pemanggilan `fmt.Println()` saat `work(n)` dipanggil sekali. Berapa jumlahnya untuk n = 6, apa rumusnya, dan bagaimana pertumbuhannya?",
        en: "`slices.Delete(queue, 0, 1)` removes the front element by moving all the remaining ones. `work(n)` spells out that moving. Count only the `fmt.Println()` calls when `work(n)` is called once. How many are there for n = 6, what is the formula, and how does it grow?",
      },
      explanation: {
        id: "Dequeue pertama menggeser n - 1 elemen, berikutnya n - 2, sampai 0. Jumlahnya n(n - 1) / 2, yaitu 15 untuk n = 6, dan tumbuh kuadratik. Itu sebabnya mengosongkan queue dengan cara ini mahal. `queue[1:]` tidak menggeser apa pun.",
        en: "The first dequeue moves n - 1 elements, the next n - 2, down to 0. The sum is n(n - 1) / 2, which is 15 for n = 6, and it grows quadratically. That is why emptying a queue this way is costly. `queue[1:]` moves nothing.",
      },
      task: {
        type: "complexity",
        code: `func work(n int) {
	queue := []int{}
	for i := range n {
		queue = append(queue, i)
	}
	for len(queue) > 0 {
		for i := 1; i < len(queue); i++ {
			fmt.Println("move")
			queue[i-1] = queue[i]
		}
		queue = queue[:len(queue)-1]
	}
}`,
        call: "work(n)",
        n: 6,
        formula: "n*(n-1)/2",
        growth: "quadratic",
      },
    },
    {
      ...base,
      id: "go-queue-1-grow-with-head",
      prompt: predict,
      explanation: {
        id: "Item yang pendek ditambah tanda tanya lalu antre lagi di belakang, sehingga x dan y selalu bergantian. Karena tidak ada yang dihapus, `len(queue)` tetap menghitung semua enam item yang pernah masuk.",
        en: "A short item gets a question mark and queues again at the back, so x and y keep taking turns. Because nothing is removed, `len(queue)` still counts all six items that ever entered.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

func main() {
	queue := []string{"x", "y"}
	head := 0
	for head < len(queue) {
		item := queue[head]
		head++
		fmt.Println(item)
		if len(item) < 3 {
			queue = append(queue, item+"?")
		}
	}
	fmt.Println(head, len(queue))
}`,
      },
    },
  ],
};
