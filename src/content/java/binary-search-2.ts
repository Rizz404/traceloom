import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "binary-search-2" };

export const binarySearch2: LevelContent = {
  lesson: {
    level: "binary-search-2",
    sections: [
      {
        title: { id: "Mencari batas", en: "Searching for a boundary" },
        body: {
          id: `Bayangkan antrean yang berdiri urut dari pendek ke tinggi. Kamu tidak mencari satu orang tertentu. Kamu mencari orang pertama yang tingginya minimal 170 cm. Di kirinya semua lebih pendek, mulai dari dia semua cukup tinggi.

Binary search bisa mencari batas seperti itu. Pertanyaannya berubah dari "di mana target" menjadi "di indeks mana kondisinya pertama kali benar". Ini berguna saat ada nilai ganda, atau saat target tidak ada tetapi kamu ingin tahu tempat menyisipkannya.`,
          en: `Imagine a line of people standing from shortest to tallest. You are not looking for one certain person. You look for the first person who is at least 170 cm tall. Everyone to the left is shorter, and from that person on everyone is tall enough.

Binary search can find such a boundary. The question changes from "where is the target" to "at which index does the condition first become true". This helps with repeated values, or when the target is missing but you want to know where to insert it.`,
        },
      },
      {
        title: { id: "Pola setengah terbuka", en: "The half open pattern" },
        body: {
          id: `Di sini \`high\` dimulai dari \`xs.length\`, karena jawabannya boleh satu setelah indeks terakhir. Loop berjalan selama \`low < high\`.

Kalau \`xs[mid] < target\`, maka \`mid\` pasti bukan jawaban, jadi \`low = mid + 1\`. Kalau tidak, \`mid\` mungkin jawabannya, jadi \`high = mid\`, tanpa dikurangi 1. Saat \`low\` sama dengan \`high\`, itulah jawabannya.

Untuk target 5 di program ini, \`mid\` = 3 bernilai 5, jadi \`high\` = 3. Lalu \`mid\` = 1 bernilai 5, jadi \`high\` = 1. Terakhir \`mid\` = 0 bernilai 2, jadi \`low\` = 1. Hasilnya 1.`,
          en: `Here \`high\` starts at \`xs.length\`, because the answer may be one past the last index. The loop runs while \`low < high\`.

If \`xs[mid] < target\`, then \`mid\` is surely not the answer, so \`low = mid + 1\`. Otherwise \`mid\` may be the answer, so \`high = mid\`, without subtracting 1. When \`low\` equals \`high\`, that is the answer.

For target 5 in this program, \`mid\` = 3 holds 5, so \`high\` = 3. Then \`mid\` = 1 holds 5, so \`high\` = 1. Last, \`mid\` = 0 holds 2, so \`low\` = 1. The result is 1.`,
        },
        code: `int lowerBound(int[] xs, int target) {
    int low = 0;
    int high = xs.length;
    while (low < high) {
        int mid = low + (high - low) / 2;
        if (xs[mid] < target) low = mid + 1;
        else high = mid;
    }
    return low;
}

void main() {
    int[] xs = {2, 5, 5, 5, 8, 13};
    IO.println(lowerBound(xs, 5));
    IO.println(lowerBound(xs, 20));
}`,
      },
      {
        title: { id: "Posisi sisip dan cek keberadaan", en: "Insert position and existence" },
        body: {
          id: `Hasil \`lowerBound\` adalah posisi sisip: menaruh target di sana menjaga urutan. Untuk 20, hasilnya 6, yaitu panjang array.

Hasil itu belum berarti target ada. Periksa dulu bahwa indeksnya lebih kecil dari panjang array, lalu bandingkan nilainya dengan target.

Panjang array tidak bisa berubah, jadi menyisipkan berarti membuat array baru. Mencari posisinya O(log n), tetapi menyalin elemennya tetap O(n). \`add(index, value)\` pada \`ArrayList\` juga O(n), karena elemen setelahnya harus bergeser.`,
          en: `The result of \`lowerBound\` is the insert position: putting the target there keeps the order. For 20 the result is 6, the array length.

That result does not yet mean the target exists. First check that the index is below the array length, then compare the value with the target.

The length of an array cannot change, so inserting means building a new array. Finding the position is O(log n), but copying the elements is still O(n). \`add(index, value)\` on an \`ArrayList\` is also O(n), because the elements after it must shift.`,
        },
      },
      {
        title: { id: "Batas kedua", en: "The second boundary" },
        body: {
          id: `Ganti \`<\` menjadi \`<=\`, dan kamu mendapat indeks pertama yang lebih besar dari target. Selisih kedua batas adalah banyaknya kemunculan.

Pada {2, 5, 5, 5, 8, 13}, batas pertama untuk 5 adalah 1 dan batas kedua 4, jadi 5 muncul 3 kali. Keduanya O(log n), berapa pun banyaknya nilai ganda. Java punya \`Arrays.binarySearch\`, tetapi saat ada nilai ganda ia tidak menjamin indeks mana yang dikembalikan. Karena itu batas perlu kamu tulis sendiri.`,
          en: `Change \`<\` to \`<=\` and you get the first index greater than the target. The difference between the two boundaries is the number of appearances.

In {2, 5, 5, 5, 8, 13} the first boundary for 5 is 1 and the second is 4, so 5 appears 3 times. Both are O(log n), however many repeated values there are. Java has \`Arrays.binarySearch\`, but with repeated values it does not guarantee which index it returns. That is why you write the boundaries yourself.`,
        },
      },
      {
        title: { id: "Jangan campur pola", en: "Do not mix patterns" },
        body: {
          id: `Pola ini memakai \`low < high\` dan \`high = mid\`. Pola pencarian biasa memakai \`low <= high\` dan \`high = mid - 1\`. Mencampurnya bisa membuat loop macet atau melewatkan jawaban. Uji array kosong, target lebih kecil dari semua nilai, lebih besar dari semua nilai, dan semua nilai sama.`,
          en: `This pattern uses \`low < high\` and \`high = mid\`. The plain search pattern uses \`low <= high\` and \`high = mid - 1\`. Mixing them can make the loop stick or skip the answer. Test an empty array, a target below all values, above all values, and all values equal.`,
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "java-binary-search-2-first-seven",
      prompt: {
        id: "xs urut naik dan punya nilai ganda. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "xs is sorted in ascending order and has repeated values. Fill in the variables right after the given line has run.",
      },
      explanation: {
        id: "Saat xs[mid] sama dengan 7, pencarian tidak berhenti. high digeser ke mid untuk mencari 7 yang lebih kiri. Loop selesai saat low dan high sama, yaitu di indeks 1.",
        en: "When xs[mid] equals 7 the search does not stop. high moves to mid to look for a 7 further left. The loop ends when low and high meet, at index 1.",
      },
      task: {
        type: "trace",
        code: `void main() {
    int[] xs = {3, 7, 7, 7, 10, 12};
    int target = 7;
    int low = 0;
    int high = xs.length;
    while (low < high) {
        int mid = low + (high - low) / 2;
        if (xs[mid] < target) {
            low = mid + 1;
        } else {
            high = mid;
        }
    }
    IO.println(low);
}`,
        checkpoints: [
          { line: 11, visit: 1, variables: ["mid", "low", "high"] },
          { line: 11, visit: 2, variables: ["mid", "low", "high"] },
          { line: 9, visit: 1, variables: ["mid", "low", "high"] },
        ],
      },
    },
    {
      ...base,
      id: "java-binary-search-2-insert-where",
      prompt: {
        id: "Posisi sisip adalah indeks pertama yang nilainya lebih besar atau sama dengan target, atau panjang array jika tidak ada. Array: {5, 15, 25, 35}, urut naik.",
        en: "The insert position is the first index whose value is greater than or equal to target, or the array length if there is none. Array: {5, 15, 25, 35}, ascending.",
      },
      choices: [
        {
          prompt: { id: "Posisi sisip untuk 10", en: "Insert position for 10" },
          options: [
            { id: "0", en: "0" },
            { id: "1", en: "1" },
            { id: "-1", en: "-1" },
          ],
        },
        {
          prompt: { id: "Posisi sisip untuk 40", en: "Insert position for 40" },
          options: [
            { id: "4", en: "4" },
            { id: "3", en: "3" },
            { id: "-1", en: "-1" },
          ],
        },
      ],
      explanation: {
        id: "10 disisipkan sebelum 15, yang ada di indeks 1. 40 lebih besar dari semua nilai, jadi posisinya 4, satu setelah indeks terakhir. Karena itu high dimulai dari xs.length, bukan xs.length - 1.",
        en: "10 goes before 15, which is at index 1. 40 is larger than every value, so its position is 4, one past the last index. That is why high starts at xs.length, not at xs.length - 1.",
      },
      task: { type: "choice", answers: [1, 0] },
    },
    {
      ...base,
      id: "java-binary-search-2-insert-position",
      prompt: {
        id: "xs urut naik dan boleh punya nilai ganda. Tulis insertPosition(xs, target) yang mengembalikan indeks pertama i dengan xs[i] >= target, atau xs.length jika tidak ada. Jangan ubah xs. Waktunya harus O(log n): test besar memanggilnya berkali-kali, dan memeriksa satu per satu terlalu lambat.",
        en: "xs is sorted in ascending order and may have repeated values. Write insertPosition(xs, target), which returns the first index i with xs[i] >= target, or xs.length if there is none. Do not change xs. It must run in O(log n) time: a large test calls it many times, and checking one by one is too slow.",
      },
      starter: `int insertPosition(int[] xs, int target) {
    return 0;
}`,
      solution: `int insertPosition(int[] xs, int target) {
    int low = 0;
    int high = xs.length;
    while (low < high) {
        int mid = low + (high - low) / 2;
        if (xs[mid] < target) low = mid + 1;
        else high = mid;
    }
    return low;
}`,
      explanation: {
        id: "Semua indeks sebelum low berisi nilai yang lebih kecil dari target, dan semua indeks mulai dari high tidak lebih kecil. Saat keduanya bertemu, itulah batasnya. Jangan langsung return saat menemukan nilai yang sama, karena mungkin ada yang lebih kiri.",
        en: "Every index before low holds a value smaller than target, and every index from high on does not. Where they meet is the boundary. Do not return as soon as you see an equal value, because there may be one further left.",
      },
      task: {
        type: "code",
        tests: [
          { call: "insertPosition(new int[]{2, 6, 6, 11}, 6)", expected: "1" },
          { call: "insertPosition(new int[]{2, 6, 6, 11}, 7)", expected: "3" },
          { call: "insertPosition(new int[]{}, 2)", expected: "0", hidden: true },
          { call: "insertPosition(new int[]{4}, 9)", expected: "1", hidden: true },
          { call: "insertPosition(new int[]{-6, -2}, -10)", expected: "0", hidden: true },
          {
            call: "Optional.of(IntStream.range(0, 10000).map(i -> i * 2).toArray()).map(xs -> IntStream.range(0, 600).map(q -> insertPosition(xs, 19999 - q * 2)).sum()).get()",
            expected: "5820300",
            hidden: true,
          },
        ],
      },
    },
    {
      ...base,
      id: "java-binary-search-2-upper",
      prompt: {
        id: "xs urut naik. Perhatikan tanda <= pada perbandingan. Tulis semua output program, satu baris per IO.println().",
        en: "xs is sorted in ascending order. Note the <= in the comparison. Write everything the program prints, one line per IO.println().",
      },
      explanation: {
        id: "Dengan <=, nilai yang sama dengan target juga dilewati. Hasilnya indeks pertama yang nilainya lebih besar dari target. Untuk 4 itu 4, untuk 1 itu 0, dan untuk 9 itu panjang array, yaitu 5.",
        en: "With <=, values equal to target are skipped too. The result is the first index whose value is greater than target. For 4 that is 4, for 1 it is 0, and for 9 it is the array length, 5.",
      },
      task: {
        type: "output",
        code: `int after(int[] xs, int target) {
    int low = 0;
    int high = xs.length;
    while (low < high) {
        int mid = low + (high - low) / 2;
        if (xs[mid] <= target) low = mid + 1;
        else high = mid;
    }
    return low;
}

void main() {
    int[] xs = {2, 4, 4, 4, 9};
    IO.println(after(xs, 4));
    IO.println(after(xs, 1));
    IO.println(after(xs, 9));
}`,
      },
    },
    {
      ...base,
      id: "java-binary-search-2-stuck",
      prompt: {
        id: "xs adalah {2, 5, 9} dan target 9. Apa yang terjadi saat first(xs, 9) dipanggil?",
        en: "xs is {2, 5, 9} and target is 9. What happens when first(xs, 9) is called?",
      },
      code: `int first(int[] xs, int target) {
    int low = 0;
    int high = xs.length;
    while (low < high) {
        int mid = low + (high - low) / 2;
        if (xs[mid] < target) low = mid;
        else high = mid;
    }
    return low;
}

void main() {
    IO.println(first(new int[]{2, 5, 9}, 9));
}`,
      choices: [
        {
          prompt: { id: "Perilaku method", en: "Method behavior" },
          options: [
            { id: "Mengembalikan 2", en: "It returns 2" },
            { id: "Loop tidak pernah selesai", en: "The loop never ends" },
            { id: "Mengembalikan 3", en: "It returns 3" },
          ],
        },
      ],
      explanation: {
        id: "Setelah dua putaran, low = 1 dan high = 2, sehingga mid = 1. Karena 5 < 9, low diisi 1 lagi dan tidak ada yang berubah. Gunakan low = mid + 1, karena mid sudah pasti bukan jawabannya.",
        en: "After two turns low = 1 and high = 2, so mid = 1. Because 5 < 9, low is set to 1 again and nothing changes. Use low = mid + 1, since mid is surely not the answer.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "java-binary-search-2-count-equal",
      prompt: {
        id: "xs urut naik dan boleh punya banyak nilai ganda. Tulis countEqual(xs, target) yang mengembalikan berapa kali target muncul (0 jika tidak ada). Jangan ubah xs. Waktunya harus O(log n): test besar punya ribuan nilai sama, jadi menghitung satu per satu terlalu lambat.",
        en: "xs is sorted in ascending order and may have many repeated values. Write countEqual(xs, target), which returns how many times target appears (0 if never). Do not change xs. It must run in O(log n) time: a large test has thousands of equal values, so counting one by one is too slow.",
      },
      starter: `int countEqual(int[] xs, int target) {
    return 0;
}`,
      solution: `int boundary(int[] xs, int target, boolean skipEqual) {
    int low = 0;
    int high = xs.length;
    while (low < high) {
        int mid = low + (high - low) / 2;
        if (xs[mid] < target || (skipEqual && xs[mid] == target)) low = mid + 1;
        else high = mid;
    }
    return low;
}

int countEqual(int[] xs, int target) {
    return boundary(xs, target, true) - boundary(xs, target, false);
}`,
      explanation: {
        id: "Cari dua batas: indeks pertama yang >= target dan indeks pertama yang > target. Selisihnya adalah jumlah kemunculan, dan menjadi 0 kalau target tidak ada. Menemukan satu target lalu menyebar ke kiri dan kanan bisa memakan n langkah.",
        en: "Find two boundaries: the first index >= target and the first index > target. Their difference is the number of appearances, and it is 0 when target is missing. Finding one target and then spreading left and right can take n steps.",
      },
      task: {
        type: "code",
        tests: [
          { call: "countEqual(new int[]{2, 3, 3, 3, 8}, 3)", expected: "3" },
          { call: "countEqual(new int[]{2, 3, 8}, 4)", expected: "0" },
          { call: "countEqual(new int[]{}, 1)", expected: "0", hidden: true },
          { call: "countEqual(new int[]{6, 6, 6}, 6)", expected: "3", hidden: true },
          { call: "countEqual(new int[]{-5, -5, 1}, -5)", expected: "2", hidden: true },
          {
            call: "Optional.of(IntStream.range(0, 10000).map(i -> i < 5000 ? 1 : 3).toArray()).map(xs -> IntStream.range(0, 600).map(q -> countEqual(xs, q % 2 == 0 ? 1 : 3)).sum()).get()",
            expected: "3000000",
            hidden: true,
          },
        ],
      },
    },
    {
      ...base,
      id: "java-binary-search-2-exists",
      prompt: {
        id: "check() mencetak posisi sisip dan apakah target benar-benar ada. Tulis semua output program, satu baris per IO.println().",
        en: "check() prints the insert position and whether the target is really there. Write everything the program prints, one line per IO.println().",
      },
      ...varying(
        [6, 3, 5, 1],
        (int) => [int(2, 9), int(2, 5), int(2, 5), int(1, 3)],
        ([a, up, more, past]) => {
          const b = a + up;
          const c = b + more;
          return {
            explanation: {
              id: `${b} ada, mulai di indeks 1. ${b + 1} tidak ada, dan posisi sisipnya 3, tempat ${c} berada. ${c + past} lebih besar dari semua nilai, jadi posisinya 4. Karena low < xs.length diperiksa dulu, xs[4] tidak pernah dibaca, sehingga tidak ada exception.`,
              en: `${b} is there, starting at index 1. ${b + 1} is missing, and its insert position is 3, where ${c} sits. ${c + past} is larger than every value, so its position is 4. Because low < xs.length is checked first, xs[4] is never read, so there is no exception.`,
            },
            task: {
              type: "output",
              code: `void check(int[] xs, int target) {
    int low = 0;
    int high = xs.length;
    while (low < high) {
        int mid = low + (high - low) / 2;
        if (xs[mid] < target) low = mid + 1;
        else high = mid;
    }
    boolean found = low < xs.length && xs[low] == target;
    IO.println(low + " " + found);
}

void main() {
    int[] xs = {${a}, ${b}, ${b}, ${c}};
    check(xs, ${b});
    check(xs, ${b + 1});
    check(xs, ${c + past});
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-binary-search-2-grow",
      prompt: {
        id: "Setiap nilai disisipkan di posisi sisipnya. xs.add(low, v) menyisipkan v di indeks low. Tulis semua output program, satu baris per IO.println().",
        en: "Every value is inserted at its insert position. xs.add(low, v) inserts v at index low. Write everything the program prints, one line per IO.println().",
      },
      ...varying(
        [7, 3, 9, 1],
        (int) => [int(4, 9), int(1, 3), int(1, 9), int(1, 9)],
        (picked) => {
          const values = picked.map((p, i) => p * 4 + i);
          const places = values.map((v, i) => values.slice(0, i).filter((w) => w < v).length);
          return {
            explanation: {
              id: `Posisi sisip sama dengan banyaknya nilai yang sudah ada dan lebih kecil. Untuk ${values.join(", ")} posisinya ${places.join(", ")}. List selalu tetap urut, jadi binary search boleh dipakai lagi pada nilai berikutnya.`,
              en: `The insert position equals how many values already there are smaller. For ${values.join(", ")} the positions are ${places.join(", ")}. The list always stays sorted, so binary search works again for the next value.`,
            },
            task: {
              type: "output",
              code: `void main() {
    var xs = new ArrayList<Integer>();
    int[] values = {${values.join(", ")}};
    for (int v : values) {
        int low = 0;
        int high = xs.size();
        while (low < high) {
            int mid = low + (high - low) / 2;
            if (xs.get(mid) < v) low = mid + 1;
            else high = mid;
        }
        xs.add(low, v);
        IO.println(low);
    }
    IO.println(xs);
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-binary-search-2-below",
      prompt: {
        id: "below() mencari nilai terbesar yang lebih kecil dari target. Tulis semua output program, satu baris per IO.println().",
        en: "below() looks for the largest value smaller than target. Write everything the program prints, one line per IO.println().",
      },
      ...varying(
        [6, 2, 5, 3, 4],
        (int) => [int(3, 9), int(2, 6), int(2, 6), int(2, 6), int(2, 6)],
        ([start, a, b, c, d]) => {
          const xs = [a, b, c, d].reduce((list, gap) => [...list, list[list.length - 1] + gap], [start]);
          return {
            explanation: {
              id: `low berhenti di indeks pertama yang >= target, jadi jawabannya satu di kirinya. Untuk ${xs[2]} hasilnya ${xs[1]}, bukan ${xs[2]}, karena harus lebih kecil. Untuk ${xs[3] + 1} hasilnya ${xs[3]}. Untuk ${xs[0]} tidak ada yang lebih kecil, jadi -1.`,
              en: `low stops at the first index >= target, so the answer is one to its left. For ${xs[2]} the result is ${xs[1]}, not ${xs[2]}, because it must be smaller. For ${xs[3] + 1} it is ${xs[3]}. For ${xs[0]} nothing is smaller, so -1.`,
            },
            task: {
              type: "output",
              code: `int below(int[] xs, int target) {
    int low = 0;
    int high = xs.length;
    while (low < high) {
        int mid = low + (high - low) / 2;
        if (xs[mid] < target) low = mid + 1;
        else high = mid;
    }
    if (low == 0) return -1;
    return xs[low - 1];
}

void main() {
    int[] xs = {${xs.join(", ")}};
    IO.println(below(xs, ${xs[2]}));
    IO.println(below(xs, ${xs[3] + 1}));
    IO.println(below(xs, ${xs[0]}));
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-binary-search-2-falling",
      prompt: {
        id: "xs urut TURUN. Program mencari indeks pertama yang nilainya <= target. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "xs is sorted in DESCENDING order. The program looks for the first index whose value is <= target. Fill in the variables right after the given line has run.",
      },
      ...varying(
        [2, 5, 3, 4, 2, 3, 4, 1, 0],
        (int) => [int(1, 9), int(2, 5), int(2, 5), int(2, 5), int(2, 5), int(2, 5), int(2, 5), int(0, 3), int(0, 1)],
        ([bottom, a, b, c, d, e, f, pick, extra]) => {
          const xs = [a, b, c, d, e, f].reduce((list, gap) => [list[0] + gap, ...list], [bottom]);
          const at = [1, 2, 4, 5][pick];
          const target = xs[at] + extra;
          return {
            explanation: {
              id: `Di urutan turun, nilai yang terlalu besar ada di kiri, jadi xs[mid] > target membuat low = mid + 1. Kalau tidak, mid mungkin jawabannya, jadi high = mid. Untuk target ${target} keduanya bertemu di indeks ${at}, yang berisi ${xs[at]}.`,
              en: `In descending order the values that are too large are on the left, so xs[mid] > target gives low = mid + 1. Otherwise mid may be the answer, so high = mid. For target ${target} the two meet at index ${at}, which holds ${xs[at]}.`,
            },
            task: {
              type: "trace",
              code: `void main() {
    int[] xs = {${xs.join(", ")}};
    int target = ${target};
    int low = 0;
    int high = xs.length;
    while (low < high) {
        int mid = low + (high - low) / 2;
        if (xs[mid] > target) low = mid + 1;
        else high = mid;
    }
    IO.println(low);
}`,
              checkpoints: [
                { line: 7, visit: 2, variables: ["mid", "low", "high"] },
                { line: 7, visit: 3, variables: ["mid", "low", "high"] },
                { line: 11, visit: 1, variables: ["low"] },
              ],
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-binary-search-2-first-bad",
      prompt: {
        id: "Versi 1 sampai n. Mulai dari firstBad, semua versi rusak. Program mencari versi rusak pertama tanpa array. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "Versions 1 to n. From firstBad on, every version is broken. The program finds the first broken version without an array. Fill in the variables right after the given line has run.",
      },
      ...varying(
        [50, 37],
        (int) => {
          const n = int(40, 60);
          return [n, int(2, n)];
        },
        ([n, firstBad]) => ({
          explanation: {
            id: `Kondisinya mid >= firstBad: false untuk versi bagus, true mulai dari versi ${firstBad}. Kalau true, mid masih mungkin jawabannya, jadi high = mid. Kalau false, low = mid + 1. Keduanya bertemu di ${firstBad}.`,
            en: `The condition is mid >= firstBad: false for good versions, true from version ${firstBad} on. When it is true, mid may still be the answer, so high = mid. When false, low = mid + 1. The two meet at ${firstBad}.`,
          },
          task: {
            type: "trace",
            code: `void main() {
    int n = ${n};
    int firstBad = ${firstBad};
    int low = 1;
    int high = n;
    while (low < high) {
        int mid = low + (high - low) / 2;
        if (mid >= firstBad) {
            high = mid;
        } else {
            low = mid + 1;
        }
    }
    IO.println(low);
}`,
            checkpoints: [
              { line: 7, visit: 1, variables: ["mid", "low", "high"] },
              { line: 7, visit: 2, variables: ["mid", "low", "high"] },
              { line: 14, visit: 1, variables: ["low"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-binary-search-2-last-index",
      prompt: {
        id: "xs = {3, 7, 7, 7, 12}. lowerBound(xs, t) memberi indeks pertama yang >= t, dan after(xs, t) indeks pertama yang > t.",
        en: "xs = {3, 7, 7, 7, 12}. lowerBound(xs, t) gives the first index >= t, and after(xs, t) the first index > t.",
      },
      choices: [
        {
          prompt: { id: "Indeks terakhir nilai 7", en: "Last index of the value 7" },
          options: [
            { id: "lowerBound(xs, 7) + 1", en: "lowerBound(xs, 7) + 1" },
            { id: "after(xs, 7)", en: "after(xs, 7)" },
            { id: "after(xs, 7) - 1", en: "after(xs, 7) - 1" },
            { id: "lowerBound(xs, 7) - 1", en: "lowerBound(xs, 7) - 1" },
          ],
        },
        {
          prompt: { id: "Nilai after(xs, 5) - 1, padahal 5 tidak ada", en: "The value of after(xs, 5) - 1, although 5 is missing" },
          options: [
            { id: "1", en: "1" },
            { id: "0", en: "0" },
            { id: "-1", en: "-1" },
          ],
        },
      ],
      explanation: {
        id: "after(xs, 7) = 4, satu setelah 7 yang terakhir, jadi dikurangi 1. Untuk 5, after(xs, 5) = 1, sehingga hasilnya 0, indeks milik nilai 3. Karena itu kamu tetap harus memeriksa apakah nilai di indeks itu sama dengan target.",
        en: "after(xs, 7) = 4, one past the last 7, so subtract 1. For 5, after(xs, 5) = 1, so the result is 0, the index of the value 3. That is why you still have to check that the value at that index equals the target.",
      },
      task: { type: "choice", answers: [2, 1] },
    },
    {
      ...base,
      id: "java-binary-search-2-skips",
      prompt: {
        id: "Method ini seharusnya mengembalikan indeks pertama yang >= target. Ia menulis high = mid - 1. Apa hasil first(new int[]{3, 6, 10, 13, 18}, 10)?",
        en: "This method should return the first index >= target. It writes high = mid - 1. What is the result of first(new int[]{3, 6, 10, 13, 18}, 10)?",
      },
      code: `int first(int[] xs, int target) {
    int low = 0;
    int high = xs.length;
    while (low < high) {
        int mid = low + (high - low) / 2;
        if (xs[mid] < target) low = mid + 1;
        else high = mid - 1;
    }
    return low;
}

void main() {
    IO.println(first(new int[]{3, 6, 10, 13, 18}, 10));
}`,
      choices: [
        {
          prompt: { id: "Hasil", en: "Result" },
          options: [
            { id: "3", en: "3" },
            { id: "1", en: "1" },
            { id: "2", en: "2" },
            { id: "Loop tidak pernah selesai", en: "The loop never ends" },
          ],
        },
      ],
      explanation: {
        id: "mid = 2 sudah bernilai 10, tetapi high = mid - 1 = 1 membuang jawabannya dari rentang. Setelah itu low menjadi 1 dan loop selesai. Di pola ini mid yang mungkin benar harus dipertahankan dengan high = mid.",
        en: "mid = 2 already holds 10, but high = mid - 1 = 1 throws the answer out of the range. Then low becomes 1 and the loop ends. In this pattern a mid that may be right has to be kept with high = mid.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "java-binary-search-2-in-range",
      prompt: {
        id: "xs urut naik dan boleh punya nilai ganda. Tulis countInRange(xs, minValue, maxValue) yang mengembalikan banyaknya elemen dari minValue sampai maxValue, keduanya termasuk. Jika minValue > maxValue, hasilnya 0. Jangan ubah xs. Waktunya harus O(log n): test besar memanggilnya berkali-kali.",
        en: "xs is sorted in ascending order and may have repeated values. Write countInRange(xs, minValue, maxValue), which returns how many elements lie from minValue to maxValue, both included. If minValue > maxValue, the result is 0. Do not change xs. It must run in O(log n) time: a large test calls it many times.",
      },
      starter: `int countInRange(int[] xs, int minValue, int maxValue) {
    return 0;
}`,
      solution: `int boundary(int[] xs, int target, boolean skipEqual) {
    int low = 0;
    int high = xs.length;
    while (low < high) {
        int mid = low + (high - low) / 2;
        if (xs[mid] < target || (skipEqual && xs[mid] == target)) low = mid + 1;
        else high = mid;
    }
    return low;
}

int countInRange(int[] xs, int minValue, int maxValue) {
    if (minValue > maxValue) return 0;
    return boundary(xs, maxValue, true) - boundary(xs, minValue, false);
}`,
      explanation: {
        id: "Batas kiri adalah indeks pertama >= minValue, dan batas kanan indeks pertama > maxValue. Selisihnya adalah jumlah elemen di antaranya. Kedua nilai batas tidak perlu ada di xs.",
        en: "The left boundary is the first index >= minValue, and the right one is the first index > maxValue. Their difference is the number of elements between them. Neither limit value has to be in xs.",
      },
      task: {
        type: "code",
        tests: [
          { call: "countInRange(new int[]{3, 5, 5, 8, 10}, 5, 8)", expected: "3" },
          { call: "countInRange(new int[]{3, 5, 5, 8, 10}, 6, 7)", expected: "0" },
          { call: "countInRange(new int[]{}, 1, 9)", expected: "0", hidden: true },
          { call: "countInRange(new int[]{2, 6, 7}, 7, 2)", expected: "0", hidden: true },
          { call: "countInRange(new int[]{2, 6, 7}, -3, 40)", expected: "3", hidden: true },
          {
            call: "Optional.of(IntStream.range(0, 10000).toArray()).map(xs -> IntStream.range(0, 600).map(q -> countInRange(xs, q, 9999 - q)).sum()).get()",
            expected: "5640600",
            hidden: true,
          },
        ],
      },
    },
    {
      ...base,
      id: "java-binary-search-2-stairs",
      prompt: {
        id: "Tangga dengan k anak tangga memakai 1 + 2 + ... + k = k * (k + 1) / 2 balok. Tulis smallestSteps(n) yang mengembalikan k terkecil dengan balok minimal n, untuk 0 ≤ n ≤ 10000. Cari batasnya dengan binary search pada k.",
        en: "Stairs with k steps use 1 + 2 + ... + k = k * (k + 1) / 2 blocks. Write smallestSteps(n), which returns the smallest k that uses at least n blocks, for 0 ≤ n ≤ 10000. Find the boundary with binary search over k.",
      },
      starter: `int smallestSteps(int n) {
    return 0;
}`,
      solution: `int smallestSteps(int n) {
    int low = 0;
    int high = n;
    while (low < high) {
        int mid = low + (high - low) / 2;
        if (mid * (mid + 1) / 2 < n) low = mid + 1;
        else high = mid;
    }
    return low;
}`,
      explanation: {
        id: "Kondisi balok >= n bernilai false untuk k kecil, lalu true terus. Jadi ada satu batas yang bisa dicari tanpa array. k = n selalu cukup, sehingga high = n aman.",
        en: "The condition blocks >= n is false for small k and then stays true. So there is one boundary that can be found without an array. k = n is always enough, so high = n is safe.",
      },
      task: {
        type: "code",
        tests: [
          { call: "smallestSteps(15)", expected: "5" },
          { call: "smallestSteps(16)", expected: "6" },
          { call: "smallestSteps(0)", expected: "0", hidden: true },
          { call: "smallestSteps(1)", expected: "1", hidden: true },
          { call: "smallestSteps(2)", expected: "2", hidden: true },
          { call: "smallestSteps(10000)", expected: "141", hidden: true },
        ],
      },
    },
  ],
};
