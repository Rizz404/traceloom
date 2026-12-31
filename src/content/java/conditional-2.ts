import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "conditional-2" };
const predict = {
  id: "Tulis semua output program, satu baris per IO.println().",
  en: "Write everything the program prints, one line per IO.println().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const conditional2: LevelContent = {
  lesson: {
    level: "conditional-2",
    sections: [
      {
        title: { id: "Pemeriksaan bertingkat", en: "Checks inside checks" },
        body: {
          id: "Di bandara, petugas memeriksa tiket dulu. Hanya orang yang punya tiket yang sampai ke pemeriksaan bagasi. Orang tanpa tiket tidak pernah ditanya soal bagasi.\n\n`if` di dalam `if` bekerja seperti itu. Kondisi dalam hanya diperiksa kalau program masuk ke blok luar. Kalau kondisi luar salah, seluruh isi blok luar dilewati, termasuk semua `else` di dalamnya.\n\nPada contoh, `hasTicket` bernilai `false`. Baris 4 salah, jadi program lompat ke `else` milik blok luar di baris 10 dan mencetak Buy a ticket. `bagWeight` tidak pernah diperiksa.\n\nKurung kurawal menunjukkan `else` itu milik `if` yang mana. Tanpa kurung kurawal, `else` selalu milik `if` terdekat di atasnya yang belum punya `else`, walaupun jarak menjoroknya memberi kesan lain.",
          en: "At an airport, staff check your ticket first. Only people with a ticket reach the baggage check. Someone without a ticket is never asked about bags.\n\nAn `if` inside an `if` works like that. The inner condition is checked only when the program enters the outer block. When the outer condition is false, everything inside the outer block is skipped, including every `else` in it.\n\nIn the example, `hasTicket` is `false`. Line 4 is false, so the program jumps to the `else` of the outer block on line 10 and prints Buy a ticket. `bagWeight` is never checked.\n\nThe braces show which `if` an `else` belongs to. Without braces, an `else` always belongs to the nearest `if` above it that has no `else` yet, even when the indentation suggests something else.",
        },
        code: `void main() {
  boolean hasTicket = false;
  int bagWeight = 30;
  if (hasTicket) {
    if (bagWeight > 20) {
      IO.println("Pay extra");
    } else {
      IO.println("Board");
    }
  } else {
    IO.println("Buy a ticket");
  }
}`,
      },
      {
        title: { id: "AND, OR, dan NOT", en: "AND, OR and NOT" },
        body: {
          id: "`&&` berarti AND: hasilnya benar kalau kedua sisi benar. `||` berarti OR: cukup salah satu sisi benar. `!` berarti NOT: ia membalik `true` menjadi `false`, dan sebaliknya.\n\nUrutan hitungnya adalah `!` dulu, lalu `&&`, lalu `||`. Jadi `a || b && c` dibaca sebagai `a || (b && c)`. Pakai tanda kurung kalau kamu ingin urutan lain, atau kalau ingin kodenya mudah dibaca.\n\nProgram juga berhenti lebih awal. Pada `&&`, kalau sisi kiri salah, sisi kanan tidak dihitung. Pada `||`, kalau sisi kiri benar, sisi kanan tidak dihitung. Karena itu `name != null && name.length() > 3` aman saat `name` berisi `null`. `name.length()` memberi banyaknya karakter dalam teks.",
          en: "`&&` means AND: the result is true when both sides are true. `||` means OR: one true side is enough. `!` means NOT: it turns `true` into `false`, and the other way around.\n\nThe order is `!` first, then `&&`, then `||`. So `a || b && c` is read as `a || (b && c)`. Use parentheses when you want another order, or when you want the code to be easy to read.\n\nThe program also stops early. With `&&`, when the left side is false, the right side is not evaluated. With `||`, when the left side is true, the right side is not evaluated. That is why `name != null && name.length() > 3` is safe when `name` is `null`. `name.length()` gives the number of characters in the text.",
        },
        code: `void main() {
  boolean a = true;
  boolean b = true;
  boolean c = false;
  IO.println(a || b && c);
  IO.println((a || b) && c);
  IO.println(!a || b);
  IO.println(!(a && b));
}`,
      },
      {
        title: { id: "Hukum De Morgan dan rentang", en: "De Morgan's laws and ranges" },
        body: {
          id: "Membalik kondisi gabungan punya aturan. `!(a && b)` sama dengan `!a || !b`. `!(a || b)` sama dengan `!a && !b`. Setiap bagian dibalik, lalu `&&` dan `||` ditukar.\n\nPerbandingan juga punya kebalikan. Untuk `int`, kebalikan `x > 10` adalah `x <= 10`, dan kebalikan `x == 3` adalah `x != 3`.\n\nIni berguna untuk rentang. Di dalam rentang 10 sampai 20 ditulis `x >= 10 && x <= 20`. Kebalikannya, di luar rentang, adalah `x < 10 || x > 20`.\n\nPada program di bawah, `x` bernilai 8, jadi ada di luar rentang. Baris 3 mencetak `false`, sedangkan baris 4 dan 5 sama-sama mencetak `true`.",
          en: "Negating a combined condition follows a rule. `!(a && b)` equals `!a || !b`. `!(a || b)` equals `!a && !b`. Negate each part, then swap `&&` and `||`.\n\nComparisons have opposites too. For an `int`, the opposite of `x > 10` is `x <= 10`, and the opposite of `x == 3` is `x != 3`.\n\nThis is useful for ranges. Inside the range 10 to 20 is written `x >= 10 && x <= 20`. The opposite, outside the range, is `x < 10 || x > 20`.\n\nIn the program below, `x` is 8, so it is outside the range. Line 3 prints `false`, while lines 4 and 5 both print `true`.",
        },
        code: `void main() {
  int x = 8;
  IO.println(x >= 10 && x <= 20);
  IO.println(!(x >= 10 && x <= 20));
  IO.println(x < 10 || x > 20);
}`,
      },
      {
        title: { id: "Telusuri satu program", en: "Trace one program" },
        body: {
          id: "Baris 4 memeriksa `balance >= 50 && !isLocked`. Keduanya benar, jadi program masuk. Baris 5 mengurangi `balance` dari 75 menjadi 15.\n\nBaris 6 adalah kondisi dalam. Ia memakai nilai baru, yaitu 15, jadi `balance < 20` benar dan `isLocked` menjadi `true`.\n\nBaris 10 ada di luar blok. Nilai `isLocked` sekarang `true`, sehingga `!isLocked` salah. Kondisi `balance >= 10 && !isLocked` salah, dan yang dicetak adalah Stop 15.",
          en: "Line 4 checks `balance >= 50 && !isLocked`. Both are true, so the program enters. Line 5 lowers `balance` from 75 to 15.\n\nLine 6 is the inner condition. It uses the new value, 15, so `balance < 20` is true and `isLocked` becomes `true`.\n\nLine 10 is outside the block. `isLocked` is now `true`, so `!isLocked` is false. The condition `balance >= 10 && !isLocked` is false, and Stop 15 is printed.",
        },
        code: `void main() {
  int balance = 75;
  boolean isLocked = false;
  if (balance >= 50 && !isLocked) {
    balance = balance - 60;
    if (balance < 20) {
      isLocked = true;
    }
  }
  if (balance >= 10 && !isLocked) {
    IO.println("Go " + balance);
  } else {
    IO.println("Stop " + balance);
  }
}`,
      },
      {
        title: { id: "Kesalahan dan daftar periksa", en: "Mistakes and checklist" },
        body: {
          id: "Kesalahan yang paling sering: melewatkan satu tanda `!`, lupa tanda kurung saat mencampur `&&` dan `||`, memakai `==` untuk membandingkan teks, dan memakai nilai lama setelah sebuah blok mengubahnya.\n\nSaat menelusuri, hitung setiap bagian kondisi menjadi `true` atau `false` dulu, lalu gabungkan. Perhatikan `else` itu milik `if` yang mana dengan melihat kurung kurawalnya, bukan jarak menjoroknya. Setelah blok selesai, catat nilai terbaru sebelum membaca baris berikutnya.",
          en: "The most common mistakes: missing one `!`, forgetting parentheses when mixing `&&` and `||`, using `==` to compare text, and using an old value after a block has changed it.\n\nWhen you trace, turn each part of a condition into `true` or `false` first, then combine them. Look at the braces, not the indentation, to see which `if` an `else` belongs to. After a block ends, write down the latest values before reading the next line.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "java-conditional-2-cinema",
      prompt: predict,
      explanation: {
        id: "age >= 13 benar, jadi program masuk ke blok luar. Di dalamnya age >= 18 salah sehingga Teen dicetak. hasTicket bernilai false, jadi !hasTicket benar dan Buy ticket juga dicetak. else dengan Child milik if luar, jadi dilewati. Next berada di luar semua blok.",
        en: "age >= 13 is true, so the program enters the outer block. Inside it age >= 18 is false, so Teen is printed. hasTicket is false, so !hasTicket is true and Buy ticket is printed too. The else with Child belongs to the outer if, so it is skipped. Next is outside every block.",
      },
      task: {
        type: "output",
        code: `void main() {
  int age = 17;
  boolean hasTicket = false;
  if (age >= 13) {
    if (age >= 18) {
      IO.println("Adult");
    } else {
      IO.println("Teen");
    }
    if (!hasTicket) {
      IO.println("Buy ticket");
    }
  } else {
    IO.println("Child");
  }
  IO.println("Next");
}`,
      },
    },
    {
      ...base,
      id: "java-conditional-2-de-morgan",
      prompt: {
        id: "Kondisi mana yang selalu bernilai sama dengan `!(age < 6 || isMember)`? age adalah int dan isMember adalah boolean.",
        en: "Which condition always has the same value as `!(age < 6 || isMember)`? age is an int and isMember is a boolean.",
      },
      choices: [
        {
          prompt: { id: "Kondisi yang setara", en: "Equivalent condition" },
          options: [
            { id: "age >= 6 || !isMember", en: "age >= 6 || !isMember" },
            { id: "age > 6 && !isMember", en: "age > 6 && !isMember" },
            { id: "age >= 6 && !isMember", en: "age >= 6 && !isMember" },
            { id: "!(age < 6) || isMember", en: "!(age < 6) || isMember" },
          ],
        },
      ],
      explanation: {
        id: "Menurut hukum De Morgan, !(A || B) sama dengan !A && !B. Kebalikan dari age < 6 adalah age >= 6, bukan age > 6, karena umur 6 juga termasuk. Kesalahan yang umum adalah membiarkan || tetap ||.",
        en: "By De Morgan's law, !(A || B) equals !A && !B. The opposite of age < 6 is age >= 6, not age > 6, because age 6 is included too. A common mistake is to keep || as ||.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "java-conditional-2-stock",
      prompt: fill,
      explanation: {
        id: "Pesanan 8 lebih besar dari stok 2, jadi sent menjadi 2 dan stock menjadi 0. Setelah blok, left memakai nilai sent yang terbaru, yaitu 8 - 2 = 6. reorder bernilai true karena stock == 0 sudah benar, walaupun left > 7 salah.",
        en: "The order of 8 is larger than the stock of 2, so sent becomes 2 and stock becomes 0. After the block, left uses the latest sent, so 8 - 2 = 6. reorder is true because stock == 0 is true, even though left > 7 is false.",
      },
      task: {
        type: "trace",
        code: `void main() {
  int stock = 2;
  int order = 8;
  int sent = 0;
  if (order > 0 && stock > 0) {
    if (order > stock) {
      sent = stock;
    } else {
      sent = order;
    }
    stock = stock - sent;
  }
  int left = order - sent;
  boolean reorder = stock == 0 || left > 7;
}`,
        checkpoints: [
          { line: 7, visit: 1, variables: ["stock", "sent"] },
          { line: 11, visit: 1, variables: ["stock", "sent"] },
          { line: 14, visit: 1, variables: ["left", "reorder"] },
        ],
      },
    },
    {
      ...base,
      id: "java-conditional-2-walk",
      prompt: predict,
      explanation: {
        id: "&& dihitung sebelum ||, jadi kondisi pertama benar lewat isWarm saja. Pada kondisi kedua, tanda kurung membuat !isDark wajib benar, padahal salah. Kondisi ketiga benar karena kedua bagian di dalam kurung salah. else tanpa kurung kurawal milik if terdekat, yaitu if (isWarm). hasCoat salah, jadi seluruh if itu dilewati bersama else-nya, dan Shiver tidak dicetak walaupun terlihat sejajar dengan if luar.",
        en: "&& is evaluated before ||, so the first condition is true through isWarm alone. In the second one the parentheses make !isDark required, and it is false. The third is true because both parts inside the parentheses are false. An else without braces belongs to the nearest if, which is if (isWarm). hasCoat is false, so that whole if is skipped together with its else, and Shiver is not printed even though it looks lined up with the outer if.",
      },
      task: {
        type: "output",
        code: `void main() {
  boolean isWarm = true;
  boolean hasCoat = false;
  boolean isDark = true;
  if (isWarm || hasCoat && !isDark) IO.println("Walk");
  if ((isWarm || hasCoat) && !isDark) IO.println("Run");
  if (!(hasCoat || !isDark)) IO.println("Lamp");
  if (hasCoat)
    if (isWarm) IO.println("Carry");
  else IO.println("Shiver");
  IO.println("End");
}`,
      },
    },
    {
      ...base,
      id: "java-conditional-2-gate",
      prompt: fill,
      explanation: {
        id: "Blok pertama dilewati karena lives > 1 salah, jadi kondisi di dalamnya tidak pernah diperiksa. Blok kedua berjalan, sehingga coins menjadi 8 dan lives menjadi 2. Pada blok terakhir coins >= 10 salah, tetapi lives == 2 benar, jadi gate menjadi true.",
        en: "The first block is skipped because lives > 1 is false, so the condition inside it is never checked. The second block runs, so coins becomes 8 and lives becomes 2. In the last block coins >= 10 is false but lives == 2 is true, so gate becomes true.",
      },
      task: {
        type: "trace",
        code: `void main() {
  int coins = 18;
  int lives = 1;
  boolean gate = false;
  if (lives > 1) {
    if (coins >= 10) coins = 0;
  }
  if (coins >= 10 && !(lives > 2)) {
    coins = coins - 10;
    lives = lives + 1;
  }
  if (lives > 1) {
    if (coins >= 10 || lives == 2) {
      gate = true;
    }
  }
}`,
        checkpoints: [
          { line: 9, visit: 1, variables: ["coins", "lives"] },
          { line: 10, visit: 1, variables: ["coins", "lives"] },
          { line: 14, visit: 1, variables: ["coins", "lives", "gate"] },
        ],
      },
    },
    {
      ...base,
      id: "java-conditional-2-can-drive",
      prompt: {
        id: "Lengkapi canDrive(age, withTeacher, isBanned). Hasilnya true jika orang itu tidak dilarang menyetir, dan umurnya minimal 18, atau umurnya minimal 16 dan ia bersama guru. Selain itu false. age adalah bilangan bulat 0 atau lebih.",
        en: "Complete canDrive(age, withTeacher, isBanned). It returns true when the person is not banned from driving, and is at least 18, or is at least 16 and with a teacher. Otherwise it returns false. age is a whole number, 0 or more.",
      },
      starter: `boolean canDrive(int age, boolean withTeacher, boolean isBanned) {
  return age >= 18;
}`,
      solution: `boolean canDrive(int age, boolean withTeacher, boolean isBanned) {
  return !isBanned && (age >= 18 || (age >= 16 && withTeacher));
}`,
      explanation: {
        id: "Larangan berlaku untuk semua orang, jadi !isBanned digabung dengan && ke seluruh syarat umur. Tanda kurung di sekitar bagian || wajib ada. Tanpa kurung, orang yang dilarang masih bisa lolos kalau ia bersama guru.",
        en: "The ban applies to everyone, so !isBanned is joined with && to the whole age rule. The parentheses around the || part are required. Without them a banned person could still get through when with a teacher.",
      },
      task: {
        type: "code",
        tests: [
          { call: "canDrive(20, false, false)", expected: "true" },
          { call: "canDrive(16, true, false)", expected: "true" },
          { call: "List.of(canDrive(30, false, true), canDrive(17, true, true))", expected: "List.of(false, false)", hidden: true },
          { call: "List.of(canDrive(15, true, false), canDrive(17, false, false))", expected: "List.of(false, false)", hidden: true },
          { call: "canDrive(18, false, false)", expected: "true", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-conditional-2-silent-inner",
      prompt: predict,
      ...varying(
        83,
        (int) => int(61, 99),
        (heat) => ({
          explanation: {
            id: `${heat} > 60 benar, jadi program masuk ke blok luar dan else di baris 8 tidak akan dipakai. Kondisi dalam isOutside salah dan tidak punya else, jadi tidak ada yang dicetak di sana. Kesalahan yang umum adalah mengira else luar ikut berjalan saat kondisi dalam salah.`,
            en: `${heat} > 60 is true, so the program enters the outer block and the else on line 8 will not be used. The inner condition isOutside is false and has no else, so nothing is printed there. A common mistake is to think the outer else runs when the inner condition is false.`,
          },
          task: {
            type: "output",
            code: `void main() {
  int heat = ${heat};
  boolean isOutside = false;
  if (heat > 60) {
    if (isOutside) {
      IO.println("Find shade");
    }
  } else {
    IO.println("Comfortable");
  }
  IO.println("Checked " + heat);
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-conditional-2-stored-answer",
      prompt: predict,
      ...varying(
        18,
        (int) => int(10, 45),
        (size) => ({
          explanation: {
            id: `isSmall dihitung sekali di baris 3, saat size masih ${size}, jadi nilainya true. Menaikkan size menjadi ${size + 100} tidak menghitung ulang isSmall. Karena itu Grown dicetak, dan kondisi kedua salah sehingga else mencetak Kept true.`,
            en: `isSmall is computed once on line 3, while size is still ${size}, so it is true. Raising size to ${size + 100} does not compute isSmall again. So Grown is printed, and the second condition is false, so else prints Kept true.`,
          },
          task: {
            type: "output",
            code: `void main() {
  int size = ${size};
  boolean isSmall = size < 50;
  size = size + 100;
  if (isSmall && size > 100) {
    IO.println("Grown " + size);
  }
  if (!isSmall || size < 100) {
    IO.println("Skip");
  } else {
    IO.println("Kept " + isSmall);
  }
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-conditional-2-printed-conditions",
      prompt: predict,
      ...varying(
        14,
        (int) => int(10, 40),
        (half) => {
          const k = 2 * half + 1;
          return {
            explanation: {
              id: `Kondisi adalah nilai boolean yang bisa dicetak. k bernilai ${k}, ganjil dan lebih dari 20. Baris 3 false karena di luar rentang 1 sampai 20. Baris 4 true lewat k > 20. Baris 5 false karena ${k} ganjil. Baris 6 true karena ! membalik hasil genap yang false.`,
              en: `A condition is a boolean value that can be printed. k is ${k}, odd and above 20. Line 3 is false because k is outside 1 to 20. Line 4 is true through k > 20. Line 5 is false because ${k} is odd. Line 6 is true because ! turns the false even check around.`,
            },
            task: {
              type: "output",
              code: `void main() {
  int k = ${k};
  IO.println(k >= 1 && k <= 20);
  IO.println(k % 2 == 0 || k > 20);
  IO.println(k % 2 == 0 && k > 20);
  IO.println(!(k % 2 == 0) && k > 0);
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-conditional-2-stays-inside",
      prompt: fill,
      ...varying(
        81,
        (int) => int(60, 90),
        (power) => ({
          explanation: {
            id: `Kondisi luar hanya diperiksa saat masuk. power turun menjadi ${power - 40}, tetapi program tetap di dalam blok dan tidak pindah ke else. Kondisi dalam memakai nilai baru sehingga extra menjadi 4, lalu marked menjadi true. result adalah ${power - 40} + 4 = ${power - 36}.`,
            en: `The outer condition is checked only on the way in. power drops to ${power - 40}, but the program stays inside the block and does not move to the else. The inner condition uses the new value, so extra becomes 4, and then marked becomes true. result is ${power - 40} + 4 = ${power - 36}.`,
          },
          task: {
            type: "trace",
            code: `void main() {
  int power = ${power};
  int extra = 0;
  boolean marked = false;
  if (power > 50) {
    power = power - 40;
    if (power > 50) {
      extra = 1;
    } else {
      extra = 4;
    }
    marked = true;
  } else {
    power = 0;
  }
  int result = power + extra;
}`,
            checkpoints: [
              { line: 6, visit: 1, variables: ["power", "marked"] },
              { line: 12, visit: 1, variables: ["extra", "marked"] },
              { line: 16, visit: 1, variables: ["result"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-conditional-2-guard",
      prompt: fill,
      ...varying(
        [64, 3],
        (int) => [int(31, 99), int(2, 4)],
        ([sum, boxes]) => ({
          explanation: {
            id: `Saat count 0, count != 0 salah, jadi pembagian di kanan && tidak dihitung dan first menjadi false. Tanpa penjaga itu, program berhenti dengan ArithmeticException. Setelah count menjadi ${boxes}, ${sum} / ${boxes} = ${Math.floor(sum / boxes)} lebih dari 5, jadi second true. Pada third, count == 0 salah sehingga sisi kanan dihitung, dan hasilnya tidak lebih dari 100.`,
            en: `While count is 0, count != 0 is false, so the division on the right of && is not evaluated and first is false. Without that guard the program would stop with ArithmeticException. Once count is ${boxes}, ${sum} / ${boxes} = ${Math.floor(sum / boxes)} is more than 5, so second is true. In third, count == 0 is false, so the right side is evaluated, and the result is not above 100.`,
          },
          task: {
            type: "trace",
            code: `void main() {
  int total = ${sum};
  int count = 0;
  boolean first = count != 0 && total / count > 5;
  count = ${boxes};
  boolean second = count != 0 && total / count > 5;
  boolean third = count == 0 || total / count > 100;
}`,
            checkpoints: [
              { line: 4, visit: 1, variables: ["first"] },
              { line: 6, visit: 1, variables: ["second"] },
              { line: 7, visit: 1, variables: ["third"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-conditional-2-exactly-one",
      prompt: {
        id: "hasPass dan hasCode adalah boolean. Kondisi mana yang benar hanya saat tepat satu dari keduanya true?",
        en: "hasPass and hasCode are booleans. Which condition is true only when exactly one of them is true?",
      },
      choices: [
        {
          prompt: { id: "Kondisi", en: "Condition" },
          options: [
            { id: "hasPass || hasCode", en: "hasPass || hasCode" },
            { id: "!(hasPass && hasCode)", en: "!(hasPass && hasCode)" },
            { id: "!hasPass && hasCode", en: "!hasPass && hasCode" },
            { id: "(hasPass || hasCode) && !(hasPass && hasCode)", en: "(hasPass || hasCode) && !(hasPass && hasCode)" },
          ],
        },
      ],
      explanation: {
        id: "hasPass || hasCode juga benar saat keduanya true. !(hasPass && hasCode) juga benar saat keduanya false. Gabungan keduanya dengan && membuang dua kasus itu. !hasPass && hasCode hanya menangkap satu dari dua kemungkinan.",
        en: "hasPass || hasCode is also true when both are true. !(hasPass && hasCode) is also true when both are false. Joining them with && removes those two cases. !hasPass && hasCode covers only one of the two possibilities.",
      },
      task: { type: "choice", answers: [3] },
    },
    {
      ...base,
      id: "java-conditional-2-flatten",
      prompt: {
        id: "hours adalah int dan isStaff adalah boolean. Satu kondisi mana yang mencetak Open tepat pada kasus yang sama?",
        en: "hours is an int and isStaff is a boolean. Which single condition prints Open in exactly the same cases?",
      },
      code: `void check(int hours, boolean isStaff) {
  if (hours > 8) {
    if (isStaff) IO.println("Open");
  } else {
    if (isStaff && hours > 4) IO.println("Open");
  }
}

void main() {
  check(6, true);
}`,
      choices: [
        {
          prompt: { id: "Kondisi", en: "Condition" },
          options: [
            { id: "isStaff && hours > 4", en: "isStaff && hours > 4" },
            { id: "isStaff && hours > 8", en: "isStaff && hours > 8" },
            { id: "isStaff || hours > 8", en: "isStaff || hours > 8" },
            { id: "hours > 4", en: "hours > 4" },
          ],
        },
      ],
      explanation: {
        id: "Kedua jalur mewajibkan isStaff. Jalur pertama mencakup hours di atas 8, jalur kedua hours di atas 4 sampai 8. Digabung, syaratnya hours > 4. Kesalahan yang umum adalah hanya membaca cabang pertama.",
        en: "Both paths require isStaff. The first path covers hours above 8, the second covers hours above 4 up to 8. Together the rule is hours > 4. A common mistake is to read only the first branch.",
      },
      task: { type: "choice", answers: [0] },
    },
    {
      ...base,
      id: "java-conditional-2-fix-invalid",
      prompt: {
        id: "Perbaiki isInvalid(score). Hasilnya true jika score di bawah 0 atau di atas 100. Nilai 0 dan 100 masih sah. score adalah int.",
        en: "Fix isInvalid(score). It returns true when score is below 0 or above 100. The values 0 and 100 are still valid. score is an int.",
      },
      starter: `boolean isInvalid(int score) {
  return score < 0 && score > 100;
}`,
      solution: `boolean isInvalid(int score) {
  return score < 0 || score > 100;
}`,
      explanation: {
        id: "Tidak ada angka yang sekaligus di bawah 0 dan di atas 100, jadi && selalu menghasilkan false. Untuk \"di luar rentang\" pakai ||.",
        en: "No number is below 0 and above 100 at the same time, so && always gives false. For \"outside a range\" use ||.",
      },
      task: {
        type: "code",
        tests: [
          { call: "isInvalid(150)", expected: "true" },
          { call: "isInvalid(50)", expected: "false" },
          { call: "isInvalid(-1)", expected: "true", hidden: true },
          { call: "List.of(isInvalid(0), isInvalid(100))", expected: "List.of(false, false)", hidden: true },
          { call: "isInvalid(101)", expected: "true", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-conditional-2-leap-year",
      prompt: {
        id: "Lengkapi isLeapYear(year). Tahun kabisat habis dibagi 4. Tetapi tahun yang habis dibagi 100 bukan kabisat, kecuali habis dibagi 400. year adalah bilangan bulat positif.",
        en: "Complete isLeapYear(year). A leap year is divisible by 4. But a year divisible by 100 is not a leap year, unless it is divisible by 400. year is a positive whole number.",
      },
      starter: `boolean isLeapYear(int year) {
  return year % 4 == 0;
}`,
      solution: `boolean isLeapYear(int year) {
  return (year % 4 == 0 && year % 100 != 0) || year % 400 == 0;
}`,
      explanation: {
        id: "Ada dua jalan menuju true: habis dibagi 4 tetapi tidak habis dibagi 100, atau habis dibagi 400. Kesalahan yang umum adalah berhenti di aturan 4, sehingga 1800 dianggap kabisat.",
        en: "There are two ways to true: divisible by 4 but not by 100, or divisible by 400. A common mistake is to stop at the rule of 4, which treats 1800 as a leap year.",
      },
      task: {
        type: "code",
        tests: [
          { call: "isLeapYear(2032)", expected: "true" },
          { call: "isLeapYear(2031)", expected: "false" },
          { call: "isLeapYear(1800)", expected: "false", hidden: true },
          { call: "isLeapYear(2400)", expected: "true", hidden: true },
          { call: "List.of(isLeapYear(12), isLeapYear(300), isLeapYear(2))", expected: "List.of(true, false, false)", hidden: true },
        ],
      },
    },
  ],
};
