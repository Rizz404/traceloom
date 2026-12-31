import type { LevelContent } from "../types";

const base = { version: 1, level: "linear-search-1" };
const predict = {
  id: "Tulis semua output program, satu baris per IO.println().",
  en: "Write everything the program prints, one line per IO.println().",
};

export const linearSearch1: LevelContent = {
  lesson: {
    level: "linear-search-1",
    sections: [
      {
        title: { id: "Mencari satu per satu", en: "Searching one by one" },
        body: {
          id: `Bayangkan kamu mencari kunci di deretan laci yang tidak diberi label. Kamu membuka laci pertama, lalu kedua, dan seterusnya, sampai kunci ketemu atau lacinya habis.

Itulah linear search. Program memeriksa elemen array satu per satu dari indeks 0 dan membandingkannya dengan target. Cara ini tidak butuh data yang urut, jadi bisa dipakai pada array apa pun.

Hasil yang umum adalah indeks tempat target ditemukan. Kalau tidak ada, method mengembalikan -1, karena -1 bukan indeks yang sah. Hati-hati: membaca \`xs[-1]\` menimbulkan \`ArrayIndexOutOfBoundsException\`, jadi cek dulu hasilnya sebelum dipakai sebagai indeks.`,
          en: `Imagine you look for a key in a row of drawers with no labels. You open the first drawer, then the second, and so on, until you find the key or run out of drawers.

That is linear search. The program checks the elements of an array one by one from index 0 and compares each with the target. It does not need sorted data, so it works on any array.

The usual result is the index where the target was found. If it is missing, the method returns -1, because -1 is not a valid index. Be careful: reading \`xs[-1]\` throws \`ArrayIndexOutOfBoundsException\`, so check the result before you use it as an index.`,
        },
      },
      {
        title: { id: "Berhenti di kecocokan pertama", en: "Stop at the first match" },
        body: {
          id: `Di program ini \`indexOf\` mencari 9. Pada \`i\` = 0 nilai 4 tidak cocok. Pada \`i\` = 1 nilai 9 cocok, jadi baris 3 menjalankan \`return\` dan loop langsung berakhir. Angka 9 kedua di indeks 3 tidak pernah dilihat.

Untuk target 5, keempat elemen diperiksa dan tidak ada yang cocok. Baru setelah loop selesai, baris 5 mengembalikan -1.

Posisi \`return -1\` sangat penting. Kalau ia ditaruh di dalam loop sebagai \`else\`, pencarian menyerah setelah elemen pertama.`,
          en: `In this program \`indexOf\` looks for 9. At \`i\` = 0 the value 4 does not match. At \`i\` = 1 the value 9 matches, so line 3 runs \`return\` and the loop ends at once. The second 9 at index 3 is never looked at.

For target 5 all four elements are checked and none matches. Only after the loop has finished does line 5 return -1.

Where \`return -1\` sits matters a lot. If it is inside the loop as an \`else\`, the search gives up after the first element.`,
        },
        code: `int indexOf(int[] xs, int target) {
    for (int i = 0; i < xs.length; i++) {
        if (xs[i] == target) return i;
    }
    return -1;
}

void main() {
    int[] xs = {4, 9, 2, 9};
    IO.println(indexOf(xs, 9));
    IO.println(indexOf(xs, 5));
}`,
      },
      {
        title: { id: "Mencari yang terakhir", en: "Finding the last one" },
        body: {
          id: `Ada dua cara mendapatkan kecocokan terakhir. Cara pertama: scan dari depan tanpa berhenti, lalu timpa variabel \`found\` setiap kali cocok. Cara kedua: scan dari belakang, mulai dari \`xs.length - 1\`, lalu berhenti pada kecocokan pertama yang ditemui.

Program ini memakai cara kedua. Pada \`i\` = 3 nilainya 9, jadi hasilnya 3 setelah satu perbandingan saja. Untuk scan dari belakang, kondisinya \`i >= 0\` dan \`i\` berkurang. Kalau ditulis \`i > 0\`, elemen pertama terlewat.`,
          en: `There are two ways to get the last match. The first: scan from the front without stopping, and overwrite a variable \`found\` on every match. The second: scan from the back, starting at \`xs.length - 1\`, and stop at the first match you meet.

This program uses the second way. At \`i\` = 3 the value is 9, so the result is 3 after a single comparison. A scan from the back needs the condition \`i >= 0\` and a decreasing \`i\`. With \`i > 0\` the first element is skipped.`,
        },
        code: `void main() {
    int[] xs = {4, 9, 2, 9};
    int found = -1;
    for (int i = xs.length - 1; i >= 0; i--) {
        if (xs[i] == 9) {
            found = i;
            break;
        }
    }
    IO.println(found);
}`,
      },
      {
        title: { id: "Berapa mahal", en: "What it costs" },
        body: {
          id: `Best case terjadi saat target ada di posisi pertama yang diperiksa: satu perbandingan, O(1). Worst case terjadi saat target ada di ujung lain atau tidak ada: \`n\` perbandingan, O(n). Memori tambahannya O(1), karena hanya butuh beberapa variabel.

Method bawaan seperti \`contains\` dan \`indexOf\` pada \`List\` juga memeriksa satu per satu. Kodenya pendek, tetapi biayanya tetap O(n). Memanggilnya di dalam loop sepanjang \`n\` bisa menjadi O(n²).`,
          en: `The best case is a target at the first position checked: one comparison, O(1). The worst case is a target at the far end or a missing one: \`n\` comparisons, O(n). The extra memory is O(1), because only a few variables are needed.

Built-in methods such as \`contains\` and \`indexOf\` on a \`List\` also check one by one. The code is short, but the cost is still O(n). Calling them inside a loop of length \`n\` can become O(n²).`,
        },
      },
      {
        title: { id: "Checklist", en: "Checklist" },
        body: {
          id: `Tentukan yang dicari: yang pertama, yang terakhir, atau semuanya. Tentukan hasil saat tidak ada. Uji array kosong, array satu elemen, nilai ganda, dan target di kedua ujung.`,
          en: `Decide what you are looking for: the first, the last or all of them. Decide the result when there is none. Test an empty array, a one element array, repeated values and a target at both ends.`,
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "java-linear-search-1-last-seen",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "Fill in the variables right after the given line has run.",
      },
      explanation: {
        id: "Loop ini tidak berhenti saat menemukan 6, jadi found ditimpa setiap kali ada yang cocok. Nilainya berubah dari -1 menjadi 0, lalu 3. Itu sebabnya hasil akhirnya indeks cocok yang terakhir.",
        en: "This loop does not stop when it finds 6, so found is overwritten on every match. It goes from -1 to 0 and then to 3. That is why the result is the index of the last match.",
      },
      task: {
        type: "trace",
        code: `void main() {
    int[] xs = {6, 3, 8, 6, 1};
    int found = -1;
    for (int i = 0; i < xs.length; i++) {
        if (xs[i] == 6) {
            found = i;
        }
    }
    IO.println(found);
}`,
        checkpoints: [
          { line: 6, visit: 1, variables: ["i", "found"] },
          { line: 6, visit: 2, variables: ["i", "found"] },
          { line: 9, visit: 1, variables: ["found"] },
        ],
      },
    },
    {
      ...base,
      id: "java-linear-search-1-early-false",
      prompt: {
        id: "has seharusnya mengembalikan true jika target ada di xs. Apa yang terjadi?",
        en: "has should return true when target is in xs. What happens?",
      },
      code: `boolean has(int[] xs, int target) {
    for (int x : xs) {
        if (x == target) {
            return true;
        } else {
            return false;
        }
    }
    return false;
}

void main() {
    IO.println(has(new int[]{2, 5, 7}, 5));
}`,
      choices: [
        {
          prompt: { id: "Hasil has(new int[]{2, 5, 7}, 5)", en: "Result of has(new int[]{2, 5, 7}, 5)" },
          options: [
            { id: "true", en: "true" },
            { id: "false", en: "false" },
            { id: "Error saat compile", en: "A compile error" },
          ],
        },
        {
          prompt: { id: "Elemen yang diperiksa", en: "Elements that are checked" },
          options: [
            { id: "Hanya 2", en: "Only 2" },
            { id: "2 dan 5", en: "2 and 5" },
            { id: "2, 5, dan 7", en: "2, 5 and 7" },
          ],
        },
      ],
      explanation: {
        id: "Pada putaran pertama, 2 tidak sama dengan 5, sehingga else langsung menjalankan return false. Elemen lain tidak pernah dilihat. Kodenya bisa di-compile, jadi compiler tidak memberi tahu kesalahan ini. return false harus berada setelah loop.",
        en: "In the first turn 2 is not 5, so the else runs return false at once. The other elements are never looked at. The code compiles, so the compiler does not point out this mistake. return false belongs after the loop.",
      },
      task: { type: "choice", answers: [1, 0] },
    },
    {
      ...base,
      id: "java-linear-search-1-first-above",
      prompt: {
        id: "Tulis firstAbove(xs, limit) yang mengembalikan indeks pertama yang nilainya lebih besar dari limit. Nilai yang sama dengan limit tidak dihitung. Jika tidak ada, atau xs kosong, kembalikan -1. Jangan ubah xs.",
        en: "Write firstAbove(xs, limit), which returns the first index whose value is greater than limit. A value equal to limit does not count. If there is none, or xs is empty, return -1. Do not change xs.",
      },
      starter: `int firstAbove(int[] xs, int limit) {
    return 0;
}`,
      solution: `int firstAbove(int[] xs, int limit) {
    for (int i = 0; i < xs.length; i++) {
        if (xs[i] > limit) return i;
    }
    return -1;
}`,
      explanation: {
        id: "Kembalikan indeks begitu kondisi terpenuhi, sehingga yang didapat pasti yang pertama. return -1 diletakkan setelah loop, karena baru di situ kamu tahu tidak ada yang cocok.",
        en: "Return the index as soon as the condition holds, so you get the first one. return -1 goes after the loop, because only there do you know that nothing matched.",
      },
      task: {
        type: "code",
        tests: [
          { call: "firstAbove(new int[]{3, 8, 5, 11}, 6)", expected: "1" },
          { call: "firstAbove(new int[]{1, 2, 3}, 9)", expected: "-1" },
          { call: "firstAbove(new int[]{}, 0)", expected: "-1", hidden: true },
          { call: "firstAbove(new int[]{4, 4, 7, 7}, 4)", expected: "2", hidden: true },
          { call: "firstAbove(new int[]{-9, -2, -1}, -5)", expected: "1", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-linear-search-1-count-checks",
      prompt: predict,
      explanation: {
        id: "Untuk 9, pencarian berhenti setelah 2 perbandingan. Untuk 5, yang tidak ada, keempat elemen diperiksa. checks dideklarasikan di luar method dan tidak direset, jadi nilainya 2 lalu 2 + 4 = 6. Pada baris IO.println, indexOf berjalan dulu, baru checks dibaca.",
        en: "For 9 the search stops after 2 comparisons. For 5, which is missing, all four elements are checked. checks is declared outside the methods and is never reset, so it is 2 and then 2 + 4 = 6. On the IO.println line, indexOf runs first and then checks is read.",
      },
      task: {
        type: "output",
        code: `int checks = 0;

int indexOf(int[] xs, int target) {
    for (int i = 0; i < xs.length; i++) {
        checks++;
        if (xs[i] == target) return i;
    }
    return -1;
}

void main() {
    int[] xs = {4, 9, 2, 9};
    IO.println(indexOf(xs, 9) + " " + checks);
    int missing = indexOf(xs, 5);
    IO.println(missing + " " + checks);
}`,
      },
    },
    {
      ...base,
      id: "java-linear-search-1-cost",
      prompt: {
        id: "find memeriksa xs dari indeks 0 dan berhenti pada kecocokan pertama. xs berisi n nilai.",
        en: "find checks xs from index 0 and stops at the first match. xs holds n values.",
      },
      code: `int find(int[] xs, int target) {
    for (int i = 0; i < xs.length; i++) {
        if (xs[i] == target) return i;
    }
    return -1;
}

void main() {
    IO.println(find(new int[]{4, 9, 2}, 2));
}`,
      choices: [
        {
          prompt: { id: "Perbandingan jika target tidak ada", en: "Comparisons when target is missing" },
          options: [
            { id: "1", en: "1" },
            { id: "Sekitar setengah n", en: "About half of n" },
            { id: "n", en: "n" },
          ],
        },
        {
          prompt: { id: "Waktu pada best case", en: "Time in the best case" },
          options: [
            { id: "O(1)", en: "O(1)" },
            { id: "O(n)", en: "O(n)" },
            { id: "O(n²)", en: "O(n²)" },
          ],
        },
      ],
      explanation: {
        id: "Untuk yakin target tidak ada, setiap elemen harus dibandingkan, jadi n kali. Best case terjadi saat target ada di indeks 0: satu perbandingan, berapa pun n.",
        en: "To be sure the target is missing, every element must be compared, so n times. The best case is a target at index 0: one comparison, whatever n is.",
      },
      task: { type: "choice", answers: [2, 0] },
    },
    {
      ...base,
      id: "java-linear-search-1-first-and-last",
      prompt: {
        id: "Tulis firstAndLast(xs, target) yang mengembalikan array baru {indeks pertama, indeks terakhir} dari target di xs. Jika target tidak ada, kembalikan {-1, -1}. Jika hanya muncul sekali, kedua indeksnya sama. xs tidak harus urut, dan jangan ubah xs.",
        en: "Write firstAndLast(xs, target), which returns a new array {first index, last index} of target in xs. If target is missing, return {-1, -1}. If it appears only once, both indexes are the same. xs does not have to be sorted, and do not change it.",
      },
      starter: `int[] firstAndLast(int[] xs, int target) {
    return new int[]{0, 0};
}`,
      solution: `int[] firstAndLast(int[] xs, int target) {
    int first = -1;
    int last = -1;
    for (int i = 0; i < xs.length; i++) {
        if (xs[i] != target) continue;
        if (first == -1) first = i;
        last = i;
    }
    return new int[]{first, last};
}`,
      explanation: {
        id: "Satu scan cukup: first hanya diisi saat masih -1, sedangkan last selalu ditimpa. Kesalahan yang sering terjadi adalah berhenti pada kecocokan pertama, sehingga last tidak pernah diperbarui.",
        en: "One scan is enough: first is set only while it is still -1, and last is always overwritten. A common mistake is to stop at the first match, so last is never updated.",
      },
      task: {
        type: "code",
        tests: [
          { call: "firstAndLast(new int[]{2, 7, 2, 2, 4}, 2)", expected: "new int[]{0, 3}" },
          { call: "firstAndLast(new int[]{1, 2}, 7)", expected: "new int[]{-1, -1}" },
          { call: "firstAndLast(new int[]{}, 1)", expected: "new int[]{-1, -1}", hidden: true },
          { call: "firstAndLast(new int[]{6}, 6)", expected: "new int[]{0, 0}", hidden: true },
          { call: "firstAndLast(new int[]{-3, 0, -3}, -3)", expected: "new int[]{0, 2}", hidden: true },
        ],
      },
    },
  ],
};
