import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "conditional-3" };
const predict = {
  id: "Tulis semua output program, satu baris per IO.println().",
  en: "Write everything the program prints, one line per IO.println().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const conditional3: LevelContent = {
  lesson: {
    level: "conditional-3",
    sections: [
      {
        title: { id: "Satu nilai, banyak pilihan", en: "One value, many choices" },
        body: {
          id: "Bayangkan mesin minuman. Kamu menekan satu nomor, lalu mesin langsung menuju minuman dengan nomor itu. `switch` bekerja mirip: ia mengambil satu nilai dan mencari `case` yang cocok.\n\nNilai yang diperiksa ditulis di dalam tanda kurung. Setelah setiap `case` ada nilai pembanding, tanda panah `->`, lalu perintah yang dijalankan. Dengan panah, hanya satu `case` yang berjalan. Kalau perintahnya lebih dari satu, bungkus dengan kurung kurawal.\n\n`default` dipakai kalau tidak ada `case` yang cocok. Beberapa nilai bisa berbagi satu `case` dengan koma, misalnya `case 6, 7 ->`.\n\nPada contoh, `choice` bernilai 3, jadi baris 6 mencetak Juice. Setelah itu program langsung ke baris 9.",
          en: "Picture a drink machine. You press one number, and the machine goes straight to the drink with that number. `switch` works in a similar way: it takes one value and looks for the `case` that matches.\n\nThe value to check goes inside parentheses. After each `case` comes a value to compare with, an arrow `->`, and then the statement to run. With arrows, only one `case` runs. When there is more than one statement, wrap them in curly braces.\n\n`default` is used when no `case` matches. Several values can share one `case` with commas, for example `case 6, 7 ->`.\n\nIn the example, `choice` is 3, so line 6 prints Juice. After that the program goes straight to line 9.",
        },
        code: `void main() {
  int choice = 3;
  switch (choice) {
    case 1 -> IO.println("Water");
    case 2 -> IO.println("Tea");
    case 3 -> IO.println("Juice");
    default -> IO.println("No drink");
  }
  IO.println("Thank you");
}`,
      },
      {
        title: { id: "Bagaimana nilai dibandingkan", en: "How values are compared" },
        body: {
          id: "`switch` bisa memeriksa `int`, `char`, dan `String`. Untuk `String`, isinya yang dibandingkan, seperti `equals()`. Jadi kamu tidak perlu khawatir soal `==`.\n\nHuruf besar dan kecil dibedakan. Pada contoh, `\"yes\"` tidak cocok dengan `\"Yes\"`, jadi program masuk ke `default`.\n\nTipe `case` harus cocok dengan nilai yang diperiksa. `case 2` untuk sebuah `String` ditolak compiler. Nilai di `case` juga harus tetap, bukan variabel biasa, dan tidak boleh ditulis dua kali.\n\nKalau tidak ada yang cocok dan tidak ada `default`, `switch` seperti ini tidak melakukan apa pun. Kalau `String` yang diperiksa berisi `null`, program berhenti dengan `NullPointerException`.",
          en: "`switch` can check an `int`, a `char` and a `String`. For a `String`, the content is compared, like with `equals()`. So you do not have to worry about `==`.\n\nUppercase and lowercase are different. In the example, `\"yes\"` does not match `\"Yes\"`, so the program goes to `default`.\n\nThe type of a `case` must fit the value that is checked. `case 2` for a `String` is rejected by the compiler. The value in a `case` must also be fixed, not an ordinary variable, and may not appear twice.\n\nWhen nothing matches and there is no `default`, a `switch` like this does nothing. When the `String` that is checked is `null`, the program stops with a `NullPointerException`.",
        },
        code: `void main() {
  String answer = "yes";
  switch (answer) {
    case "Yes" -> IO.println("exact");
    case "no" -> IO.println("refused");
    default -> IO.println("no match");
  }
}`,
      },
      {
        title: { id: "Bentuk titik dua dan fall-through", en: "The colon form and fall-through" },
        body: {
          id: "Di banyak kode kamu akan melihat bentuk lama dengan titik dua. Di sini `case` hanya menentukan titik masuk, bukan batas akhir. Tanpa `break`, program terus menjalankan isi `case` berikutnya tanpa memeriksa nilainya. Ini disebut fall-through.\n\nPada contoh, `step` bernilai 2. Program masuk di baris 6 dan mencetak Rinse. Tidak ada `break`, jadi baris 9 mencetak Dry. `break` di baris 10 lalu keluar dari `switch`, sehingga Fold tidak dicetak.\n\nFall-through berguna untuk mengelompokkan: tulis `case 6:` lalu `case 7:` tanpa isi di antaranya. Selain itu, fall-through biasanya adalah bug.\n\n`default` boleh ditulis di mana saja. Program tetap memeriksa semua `case` dulu. Tetapi dalam bentuk titik dua, `default` tanpa `break` juga jatuh ke `case` di bawahnya.",
          en: "In a lot of code you will see the older form with a colon. Here a `case` only sets the entry point, not the end. Without `break`, the program keeps running the body of the next `case` without checking its value. This is called fall-through.\n\nIn the example, `step` is 2. The program enters at line 6 and prints Rinse. There is no `break`, so line 9 prints Dry. The `break` on line 10 then leaves the `switch`, so Fold is not printed.\n\nFall-through is useful for grouping: write `case 6:` and then `case 7:` with nothing in between. Apart from that, fall-through is usually a bug.\n\n`default` may be written anywhere. The program still checks every `case` first. But in the colon form, a `default` without `break` also falls into the `case` below it.",
        },
        code: `void main() {
  int step = 2;
  switch (step) {
    case 1:
      IO.println("Wash");
    case 2:
      IO.println("Rinse");
    case 3:
      IO.println("Dry");
      break;
    case 4:
      IO.println("Fold");
  }
}`,
      },
      {
        title: { id: "switch yang menghasilkan nilai", en: "A switch that gives a value" },
        body: {
          id: "`switch` juga bisa menjadi expression yang menghasilkan nilai. Hasilnya langsung disimpan ke variabel atau dikembalikan dengan `return`. Karena bagian dari sebuah assignment, tulis titik koma setelah kurung kurawal penutup.\n\nPada contoh, `day` bernilai 6, jadi `kind` berisi `\"weekend\"`. Kalau sebuah `case` butuh beberapa baris, pakai kurung kurawal dan serahkan nilainya dengan `yield`. Baris 11 menyerahkan 10 - 4, jadi baris 15 mencetak 6.\n\nSetiap kemungkinan nilai harus punya hasil. Untuk `int` dan `String`, itu berarti `default` wajib ada. Tanpa `default`, compiler menolak kodenya. Ini membantumu menemukan kasus yang terlupa.",
          en: "A `switch` can also be an expression that gives a value. The result goes straight into a variable or is handed back with `return`. Because it is part of an assignment, write a semicolon after the closing brace.\n\nIn the example, `day` is 6, so `kind` holds `\"weekend\"`. When a `case` needs several lines, use curly braces and hand over the value with `yield`. Line 11 hands over 10 - 4, so line 15 prints 6.\n\nEvery possible value must have a result. For `int` and `String`, that means `default` is required. Without `default`, the compiler rejects the code. This helps you find a case you forgot.",
        },
        code: `void main() {
  int day = 6;
  String kind = switch (day) {
    case 6, 7 -> "weekend";
    default -> "weekday";
  };
  IO.println(kind);
  int hours = switch (kind) {
    case "weekend" -> {
      int open = 10;
      yield open - 4;
    }
    default -> 8;
  };
  IO.println(hours);
}`,
      },
      {
        title: { id: "Daftar periksa", en: "Checklist" },
        body: {
          id: "Saat menelusuri `switch`, cari dulu nilainya. Lalu lihat tandanya. Dengan `->`, jalankan hanya `case` yang cocok. Dengan `:`, jalankan ke bawah sampai menemukan `break` atau akhir `switch`.\n\nMengubah variabel di dalam `case` tidak membuat `switch` memilih ulang. Baris setelah kurung kurawal penutup tetap berjalan.\n\nPakai `switch` saat satu nilai dibandingkan dengan beberapa nilai tetap. Untuk rentang angka atau kondisi dengan beberapa variabel, `if` dan `else if` biasanya lebih jelas. Untuk kode baru, bentuk panah lebih aman karena tidak bisa lupa `break`.",
          en: "When you trace a `switch`, find the value first. Then look at the sign. With `->`, run only the `case` that matches. With `:`, run downward until you reach a `break` or the end of the `switch`.\n\nChanging a variable inside a `case` does not make the `switch` choose again. The lines after the closing brace still run.\n\nUse `switch` when one value is compared with several fixed values. For number ranges or conditions with several variables, `if` and `else if` are usually clearer. For new code, the arrow form is safer because you cannot forget a `break`.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "java-conditional-3-weekday",
      prompt: predict,
      explanation: {
        id: "case 4 cocok, jadi Thu dicetak dan day menjadi 5. Dengan tanda panah tidak ada fall-through, dan switch tidak memilih ulang, jadi Fri tidak dicetak. Baris terakhir memakai nilai baru dan mencetak Done 5.",
        en: "case 4 matches, so Thu is printed and day becomes 5. With arrows there is no fall-through, and the switch does not choose again, so Fri is not printed. The last print uses the new value and shows Done 5.",
      },
      task: {
        type: "output",
        code: `void main() {
  int day = 4;
  switch (day) {
    case 1 -> IO.println("Mon");
    case 4 -> {
      IO.println("Thu");
      day = 5;
    }
    case 5 -> IO.println("Fri");
    default -> IO.println("Other");
  }
  IO.println("Done " + day);
}`,
      },
    },
    {
      ...base,
      id: "java-conditional-3-text",
      prompt: { id: "Apa output program ini?", en: "What does this program print?" },
      code: `void main() {
  String order = "tea";
  String note = switch (order) {
    case "Tea" -> "hot";
    case "te" -> "short";
    default -> "unknown";
  };
  IO.println(note);
}`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "hot", en: "hot" },
            { id: "unknown", en: "unknown" },
            { id: "short", en: "short" },
            { id: "null", en: "null" },
          ],
        },
      ],
      explanation: {
        id: "switch membandingkan seluruh teks seperti equals. \"tea\" berbeda dengan \"Tea\" karena huruf besarnya, dan juga tidak sama dengan \"te\". Karena tidak ada case yang cocok, nilai dari default disimpan ke note.",
        en: "switch compares the whole text like equals. \"tea\" differs from \"Tea\" because of the uppercase letter, and it is not equal to \"te\" either. No case matches, so the value of default is stored in note.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "java-conditional-3-month",
      prompt: fill,
      explanation: {
        id: "month bernilai 6, jadi program masuk di case 6 dan memakai isi yang sama dengan case 4, 9, dan 11. Tepat setelah baris 11, note masih \"long\" karena baris 12 belum dijalankan. break keluar dari switch saja, lalu baris 15 menambah days menjadi 31.",
        en: "month is 6, so the program enters at case 6 and uses the body it shares with case 4, 9 and 11. Right after line 11, note is still \"long\" because line 12 has not run yet. break only leaves the switch, and line 15 then raises days to 31.",
      },
      task: {
        type: "trace",
        code: `void main() {
  int month = 6;
  int days = 31;
  String note = "long";
  switch (month) {
    case 2:
      days = 28;
      note = "shortest";
      break;
    case 4: case 6: case 9: case 11:
      days = 30;
      note = "short";
      break;
  }
  days = days + 1;
}`,
        checkpoints: [
          { line: 11, visit: 1, variables: ["days", "note"] },
          { line: 12, visit: 1, variables: ["days", "note"] },
          { line: 15, visit: 1, variables: ["days", "note"] },
        ],
      },
    },
    {
      ...base,
      id: "java-conditional-3-default-middle",
      prompt: predict,
      explanation: {
        id: "Tidak ada case yang bernilai 7, jadi program masuk di default walaupun letaknya di tengah. default tidak punya break, sehingga jatuh ke case 2. Mengubah x menjadi 1 tidak membuat switch memilih ulang, jadi one tidak dicetak.",
        en: "No case has the value 7, so the program enters at default even though it sits in the middle. default has no break, so it falls into case 2. Changing x to 1 does not make the switch choose again, so one is not printed.",
      },
      task: {
        type: "output",
        code: `void main() {
  int x = 7;
  switch (x) {
    case 1:
      IO.println("one");
      break;
    default:
      IO.println("other");
    case 2:
      IO.println("two");
      x = 1;
      break;
    case 3:
      IO.println("three");
  }
  IO.println(x);
}`,
      },
    },
    {
      ...base,
      id: "java-conditional-3-tier",
      prompt: fill,
      explanation: {
        id: "tier bernilai 2, jadi case 3 dilewati dan program masuk di case 2. Tanpa break, case 1 ikut berjalan, sehingga total menjadi 25 lalu 28. break mencegah default, kemudian total dikali 2 menjadi 56.",
        en: "tier is 2, so case 3 is skipped and the program enters at case 2. Without a break, case 1 runs too, so total becomes 25 and then 28. The break keeps default from running, and then total is doubled to 56.",
      },
      task: {
        type: "trace",
        code: `void main() {
  int total = 5;
  int tier = 2;
  switch (tier) {
    case 3:
      total += 100;
    case 2:
      total += 20;
    case 1:
      total += 3;
      break;
    default:
      total = -1;
  }
  total = total * 2;
}`,
        checkpoints: [
          { line: 8, visit: 1, variables: ["total"] },
          { line: 10, visit: 1, variables: ["total"] },
          { line: 15, visit: 1, variables: ["total"] },
        ],
      },
    },
    {
      ...base,
      id: "java-conditional-3-shipping",
      prompt: {
        id: "Perbaiki shippingCost(zone). Ongkos untuk zona 'A' dan 'B' adalah 7, zona 'C' adalah 14, dan zona 'D' adalah 30. Karakter lain menghasilkan -1. Huruf kecil dihitung sebagai karakter lain.",
        en: "Fix shippingCost(zone). Zones 'A' and 'B' cost 7, zone 'C' costs 14 and zone 'D' costs 30. Any other character gives -1. Lowercase letters count as other characters.",
      },
      starter: `int shippingCost(char zone) {
  int cost = -1;
  switch (zone) {
    case 'A':
    case 'B':
      cost = 7;
    case 'C':
      cost = 14;
    case 'D':
      cost = 30;
  }
  return cost;
}`,
      solution: `int shippingCost(char zone) {
  return switch (zone) {
    case 'A', 'B' -> 7;
    case 'C' -> 14;
    case 'D' -> 30;
    default -> -1;
  };
}`,
      explanation: {
        id: "Tanpa break, zona A sampai D semuanya jatuh sampai cost = 30. Tambahkan break setelah setiap kelompok, atau pakai bentuk panah yang tidak punya fall-through. Dalam bentuk lama, case 'A' yang kosong tetap benar karena sengaja berbagi isi dengan case 'B'.",
        en: "Without break, zones A to D all fall through to cost = 30. Add a break after each group, or use the arrow form, which has no fall-through. In the old form, the empty case 'A' is still right, because it shares the body of case 'B' on purpose.",
      },
      task: {
        type: "code",
        tests: [
          { call: "shippingCost('A')", expected: "7" },
          { call: "shippingCost('C')", expected: "14" },
          { call: "List.of(shippingCost('B'), shippingCost('D'))", expected: "List.of(7, 30)", hidden: true },
          { call: "List.of(shippingCost('E'), shippingCost(' '))", expected: "List.of(-1, -1)", hidden: true },
          { call: "shippingCost('a')", expected: "-1", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-conditional-3-no-match",
      prompt: predict,
      ...varying(
        9,
        (int) => int(4, 40),
        (status) => ({
          explanation: {
            id: `Tidak ada case yang bernilai ${status} dan tidak ada default, jadi switch ini tidak melakukan apa pun. Itu bukan error. label tetap "unset".`,
            en: `No case has the value ${status} and there is no default, so this switch does nothing. That is not an error. label stays "unset".`,
          },
          task: {
            type: "output",
            code: `void main() {
  int status = ${status};
  String label = "unset";
  switch (status) {
    case 1 -> label = "new";
    case 2 -> label = "sent";
    case 3 -> label = "done";
  }
  IO.println(label + " " + status);
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-conditional-3-remainder",
      prompt: predict,
      ...varying(
        9,
        (int) => int(3, 40),
        (q) => {
          const id = 3 * q + 2;
          return {
            explanation: {
              id: `switch membandingkan hasil ekspresi di dalam kurung, yaitu ${id} % 3 = 2, bukan ${id}. Jadi case 2 yang berjalan. id sendiri tidak berubah.`,
              en: `switch compares the result of the expression in the parentheses, ${id} % 3 = 2, not ${id}. So case 2 runs. id itself does not change.`,
            },
            task: {
              type: "output",
              code: `void main() {
  int id = ${id};
  switch (id % 3) {
    case 0 -> IO.println("red team " + id);
    case 1 -> IO.println("green team " + id);
    case 2 -> IO.println("blue team " + id);
    default -> IO.println("no team " + id);
  }
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-conditional-3-break-in-if",
      prompt: predict,
      ...varying(
        21,
        (int) => int(1, 30),
        (points) => ({
          explanation: {
            id: `points menjadi ${points + 10}. break ada di dalam if, dan ${points + 10} > 50 salah, jadi break tidak pernah dijalankan. Program jatuh ke case 2, lalu break di sana menghentikan switch.`,
            en: `points becomes ${points + 10}. The break is inside an if, and ${points + 10} > 50 is false, so that break never runs. The program falls into case 2, and the break there ends the switch.`,
          },
          task: {
            type: "output",
            code: `void main() {
  int points = ${points};
  int plan = 1;
  switch (plan) {
    case 1:
      points = points + 10;
      IO.println("basic " + points);
      if (points > 50) {
        break;
      }
    case 2:
      IO.println("bonus " + points);
      break;
    case 3:
      IO.println("gold");
  }
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-conditional-3-yield",
      prompt: fill,
      ...varying(
        15,
        (int) => int(3, 40),
        (size) => ({
          explanation: {
            id: `tier bernilai 2, jadi blok case 2 berjalan. ${size} / 2 antara dua int menghasilkan ${Math.floor(size / 2)}. yield menyerahkan ${Math.floor(size / 2) + 4} sebagai nilai switch, lalu disimpan ke bonus. total menjadi ${size + Math.floor(size / 2) + 4}.`,
            en: `tier is 2, so the block of case 2 runs. ${size} / 2 between two ints gives ${Math.floor(size / 2)}. yield hands over ${Math.floor(size / 2) + 4} as the value of the switch, which is stored in bonus. total becomes ${size + Math.floor(size / 2) + 4}.`,
          },
          task: {
            type: "trace",
            code: `void main() {
  int tier = 2;
  int size = ${size};
  int bonus = switch (tier) {
    case 1 -> 0;
    case 2 -> {
      int half = size / 2;
      yield half + 4;
    }
    default -> 100;
  };
  int total = size + bonus;
}`,
            checkpoints: [
              { line: 7, visit: 1, variables: ["half"] },
              { line: 12, visit: 1, variables: ["bonus", "total"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-conditional-3-into-default",
      prompt: fill,
      ...varying(
        7,
        (int) => int(1, 30),
        (cost) => ({
          explanation: {
            id: `Program masuk di case 'b' dan cost menjadi ${cost + 8}. case itu tidak punya break, jadi jatuh ke default walaupun sudah ada case yang cocok, dan cost menjadi ${(cost + 8) * 2}. Setelah switch, cost menjadi ${(cost + 8) * 2 - 1}.`,
            en: `The program enters case 'b' and cost becomes ${cost + 8}. That case has no break, so it falls into default even though a case matched, and cost becomes ${(cost + 8) * 2}. After the switch, cost becomes ${(cost + 8) * 2 - 1}.`,
          },
          task: {
            type: "trace",
            code: `void main() {
  int cost = ${cost};
  char kind = 'b';
  switch (kind) {
    case 'a':
      cost = cost + 100;
      break;
    case 'b':
      cost = cost + 8;
    default:
      cost = cost * 2;
  }
  cost = cost - 1;
}`,
            checkpoints: [
              { line: 9, visit: 1, variables: ["cost"] },
              { line: 11, visit: 1, variables: ["cost"] },
              { line: 13, visit: 1, variables: ["cost"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-conditional-3-default-first",
      prompt: { id: "Apa output program ini?", en: "What does this program print?" },
      code: `void main() {
  int floor = 3;
  switch (floor) {
    default:
      IO.println("Lobby");
    case 3:
      IO.println("Office");
  }
}`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "Lobby", en: "Lobby" },
            { id: "Lobby, lalu Office", en: "Lobby, then Office" },
            { id: "Office, lalu Lobby", en: "Office, then Lobby" },
            { id: "Office", en: "Office" },
          ],
        },
      ],
      explanation: {
        id: "Semua case diperiksa dulu, walaupun default ditulis paling atas. case 3 cocok, jadi program masuk di situ. Eksekusi hanya berjalan ke bawah, sehingga default di atasnya tidak ikut.",
        en: "All cases are checked first, even when default is written at the top. case 3 matches, so the program enters there. Execution only moves downward, so the default above it does not run.",
      },
      task: { type: "choice", answers: [3] },
    },
    {
      ...base,
      id: "java-conditional-3-compile-error",
      prompt: {
        id: "n adalah int. Potongan kode mana yang ditolak compiler?",
        en: "n is an int. Which piece of code is rejected by the compiler?",
      },
      choices: [
        {
          prompt: { id: "Ditolak compiler", en: "Rejected by the compiler" },
          options: [
            { id: "switch (n) { case 1 -> IO.println(\"a\"); }", en: "switch (n) { case 1 -> IO.println(\"a\"); }" },
            { id: "String s = switch (n) { case 1 -> \"a\"; };", en: "String s = switch (n) { case 1 -> \"a\"; };" },
            { id: "switch (n) { case 1: case 2: IO.println(\"a\"); }", en: "switch (n) { case 1: case 2: IO.println(\"a\"); }" },
            { id: "switch (n) { case 1, 2 -> IO.println(\"a\"); default -> IO.println(\"b\"); }", en: "switch (n) { case 1, 2 -> IO.println(\"a\"); default -> IO.println(\"b\"); }" },
          ],
        },
      ],
      explanation: {
        id: "switch yang menghasilkan nilai harus punya hasil untuk setiap kemungkinan. Untuk int, tanpa default hanya 1 yang punya hasil, jadi compiler menolaknya. switch yang hanya menjalankan perintah boleh tanpa default.",
        en: "A switch that gives a value must have a result for every possible value. For an int, without default only 1 has a result, so the compiler rejects it. A switch that only runs statements may leave default out.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "java-conditional-3-days-in-month",
      prompt: {
        id: "Lengkapi daysInMonth(month) memakai switch. Bulan 2 menghasilkan 28. Bulan 4, 6, 9, dan 11 menghasilkan 30. Bulan lain dari 1 sampai 12 menghasilkan 31. Angka di luar 1 sampai 12 menghasilkan -1. month adalah int.",
        en: "Complete daysInMonth(month) with a switch. Month 2 gives 28. Months 4, 6, 9 and 11 give 30. The other months from 1 to 12 give 31. A number outside 1 to 12 gives -1. month is an int.",
      },
      starter: `int daysInMonth(int month) {
  return 31;
}`,
      solution: `int daysInMonth(int month) {
  return switch (month) {
    case 2 -> 28;
    case 4, 6, 9, 11 -> 30;
    case 1, 3, 5, 7, 8, 10, 12 -> 31;
    default -> -1;
  };
}`,
      explanation: {
        id: "Gabungkan bulan yang hasilnya sama dengan koma. Bulan 31 hari perlu case sendiri, karena default dipakai untuk angka yang tidak sah.",
        en: "Join months with the same result with commas. The 31 day months need their own case, because default is for invalid numbers.",
      },
      task: {
        type: "code",
        tests: [
          { call: "daysInMonth(2)", expected: "28" },
          { call: "daysInMonth(9)", expected: "30" },
          { call: "List.of(daysInMonth(1), daysInMonth(7), daysInMonth(8), daysInMonth(12))", expected: "List.of(31, 31, 31, 31)", hidden: true },
          { call: "List.of(daysInMonth(4), daysInMonth(6), daysInMonth(11))", expected: "List.of(30, 30, 30)", hidden: true },
          { call: "List.of(daysInMonth(0), daysInMonth(13), daysInMonth(-2))", expected: "List.of(-1, -1, -1)", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-conditional-3-apply-command",
      prompt: {
        id: "Lengkapi applyCommand(command, count) memakai switch. \"add\" menghasilkan count + 1. \"sub\" menghasilkan count - 1, tetapi tidak boleh di bawah 0. \"double\" menghasilkan count * 2. \"reset\" menghasilkan 0. Perintah lain menghasilkan count tanpa perubahan. count adalah int 0 atau lebih.",
        en: "Complete applyCommand(command, count) with a switch. \"add\" gives count + 1. \"sub\" gives count - 1, but never below 0. \"double\" gives count * 2. \"reset\" gives 0. Any other command gives count unchanged. count is an int, 0 or more.",
      },
      starter: `int applyCommand(String command, int count) {
  return count;
}`,
      solution: `int applyCommand(String command, int count) {
  switch (command) {
    case "add":
      return count + 1;
    case "sub":
      if (count > 0) return count - 1;
      return 0;
    case "double":
      return count * 2;
    case "reset":
      return 0;
    default:
      return count;
  }
}`,
      explanation: {
        id: "Satu case boleh berisi if. Di sini \"sub\" harus berhenti di 0. default mengembalikan count apa adanya untuk perintah yang tidak dikenal.",
        en: "A case may contain an if. Here \"sub\" has to stop at 0. default returns count as it is for an unknown command.",
      },
      task: {
        type: "code",
        tests: [
          { call: "applyCommand(\"add\", 4)", expected: "5" },
          { call: "applyCommand(\"double\", 6)", expected: "12" },
          { call: "List.of(applyCommand(\"sub\", 3), applyCommand(\"sub\", 0))", expected: "List.of(2, 0)", hidden: true },
          { call: "applyCommand(\"reset\", 9)", expected: "0", hidden: true },
          { call: "List.of(applyCommand(\"jump\", 7), applyCommand(\"ADD\", 7))", expected: "List.of(7, 7)", hidden: true },
        ],
      },
    },
  ],
};
