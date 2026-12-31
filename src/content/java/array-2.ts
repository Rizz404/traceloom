import type { LevelContent } from "../types";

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
  ],
};
