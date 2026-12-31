import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "two-pointers-1" };

export const twoPointers1: LevelContent = {
  lesson: {
    level: "two-pointers-1",
    sections: [
      {
        title: { id: "Dua penunjuk dari ujung", en: "Two markers from the ends" },
        body: {
          id: "Bayangkan dua orang memeriksa rak buku, satu mulai dari kiri dan satu dari kanan. Mereka berjalan saling mendekat dan berhenti saat bertemu.\n\nDi program, \"pointer\" di sini hanyalah variabel `int` berisi index. `left` mulai dari 0 dan `right` dari `xs.length - 1`. Setiap putaran, satu atau keduanya bergerak ke tengah. Loop berjalan selama `left < right`.\n\nKarena setiap putaran mempersempit jarak, paling banyak ada sekitar `n` putaran.",
          en: "Imagine two people checking a bookshelf, one starting from the left and one from the right. They walk toward each other and stop when they meet.\n\nIn a program, a \"pointer\" here is just an `int` variable that holds an index. `left` starts at 0 and `right` at `xs.length - 1`. Every turn, one or both move toward the middle. The loop runs while `left < right`.\n\nSince every turn narrows the gap, there are at most about `n` turns.",
        },
      },
      {
        title: { id: "Membalik array di tempat", en: "Reversing an array in place" },
        body: {
          id: "Untuk membalik array, tukar kedua ujung, lalu geser keduanya. Variabel `temp` menyimpan nilai kiri supaya tidak hilang saat ditimpa.\n\nPada {1, 2, 3, 4}, putaran pertama menukar 1 dan 4. Putaran kedua menukar 2 dan 3. Lalu `left` = 2 dan `right` = 1, sehingga loop berhenti. Memori tambahannya O(1), karena tidak ada array baru.\n\n`Arrays.toString(xs)` mengubah isi array menjadi teks yang bisa dibaca.",
          en: "To reverse an array, swap the two ends and then move both. The variable `temp` keeps the left value so it is not lost when overwritten.\n\nFor {1, 2, 3, 4} the first turn swaps 1 and 4. The second turn swaps 2 and 3. Then `left` = 2 and `right` = 1, so the loop stops. The extra memory is O(1), because there is no new array.\n\n`Arrays.toString(xs)` turns the content of the array into readable text.",
        },
        code: `void main() {
    int[] xs = {1, 2, 3, 4};
    int left = 0;
    int right = xs.length - 1;
    while (left < right) {
        int temp = xs[left];
        xs[left] = xs[right];
        xs[right] = temp;
        left++;
        right--;
    }
    IO.println(Arrays.toString(xs));
}`,
      },
      {
        title: { id: "Pasangan pada array urut", en: "A pair in a sorted array" },
        body: {
          id: "Kita mencari dua nilai berjumlah 10 di {1, 3, 5, 7, 12}. Mulai dengan 1 + 12 = 13. Terlalu besar. Pasangan lain dengan 12 pasti lebih besar lagi, jadi 12 dibuang dengan `right--`.\n\nLalu 1 + 7 = 8. Terlalu kecil. Pasangan lain dengan 1 pasti lebih kecil lagi, jadi 1 dibuang dengan `left++`. Lalu 3 + 7 = 10, ketemu.\n\nSetiap langkah membuang satu elemen dengan alasan yang pasti, jadi tidak ada pasangan yang terlewat. Waktunya O(n). Memeriksa semua pasangan butuh O(n²). Alasan ini hanya berlaku kalau array urut naik.",
          en: "We look for two values that add up to 10 in {1, 3, 5, 7, 12}. Start with 1 + 12 = 13. Too large. Any other pair with 12 is larger still, so 12 is dropped with `right--`.\n\nThen 1 + 7 = 8. Too small. Any other pair with 1 is smaller still, so 1 is dropped with `left++`. Then 3 + 7 = 10, found.\n\nEvery step drops one element for a certain reason, so no pair is missed. The time is O(n). Checking all pairs takes O(n²). This reasoning holds only when the array is sorted in ascending order.",
        },
        code: `void main() {
    int[] xs = {1, 3, 5, 7, 12};
    int left = 0;
    int right = xs.length - 1;
    while (left < right) {
        int pair = xs[left] + xs[right];
        if (pair == 10) {
            break;
        }
        if (pair < 10) {
            left++;
        } else {
            right--;
        }
    }
    IO.println(xs[left] + " " + xs[right]);
}`,
      },
      {
        title: { id: "Kalau tidak ketemu", en: "When nothing is found" },
        body: {
          id: "Jika loop berhenti karena `left` bertemu `right`, tidak ada pasangan. Jangan membaca `xs[left]` dan `xs[right]` sebagai jawaban dalam kasus itu. Di dalam method, `return true` saat ketemu dan `return false` setelah loop.\n\nDua nilai yang sama boleh berpasangan asal posisinya berbeda, misalnya dua angka 5 untuk target 10.",
          en: "If the loop stops because `left` meets `right`, there is no pair. Do not read `xs[left]` and `xs[right]` as an answer in that case. Inside a method, `return true` when found and `return false` after the loop.\n\nTwo equal values may form a pair as long as their positions differ, such as two 5s for target 10.",
        },
      },
      {
        title: { id: "Checklist", en: "Checklist" },
        body: {
          id: "Apakah datanya perlu urut? Pointer mana yang bergerak, dan mengapa? Apakah setiap putaran pasti menggeser pointer? Uji array kosong, satu elemen, panjang genap, dan panjang ganjil. Pada array kosong, `right` bernilai -1, sehingga loop tidak pernah berjalan.\n\nKalau kamu ragu, tulis nilai `left`, `right`, dan hasil perbandingan di setiap putaran. Dari tabel kecil itu kamu cepat melihat pointer yang lupa digeser.",
          en: "Does the data need to be sorted? Which pointer moves, and why? Does every turn surely move a pointer? Test an empty array, one element, an even length and an odd length. For an empty array `right` is -1, so the loop never runs.\n\nIf you are unsure, write down `left`, `right` and the result of the comparison on every turn. That small table quickly shows a pointer you forgot to move.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "java-two-pointers-1-reverse",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2].",
        en: "Fill in the variables right after the given line has run. Write an array like [1, 2].",
      },
      explanation: {
        id: "Setiap putaran menukar dua ujung, lalu kedua pointer bergerak ke tengah. Setelah baris 8 pada putaran pertama, 5 dan 45 sudah bertukar. Saat `left` dan `right` sama-sama 2, loop selesai dan elemen tengah tetap di tempatnya.",
        en: "Every turn swaps the two ends and then both pointers move inward. After line 8 in the first turn, 5 and 45 have changed places. When `left` and `right` are both 2 the loop ends, and the middle element stays where it is.",
      },
      task: {
        type: "trace",
        code: `void main() {
    int[] xs = {5, 15, 25, 35, 45};
    int left = 0;
    int right = xs.length - 1;
    while (left < right) {
        int temp = xs[left];
        xs[left] = xs[right];
        xs[right] = temp;
        left++;
        right--;
    }
    IO.println(Arrays.toString(xs));
}`,
        checkpoints: [
          { line: 8, visit: 1, variables: ["left", "right", "xs"] },
          { line: 10, visit: 1, variables: ["left", "right"] },
          { line: 8, visit: 2, variables: ["left", "right", "xs"] },
        ],
      },
    },
    {
      ...base,
      id: "java-two-pointers-1-which-moves",
      prompt: {
        id: "Array urut naik {1, 2, 5, 8, 12}. Kita mencari dua elemen berbeda yang jumlahnya 10, dengan `left` mulai di awal dan `right` di akhir.",
        en: "Ascending array {1, 2, 5, 8, 12}. We look for two different elements that add up to 10, with `left` at the start and `right` at the end.",
      },
      choices: [
        {
          prompt: { id: "Setelah memeriksa 1 + 12", en: "After checking 1 + 12" },
          options: [
            { id: "`left` maju", en: "`left` moves right" },
            { id: "`right` mundur", en: "`right` moves left" },
            { id: "Keduanya bergerak", en: "Both move" },
          ],
        },
        {
          prompt: { id: "Banyak jumlah yang dihitung sampai ketemu", en: "Sums computed until the pair is found" },
          options: [
            { id: "2", en: "2" },
            { id: "10", en: "10" },
            { id: "3", en: "3" },
          ],
        },
      ],
      explanation: {
        id: "13 terlalu besar, dan pasangan lain dengan 12 pasti lebih besar lagi, jadi 12 boleh dibuang dengan menggeser `right`. Urutan jumlahnya 13, 9, lalu 10, sehingga ada 3 jumlah.",
        en: "13 is too large, and any other pair with 12 is larger still, so 12 can be dropped by moving `right`. The sums are 13, 9 and then 10, so 3 sums.",
      },
      task: { type: "choice", answers: [1, 2] },
    },
    {
      ...base,
      id: "java-two-pointers-1-mirror",
      prompt: {
        id: "Tulis `isMirror(int[] xs)` yang mengembalikan `true` jika array `xs` terbaca sama dari depan dan dari belakang. Array kosong dan array satu elemen menghasilkan `true`. Jangan ubah `xs`.",
        en: "Write `isMirror(int[] xs)`, which returns `true` when the array `xs` reads the same from the front and from the back. An empty array and a one element array give `true`. Do not change `xs`.",
      },
      starter: `boolean isMirror(int[] xs) {
    return false;
}`,
      solution: `boolean isMirror(int[] xs) {
    int left = 0;
    int right = xs.length - 1;
    while (left < right) {
        if (xs[left] != xs[right]) {
            return false;
        }
        left++;
        right--;
    }
    return true;
}`,
      explanation: {
        id: "Bandingkan kedua ujung lalu bergerak ke tengah. Satu pasangan yang berbeda sudah cukup untuk `return false`, tetapi `true` baru boleh dikembalikan setelah semua pasangan diperiksa.",
        en: "Compare the two ends and move inward. One pair that differs is enough to `return false`, but `true` may only be returned after all pairs are checked.",
      },
      task: {
        type: "code",
        tests: [
          { call: "isMirror(new int[]{1, 2, 1})", expected: "true" },
          { call: "isMirror(new int[]{1, 2, 3})", expected: "false" },
          { call: "isMirror(new int[]{})", expected: "true", hidden: true },
          { call: "isMirror(new int[]{7})", expected: "true", hidden: true },
          { call: "isMirror(new int[]{4, -1, -1, 4})", expected: "true", hidden: true },
          { call: "isMirror(new int[]{1, 2, 3, 1})", expected: "false", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-two-pointers-1-walk",
      prompt: {
        id: "Tulis semua output program, satu baris per `IO.println()`.",
        en: "Write everything the program prints, one line per `IO.println()`.",
      },
      explanation: {
        id: "3 + 15 = 18 terlalu besar, jadi `right` mundur. 3 + 10 = 13 dan 4 + 10 = 14 terlalu kecil, jadi `left` maju dua kali. 7 + 10 = 17 cocok, dan yang dicetak terakhir adalah index-nya, yaitu 2 dan 3, bukan nilainya.",
        en: "3 + 15 = 18 is too large, so `right` moves left. 3 + 10 = 13 and 4 + 10 = 14 are too small, so `left` moves right twice. 7 + 10 = 17 matches, and the last line prints the indexes, 2 and 3, not the values.",
      },
      task: {
        type: "output",
        code: `void main() {
    int[] xs = {3, 4, 7, 10, 15};
    int left = 0;
    int right = xs.length - 1;
    while (left < right) {
        int pair = xs[left] + xs[right];
        IO.println(pair);
        if (pair == 17) {
            break;
        }
        if (pair < 17) {
            left++;
        } else {
            right--;
        }
    }
    IO.println(left + " " + right);
}`,
      },
    },
    {
      ...base,
      id: "java-two-pointers-1-has-pair",
      prompt: {
        id: "`xs` urut naik. Tulis `hasPair(int[] xs, int target)` yang mengembalikan `true` jika ada dua elemen pada posisi berbeda yang jumlahnya `target`, dan `false` jika tidak ada. Satu elemen tidak boleh dipakai dua kali. Jumlah dua elemen mana pun muat di `int`. Waktunya harus lebih baik dari O(n²): ada test dengan 10000 nilai.",
        en: "`xs` is sorted in ascending order. Write `hasPair(int[] xs, int target)`, which returns `true` when two elements at different positions add up to `target`, and `false` otherwise. One element cannot be used twice. The sum of any two elements fits in an `int`. It must be faster than O(n²): one test has 10000 values.",
      },
      starter: `boolean hasPair(int[] xs, int target) {
    return false;
}`,
      solution: `boolean hasPair(int[] xs, int target) {
    int left = 0;
    int right = xs.length - 1;
    while (left < right) {
        int pair = xs[left] + xs[right];
        if (pair == target) {
            return true;
        }
        if (pair < target) {
            left++;
        } else {
            right--;
        }
    }
    return false;
}`,
      explanation: {
        id: "Jumlah yang terlalu kecil hanya bisa dibesarkan dengan memajukan `left`, dan yang terlalu besar dikecilkan dengan memundurkan `right`. Setiap langkah membuang satu elemen, jadi waktunya O(n). Kondisi `left < right` mencegah satu elemen dipakai dua kali.",
        en: "A sum that is too small can only grow by moving `left`, and one that is too large shrinks by moving `right`. Every step drops one element, so the time is O(n). The condition `left < right` stops one element from being used twice.",
      },
      task: {
        type: "code",
        tests: [
          { call: "hasPair(new int[]{1, 4, 6, 10}, 10)", expected: "true" },
          { call: "hasPair(new int[]{1, 4, 6, 10}, 8)", expected: "false" },
          { call: "hasPair(new int[]{}, 0)", expected: "false", hidden: true },
          { call: "hasPair(new int[]{5}, 10)", expected: "false", hidden: true },
          { call: "hasPair(new int[]{3, 3}, 6)", expected: "true", hidden: true },
          { call: "hasPair(new int[]{-5, -2, 0, 4}, -7)", expected: "true", hidden: true },
          { call: "hasPair(IntStream.range(0, 10000).toArray(), 19998)", expected: "false", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-two-pointers-1-unsorted",
      prompt: {
        id: "Method ini dirancang untuk array urut naik, tetapi diberi {9, 2, 6, 4} dengan target 8.",
        en: "This method is designed for an ascending array, but it gets {9, 2, 6, 4} with target 8.",
      },
      code: `boolean hasPair(int[] xs, int target) {
    int left = 0;
    int right = xs.length - 1;
    while (left < right) {
        int pair = xs[left] + xs[right];
        if (pair == target) {
            return true;
        }
        if (pair < target) {
            left++;
        } else {
            right--;
        }
    }
    return false;
}

void main() {
    IO.println(hasPair(new int[]{9, 2, 6, 4}, 8));
}`,
      choices: [
        {
          prompt: { id: "Hasilnya", en: "The result" },
          options: [
            { id: "`false`, walaupun 2 + 6 = 8 ada", en: "`false`, although 2 + 6 = 8 exists" },
            { id: "`true`", en: "`true`" },
            { id: "Loop tidak pernah selesai", en: "The loop never ends" },
          ],
        },
      ],
      explanation: {
        id: "Semua jumlah dengan 9 terlalu besar, jadi `right` terus mundur sampai bertemu `left` di index 0. Elemen 9 tidak pernah dibuang. Alasan membuang elemen hanya berlaku kalau datanya urut.",
        en: "Every sum with 9 is too large, so `right` keeps moving until it meets `left` at index 0. The 9 is never dropped. The reason for dropping an element holds only when the data is sorted.",
      },
      task: { type: "choice", answers: [0] },
    },
    {
      ...base,
      id: "java-two-pointers-1-pairs-visited",
      prompt: {
        id: "Tulis semua output program, satu baris per `IO.println()`.",
        en: "Write everything the program prints, one line per `IO.println()`.",
      },
      ...varying(
        [25, 33, 48, 56, 61, 74],
        (int) => [int(20, 29), int(30, 39), int(40, 49), int(50, 59), int(60, 69), int(70, 79)],
        ([a, b, c, d, e, f]) => ({
          explanation: {
            id: `Loop mencetak pasangan ${a} ${f}, ${b} ${e}, lalu ${c} ${d}. Setelah itu \`left\` = 3 dan \`right\` = 2. Keduanya sudah bersilangan, sehingga \`left < right\` salah. Pada panjang genap tidak ada elemen tengah, dan output terakhir adalah index 3 2, bukan 3 3.`,
            en: `The loop prints the pairs ${a} ${f}, ${b} ${e}, then ${c} ${d}. After that \`left\` = 3 and \`right\` = 2. They have crossed, so \`left < right\` is false. An even length has no middle element, and the last output is the indexes 3 2, not 3 3.`,
          },
          task: {
            type: "output",
            code: `void main() {
    int[] xs = {${a}, ${b}, ${c}, ${d}, ${e}, ${f}};
    int left = 0;
    int right = xs.length - 1;
    while (left < right) {
        IO.println(xs[left] + " " + xs[right]);
        left++;
        right--;
    }
    IO.println(left + " " + right);
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-two-pointers-1-same-element",
      prompt: {
        id: "Method ini mirip `hasPair` di pelajaran, tetapi kondisi loopnya `left <= right`. Array sudah urut naik.",
        en: "This method is like `hasPair` from the lesson, but its loop condition is `left <= right`. The array is sorted in ascending order.",
      },
      code: `boolean hasPair(int[] xs, int target) {
    int left = 0;
    int right = xs.length - 1;
    while (left <= right) {
        int pair = xs[left] + xs[right];
        if (pair == target) {
            return true;
        }
        if (pair < target) {
            left++;
        } else {
            right--;
        }
    }
    return false;
}

void main() {
    IO.println(hasPair(new int[]{1, 4, 9}, 8));
}`,
      choices: [
        {
          prompt: { id: "Output program", en: "Program output" },
          options: [
            { id: "`true`", en: "`true`" },
            { id: "`false`", en: "`false`" },
            { id: "Error", en: "Error" },
          ],
        },
        {
          prompt: { id: "Banyak jumlah yang dihitung", en: "Number of sums computed" },
          options: [
            { id: "2", en: "2" },
            { id: "3", en: "3" },
            { id: "1", en: "1" },
          ],
        },
      ],
      explanation: {
        id: "1 + 9 = 10 terlalu besar, lalu 1 + 4 = 5 terlalu kecil. Sekarang `left` dan `right` sama-sama 1. Kondisi `<=` masih benar, sehingga 4 + 4 = 8 dan hasilnya `true`, padahal angka 4 hanya ada satu. Karena itu kondisinya harus `left < right`.",
        en: "1 + 9 = 10 is too large, then 1 + 4 = 5 is too small. Now `left` and `right` are both 1. The condition `<=` still holds, so 4 + 4 = 8 and the result is `true`, although there is only one 4. That is why the condition must be `left < right`.",
      },
      task: { type: "choice", answers: [0, 1] },
    },
    {
      ...base,
      id: "java-two-pointers-1-squares",
      prompt: {
        id: "Array urut naik dan berisi angka negatif. Tulis semua output program, satu baris per `IO.println()`.",
        en: "The array is in ascending order and holds negative numbers. Write everything the program prints, one line per `IO.println()`.",
      },
      ...varying(
        [7, 2, 4, 6],
        (int) => [int(7, 9), int(1, 2), int(3, 4), int(5, 6)],
        ([p, q, r, s]) => ({
          explanation: {
            id: `Kuadrat terbesar selalu ada di salah satu ujung, jadi outputnya ${p * p}, ${s * s}, ${r * r}, lalu ${q * q}. Pada putaran terakhir \`left\` dan \`right\` menunjuk -${q} yang sama. Kondisi \`<=\` membuat elemen itu tetap dicetak, sedangkan \`<\` akan melewatkannya.`,
            en: `The largest square is always at one of the ends, so the output is ${p * p}, ${s * s}, ${r * r}, then ${q * q}. In the last turn \`left\` and \`right\` point at the same -${q}. The condition \`<=\` still prints that element, while \`<\` would skip it.`,
          },
          task: {
            type: "output",
            code: `void main() {
    int[] xs = {-${p}, -${q}, ${r}, ${s}};
    int left = 0;
    int right = xs.length - 1;
    while (left <= right) {
        int a = xs[left] * xs[left];
        int b = xs[right] * xs[right];
        if (a > b) {
            IO.println(a);
            left++;
        } else {
            IO.println(b);
            right--;
        }
    }
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-two-pointers-1-partition",
      prompt: {
        id: "Program ini memindahkan angka genap ke depan. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2].",
        en: "This program moves the even numbers to the front. Fill in the variables right after the given line has run. Write an array like [1, 2].",
      },
      ...varying(
        [7, 6, 15, 14],
        (int) => [int(1, 4) * 2 + 1, int(1, 4) * 2, int(5, 8) * 2 + 1, int(5, 8) * 2],
        ([a, b, c, d]) => ({
          explanation: {
            id: `Pada putaran pertama ${a} ganjil dan ${d} genap, jadi keduanya ditukar tanpa menggeser pointer. Lalu \`left\` maju melewati ${d} dan ${b}. Di index 2 ada ${c} yang ganjil, dan ujung kanan ${a} juga ganjil, sehingga \`right\` mundur sampai bertemu \`left\`. Tiap putaran hanya menjalankan satu cabang.`,
            en: `In the first turn ${a} is odd and ${d} is even, so they are swapped and no pointer moves. Then \`left\` moves past ${d} and ${b}. Index 2 holds the odd ${c}, and the right end ${a} is odd too, so \`right\` moves back until it meets \`left\`. Every turn runs only one branch.`,
          },
          task: {
            type: "trace",
            code: `void main() {
    int[] xs = {${a}, ${b}, ${c}, ${d}};
    int left = 0;
    int right = xs.length - 1;
    while (left < right) {
        if (xs[left] % 2 == 0) {
            left++;
        } else if (xs[right] % 2 != 0) {
            right--;
        } else {
            int temp = xs[left];
            xs[left] = xs[right];
            xs[right] = temp;
        }
    }
    IO.println(Arrays.toString(xs));
}`,
            checkpoints: [
              { line: 13, visit: 1, variables: ["left", "right", "xs"] },
              { line: 7, visit: 2, variables: ["left", "right"] },
              { line: 9, visit: 1, variables: ["left", "right", "xs"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-two-pointers-1-skip-spaces",
      prompt: {
        id: "Program ini memeriksa apakah teks terbaca sama dari dua arah tanpa menghitung spasi. Tulis semua output program, satu baris per `IO.println()`.",
        en: "This program checks whether a text reads the same both ways, ignoring spaces. Write everything the program prints, one line per `IO.println()`.",
      },
      ...varying(
        [1, 3, 4],
        (int) => [int(0, 7), int(1, 3), int(4, 7)],
        ([i, j, k]) => {
          const x = "defghijk"[i];
          const y = "defghijk"[(i + j) % 8];
          const z = "defghijk"[(i + k) % 8];
          return {
            explanation: {
              id: `Spasi dilewati dengan menggeser hanya pointer yang menunjuknya, tanpa mencetak apa pun. Yang dibandingkan hanya ${x} dengan ${x} dan ${y} dengan ${y}. Huruf ${z} ada di tengah, di index 3, jadi loop berhenti saat \`left\` dan \`right\` sama-sama 3.`,
              en: `A space is skipped by moving only the pointer that points at it, and nothing is printed. The only comparisons are ${x} with ${x} and ${y} with ${y}. The letter ${z} is in the middle, at index 3, so the loop stops when \`left\` and \`right\` are both 3.`,
            },
            task: {
              type: "output",
              code: `void main() {
    String text = "${x}${y} ${z}${y}  ${x}";
    int left = 0;
    int right = text.length() - 1;
    while (left < right) {
        if (text.charAt(left) == ' ') {
            left++;
        } else if (text.charAt(right) == ' ') {
            right--;
        } else {
            IO.println(text.charAt(left) + " " + text.charAt(right));
            if (text.charAt(left) != text.charAt(right)) {
                break;
            }
            left++;
            right--;
        }
    }
    IO.println(left + " " + right);
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-two-pointers-1-descending",
      prompt: {
        id: "Array `{18, 13, 9, 5, 3}` urut turun. Kita mencari dua elemen berjumlah 14, dengan `left` di awal dan `right` di akhir. Pointer mana yang harus digeser ke tengah?",
        en: "The array `{18, 13, 9, 5, 3}` is in descending order. We look for two elements that add up to 14, with `left` at the start and `right` at the end. Which pointer must move toward the middle?",
      },
      choices: [
        {
          prompt: { id: "Kalau jumlahnya terlalu besar", en: "When the sum is too large" },
          options: [
            { id: "`right--`", en: "`right--`" },
            { id: "Keduanya", en: "Both" },
            { id: "`left++`", en: "`left++`" },
          ],
        },
        {
          prompt: { id: "Kalau jumlahnya terlalu kecil", en: "When the sum is too small" },
          options: [
            { id: "`right--`", en: "`right--`" },
            { id: "Keduanya", en: "Both" },
            { id: "`left++`", en: "`left++`" },
          ],
        },
      ],
      explanation: {
        id: "Pada array urut turun, nilai besar ada di kiri. Jumlah yang terlalu besar dikecilkan dengan `left++`, dan jumlah yang terlalu kecil dibesarkan dengan `right--`. Ini kebalikan dari array urut naik. Menghafal gerakannya tanpa melihat urutan data adalah kesalahan umum.",
        en: "In a descending array the large values are on the left. A sum that is too large shrinks with `left++`, and a sum that is too small grows with `right--`. This is the reverse of an ascending array. Memorizing the moves without looking at the order of the data is a common mistake.",
      },
      task: { type: "choice", answers: [2, 0] },
    },
    {
      ...base,
      id: "java-two-pointers-1-reverse-range",
      prompt: {
        id: "`reverseRange(int[] xs, int from, int to)` harus membalik hanya elemen dari index `from` sampai index `to` (termasuk keduanya), langsung di `xs`. `from` dan `to` selalu index yang sah. Kalau `from >= to`, tidak ada yang berubah. Kode ini salah. Perbaiki. `check` hanya untuk tes.",
        en: "`reverseRange(int[] xs, int from, int to)` must reverse only the elements from index `from` through index `to` (both included), inside `xs` itself. `from` and `to` are always valid indexes. When `from >= to`, nothing changes. This code is wrong. Fix it. `check` is only for the tests.",
      },
      starter: `// Only for the tests: the array after the call.
String check(int[] xs, int from, int to) {
    reverseRange(xs, from, to);
    return Arrays.toString(xs);
}

void reverseRange(int[] xs, int from, int to) {
    int left = from;
    int right = xs.length - 1 - from;
    while (left < right) {
        int temp = xs[left];
        xs[left] = xs[right];
        xs[right] = temp;
        left++;
        right--;
    }
}`,
      solution: `// Only for the tests: the array after the call.
String check(int[] xs, int from, int to) {
    reverseRange(xs, from, to);
    return Arrays.toString(xs);
}

void reverseRange(int[] xs, int from, int to) {
    int left = from;
    int right = to;
    while (left < right) {
        int temp = xs[left];
        xs[left] = xs[right];
        xs[right] = temp;
        left++;
        right--;
    }
}`,
      explanation: {
        id: "Pointer tidak harus mulai dari ujung array. Di sini keduanya mulai dari ujung bagian yang dibalik, jadi `right = to`. Rumus `xs.length - 1 - from` hanya kebetulan benar kalau bagian itu berada tepat di tengah array.",
        en: "Pointers do not have to start at the ends of the array. Here both start at the ends of the part to reverse, so `right = to`. The formula `xs.length - 1 - from` is only right by chance, when that part sits exactly in the middle of the array.",
      },
      task: {
        type: "code",
        tests: [
          { call: "check(new int[]{1, 2, 3, 4, 5, 6}, 1, 3)", expected: '"[1, 4, 3, 2, 5, 6]"' },
          { call: "check(new int[]{7, 8, 9}, 0, 2)", expected: '"[9, 8, 7]"' },
          { call: "check(new int[]{1, 2, 3, 4, 5, 6}, 2, 2)", expected: '"[1, 2, 3, 4, 5, 6]"', hidden: true },
          { call: "check(new int[]{4, 6, 8, 10}, 0, 1)", expected: '"[6, 4, 8, 10]"', hidden: true },
          { call: "check(new int[]{1, 2, 3, 4, 5}, 3, 1)", expected: '"[1, 2, 3, 4, 5]"', hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-two-pointers-1-closest",
      prompt: {
        id: "Program ini mencari jumlah dua elemen yang paling dekat dengan target. `Math.abs(x)` memberi `x` tanpa tanda minus. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "This program looks for the sum of two elements closest to a target. `Math.abs(x)` gives `x` without its minus sign. Fill in the variables right after the given line has run.",
      },
      ...varying(
        [0],
        (int) => [int(0, 30)],
        ([s]) => {
          const target = 13 + 2 * s;
          return {
            explanation: {
              id: `Jumlah pertama ${16 + 2 * s} berjarak 3 dari target ${target}. Lalu ${11 + 2 * s} berjarak 2 dan ${14 + 2 * s} berjarak 1, sehingga \`best\` berubah dua kali, sekali ke bawah target dan sekali ke atasnya. Yang dibandingkan adalah jarak, bukan besar jumlahnya.`,
              en: `The first sum ${16 + 2 * s} is 3 away from the target ${target}. Then ${11 + 2 * s} is 2 away and ${14 + 2 * s} is 1 away, so \`best\` changes twice, once below the target and once above it. What is compared is the distance, not the size of the sum.`,
            },
            task: {
              type: "trace",
              code: `void main() {
    int[] xs = {${3 + s}, ${6 + s}, ${8 + s}, ${13 + s}};
    int left = 0;
    int right = xs.length - 1;
    int best = xs[left] + xs[right];
    while (left < right) {
        int pair = xs[left] + xs[right];
        if (Math.abs(pair - ${target}) < Math.abs(best - ${target})) {
            best = pair;
        }
        if (pair < ${target}) {
            left++;
        } else {
            right--;
        }
    }
    IO.println(best);
}`,
              checkpoints: [
                { line: 9, visit: 1, variables: ["left", "right", "best"] },
                { line: 9, visit: 2, variables: ["left", "right", "best"] },
                { line: 17, visit: 1, variables: ["left", "right", "best"] },
              ],
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-two-pointers-1-max-area",
      prompt: {
        id: "`heights` berisi tinggi beberapa dinding yang berjarak 1. Luas air di antara dinding `i` dan `j` (`i < j`) adalah `(j - i)` dikali tinggi yang lebih pendek. Tulis `maxArea(int[] heights)` yang mengembalikan luas terbesar. Kurang dari dua dinding menghasilkan 0. Semua luas muat di `int`. Mulai dari kedua ujung, lalu geser dinding yang lebih pendek. Waktunya harus O(n): ada test dengan 10000 dinding.",
        en: "`heights` holds the heights of walls that stand 1 apart. The water area between walls `i` and `j` (`i < j`) is `(j - i)` times the shorter height. Write `maxArea(int[] heights)`, which returns the largest area. Fewer than two walls give 0. Every area fits in an `int`. Start at both ends, then move the shorter wall. It must run in O(n): one test has 10000 walls.",
      },
      starter: `int maxArea(int[] heights) {
    return 0;
}`,
      solution: `int maxArea(int[] heights) {
    int left = 0;
    int right = heights.length - 1;
    int best = 0;
    while (left < right) {
        int area = (right - left) * Math.min(heights[left], heights[right]);
        best = Math.max(best, area);
        if (heights[left] < heights[right]) {
            left++;
        } else {
            right--;
        }
    }
    return best;
}`,
      explanation: {
        id: "Luas dibatasi dinding yang lebih pendek. Kalau dinding yang lebih tinggi digeser, lebarnya berkurang dan tingginya tidak bisa naik melebihi dinding pendek itu. Jadi dinding pendek aman dibuang, dan setiap langkah membuang satu dinding.",
        en: "The area is limited by the shorter wall. Moving the taller one makes the width smaller, and the height can never rise above that short wall. So the short wall is safe to drop, and every step drops one wall.",
      },
      task: {
        type: "code",
        tests: [
          { call: "maxArea(new int[]{1, 8, 6, 2, 5, 4, 8, 3, 7})", expected: "49" },
          { call: "maxArea(new int[]{4, 4})", expected: "4" },
          { call: "maxArea(new int[]{})", expected: "0", hidden: true },
          { call: "maxArea(new int[]{5})", expected: "0", hidden: true },
          { call: "maxArea(new int[]{2, 1})", expected: "1", hidden: true },
          { call: "maxArea(new int[]{1, 100, 100, 1})", expected: "100", hidden: true },
          { call: "maxArea(IntStream.range(0, 10000).map(i -> 1).toArray())", expected: "9999", hidden: true },
        ],
      },
    },
  ],
};
