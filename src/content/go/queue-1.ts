import type { LevelContent } from "../types";
import { varying } from "../vary";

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
    {
      ...base,
      id: "go-queue-1-queue-vs-stack",
      prompt: predict,
      ...varying(
        [2, 4, 8, 10],
        (int) => [int(1, 3), int(4, 6), int(7, 9), int(10, 12)],
        ([a, b, c, d]) => ({
          explanation: {
            id: `Queue diambil dari depan, stack dari belakang. Baris output pertama adalah ${a} dan ${c}. Setelah ${d} masuk ke keduanya, queue memberi yang tertua berikutnya, ${b}, sedangkan stack memberi yang terbaru, ${d}.`,
            en: `The queue is taken from the front, the stack from the back. The first output line is ${a} and ${c}. After ${d} goes into both, the queue gives the next oldest, ${b}, while the stack gives the newest, ${d}.`,
          },
          task: {
            type: "output",
            code: `package main

import "fmt"

func main() {
	queue := []int{${a}, ${b}, ${c}}
	stack := []int{${a}, ${b}, ${c}}
	fmt.Println(queue[0], stack[len(stack)-1])
	queue = queue[1:]
	stack = stack[:len(stack)-1]
	queue = append(queue, ${d})
	stack = append(stack, ${d})
	fmt.Println(queue[0], stack[len(stack)-1])
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-queue-1-serve-events",
      prompt: {
        id: "0 berarti layani satu orang, angka lain berarti orang dengan nomor itu datang. Tulis semua output program, satu baris per fmt.Println().",
        en: "0 means serve one person, any other number means the person with that number arrives. Write everything the program prints, one line per fmt.Println().",
      },
      ...varying(
        [2, 5, 7],
        (int) => [int(1, 3), int(4, 6), int(7, 9)],
        ([a, b, c]) => ({
          explanation: {
            id: `${a} datang lalu dilayani. Permintaan layani berikutnya menemukan queue kosong, jadi tercetak idle, dan permintaan itu tidak disimpan. ${b} dan ${c} datang, lalu ${b} dilayani karena datang lebih dulu. Satu orang masih menunggu.`,
            en: `${a} arrives and is served. The next serve request finds the queue empty, so idle is printed and that request is not kept. ${b} and ${c} arrive, then ${b} is served because it came first. One person is still waiting.`,
          },
          task: {
            type: "output",
            code: `package main

import "fmt"

func main() {
	queue := []int{}
	for _, event := range []int{${a}, 0, 0, ${b}, ${c}, 0} {
		if event != 0 {
			queue = append(queue, event)
		} else if len(queue) > 0 {
			fmt.Println("serve", queue[0])
			queue = queue[1:]
		} else {
			fmt.Println("idle")
		}
	}
	fmt.Println("waiting", len(queue))
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-queue-1-rounds",
      prompt: {
        id: "`for range size` mengulang isinya sebanyak `size` kali tanpa variabel loop. Tulis semua output program, satu baris per fmt.Println().",
        en: "`for range size` repeats its body `size` times without a loop variable. Write everything the program prints, one line per fmt.Println().",
      },
      ...varying(
        [3, 1, 4],
        (int) => [int(3, 5), int(1, 2), int(2, 5)],
        ([a, b, c]) => ({
          explanation: {
            id: `\`size\` dibaca sebelum loop dalam, jadi satu putaran hanya memproses item yang sudah antre saat putaran dimulai. Item yang ditambahkan menunggu putaran berikutnya. Item bernilai x ikut dalam x putaran, sehingga ada ${Math.max(a, b, c)} putaran.`,
            en: `\`size\` is read before the inner loop, so one round handles only the items already waiting when it starts. Added items wait for the next round. An item with value x takes part in x rounds, so there are ${Math.max(a, b, c)} rounds.`,
          },
          task: {
            type: "output",
            code: `package main

import "fmt"

func main() {
	queue := []int{${a}, ${b}, ${c}}
	round := 0
	for len(queue) > 0 {
		round++
		size := len(queue)
		for range size {
			x := queue[0]
			queue = queue[1:]
			if x > 1 {
				queue = append(queue, x-1)
			}
		}
		fmt.Println(round, size)
	}
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-queue-1-trace-merge",
      prompt: {
        id: "Dua queue yang terurut digabung dengan selalu mengambil elemen depan yang lebih kecil. `i` dan `j` adalah index head. Isi nilainya setelah baris yang diminta selesai dijalankan.",
        en: "Two sorted queues are merged by always taking the smaller front element. `i` and `j` are head indexes. Fill them in right after the given line has run.",
      },
      ...varying(
        [2, 6, 7, 12],
        (int) => [int(1, 3), int(4, 6), int(7, 9), int(10, 12)],
        ([a, b, c, d]) => ({
          explanation: {
            id: `Setiap putaran hanya satu head yang maju. Urutan yang diambil ${a} (kiri), ${b} (kanan), lalu ${c} (kiri). Queue kiri habis sehingga loop berhenti, dan ${d} belum dipindahkan ke \`out\`.`,
            en: `Only one head moves on each turn. The values are taken in the order ${a} (left), ${b} (right), then ${c} (left). The left queue is empty, so the loop stops and ${d} has not been moved to \`out\`.`,
          },
          task: {
            type: "trace",
            code: `package main

import "fmt"

func main() {
	left := []int{${a}, ${c}}
	right := []int{${b}, ${d}}
	out := []int{}
	i := 0
	j := 0
	for i < len(left) && j < len(right) {
		if left[i] < right[j] {
			out = append(out, left[i])
			i++
		} else {
			out = append(out, right[j])
			j++
		}
		last := out[len(out)-1]
		fmt.Println(last)
	}
}`,
            checkpoints: [
              { line: 19, visit: 1, variables: ["i", "j", "last"] },
              { line: 19, visit: 2, variables: ["i", "j", "last"] },
              { line: 19, visit: 3, variables: ["i", "j", "last"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-queue-1-trace-pass-turn",
      prompt: {
        id: "Giliran dioper dua kali (yang depan pindah ke belakang), lalu yang berada di depan keluar. `for range 2` mengulang isinya dua kali tanpa variabel loop. Isi nilai variabel setelah baris yang diminta selesai dijalankan. Tulis slice seperti `[1 2 3]`.",
        en: "The turn is passed twice (the front one moves to the back), then whoever is in front leaves. `for range 2` repeats its body twice without a loop variable. Fill in the variables right after the given line has run. Write a slice like `[1 2 3]`.",
      },
      ...varying(
        [2, 4, 9, 11],
        (int) => [int(1, 3), int(4, 6), int(7, 9), int(10, 12)],
        ([a, b, c, d]) => ({
          explanation: {
            id: `Dua kali oper membuat urutan menjadi ${c}, ${d}, ${a}, ${b}, lalu ${c} keluar. Putaran kedua mulai dari ${d}, bukan dari ${a}: urutannya ${b}, ${d}, ${a}, dan ${b} keluar. Putaran ketiga mengeluarkan ${d}.`,
            en: `Passing twice gives the order ${c}, ${d}, ${a}, ${b}, then ${c} leaves. The second round starts from ${d}, not from ${a}: the order becomes ${b}, ${d}, ${a}, and ${b} leaves. The third round removes ${d}.`,
          },
          task: {
            type: "trace",
            code: `package main

import "fmt"

func main() {
	queue := []int{${a}, ${b}, ${c}, ${d}}
	for len(queue) > 1 {
		for range 2 {
			front := queue[0]
			queue = append(queue[1:], front)
		}
		out := queue[0]
		queue = queue[1:]
		fmt.Println("out", out)
	}
}`,
            checkpoints: [
              { line: 14, visit: 1, variables: ["out", "queue"] },
              { line: 14, visit: 2, variables: ["out", "queue"] },
              { line: 14, visit: 3, variables: ["out", "queue"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-queue-1-head-counts",
      prompt: {
        id: "Queue ini memakai index `head`. Tentukan tiga nilai setelah program selesai.",
        en: "This queue uses a `head` index. Work out three values after the program ends.",
      },
      code: `package main

import "fmt"

func main() {
	queue := []int{5, 10}
	head := 0
	head++
	queue = append(queue, 15)
	head++
	queue = append(queue, 20)
	fmt.Println(queue[head], len(queue), len(queue)-head)
}`,
      choices: [
        {
          prompt: { id: "`queue[head]`", en: "`queue[head]`" },
          options: [
            { id: "5", en: "5" },
            { id: "10", en: "10" },
            { id: "15", en: "15" },
            { id: "20", en: "20" },
          ],
        },
        {
          prompt: { id: "`len(queue)`", en: "`len(queue)`" },
          options: [
            { id: "4", en: "4" },
            { id: "3", en: "3" },
            { id: "2", en: "2" },
          ],
        },
        {
          prompt: { id: "Banyaknya elemen yang masih menunggu", en: "Number of elements still waiting" },
          options: [
            { id: "4", en: "4" },
            { id: "3", en: "3" },
            { id: "2", en: "2" },
          ],
        },
      ],
      explanation: {
        id: "Dua kali `head++` melewati 5 dan 10, jadi elemen depan adalah 15. Slice tidak pernah dipotong, sehingga `len` bernilai 4. Yang menunggu adalah `len(queue) - head`, yaitu 2.",
        en: "Two `head++` steps pass 5 and 10, so the front element is 15. The slice is never cut, so `len` is 4. The number waiting is `len(queue) - head`, which is 2.",
      },
      task: { type: "choice", answers: [2, 0, 2] },
    },
    {
      ...base,
      id: "go-queue-1-two-stacks",
      prompt: {
        id: "Program ini membuat queue dari dua stack. `take` juga mengembalikan kedua slice. Apa yang dicetak?",
        en: "This program builds a queue from two stacks. `take` also returns both slices. What does it print?",
      },
      code: `package main

import "fmt"

func take(inbox, outbox []int) (int, []int, []int) {
	if len(outbox) == 0 {
		for len(inbox) > 0 {
			outbox = append(outbox, inbox[len(inbox)-1])
			inbox = inbox[:len(inbox)-1]
		}
	}
	last := len(outbox) - 1
	return outbox[last], inbox, outbox[:last]
}

func main() {
	x, inbox, outbox := take([]int{1, 2}, []int{})
	fmt.Println(x)
	inbox = append(inbox, 3)
	x, inbox, outbox = take(inbox, outbox)
	fmt.Println(x)
}`,
      choices: [
        {
          prompt: { id: "Output, satu nilai per baris", en: "Output, one value per line" },
          options: [
            { id: "2, 1", en: "2, 1" },
            { id: "1, 3", en: "1, 3" },
            { id: "1, 2", en: "1, 2" },
            { id: "2, 3", en: "2, 3" },
          ],
        },
      ],
      explanation: {
        id: "Memindahkan `inbox` ke `outbox` membalik urutan, sehingga 1 ada di puncak. 3 masuk ke `inbox` dan harus menunggu, karena `outbox` masih berisi 2. Jadi urutannya 1, lalu 2: tetap first in, first out.",
        en: "Moving `inbox` into `outbox` reverses the order, so 1 is on top. 3 goes into `inbox` and has to wait, because `outbox` still holds 2. So the order is 1 and then 2: still first in, first out.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "go-queue-1-recent-counts",
      prompt: {
        id: "`times` berisi waktu permintaan yang terurut naik (boleh sama). Lengkapi `recentCounts(times, window)`: untuk setiap waktu `t`, hitung berapa permintaan sampai saat itu (termasuk dirinya) yang waktunya minimal `t - window`. Kembalikan semua hitungan sebagai slice. `window` minimal 0, dan `times` boleh kosong.",
        en: "`times` holds request times in ascending order (repeats allowed). Complete `recentCounts(times, window)`: for every time `t`, count the requests so far (including itself) whose time is at least `t - window`. Return all counts as a slice. `window` is at least 0, and `times` may be empty.",
      },
      starter: `func recentCounts(times []int, window int) []int {
	return []int{}
}`,
      solution: `func recentCounts(times []int, window int) []int {
	queue := []int{}
	counts := []int{}
	for _, t := range times {
		queue = append(queue, t)
		for queue[0] < t-window {
			queue = queue[1:]
		}
		counts = append(counts, len(queue))
	}
	return counts
}`,
      explanation: {
        id: "Waktu yang datang lebih dulu juga kedaluwarsa lebih dulu, jadi cukup buang dari depan queue selama terlalu lama. Panjang yang tersisa adalah jawabannya. Waktu tepat `t - window` masih dihitung.",
        en: "Times that arrive first also expire first, so it is enough to drop from the front while they are too old. The length that remains is the answer. A time of exactly `t - window` still counts.",
      },
      task: {
        type: "code",
        tests: [
          { call: "recentCounts([]int{1, 2, 5, 6}, 3)", expected: "[]int{1, 2, 2, 2}" },
          { call: "recentCounts([]int{10, 20, 30}, 5)", expected: "[]int{1, 1, 1}" },
          { call: "recentCounts([]int{}, 3)", expected: "[]int{}", hidden: true },
          { call: "recentCounts([]int{4, 4, 4}, 0)", expected: "[]int{1, 2, 3}", hidden: true },
          { call: "recentCounts([]int{1, 4}, 3)", expected: "[]int{1, 2}", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "go-queue-1-halving-bug",
      prompt: {
        id: "`processOrder(jobs)` memproses angka positif sebagai queue. Setiap angka yang diproses dicatat. Jika lebih dari 1, setengahnya (dibulatkan ke bawah) antre lagi di belakang. Function mengembalikan catatan itu, dan `jobs` kosong menghasilkan slice kosong. Kode ini salah. Temukan dan perbaiki.",
        en: "`processOrder(jobs)` handles positive numbers as a queue. Every number handled is recorded. If it is greater than 1, half of it (rounded down) queues again at the back. The function returns that record, and empty `jobs` give an empty slice. This code is wrong. Find the bug and fix it.",
      },
      starter: `func processOrder(jobs []int) []int {
	queue := make([]int, len(jobs))
	copy(queue, jobs)
	done := []int{}
	for i := 0; i < len(queue); i++ {
		job := queue[0]
		queue = queue[1:]
		done = append(done, job)
		if job > 1 {
			queue = append(queue, job/2)
		}
	}
	return done
}`,
      solution: `func processOrder(jobs []int) []int {
	queue := make([]int, len(jobs))
	copy(queue, jobs)
	done := []int{}
	for len(queue) > 0 {
		job := queue[0]
		queue = queue[1:]
		done = append(done, job)
		if job > 1 {
			queue = append(queue, job/2)
		}
	}
	return done
}`,
      explanation: {
        id: "`i` naik sementara `queue[1:]` memendekkan queue, jadi loop berhenti saat masih ada yang menunggu. Untuk mengosongkan queue, pakai kondisi `len(queue) > 0`.",
        en: "`i` goes up while `queue[1:]` makes the queue shorter, so the loop stops while items are still waiting. To empty a queue, use the condition `len(queue) > 0`.",
      },
      task: {
        type: "code",
        tests: [
          { call: "processOrder([]int{4, 1})", expected: "[]int{4, 1, 2, 1}" },
          { call: "processOrder([]int{1, 1, 1})", expected: "[]int{1, 1, 1}" },
          { call: "processOrder([]int{})", expected: "[]int{}", hidden: true },
          { call: "processOrder([]int{5})", expected: "[]int{5, 2, 1}", hidden: true },
          { call: "processOrder([]int{2, 3})", expected: "[]int{2, 3, 1, 1}", hidden: true },
        ],
      },
    },
  ],
};
