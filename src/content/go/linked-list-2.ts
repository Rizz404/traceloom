import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "linked-list-2" };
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

func toSlice(head *Node) []int {
	values := []int{}
	for current := head; current != nil; current = current.next {
		values = append(values, current.value)
	}
	return values
}
`;

export const linkedList2: LevelContent = {
  lesson: {
    level: "linked-list-2",
    sections: [
      {
        title: { id: "Menyambung ulang panah", en: "Rewiring the arrows" },
        body: {
          id: "Bayangkan barisan orang yang berpegangan tangan. Untuk memasukkan orang baru, kamu tidak menggeser seluruh barisan. Kamu hanya mengubah siapa memegang siapa.\n\nPada linked list, menyisipkan dan menghapus juga hanya mengubah `next`, yaitu pointer ke node berikutnya. Yang harus kamu jaga adalah urutannya. Jika satu-satunya pointer ke sisa list ditimpa, sisa list itu hilang.",
          en: "Picture a line of people holding hands. To let a new person in, you do not move the whole line. You only change who holds whom.\n\nIn a linked list, inserting and deleting also only change `next`, the pointer to the following node. What you must protect is the order. If you overwrite the only pointer to the rest of the list, the rest is gone.",
        },
      },
      {
        title: { id: "Sisipkan dan hapus", en: "Insert and delete" },
        body: {
          id: "Untuk menyisipkan `added` setelah `prev`, lakukan dua langkah. Pertama, `added.next = prev.next` supaya node baru memegang sisa list. Kedua, `prev.next = added`. Jika urutannya dibalik, `added` menunjuk dirinya sendiri.\n\nUntuk menghapus node setelah `prev`, tulis `prev.next = prev.next.next`. Node itu dilompati dan tidak lagi bisa dicapai dari `head`.\n\nHead tidak punya node sebelumnya. Untuk menghapusnya, tulis `head = head.next`. Di program ini, baris 12 dan 13 menyisipkan 2, baris 14 menghapus 1, lalu loop mencetak `2` dan `3`.",
          en: "To insert `added` after `prev`, take two steps. First, `added.next = prev.next`, so the new node holds the rest of the list. Second, `prev.next = added`. In the reverse order, `added` ends up pointing to itself.\n\nTo delete the node after `prev`, write `prev.next = prev.next.next`. That node is skipped and can no longer be reached from `head`.\n\nThe head has no node before it. To delete it, write `head = head.next`. In this program, lines 12 and 13 insert 2, line 14 deletes 1, and the loop then prints `2` and `3`.",
        },
        code: `${program}
func main() {
	head := &Node{1, &Node{value: 3}}
	added := &Node{2, head.next}
	head.next = added
	head = head.next
	for current := head; current != nil; current = current.next {
		fmt.Println(current.value)
	}
}`,
      },
      {
        title: { id: "Membalik list", en: "Reversing a list" },
        body: {
          id: "Membalik linked list memakai tiga variabel. `prev` adalah bagian yang sudah terbalik, `current` node yang sedang diproses, dan `rest` menyimpan sisanya. `var prev *Node` membuat pointer yang bernilai `nil`.\n\nDi setiap putaran: simpan `rest`, arahkan `current.next` ke `prev`, majukan `prev`, lalu majukan `current`. Baris 14 harus berjalan sebelum baris 15, kalau tidak sisa list hilang.\n\nTrace: putaran pertama membuat `prev` berisi 1, putaran kedua berisi 2 lalu 1. Saat `current` menjadi `nil`, `prev` adalah head baru. Baris 19 mencetak `2 1`.",
          en: "Reversing a linked list uses three variables. `prev` is the part already reversed, `current` is the node being processed, and `rest` keeps the remainder. `var prev *Node` makes a pointer that is `nil`.\n\nOn every turn: save `rest`, point `current.next` at `prev`, move `prev` forward, then move `current` forward. Line 14 must run before line 15, or the rest of the list is lost.\n\nTrace: after the first turn `prev` holds 1, after the second it holds 2 and then 1. When `current` becomes `nil`, `prev` is the new head. Line 19 prints `2 1`.",
        },
        code: `${program}
