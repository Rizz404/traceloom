import type { LevelContent } from "../types";

const base = { version: 1, level: "call-stack-1" };
const predict = {
  id: "Tulis semua output program, satu baris per `IO.println()`.",
  en: "Write everything the program prints, one line per `IO.println()`.",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Nilainya milik frame yang sedang menjalankan baris itu.",
  en: "Fill in the variables right after the given line has run. The values belong to the frame that is running that line.",
};

export const callStack1: LevelContent = {
  lesson: {
    level: "call-stack-1",
    sections: [
      {
        title: { id: "Catatan yang ditumpuk", en: "A pile of notes" },
        body: {
          id: "Bayangkan kamu sedang mengerjakan tugas, lalu ada tugas lain yang harus selesai dulu. Kamu menulis catatan tentang posisimu, menaruhnya di meja, dan mengerjakan tugas baru. Kalau ada gangguan lagi, catatan berikutnya ditaruh di atasnya. Kamu selalu kembali ke catatan paling atas.\n\nProgram melakukan hal yang sama. Setiap pemanggilan method membuat sebuah frame yang berisi parameter, variabel lokal, dan tempat untuk melanjutkan. Tumpukan frame itu disebut call stack.",
          en: "Imagine you work on a task, and another task has to be done first. You write a note about where you are, put it on the desk, and start the new task. If you are interrupted again, the next note goes on top. You always return to the top note.\n\nA program does the same. Every method call creates a frame that holds the parameters, the local variables and the place to continue. The pile of frames is called the call stack.",
        },
      },
      {
        title: { id: "Push dan pop", en: "Push and pop" },
        body: {
          id: "Memanggil method menaruh frame di atas stack. `return` atau akhir method melepasnya. Hanya frame paling atas yang berjalan. Frame di bawahnya menunggu.\n\nDi program ini, baris 10 menaruh frame `area`. Baris 2 di dalamnya menaruh frame `square`. `square` mengembalikan 16 lalu dilepas, baru `area` menghitung 32. Outputnya `32`.",
          en: "Calling a method puts a frame on the stack. `return`, or the end of the method, removes it. Only the top frame runs. The frames below wait.\n\nIn this program, line 10 pushes the frame of `area`. Line 2 inside it pushes the frame of `square`. `square` returns 16 and is popped, and then `area` computes 32. The output is `32`.",
        },
        code: `int area(int side) {
    return square(side) * 2;
}

int square(int x) {
    return x * x;
}

void main() {
    IO.println(area(4));
}`,
      },
      {
        title: { id: "Setiap frame punya variabel sendiri", en: "Every frame has its own variables" },
        body: {
          id: "Pada recursion, method yang sama bisa punya banyak frame sekaligus. Masing-masing punya `n` dan `label` sendiri. Mengisi variabel di satu frame tidak mengubah frame lain.\n\nSaat `count(2)` memanggil `count(1)`, frame pertama tetap menyimpan `label` berisi `L2`. Setelah pemanggilan di dalamnya selesai, ia mencetak nilai miliknya. Jadi outputnya `L1` lalu `L2`.",
          en: "With recursion, the same method can have many frames at once. Each one has its own `n` and `label`. Assigning a variable in one frame does not change another.\n\nWhen `count(2)` calls `count(1)`, the first frame still keeps `label` as `L2`. After the inner call is done, it prints its own value. So the output is `L1` and then `L2`.",
        },
        code: `void count(int n) {
    if (n == 0) {
        return;
    }
    String label = "L" + n;
    count(n - 1);
    IO.println(label);
}

void main() {
    count(2);
}`,
      },
      {
        title: { id: "Kedalaman", en: "Depth" },
        body: {
          id: "Kedalaman adalah banyaknya frame yang ada pada saat yang sama. Ini berbeda dari jumlah pemanggilan. Seratus pemanggilan berurutan di dalam loop hanya menambah satu tingkat, karena setiap frame dilepas sebelum yang berikutnya dibuat.\n\nStack punya batas. Kalau terlalu dalam, Java berhenti dengan `StackOverflowError`. Batas pastinya tergantung komputer dan pengaturan. Di TraceLoom batasnya sekitar 400. Untuk kedalaman besar, pakai loop dengan stack buatanmu sendiri, misalnya `ArrayDeque`.",
          en: "Depth is the number of frames that exist at the same time. It is not the number of calls. A hundred calls one after another in a loop add only one level, because each frame is popped before the next one is made.\n\nThe stack has a limit. When it gets too deep, Java stops with `StackOverflowError`. The exact limit depends on the computer and its settings. In TraceLoom the limit is about 400. For large depths, use a loop with your own stack, such as an `ArrayDeque`.",
        },
      },
      {
        title: { id: "Ringkasan", en: "Summary" },
        body: {
          id: "Saat trace, gambar stack. Tambah kotak saat method dipanggil, tulis variabelnya di kotak itu, dan hapus kotaknya saat return. Lanjutkan pemanggil tepat dari titik pemanggilan.\n\nKesalahan yang sering terjadi adalah mengira `return` mengakhiri seluruh recursion. `return` hanya melepas frame paling atas. Pemanggilnya tetap ada dan lanjut bekerja. Kesalahan lain adalah mencampur variabel dari dua frame, padahal nama yang sama di frame berbeda adalah variabel yang berbeda.\n\nContoh pada `count(2)`: stack berisi `count(2)`, lalu `count(1)`, lalu `count(0)`. Frame `count(0)` dilepas lebih dulu.",
          en: "When you trace, draw the stack. Add a box when a method is called, write its variables in that box, and erase the box on return. Continue the caller from exactly where it made the call.\n\nA common mistake is thinking that `return` ends the whole recursion. `return` only removes the top frame. Its caller is still there and keeps working. Another mistake is mixing up variables of two frames, when the same name in different frames is a different variable.\n\nAn example with `count(2)`: the stack holds `count(2)`, then `count(1)`, then `count(0)`. The frame of `count(0)` is removed first.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "java-call-stack-1-order",
      prompt: predict,
      explanation: {
        id: "`wake` menunggu `cook`, dan `cook` menunggu `boil`. Yang paling atas di stack selesai lebih dulu, lalu pemanggilnya lanjut dari baris setelah pemanggilan. Karena itu urutan penutupnya kebalikan dari urutan pembukanya.",
        en: "`wake` waits for `cook`, and `cook` waits for `boil`. The frame on top of the stack finishes first, then its caller continues after the call. So the closing lines come in the reverse order of the opening lines.",
      },
      task: {
        type: "output",
        code: `void boil() {
    IO.println("boil");
}

void cook() {
    IO.println("cook in");
    boil();
    IO.println("cook out");
}

void wake() {
    IO.println("wake in");
    cook();
    boil();
    IO.println("wake out");
}

void main() {
    wake();
}`,
      },
    },
    {
      ...base,
      id: "java-call-stack-1-frames",
      prompt: {
        id: "Saat baris `IO.println(\"here\")` berjalan, frame method apa saja yang ada di atas frame `main` di call stack, dari bawah ke atas?",
        en: "When the line `IO.println(\"here\")` runs, which method frames are on the call stack above the frame of `main`, from bottom to top?",
      },
      code: `int load() {
    return 1;
}

void check() {
    IO.println("here");
}

void save() {
    check();
}

void start() {
    load();
    save();
}

void main() {
    start();
}`,
      choices: [
        {
          prompt: { id: "Isi call stack", en: "Call stack content" },
          options: [
            { id: "start, load, save, check", en: "start, load, save, check" },
            { id: "check, save, start", en: "check, save, start" },
            { id: "start, save, check", en: "start, save, check" },
            { id: "hanya check", en: "only check" },
          ],
        },
      ],
      explanation: {
        id: "`load` sudah selesai sebelum `save` dipanggil, jadi frame-nya sudah dilepas. `start` masih menunggu `save`, dan `save` masih menunggu `check`. Bagian bawah stack adalah pemanggilan yang paling awal.",
        en: "`load` finished before `save` was called, so its frame is already gone. `start` is still waiting for `save`, and `save` is waiting for `check`. The bottom of the stack is the earliest call.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "java-call-stack-1-locals",
      prompt: fill,
      explanation: {
        id: "Setiap frame punya `n` dan `mine` sendiri. Frame paling dalam sampai di baris 7 lebih dulu dengan `mine` = 100. Saat frame di bawahnya lanjut, `mine` miliknya masih 200, lalu 300.",
        en: "Every frame has its own `n` and `mine`. The deepest frame reaches line 7 first with `mine` = 100. When the frame below continues, its own `mine` is still 200, and then 300.",
      },
      task: {
        type: "trace",
        code: `int step(int n) {
    if (n == 0) {
        return 0;
    }
    int mine = n * 100;
    int below = step(n - 1);
    int out = mine + below;
    return out;
}

void main() {
    IO.println(step(3));
}`,
        checkpoints: [
          { line: 7, visit: 1, variables: ["n", "mine", "out"] },
          { line: 7, visit: 2, variables: ["n", "mine", "out"] },
          { line: 7, visit: 3, variables: ["n", "mine", "out"] },
        ],
      },
    },
    {
      ...base,
      id: "java-call-stack-1-max-depth",
      prompt: {
        id: "Saat `walk(6)` dijalankan, berapa paling banyak frame `walk` yang berada di call stack pada saat yang sama?",
        en: "When `walk(6)` runs, what is the largest number of `walk` frames on the call stack at the same time?",
      },
      code: `void walk(int n) {
    if (n <= 1) {
        return;
    }
    walk(n - 1);
    walk(n - 2);
}

void main() {
    walk(6);
}`,
      choices: [
        {
          prompt: { id: "Kedalaman maksimum", en: "Maximum depth" },
          options: [
            { id: "3", en: "3" },
            { id: "6", en: "6" },
            { id: "13", en: "13" },
            { id: "25", en: "25" },
          ],
        },
      ],
      explanation: {
        id: "Jalur terdalam adalah `walk(6)`, `walk(5)`, `walk(4)`, `walk(3)`, `walk(2)`, `walk(1)`, yaitu 6 frame. Total pemanggilannya 25, tetapi cabang kedua baru mulai setelah cabang pertama dilepas. Kedalaman berbeda dari jumlah pemanggilan.",
        en: "The deepest path is `walk(6)`, `walk(5)`, `walk(4)`, `walk(3)`, `walk(2)`, `walk(1)`, which is 6 frames. There are 25 calls in total, but the second branch starts only after the first one is popped. Depth is not the number of calls.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "java-call-stack-1-own-stack",
      prompt: {
        id: "Program ini menghitung tanpa recursion, memakai stack sendiri sebagai pengganti frame. `push` menaruh di atas, `pop` mengambil dari atas, dan bagian atas ditulis paling kiri. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "This program computes without recursion, using its own stack in place of frames. `push` puts on top, `pop` takes from the top, and the top is written leftmost. Fill in the variables right after the given line has run.",
      },
      explanation: {
        id: "Loop pertama menaruh 5, 4, 3, 2, seperti pemanggilan yang menumpuk, sehingga 2 ada di atas. Loop kedua mengambil dari atas, jadi urutannya 2, 3, 4, 5. `result` menjadi 2, 6, 24, lalu 120.",
        en: "The first loop pushes 5, 4, 3, 2, like calls piling up, so 2 is on top. The second loop takes from the top, so the order is 2, 3, 4, 5. `result` becomes 2, 6, 24 and then 120.",
      },
      task: {
        type: "trace",
        code: `void main() {
    Deque<Integer> stack = new ArrayDeque<>();
    for (int n = 5; n > 1; n--) {
        stack.push(n);
    }
    int result = 1;
    while (!stack.isEmpty()) {
        int n = stack.pop();
        result *= n;
        IO.println(result);
    }
}`,
        checkpoints: [
          { line: 9, visit: 1, variables: ["stack", "result"] },
          { line: 9, visit: 3, variables: ["stack", "result"] },
          { line: 9, visit: 4, variables: ["stack", "result"] },
        ],
      },
    },
    {
      ...base,
      id: "java-call-stack-1-nesting",
      prompt: {
        id: "Lengkapi `depth(Object value)` agar mengembalikan tingkat list bersarang yang paling dalam. Angka bernilai 0, list kosong bernilai 1, dan list lain bernilai 1 ditambah kedalaman terbesar isinya. `value instanceof List<?> list` bernilai `true` jika `value` adalah list, dan memberinya nama `list`. Kedalaman paling banyak 50.",
        en: "Complete `depth(Object value)` so it returns how deeply lists are nested. A number has depth 0, an empty list has depth 1, and any other list has 1 plus the largest depth among its elements. `value instanceof List<?> list` is `true` when `value` is a list, and names it `list`. The depth is at most 50.",
      },
      starter: `int depth(Object value) {
    return 0;
}`,
      solution: `int depth(Object value) {
    if (value instanceof List<?> list) {
        int deepest = 0;
        for (Object item : list) {
            deepest = Math.max(deepest, depth(item));
        }
        return deepest + 1;
    }
    return 0;
}`,
      explanation: {
        id: "Setiap tingkat list menambah satu frame, dan setiap frame menyimpan `deepest` miliknya. Ambil yang terbesar dari anak-anaknya, bukan jumlahnya. Menjumlahkan akan salah untuk list yang punya beberapa anak list.",
        en: "Every level of lists adds one frame, and each frame keeps its own `deepest`. Take the largest of the children, not their sum. Adding them would be wrong for a list with several inner lists.",
      },
      task: {
        type: "code",
        tests: [
          { call: "depth(List.of(1, List.of(2, List.of(3))))", expected: "3" },
          { call: "depth(7)", expected: "0" },
          { call: "depth(List.of())", expected: "1", hidden: true },
          { call: "depth(List.of(List.of(1), List.of(2), List.of(3)))", expected: "2", hidden: true },
          { call: "depth(List.of(List.of(), List.of(List.of(List.of())), 4))", expected: "4", hidden: true },
        ],
      },
    },
  ],
};
