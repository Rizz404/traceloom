import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "linked-list-1" };
const predict = {
  id: "Tulis semua output program, satu baris per fmt.Println().",
  en: "Write everything the program prints, one line per fmt.Println().",
};

const node = `type Node struct {
	value int
	next  *Node
}
`;

const program = `package main

import "fmt"

${node}`;

const helpers = `${node}
func fromSlice(values []int) *Node {
	var head *Node
	for i := len(values) - 1; i >= 0; i-- {
		head = &Node{values[i], head}
	}
	return head
}
`;

export const linkedList1: LevelContent = {
  lesson: {
    level: "linked-list-1",
    sections: [
      {
        title: { id: "Rantai petunjuk", en: "A chain of clues" },
        body: {
          id: "Bayangkan berburu harta. Setiap petunjuk berisi satu hadiah kecil dan alamat petunjuk berikutnya. Kamu hanya tahu alamat petunjuk pertama.\n\nLinked list bekerja begitu. Setiap node adalah sebuah `struct`, yaitu type buatanmu yang menggabungkan beberapa field. Field `value` menyimpan angka, dan `next` bertipe `*Node`: pointer, yaitu alamat node berikutnya. Node pertama disebut `head`. Pointer yang tidak menunjuk apa pun bernilai `nil`.\n\n`&Node{2, third}` membuat node baru dan memberi alamatnya. `&Node{value: 3}` hanya mengisi `value`, sehingga `next` bernilai `nil`. `head.next.value` membaca berantai dengan titik.",
          en: "Think of a treasure hunt. Every clue holds a small prize and the address of the next clue. You only know the address of the first one.\n\nA linked list works like that. Every node is a `struct`, your own type that groups several fields. The field `value` holds a number, and `next` has the type `*Node`: a pointer, the address of the following node. The first node is called `head`. A pointer that points to nothing is `nil`.\n\n`&Node{2, third}` creates a new node and gives its address. `&Node{value: 3}` fills only `value`, so `next` is `nil`. `head.next.value` reads in a chain with dots.",
        },
        code: `${program}
func main() {
	third := &Node{value: 3}
	second := &Node{2, third}
	head := &Node{1, second}
	fmt.Println(head.value)
	fmt.Println(head.next.value)
	fmt.Println(head.next.next.next == nil)
}`,
      },
      {
        title: { id: "Menelusuri list", en: "Walking the list" },
        body: {
          id: "Untuk mengunjungi semua node, pakai variabel yang bergerak. Mulai dari `head`, baca nilainya, lalu pindah dengan `current = current.next`. Berhenti saat `current` bernilai `nil`.\n\nTrace program di bawah. Baris 13 membuat `current` menunjuk `head`. Baris 15 mencetak 5, lalu baris 16 pindah ke node kedua. Baris 15 mencetak 7, lalu baris 16 membuat `current` menjadi `nil`. Kondisi baris 14 salah, dan baris 18 mencetak `5`, karena `head` tidak pernah dipindahkan.",
          en: "To visit every node, use a moving variable. Start at `head`, read the value, then move with `current = current.next`. Stop when `current` is `nil`.\n\nTrace the program below. Line 13 points `current` at `head`. Line 15 prints 5, and line 16 moves to the second node. Line 15 prints 7, and line 16 makes `current` equal `nil`. The condition on line 14 is false, and line 18 prints `5`, because `head` was never moved.",
        },
        code: `${program}
func main() {
	second := &Node{value: 7}
	head := &Node{5, second}
	current := head
	for current != nil {
		fmt.Println(current.value)
		current = current.next
	}
	fmt.Println(head.value)
}`,
      },
      {
        title: { id: "Tidak ada index", en: "No index" },
        body: {
          id: "Slice bisa langsung memberi `xs[2]`. Linked list tidak bisa, karena node tidak disimpan berdasarkan nomor urut. Untuk mencapai node ketiga, kamu harus melewati yang pertama dan kedua.\n\nAkibatnya, mengambil elemen ke-k butuh sekitar k langkah. Pada kasus terburuk, kamu berjalan melewati seluruh list, jadi biayanya O(n).",
          en: "A slice can give you `xs[2]` right away. A linked list cannot, because nodes are not stored by position number. To reach the third node, you have to pass the first and the second.\n\nSo getting the element at position k takes about k steps. In the worst case you walk the whole list, so the cost is O(n).",
        },
      },
      {
        title: { id: "Pointer dan kehilangan head", en: "Pointers and losing the head" },
        body: {
          id: "Menyalin pointer tidak menyalin node. Jika `a` dan `b` menunjuk node yang sama, perubahan lewat `b.value` terlihat juga dari `a.value`.\n\nSebaliknya, `b = b.next` hanya memindahkan `b`. List tidak berubah. Yang mengubah list adalah menulis ke field, misalnya `b.next = nil`.\n\nHati-hati memindahkan `head` sendiri. Kalau tidak ada variabel lain yang menyimpan node pertama, node di depan tidak bisa dicapai lagi. Karena itu kita menelusuri dengan `current`.",
          en: "Copying a pointer does not copy the node. If `a` and `b` point to the same node, a change through `b.value` also shows up in `a.value`.\n\nOn the other hand, `b = b.next` only moves `b`. The list stays the same. What changes the list is writing to a field, such as `b.next = nil`.\n\nBe careful about moving `head` itself. If no other variable keeps the first node, the front nodes can no longer be reached. That is why we walk with `current`.",
        },
      },
      {
        title: { id: "Ringkasan", en: "Summary" },
        body: {
          id: "Saat membaca kode linked list, gambar kotak dan panah. Beri label variabel pada kotak yang ditunjuknya. Pindahkan label saat variabel diisi ulang, dan ubah panah hanya saat `next` ditulis.\n\nPeriksa `nil` sebelum membaca `value` atau `next`, termasuk saat list kosong. Membaca field lewat pointer `nil` menimbulkan panic.\n\nContoh cepat: `head` menunjuk 5 yang menunjuk 7. Setelah `current := head.next`, `current.value` adalah 7, sedangkan `head.value` tetap 5.",
          en: "When you read linked list code, draw boxes and arrows. Label each box with the variables that point to it. Move a label when a variable is assigned, and change an arrow only when `next` is written.\n\nCheck for `nil` before you read `value` or `next`, including when the list is empty. Reading a field through a `nil` pointer raises a panic.\n\nA quick example: `head` points to 5, which points to 7. After `current := head.next`, `current.value` is 7, while `head.value` is still 5.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "go-linked-list-1-walk",
      prompt: predict,
      explanation: {
        id: "`current` mulai di `head`, lalu pindah mengikuti `next`, bukan mengikuti urutan pembuatan node. Jadi outputnya 8, 5, 3. Loop berhenti saat `current` bernilai `nil`, sehingga baris terakhir mencetak `true`.",
        en: "`current` starts at `head` and then follows `next`, not the order in which the nodes were created. So the output is 8, 5, 3. The loop stops when `current` is `nil`, so the last line prints `true`.",
      },
      task: {
        type: "output",
        code: `${program}
func main() {
	last := &Node{value: 3}
	head := &Node{8, &Node{5, last}}
	current := head
	for current != nil {
		fmt.Println(current.value)
		current = current.next
	}
	fmt.Println(current == nil)
}`,
      },
    },
    {
      ...base,
      id: "go-linked-list-1-same-node",
      prompt: { id: "Apa yang dicetak program ini?", en: "What does this program print?" },
      code: `${program}
func main() {
	second := &Node{value: 2}
	head := &Node{1, second}
	other := head.next
	other.value = 9
	fmt.Println(second.value, head.next.value)
}`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "2 2", en: "2 2" },
            { id: "2 9", en: "2 9" },
            { id: "9 9", en: "9 9" },
            { id: "9 2", en: "9 2" },
          ],
        },
      ],
      explanation: {
        id: "`second`, `head.next`, dan `other` berisi alamat node yang sama. Mengubah `value` lewat `other` terlihat dari semua jalan menuju node itu. Menganggap `other` sebagai salinan node adalah kesalahan yang umum.",
        en: "`second`, `head.next` and `other` hold the address of the same node. A change of `value` through `other` is visible through every path to that node. Treating `other` as a copy of the node is the common mistake.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "go-linked-list-1-trace-sum",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Untuk `current`, tulis nil jika tidak menunjuk node.",
        en: "Fill in the variables right after the given line has run. For `current`, write nil when it points to no node.",
      },
      explanation: {
        id: "Setiap putaran menambahkan `value` node saat ini, lalu pindah ke node berikutnya. Setelah node terakhir, `current.next` bernilai `nil`, jadi `current` menjadi `nil` dan `total` tetap 13.",
        en: "Each turn adds the `value` of the current node and then moves to the next one. After the last node, `current.next` is `nil`, so `current` becomes `nil` and `total` stays at 13.",
      },
      task: {
        type: "trace",
        code: `${program}
func main() {
	third := &Node{value: 7}
	second := &Node{4, third}
	current := &Node{2, second}
	total := 0
	for current != nil {
		total += current.value
		current = current.next
	}
	fmt.Println(total)
}`,
        checkpoints: [
          { line: 16, visit: 1, variables: ["total"] },
          { line: 16, visit: 2, variables: ["total"] },
          { line: 17, visit: 3, variables: ["current", "total"] },
        ],
      },
    },
    {
      ...base,
      id: "go-linked-list-1-value-at",
      prompt: {
        id: "Lengkapi `valueAt(head, index)` agar mengembalikan dua nilai: `value` node ke-`index` (dihitung dari 0) dan `true`. `index` adalah bilangan bulat 0 atau lebih. Jika list tidak sepanjang itu atau kosong (`head` bernilai `nil`), kembalikan `0, false`. `fromSlice` hanya membantu membuat list untuk tes.",
        en: "Complete `valueAt(head, index)` so it returns two values: the `value` of the node at position `index` (counted from 0) and `true`. `index` is a whole number, 0 or more. Return `0, false` when the list is not that long or is empty (`head` is `nil`). `fromSlice` only helps to build lists for the tests.",
      },
      starter: `${helpers}
func valueAt(head *Node, index int) (int, bool) {
	return 0, false
}`,
      solution: `${helpers}
func valueAt(head *Node, index int) (int, bool) {
	current := head
	for step := 0; step < index && current != nil; step++ {
		current = current.next
	}
	if current == nil {
		return 0, false
	}
	return current.value, true
}`,
      explanation: {
        id: "Linked list tidak punya akses lewat index, jadi kamu harus melangkah `index` kali dari `head`. Periksa `nil` sebelum membaca `next` atau `value`, karena `index` bisa melewati ujung list. Nilai kedua membedakan node berisi 0 dari node yang tidak ada.",
        en: "A linked list has no access by index, so you have to take `index` steps from `head`. Check for `nil` before reading `next` or `value`, because `index` can pass the end of the list. The second value tells a node holding 0 apart from a missing node.",
      },
      task: {
        type: "code",
        tests: [
          { call: "valueAt(fromSlice([]int{4, 7, 9}), 1)", expected: "7, true" },
          { call: "valueAt(fromSlice([]int{4, 7, 9}), 0)", expected: "4, true" },
          { call: "valueAt(fromSlice([]int{4, 7, 9}), 3)", expected: "0, false", hidden: true },
          { call: "valueAt(nil, 0)", expected: "0, false", hidden: true },
          { call: "valueAt(fromSlice([]int{5, 0}), 1)", expected: "0, true", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "go-linked-list-1-lost-head",
      prompt: predict,
      explanation: {
        id: "Loop memindahkan `head` sampai node terakhir, yaitu 35. `first` masih menunjuk node pertama, jadi list masih bisa dijangkau lewat `first`. Dari `head` sendiri, node 15 dan 25 tidak bisa dicapai lagi.",
        en: "The loop moves `head` to the last node, which is 35. `first` still points to the first node, so the list can still be reached through `first`. From `head` itself, nodes 15 and 25 can no longer be reached.",
      },
      task: {
        type: "output",
        code: `${program}
func main() {
	c := &Node{value: 35}
	b := &Node{25, c}
	head := &Node{15, b}
	first := head
	for head.next != nil {
		head = head.next
	}
	fmt.Println(head.value)
	fmt.Println(first.value)
	fmt.Println(first.next.value)
}`,
      },
    },
    {
      ...base,
      id: "go-linked-list-1-variable-none",
      prompt: { id: "Apa yang dicetak program ini?", en: "What does this program print?" },
      code: `${program}
func main() {
	head := &Node{1, &Node{2, &Node{3, &Node{value: 4}}}}
	pointer := head.next
	pointer = nil
	count := 0
	for current := head; current != nil; current = current.next {
		count++
	}
	fmt.Println(pointer == nil, count)
}`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "true 1", en: "true 1" },
            { id: "true 2", en: "true 2" },
            { id: "true 3", en: "true 3" },
            { id: "true 4", en: "true 4" },
          ],
        },
      ],
      explanation: {
        id: "`pointer = nil` hanya mengganti isi variabel `pointer`. `head.next` tidak diubah, jadi list tetap punya empat node. Untuk memutus list, kamu harus menulis `head.next = nil`.",
        en: "`pointer = nil` only changes what the variable `pointer` holds. `head.next` is not touched, so the list still has four nodes. To cut the list you would have to write `head.next = nil`.",
      },
      task: { type: "choice", answers: [3] },
    },
    {
      ...base,
      id: "go-linked-list-1-link-later",
      prompt: predict,
      ...varying(
        [2, 5, 8],
        (int) => [int(1, 3), int(4, 6), int(7, 9)],
        ([x, y, z]) => ({
          explanation: {
            id: `Urutan list ditentukan oleh \`next\`, bukan oleh urutan pembuatan node. \`a.next\` menunjuk \`c\`, lalu \`c.next\` menunjuk \`b\`, jadi outputnya ${x}, ${z}, ${y}. \`b.next\` tetap \`nil\` sehingga loop berhenti di \`b\`.`,
            en: `The order of a list is set by \`next\`, not by the order the nodes were created. \`a.next\` points to \`c\` and \`c.next\` points to \`b\`, so the output is ${x}, ${z}, ${y}. \`b.next\` stays \`nil\`, so the loop stops at \`b\`.`,
          },
          task: {
            type: "output",
            code: `${program}
func main() {
	a := &Node{value: ${x}}
	b := &Node{value: ${y}}
	c := &Node{value: ${z}}
	a.next = c
	c.next = b
	for current := a; current != nil; current = current.next {
		fmt.Println(current.value)
	}
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-linked-list-1-before-last",
      prompt: predict,
      ...varying(
        [7, 11, 26],
        (int) => [int(1, 9), int(10, 19), int(20, 29)],
        ([x, y, z]) => ({
          explanation: {
            id: `Kondisinya memeriksa \`current.next\`, jadi loop berhenti saat \`current\` berada di node terakhir, sebelum nilainya dicetak di dalam loop. Loop hanya mencetak ${x} dan ${y}. Baris setelah loop mencetak last ${z}.`,
            en: `The condition checks \`current.next\`, so the loop stops while \`current\` is on the last node, before that value is printed inside the loop. The loop prints only ${x} and ${y}. The line after the loop prints last ${z}.`,
          },
          task: {
            type: "output",
            code: `${program}
func main() {
	current := &Node{${x}, &Node{${y}, &Node{value: ${z}}}}
	for current.next != nil {
		fmt.Println(current.value)
		current = current.next
	}
	fmt.Println("last", current.value)
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-linked-list-1-trace-max",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "Fill in the variables right after the given line has run.",
      },
      ...varying(
        [4, 6, 1],
        (int) => [int(3, 5), int(6, 9), int(1, 2)],
        ([x, y, z]) => ({
          explanation: {
            id: `\`best\` dibandingkan dengan setiap node. Ia menjadi ${x}, lalu ${y}. Node terakhir bernilai ${z}, lebih kecil, jadi \`best\` tetap ${y}. \`best\` menyimpan nilai terbesar, bukan nilai terakhir.`,
            en: `\`best\` is compared with every node. It becomes ${x} and then ${y}. The last node holds ${z}, which is smaller, so \`best\` stays ${y}. \`best\` keeps the largest value, not the last one.`,
          },
          task: {
            type: "trace",
            code: `${program}
func main() {
	third := &Node{value: ${z}}
	second := &Node{${y}, third}
	current := &Node{${x}, second}
	best := 0
	for current != nil {
		if current.value > best {
			best = current.value
		}
		current = current.next
	}
	fmt.Println(best)
}`,
            checkpoints: [
              { line: 19, visit: 1, variables: ["best"] },
              { line: 19, visit: 2, variables: ["best"] },
              { line: 19, visit: 3, variables: ["best"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-linked-list-1-same-value",
      prompt: {
        id: "Untuk pointer, `==` bernilai `true` hanya jika kedua sisi menunjuk node yang sama. Apa yang dicetak program ini?",
        en: "For pointers, `==` is `true` only when both sides point to the same node. What does this program print?",
      },
      code: `${program}
func main() {
	a := &Node{value: 5}
	b := &Node{value: 5}
	c := a
	fmt.Println(a == b, a == c)
}`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "true true", en: "true true" },
            { id: "true false", en: "true false" },
            { id: "false true", en: "false true" },
            { id: "false false", en: "false false" },
          ],
        },
      ],
      explanation: {
        id: "`a` dan `b` menunjuk dua node berbeda yang kebetulan isinya sama, jadi `a == b` bernilai `false`. `c := a` hanya menyalin alamat, sehingga `a == c` bernilai `true`.",
        en: "`a` and `b` point to two different nodes that happen to hold the same content, so `a == b` is `false`. `c := a` only copies the address, so `a == c` is `true`.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "go-linked-list-1-cut-through-alias",
      prompt: { id: "Apa yang dicetak program ini?", en: "What does this program print?" },
      code: `${program}
func main() {
	third := &Node{value: 3}
	head := &Node{1, &Node{2, third}}
	middle := head.next
	middle.next = nil
	count := 0
	for current := head; current != nil; current = current.next {
		count++
	}
	fmt.Println(count, third.value)
}`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "2 3", en: "2 3" },
            { id: "3 3", en: "3 3" },
            { id: "1 3", en: "1 3" },
            { id: "2 2", en: "2 2" },
          ],
        },
      ],
      explanation: {
        id: "`middle` menunjuk node kedua yang asli. Menulis `middle.next = nil` mengubah node itu, jadi dari `head` hanya ada dua node. Node ketiga tidak hilang karena variabel `third` masih menunjuknya.",
        en: "`middle` points to the real second node. Writing `middle.next = nil` changes that node, so only two nodes are reachable from `head`. The third node is not gone, because the variable `third` still points to it.",
      },
      task: { type: "choice", answers: [0] },
    },
    {
      ...base,
      id: "go-linked-list-1-build-front",
      prompt: {
        id: "`var head *Node` membuat pointer yang bernilai `nil`. Tulis semua output program, satu baris per fmt.Println().",
        en: "`var head *Node` makes a pointer that is `nil`. Write everything the program prints, one line per fmt.Println().",
      },
      ...varying(
        [2, 6, 9],
        (int) => [int(1, 3), int(4, 6), int(7, 9)],
        ([x, y, z]) => ({
          explanation: {
            id: `Setiap putaran membuat node baru yang menunjuk \`head\` lama, lalu \`head\` pindah ke node baru. Angka yang masuk terakhir, ${z}, berada paling depan, jadi outputnya ${z}, ${y}, ${x}.`,
            en: `Every turn creates a new node that points to the old \`head\`, and \`head\` moves to the new node. The number added last, ${z}, ends up in front, so the output is ${z}, ${y}, ${x}.`,
          },
          task: {
            type: "output",
            code: `${program}
func main() {
	var head *Node
	for _, value := range []int{${x}, ${y}, ${z}} {
		head = &Node{value, head}
	}
	for current := head; current != nil; current = current.next {
		fmt.Println(current.value)
	}
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-linked-list-1-trace-digits",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "Fill in the variables right after the given line has run.",
      },
      ...varying(
        [2, 6, 8],
        (int) => [int(1, 3), int(4, 6), int(7, 9)],
        ([x, y, z]) => ({
          explanation: {
            id: `Tiap node menggeser \`number\` satu digit ke kiri dengan mengali 10, lalu menambah \`value\`. Jadi \`number\` menjadi ${x}, lalu ${10 * x + y}, lalu ${100 * x + 10 * y + z}. Digit mengikuti urutan \`next\` dari depan.`,
            en: `Each node shifts \`number\` one digit to the left by multiplying by 10 and then adds its \`value\`. So \`number\` becomes ${x}, then ${10 * x + y}, then ${100 * x + 10 * y + z}. The digits follow the \`next\` order from the front.`,
          },
          task: {
            type: "trace",
            code: `${program}
func main() {
	third := &Node{value: ${z}}
	second := &Node{${y}, third}
	current := &Node{${x}, second}
	number := 0
	for current != nil {
		number = number*10 + current.value
		current = current.next
	}
	fmt.Println(number)
}`,
            checkpoints: [
              { line: 16, visit: 1, variables: ["number"] },
              { line: 16, visit: 2, variables: ["number"] },
              { line: 16, visit: 3, variables: ["number"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-linked-list-1-count-above",
      prompt: {
        id: "Lengkapi `countAbove(head, limit)` agar mengembalikan banyaknya node yang `value`-nya lebih besar dari `limit`. `value` yang sama dengan `limit` tidak dihitung. List kosong (`head` bernilai `nil`) menghasilkan 0. `fromSlice` hanya untuk tes.",
        en: "Complete `countAbove(head, limit)` so it returns how many nodes have a `value` greater than `limit`. A `value` equal to `limit` does not count. An empty list (`head` is `nil`) gives 0. `fromSlice` is only for the tests.",
      },
      starter: `${helpers}
func countAbove(head *Node, limit int) int {
	return 0
}`,
      solution: `${helpers}
func countAbove(head *Node, limit int) int {
	count := 0
	for current := head; current != nil; current = current.next {
		if current.value > limit {
			count++
		}
	}
	return count
}`,
      explanation: {
        id: "Telusuri semua node, dan naikkan `count` hanya jika `value` lebih besar dari `limit`. Kondisi `current != nil` membuat node terakhir ikut diperiksa dan aman untuk list kosong.",
        en: "Walk every node and raise `count` only when the `value` is greater than `limit`. The condition `current != nil` also checks the last node and is safe for an empty list.",
      },
      task: {
        type: "code",
        tests: [
          { call: "countAbove(fromSlice([]int{4, 9, 2, 7}), 3)", expected: "3" },
          { call: "countAbove(fromSlice([]int{5, 5}), 5)", expected: "0" },
          { call: "countAbove(nil, 1)", expected: "0", hidden: true },
          { call: "countAbove(fromSlice([]int{-1, -5}), -3)", expected: "1", hidden: true },
          { call: "countAbove(fromSlice([]int{1, 8}), 0)", expected: "2", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "go-linked-list-1-contains-bug",
      prompt: {
        id: "`contains(head, target)` seharusnya mengembalikan `true` jika ada node yang `value`-nya sama dengan `target`, selain itu `false` (juga untuk list kosong). Kode ini salah. Temukan dan perbaiki. `fromSlice` hanya untuk tes.",
        en: "`contains(head, target)` should return `true` when some node has a `value` equal to `target`, otherwise `false` (also for an empty list). This code is wrong. Find the bug and fix it. `fromSlice` is only for the tests.",
      },
      starter: `${helpers}
func contains(head *Node, target int) bool {
	for current := head; current != nil; current = current.next {
		if current.value == target {
			return true
		} else {
			return false
		}
	}
	return false
}`,
      solution: `${helpers}
func contains(head *Node, target int) bool {
	for current := head; current != nil; current = current.next {
		if current.value == target {
			return true
		}
	}
	return false
}`,
      explanation: {
        id: "Cabang `else` mengembalikan `false` di node pertama, jadi node lain tidak pernah diperiksa. `false` baru boleh dikembalikan setelah loop selesai.",
        en: "The `else` branch returns `false` at the first node, so no other node is ever checked. `false` may only be returned after the loop has finished.",
      },
      task: {
        type: "code",
        tests: [
          { call: "contains(fromSlice([]int{3, 8}), 8)", expected: "true" },
          { call: "contains(fromSlice([]int{3, 8}), 5)", expected: "false" },
          { call: "contains(nil, 1)", expected: "false", hidden: true },
          { call: "contains(fromSlice([]int{1, 2, 6}), 6)", expected: "true", hidden: true },
          { call: "contains(fromSlice([]int{4}), 4)", expected: "true", hidden: true },
        ],
      },
    },
  ],
};