func main() {
	current := &Node{1, &Node{value: 2}}
	var prev *Node
	for current != nil {
		rest := current.next
		current.next = prev
		prev = current
		current = rest
	}
	fmt.Println(prev.value, prev.next.value)
}`,
      },
      {
        title: { id: "Biaya dibanding slice", en: "Cost compared with a slice" },
        body: {
          id: "Jika kamu sudah memegang node yang tepat, menyisipkan atau menghapus setelahnya adalah O(1). Menyisipkan di depan slice menggeser semua elemen, jadi O(n).\n\nTetapi mencari posisinya di linked list tetap O(n), sedangkan slice membaca index dalam O(1). Setiap node juga menyimpan pointer tambahan. Jadi pilih sesuai operasi yang paling sering.",
          en: "If you already hold the right node, inserting or deleting after it is O(1). Inserting at the front of a slice moves every element, so it is O(n).\n\nBut finding the position in a linked list is still O(n), while a slice reads an index in O(1). Every node also stores an extra pointer. So choose by the operation you do most.",
        },
      },
      {
        title: { id: "Ringkasan", en: "Summary" },
        body: {
          id: "Sisipkan: sambung node baru dulu, baru ubah `prev.next`. Hapus: lompati node. Balik: simpan, arahkan, majukan.\n\nUji selalu kasus list kosong, satu node, dan perubahan pada head.\n\nSaat melakukan trace, jangan hanya mengingat nilai. Gambar setiap node sebagai kotak dan setiap `next` sebagai panah. Setelah satu baris berjalan, hapus panah lama dan gambar panah baru. Lalu ikuti panah dari `head`. Node yang tidak bisa dicapai dari `head` sudah bukan bagian dari list, walaupun variabel lain masih memegangnya.",
          en: "Insert: link the new node first, then change `prev.next`. Delete: skip the node. Reverse: save, redirect, advance.\n\nAlways test the empty list, a single node and a change at the head.\n\nWhen you trace, do not only remember values. Draw every node as a box and every `next` as an arrow. After a line runs, erase the old arrow and draw the new one. Then follow the arrows from `head`. A node that cannot be reached from `head` is no longer part of the list, even if another variable still holds it.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "go-linked-list-2-insert",
      prompt: predict,
      explanation: {
        id: "`added.next` lebih dulu menunjuk node 4, baru `head.next` menunjuk `added`. Urutannya menjadi 1, 2, 4. Node baru disisipkan di tengah, bukan di ujung.",
        en: "`added.next` first points to node 4, and then `head.next` points to `added`. The order becomes 1, 2, 4. The new node goes into the middle, not at the end.",
      },
      task: {
        type: "output",
        code: `${program}
func main() {
	head := &Node{1, &Node{value: 4}}
	added := &Node{value: 2}
	added.next = head.next
	head.next = added
	for current := head; current != nil; current = current.next {
		fmt.Println(current.value)
	}
}`,
      },
    },
    {
      ...base,
      id: "go-linked-list-2-wrong-order",
      prompt: {
        id: "`for range 4` mengulang isinya empat kali tanpa variabel loop. Apa yang dicetak program ini?",
        en: "`for range 4` repeats its body four times without a loop variable. What does this program print?",
      },
      code: `${program}
