import type { LevelContent } from "../types";
import { varying } from "../vary";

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
    {
      ...base,
      id: "java-linear-search-1-last-skips-first",
      prompt: predict,
      ...varying(
        [1, 6, 7],
        (int) => [int(1, 3), int(4, 6), int(7, 9)],
        ([a, b, c]) => ({
          explanation: {
            id: `Scan dari belakang menemukan ${b} di index 3 dan ${c} di index 2. Untuk ${a}, hasilnya -1 padahal ${a} ada di index 0: \`i > 0\` berhenti sebelum index 0 diperiksa.`,
            en: `The scan from the back finds ${b} at index 3 and ${c} at index 2. For ${a} the result is -1 although ${a} is at index 0: \`i > 0\` stops before index 0 is checked.`,
          },
          task: {
            type: "output",
            code: `int lastIndex(int[] xs, int target) {
    for (int i = xs.length - 1; i > 0; i--) {
        if (xs[i] == target) return i;
    }
    return -1;
}

void main() {
    int[] xs = {${a}, ${b}, ${c}, ${b}};
    IO.println(lastIndex(xs, ${b}));
    IO.println(lastIndex(xs, ${a}));
    IO.println(lastIndex(xs, ${c}));
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-linear-search-1-zero-is-found",
      prompt: predict,
      ...varying(
        [3, 5, 12],
        (int) => [int(1, 4), int(5, 8), int(9, 12)],
        ([a, b, c]) => ({
          explanation: {
            id: `${c} ada di index 2, jadi dicetak found 2. ${a} ada di index 0, tetapi 0 > 0 bernilai salah, jadi program mencetak missing padahal nilainya ada. 0 memang tidak ada. Cek yang benar adalah i >= 0 atau membandingkan dengan -1.`,
            en: `${c} is at index 2, so found 2 is printed. ${a} is at index 0, but 0 > 0 is false, so the program prints missing although the value is there. 0 really is missing. The right check is i >= 0 or a comparison with -1.`,
          },
          task: {
            type: "output",
            code: `int indexOf(int[] xs, int target) {
    for (int i = 0; i < xs.length; i++) {
        if (xs[i] == target) return i;
    }
    return -1;
}

void report(int target) {
    int i = indexOf(new int[]{${a}, ${b}, ${c}}, target);
    if (i > 0) {
        IO.println("found " + i);
    } else {
        IO.println("missing");
    }
}

void main() {
    report(${c});
    report(${a});
    report(0);
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-linear-search-1-parallel-lookup",
      prompt: predict,
      ...varying(
        [5, 7, 13],
        (int) => [int(3, 6), int(7, 9), int(10, 14)],
        ([p, m, late]) => ({
          explanation: {
            id: `Kedua data dihubungkan lewat index yang sama. egg ada di index 1, jadi ${m}. apple ada di index 0 dan 2, dan pencarian berhenti di yang pertama, jadi ${p}, bukan ${late}. fish tidak ada, jadi 0. Teks dibandingkan dengan equals.`,
            en: `The two lists of data are linked by the same index. egg is at index 1, so ${m}. apple is at indexes 0 and 2, and the search stops at the first, so ${p}, not ${late}. fish is missing, so 0. Text is compared with equals.`,
          },
          task: {
            type: "output",
            code: `String[] names = {"apple", "egg", "apple"};
int[] prices = {${p}, ${m}, ${late}};

int priceOf(String name) {
    for (int i = 0; i < names.length; i++) {
        if (names[i].equals(name)) return prices[i];
    }
    return 0;
}

void main() {
    IO.println(priceOf("egg"));
    IO.println(priceOf("apple"));
    IO.println(priceOf("fish"));
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-linear-search-1-first-without-break",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "Fill in the variables right after the given line has run.",
      },
      ...varying(
        [3, 8, 10],
        (int) => [int(1, 4), int(5, 9), int(10, 14)],
        ([a, t, b]) => ({
          explanation: {
            id: `Cocok pertama ada di index 1. Loop tidak berhenti, tetapi syarat found == -1 hanya benar sekali, jadi found tetap 1 sementara count terus naik sampai 3. Tanpa syarat itu, found akan berisi index terakhir, yaitu 4.`,
            en: `The first match is at index 1. The loop does not stop, but the condition found == -1 is true only once, so found stays 1 while count keeps rising to 3. Without that condition found would hold the last index, 4.`,
          },
          task: {
            type: "trace",
            code: `void main() {
    int[] xs = {${a}, ${t}, ${b}, ${t}, ${t}};
    int found = -1;
    int count = 0;
    for (int i = 0; i < xs.length; i++) {
        if (xs[i] == ${t}) {
            count++;
            if (found == -1) found = i;
        }
    }
    IO.println(found + " " + count);
}`,
            checkpoints: [
              { line: 7, visit: 1, variables: ["i", "found", "count"] },
              { line: 7, visit: 2, variables: ["i", "found", "count"] },
              { line: 11, visit: 1, variables: ["found", "count"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-linear-search-1-backward-while",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "Fill in the variables right after the given line has run.",
      },
      ...varying(
        [2, 4, 6, 7, 1],
        (int) => [int(1, 2), int(3, 4), int(5, 6), int(7, 9), int(0, 2)],
        ([a, b, c, d, p]) => {
          const xs = [a, b, c, d];
          return {
            explanation: {
              id: `Loop pertama mundur sampai xs[i] sama dengan ${xs[p]}, jadi berhenti di i = ${p}. Loop kedua mencari 0 yang tidak ada, sehingga j turun sampai -1. Syarat j >= 0 dicek lebih dulu, dan && tidak mengecek sisi kanan kalau sisi kiri salah, jadi xs[-1] tidak pernah dibaca, sehingga tidak ada exception.`,
              en: `The first loop walks back until xs[i] equals ${xs[p]}, so it stops at i = ${p}. The second loop looks for 0, which is missing, so j falls to -1. The condition j >= 0 is checked first, and && skips the right side when the left side is false, so xs[-1] is never read, so there is no exception.`,
            },
            task: {
              type: "trace",
              code: `void main() {
    int[] xs = {${a}, ${b}, ${c}, ${d}};
    int i = xs.length - 1;
    while (i >= 0 && xs[i] != ${xs[p]}) {
        i--;
    }
    IO.println(i);
    int j = xs.length - 1;
    while (j >= 0 && xs[j] != 0) {
        j--;
    }
    IO.println(j);
}`,
              checkpoints: [
                { line: 5, visit: 1, variables: ["i"] },
                { line: 7, visit: 1, variables: ["i"] },
                { line: 10, visit: 4, variables: ["i", "j"] },
              ],
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-linear-search-1-missing-as-index",
      prompt: {
        id: "Target yang dicari tidak ada. Jawab kedua pertanyaan.",
        en: "The target searched for is missing. Answer both questions.",
      },
      code: `int indexOf(int[] xs, int target) {
    for (int i = 0; i < xs.length; i++) {
        if (xs[i] == target) return i;
    }
    return -1;
}

void main() {
    int[] xs = {5, 1, 4};
    int i = indexOf(xs, 8);
    IO.println(xs[i]);
}`,
      choices: [
        {
          prompt: { id: "Hasil IO.println(xs[i])", en: "Result of IO.println(xs[i])" },
          options: [
            { id: "4", en: "4" },
            { id: "ArrayIndexOutOfBoundsException", en: "ArrayIndexOutOfBoundsException" },
            { id: "0", en: "0" },
            { id: "-1", en: "-1" },
          ],
        },
        {
          prompt: { id: "Perbaikan yang tepat", en: "The right fix" },
          options: [
            { id: "Mulai loop dari index 1", en: "Start the loop at index 1" },
            { id: "Kembalikan 0 kalau tidak ketemu", en: "Return 0 when not found" },
            { id: "Cetak hanya jika i != -1", en: "Print only if i != -1" },
          ],
        },
      ],
      explanation: {
        id: "indexOf mengembalikan -1. Java tidak punya index negatif, jadi membaca xs[-1] menimbulkan ArrayIndexOutOfBoundsException. Cek dulu i != -1. Mengembalikan 0 tidak membantu, karena 0 adalah index elemen pertama.",
        en: "indexOf returns -1. Java has no negative indexes, so reading xs[-1] throws ArrayIndexOutOfBoundsException. Check i != -1 first. Returning 0 does not help, because 0 is the index of the first element.",
      },
      task: { type: "choice", answers: [1, 2] },
    },
    {
      ...base,
      id: "java-linear-search-1-early-break",
      prompt: {
        id: "has seharusnya mengembalikan true jika target ada di xs. Penulisnya menambahkan break agar pencarian cepat berhenti. Jawab kedua pertanyaan.",
        en: "has should return true when target is in xs. Its author added a break so that the search stops sooner. Answer both questions.",
      },
      code: `boolean has(int[] xs, int target) {
    for (int x : xs) {
        if (x == target) return true;
        if (x > target) break;
    }
    return false;
}

void main() {}`,
      choices: [
        {
          prompt: { id: "Panggilan yang hasilnya salah", en: "The call with a wrong result" },
          options: [
            { id: "has(new int[]{3, 6, 9}, 7)", en: "has(new int[]{3, 6, 9}, 7)" },
            { id: "has(new int[]{7, 1, 4}, 4)", en: "has(new int[]{7, 1, 4}, 4)" },
            { id: "has(new int[]{3, 6, 9}, 9)", en: "has(new int[]{3, 6, 9}, 9)" },
            { id: "has(new int[]{2, 4, 5}, 8)", en: "has(new int[]{2, 4, 5}, 8)" },
          ],
        },
        {
          prompt: { id: "break itu aman jika", en: "That break is safe if" },
          options: [
            { id: "xs urut dari kecil ke besar", en: "xs is sorted from small to large" },
            { id: "Nilai di xs tidak ada yang kembar", en: "xs has no repeated values" },
            { id: "target bernilai positif", en: "target is positive" },
          ],
        },
      ],
      explanation: {
        id: "Pada data 7 di depan, 7 lebih besar dari target 4, sehingga break berjalan sebelum 4 diperiksa. Berhenti lebih awal hanya benar kalau semua nilai sesudahnya pasti lebih besar lagi, yaitu saat data urut. Linear search biasa tidak butuh data urut.",
        en: "In the data that starts with 7, 7 is greater than the target 4, so break runs before 4 is checked. Stopping early is only right when every later value is surely greater still, which means sorted data. A plain linear search needs no sorted data.",
      },
      task: { type: "choice", answers: [1, 0] },
    },
    {
      ...base,
      id: "java-linear-search-1-fix-overwrite",
      prompt: {
        id: "has seharusnya mengembalikan true jika target ada di mana saja di xs, dan false jika tidak ada atau xs kosong. Cari dan perbaiki bug-nya.",
        en: "has should return true when target is anywhere in xs, and false when it is missing or xs is empty. Find and fix the bug.",
      },
      starter: `boolean has(int[] xs, int target) {
    boolean found = false;
    for (int x : xs) {
        found = x == target;
    }
    return found;
}`,
      solution: `boolean has(int[] xs, int target) {
    for (int x : xs) {
        if (x == target) return true;
    }
    return false;
}`,
      explanation: {
        id: "found ditimpa di setiap putaran, jadi hasilnya hanya menggambarkan elemen terakhir. Begitu cocok, langsung return. Cara lain: hanya ubah found saat cocok, jangan pernah mengembalikannya ke false.",
        en: "found is overwritten in every turn, so the result only describes the last element. Return as soon as there is a match. Another way: change found only on a match, and never set it back to false.",
      },
      task: {
        type: "code",
        tests: [
          { call: "has(new int[]{3, 6, 9}, 6)", expected: "true" },
          { call: "has(new int[]{3, 6, 9}, 4)", expected: "false" },
          { call: "has(new int[]{}, 2)", expected: "false", hidden: true },
          { call: "has(new int[]{8, 1, 1}, 8)", expected: "true", hidden: true },
          { call: "has(new int[]{5, 7}, 7)", expected: "true", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-linear-search-1-second-index",
      prompt: {
        id: "Tulis secondIndex(xs, target) yang mengembalikan indeks kemunculan kedua target di xs. Jika target muncul kurang dari dua kali, atau xs kosong, kembalikan -1.",
        en: "Write secondIndex(xs, target), which returns the index of the second time target appears in xs. If target appears fewer than two times, or xs is empty, return -1.",
      },
      starter: `int secondIndex(int[] xs, int target) {
    return 0;
}`,
      solution: `int secondIndex(int[] xs, int target) {
    int seen = 0;
    for (int i = 0; i < xs.length; i++) {
        if (xs[i] == target) {
            seen++;
            if (seen == 2) return i;
        }
    }
    return -1;
}`,
      explanation: {
        id: "Hitung berapa kali target sudah ditemukan, dan kembalikan index saat hitungannya menjadi 2. Kemunculan pertama tidak menghentikan loop. Kesalahan umum adalah mengembalikan index terakhir, yang salah kalau target muncul tiga kali.",
        en: "Count how often target has been found, and return the index when the count becomes 2. The first appearance does not stop the loop. A common mistake is to return the last index, which is wrong when target appears three times.",
      },
      task: {
        type: "code",
        tests: [
          { call: "secondIndex(new int[]{6, 1, 6, 6}, 6)", expected: "2" },
          { call: "secondIndex(new int[]{4, 5, 6}, 5)", expected: "-1" },
          { call: "secondIndex(new int[]{}, 9)", expected: "-1", hidden: true },
          { call: "secondIndex(new int[]{2, 2}, 2)", expected: "1", hidden: true },
          { call: "secondIndex(new int[]{9, 3, 3, 9}, 9)", expected: "3", hidden: true },
        ],
      },
    },
  ],
};
