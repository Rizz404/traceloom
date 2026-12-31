import type { LevelContent } from "../types";

const base = { version: 1, level: "combination-permutation-2" };
const predict = {
  id: "Tulis semua output program, satu baris per `IO.println()`.",
  en: "Write everything the program prints, one line per `IO.println()`.",
};

export const combinationPermutation2: LevelContent = {
  lesson: {
    level: "combination-permutation-2",
    sections: [
      {
        title: { id: "Antrean foto", en: "Lining up for a photo" },
        body: {
          id: "Tiga teman berdiri berjajar untuk foto. Ana di kiri dan Budi di tengah berbeda dengan Budi di kiri dan Ana di tengah. Pada permutation, urutan penting.\n\nUntuk posisi pertama ada 3 pilihan, posisi kedua 2, dan posisi ketiga 1. Totalnya 3 × 2 × 1 = 6, ditulis 3!. Jumlah ini tumbuh sangat cepat: 10! sudah lebih dari tiga juta.\n\nDalam backtracking, setiap level mengisi satu posisi dengan elemen yang belum terpakai, lalu membebaskannya lagi.\n\nBandingkan dengan combination. Di sana, `ab` dan `ba` adalah pilihan yang sama, sehingga hanya dihitung sekali. Di permutation keduanya berbeda dan harus muncul. Itu sebabnya kita tidak memakai `start`: setiap posisi boleh mengambil elemen mana pun yang masih bebas.\n\nHasil baru dicatat saat semua posisi terisi. Itulah base case. Urutan keluarnya mengikuti urutan elemen di input, karena loop selalu mencoba dari kiri.",
          en: "Three friends line up for a photo. Ana on the left with Budi in the middle differs from Budi on the left with Ana in the middle. In a permutation, order matters.\n\nThe first position has 3 options, the second 2 and the third 1. That makes 3 × 2 × 1 = 6, written 3!. The number grows very fast: 10! is already over three million.\n\nIn backtracking, each level fills one position with an element that is not in use, then frees it again.\n\nCompare this with combinations. There, `ab` and `ba` are the same pick and are counted once. In permutations they differ and both must appear. That is why there is no `start`: each position may take any element that is still free.\n\nA result is recorded only when every position is filled. That is the base case. The output order follows the input order, because the loop always tries from the left.",
        },
      },
      {
        title: { id: "Menandai yang sudah dipakai", en: "Marking what is used" },
        body: {
          id: "Array `used` mencatat posisi elemen yang sedang dipakai. `new boolean[n]` awalnya berisi `false` semua. Baris 7 sampai 9 melewati elemen yang terpakai, baris 10 menandai, baris 12 membebaskan.\n\nJejak program di bawah: ambil a, lalu b, cetak `ab`. b dibebaskan, a dibebaskan. Ambil b, lalu a, cetak `ba`.\n\nBerbeda dari combination, loop selalu mulai dari 0, karena elemen di sebelah kiri boleh muncul belakangan.",
          en: "The `used` array records which positions are in use. `new boolean[n]` starts with all `false`. Lines 7 to 9 skip a used element, line 10 marks it and line 12 frees it.\n\nTrace of the program below: take a, then b, print `ab`. b is freed, then a. Take b, then a, print `ba`.\n\nUnlike combinations, the loop always starts at 0, because an element from the left may appear later.",
        },
        code: `void go(String items, boolean[] used, String text) {
    if (text.length() == items.length()) {
        IO.println(text);
        return;
    }
    for (int i = 0; i < items.length(); i++) {
        if (used[i]) {
            continue;
        }
        used[i] = true;
        go(items, used, text + items.charAt(i));
        used[i] = false;
    }
}

void main() {
    go("ab", new boolean[2], "");
}`,
      },
      {
        title: { id: "Elemen kembar", en: "Equal elements" },
        body: {
          id: "Untuk `aab`, cara di atas menghasilkan setiap teks dua kali, karena kedua a dianggap berbeda.\n\nSalah satu perbaikan: urutkan dulu agar yang kembar bersebelahan. Lalu lewati elemen jika sama dengan tetangga kirinya dan tetangga itu belum dipakai. Akibatnya, elemen kembar selalu diambil dari kiri ke kanan.\n\nDi program bawah, `HashSet` dipakai di tiap level sebagai cara lain: satu huruf hanya dicoba sekali di posisi yang sama. `add` mengembalikan `false` jika huruf itu sudah ada. Hasilnya `aab`, `aba`, `baa`.",
          en: "For `aab`, the method above produces every text twice, because the two a letters are treated as different.\n\nOne fix: sort first so equal elements are neighbors. Then skip an element when it equals its left neighbor and that neighbor is not in use. Equal elements are then always taken from left to right.\n\nThe program below shows another way, a `HashSet` on each level: each letter is tried only once at the same position. `add` returns `false` if the letter is already there. It prints `aab`, `aba` and `baa`.",
        },
        code: `void go(String text, String rest) {
    if (rest.isEmpty()) {
        IO.println(text);
    }
    Set<Character> tried = new HashSet<>();
    for (int i = 0; i < rest.length(); i++) {
        if (!tried.add(rest.charAt(i))) {
            continue;
        }
        go(text + rest.charAt(i), rest.substring(0, i) + rest.substring(i + 1));
    }
}

void main() {
    go("", "aab");
}`,
      },
      {
        title: { id: "Ringkasan", en: "Summary" },
        body: {
          id: "Urutan penting berarti permutation. Tandai yang dipakai, dan batalkan tandanya setelah recursion.\n\nKalau ada nilai kembar, cegah cabang ganda sejak awal. Itu lebih hemat daripada membentuk semuanya lalu membuang duplikat.\n\nSelalu uji dengan input kecil, karena n! membesar jauh lebih cepat daripada 2^n untuk n yang besar.",
          en: "If order matters, it is a permutation. Mark what you use and remove the mark after the recursion.\n\nWith equal values, stop the duplicate branches from the start. That is cheaper than building everything and then removing repeats.\n\nAlways test with small inputs, because n! grows far faster than 2^n for large n.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "java-combination-permutation-2-order",
      prompt: predict,
      explanation: {
        id: "Posisi pertama mencoba p, q, lalu r. Untuk tiap pilihan, posisi berikutnya memakai huruf yang belum terpakai sesuai urutan aslinya. Ada 3 × 2 × 1 = 6 hasil.",
        en: "The first position tries p, q and then r. For each choice, the next positions use the unused letters in their original order. There are 3 × 2 × 1 = 6 results.",
      },
      task: {
        type: "output",
        code: `void go(Set<Character> used, String text) {
    if (text.length() == 3) {
        IO.println(text);
        return;
    }
    for (char ch : "pqr".toCharArray()) {
        if (used.contains(ch)) {
            continue;
        }
        used.add(ch);
        go(used, text + ch);
        used.remove(ch);
    }
}

void main() {
    go(new HashSet<>(), "");
}`,
      },
    },
    {
      ...base,
      id: "java-combination-permutation-2-count",
      prompt: {
        id: "Hitung susunan yang berbeda. Semua huruf dipakai tepat sekali.",
        en: "Count the different arrangements. Every letter is used exactly once.",
      },
      choices: [
        {
          prompt: { id: "Huruf a, b, c, d, e", en: "Letters a, b, c, d, e" },
          options: [
            { id: "25", en: "25" },
            { id: "120", en: "120" },
            { id: "15", en: "15" },
          ],
        },
        {
          prompt: { id: "Huruf a, a, b, b", en: "Letters a, a, b, b" },
          options: [
            { id: "24", en: "24" },
            { id: "12", en: "12" },
            { id: "6", en: "6" },
          ],
        },
      ],
      explanation: {
        id: "Lima huruf berbeda memberi 5 × 4 × 3 × 2 × 1 = 120 susunan. Untuk a, a, b, b, dua huruf a bisa ditukar dan dua huruf b bisa ditukar tanpa mengubah teks, jadi 24 / (2 × 2) = 6.",
        en: "Five different letters give 5 × 4 × 3 × 2 × 1 = 120 arrangements. For a, a, b, b the two a letters can trade places, and so can the two b letters, without changing the text, so 24 / (2 × 2) = 6.",
      },
      task: { type: "choice", answers: [1, 2] },
    },
    {
      ...base,
      id: "java-combination-permutation-2-swap-trace",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2, 3].",
        en: "Fill in the variables right after the given line has run. Write arrays like [1, 2, 3].",
      },
      explanation: {
        id: "Posisi `k` diisi dengan menukar `a[k]` dan `a[i]`. Saat kembali, pertukaran yang sama dilakukan lagi sehingga array pulih. Permutasi yang selesai berurutan [4, 5, 6], [4, 6, 5], lalu [5, 4, 6].",
        en: "Position `k` is filled by swapping `a[k]` and `a[i]`. On the way back the same swap runs again, which restores the array. The finished permutations come as [4, 5, 6], [4, 6, 5] and then [5, 4, 6].",
      },
      task: {
        type: "trace",
        code: `int[] a = {4, 5, 6};
int done = 0;

void swap(int i, int j) {
    int temp = a[i];
    a[i] = a[j];
    a[j] = temp;
}

void go(int k) {
    if (k == a.length) {
        done++;
        return;
    }
    for (int i = k; i < a.length; i++) {
        swap(k, i);
        go(k + 1);
        swap(k, i);
    }
}

void main() {
    go(0);
}`,
        checkpoints: [
          { line: 12, visit: 1, variables: ["a", "done"] },
          { line: 12, visit: 2, variables: ["a", "done"] },
          { line: 12, visit: 3, variables: ["a", "done"] },
        ],
      },
    },
    {
      ...base,
      id: "java-combination-permutation-2-skip-duplicates",
      prompt: predict,
      explanation: {
        id: "Array sudah terurut, jadi angka kembar bersebelahan. Aturan lewati membuat 3 kedua hanya dipakai setelah 3 pertama terpakai. Hasilnya hanya tiga susunan yang berbeda.",
        en: "The array is sorted, so equal numbers sit next to each other. The skip rule lets the second 3 be used only after the first 3 is in use. Only the three different arrangements come out.",
      },
      task: {
        type: "output",
        code: `void go(int[] a, boolean[] used, String text) {
    if (text.length() == a.length) {
        IO.println(text);
        return;
    }
    for (int i = 0; i < a.length; i++) {
        if (used[i]) {
            continue;
        }
        if (i > 0 && a[i] == a[i - 1] && !used[i - 1]) {
            continue;
        }
        used[i] = true;
        go(a, used, text + a[i]);
        used[i] = false;
    }
}

void main() {
    go(new int[]{3, 3, 7}, new boolean[3], "");
}`,
      },
    },
    {
      ...base,
      id: "java-combination-permutation-2-ordered-pairs",
      prompt: {
        id: "Hitung hanya pemanggilan `IO.println()` saat `work(n)` dipanggil sekali. Berapa jumlahnya untuk n = 8, apa rumusnya, dan bagaimana pertumbuhannya?",
        en: "Count only the `IO.println()` calls when `work(n)` is called once. How many are there for n = 8, what is the formula, and how does it grow?",
      },
      explanation: {
        id: "Ini mencetak pasangan berurutan dari dua elemen berbeda. Ada n pilihan pertama dan n - 1 pilihan kedua, jadi n^2 - n. Suku n^2 mendominasi, sehingga kuadratik.",
        en: "This prints the ordered pairs of two different elements. There are n first choices and n - 1 second choices, so n^2 - n. The n^2 term dominates, so it is quadratic.",
      },
      task: {
        type: "complexity",
        code: `void work(int n) {
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            if (i != j) {
                IO.println(i + " " + j);
            }
        }
    }
}`,
        call: "work(n)",
        n: 8,
        formula: "n^2 - n",
        growth: "quadratic",
      },
    },
    {
      ...base,
      id: "java-combination-permutation-2-unique",
      prompt: {
        id: "`arrangements(String text)` harus mengembalikan `List<String>` berisi semua susunan berbeda dari karakter `text`, masing-masing sekali, dalam urutan menaik. `text` hanya berisi huruf kecil, boleh berulang, dan boleh kosong (hasilnya berisi satu string kosong). Kamu boleh menambah method bantu.",
        en: "`arrangements(String text)` must return a `List<String>` with every different arrangement of the characters of `text`, each once, in ascending order. `text` holds only lowercase letters, may repeat them, and may be empty (the result holds one empty string). You may add helper methods.",
      },
      starter: `List<String> arrangements(String text) {
    return new ArrayList<>(List.of(text));
}`,
      solution: `List<String> arrangements(String text) {
    char[] a = text.toCharArray();
    Arrays.sort(a);
    List<String> result = new ArrayList<>();
    go(a, new boolean[a.length], "", result);
    return result;
}

void go(char[] a, boolean[] used, String current, List<String> result) {
    if (current.length() == a.length) {
        result.add(current);
        return;
    }
    for (int i = 0; i < a.length; i++) {
        if (used[i]) {
            continue;
        }
        if (i > 0 && a[i] == a[i - 1] && !used[i - 1]) {
            continue;
        }
        used[i] = true;
        go(a, used, current + a[i], result);
        used[i] = false;
    }
}`,
      explanation: {
        id: "Urutkan dulu karakternya dengan `Arrays.sort`, sehingga hasil keluar menaik dan huruf kembar bersebelahan. Lewati huruf kembar jika kembarannya di kiri belum dipakai. Tanpa aturan itu, teks seperti aab menghasilkan susunan ganda.",
        en: "Sort the characters first with `Arrays.sort`, so results come out in ascending order and equal letters are neighbors. Skip a letter when its twin on the left is not in use. Without that rule a text like aab gives repeated arrangements.",
      },
      task: {
        type: "code",
        tests: [
          { call: 'arrangements("ba")', expected: 'List.of("ab", "ba")' },
          { call: 'arrangements("aab")', expected: 'List.of("aab", "aba", "baa")' },
          { call: 'arrangements("")', expected: 'List.of("")', hidden: true },
          { call: 'arrangements("zzz")', expected: 'List.of("zzz")', hidden: true },
          { call: 'arrangements("cab")', expected: 'List.of("abc", "acb", "bac", "bca", "cab", "cba")', hidden: true },
        ],
      },
    },
  ],
};
