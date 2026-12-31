import type { LevelContent } from "../types";

const base = { version: 1, level: "fast-slow-pointers-1" };
const predict = {
  id: "Tulis semua output program, satu baris per `fmt.Println()`.",
  en: "Write everything the program prints, one line per `fmt.Println()`.",
};

const node = `type Node struct {
	Value int
	Next  *Node
}
`;

const helpers = `${node}
// back is the index the last node points to, or -1 for no cycle.
func makeList(values []int, back int) *Node {
	if len(values) == 0 {
		return nil
	}
	nodes := make([]*Node, len(values))
	for i := len(values) - 1; i >= 0; i-- {
		nodes[i] = &Node{Value: values[i]}
		if i+1 < len(values) {
			nodes[i].Next = nodes[i+1]
		}
	}
	if back >= 0 {
		nodes[len(nodes)-1].Next = nodes[back]
	}
	return nodes[0]
}
`;

export const fastSlowPointers1: LevelContent = {
  lesson: {
    level: "fast-slow-pointers-1",
    sections: [
      {
        title: { id: "Dua pelari", en: "Two runners" },
        body: {
          id: "Bayangkan dua pelari di lintasan. Yang satu dua kali lebih cepat. Di lintasan lurus, pelari cepat sampai di garis akhir saat pelari lambat baru di tengah. Di lintasan melingkar, pelari cepat akhirnya menyusul pelari lambat dari belakang.\n\nTeknik fast and slow pointers memakai ide itu pada linked list. `slow` maju satu node per putaran, dan `fast` maju dua node. Keduanya hanya dua variabel bertipe `*Node`, jadi memori tambahannya O(1), berapa pun panjang list.",
          en: "Picture two runners on a track. One is twice as fast. On a straight track, the fast runner reaches the finish when the slow one is only halfway. On a circular track, the fast runner eventually catches the slow one from behind.\n\nThe fast and slow pointers technique uses that idea on a linked list. `slow` moves one node per turn, and `fast` moves two nodes. They are only two variables of type `*Node`, so the extra memory is O(1), however long the list is.",
        },
      },
      {
        title: { id: "Mencari tengah", en: "Finding the middle" },
        body: {
          id: "Sebelum `fast` melompat, pastikan `fast != nil` dan `fast.Next != nil`. Kalau tidak, `fast.Next.Next` membuat panic karena nil pointer.\n\nTrace program di bawah dengan linked list 1, 2, 3, 4. Setelah putaran pertama, `slow` di 2 dan `fast` di 3. Setelah putaran kedua, `slow` di 3 dan `fast` menjadi `nil`. Program mencetak `3`.\n\nPada panjang genap ada dua node tengah. Kondisi ini memilih yang kedua. Jika kondisinya `fast.Next != nil && fast.Next.Next != nil`, hasilnya tengah pertama, tetapi list kosong harus diperiksa sendiri.",
          en: "Before `fast` jumps, make sure `fast != nil` and `fast.Next != nil`. Otherwise `fast.Next.Next` panics on a nil pointer.\n\nTrace the program below with the linked list 1, 2, 3, 4. After the first turn, `slow` is at 2 and `fast` at 3. After the second turn, `slow` is at 3 and `fast` becomes `nil`. The program prints `3`.\n\nWith an even length there are two middle nodes. This condition picks the second one. With `fast.Next != nil && fast.Next.Next != nil` you get the first middle, but an empty list then needs its own check.",
        },
        code: `package main

import "fmt"

${node}
func main() {
	var head *Node
	for v := 4; v >= 1; v-- {
		head = &Node{Value: v, Next: head}
	}
	slow := head
	fast := head
	for fast != nil && fast.Next != nil {
		slow = slow.Next
		fast = fast.Next.Next
	}
	fmt.Println(slow.Value)
}`,
      },
      {
        title: { id: "Mendeteksi cycle", en: "Detecting a cycle" },
        body: {
          id: "Cycle terjadi jika `Next` sebuah node menunjuk kembali ke node sebelumnya. Penelusuran biasa tidak akan pernah sampai ke `nil`.\n\nDengan dua penunjuk, ada dua kemungkinan. Jika `fast` sampai ke `nil`, tidak ada cycle. Jika `slow == fast` setelah keduanya bergerak, ada cycle. Di dalam cycle, jarak antara keduanya berkurang satu setiap putaran, jadi `fast` tidak bisa melompati `slow` selamanya.\n\nDi program ini node `c` menunjuk kembali ke `b`. Loop `for` tanpa kondisi bergerak dulu, baru membandingkan. Posisi (slow, fast) menjadi (b, c), lalu (c, c). Jadi program mencetak `meet 3`.",
          en: "A cycle happens when the `Next` of a node points back to an earlier node. A normal walk never reaches `nil`.\n\nWith two pointers there are two outcomes. If `fast` reaches `nil`, there is no cycle. If `slow == fast` after both have moved, there is a cycle. Inside the cycle, the gap between them shrinks by one each turn, so `fast` cannot jump past `slow` forever.\n\nIn this program node `c` points back to `b`. The `for` loop with no condition moves first and compares afterwards. The positions (slow, fast) become (b, c) and then (c, c). So the program prints `meet 3`.",
        },
        code: `package main

import "fmt"

${node}
func main() {
	c := &Node{Value: 3}
	b := &Node{Value: 2, Next: c}
	a := &Node{Value: 1, Next: b}
	c.Next = b
	slow := a
	fast := a
	for {
		slow = slow.Next
		fast = fast.Next.Next
		if slow == fast {
			break
		}
	}
	fmt.Println("meet", slow.Value)
}`,
      },
      {
        title: { id: "Kesalahan dan ringkasan", en: "Mistakes and summary" },
        body: {
          id: "Kesalahan umum: membandingkan `Value` padahal yang harus dibandingkan adalah node, membandingkan sebelum bergerak sehingga langsung dianggap bertemu di `head`, dan lupa memeriksa `fast.Next`. Untuk dua pointer, `==` bertanya apakah keduanya menunjuk node yang sama. Itu yang kita mau di sini.\n\nPerhatikan bahwa titik temu belum tentu awal cycle. Ia hanya pasti berada di dalam cycle. Untuk menghitung panjang cycle, berjalanlah dari titik temu sampai kembali ke sana.\n\nRingkasnya: satu langkah dan dua langkah. Untuk tengah, berhenti saat `fast` tidak bisa melompat. Untuk cycle, berhenti saat bertemu atau saat mencapai `nil`. Waktunya O(n).",
          en: "Common mistakes: comparing `Value` when you must compare nodes, comparing before moving so they seem to meet at `head`, and forgetting to check `fast.Next`. For two pointers, `==` asks whether both point to the same node. That is what we want here.\n\nNote that the meeting point is not always the start of the cycle. It is only sure to be inside the cycle. To count the cycle length, walk from the meeting point until you return to it.\n\nIn short: one step and two steps. For the middle, stop when `fast` cannot jump. For a cycle, stop when they meet or when you reach `nil`. The time is O(n).",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "go-fast-slow-pointers-1-middle",
      prompt: predict,
      explanation: {
        id: "Linked list-nya 20, 30, 40, 50, 60. `slow` maju satu node dan `fast` maju dua node. Setelah putaran pertama `slow` di 30 dan `fast` di 40. Setelah putaran kedua `slow` di 40 dan `fast` di 60, lalu loop berhenti karena `fast.Next` bernilai `nil`.",
        en: "The linked list is 20, 30, 40, 50, 60. `slow` moves one node and `fast` moves two. After the first turn `slow` is at 30 and `fast` at 40. After the second turn `slow` is at 40 and `fast` at 60, and the loop stops because `fast.Next` is `nil`.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

${node}
func main() {
	var head *Node
	for v := 60; v >= 20; v -= 10 {
		head = &Node{Value: v, Next: head}
	}
	slow := head
	fast := head
	for fast != nil && fast.Next != nil {
		slow = slow.Next
		fast = fast.Next.Next
		fmt.Println(slow.Value, fast.Value)
	}
}`,
      },
    },
    {
      ...base,
      id: "go-fast-slow-pointers-1-meet",
      prompt: {
        id: "`nextPos[i]` adalah posisi setelah posisi `i`. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "`nextPos[i]` is the position that follows position `i`. Fill in the variables right after the given line has run.",
      },
      explanation: {
        id: "Jalurnya 0, 1, 2, 3, 4, 5, lalu kembali ke 2. Pasangan (slow, fast) menjadi (1, 2), (2, 4), (3, 2), lalu (4, 4). Keduanya bertemu di dalam cycle, tetapi bukan di awal cycle.",
        en: "The path is 0, 1, 2, 3, 4, 5 and then back to 2. The pair (slow, fast) becomes (1, 2), (2, 4), (3, 2) and then (4, 4). They meet inside the cycle, but not at its start.",
      },
      task: {
        type: "trace",
        code: `package main

import "fmt"

func main() {
	nextPos := []int{1, 2, 3, 4, 5, 2}
	slow := 0
	fast := 0
	for {
		slow = nextPos[slow]
		fast = nextPos[nextPos[fast]]
		if slow == fast {
			break
		}
	}
	fmt.Println(slow)
}`,
        checkpoints: [
          { line: 11, visit: 1, variables: ["slow", "fast"] },
          { line: 11, visit: 3, variables: ["slow", "fast"] },
          { line: 11, visit: 4, variables: ["slow", "fast"] },
        ],
      },
    },
    {
      ...base,
      id: "go-fast-slow-pointers-1-has-cycle",
      prompt: {
        id: "Lengkapi `hasCycle(head *Node) bool` agar mengembalikan `true` jika mengikuti `Next` dari `head` akhirnya kembali ke node yang sudah dikunjungi, dan `false` jika sampai ke `nil`. List boleh kosong dan `Value` boleh sama. Latih teknik fast dan slow. `makeList` hanya untuk tes.",
        en: "Complete `hasCycle(head *Node) bool` so it returns `true` when following `Next` from `head` eventually returns to a node already visited, and `false` when it reaches `nil`. The list may be empty and values may repeat. Practice the fast and slow technique. `makeList` is only for the tests.",
      },
      starter: `${helpers}
func hasCycle(head *Node) bool {
	return false
}`,
      solution: `${helpers}
func hasCycle(head *Node) bool {
	slow := head
	fast := head
	for fast != nil && fast.Next != nil {
		slow = slow.Next
		fast = fast.Next.Next
		if slow == fast {
			return true
		}
	}
	return false
}`,
      explanation: {
        id: "Tanpa cycle, `fast` sampai ke `nil`. Dengan cycle, `fast` mendekati `slow` satu node per putaran sehingga keduanya pasti bertemu. Bandingkan node dengan `==`, bukan `Value`, dan bandingkan setelah keduanya bergerak.",
        en: "Without a cycle, `fast` reaches `nil`. With a cycle, `fast` closes in on `slow` by one node per turn, so they must meet. Compare nodes with `==`, not values, and compare after both have moved.",
      },
      task: {
        type: "code",
        tests: [
          { call: "hasCycle(makeList([]int{1, 2, 3}, 0))", expected: "true" },
          { call: "hasCycle(makeList([]int{1, 2, 3}, -1))", expected: "false" },
          { call: "hasCycle(nil)", expected: "false", hidden: true },
          { call: "hasCycle(makeList([]int{7}, 0))", expected: "true", hidden: true },
          { call: "hasCycle(makeList([]int{5, 5, 5, 5}, -1))", expected: "false", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "go-fast-slow-pointers-1-even-middle",
      prompt: {
        id: "Linked list berisi 2, 4, 6, 8, 10, 12 berurutan tanpa cycle. `slow` dan `fast` mulai di `head`. Apa `slow.Value` setelah loop kedua di `main` selesai?",
        en: "The linked list holds 2, 4, 6, 8, 10, 12 in order, with no cycle. `slow` and `fast` start at `head`. What is `slow.Value` after the second loop in `main` ends?",
      },
      code: `package main

${node}
func main() {
	var head *Node
	for v := 12; v >= 2; v -= 2 {
		head = &Node{Value: v, Next: head}
	}
	slow := head
	fast := head
	for fast.Next != nil && fast.Next.Next != nil {
		slow = slow.Next
		fast = fast.Next.Next
	}
	_ = slow
}`,
      choices: [
        {
          prompt: { id: "`slow.Value`", en: "`slow.Value`" },
          options: [
            { id: "4", en: "4" },
            { id: "6", en: "6" },
            { id: "8", en: "8" },
            { id: "10", en: "10" },
          ],
        },
      ],
      explanation: {
        id: "`fast` berpindah dari 2 ke 6 lalu 10. Di node 10, `fast.Next.Next` bernilai `nil` sehingga loop berhenti dengan `slow` di 6, yaitu tengah pertama. Kondisi `fast != nil && fast.Next != nil` akan memberi tengah kedua, yaitu 8.",
        en: "`fast` goes from 2 to 6 and then 10. At node 10, `fast.Next.Next` is `nil`, so the loop stops with `slow` at 6, the first middle. The condition `fast != nil && fast.Next != nil` would give the second middle, 8.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "go-fast-slow-pointers-1-gap",
      prompt: predict,
      explanation: {
        id: "Linked list-nya 7, 2, 9, 4, 6, 1. Sebelum loop terakhir, `lead` sudah 2 langkah di depan, di 9. Lalu keduanya maju satu langkah sampai `lead` menjadi `nil`. `trail` berhenti 2 node dari ujung, yaitu di 6.",
        en: "The linked list is 7, 2, 9, 4, 6, 1. Before the last loop, `lead` is 2 steps ahead, at 9. Then both move one step until `lead` is `nil`. `trail` stops 2 nodes from the end, at 6.",
      },
      task: {
        type: "output",
        code: `package main

import "fmt"

${node}
func main() {
	var head *Node
	for _, v := range []int{1, 6, 4, 9, 2, 7} {
		head = &Node{Value: v, Next: head}
	}
	lead := head
	trail := head
	for range 2 {
		lead = lead.Next
	}
	fmt.Println(lead.Value)
	for lead != nil {
		lead = lead.Next
		trail = trail.Next
	}
	fmt.Println(trail.Value)
}`,
      },
    },
    {
      ...base,
      id: "go-fast-slow-pointers-1-cycle-length",
      prompt: {
        id: "Lengkapi `cycleLength(head *Node) int` agar mengembalikan banyaknya node di dalam cycle, atau 0 jika tidak ada cycle. `Value` boleh sama. List bisa berisi 5000 node, jadi waktunya harus O(n). `makeList` hanya untuk tes.",
        en: "Complete `cycleLength(head *Node) int` so it returns the number of nodes inside the cycle, or 0 when there is no cycle. Values may repeat. The list can hold 5000 nodes, so the time must be O(n). `makeList` is only for the tests.",
      },
      starter: `${helpers}
func cycleLength(head *Node) int {
	return 0
}`,
      solution: `${helpers}
func cycleLength(head *Node) int {
	slow := head
	fast := head
	for fast != nil && fast.Next != nil {
		slow = slow.Next
		fast = fast.Next.Next
		if slow == fast {
			length := 1
			for node := slow.Next; node != slow; node = node.Next {
				length++
			}
			return length
		}
	}
	return 0
}`,
      explanation: {
        id: "Setelah `slow` dan `fast` bertemu, node itu pasti berada di cycle. Berjalan dari sana sampai kembali lagi memberi panjangnya. Menyimpan node di slice lalu mencarinya dengan `slices.Contains` butuh O(n²) dan terlalu lambat.",
        en: "Once `slow` and `fast` meet, that node is inside the cycle. Walking from there until you return gives the length. Keeping nodes in a slice and searching it with `slices.Contains` takes O(n²) and is too slow.",
      },
      task: {
        type: "code",
        tests: [
          { call: "cycleLength(makeList([]int{1, 2, 3, 4, 5}, 2))", expected: "3" },
          { call: "cycleLength(makeList([]int{1, 2, 3}, -1))", expected: "0" },
          { call: "cycleLength(nil)", expected: "0", hidden: true },
          { call: "cycleLength(makeList([]int{9}, 0))", expected: "1", hidden: true },
          { call: "cycleLength(makeList([]int{2, 2, 2, 2}, 0))", expected: "4", hidden: true },
          { call: "cycleLength(makeList(make([]int, 5000), 10))", expected: "4990", hidden: true },
        ],
      },
    },
  ],
};
