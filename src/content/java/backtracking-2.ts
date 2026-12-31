import type { LevelContent } from "../types";

const base = { version: 1, level: "backtracking-2" };

export const backtracking2: LevelContent = {
  lesson: {
    level: "backtracking-2",
    sections: [
      {
        title: { id: "Berhenti di jalan buntu lebih awal", en: "Leave dead ends early" },
        body: {
          id: "Bayangkan kamu menyusun jadwal dan dua kelas pertama sudah bentrok. Tidak ada gunanya mengisi sisa minggu. Kamu langsung ganti pilihan itu.\n\nPruning berarti memangkas cabang yang sudah pasti tidak menghasilkan jawaban. Constraint adalah aturan yang harus dipenuhi jawaban. Kalau aturan sudah dilanggar dan tidak bisa diperbaiki, jangan lanjutkan.\n\nMemeriksa sebelum memanggil recursion membuang seluruh subpohon di bawahnya sekaligus, bukan hanya satu hasil.\n\nBedakan dua cara ini. Cara pertama membentuk semua kemungkinan sampai lengkap, lalu menyaring yang valid. Cara kedua menolak pilihan buruk sejak awal. Keduanya bisa memberi jawaban yang sama, tetapi cara kedua tidak membuang waktu pada cabang yang sudah gagal.\n\nTempat memeriksa bisa di dalam loop sebelum memanggil, seperti pada contoh berikut, atau di awal method sebagai base case tambahan. Keduanya sah. Yang pertama menghindari pemanggilan yang sia-sia.",
          en: "Imagine planning a timetable where the first two classes already clash. Filling in the rest of the week is pointless. You change that choice right away.\n\nPruning means cutting a branch that can no longer produce an answer. A constraint is a rule an answer must satisfy. If a rule is already broken and cannot be repaired, do not go on.\n\nChecking before the recursive call removes the whole subtree below it at once, not just one result.\n\nCompare two approaches. The first builds every possibility in full and then filters the valid ones. The second rejects bad choices right away. Both can give the same answer, but the second wastes no time on branches that have already failed.\n\nThe check can sit inside the loop before the call, as in the next example, or at the start of the method as an extra base case. Both are valid. The first avoids useless calls.",
        },
      },
      {
        title: { id: "Contoh: tanpa dua huruf sama berurutan", en: "Example: no equal neighbors" },
        body: {
          id: "Program di bawah membentuk teks tiga huruf dari a dan b, tanpa dua huruf sama bersebelahan. Baris 7 memangkas: jika teks sudah berakhir dengan huruf baru itu, lewati.\n\nJejaknya: mulai a. Huruf a dilewati, jadi lanjut b, lalu di level ketiga hanya a yang lolos, mencetak `aba`. Kembali ke awal, pilih b, dan hasilnya `bab`.\n\nTanpa pruning ada 8 teks. Dengan aturan ini hanya 2 yang dibentuk, dan cabang `aa` tidak pernah dijelajahi.",
          en: "The program below builds three-letter texts from a and b with no two equal letters side by side. Line 7 prunes: if the text already ends with the new letter, skip it.\n\nThe trace: start with a. Another a is skipped, so go on with b, then on the third level only a passes, printing `aba`. Back at the start, choose b, which gives `bab`.\n\nWithout pruning there are 8 texts. With this rule only 2 are built, and the `aa` branch is never explored.",
        },
        code: `void go(String text) {
    if (text.length() == 3) {
        IO.println(text);
        return;
    }
    for (String ch : new String[]{"a", "b"}) {
        if (text.endsWith(ch)) {
            continue;
        }
        go(text + ch);
    }
}

void main() {
    go("");
}`,
      },
      {
        title: { id: "Pruning harus aman", en: "Pruning must be safe" },
        body: {
          id: "Pangkas hanya jika kamu yakin tidak ada jawaban di bawah cabang itu. Contoh: mencari subset berjumlah 7. Jika semua angka tidak negatif dan total sudah 8, menambah angka tidak akan menurunkannya. Aman.\n\nJika ada angka negatif, total 8 masih bisa turun menjadi 7. Memangkas di sini membuang jawaban.\n\nDi program bawah, angkanya positif. Baris 6 menghentikan cabang yang melewati target, dan baris 7 sampai 9 mencetak `found` saat total tepat 7.",
          en: "Prune only when you are sure there is no answer below that branch. Example: searching for a subset that sums to 7. If no number is negative and the total is already 8, adding numbers will not lower it. That is safe.\n\nWith negative numbers, a total of 8 can still drop to 7. Pruning here throws away answers.\n\nIn the program below the numbers are positive. Line 6 stops branches that pass the target, and lines 7 to 9 print `found` when the total is exactly 7.",
        },
        code: `void go(int[] nums, int i, int total) {
    if (i == nums.length) {
        return;
    }
    int nextTotal = total + nums[i];
    if (nextTotal <= 7) {
        if (nextTotal == 7) {
            IO.println("found");
        }
        go(nums, i + 1, nextTotal);
    }
    go(nums, i + 1, total);
}

void main() {
    go(new int[]{5, 3, 2}, 0, 0);
}`,
      },
      {
        title: { id: "Ringkasan", en: "Summary" },
        body: {
          id: "Tulis dulu aturannya dengan kalimat biasa. Lalu tanyakan: kapan pelanggaran sudah pasti terlihat? Periksa di titik itu.\n\nPruning mengurangi pekerjaan nyata, tetapi tidak selalu mengubah pertumbuhan kasus terburuk. Jumlah jawaban valid sendiri masih bisa tumbuh eksponensial.\n\nSaat menjejaki, tandai cabang yang dilewati supaya kamu tidak ikut menelusurinya.",
          en: "First write the rules in plain words. Then ask: when is a violation certain to be visible? Check at that point.\n\nPruning cuts real work but does not always change worst-case growth. The number of valid answers itself can still grow exponentially.\n\nWhen you trace, mark the skipped branches so you do not walk into them.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "java-backtracking-2-prune-output",
      prompt: {
        id: "Tulis semua output program, satu baris per `IO.println()`.",
        en: "Write everything the program prints, one line per `IO.println()`.",
      },
      explanation: {
        id: "Setiap pemanggilan mencetak totalnya. Cabang yang membuat total lebih dari 7 tidak pernah dipanggil. Jadi 3 + 6 dan 4 + 6 tidak muncul, sedangkan 3 + 4 = 7 masih boleh.",
        en: "Every call prints its total. A branch that would push the total above 7 is never called. So 3 + 6 and 4 + 6 never appear, while 3 + 4 = 7 is still allowed.",
      },
      task: {
        type: "output",
        code: `void go(int[] nums, int start, int total) {
    IO.println(total);
    for (int i = start; i < nums.length; i++) {
        if (total + nums[i] > 7) {
            continue;
        }
        go(nums, i + 1, total + nums[i]);
    }
}

void main() {
    go(new int[]{3, 4, 6}, 0, 0);
}`,
      },
    },
    {
      ...base,
      id: "java-backtracking-2-safe-prune",
      prompt: {
        id: "Sebuah backtracking mencari subset dengan jumlah sama dengan `target`. Ia langsung berhenti saat `total > target`. Syarat mana yang membuat pemangkasan ini pasti aman?",
        en: "A backtracking search looks for a subset whose sum equals `target`. It stops as soon as `total > target`. Which condition guarantees that this pruning is safe?",
      },
      choices: [
        {
          prompt: { id: "Syarat", en: "Condition" },
          options: [
            { id: "Semua angka berbeda", en: "All numbers are different" },
            { id: "Jumlah angkanya genap", en: "There is an even count of numbers" },
            { id: "Tidak ada angka negatif", en: "No number is negative" },
            { id: "`target` lebih besar dari setiap angka", en: "`target` is larger than every number" },
          ],
        },
      ],
      explanation: {
        id: "Tanpa angka negatif, total tidak pernah turun saat cabang diperpanjang, jadi yang sudah lewat `target` tidak bisa kembali. Dengan angka negatif, misalnya 5 lalu -2 untuk target 3, pemangkasan membuang jawaban yang benar.",
        en: "Without negative numbers the total never goes down as a branch grows, so once past `target` it cannot come back. With negatives, for example 5 then -2 for target 3, pruning throws away a correct answer.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "java-backtracking-2-no-adjacent",
      prompt: {
        id: "`noDoubleOnes(int n)` harus mengembalikan `List<String>` berisi semua string biner sepanjang `n` yang tidak mengandung \"11\", dalam urutan menaik (0 dicoba sebelum 1). `n` ≥ 0, dan untuk `n` = 0 hasilnya berisi satu string kosong. Perbaiki method di bawah.",
        en: "`noDoubleOnes(int n)` must return a `List<String>` with every binary string of length `n` that does not contain \"11\", in ascending order (try 0 before 1). `n` ≥ 0, and for `n` = 0 the result holds one empty string. Fix the methods below.",
      },
      starter: `List<String> noDoubleOnes(int n) {
    List<String> result = new ArrayList<>();
    go(n, "", result);
    return result;
}

void go(int n, String text, List<String> result) {
    if (text.length() == n) {
        result.add(text);
        return;
    }
    go(n, text + "0", result);
    go(n, text + "1", result);
}`,
      solution: `List<String> noDoubleOnes(int n) {
    List<String> result = new ArrayList<>();
    go(n, "", result);
    return result;
}

void go(int n, String text, List<String> result) {
    if (text.length() == n) {
        result.add(text);
        return;
    }
    go(n, text + "0", result);
    if (!text.endsWith("1")) {
        go(n, text + "1", result);
    }
}`,
      explanation: {
        id: "Angka 1 hanya boleh ditambahkan jika teks belum berakhir dengan 1. Memeriksa sebelum memanggil membuang seluruh cabang sekaligus. String di sini tidak perlu undo karena setiap pemanggilan mendapat string baru.",
        en: "A 1 may be added only when the text does not already end with 1. Checking before the call drops the whole branch at once. No undo is needed here because every call gets a new string.",
      },
      task: {
        type: "code",
        tests: [
          { call: "noDoubleOnes(2)", expected: 'List.of("00", "01", "10")' },
          { call: "noDoubleOnes(3)", expected: 'List.of("000", "001", "010", "100", "101")' },
          { call: "noDoubleOnes(0)", expected: 'List.of("")', hidden: true },
          { call: "noDoubleOnes(1)", expected: 'List.of("0", "1")', hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-backtracking-2-limit-trace",
      prompt: {
        id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. `found` dideklarasikan di luar method, jadi semua pemanggilan memakai variabel yang sama.",
        en: "Fill in the variables right after the given line has run. `found` is declared outside the methods, so every call uses the same variable.",
      },
      explanation: {
        id: "Huruf b tidak boleh mengikuti b. Jadi setelah b hanya a yang dicoba, sedangkan setelah a keduanya dicoba. Hasil lengkapnya aa, ab, dan ba, sehingga `found` berakhir 3.",
        en: "A b may not follow a b. So after b only a is tried, while after a both are tried. The complete results are aa, ab and ba, so `found` ends at 3.",
      },
      task: {
        type: "trace",
        code: `int found = 0;

void go(String text) {
    if (text.length() == 2) {
        found++;
        return;
    }
    for (String ch : new String[]{"a", "b"}) {
        if (ch.equals("b") && text.endsWith("b")) {
            continue;
        }
        go(text + ch);
    }
}

void main() {
    go("");
    IO.println(found);
}`,
        checkpoints: [
          { line: 5, visit: 1, variables: ["text", "found"] },
          { line: 5, visit: 2, variables: ["text", "found"] },
          { line: 5, visit: 3, variables: ["text", "found"] },
        ],
      },
    },
    {
      ...base,
      id: "java-backtracking-2-one-one",
      prompt: {
        id: "Hitung hanya pemanggilan `IO.println()` saat `work(n)` dipanggil sekali. Berapa jumlahnya untuk n = 9, apa rumusnya, dan bagaimana pertumbuhannya?",
        en: "Count only the `IO.println()` calls when `work(n)` is called once. How many are there for n = 9, what is the formula, and how does it grow?",
      },
      explanation: {
        id: "Aturan `ones > 1` hanya meloloskan string tanpa angka 1 (satu buah) dan string dengan tepat satu angka 1 (n buah). Jadi ada n + 1 output, padahal tanpa aturan itu ada 2^n. Yang linear adalah jumlah output, bukan seluruh pekerjaan recursion-nya.",
        en: "The rule `ones > 1` only lets through the string with no 1 (one of them) and the strings with exactly one 1 (n of them). So there are n + 1 lines of output, while without the rule there would be 2^n. The output count is linear, not all the work of the recursion.",
      },
      task: {
        type: "complexity",
        code: `void work(int n) {
    go(n, "", 0);
}

void go(int n, String text, int ones) {
    if (ones > 1) {
        return;
    }
    if (text.length() == n) {
        IO.println(text);
        return;
    }
    go(n, text + "0", ones);
    go(n, text + "1", ones + 1);
}`,
        call: "work(n)",
        n: 9,
        formula: "n+1",
        growth: "linear",
      },
    },
    {
      ...base,
      id: "java-backtracking-2-parentheses",
      prompt: {
        id: "`brackets(int n)` harus mengembalikan `List<String>` berisi semua susunan valid dari `n` pasang kurung. Valid berarti setiap \")\" menutup \"(\" sebelumnya. Di setiap posisi, coba \"(\" lebih dulu, lalu \")\". `n` ≥ 0, dan untuk `n` = 0 hasilnya berisi satu string kosong. Kamu boleh menambah method bantu.",
        en: "`brackets(int n)` must return a `List<String>` with every valid arrangement of `n` pairs of parentheses. Valid means every \")\" closes an earlier \"(\". At each position try \"(\" first, then \")\". `n` ≥ 0, and for `n` = 0 the result holds one empty string. You may add helper methods.",
      },
      starter: `List<String> brackets(int n) {
    return new ArrayList<>();
}`,
      solution: `List<String> brackets(int n) {
    List<String> result = new ArrayList<>();
    go(n, "", 0, 0, result);
    return result;
}

void go(int n, String text, int opened, int closed, List<String> result) {
    if (text.length() == 2 * n) {
        result.add(text);
        return;
    }
    if (opened < n) {
        go(n, text + "(", opened + 1, closed, result);
    }
    if (closed < opened) {
        go(n, text + ")", opened, closed + 1, result);
    }
}`,
      explanation: {
        id: "Dua aturan memangkas cabang: \"(\" hanya boleh selama belum `n` buah, dan \")\" hanya boleh jika ada \"(\" yang belum ditutup. Dengan begitu setiap string yang selesai pasti valid. Menyaring semua string setelah jadi jauh lebih boros.",
        en: "Two rules prune branches: \"(\" is allowed only while there are fewer than `n`, and \")\" only when an \"(\" is still open. So every finished string is valid. Building every string and filtering afterwards wastes much more work.",
      },
      task: {
        type: "code",
        tests: [
          { call: "brackets(2)", expected: 'List.of("(())", "()()")' },
          { call: "brackets(3)", expected: 'List.of("((()))", "(()())", "(())()", "()(())", "()()()")' },
          { call: "brackets(0)", expected: 'List.of("")', hidden: true },
          { call: "brackets(1)", expected: 'List.of("()")', hidden: true },
        ],
      },
    },
  ],
};
