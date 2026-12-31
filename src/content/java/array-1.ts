import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "array-1" };
const predict = {
  id: "Tulis semua output program, satu baris per IO.println().",
  en: "Write everything the program prints, one line per IO.println().",
};

export const array1: LevelContent = {
  lesson: {
    level: "array-1",
    sections: [
      {
        title: { id: "Array seperti deretan loker", en: "An array is like a row of lockers" },
        body: {
          id: "Bayangkan deretan loker bernomor. Setiap loker menyimpan satu barang, dan kamu bisa langsung membuka loker nomor tertentu tanpa membuka yang lain.\n\nArray bekerja seperti itu. Semua elemennya punya type yang sama, misalnya `String[]` berisi string dan `int[]` berisi angka bulat. Setiap posisi punya nomor yang disebut index. Index dimulai dari 0, bukan 1.\n\n`colors.length` memberi banyaknya elemen, tanpa tanda kurung. Jadi index terakhir adalah `colors.length - 1`. Membaca index di luar jangkauan, misalnya `colors[3]` pada array tiga elemen, menghentikan program dengan `ArrayIndexOutOfBoundsException`.",
          en: "Picture a row of numbered lockers. Each locker holds one thing, and you can open a certain locker directly without opening the others.\n\nAn array works like that. All its elements have the same type, for example `String[]` holds strings and `int[]` holds whole numbers. Each position has a number called an index. Indexes start at 0, not 1.\n\n`colors.length` gives the number of elements, without parentheses. So the last index is `colors.length - 1`. Reading an index out of range, such as `colors[3]` on an array of three elements, stops the program with an `ArrayIndexOutOfBoundsException`.",
        },
        code: `void main() {
    String[] colors = {"red", "green", "blue"};
    IO.println(colors[0]);
    IO.println(colors.length);
    IO.println(colors[colors.length - 1]);
}`,
      },
      {
        title: { id: "Membuat, mengubah, dan menelusuri", en: "Creating, updating and traversing" },
        body: {
          id: "`new int[3]` membuat array dengan tiga elemen yang semuanya 0. Panjang array tidak bisa berubah setelah dibuat.\n\nUntuk mengubah sebuah elemen, tulis index-nya di sisi kiri, misalnya `values[1] = 8`. Elemen lain tidak berubah. `Arrays.toString(values)` mengubah isi array menjadi teks seperti `[0, 8, 0]`. Tanpa itu, yang tercetak hanya kode aneh, bukan isinya.\n\nTraversal berarti mengunjungi elemen satu per satu. Jika hanya butuh nilainya, tulis `for (int value : values)`. Jika butuh index, tulis `for (int i = 0; i < values.length; i++)`.",
          en: "`new int[3]` creates an array of three elements that are all 0. The length of an array cannot change after it is created.\n\nTo change an element, put its index on the left side, for example `values[1] = 8`. The other elements do not change. `Arrays.toString(values)` turns the contents into text such as `[0, 8, 0]`. Without it, only an odd code is printed, not the contents.\n\nTraversal means visiting the elements one by one. If you only need the values, write `for (int value : values)`. If you need the index, write `for (int i = 0; i < values.length; i++)`.",
        },
        code: `void main() {
    int[] values = new int[3];
    values[1] = 8;
    IO.println(Arrays.toString(values));
    for (int value : values) {
        IO.println(value);
    }
}`,
      },
      {
        title: { id: "Contoh trace: continue dan break", en: "Worked trace: continue and break" },
        body: {
          id: "`continue` melompat langsung ke putaran berikutnya. `break` mengakhiri loop. Posisi `IO.println` terhadap keduanya menentukan apakah baris itu berjalan.\n\nPada `i = 0`, `n` bernilai 2. Baris 5 salah, baris 6 mencetak `start 2`, baris 7 salah, lalu baris 8 mencetak `end 2`.\n\nPada `i = 1`, `n` bernilai 5. Baris 5 benar, jadi `continue` melewati baris 6 sampai 8. Pada `i = 2`, `n` bernilai 9. Baris 6 mencetak `start 9` dulu, baru baris 7 menghentikan loop. Elemen terakhir tidak pernah dibaca, lalu baris 10 mencetak `done`.",
          en: "`continue` jumps straight to the next round. `break` ends the loop. Where an `IO.println` sits compared to these two decides whether it runs.\n\nAt `i = 0`, `n` is 2. Line 5 is false, line 6 prints `start 2`, line 7 is false, then line 8 prints `end 2`.\n\nAt `i = 1`, `n` is 5. Line 5 is true, so `continue` skips lines 6 to 8. At `i = 2`, `n` is 9. Line 6 prints `start 9` first, and only then line 7 stops the loop. The last element is never read, then line 10 prints `done`.",
        },
        code: `void main() {
    int[] values = {2, 5, 9, 4};
    for (int i = 0; i < values.length; i++) {
        int n = values[i];
        if (n == 5) continue;
        IO.println("start " + n);
        if (n == 9) break;
        IO.println("end " + n);
    }
    IO.println("done");
}`,
      },
      {
        title: { id: "Biaya akses dan pencarian", en: "Cost of access and search" },
        body: {
          id: "Membaca `values[i]` adalah O(1). Komputer menghitung posisi elemen dari index, jadi array berisi 10 atau satu juta elemen dibaca sama cepatnya.\n\nMencari sebuah nilai berbeda. Kamu harus memeriksa elemen satu per satu dengan loop. Jika nilainya ada di akhir atau tidak ada sama sekali, semua `n` elemen diperiksa. Jadi kasus terburuknya O(n).",
          en: "Reading `values[i]` is O(1). The computer computes the position of an element from its index, so an array with 10 or a million elements is read equally fast.\n\nSearching for a value is different. You have to check the elements one by one with a loop. If the value is at the end or not there at all, all `n` elements are checked. So the worst case is O(n).",
        },
      },
      {
        title: { id: "Kesalahan umum dan ringkasan", en: "Common mistakes and summary" },
        body: {
          id: "Kesalahan pertama: menganggap elemen pertama ada di index 1. Kedua: membaca `values[values.length]`, yang selalu berada di luar array. Ketiga: tertukar antara index `i` dan nilai `values[i]`.\n\nSaat menelusuri loop, buat tabel berisi `i`, `values[i]`, dan variabel yang berubah. Tandai setiap `continue` dan `break`, lalu cek `IO.println` mana yang ada sebelum dan sesudahnya.",
          en: "First mistake: thinking the first element is at index 1. Second: reading `values[values.length]`, which is always outside the array. Third: mixing up the index `i` and the value `values[i]`.\n\nWhen you trace a loop, make a table with `i`, `values[i]` and the variables that change. Mark every `continue` and `break`, then check which `IO.println` calls come before and after them.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "java-array-1-index-basics",
      prompt: predict,
      explanation: {
        id: "Index dimulai dari 0, jadi `fruits[1]` adalah banana dan `fruits[fruits.length - 1]` adalah elemen terakhir, kiwi. Mengganti `fruits[0]` tidak mengubah `length`. Array `int` baru berisi 0 di setiap posisi, bukan kosong. Kesalahan umum adalah menganggap index pertama itu 1.",
        en: "Indexes start at 0, so `fruits[1]` is banana and `fruits[fruits.length - 1]` is the last element, kiwi. Replacing `fruits[0]` does not change `length`. A new `int` array holds 0 at every position, it is not empty. The common mistake is to think the first index is 1.",
      },
      task: {
        type: "output",
        code: `void main() {
    String[] fruits = {"apple", "banana", "cherry", "kiwi"};
    IO.println(fruits[1]);
    IO.println(fruits[fruits.length - 1]);
    fruits[0] = "mango";
    IO.println(fruits[0] + " " + fruits.length);
    int[] counts = new int[3];
    IO.println(counts[2]);
}`,
      },
    },
    {
      ...base,
      id: "java-array-1-running-total",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2, 3].",
        en: "Fill in the variables right after the given line has run. Write an array like [1, 2, 3].",
      },
      ...varying(
        [3, 2, 6],
        (int) => [int(1, 9), int(1, 9), int(1, 9)],
        ([a, b, c]) => ({
          explanation: {
            id: `Setiap putaran menimpa \`data[i]\` dengan jumlahnya dan elemen sebelumnya. Elemen sebelumnya sudah diperbarui, jadi putaran kedua memakai ${a + b}, bukan ${b}. Di situlah banyak orang salah hitung.`,
            en: `Each round overwrites \`data[i]\` with its sum with the element before it. That element was already updated, so the second round uses ${a + b}, not ${b}. This is where many people miscount.`,
          },
          task: {
            type: "trace",
            code: `void main() {
    int[] data = {${a}, ${b}, ${c}};
    for (int i = 1; i < data.length; i++) {
        data[i] = data[i] + data[i - 1];
    }
    IO.println(data[2]);
}`,
            checkpoints: [
              { line: 4, visit: 1, variables: ["i", "data"] },
              { line: 4, visit: 2, variables: ["i", "data"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-array-1-loop-control",
      prompt: predict,
      ...varying(
        [4, -2, 7, 9],
        (int) => [int(1, 3), int(-9, -1), int(4, 6), int(7, 9)],
        ([a, negative, b, last]) => ({
          explanation: {
            id: `Untuk ${negative}, \`continue\` melompati kedua \`IO.println\`. Untuk 0, baris see berjalan dulu karena ada sebelum \`break\`, tetapi baris ok tidak. Angka ${last} tidak pernah diperiksa, dan done tetap dicetak karena ada di luar loop.`,
            en: `For ${negative}, \`continue\` skips both \`IO.println\` calls. For 0, the see line runs first because it comes before \`break\`, but the ok line does not. The ${last} is never checked, and done is still printed because it is outside the loop.`,
          },
          task: {
            type: "output",
            code: `void main() {
    int[] nums = {${a}, ${negative}, ${b}, 0, ${last}};
    for (int i = 0; i < nums.length; i++) {
        if (nums[i] < 0) continue;
        IO.println("see " + nums[i]);
        if (nums[i] == 0) break;
        IO.println("ok " + i);
    }
    IO.println("done");
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-array-1-backward",
      prompt: predict,
      explanation: {
        id: "Kondisi `i > 0` membuat loop berhenti sebelum index 0, jadi huruf p terlewat dan `word` berisi srq. Loop tidak mengubah array, sehingga `Arrays.toString` mencetak keempat elemen dalam urutan asal. Untuk ikut membaca index 0, kondisinya harus `i >= 0`.",
        en: "The condition `i > 0` stops the loop before index 0, so the letter p is missed and `word` is srq. The loop does not change the array, so `Arrays.toString` prints all four elements in their original order. To read index 0 too, the condition must be `i >= 0`.",
      },
      task: {
        type: "output",
        code: `void main() {
    String[] letters = {"p", "q", "r", "s"};
    String word = "";
    for (int i = letters.length - 1; i > 0; i--) {
        word += letters[i];
    }
    IO.println(word);
    IO.println(letters[letters.length - 1]);
    IO.println(Arrays.toString(letters));
}`,
      },
    },
    {
      ...base,
      id: "java-array-1-cost",
      prompt: {
        id: "Sebuah array berisi n angka acak. n bisa sangat besar. Pilih biaya waktu terburuk untuk tiap operasi.",
        en: "An array holds n numbers in random order. n can be very large. Pick the worst-case time cost of each operation.",
      },
      choices: [
        {
          prompt: { id: "Membaca `values[n - 1]`", en: "Reading `values[n - 1]`" },
          options: [
            { id: "O(1)", en: "O(1)" },
            { id: "O(n)", en: "O(n)" },
            { id: "O(n²)", en: "O(n²)" },
          ],
        },
        {
          prompt: { id: "Mencari angka 7 dengan loop", en: "Searching for the number 7 with a loop" },
          options: [
            { id: "O(1)", en: "O(1)" },
            { id: "O(n)", en: "O(n)" },
            { id: "O(n²)", en: "O(n²)" },
          ],
        },
      ],
      explanation: {
        id: "Posisi sebuah index bisa dihitung langsung, jadi membaca elemen terakhir sama cepatnya dengan elemen pertama. Mencari nilai berarti memeriksa elemen satu per satu, dan pada kasus terburuk semua n elemen diperiksa.",
        en: "The position of an index can be computed directly, so reading the last element is as fast as reading the first. Searching for a value means checking elements one by one, and in the worst case all n are checked.",
      },
      task: { type: "choice", answers: [0, 1] },
    },
    {
      ...base,
      id: "java-array-1-last-position",
      prompt: {
        id: "Tulis `lastPosition(values, target)` yang mengembalikan index terakhir tempat `target` muncul di `values`, atau -1 jika tidak ada. Array bisa kosong. Gunakan loop.",
        en: "Write `lastPosition(values, target)`, which returns the last index where `target` appears in `values`, or -1 if it does not appear. The array may be empty. Use a loop.",
      },
      starter: `int lastPosition(int[] values, int target) {
    return 0;
}`,
      solution: `int lastPosition(int[] values, int target) {
    for (int i = values.length - 1; i >= 0; i--) {
        if (values[i] == target) return i;
    }
    return -1;
}`,
      explanation: {
        id: "Menelusuri dari belakang membuat temuan pertama otomatis menjadi index terakhir. Kondisinya harus `i >= 0` supaya index 0 ikut diperiksa, dan `return -1` harus berada di luar loop.",
        en: "Walking from the back makes the first hit the last index. The condition must be `i >= 0` so that index 0 is checked too, and `return -1` must be outside the loop.",
      },
      task: {
        type: "code",
        tests: [
          { call: "lastPosition(new int[]{5, 2, 5, 1}, 5)", expected: "2" },
          { call: "lastPosition(new int[]{1, 2, 3}, 9)", expected: "-1" },
          { call: "lastPosition(new int[]{}, 1)", expected: "-1", hidden: true },
          { call: "lastPosition(new int[]{8, 3}, 8)", expected: "0", hidden: true },
          { call: "lastPosition(new int[]{4, 4, 4}, 4)", expected: "2", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-array-1-picked-index",
      prompt: predict,
      ...varying(
        [18, 44, 53, 77, 1, 2],
        (int) => [int(10, 30), int(31, 50), int(51, 70), int(71, 99), int(0, 3), int(1, 3)],
        ([a, b, c, d, p, step]) => {
          const scores = [a, b, c, d];
          const q = (p + step) % 4;
          return {
            explanation: {
              id: `\`picks[0]\` berisi ${p}, jadi baris pertama output adalah \`scores[${p}]\`, yaitu ${scores[p]}. \`picks[1]\` berisi ${q}, jadi baris kedua adalah ${scores[q]}. Baris terakhir membaca \`picks[1]\` sendiri, sehingga yang tercetak ${q}, bukan elemen \`scores\`.`,
              en: `\`picks[0]\` holds ${p}, so the first output line is \`scores[${p}]\`, which is ${scores[p]}. \`picks[1]\` holds ${q}, so the second line is ${scores[q]}. The last line reads \`picks[1]\` itself, so it prints ${q}, not an element of \`scores\`.`,
            },
            task: {
              type: "output",
              code: `void main() {
    int[] scores = {${a}, ${b}, ${c}, ${d}};
    int[] picks = {${p}, ${q}};
    IO.println(scores[picks[0]]);
    IO.println(scores[picks[1]]);
    IO.println(picks[picks.length - 1]);
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-array-1-loop-variable",
      prompt: predict,
      ...varying(
        [5, 2, 7],
        (int) => [int(2, 9), int(2, 9), int(2, 9)],
        ([a, b, c]) => ({
          explanation: {
            id: `\`n\` hanya menerima salinan nilai, jadi mengubah \`n\` tidak mengubah array. Baris pertama output tetap \`[${a}, ${b}, ${c}]\`. Loop kedua menulis lewat \`nums[i]\`, sehingga setiap elemen benar-benar naik 1.`,
            en: `\`n\` only receives a copy of the value, so changing \`n\` does not change the array. The first output line is still \`[${a}, ${b}, ${c}]\`. The second loop writes through \`nums[i]\`, so every element really goes up by 1.`,
          },
          task: {
            type: "output",
            code: `void main() {
    int[] nums = {${a}, ${b}, ${c}};
    for (int n : nums) {
        n = n * 10;
    }
    IO.println(Arrays.toString(nums));
    for (int i = 0; i < nums.length; i++) {
        nums[i] = nums[i] + 1;
    }
    IO.println(Arrays.toString(nums));
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-array-1-write-past-end",
      prompt: { id: "Kali ini program menulis ke index yang belum ada. Apa yang terjadi?", en: "This time the program writes to an index that does not exist yet. What happens?" },
      code: `void main() {
    int[] seats = {5, 8};
    seats[0] = 3;
    seats[2] = 1;
    IO.println(seats.length);
}`,
      choices: [
        {
          prompt: { id: "Hasil", en: "Result" },
          options: [
            { id: "Mencetak 3", en: "Prints 3" },
            { id: "Mencetak 2", en: "Prints 2" },
            { id: "Error saat berjalan di baris 4", en: "Error while running on line 4" },
            { id: "Error kompilasi", en: "Compile error" },
          ],
        },
      ],
      explanation: {
        id: "Panjang array tetap 2, jadi index yang ada hanya 0 dan 1. Kompilasi berhasil, tetapi baris 4 program menulis ke index 2 dan menimbulkan `ArrayIndexOutOfBoundsException`. Menulis lewat index tidak pernah memperpanjang array.",
        en: "The length of the array stays 2, so the only indexes are 0 and 1. It compiles, but line 4 of the program writes to index 2 and raises `ArrayIndexOutOfBoundsException`. Writing through an index never makes an array longer.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "java-array-1-swap",
      prompt: predict,
      ...varying(
        [31, 72],
        (int) => [int(10, 49), int(50, 99)],
        ([a, b]) => ({
          explanation: {
            id: `Di \`pair\`, penugasan pertama menimpa ${a} dengan ${b}. Penugasan berikutnya menyalin ${b} kembali, jadi hasilnya ${b} ${b}. Di \`other\`, nilai ${a} disimpan dulu di \`keep\`, sehingga hasilnya benar-benar tertukar: ${b} ${a}.`,
            en: `In \`pair\`, the first assignment overwrites ${a} with ${b}. The next one copies ${b} back, so the result is ${b} ${b}. In \`other\`, ${a} is saved in \`keep\` first, so the values are really swapped: ${b} ${a}.`,
          },
          task: {
            type: "output",
            code: `void main() {
    int[] pair = {${a}, ${b}};
    pair[0] = pair[1];
    pair[1] = pair[0];
    IO.println(pair[0] + " " + pair[1]);
    int[] other = {${a}, ${b}};
    int keep = other[0];
    other[0] = other[1];
    other[1] = keep;
    IO.println(other[0] + " " + other[1]);
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-array-1-shift-left",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2, 3].",
        en: "Fill in the variables right after the given line has run. Write an array like [1, 2, 3].",
      },
      ...varying(
        [7, 12, 21, 38],
        (int) => [int(1, 9), int(10, 19), int(20, 29), int(30, 39)],
        ([a, b, c, d]) => ({
          explanation: {
            id: `Setiap putaran menyalin elemen di kanan ke index \`i\`. Nilai ${a} hilang di putaran pertama. Elemen terakhir tidak ditimpa apa pun, jadi ${d} muncul dua kali di akhir.`,
            en: `Each round copies the element on the right into index \`i\`. The value ${a} is lost in the first round. Nothing overwrites the last element, so ${d} appears twice at the end.`,
          },
          task: {
            type: "trace",
            code: `void main() {
    int[] data = {${a}, ${b}, ${c}, ${d}};
    for (int i = 0; i < data.length - 1; i++) {
        data[i] = data[i + 1];
    }
    IO.println(data[0] + " " + data[3]);
}`,
            checkpoints: [
              { line: 4, visit: 1, variables: ["i", "data"] },
              { line: 4, visit: 2, variables: ["i", "data"] },
              { line: 4, visit: 3, variables: ["i", "data"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-array-1-best-index",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "Fill in the variables right after the given line has run.",
      },
      ...varying(
        [4, 7, 3, 13],
        (int) => [int(4, 6), int(7, 9), int(1, 3), int(10, 15)],
        ([a, b, c, d]) => ({
          explanation: {
            id: `\`best\` menyimpan index, bukan nilai. Ia menjadi 1 karena ${b} lebih besar dari ${a}, tetap 1 saat bertemu nilai ${c}, lalu menjadi 3 karena ${d} lebih besar dari ${b}. \`high\` selalu diambil dari \`data[best]\`.`,
            en: `\`best\` stores an index, not a value. It becomes 1 because ${b} is bigger than ${a}, stays 1 at the value ${c}, then becomes 3 because ${d} is bigger than ${b}. \`high\` is always taken from \`data[best]\`.`,
          },
          task: {
            type: "trace",
            code: `void main() {
    int[] data = {${a}, ${b}, ${c}, ${d}};
    int best = 0;
    int high = data[0];
    for (int i = 1; i < data.length; i++) {
        if (data[i] > data[best]) best = i;
        high = data[best];
    }
    IO.println(best + " " + high);
}`,
            checkpoints: [
              { line: 7, visit: 1, variables: ["i", "best", "high"] },
              { line: 7, visit: 2, variables: ["i", "best", "high"] },
              { line: 7, visit: 3, variables: ["i", "best", "high"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-array-1-value-or",
      prompt: {
        id: "Tulis `valueOr(values, index, fallback)` yang mengembalikan elemen di index `index`. Kalau index itu di luar array, termasuk angka negatif, kembalikan `fallback`. Array bisa kosong.",
        en: "Write `valueOr(values, index, fallback)`, which returns the element at `index`. If that index is outside the array, negative numbers included, return `fallback`. The array may be empty.",
      },
      starter: `int valueOr(int[] values, int index, int fallback) {
    return values[index];
}`,
      solution: `int valueOr(int[] values, int index, int fallback) {
    if (index >= 0 && index < values.length) return values[index];
    return fallback;
}`,
      explanation: {
        id: "Index yang sah hanya 0 sampai `values.length` - 1, jadi periksa kedua batas sebelum membaca. Kesalahan umum adalah memakai `index <= values.length`, atau lupa index negatif.",
        en: "The only valid indexes are 0 to `values.length` - 1, so check both limits before reading. Common mistakes are using `index <= values.length` or forgetting negative indexes.",
      },
      task: {
        type: "code",
        tests: [
          { call: "valueOr(new int[]{4, 8, 6}, 1, 0)", expected: "8" },
          { call: "valueOr(new int[]{4, 8, 6}, 3, -1)", expected: "-1" },
          { call: "valueOr(new int[]{4, 8, 6}, -1, 0)", expected: "0", hidden: true },
          { call: "valueOr(new int[]{}, 0, 7)", expected: "7", hidden: true },
          { call: "valueOr(new int[]{4, 8, 6}, 0, 9)", expected: "4", hidden: true },
          { call: "valueOr(new int[]{4, 8, 6}, 2, 9)", expected: "6", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-array-1-reverse-twice",
      prompt: {
        id: "Kode ini ingin membalik urutan array. `values.length - 1 - i` adalah index pasangan dari `i`, dihitung dari belakang.",
        en: "This code tries to reverse an array. `values.length - 1 - i` is the partner of index `i`, counted from the back.",
      },
      code: `void main() {
    int[] values = {1, 2, 3, 4};
    for (int i = 0; i < values.length; i++) {
        int j = values.length - 1 - i;
        int temp = values[i];
        values[i] = values[j];
        values[j] = temp;
    }
    IO.println(values[0] + " " + values[3]);
}`,
      choices: [
        {
          prompt: { id: "Output program", en: "Program output" },
          options: [
            { id: "4 1", en: "4 1" },
            { id: "1 4", en: "1 4" },
            { id: "4 4", en: "4 4" },
            { id: "1 1", en: "1 1" },
          ],
        },
        {
          prompt: { id: "Kondisi loop yang membalik array dengan benar", en: "Loop condition that reverses the array correctly" },
          options: [
            { id: "`i < values.length - 1`", en: "`i < values.length - 1`" },
            { id: "`i < values.length / 2`", en: "`i < values.length / 2`" },
            { id: "`i <= values.length / 2`", en: "`i <= values.length / 2`" },
          ],
        },
      ],
      explanation: {
        id: "Setiap pasangan ditukar dua kali: sekali dari sisi kiri, sekali lagi dari sisi kanan. Jadi array kembali seperti semula. Cukup telusuri setengah array, yaitu `i < values.length / 2`.",
        en: "Every pair is swapped twice: once from the left side and again from the right. So the array ends up as it started. Walk only half the array, `i < values.length / 2`.",
      },
      task: { type: "choice", answers: [1, 1] },
    },
    {
      ...base,
      id: "java-array-1-count-rises",
      prompt: {
        id: "`countRises(values)` harus menghitung berapa elemen yang lebih besar dari elemen tepat sebelumnya. Array kosong atau berisi satu elemen menghasilkan 0. Kode ini salah hitung. Perbaiki.",
        en: "`countRises(values)` must count the elements that are bigger than the element right before them. An empty array or one with a single element gives 0. This code miscounts. Fix it.",
      },
      starter: `int countRises(int[] values) {
    int count = 0;
    for (int i = 1; i < values.length - 1; i++) {
        if (values[i] > values[i - 1]) count++;
    }
    return count;
}`,
      solution: `int countRises(int[] values) {
    int count = 0;
    for (int i = 1; i < values.length; i++) {
        if (values[i] > values[i - 1]) count++;
    }
    return count;
}`,
      explanation: {
        id: "Loop mulai dari 1 karena elemen pertama tidak punya elemen sebelumnya. Batasnya harus `i < values.length`. Dengan `values.length - 1`, elemen terakhir tidak pernah diperiksa.",
        en: "The loop starts at 1 because the first element has nothing before it. The limit must be `i < values.length`. With `values.length - 1`, the last element is never checked.",
      },
      task: {
        type: "code",
        tests: [
          { call: "countRises(new int[]{1, 3, 2, 5})", expected: "2" },
          { call: "countRises(new int[]{5, 5, 5})", expected: "0" },
          { call: "countRises(new int[]{})", expected: "0", hidden: true },
          { call: "countRises(new int[]{2})", expected: "0", hidden: true },
          { call: "countRises(new int[]{1, 2})", expected: "1", hidden: true },
        ],
      },
    },
  ],
};
