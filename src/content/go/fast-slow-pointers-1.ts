import type { LevelContent } from "../types";
import { varying } from "../vary";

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
    {
      ...base,
      id: "go-fast-slow-pointers-1-fast-end",
      prompt: predict,
      ...varying(
        [7, 3, 7],
        (int) => [int(1, 9), int(2, 9), int(0, 1) * 2 + 5],
        ([start, step, n]) => {
          const values = Array.from({ length: n + 1 }, (_, i) => start + i * step);
          const half = (n - 1) / 2;
          return {
            explanation: {
              id: `Pada list dengan panjang ganjil (${n} node), \`fast\` berhenti di node terakhir, ${values[n - 1]}, dan \`slow\` tepat di tengah, ${values[half]}. Pada panjang genap (${n + 1} node), \`fast\` melompat keluar list menjadi \`nil\`, dan \`slow\` berada di tengah kedua, ${values[half + 1]}.`,
              en: `With an odd length (${n} nodes), \`fast\` stops on the last node, ${values[n - 1]}, and \`slow\` is exactly in the middle, ${values[half]}. With an even length (${n + 1} nodes), \`fast\` jumps off the list and becomes \`nil\`, and \`slow\` is on the second middle, ${values[half + 1]}.`,
            },
            task: {
              type: "output",
              code: `package main

import "fmt"

${node}
func show(values []int) {
	var head *Node
	for i := len(values) - 1; i >= 0; i-- {
		head = &Node{Value: values[i], Next: head}
	}
	slow := head
	fast := head
	for fast != nil && fast.Next != nil {
		slow = slow.Next
		fast = fast.Next.Next
	}
	if fast == nil {
		fmt.Println(slow.Value, "nil")
	} else {
		fmt.Println(slow.Value, fast.Value)
	}
}

func main() {
	show([]int{${values.slice(0, n).join(", ")}})
	show([]int{${values.join(", ")}})
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "go-fast-slow-pointers-1-delete-middle",
      prompt: predict,
      ...varying(
        [6, 4],
        (int) => [int(1, 9), int(1, 9)],
        ([s, d]) => {
          const values = [3, 0, 5, 1, 4, 2].map((k) => s + k * d);
          return {
            explanation: {
              id: `\`prev\` selalu berada satu node di belakang \`slow\`. Loop berhenti dengan \`slow\` di node keempat, ${values[3]}, yaitu tengah kedua dari 6 node. \`prev.Next = slow.Next\` melewati node itu, jadi ${values[3]} tidak dicetak.`,
              en: `\`prev\` always stays one node behind \`slow\`. The loop stops with \`slow\` on the fourth node, ${values[3]}, the second middle of 6 nodes. \`prev.Next = slow.Next\` skips that node, so ${values[3]} is not printed.`,
            },
            task: {
              type: "output",
              code: `package main

import "fmt"

${node}
func main() {
	values := []int{${values.join(", ")}}
	var head *Node
	for i := len(values) - 1; i >= 0; i-- {
		head = &Node{Value: values[i], Next: head}
	}
	var prev *Node
	slow := head
	fast := head
	for fast != nil && fast.Next != nil {
		prev = slow
		slow = slow.Next
		fast = fast.Next.Next
	}
	prev.Next = slow.Next
	for current := head; current != nil; current = current.Next {
		fmt.Println(current.Value)
	}
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "go-fast-slow-pointers-1-three-steps",
      prompt: predict,
      ...varying(
        [2, 5, 8],
        (int) => [int(1, 9), int(2, 5), int(7, 12)],
        ([start, step, n]) => {
          const values = Array.from({ length: n }, (_, i) => start + i * step);
          const turns = Math.floor(n / 3);
          return {
            explanation: {
              id: `Di sini \`fast\` maju tiga node setiap \`slow\` maju satu, jadi \`slow\` berhenti di sekitar sepertiga list, bukan di tengah. Loop berjalan ${turns} kali, dan \`slow\` berada di index ${turns}, yaitu ${values[turns]}.`,
              en: `Here \`fast\` moves three nodes each time \`slow\` moves one, so \`slow\` stops about a third of the way, not in the middle. The loop runs ${turns} times, and \`slow\` is at index ${turns}, which holds ${values[turns]}.`,
            },
            task: {
              type: "output",
              code: `package main

import "fmt"

${node}
func main() {
	values := []int{${values.join(", ")}}
	var head *Node
	for i := len(values) - 1; i >= 0; i-- {
		head = &Node{Value: values[i], Next: head}
	}
	slow := head
	fast := head
	for fast != nil && fast.Next != nil && fast.Next.Next != nil {
		slow = slow.Next
		fast = fast.Next.Next.Next
	}
	fmt.Println(slow.Value)
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "go-fast-slow-pointers-1-cycle-start",
      prompt: {
        id: "`nextPos[i]` adalah posisi setelah posisi `i`. Setelah `slow` dan `fast` bertemu, penunjuk `a` mulai dari 0 dan `b` dari titik temu, lalu keduanya maju SATU langkah sampai bertemu. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "`nextPos[i]` is the position that follows position `i`. After `slow` and `fast` meet, pointer `a` starts at 0 and `b` at the meeting point, then both move ONE step until they meet. Fill in the variables right after the given line has run.",
      },
      ...varying(
        [3, 4],
        (int) => [int(3, 6), int(1, 6)],
        ([tail, extra]) => {
          const size = tail + extra;
          const next = Array.from({ length: tail + size }, (_, i) => (i + 1 < tail + size ? i + 1 : tail));
          const code = `package main

import "fmt"

func main() {
	nextPos := []int{${next.join(", ")}}
	slow := 0
	fast := 0
	for {
		slow = nextPos[slow]
		fast = nextPos[nextPos[fast]]
		if slow == fast {
			break
		}
	}
	a := 0
	b := slow
	for a != b {
		a = nextPos[a]
		b = nextPos[b]
	}
	fmt.Println(a)
}`;
          const line = code.split("\n").indexOf("		b = nextPos[b]") + 1;
          return {
            explanation: {
              id: `\`slow\` dan \`fast\` bertemu di posisi ${size}, masih di tengah cycle. Dari sana, \`b\` dan \`a\` yang sama-sama maju satu langkah bertemu di posisi ${tail}, yaitu awal cycle. Ini berlaku untuk bentuk list apa pun yang punya cycle.`,
              en: `\`slow\` and \`fast\` meet at position ${size}, somewhere inside the cycle. From there, \`b\` and \`a\`, both moving one step, meet at position ${tail}, the start of the cycle. This works for any list shape that has a cycle.`,
            },
            task: {
              type: "trace",
              code,
              checkpoints: [
                { line, visit: 1, variables: ["a", "b"] },
                { line, visit: 2, variables: ["a", "b"] },
                { line, visit: 3, variables: ["a", "b"] },
              ],
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "go-fast-slow-pointers-1-first-half-sum",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "Fill in the variables right after the given line has run.",
      },
      ...varying(
        [8, 5, 1, 3, 9, 2, 6],
        (int) => Array.from({ length: 7 }, () => int(1, 9)),
        (values) => {
          const code = `package main

import "fmt"

${node}
func main() {
	values := []int{${values.join(", ")}}
	var head *Node
	for i := len(values) - 1; i >= 0; i-- {
		head = &Node{Value: values[i], Next: head}
	}
	slow := head
	fast := head
	sum := 0
	for fast != nil && fast.Next != nil {
		v := slow.Value
		sum += v
		slow = slow.Next
		fast = fast.Next.Next
	}
	fmt.Println(sum)
}`;
          const line = code.split("\n").indexOf("		sum += v") + 1;
          return {
            explanation: {
              id: `\`slow\` dibaca sebelum maju, jadi \`sum\` mengumpulkan node di depan tengah. Loop berjalan 3 kali untuk 7 node, sehingga hasil akhirnya ${values[0] + values[1] + values[2]}. Node tengah, ${values[3]}, tidak ikut dijumlahkan.`,
              en: `\`slow\` is read before it moves, so \`sum\` collects the nodes before the middle. The loop runs 3 times for 7 nodes, so the final result is ${values[0] + values[1] + values[2]}. The middle node, ${values[3]}, is not added.`,
            },
            task: {
              type: "trace",
              code,
              checkpoints: [
                { line, visit: 1, variables: ["v", "sum"] },
                { line, visit: 2, variables: ["v", "sum"] },
                { line, visit: 3, variables: ["v", "sum"] },
              ],
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "go-fast-slow-pointers-1-two-bugs",
      prompt: {
        id: "Dua function deteksi cycle di bawah ini salah. `slow` dan `fast` mulai di `head`.",
        en: "Both cycle detection functions below are wrong. `slow` and `fast` start at `head`.",
      },
      code: `package main

${node}
func checkA(head *Node) bool {
	slow := head
	fast := head
	for fast != nil && fast.Next != nil {
		slow = slow.Next
		fast = fast.Next.Next
		if fast != nil && slow.Value == fast.Value {
			return true
		}
	}
	return false
}

func checkB(head *Node) bool {
	slow := head
	fast := head
	for fast != nil && fast.Next != nil {
		if slow == fast {
			return true
		}
		slow = slow.Next
		fast = fast.Next.Next
	}
	return false
}

func main() {}`,
      choices: [
        {
          prompt: { id: "Hasil `checkA` untuk list 2, 6, 2, 6, 2 tanpa cycle", en: "Result of `checkA` for the list 2, 6, 2, 6, 2 with no cycle" },
          options: [
            { id: "`false`", en: "`false`" },
            { id: "`true`", en: "`true`" },
            { id: "Loop tidak pernah berhenti", en: "The loop never ends" },
          ],
        },
        {
          prompt: { id: "List mana yang membuat `checkB` mengembalikan `true`?", en: "For which lists does `checkB` return `true`?" },
          options: [
            { id: "Hanya list yang punya cycle", en: "Only lists with a cycle" },
            { id: "Hanya list dengan panjang genap", en: "Only lists of even length" },
            { id: "Tidak ada list", en: "No list" },
            { id: "Semua list dengan minimal 2 node", en: "Every list with at least 2 nodes" },
          ],
        },
      ],
      explanation: {
        id: "`checkA` membandingkan `Value`, jadi dua node berbeda yang sama-sama berisi 2 dianggap bertemu pada putaran kedua. `checkB` membandingkan sebelum bergerak, padahal keduanya mulai di node yang sama, jadi langsung `true` begitu loop dimasuki.",
        en: "`checkA` compares `Value`, so two different nodes that both hold 2 count as a meeting in the second turn. `checkB` compares before moving, but both start on the same node, so it returns `true` as soon as the loop is entered.",
      },
      task: { type: "choice", answers: [1, 3] },
    },
    {
      ...base,
      id: "go-fast-slow-pointers-1-turns",
      prompt: {
        id: "`slow` maju 1 node dan `fast` maju 2 node per putaran.",
        en: "`slow` moves 1 node and `fast` moves 2 nodes per turn.",
      },
      choices: [
        {
          prompt: { id: "Keduanya sudah di dalam cycle berisi 12 node. Dengan mengikuti `Next`, `fast` perlu 5 langkah untuk sampai ke node `slow`. Berapa putaran lagi sampai bertemu?", en: "Both are inside a cycle of 12 nodes. Following `Next`, `fast` is 5 steps behind the node of `slow`. How many more turns until they meet?" },
          options: [
            { id: "3", en: "3" },
            { id: "7", en: "7" },
            { id: "5", en: "5" },
            { id: "12", en: "12" },
          ],
        },
        {
          prompt: { id: "List tanpa cycle berisi 15 node. Berapa kali loop pencari tengah berjalan?", en: "A list with no cycle has 15 nodes. How many times does the middle finding loop run?" },
          options: [
            { id: "8", en: "8" },
            { id: "14", en: "14" },
            { id: "15", en: "15" },
            { id: "7", en: "7" },
          ],
        },
      ],
      explanation: {
        id: "Setiap putaran, `fast` mendekat tepat 1 langkah (maju 2, sementara `slow` maju 1), jadi jarak 5 habis dalam 5 putaran. Pada 15 node, `fast` berada di index 0, 2, 4, 6, 8, 10, 12, 14, yaitu 7 kali melompat.",
        en: "Each turn `fast` gains exactly 1 step (it moves 2 while `slow` moves 1), so a gap of 5 is gone in 5 turns. With 15 nodes, `fast` is at index 0, 2, 4, 6, 8, 10, 12, 14, which is 7 jumps.",
      },
      task: { type: "choice", answers: [2, 3] },
    },
    {
      ...base,
      id: "go-fast-slow-pointers-1-happy",
      prompt: {
        id: "Ganti sebuah angka dengan jumlah kuadrat digitnya, berulang-ulang (19 menjadi 82, lalu 68, 100, 1). Angka disebut happy jika akhirnya mencapai 1. Kalau tidak, deretnya berputar terus dalam sebuah cycle. Tulis `isHappy(n int) bool` untuk `n` >= 1. `squareSum` sudah disediakan. Latih teknik fast dan slow pada deret angka ini.",
        en: "Replace a number with the sum of the squares of its digits, again and again (19 becomes 82, then 68, 100, 1). A number is happy when this reaches 1. Otherwise the sequence goes around a cycle forever. Write `isHappy(n int) bool` for `n` >= 1. `squareSum` is given. Practice the fast and slow technique on this sequence.",
      },
      starter: `func squareSum(x int) int {
	total := 0
	for x > 0 {
		total += (x % 10) * (x % 10)
		x /= 10
	}
	return total
}

func isHappy(n int) bool {
	return false
}`,
      solution: `func squareSum(x int) int {
	total := 0
	for x > 0 {
		total += (x % 10) * (x % 10)
		x /= 10
	}
	return total
}

func isHappy(n int) bool {
	slow := n
	fast := squareSum(n)
	for fast != 1 && slow != fast {
		slow = squareSum(slow)
		fast = squareSum(squareSum(fast))
	}
	return fast == 1
}`,
      explanation: {
        id: "Deret angka ini seperti linked list: `squareSum` berperan sebagai `Next`. Kalau `fast` sampai ke 1, angkanya happy. Kalau `slow` bertemu `fast` sebelum itu, deretnya terjebak di cycle.",
        en: "This sequence is like a linked list: `squareSum` plays the part of `Next`. When `fast` reaches 1 the number is happy. When `slow` meets `fast` before that, the sequence is stuck in a cycle.",
      },
      task: {
        type: "code",
        tests: [
          { call: "isHappy(19)", expected: "true" },
          { call: "isHappy(2)", expected: "false" },
          { call: "isHappy(1)", expected: "true", hidden: true },
          { call: "isHappy(7)", expected: "true", hidden: true },
          { call: "isHappy(4)", expected: "false", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "go-fast-slow-pointers-1-fix-middle",
      prompt: {
        id: "`middleValue(head *Node) int` harus mengembalikan `Value` node tengah (tengah kedua jika panjangnya genap), atau -1 jika list kosong. List tidak punya cycle. Kode ini berhenti dengan panic pada sebagian list. Perbaiki. `makeList` hanya untuk tes.",
        en: "`middleValue(head *Node) int` must return the `Value` of the middle node (the second middle for an even length), or -1 when the list is empty. The list has no cycle. This code panics on some lists. Fix it. `makeList` is only for the tests.",
      },
      starter: `${helpers}
func middleValue(head *Node) int {
	slow := head
	fast := head
	for fast.Next != nil {
		slow = slow.Next
		fast = fast.Next.Next
	}
	return slow.Value
}`,
      solution: `${helpers}
func middleValue(head *Node) int {
	if head == nil {
		return -1
	}
	slow := head
	fast := head
	for fast != nil && fast.Next != nil {
		slow = slow.Next
		fast = fast.Next.Next
	}
	return slow.Value
}`,
      explanation: {
        id: "Pada panjang genap, `fast` menjadi `nil`, lalu `fast.Next` membuat panic karena nil pointer. Periksa `fast != nil` dulu, baru `fast.Next`. List kosong tidak punya node, jadi ditangani sebelum loop.",
        en: "With an even length `fast` becomes `nil`, and then `fast.Next` panics on a nil pointer. Check `fast != nil` first, then `fast.Next`. An empty list has no node, so it is handled before the loop.",
      },
      task: {
        type: "code",
        tests: [
          { call: "middleValue(makeList([]int{1, 2, 3}, -1))", expected: "2" },
          { call: "middleValue(makeList([]int{1, 2, 3, 4}, -1))", expected: "3" },
          { call: "middleValue(nil)", expected: "-1", hidden: true },
          { call: "middleValue(makeList([]int{7}, -1))", expected: "7", hidden: true },
          { call: "middleValue(makeList([]int{4, 9}, -1))", expected: "9", hidden: true },
        ],
      },
    },
  ],
};
