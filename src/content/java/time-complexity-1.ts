import type { Growth } from "@/grading";
import type { LevelContent, Localized, Question } from "../types";

const base = { version: 1, level: "time-complexity-1" };

function count(id: string, n: number, formula: string, growth: Growth, body: string, explanation: Localized): Question {
  return {
    ...base,
    id: `java-time-complexity-1-${id}`,
    prompt: {
      id: `Hitung hanya pemanggilan IO.println() saat work(n) dipanggil sekali. Berapa jumlahnya untuk n = ${n}, apa rumusnya, dan bagaimana pertumbuhannya?`,
      en: `Count only the IO.println() calls when work(n) is called once. How many are there for n = ${n}, what is the formula, and how does it grow?`,
    },
    explanation,
    task: { type: "complexity", code: `void work(int n) {\n${body}\n}`, call: "work(n)", n, formula, growth },
  };
}

export const timeComplexity1: LevelContent = {
  lesson: {
    level: "time-complexity-1",
    sections: [
      {
        title: { id: "Apa yang dihitung", en: "What we count" },
        body: {
          id: "Bayangkan kamu membagikan selebaran. Makin banyak tamu, makin banyak pekerjaanmu. Kita ingin tahu seberapa cepat pekerjaan bertambah saat input membesar.\n\nUkuran input biasanya disebut `n`. Di level ini kita memilih satu satuan hitung saja: pemanggilan `IO.println`. Assignment, perbandingan, dan `i++` tidak dihitung.\n\nHitungan ini adalah alat bantu belajar, bukan waktu jalan yang sebenarnya.\n\nDi program ini, baris 2 mencetak sekali. Baris 4 mencetak sekali per putaran. Baris 5 bekerja, tetapi tidak dihitung. Untuk `n` = 3, jumlahnya 1 + 3 = 4. Rumusnya `n + 1`.",
          en: "Imagine you hand out flyers. More guests mean more work. We want to know how fast the work grows when the input gets bigger.\n\nThe input size is usually called `n`. At this level we pick just one unit to count: calls to `IO.println`. Assignments, comparisons and `i++` are not counted.\n\nThis count is a tool for learning, not the real running time.\n\nIn this program, line 2 prints once. Line 4 prints once per turn. Line 5 does work, but it is not counted. For `n` = 3, the count is 1 + 3 = 4. The formula is `n + 1`.",
        },
        code: `void greet(int n) {
    IO.println("start");
    for (int i = 0; i < n; i++) {
        IO.println("hello");
        int twice = i * 2;
    }
}

void main() {
    greet(3);
}`,
      },
      {
        title: { id: "Hitung per baris, lalu jumlahkan", en: "Count each line, then add" },
        body: {
          id: "Ambil satu baris `IO.println`, tanyakan berapa kali baris itu berjalan, tulis jawabannya, lalu pindah ke baris berikutnya. Baru di akhir jumlahkan.\n\nBaris 2 berjalan 1 kali. Baris 4, 5, dan 6 masing-masing berjalan `n` kali. Baris 8 berjalan 1 kali, begitu juga baris 9.\n\nTotalnya `1 + n + n + n + 1 + 1`, yaitu `3n + 3`. Angka 3 di belakang adalah konstanta: `IO.println` di luar loop, yang jumlahnya tidak bergantung pada `n`.\n\nPeriksa rumusmu dengan mengisi `n` yang konkret. Untuk `n` = 4, rumusnya memberi 3 x 4 + 3 = 15. Hitung manual: 1 judul, 12 baris dari loop, 2 baris penutup. Hasilnya juga 15.",
          en: "Take one `IO.println` line, ask how many times it runs, write the answer down, then move to the next line. Add them up only at the end.\n\nLine 2 runs once. Lines 4, 5 and 6 each run `n` times. Line 8 runs once, and so does line 9.\n\nThe total is `1 + n + n + n + 1 + 1`, which is `3n + 3`. The 3 at the end is a constant: calls to `IO.println` outside the loop, whose number does not depend on `n`.\n\nCheck your formula by filling in a concrete `n`. For `n` = 4 the formula gives 3 x 4 + 3 = 15. Count by hand: 1 title, 12 lines from the loop, 2 closing lines. That is also 15.",
        },
        code: `void report(int n) {
    IO.println("title");
    for (int i = 0; i < n; i++) {
        IO.println("name " + i);
        IO.println("price " + i);
        IO.println("stock " + i);
    }
    IO.println("line");
    IO.println("end");
}

void main() {
    report(4);
}`,
      },
      {
        title: { id: "Loop di dalam loop", en: "A loop inside a loop" },
        body: {
          id: "Untuk loop bersarang, tanyakan dua hal: berapa putaran loop luar, dan berapa putaran loop dalam setiap kali ia dimulai. Lalu kalikan.\n\nDi program ini loop luar berjalan `n` kali dan loop dalam juga `n` kali. Baris 4 berjalan `n × n` kali, yaitu `n²`. Untuk `n` = 3 hasilnya 9: tiga baris, masing-masing tiga sel.\n\nTetapi loop bersarang tidak selalu kuadratik. Kalau kondisi di baris 3 diganti menjadi `col < 2`, loop dalam selalu berjalan 2 kali. Jumlahnya menjadi `2n`, yaitu linear. Jadi lihat batas setiap loop, jangan hanya menghitung banyaknya loop. Dua loop yang berurutan juga dijumlahkan, bukan dikalikan.",
          en: "For nested loops, ask two things: how many turns the outer loop takes, and how many turns the inner loop takes each time it starts. Then multiply.\n\nIn this program the outer loop runs `n` times and the inner loop also runs `n` times. Line 4 runs `n × n` times, which is `n²`. For `n` = 3 that is 9: three rows with three cells each.\n\nBut nested loops are not always quadratic. If the condition on line 3 becomes `col < 2`, the inner loop always runs 2 times. The count becomes `2n`, which is linear. So look at the limit of every loop, not just the number of loops. Loops in sequence are also added, not multiplied.",
        },
        code: `void grid(int n) {
    for (int row = 0; row < n; row++) {
        for (int col = 0; col < n; col++) {
            IO.println(row + " " + col);
        }
    }
}

void main() {
    grid(3);
}`,
      },
      {
        title: { id: "Jumlah tepat dan pola pertumbuhan", en: "Exact count and growth pattern" },
        body: {
          id: "Jumlah tepat menjawab berapa kali, misalnya `3n + 3`. Pola pertumbuhan menjawab bagaimana jumlah itu bertambah saat `n` membesar.\n\nKonstan: jumlahnya tetap, misalnya selalu 3, berapa pun `n`. Linear: jumlahnya naik sebanding dengan `n`, misalnya `n + 1` atau `3n + 3`. Kalau `n` menjadi dua kali lipat, jumlahnya kira-kira dua kali lipat. Kuadratik: ada suku `n²`, misalnya `n² + 5`. Kalau `n` menjadi dua kali lipat, jumlahnya kira-kira empat kali lipat untuk `n` besar.\n\nBandingkan `3n` dengan `n²`. Untuk `n` = 2, hasilnya 6 dan 4. Untuk `n` = 3, keduanya 9. Untuk `n` = 10, hasilnya 30 dan 100. Untuk `n` = 100, hasilnya 300 dan 10000. Pada input kecil `3n` bisa lebih besar, tetapi `n²` akhirnya jauh melampauinya.",
          en: "The exact count answers how many times, for example `3n + 3`. The growth pattern answers how that count increases as `n` gets bigger.\n\nConstant: the count stays the same, for example always 3, whatever `n` is. Linear: the count rises in proportion to `n`, for example `n + 1` or `3n + 3`. When `n` doubles, the count roughly doubles. Quadratic: there is an `n²` term, for example `n² + 5`. When `n` doubles, the count becomes roughly four times larger for large `n`.\n\nCompare `3n` with `n²`. For `n` = 2 they give 6 and 4. For `n` = 3 both give 9. For `n` = 10 they give 30 and 100. For `n` = 100 they give 300 and 10000. On small inputs `3n` can be larger, but `n²` eventually passes it by a wide margin.",
        },
      },
      {
        title: { id: "Kesalahan umum dan checklist", en: "Common mistakes and checklist" },
        body: {
          id: "Kesalahan yang sering terjadi: menghitung satu putaran sebagai satu `IO.println` padahal isinya beberapa, ikut mengalikan `IO.println` yang berada di luar loop, menganggap setiap loop bersarang pasti `n²`, dan menganggap angka `n` yang ikut dicetak menambah jumlah panggilan.\n\nChecklist. Pertama, tandai semua baris `IO.println`. Kedua, hitung berapa kali setiap baris berjalan. Ketiga, jumlahkan. Keempat, uji rumus dengan `n` kecil seperti 0, 1, atau 3. Kelima, tentukan polanya: konstan, linear, atau kuadratik.",
          en: "Common mistakes: counting one turn as one `IO.println` when the body has several, multiplying an `IO.println` that is outside the loop, assuming every nested loop is `n²`, and assuming that printing the value of `n` adds more calls.\n\nChecklist. First, mark every `IO.println` line. Second, count how many times each line runs. Third, add them. Fourth, test the formula with a small `n` such as 0, 1 or 3. Fifth, name the pattern: constant, linear or quadratic.",
        },
      },
    ],
  },
  questions: [
    count(
      "two-logs",
      7,
      "2n+2",
      "linear",
      `    IO.println("begin");
    for (int i = 0; i < n; i++) {
        IO.println("left " + i);
        IO.println("right " + i);
    }
    IO.println("finish");`,
      {
        id: "Dua IO.println di dalam loop berjalan n kali, jadi 2n. Baris begin dan finish masing-masing sekali. Totalnya 2n + 2, yaitu 16 untuk n = 7, dan tumbuh linear.",
        en: "The two IO.println calls inside the loop run n times, so 2n. The begin and finish lines run once each. The total is 2n + 2, which is 16 for n = 7, and it grows linearly.",
      },
    ),
    count(
      "fixed-inner",
      6,
      "3n",
      "linear",
      `    for (int i = 0; i < n; i++) {
        for (int j = 0; j < 3; j++) {
            IO.println(i + " " + j);
        }
    }`,
      {
        id: "Loop dalam selalu berjalan 3 kali, berapa pun n. Jadi jumlahnya 3 x n, yaitu 18 untuk n = 6. Dua loop bersarang tidak otomatis kuadratik.",
        en: "The inner loop always runs 3 times, whatever n is. So the count is 3 x n, which is 18 for n = 6. Two nested loops are not automatically quadratic.",
      },
    ),
    count(
      "row-and-cells",
      5,
      "n^2+n",
      "quadratic",
      `    for (int row = 0; row < n; row++) {
        for (int col = 0; col < n; col++) {
            IO.println(row + " " + col);
        }
        IO.println("end of row " + row);
    }`,
      {
        id: "IO.println di loop dalam berjalan n x n kali. Baris akhir row berada di loop luar saja, jadi berjalan n kali. Totalnya n² + n, yaitu 30 untuk n = 5, dan suku n² menentukan pertumbuhannya.",
        en: "The IO.println in the inner loop runs n x n times. The end of row line belongs to the outer loop only, so it runs n times. The total is n² + n, which is 30 for n = 5, and the n² term decides how it grows.",
      },
    ),
    count(
      "constant",
      8,
      "4",
      "constant",
      `    for (int i = 0; i < 4; i++) {
        IO.println(n);
    }`,
      {
        id: "Batas loop adalah 4, bukan n. Nilai n hanya ikut dicetak, jadi jumlah pemanggilannya selalu 4.",
        en: "The loop limit is 4, not n. The value of n is only printed, so the number of calls is always 4.",
      },
    ),
    {
      ...base,
      id: "java-time-complexity-1-two-loops",
      prompt: {
        id: "count mencatat berapa kali IO.println sudah dipanggil. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "count records how many times IO.println has been called. Fill in the variables right after the given line has run.",
      },
      explanation: {
        id: "Kedua loop berjalan berurutan, bukan bersarang, jadi jumlahnya dijumlahkan: 3 dari loop pertama, 3 dari loop kedua, lalu 1. Secara umum 2n + 1. Kesalahan umum adalah mengalikan kedua loop.",
        en: "The two loops run one after the other, not nested, so their counts add up: 3 from the first loop, 3 from the second, then 1. In general that is 2n + 1. A common mistake is to multiply the two loops.",
      },
      task: {
        type: "trace",
        code: `void main() {
    int n = 3;
    int count = 0;
    for (int i = 0; i < n; i++) {
        IO.println("first " + i);
        count++;
    }
    for (int j = 0; j < n; j++) {
        IO.println("second " + j);
        count++;
    }
    IO.println("done");
    count++;
}`,
        checkpoints: [
          { line: 6, visit: 3, variables: ["i", "count"] },
          { line: 10, visit: 2, variables: ["j", "count"] },
          { line: 13, visit: 1, variables: ["count"] },
        ],
      },
    },
    count(
      "grid-and-end",
      4,
      "n^2+1",
      "quadratic",
      `    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            IO.println(i + j);
        }
    }
    IO.println("done");`,
      {
        id: "Loop bersarang mencetak n x n kali. Baris done berada di luar kedua loop, jadi hanya berjalan sekali. Totalnya n² + 1, yaitu 17 untuk n = 4.",
        en: "The nested loops print n x n times. The done line is outside both loops, so it runs only once. The total is n² + 1, which is 17 for n = 4.",
      },
    ),
  ],
};