func main() {
	head := &Node{1, &Node{value: 3}}
	added := &Node{value: 2}
	head.next = added
	added.next = head.next
	current := head
	for range 4 {
		fmt.Println(current.value)
		current = current.next
	}
}`,
      choices: [
        {
          prompt: { id: "Output, satu nilai per baris", en: "Output, one value per line" },
          options: [
            { id: "1, 2, 3, lalu panic", en: "1, 2, 3, then a panic" },
            { id: "1, 2, 2, 2", en: "1, 2, 2, 2" },
            { id: "1, 2, 3, 3", en: "1, 2, 3, 3" },
            { id: "1, 3, 2, 2", en: "1, 3, 2, 2" },
          ],
        },
      ],
      explanation: {
        id: "Setelah `head.next = added`, `head.next` adalah node baru itu sendiri. Jadi `added.next = head.next` membuat node itu menunjuk dirinya sendiri. Sambungan ke node 3 sudah hilang. Dengan loop `for current != nil`, program ini tidak akan pernah selesai.",
        en: "After `head.next = added`, `head.next` is the new node itself. So `added.next = head.next` makes that node point to itself. The link to node 3 is already lost. With a `for current != nil` loop, this program would never end.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "go-linked-list-2-trace-reverse",
      version: 2,
      prompt: {
        id: "Program ini membalik linked list 4, 5, 6. `front` adalah nilai di depan bagian yang sudah dibalik, `ahead` adalah nilai node yang belum diproses (-1 jika sudah habis), dan `steps` menghitung putaran. Isi nilainya setelah baris yang diminta selesai dijalankan.",
        en: "This program reverses the linked list 4, 5, 6. `front` is the value at the front of the reversed part, `ahead` is the value of the next node to process (-1 when none is left), and `steps` counts the turns. Fill them in right after the given line has run.",
      },
      explanation: {
        id: "Tiap putaran menyimpan `current.next` di `rest`, membalik satu panah, lalu memajukan `prev` dan `current`. `front` bergerak 4, 5, 6, sedangkan `ahead` bergerak 5, 6, -1. Setelah loop, `prev` adalah head yang baru.",
        en: "Each turn saves `current.next` in `rest`, turns one arrow around and then moves `prev` and `current` forward. `front` goes 4, 5, 6 and `ahead` goes 5, 6, -1. After the loop, `prev` is the new head.",
      },
      task: {
        type: "trace",
        code: `${program}
func main() {
	current := &Node{4, &Node{5, &Node{value: 6}}}
	var prev *Node
	front := 0
	ahead := 4
	steps := 0
	for current != nil {
		rest := current.next
		current.next = prev
		prev = current
		current = rest
		front = prev.value
		ahead = -1
		if current != nil {
			ahead = current.value
		}
		steps++
	}
	fmt.Println(front, ahead, steps)
}`,
        checkpoints: [
          { line: 26, visit: 1, variables: ["front", "ahead"] },
          { line: 26, visit: 2, variables: ["front", "ahead"] },
          { line: 26, visit: 3, variables: ["front", "ahead", "steps"] },
        ],
      },
    },
    {
      ...base,
      id: "go-linked-list-2-remove",
      prompt: {
        id: "Lengkapi `removeValue(head, target)` agar menghapus node pertama yang `value`-nya sama dengan `target`, lalu mengembalikan head dari linked list hasilnya. Hanya satu node yang dihapus. Jika `target` tidak ada atau list kosong, list tidak berubah. `fromSlice` dan `toSlice` hanya untuk tes.",
        en: "Complete `removeValue(head, target)` so it removes the first node whose `value` equals `target` and returns the head of the resulting linked list. Remove only one node. If `target` is not found or the list is empty, the list stays the same. `fromSlice` and `toSlice` are only for the tests.",
      },
      starter: `${helpers}
func removeValue(head *Node, target int) *Node {
	return head
}`,
      solution: `${helpers}
func removeValue(head *Node, target int) *Node {
	if head == nil {
		return nil
	}
	if head.value == target {
		return head.next
	}
	for prev := head; prev.next != nil; prev = prev.next {
		if prev.next.value == target {
			prev.next = prev.next.next
			break
		}
	}
	return head
}`,
      explanation: {
        id: "Menghapus head berbeda: tidak ada node sebelumnya, jadi kembalikan `head.next`. Untuk node lain, berhentilah satu langkah sebelumnya, lalu lompati node target dengan `prev.next = prev.next.next`.",
        en: "Removing the head is different: there is no node before it, so return `head.next`. For any other node, stop one step before it and skip the target with `prev.next = prev.next.next`.",
      },
      task: {
        type: "code",
        tests: [
          { call: "toSlice(removeValue(fromSlice([]int{1, 2, 3}), 2))", expected: "[]int{1, 3}" },
          { call: "toSlice(removeValue(fromSlice([]int{1, 2, 3}), 1))", expected: "[]int{2, 3}" },
          { call: "toSlice(removeValue(fromSlice([]int{4, 5, 4}), 4))", expected: "[]int{5, 4}", hidden: true },
          { call: "toSlice(removeValue(fromSlice([]int{1, 2}), 9))", expected: "[]int{1, 2}", hidden: true },
          { call: "toSlice(removeValue(nil, 1))", expected: "[]int{}", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "go-linked-list-2-unlinked",
      prompt: predict,
      explanation: {
        id: "`head = head.next` membuang node 10 dari linked list. Lalu `head.next = head.next.next` melompati node 30, sehingga sisanya 20 dan 40. Node 10 masih dipegang `old` dan `next`-nya masih menunjuk node 20.",
        en: "`head = head.next` drops node 10 from the linked list. Then `head.next = head.next.next` skips node 30, which leaves 20 and 40. `old` still holds node 10, and its `next` still points to node 20.",
      },
      task: {
        type: "output",
        code: `${program}
