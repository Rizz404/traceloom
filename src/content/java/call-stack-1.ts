import type { LevelContent } from "../types";
import { varying } from "../vary";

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
    {
      ...base,
      id: "java-call-stack-1-return-one-frame",
      prompt: predict,
      ...varying(
        [5, 3],
        (int) => [int(1, 9), int(2, 4)],
        ([start, steps]) => ({
          explanation: {
            id: `\`return\` di \`climb(${start + steps})\` hanya melepas frame itu. ${steps} frame di bawahnya masih menunggu dan lanjut satu per satu, dari ${start + steps - 1} turun ke ${start}. end baru dicetak setelah semuanya dilepas.`,
            en: `The \`return\` in \`climb(${start + steps})\` removes only that frame. The ${steps} frames below are still waiting and continue one by one, from ${start + steps - 1} down to ${start}. end is printed only after all of them are popped.`,
          },
          task: {
            type: "output",
            code: `void climb(int n) {
    if (n == ${start + steps}) {
        IO.println("top " + n);
        return;
    }
    climb(n + 1);
    IO.println("left " + n);
}

void main() {
    climb(${start});
    IO.println("end");
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-call-stack-1-copy-and-shared",
      prompt: predict,
      ...varying(
        [30],
        (int) => [int(4, 40)],
        ([start]) => ({
          explanation: {
            id: `\`total\` adalah parameter \`int\`, jadi setiap frame punya salinannya sendiri: ${start + 3}, ${start + 5}, ${start + 6}. Saat frame kembali, masing-masing mencetak miliknya, dari yang terdalam. \`first\` tetap ${start}. Hanya list \`seen\` yang dipakai bersama, jadi ketiga nilai terkumpul di sana.`,
            en: `\`total\` is an \`int\` parameter, so every frame has its own copy: ${start + 3}, ${start + 5}, ${start + 6}. As the frames return, each prints its own, deepest first. \`first\` stays ${start}. Only the list \`seen\` is shared, so all three values collect there.`,
          },
          task: {
            type: "output",
            code: `void visit(List<Integer> seen, int n, int total) {
    if (n == 0) {
        return;
    }
    total += n;
    seen.add(total);
    visit(seen, n - 1, total);
    IO.println(total);
}

void main() {
    List<Integer> seen = new ArrayList<>();
    int first = ${start};
    visit(seen, 3, first);
    IO.println(first);
    IO.println(seen);
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-call-stack-1-loop-position",
      prompt: predict,
      ...varying(
        [6, 3, 0],
        (int) => {
          const width = int(3, 4);
          return [int(1, 9), width, int(0, width - 2)];
        },
        ([from, width, at]) => ({
          explanation: {
            id: `Frame pertama berhenti sementara di \`i\` = ${from + at} selama \`visit(2)\` berjalan dengan \`i\` miliknya sendiri, dari ${from} sampai ${from + width - 1}. Setelah frame itu dilepas, frame pertama lanjut ke \`i\` = ${from + at + 1}. Loop-nya tidak mulai ulang dan tidak ikut selesai.`,
            en: `The first frame pauses at \`i\` = ${from + at} while \`visit(2)\` runs with its own \`i\`, from ${from} to ${from + width - 1}. After that frame is popped, the first frame goes on with \`i\` = ${from + at + 1}. Its loop neither restarts nor ends with the inner one.`,
          },
          task: {
            type: "output",
            code: `void visit(int level) {
    for (int i = ${from}; i < ${from + width}; i++) {
        IO.println(level + " " + i);
        if (level == 1 && i == ${from + at}) {
            visit(2);
        }
    }
}

void main() {
    visit(1);
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-call-stack-1-trace-depth-counter",
      prompt: {
        id: "`depth` naik saat frame dibuat dan turun saat frame selesai. `depth` dan `peak` ditulis di luar method, jadi semua frame memakainya bersama. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. `n` milik frame yang menjalankan baris itu.",
        en: "`depth` goes up when a frame is made and down when it finishes. `depth` and `peak` are declared outside the methods, so all frames share them. Fill in the variables right after the given line has run. `n` belongs to the frame that runs the line.",
      },
      ...varying(
        [4, 1],
        (int) => [int(2, 9), int(1, 5)],
        ([step, stop]) => ({
          explanation: {
            id: `Frame yang selesai pertama adalah yang terdalam, \`n\` = ${stop}: \`depth\` turun dari 4 ke 3, tetapi \`peak\` tetap 4. \`n\` = ${stop + step} baru selesai setelah kedua anaknya (\`depth\` 2), begitu juga \`n\` = ${stop + 2 * step} (\`depth\` 1). Cabang kedua milik akar kemudian naik lagi, sehingga \`depth\` tidak hanya turun.`,
            en: `The first frame to finish is the deepest one, \`n\` = ${stop}: \`depth\` drops from 4 to 3, but \`peak\` stays 4. \`n\` = ${stop + step} finishes only after both of its children (\`depth\` 2), and so does \`n\` = ${stop + 2 * step} (\`depth\` 1). The second branch of the root then goes up again, so \`depth\` does not only fall.`,
          },
          task: {
            type: "trace",
            code: `int depth = 0;
int peak = 0;

void walk(int n) {
    depth++;
    peak = Math.max(peak, depth);
    if (n > ${stop}) {
        walk(n - ${step});
        walk(n - ${2 * step});
    }
    depth--;
}

void main() {
    walk(${stop + 3 * step});
    IO.println(peak);
}`,
            checkpoints: [
              { line: 11, visit: 1, variables: ["n", "depth", "peak"] },
              { line: 11, visit: 3, variables: ["n", "depth", "peak"] },
              { line: 11, visit: 5, variables: ["n", "depth", "peak"] },
              { line: 11, visit: 6, variables: ["n", "depth", "peak"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-call-stack-1-trace-same-name",
      prompt: {
        id: "Ada tiga variabel bernama `x`. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan, milik frame yang menjalankan baris itu.",
        en: "There are three variables called `x`. Fill in the variables right after the given line has run, for the frame that runs it.",
      },
      ...varying(
        [3, 5],
        (int) => [int(2, 9), int(2, 9)],
        ([first, add]) => ({
          explanation: {
            id: `Di \`inner\`, \`x\` menjadi ${2 * (first + add)}, tetapi \`x\` milik \`middle\` tetap ${first + add}. Karena itu \`total\` di \`middle\` menambahkan ${first + add}, bukan ${2 * (first + add)}. \`x\` milik \`main\` tidak pernah berubah, tetap ${first}.`,
            en: `In \`inner\`, \`x\` becomes ${2 * (first + add)}, but the \`x\` of \`middle\` stays ${first + add}. So \`total\` in \`middle\` adds ${first + add}, not ${2 * (first + add)}. The \`x\` of \`main\` never changes and stays ${first}.`,
          },
          task: {
            type: "trace",
            code: `int inner(int x) {
    x = x * 2;
    return x + 1;
}

int middle(int x) {
    x = x + ${add};
    int got = inner(x);
    int total = got + x;
    return total;
}

void main() {
    int x = ${first};
    int result = middle(x);
    IO.println(x + " " + result);
}`,
            checkpoints: [
              { line: 2, visit: 1, variables: ["x"] },
              { line: 9, visit: 1, variables: ["x", "got", "total"] },
              { line: 16, visit: 1, variables: ["x", "result"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-call-stack-1-loop-calls",
      prompt: { id: "Jawab dua pertanyaan tentang `run()`. Frame `main` tidak dihitung.", en: "Answer two questions about `run()`. The frame of `main` is not counted." },
      code: `int inner(int i) {
    return i;
}

int outer(int i) {
    return inner(i) + 1;
}

int run() {
    int total = 0;
    for (int i = 0; i < 500; i++) {
        total += outer(i);
    }
    return total;
}

void main() {
    run();
}`,
      choices: [
        {
          prompt: { id: "Paling banyak berapa frame ada di call stack pada saat yang sama?", en: "At most how many frames are on the call stack at the same time?" },
          options: [
            { id: "2", en: "2" },
            { id: "3", en: "3" },
            { id: "501", en: "501" },
            { id: "1001", en: "1001" },
          ],
        },
        {
          prompt: { id: "Berapa frame yang dibuat seluruhnya?", en: "How many frames are made in total?" },
          options: [
            { id: "3", en: "3" },
            { id: "501", en: "501" },
            { id: "1001", en: "1001" },
            { id: "1500", en: "1500" },
          ],
        },
      ],
      explanation: {
        id: "Paling banyak ada `run`, `outer`, dan `inner`, karena frame `outer` dan `inner` dilepas sebelum putaran berikutnya. Totalnya 1 frame `run` ditambah 500 frame `outer` dan 500 frame `inner`, yaitu 1001. Banyaknya pemanggilan tidak menentukan kedalaman.",
        en: "At most `run`, `outer` and `inner` are there, because the `outer` and `inner` frames are popped before the next round. In total there is 1 `run` frame plus 500 `outer` and 500 `inner` frames, 1001. The number of calls does not decide the depth.",
      },
      task: { type: "choice", answers: [1, 2] },
    },
    {
      ...base,
      id: "java-call-stack-1-which-overflows",
      prompt: {
        id: "Di TraceLoom, call stack hanya muat sekitar 400 pemanggilan bersarang. Pemanggilan mana yang berhenti dengan `StackOverflowError`?",
        en: "In TraceLoom the call stack holds only about 400 nested calls. Which call stops with `StackOverflowError`?",
      },
      code: `int down(int n) {
    if (n == 0) {
        return 0;
    }
    return down(n - 1);
}

int half(int n) {
    if (n == 0) {
        return 0;
    }
    return half(n / 2);
}

void tree(int n) {
    if (n == 0) {
        return;
    }
    tree(n - 1);
    tree(n - 1);
}

int step(int i) {
    return i;
}

void many(int n) {
    for (int i = 0; i < n; i++) {
        step(i);
    }
}

void main() {}`,
      choices: [
        {
          prompt: { id: "Pemanggilan", en: "Call" },
          options: [
            { id: "`half(100000)`", en: "`half(100000)`" },
            { id: "`tree(12)`", en: "`tree(12)`" },
            { id: "`down(1000)`", en: "`down(1000)`" },
            { id: "`many(5000)`", en: "`many(5000)`" },
          ],
        },
      ],
      explanation: {
        id: "`down(1000)` menumpuk 1001 frame. `half(100000)` hanya sekitar 18 frame karena `n` dibagi dua. `tree(12)` membuat ribuan pemanggilan, tetapi paling dalam hanya 13 frame. `many(5000)` tidak pernah lebih dari 2 frame.",
        en: "`down(1000)` stacks 1001 frames. `half(100000)` needs only about 18 frames because `n` is halved. `tree(12)` makes thousands of calls, but is at most 13 frames deep. `many(5000)` is never more than 2 frames.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "java-call-stack-1-fix-shared-variable",
      prompt: {
        id: "`sumSquares(int n)` harus mengembalikan 1*1 + 2*2 + ... + n*n secara rekursif, dengan `n` dari 0 sampai 100. Untuk `n` = 0 hasilnya 0. Hasil kode ini salah. Cari dan perbaiki.",
        en: "`sumSquares(int n)` must return 1*1 + 2*2 + ... + n*n with recursion, where `n` is from 0 to 100. For `n` = 0 the result is 0. This code gives wrong results. Find the bug and fix it.",
      },
      starter: `int current = 0;

int sumSquares(int n) {
    if (n == 0) {
        return 0;
    }
    current = n * n;
    int rest = sumSquares(n - 1);
    return current + rest;
}`,
      solution: `int sumSquares(int n) {
    if (n == 0) {
        return 0;
    }
    int current = n * n;
    int rest = sumSquares(n - 1);
    return current + rest;
}`,
      explanation: {
        id: "`current` di luar method hanya satu untuk semua frame. Pemanggilan yang lebih dalam menimpanya, sehingga saat kembali semua frame membaca 1. Jadikan `current` variabel lokal, supaya setiap frame menyimpan nilainya sendiri.",
        en: "The `current` outside the method is one variable for all frames. Deeper calls overwrite it, so on the way back every frame reads 1. Make `current` a local variable, so each frame keeps its own value.",
      },
      task: {
        type: "code",
        tests: [
          { call: "sumSquares(3)", expected: "14" },
          { call: "sumSquares(1)", expected: "1" },
          { call: "sumSquares(0)", expected: "0", hidden: true },
          { call: "sumSquares(5)", expected: "55", hidden: true },
          { call: "sumSquares(100)", expected: "338350", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-call-stack-1-open-frames",
      prompt: {
        id: "`events` adalah catatan pemanggilan secara berurutan. String `\"return\"` berarti frame paling atas selesai. String lain adalah nama method yang dipanggil. Lengkapi `openFrames(List<String> events)` agar mengembalikan `List<String>` berisi nama frame yang masih ada di call stack, dari bawah ke atas. `\"return\"` saat stack kosong diabaikan. Bandingkan string dengan `equals`. `events` boleh kosong dan berisi paling banyak 100 string.",
        en: "`events` is a log of calls in order. The string `\"return\"` means the top frame finishes. Any other string is the name of a method that is called. Complete `openFrames(List<String> events)` so it returns a `List<String>` with the names of the frames still on the call stack, from bottom to top. A `\"return\"` on an empty stack is ignored. Compare strings with `equals`. `events` may be empty and holds at most 100 strings.",
      },
      starter: `List<String> openFrames(List<String> events) {
    return new ArrayList<>();
}`,
      solution: `List<String> openFrames(List<String> events) {
    List<String> stack = new ArrayList<>();
    for (String event : events) {
        if (!event.equals("return")) {
            stack.add(event);
        } else if (!stack.isEmpty()) {
            stack.removeLast();
        }
    }
    return stack;
}`,
      explanation: {
        id: "Pemanggilan menaruh nama di atas, `\"return\"` melepas yang paling atas, yaitu yang paling baru dan belum selesai. Membuang dari bawah atau mencari nama tertentu akan salah saat method yang sama muncul lebih dari sekali.",
        en: "A call puts a name on top, and `\"return\"` removes the top one, which is the newest unfinished one. Removing from the bottom or looking for a certain name goes wrong when the same method appears more than once.",
      },
      task: {
        type: "code",
        tests: [
          { call: 'openFrames(List.of("main", "load", "return", "save"))', expected: 'List.of("main", "save")' },
          { call: 'openFrames(List.of("a", "b", "c"))', expected: 'List.of("a", "b", "c")' },
          { call: "openFrames(List.of())", expected: "List.of()", hidden: true },
          { call: 'openFrames(List.of("return", "a"))', expected: 'List.of("a")', hidden: true },
          { call: 'openFrames(List.of("f", "g", "f", "return", "return"))', expected: 'List.of("f")', hidden: true },
        ],
      },
    },
  ],
};
