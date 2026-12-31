import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "array-2" };
const predict = {
  id: "Tulis semua output program, satu baris per IO.println().",
  en: "Write everything the program prints, one line per IO.println().",
};

export const array2: LevelContent = {
  lesson: {
    level: "array-2",
    sections: [
      {
        title: { id: "Antrean orang", en: "A line of people" },
        body: {
          id: "Bayangkan antrean dengan nomor posisi. Kalau seseorang datang di belakang, yang lain diam saja. Kalau seseorang menyelip di depan, semua orang harus mundur satu posisi.\n\nPanjang array tetap. Untuk deretan yang bisa bertambah dan berkurang, pakai `ArrayList`. `ArrayList<Integer>` berisi angka bulat: `Integer` adalah bentuk object dari `int`, karena list hanya menyimpan object. Java mengubah `int` menjadi `Integer` dan sebaliknya secara otomatis. Ini disebut boxing dan unboxing. `List` adalah nama umum untuk type list.\n\n`add(x)` menambah di akhir dan `add(0, x)` menambah di awal. `remove(i)` membuang elemen di index `i` dan mengembalikannya. `size()` memberi banyaknya elemen, `get(i)` membaca, dan `set(i, x)` mengganti. Menambah atau membuang di akhir biasanya O(1). Di awal, elemen lain harus bergeser, jadi O(n).",
          en: "Picture a line with numbered positions. If someone arrives at the back, the others stay put. If someone squeezes in at the front, everyone has to move back one position.\n\nThe length of an array is fixed. For a row that can grow and shrink, use an `ArrayList`. `ArrayList<Integer>` holds whole numbers: `Integer` is the object form of `int`, because a list stores only objects. Java converts between `int` and `Integer` automatically. This is called boxing and unboxing. `List` is the general name for a list type.\n\n`add(x)` adds at the end and `add(0, x)` adds at the front. `remove(i)` removes the element at index `i` and returns it. `size()` gives the number of elements, `get(i)` reads one and `set(i, x)` replaces one. Adding or removing at the end is usually O(1). At the front, the other elements have to move, so it is O(n).",
        },
        code: `void main() {
    List<String> line = new ArrayList<>();
    line.add("B");
    line.add("C");
    line.add(0, "A");
    IO.println(line);
    IO.println(line.remove(0));
    IO.println(line.remove(line.size() - 1));
    IO.println(line);
}`,
      },
      {
        title: { id: "Membuang dan menyalin", en: "Removing and copying" },
        body: {
          id: "`List<Integer>` punya dua `remove`. `nums.remove(1)` membuang elemen di index 1. `nums.remove(Integer.valueOf(1))` membuang angka 1 yang pertama ditemukan. `Integer.valueOf` membungkus `int` menjadi object `Integer`.\n\n`Arrays.copyOfRange(data, start, end)` membuat array baru dari index `start` sampai sebelum `end`. Array asal tidak berubah.\n\nHati-hati saat membuang elemen di dalam loop yang berjalan maju. Setelah `remove(i)`, elemen berikutnya pindah ke index `i`, lalu `i++` melewatinya. Cara paling mudah: telusuri dari belakang.",
          en: "A `List<Integer>` has two kinds of `remove`. `nums.remove(1)` removes the element at index 1. `nums.remove(Integer.valueOf(1))` removes the first number 1 it finds. `Integer.valueOf` wraps an `int` into an `Integer` object.\n\n`Arrays.copyOfRange(data, start, end)` makes a new array from index `start` up to but not including `end`. The original array does not change.\n\nBe careful when you remove elements inside a forward loop. After `remove(i)`, the next element moves to index `i`, and `i++` skips it. The easiest fix is to walk from the back.",
        },
      },
      {
        title: { id: "Contoh trace: dua nama, satu array", en: "Worked trace: two names, one array" },
        body: {
          id: "Variabel array menunjuk ke sebuah array, bukan menyimpan salinannya. Baris 3 membuat `b` menunjuk array yang sama dengan `a`. Baris 4 memakai `clone` untuk membuat array baru dengan isi yang sama.\n\nBaris 5 mengubah elemen lewat `b`. Perubahan itu terlihat dari `a`. Baris 6 mengubah `c`, yang berdiri sendiri. Karena itu baris 7 mencetak `[7, 2]` dan baris 8 mencetak `[1, 9]`.\n\nMengirim array ke method sama saja. Mengubah isinya terlihat oleh pemanggil. Mengisi ulang parameter dengan array lain tidak berpengaruh ke luar.",
          en: "An array variable points to an array, it does not hold a copy of it. Line 3 makes `b` point to the same array as `a`. Line 4 uses `clone` to make a new array with the same contents.\n\nLine 5 changes an element through `b`. That change is visible through `a`. Line 6 changes `c`, which stands on its own. So line 7 prints `[7, 2]` and line 8 prints `[1, 9]`.\n\nPassing an array to a method is the same. Changing its contents is visible to the caller. Assigning another array to the parameter has no effect outside.",
        },
        code: `void main() {
    int[] a = {1, 2};
    int[] b = a;
    int[] c = a.clone();
    b[0] = 7;
    c[1] = 9;
    IO.println(Arrays.toString(a));
    IO.println(Arrays.toString(c));
}`,
      },
      {
        title: { id: "Salinan dangkal", en: "Shallow copies" },
        body: {
          id: "Array 2D seperti `int[][]` adalah array yang elemennya array lagi. `grid[1][0]` berarti baris 1, kolom 0.\n\n`clone` hanya menyalin satu lapisan. Array luarnya baru, tetapi array di dalamnya masih sama. Di sini `copy[0]` dan `grid[0]` adalah array yang sama, sedangkan `copy[1] = new int[]{9}` hanya mengganti isi slot pada array luar `copy`.\n\nUntuk salinan penuh, salin juga setiap baris, misalnya `copy[i] = grid[i].clone()`.",
          en: "A 2D array such as `int[][]` is an array whose elements are arrays. `grid[1][0]` means row 1, column 0.\n\n`clone` copies only one layer. The outer array is new, but the inner arrays are still the same ones. Here `copy[0]` and `grid[0]` are the same array, while `copy[1] = new int[]{9}` only replaces a slot in the outer array of `copy`.\n\nFor a full copy, copy every row too, for example `copy[i] = grid[i].clone()`.",
        },
        code: `void main() {
    int[][] grid = {{1}, {2}};
    int[][] copy = grid.clone();
    copy[0][0] = 5;
    copy[1] = new int[]{9};
    IO.println(Arrays.toString(grid[0]));
    IO.println(Arrays.toString(grid[1]));
}`,
      },
      {
        title: { id: "Ringkasan", en: "Summary" },
        body: {
          id: "Ujung belakang list murah, ujung depan mahal. `clone` menyalin satu lapisan, `remove` mengubah list. Tanda `=` tidak menyalin array atau list.\n\nSaat menelusuri, gambar setiap array sebagai kotak, lalu tarik panah dari setiap nama ke kotaknya. Dua panah ke satu kotak berarti satu perubahan terlihat dari dua nama.",
          en: "The back end of a list is cheap, the front end is costly. `clone` copies one layer, `remove` changes the list. The `=` sign does not copy an array or a list.\n\nWhen you trace, draw each array as a box, then draw an arrow from each name to its box. Two arrows to one box means one change is visible through two names.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "java-array-2-both-ends",
      prompt: {
        id: "`List.of(5, 6)` berisi 5 dan 6, dan `new ArrayList<>(...)` menyalinnya menjadi list yang bisa diubah. Tulis semua output program, satu baris per IO.println().",
        en: "`List.of(5, 6)` holds 5 and 6, and `new ArrayList<>(...)` copies it into a list that can be changed. Write everything the program prints, one line per IO.println().",
      },
      explanation: {
        id: "`add(x)` bekerja di akhir list, `add(0, x)` di awal. `remove` mengembalikan elemen yang dibuang, jadi `a` adalah 7 dan `b` adalah 4. Setelah itu list berisi 5 dan 6. `add(8)` menambah di akhir, sehingga `size()` menjadi 3.",
        en: "`add(x)` works at the end of the list, `add(0, x)` at the front. `remove` returns the removed element, so `a` is 7 and `b` is 4. The list then holds 5 and 6. `add(8)` adds at the end, so `size()` becomes 3.",
      },
      task: {
        type: "output",
        code: `void main() {
    List<Integer> line = new ArrayList<>(List.of(5, 6));
    line.add(7);
    line.add(0, 4);
    int a = line.remove(line.size() - 1);
    int b = line.remove(0);
    IO.println(a + " " + b);
    IO.println(line);
    line.add(8);
    IO.println(line.size());
}`,
      },
    },
    {
      ...base,
      id: "java-array-2-front-cost",
      prompt: {
        id: "`ArrayList` bernama `items` berisi n elemen. Mana yang perlu menggeser semua elemen lama ke index baru?",
        en: "The `ArrayList` named `items` holds n elements. Which statement has to move all the old elements to new indexes?",
      },
      choices: [
        {
          prompt: { id: "Perintah", en: "Statement" },
          options: [
            { id: "`items.add(0)`", en: "`items.add(0)`" },
            { id: "`items.remove(items.size() - 1)`", en: "`items.remove(items.size() - 1)`" },
            { id: "`items.add(0, 0)`", en: "`items.add(0, 0)`" },
            { id: "`items.set(0, 0)`", en: "`items.set(0, 0)`" },
          ],
        },
      ],
      explanation: {
        id: "`add(0, 0)` menaruh angka 0 di index 0, sehingga setiap elemen lama harus pindah satu posisi. Biayanya O(n). `add(0)` hanya menambah angka 0 di akhir, membuang elemen terakhir tidak menggeser apa pun, dan `set(0, 0)` hanya menimpa satu nilai.",
        en: "`add(0, 0)` puts the number 0 at index 0, so every old element has to move one position. It costs O(n). `add(0)` only adds the number 0 at the end, removing the last element moves nothing, and `set(0, 0)` just overwrites one value.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "java-array-2-slice-remove",
      prompt: predict,
      explanation: {
        id: "`remove(1)` memakai `int`, jadi yang dibuang adalah elemen di index 1, yaitu 8. `remove(Integer.valueOf(1))` memakai object, jadi yang dibuang adalah angka 1. `Arrays.copyOfRange(data, 1, 3)` menyalin index 1 dan 2. Mengubah salinan itu tidak mengubah `data`.",
        en: "`remove(1)` takes an `int`, so it removes the element at index 1, which is 8. `remove(Integer.valueOf(1))` takes an object, so it removes the number 1. `Arrays.copyOfRange(data, 1, 3)` copies indexes 1 and 2. Changing that copy does not change `data`.",
      },
      task: {
        type: "output",
        code: `void main() {
    List<Integer> nums = new ArrayList<>(List.of(3, 8, 1, 9));
    int cut = nums.remove(1);
    IO.println(cut);
    IO.println(nums);
    nums.remove(Integer.valueOf(1));
    IO.println(nums);
    int[] data = {10, 20, 30, 40};
    int[] part = Arrays.copyOfRange(data, 1, 3);
    part[0] = 99;
    IO.println(Arrays.toString(part));
    IO.println(Arrays.toString(data));
}`,
      },
    },
    {
      ...base,
      id: "java-array-2-remove-loop",
      prompt: {
        id: "Kode ini ingin membuang semua 0. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis list seperti [1, 2, 3].",
        en: "This code tries to remove every 0. Fill in the variables right after the given line has run. Write a list like [1, 2, 3].",
      },
      explanation: {
        id: "Setelah `remove(i)`, elemen di kanan bergeser ke index `i`, lalu `i++` melewatinya. Akibatnya 0 kedua tidak pernah diperiksa dan tetap ada. Perbaikannya adalah menelusuri mundur, atau tidak menaikkan `i` setelah membuang.",
        en: "After `remove(i)`, the element to the right moves into index `i`, and then `i++` skips it. So the second 0 is never checked and stays. The fix is to walk backward, or not to increase `i` after removing.",
      },
      task: {
        type: "trace",
        code: `void main() {
    List<Integer> data = new ArrayList<>(List.of(5, 0, 0, 7));
    int i = 0;
    while (i < data.size()) {
        if (data.get(i) == 0) {
            data.remove(i);
        }
        i++;
    }
    IO.println(data.size());
}`,
        checkpoints: [
          { line: 6, visit: 1, variables: ["i", "data"] },
          { line: 5, visit: 3, variables: ["i", "data"] },
          { line: 10, visit: 1, variables: ["data"] },
        ],
      },
    },
    {
      ...base,
      id: "java-array-2-shallow-copy",
      prompt: predict,
      explanation: {
        id: "`clone` hanya menyalin array luar. Array di dalamnya masih dipakai bersama, jadi `table[0][0] = 9` terlihat dari `grid`. Mengganti `table[1]` hanya mengubah array luar milik `copy`, sehingga `grid[1][0]` tetap 2.",
        en: "`clone` copies only the outer array. The inner arrays are still shared, so `table[0][0] = 9` is visible through `grid`. Replacing `table[1]` changes only the outer array of `copy`, so `grid[1][0]` stays 2.",
      },
      task: {
        type: "output",
        code: `void change(int[][] table) {
    table[0][0] = 9;
    table[1] = new int[]{7};
    table = new int[][]{{8}};
}

void main() {
    int[][] grid = {{1}, {2}};
    int[][] copy = grid.clone();
    change(copy);
    IO.println(grid[0][0] + " " + grid[1][0]);
    IO.println(copy[0][0] + " " + copy[1][0]);
    IO.println(copy.length);
}`,
      },
    },
    {
      ...base,
      id: "java-array-2-remove-negatives",
      prompt: {
        id: "Tulis `removeNegatives(values)` yang membuang semua angka di bawah 0 dari list yang diberikan. Ubah list itu sendiri. Urutan angka lain tetap sama, 0 tidak dibuang, dan method tidak mengembalikan apa pun. `after` hanya untuk tes.",
        en: "Write `removeNegatives(values)`, which removes every number below 0 from the given list. Change that list itself. The other numbers keep their order, 0 stays, and the method returns nothing. `after` is only for the tests.",
      },
      starter: `List<Integer> after(List<Integer> input) {
    List<Integer> values = new ArrayList<>(input);
    removeNegatives(values);
    return values;
}

void removeNegatives(List<Integer> values) {
}`,
      solution: `List<Integer> after(List<Integer> input) {
    List<Integer> values = new ArrayList<>(input);
    removeNegatives(values);
    return values;
}

void removeNegatives(List<Integer> values) {
    for (int i = values.size() - 1; i >= 0; i--) {
        if (values.get(i) < 0) values.remove(i);
    }
}`,
      explanation: {
        id: "Menelusuri mundur aman, karena `remove(i)` hanya menggeser elemen yang sudah diperiksa. Mengisi ulang parameter dengan list baru tidak mengubah list milik pemanggil.",
        en: "Walking backward is safe, because `remove(i)` only moves elements that were already checked. Assigning a new list to the parameter does not change the caller's list.",
      },
      task: {
        type: "code",
        tests: [
          { call: "after(List.of(3, -1, 4))", expected: "List.of(3, 4)" },
          { call: "after(List.of(1, 2))", expected: "List.of(1, 2)" },
          { call: "after(List.of(-1, -2, 5, -3, -4))", expected: "List.of(5)", hidden: true },
          { call: "after(List.of(0, -5, 0))", expected: "List.of(0, 0)", hidden: true },
          { call: "after(List.of())", expected: "List.of()", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-array-2-insert-middle",
      prompt: {
        id: "`add(i, x)` menyisipkan `x` di index `i`. Tulis semua output program, satu baris per IO.println().",
        en: "`add(i, x)` inserts `x` at index `i`. Write everything the program prints, one line per IO.println().",
      },
      ...varying(
        [1, 6, 7, 16, 21],
        (int) => [int(1, 3), int(4, 6), int(7, 9), int(10, 19), int(20, 29)],
        ([a, b, c, x, y]) => ({
          explanation: {
            id: `Menyisipkan ${x} di index 1 mendorong ${b} dan ${c} ke kanan, jadi \`get(2)\` sekarang memberi ${b}. Sisipan kedua memakai index 3 pada list yang sudah berubah, sehingga ${y} masuk di antara ${b} dan ${c}.`,
            en: `Inserting ${x} at index 1 pushes ${b} and ${c} to the right, so \`get(2)\` now gives ${b}. The second insert uses index 3 of the changed list, so ${y} goes between ${b} and ${c}.`,
          },
          task: {
            type: "output",
            code: `void main() {
    List<Integer> nums = new ArrayList<>(List.of(${a}, ${b}, ${c}));
    nums.add(1, ${x});
    IO.println(nums);
    IO.println(nums.get(2));
    nums.add(3, ${y});
    IO.println(nums);
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-array-2-rotate",
      prompt: predict,
      ...varying(
        [1, 5, 6, 9, 2],
        (int) => [int(1, 3), int(4, 5), int(6, 7), int(8, 9), int(1, 3)],
        ([a, b, c, d, k]) => {
          const start = [a, b, c, d];
          const end = [...start.slice(k), ...start.slice(0, k)];
          return {
            explanation: {
              id: `Setiap putaran membuang elemen depan dengan \`remove(0)\`, lalu memasukkannya lagi di belakang. Jumlah putarannya ${k}, jadi urutan akhirnya \`[${end.join(", ")}]\`. Panjang list tetap 4, hanya index tiap elemen yang berubah.`,
              en: `Each round removes the front element with \`remove(0)\` and adds it again at the back. The number of rounds is ${k}, so the final order is \`[${end.join(", ")}]\`. The length stays 4, only the index of each element changes.`,
            },
            task: {
              type: "output",
              code: `void main() {
    List<Integer> line = new ArrayList<>(List.of(${a}, ${b}, ${c}, ${d}));
    for (int i = 0; i < ${k}; i++) {
        int first = line.remove(0);
        line.add(first);
    }
    IO.println(line);
    IO.println(line.get(0));
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-array-2-rename",
      prompt: predict,
      ...varying(
        [8, 11, 24],
        (int) => [int(1, 9), int(10, 19), int(20, 29)],
        ([x, y, z]) => ({
          explanation: {
            id: `\`a.add(${y})\` yang pertama mengubah list yang juga ditunjuk \`b\`. Lalu \`a = new ArrayList<>(...)\` membuat \`a\` menunjuk list lain. \`b\` tidak ikut pindah, jadi \`b\` tetap \`[${x}, ${y}]\`, sedangkan \`a\` menjadi \`[${z}, ${y}]\`.`,
            en: `The first \`a.add(${y})\` changes the list that \`b\` also points to. Then \`a = new ArrayList<>(...)\` makes \`a\` point to another list. \`b\` does not move along, so \`b\` stays \`[${x}, ${y}]\` while \`a\` becomes \`[${z}, ${y}]\`.`,
          },
          task: {
            type: "output",
            code: `void main() {
    List<Integer> a = new ArrayList<>(List.of(${x}));
    List<Integer> b = a;
    a.add(${y});
    a = new ArrayList<>(List.of(${z}));
    a.add(${y});
    IO.println(a);
    IO.println(b);
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-array-2-move-back",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis list seperti [1, 2, 3].",
        en: "Fill in the variables right after the given line has run. Write a list like [1, 2, 3].",
      },
      ...varying(
        [1, 6, 8],
        (int) => [int(1, 3), int(4, 6), int(7, 9)],
        ([a, b, c]) => ({
          explanation: {
            id: `\`remove(source.size() - 1)\` selalu mengambil elemen terakhir, dan \`add\` menaruhnya di akhir \`target\`. ${c} pindah pertama, lalu ${b}, lalu ${a}. Jadi urutan di \`target\` terbalik dan \`source\` menjadi kosong.`,
            en: `\`remove(source.size() - 1)\` always takes the last element, and \`add\` puts it at the end of \`target\`. ${c} moves first, then ${b}, then ${a}. So \`target\` holds the reverse order and \`source\` ends up empty.`,
          },
          task: {
            type: "trace",
            code: `void main() {
    List<Integer> source = new ArrayList<>(List.of(${a}, ${b}, ${c}));
    List<Integer> target = new ArrayList<>();
    while (source.size() > 0) {
        target.add(source.remove(source.size() - 1));
    }
    IO.println(target);
}`,
            checkpoints: [
              { line: 5, visit: 1, variables: ["source", "target"] },
              { line: 5, visit: 2, variables: ["source", "target"] },
              { line: 5, visit: 3, variables: ["source", "target"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-array-2-insert-loop",
      prompt: {
        id: "`items.add(i, 0)` menyisipkan angka 0 di index `i`. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis list seperti [1, 2, 3].",
        en: "`items.add(i, 0)` inserts the number 0 at index `i`. Fill in the variables right after the given line has run. Write a list like [1, 2, 3].",
      },
      ...varying(
        [8, 13],
        (int) => [int(5, 9), int(10, 19)],
        ([p, q]) => ({
          explanation: {
            id: `Setelah 0 disisipkan, ${p} yang sama pindah ke index \`i + 1\`. \`i++\` di dalam \`if\` melompati 0 itu, sehingga ${p} tidak diproses dua kali. Tanpa baris itu, loop akan terus menemukan ${p} yang sama dan tidak pernah berhenti.`,
            en: `After the 0 is inserted, the same ${p} moves to index \`i + 1\`. The \`i++\` inside the \`if\` steps over that 0, so ${p} is not handled twice. Without that line, the loop would keep finding the same ${p} and never stop.`,
          },
          task: {
            type: "trace",
            code: `void main() {
    List<Integer> items = new ArrayList<>(List.of(${p}, ${q}, ${p}));
    int i = 0;
    while (i < items.size()) {
        if (items.get(i) == ${p}) {
            items.add(i, 0);
            i++;
        }
        i++;
    }
    IO.println(items.size());
}`,
            checkpoints: [
              { line: 7, visit: 1, variables: ["i", "items"] },
              { line: 5, visit: 2, variables: ["i", "items"] },
              { line: 7, visit: 2, variables: ["i", "items"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-array-2-two-removes",
      prompt: { id: "Apa yang dicetak baris 4 dan baris 6 program ini?", en: "What do line 4 and line 6 of this program print?" },
      code: `void main() {
    List<Integer> nums = new ArrayList<>(List.of(4, 2, 6));
    nums.remove(Integer.valueOf(9));
    IO.println(nums);
    nums.remove(2);
    IO.println(nums);
}`,
      choices: [
        {
          prompt: { id: "Baris 4", en: "Line 4" },
          options: [
            { id: "`[4, 2, 6]`", en: "`[4, 2, 6]`" },
            { id: "`[4, 2]`", en: "`[4, 2]`" },
            { id: "Error sebelum mencetak", en: "Error before printing" },
          ],
        },
        {
          prompt: { id: "Baris 6", en: "Line 6" },
          options: [
            { id: "`[4, 6]`", en: "`[4, 6]`" },
            { id: "`[4, 2]`", en: "`[4, 2]`" },
            { id: "`[4, 2, 6]`", en: "`[4, 2, 6]`" },
          ],
        },
      ],
      explanation: {
        id: "`remove(Integer.valueOf(9))` mencari angka 9. Angka itu tidak ada, jadi list tidak berubah dan tidak ada error. `remove(2)` memakai index 2, sehingga yang dibuang adalah 6, bukan angka 2.",
        en: "`remove(Integer.valueOf(9))` looks for the number 9. It is not there, so the list does not change and there is no error. `remove(2)` uses index 2, so it removes 6, not the number 2.",
      },
      task: { type: "choice", answers: [0, 1] },
    },
    {
      ...base,
      id: "java-array-2-build-cost",
      prompt: {
        id: "Sebuah `ArrayList` dibuat dari kosong dengan memasukkan n angka satu per satu. n sangat besar. Pilih biaya total untuk memasukkan semuanya.",
        en: "An `ArrayList` is built from empty by adding n numbers one by one. n is very large. Pick the total cost of adding all of them.",
      },
      choices: [
        {
          prompt: { id: "Selalu memakai `add(x)`", en: "Always using `add(x)`" },
          options: [
            { id: "O(1)", en: "O(1)" },
            { id: "O(n)", en: "O(n)" },
            { id: "O(n²)", en: "O(n²)" },
          ],
        },
        {
          prompt: { id: "Selalu memakai `add(0, x)`", en: "Always using `add(0, x)`" },
          options: [
            { id: "O(1)", en: "O(1)" },
            { id: "O(n)", en: "O(n)" },
            { id: "O(n²)", en: "O(n²)" },
          ],
        },
      ],
      explanation: {
        id: "Satu `add(x)` biasanya O(1), jadi n kali menjadi O(n). Satu `add(0, x)` menggeser semua elemen yang sudah ada: 0, lalu 1, sampai n - 1. Jumlahnya kira-kira n²/2, yaitu O(n²).",
        en: "One `add(x)` is usually O(1), so n of them make O(n). One `add(0, x)` moves all the elements already there: 0, then 1, up to n - 1. The sum is about n²/2, which is O(n²).",
      },
      task: { type: "choice", answers: [1, 2] },
    },
    {
      ...base,
      id: "java-array-2-insert-sorted",
      prompt: {
        id: "`input` sudah urut dari kecil ke besar. Tulis `insertSorted(input, x)` yang mengembalikan list berisi angka yang sama ditambah `x`, tetap urut. `input` bisa kosong, dan `x` boleh sama dengan angka yang sudah ada.",
        en: "`input` is sorted from small to large. Write `insertSorted(input, x)`, which returns a list with the same numbers plus `x`, still sorted. `input` may be empty, and `x` may equal a number already there.",
      },
      starter: `List<Integer> insertSorted(List<Integer> input, int x) {
    List<Integer> values = new ArrayList<>(input);
    return values;
}`,
      solution: `List<Integer> insertSorted(List<Integer> input, int x) {
    List<Integer> values = new ArrayList<>(input);
    int i = 0;
    while (i < values.size() && values.get(i) < x) i++;
    values.add(i, x);
    return values;
}`,
      explanation: {
        id: "Maju selama elemennya lebih kecil dari `x`, lalu panggil `add(i, x)`. Kalau semua lebih kecil, atau list kosong, `i` sama dengan `size()` dan `x` masuk di akhir.",
        en: "Move forward while the element is smaller than `x`, then call `add(i, x)`. If all are smaller, or the list is empty, `i` equals `size()` and `x` goes at the end.",
      },
      task: {
        type: "code",
        tests: [
          { call: "insertSorted(List.of(1, 3, 5), 4)", expected: "List.of(1, 3, 4, 5)" },
          { call: "insertSorted(List.of(2, 4), 9)", expected: "List.of(2, 4, 9)" },
          { call: "insertSorted(List.of(), 7)", expected: "List.of(7)", hidden: true },
          { call: "insertSorted(List.of(5, 6), 1)", expected: "List.of(1, 5, 6)", hidden: true },
          { call: "insertSorted(List.of(2, 2), 2)", expected: "List.of(2, 2, 2)", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-array-2-with-extra",
      prompt: {
        id: "`withExtra(values, extra)` harus mengembalikan list baru berisi isi `values` ditambah `extra` di akhir. `values` tidak boleh berubah. Kode ini mengubah list milik pemanggil. Perbaiki `withExtra`. `both` hanya untuk tes: ia mengembalikan hasil dan list asal.",
        en: "`withExtra(values, extra)` must return a new list with the contents of `values` plus `extra` at the end. `values` must not change. This code changes the caller's list. Fix `withExtra`. `both` is only for the tests: it returns the result and the original list.",
      },
      starter: `List<List<Integer>> both(List<Integer> input, int extra) {
    List<Integer> values = new ArrayList<>(input);
    List<Integer> result = withExtra(values, extra);
    return List.of(result, values);
}

List<Integer> withExtra(List<Integer> values, int extra) {
    List<Integer> result = values;
    result.add(extra);
    return result;
}`,
      solution: `List<List<Integer>> both(List<Integer> input, int extra) {
    List<Integer> values = new ArrayList<>(input);
    List<Integer> result = withExtra(values, extra);
    return List.of(result, values);
}

List<Integer> withExtra(List<Integer> values, int extra) {
    List<Integer> result = new ArrayList<>(values);
    result.add(extra);
    return result;
}`,
      explanation: {
        id: "`List<Integer> result = values` hanya memberi nama kedua untuk list yang sama. `new ArrayList<>(values)` membuat salinan, sehingga `add` hanya mengubah salinan itu.",
        en: "`List<Integer> result = values` only gives the same list a second name. `new ArrayList<>(values)` makes a copy, so `add` changes only that copy.",
      },
      task: {
        type: "code",
        tests: [
          { call: "both(List.of(1, 2), 3)", expected: "List.of(List.of(1, 2, 3), List.of(1, 2))" },
          { call: "both(List.of(7), 7)", expected: "List.of(List.of(7, 7), List.of(7))" },
          { call: "both(List.of(), 5)", expected: "List.of(List.of(5), List.of())", hidden: true },
          { call: "both(List.of(4, 4, 4), -1)", expected: "List.of(List.of(4, 4, 4, -1), List.of(4, 4, 4))", hidden: true },
        ],
      },
    },
  ],
};