func main() {
	fourth := &Node{value: 40}
	head := &Node{10, &Node{20, &Node{30, fourth}}}
	old := head
	head = head.next
	head.next = head.next.next
	for current := head; current != nil; current = current.next {
		fmt.Println(current.value)
	}
	fmt.Println(old.next.value)
}`,
      },
    },
    {
      ...base,
      id: "go-linked-list-2-to-tail",
      prompt: {
        id: "Hitung hanya pemanggilan `fmt.Println()` saat `work(n)` dipanggil sekali, dengan n minimal 1. Berapa jumlahnya untuk n = 6, apa rumusnya, dan bagaimana pertumbuhannya?",
        en: "Count only the `fmt.Println()` calls when `work(n)` is called once, with n at least 1. How many are there for n = 6, what is the formula, and how does it grow?",
      },
      explanation: {
        id: "Menyisipkan di depan mencetak sekali per node, jadi `n` kali. Berjalan ke node terakhir butuh `n - 1` langkah. Totalnya 2n - 1, dan tumbuh linear.",
        en: "Inserting at the front prints once per node, so `n` times. Walking to the last node takes `n - 1` steps. The total is 2n - 1, which grows linearly.",
      },
      task: {
        type: "complexity",
        code: `${node}
func work(n int) {
	var head *Node
	for i := range n {
		head = &Node{i, head}
		fmt.Println("insert", i)
	}
	current := head
	for current.next != nil {
		fmt.Println("step")
		current = current.next
	}
}`,
        call: "work(n)",
        n: 6,
        formula: "2n-1",
        growth: "linear",
      },
    },
    {
      ...base,
      id: "go-linked-list-2-append-tail",
      prompt: predict,
      ...varying(
        [2, 4, 8],
        (int) => [int(1, 3), int(4, 6), int(7, 9)],
        ([x, y, z]) => ({
          explanation: {
            id: `Loop memeriksa \`last.next\`, jadi ia berhenti di node terakhir, yaitu ${y}, bukan di \`nil\`. Node baru disambung ke \`next\` milik node itu, sehingga list menjadi ${x}, ${y}, ${z}.`,
            en: `The loop checks \`last.next\`, so it stops on the last node, ${y}, not on \`nil\`. The new node is linked to the \`next\` of that node, so the list becomes ${x}, ${y}, ${z}.`,
          },
          task: {
            type: "output",
            code: `${program}
func main() {
	head := &Node{${x}, &Node{value: ${y}}}
	last := head
	for last.next != nil {
		last = last.next
	}
	last.next = &Node{value: ${z}}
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
      id: "go-linked-list-2-delete-tail",
      prompt: predict,
      ...varying(
        [3, 4, 9, 10],
        (int) => [int(1, 3), int(4, 6), int(7, 9), int(10, 12)],
        ([a, b, c, d]) => ({
          explanation: {
            id: `\`prev.next.next\` bernilai \`nil\` saat \`prev\` berada di node sebelum node terakhir, yaitu ${c}. Menulis \`prev.next = nil\` melepas ${d}. Yang tercetak adalah ${a}, ${b}, ${c}, lalu tail ${c}.`,
            en: `\`prev.next.next\` is \`nil\` when \`prev\` is on the node before the last one, ${c}. Writing \`prev.next = nil\` removes ${d}. The program prints ${a}, ${b}, ${c}, then tail ${c}.`,
          },
          task: {
            type: "output",
            code: `${program}
func main() {
	head := &Node{${a}, &Node{${b}, &Node{${c}, &Node{value: ${d}}}}}
	prev := head
	for prev.next.next != nil {
		prev = prev.next
	}
	prev.next = nil
	for current := head; current != nil; current = current.next {
		fmt.Println(current.value)
	}
	fmt.Println("tail", prev.value)
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-linked-list-2-swap-front",
      prompt: predict,
      ...varying(
        [1, 6, 7],
        (int) => [int(1, 3), int(4, 6), int(7, 9)],
        ([a, b, c]) => ({
          explanation: {
            id: `Node pertama dibuat menunjuk node ketiga, node kedua dibuat menunjuk node pertama, lalu \`head\` pindah ke node kedua. Dua node terdepan bertukar tempat: ${b}, ${a}, ${c}.`,
            en: `The first node is made to point to the third, the second is made to point to the first, and then \`head\` moves to the second node. The two front nodes swap places: ${b}, ${a}, ${c}.`,
          },
          task: {
            type: "output",
            code: `${program}
func main() {
	head := &Node{${a}, &Node{${b}, &Node{value: ${c}}}}
	second := head.next
	head.next = second.next
	second.next = head
	head = second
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
      id: "go-linked-list-2-trace-sorted-insert",
      prompt: {
        id: "Program ini menyisipkan `x` ke linked list yang terurut. `at` adalah nilai node `prev`, `after` adalah nilai node tepat setelah node baru. Isi nilainya setelah baris yang diminta selesai dijalankan.",
        en: "This program inserts `x` into a sorted linked list. `at` is the value of the node `prev`, `after` is the value of the node right after the new one. Fill them in right after the given line has run.",
      },
      ...varying(
        [2, 3, 6, 10, 9],
        (int) => [int(1, 2), int(3, 4), int(5, 6), int(10, 11), int(7, 9)],
        ([a, b, c, d, x]) => ({
          explanation: {
            id: `Loop maju selama nilai node berikutnya masih lebih kecil dari ${x}. \`prev\` pindah ke ${b}, lalu ke ${c}, dan berhenti karena ${d} tidak lebih kecil. Node baru disisipkan di antara ${c} dan ${d}, jadi \`after\` bernilai ${d}.`,
            en: `The loop moves on while the next value is still smaller than ${x}. \`prev\` goes to ${b}, then to ${c}, and stops because ${d} is not smaller. The new node goes between ${c} and ${d}, so \`after\` is ${d}.`,
          },
          task: {
            type: "trace",
            code: `${program}
func main() {
	head := &Node{${a}, &Node{${b}, &Node{${c}, &Node{value: ${d}}}}}
	x := ${x}
	prev := head
	at := prev.value
	for prev.next != nil && prev.next.value < x {
		prev = prev.next
		at = prev.value
	}
	added := &Node{x, prev.next}
	prev.next = added
	after := added.next.value
	fmt.Println(at, x, after)
}`,
            checkpoints: [
              { line: 17, visit: 1, variables: ["at"] },
              { line: 17, visit: 2, variables: ["at"] },
              { line: 21, visit: 1, variables: ["at", "after"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-linked-list-2-trace-remove-all",
      prompt: {
        id: "Program ini menghapus semua node bernilai `target` setelah head. `removed` menghitung node yang dihapus, `at` adalah nilai node `prev`. Isi nilainya setelah baris yang diminta selesai dijalankan.",
        en: "This program deletes every node with the value `target` after the head. `removed` counts the deleted nodes, `at` is the value of the node `prev`. Fill them in right after the given line has run.",
      },
      ...varying(
        [2, 6, 8],
        (int) => [int(1, 3), int(4, 6), int(7, 9)],
        ([h, t, k]) => ({
          explanation: {
            id: `Setelah menghapus, \`prev\` tidak maju, karena \`prev.next\` sekarang node lain yang belum diperiksa. Itu sebabnya dua ${t} yang berurutan sama-sama terhapus: \`at\` tetap ${h} selama dua putaran, baru menjadi ${k}.`,
            en: `After a deletion \`prev\` does not move, because \`prev.next\` is now another node that is not checked yet. That is why both ${t} nodes in a row are deleted: \`at\` stays ${h} for two turns and only then becomes ${k}.`,
          },
          task: {
            type: "trace",
            code: `${program}
func main() {
	head := &Node{${h}, &Node{${t}, &Node{${t}, &Node{value: ${k}}}}}
	target := ${t}
	prev := head
	removed := 0
	at := prev.value
	for prev.next != nil {
		if prev.next.value == target {
			prev.next = prev.next.next
			removed++
		} else {
			prev = prev.next
		}
		at = prev.value
	}
	fmt.Println(removed, at)
}`,
            checkpoints: [
              { line: 23, visit: 1, variables: ["removed", "at"] },
              { line: 23, visit: 2, variables: ["removed", "at"] },
              { line: 23, visit: 3, variables: ["removed", "at"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "go-linked-list-2-save-too-late",
      prompt: {
        id: "Pembalikan linked list ini menyimpan `rest` terlambat. Apa yang dicetak?",
        en: "This linked list reversal saves `rest` too late. What does it print?",
      },
      code: `${program}
func main() {
	current := &Node{1, &Node{2, &Node{value: 3}}}
	var prev *Node
	for current != nil {
		current.next = prev
		rest := current.next
		prev = current
		current = rest
	}
	for node := prev; node != nil; node = node.next {
		fmt.Println(node.value)
	}
}`,
      choices: [
        {
          prompt: { id: "Output, satu nilai per baris", en: "Output, one value per line" },
          options: [
            { id: "3, 2, 1", en: "3, 2, 1" },
            { id: "1", en: "1" },
            { id: "1, 2, 3", en: "1, 2, 3" },
            { id: "3", en: "3" },
          ],
        },
      ],
      explanation: {
        id: "`current.next` sudah diganti dengan `prev` sebelum disimpan, jadi `rest` berisi `prev`, yaitu `nil` pada putaran pertama. Loop berhenti setelah satu putaran, dan `prev` hanya berisi node 1.",
        en: "`current.next` is already replaced by `prev` before it is saved, so `rest` holds `prev`, which is `nil` on the first turn. The loop stops after one turn and `prev` holds only node 1.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "go-linked-list-2-cost",
      prompt: {
        id: "Sebuah linked list berisi n node. Kamu punya `head`, dan `prev` yang menunjuk sebuah node di tengah. Tidak ada pointer ke node terakhir. Pilih biaya waktu tiap operasi.",
        en: "A linked list has n nodes. You have `head`, and `prev` which points to a node in the middle. There is no pointer to the last node. Pick the time cost of each operation.",
      },
      choices: [
        {
          prompt: { id: "Menghapus node setelah `prev`", en: "Deleting the node after `prev`" },
          options: [
            { id: "O(1)", en: "O(1)" },
            { id: "O(n)", en: "O(n)" },
            { id: "O(n²)", en: "O(n²)" },
          ],
        },
        {
          prompt: { id: "Menambah node di ujung list", en: "Adding a node at the end of the list" },
          options: [
            { id: "O(1)", en: "O(1)" },
            { id: "O(n)", en: "O(n)" },
            { id: "O(n²)", en: "O(n²)" },
          ],
        },
      ],
      explanation: {
        id: "Menghapus setelah `prev` hanya menulis satu `next`, berapa pun panjang list. Menambah di ujung juga satu penulisan, tetapi node terakhir harus dicari dulu dengan berjalan dari `head`, sehingga O(n).",
        en: "Deleting after `prev` writes a single `next`, however long the list is. Adding at the end is also one write, but the last node must first be found by walking from `head`, so it is O(n).",
      },
      task: { type: "choice", answers: [0, 1] },
    },
    {
      ...base,
      id: "go-linked-list-2-dedupe",
      prompt: {
        id: "Lengkapi `removeDuplicates(head)`. Linked list sudah terurut naik. Sisakan satu node untuk tiap nilai dan kembalikan head. List kosong tetap kosong. `fromSlice` dan `toSlice` hanya untuk tes.",
        en: "Complete `removeDuplicates(head)`. The linked list is sorted in ascending order. Keep one node for each value and return the head. An empty list stays empty. `fromSlice` and `toSlice` are only for the tests.",
      },
      starter: `${helpers}
func removeDuplicates(head *Node) *Node {
	return head
}`,
      solution: `${helpers}
func removeDuplicates(head *Node) *Node {
	current := head
	for current != nil && current.next != nil {
		if current.next.value == current.value {
			current.next = current.next.next
		} else {
			current = current.next
		}
	}
	return head
}`,
      explanation: {
        id: "Karena terurut, nilai yang sama selalu bersebelahan. Jika node berikutnya sama, lompati, dan jangan maju dulu karena bisa masih ada yang sama. Jika berbeda, baru maju.",
        en: "Because the list is sorted, equal values are always neighbors. If the next node is equal, skip it and do not move yet, because more copies may follow. Move only when it differs.",
      },
      task: {
        type: "code",
        tests: [
          { call: "toSlice(removeDuplicates(fromSlice([]int{1, 1, 2})))", expected: "[]int{1, 2}" },
          { call: "toSlice(removeDuplicates(fromSlice([]int{1, 2, 3})))", expected: "[]int{1, 2, 3}" },
          { call: "toSlice(removeDuplicates(nil))", expected: "[]int{}", hidden: true },
          { call: "toSlice(removeDuplicates(fromSlice([]int{5, 5, 5, 5})))", expected: "[]int{5}", hidden: true },
          { call: "toSlice(removeDuplicates(fromSlice([]int{1, 2, 2, 3, 3})))", expected: "[]int{1, 2, 3}", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "go-linked-list-2-insert-at-bug",
      prompt: {
        id: "`insertAt(head, index, value)` seharusnya menyisipkan node baru sehingga berada di posisi `index` (dihitung dari 0), lalu mengembalikan head. `index` berkisar dari 0 sampai panjang list. Kode ini salah untuk sebagian `index`. Temukan dan perbaiki. `fromSlice` dan `toSlice` hanya untuk tes.",
        en: "`insertAt(head, index, value)` should insert a new node so that it ends up at position `index` (counted from 0), then return the head. `index` goes from 0 to the length of the list. This code is wrong for some `index`. Find the bug and fix it. `fromSlice` and `toSlice` are only for the tests.",
      },
      starter: `${helpers}
func insertAt(head *Node, index int, value int) *Node {
	prev := head
	for i := 1; i < index; i++ {
		prev = prev.next
	}
	prev.next = &Node{value, prev.next}
	return head
}`,
      solution: `${helpers}
func insertAt(head *Node, index int, value int) *Node {
	if index == 0 {
		return &Node{value, head}
	}
	prev := head
	for i := 1; i < index; i++ {
		prev = prev.next
	}
	prev.next = &Node{value, prev.next}
	return head
}`,
      explanation: {
        id: "Posisi 0 tidak punya node sebelumnya. Kode lama malah menyisipkan setelah head, dan gagal pada list kosong. Untuk `index` 0, kembalikan node baru yang menunjuk head lama.",
        en: "Position 0 has no node before it. The old code inserts after the head instead, and it fails on an empty list. For `index` 0, return a new node that points to the old head.",
      },
      task: {
        type: "code",
        tests: [
          { call: "toSlice(insertAt(fromSlice([]int{1, 3}), 1, 2))", expected: "[]int{1, 2, 3}" },
          { call: "toSlice(insertAt(fromSlice([]int{2, 3}), 0, 1))", expected: "[]int{1, 2, 3}" },
          { call: "toSlice(insertAt(nil, 0, 7))", expected: "[]int{7}", hidden: true },
          { call: "toSlice(insertAt(fromSlice([]int{1, 2}), 2, 3))", expected: "[]int{1, 2, 3}", hidden: true },
          { call: "toSlice(insertAt(fromSlice([]int{5}), 0, 4))", expected: "[]int{4, 5}", hidden: true },
        ],
      },
    },
  ],
};
