import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "string-1" };
const predict = {
  id: "Tulis semua output program, satu baris per IO.println().",
  en: "Write everything the program prints, one line per IO.println().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const string1: LevelContent = {
  lesson: {
    level: "string-1",
    sections: [
      {
        title: { id: "String seperti deretan kursi", en: "A string is like a row of seats" },
        body: {
          id: "Bayangkan deretan kursi bioskop yang diberi nomor. Setiap kursi diisi satu huruf. `String` bekerja seperti itu: deretan karakter dengan nomor urut yang disebut index.\n\nIndex dimulai dari 0, bukan 1. Pada `\"code\"`, huruf `c` ada di index 0 dan `e` ada di index 3. Kamu membacanya dengan `word.charAt(0)`. Kurung siku hanya untuk array, bukan string.\n\nSatu karakter punya type `char` dan ditulis dengan kutip tunggal, misalnya `'c'`. `word.length()` memberi banyaknya karakter, termasuk spasi. Membaca index di luar jangkauan menimbulkan `StringIndexOutOfBoundsException`.",
          en: "Picture a row of numbered cinema seats. Each seat holds one letter. A `String` works like that: a row of characters with position numbers called indexes.\n\nIndexes start at 0, not 1. In `\"code\"`, the letter `c` is at index 0 and `e` is at index 3. You read one with `word.charAt(0)`. Square brackets are only for arrays, not for strings.\n\nA single character has the type `char` and is written in single quotes, for example `'c'`. `word.length()` gives the number of characters, spaces included. Reading an index out of range raises `StringIndexOutOfBoundsException`.",
        },
        code: `void main() {
    String word = "code";
    IO.println(word.charAt(0));
    IO.println(word.length());
    IO.println(word.charAt(word.length() - 1));
}`,
      },
      {
        title: { id: "String tidak bisa diubah", en: "A string cannot be changed" },
        body: {
          id: "Setelah dibuat, isi string tidak bisa diganti. Method seperti `toUpperCase`, `toLowerCase`, dan `replace` tidak mengubah string asli. Mereka mengembalikan string hasilnya.\n\nKalau hasilnya tidak kamu simpan atau cetak, hasil itu hilang. Pada program di bawah, baris 3 membuat `\"MILK\"` lalu membuangnya, jadi baris 4 masih mencetak `milk`.\n\nUntuk mengganti isi variabel, simpan hasilnya kembali seperti di baris 5. Variabelnya sekarang menunjuk string baru.",
          en: "Once a string exists, its contents cannot be replaced. Methods such as `toUpperCase`, `toLowerCase` and `replace` do not change the original. They return the resulting string.\n\nIf you do not store or print the result, it is lost. In the program below, line 3 builds `\"MILK\"` and throws it away, so line 4 still prints `milk`.\n\nTo change what a variable holds, assign the result back as on line 5. The variable now points to a new string.",
        },
        code: `void main() {
    String drink = "milk";
    drink.toUpperCase();
    IO.println(drink);
    drink = drink.toUpperCase();
    IO.println(drink);
}`,
      },
      {
        title: { id: "Menjelajahi karakter", en: "Walking through the characters" },
        body: {
          id: "Untuk memeriksa setiap karakter, pakai `for (int i = 0; i < text.length(); i++)` lalu baca `text.charAt(i)`. Kalau tidak butuh index, `for (char ch : text.toCharArray())` juga bisa: `toCharArray` menyalin karakter ke array `char[]`.\n\nDua `char` dibandingkan dengan `==`. Jejaki program di bawah. `count` mulai dari 0. Loop memeriksa `n`, `o`, `o`, `n` satu per satu. Baris 5 menaikkan `count` pada putaran kedua dan ketiga. Baris 7 mencetak 2.\n\nKesalahan umum adalah menulis `i <= text.length()`. Putaran tambahan itu membaca di luar string dan menimbulkan error.",
          en: "To check every character, use `for (int i = 0; i < text.length(); i++)` and read `text.charAt(i)`. If you do not need the index, `for (char ch : text.toCharArray())` also works: `toCharArray` copies the characters into a `char[]` array.\n\nTwo `char` values are compared with `==`. Trace the program below. `count` starts at 0. The loop checks `n`, `o`, `o`, `n` one by one. Line 5 raises `count` on the second and third pass. Line 7 prints 2.\n\nA common mistake is writing `i <= text.length()`. That extra pass reads past the string and raises an error.",
        },
        code: `void main() {
    String text = "noon";
    int count = 0;
    for (char ch : text.toCharArray()) {
        if (ch == 'o') count++;
    }
    IO.println(count);
}`,
      },
      {
        title: { id: "Huruf sebagai angka, dan substring", en: "Letters as numbers, and substrings" },
        body: {
          id: "`char` sebenarnya sebuah angka. Huruf kecil `a` sampai `z` bernilai 97 sampai 122 secara berurutan. Huruf besar `A` sampai `Z` bernilai 65 sampai 90.\n\nSaat dipakai berhitung, `char` menjadi `int`. Jadi `'c' - 'a'` menghasilkan 2, yaitu posisi huruf dalam alfabet dengan `a` sebagai 0. Untuk mencetak hasil hitungan sebagai huruf, tulis `(char) ('a' + 1)`.\n\n`text.substring(start, end)` memotong sebagian string. Karakter di `start` ikut, karakter di `end` tidak. Tanpa `end`, potongan berlanjut sampai akhir. Index negatif tidak boleh.",
          en: "A `char` is really a number. Lowercase `a` to `z` are 97 to 122 in order. Uppercase `A` to `Z` are 65 to 90.\n\nWhen used in arithmetic, a `char` becomes an `int`. So `'c' - 'a'` gives 2, the position of the letter in the alphabet with `a` as 0. To print the result of a calculation as a letter, write `(char) ('a' + 1)`.\n\n`text.substring(start, end)` cuts out part of a string. The character at `start` is included, the one at `end` is not. Without `end`, the piece runs to the end. Negative indexes are not allowed.",
        },
        code: `void main() {
    String fruit = "lemon";
    IO.println(fruit.charAt(1) - 'a');
    IO.println((char) ('a' + 1));
    IO.println(fruit.substring(0, 3));
    IO.println(fruit.substring(3));
}`,
      },
      {
        title: { id: "Ringkasan", en: "Summary" },
        body: {
          id: "Index pertama adalah 0 dan index terakhir adalah `text.length() - 1`. String memakai `length()`, array memakai `length`.\n\nString tidak bisa diubah. Selalu simpan atau pakai hasil dari method.\n\nSaat menjejaki loop, tulis karakter saat ini dan variabel yang berubah di setiap putaran.\n\nPada `substring`, ingat bahwa batas akhir tidak ikut diambil.",
          en: "The first index is 0 and the last index is `text.length() - 1`. A string uses `length()`, an array uses `length`.\n\nA string cannot be changed. Always store or use what a method returns.\n\nWhen you trace a loop, write down the current character and the changing variables on each pass.\n\nWith `substring`, remember that the end position is not included.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "java-string-1-index-length",
      prompt: predict,
      explanation: {
        id: "Index dimulai dari 0, jadi `charAt(1)` adalah huruf kedua, yaitu l. `length()` bernilai 6. Huruf terakhir ada di index 5, yaitu t, dan `length() - 2` menunjuk index 4, yaitu e. Kesalahan umum adalah menganggap `charAt(1)` huruf pertama.",
        en: "Indexes start at 0, so `charAt(1)` is the second letter, l. `length()` is 6. The last letter is at index 5, t, and `length() - 2` points to index 4, e. The common mistake is to think `charAt(1)` is the first letter.",
      },
      task: {
        type: "output",
        code: `void main() {
    String word = "planet";
    IO.println(word.charAt(1));
    IO.println(word.length());
    IO.println(word.charAt(word.length() - 1));
    IO.println(word.charAt(word.length() - 2));
}`,
      },
    },
    {
      ...base,
      id: "java-string-1-immutable",
      prompt: { id: "Apa output program ini?", en: "What does this program print?" },
      code: `void main() {
    String name = "dina";
    String big = name.toUpperCase();
    IO.println(name + " " + big);
}`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "DINA DINA", en: "DINA DINA" },
            { id: "dina DINA", en: "dina DINA" },
            { id: "dina dina", en: "dina dina" },
            { id: "Dina DINA", en: "Dina DINA" },
          ],
        },
      ],
      explanation: {
        id: "String tidak bisa diubah. `toUpperCase` mengembalikan string baru, sedangkan `name` tetap `\"dina\"`.",
        en: "A string cannot be changed. `toUpperCase` returns a new string, while `name` stays `\"dina\"`.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "java-string-1-count-a",
      prompt: fill,
      explanation: {
        id: "Loop membaca karakter di index 0 sampai 3, yaitu p, a, p, a. `count` hanya naik saat karakternya a, di index 1 dan 3. Pada putaran ketiga karakternya p, jadi `count` tetap 1.",
        en: "The loop reads the characters at indexes 0 to 3, which are p, a, p, a. `count` goes up only when the character is a, at index 1 and 3. On the third pass the character is p, so `count` stays 1.",
      },
      task: {
        type: "trace",
        code: `void main() {
    String text = "papaya";
    int count = 0;
    for (int i = 0; i < 4; i++) {
        char ch = text.charAt(i);
        if (ch == 'a') count++;
        IO.println(ch + " " + count);
    }
}`,
        checkpoints: [
          { line: 7, visit: 1, variables: ["ch", "count"] },
          { line: 7, visit: 3, variables: ["ch", "count"] },
          { line: 7, visit: 4, variables: ["i", "ch", "count"] },
        ],
      },
    },
    {
      ...base,
      id: "java-string-1-slice",
      prompt: predict,
      explanation: {
        id: "`substring(start, end)` mengambil dari `start` sampai sebelum `end`. `substring(4)` berjalan sampai akhir. `length() - 2` bernilai 6, jadi potongan itu berisi dua huruf terakhir. Hasil `substring(1)` tidak disimpan, jadi `code` tidak berubah.",
        en: "`substring(start, end)` takes from `start` up to but not including `end`. `substring(4)` runs to the end. `length() - 2` is 6, so that piece holds the last two letters. The result of `substring(1)` is not stored, so `code` does not change.",
      },
      task: {
        type: "output",
        code: `void main() {
    String code = "notebook";
    IO.println(code.substring(0, 4));
    IO.println(code.substring(4));
    IO.println(code.substring(code.length() - 2));
    code.substring(1);
    IO.println(code);
}`,
      },
    },
    {
      ...base,
      id: "java-string-1-char-codes",
      prompt: {
        id: "Kode karakter `'a'` adalah 97, dan huruf berikutnya berurutan. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
        en: "The character code of `'a'` is 97, and the next letters follow in order. Fill in the variables right after the given line has run.",
      },
      explanation: {
        id: "`ch - 'a'` menghasilkan `int` berupa posisi huruf dengan a = 0. Jadi d adalah 3, a adalah 0, dan b adalah 1. `total` menjumlahkan posisi itu, bukan kode aslinya.",
        en: "`ch - 'a'` gives an `int` with the position of the letter, where a = 0. So d is 3, a is 0 and b is 1. `total` adds those positions, not the raw codes.",
      },
      task: {
        type: "trace",
        code: `void main() {
    String word = "dab";
    int total = 0;
    for (char ch : word.toCharArray()) {
        int position = ch - 'a';
        total += position;
    }
}`,
        checkpoints: [
          { line: 6, visit: 1, variables: ["position", "total"] },
          { line: 6, visit: 2, variables: ["position", "total"] },
          { line: 6, visit: 3, variables: ["position", "total"] },
        ],
      },
    },
    {
      ...base,
      id: "java-string-1-last-index",
      prompt: {
        id: "`lastIndex(text, ch)` harus mengembalikan index terakhir tempat karakter `ch` muncul di `text`, atau -1 jika tidak ada. Tulis dengan loop. `text` boleh kosong, dan huruf besar berbeda dari huruf kecil.",
        en: "`lastIndex(text, ch)` must return the last index where the character `ch` appears in `text`, or -1 when it does not. Write it with a loop. `text` may be empty, and uppercase differs from lowercase.",
      },
      starter: `int lastIndex(String text, char ch) {
    return 0;
}`,
      solution: `int lastIndex(String text, char ch) {
    for (int i = text.length() - 1; i >= 0; i--) {
        if (text.charAt(i) == ch) return i;
    }
    return -1;
}`,
      explanation: {
        id: "Mulai dari `length() - 1` dan berjalan mundur, sehingga temuan pertama adalah yang terakhir di string. Kesalahan umum adalah mulai dari `length()`, atau berhenti sebelum index 0.",
        en: "Start at `length() - 1` and walk backwards, so the first match is the last one in the string. Common mistakes are starting at `length()` or stopping before index 0.",
      },
      task: {
        type: "code",
        tests: [
          { call: `lastIndex("banana", 'a')`, expected: "5" },
          { call: `lastIndex("banana", 'b')`, expected: "0" },
          { call: `lastIndex("", 'a')`, expected: "-1", hidden: true },
          { call: `lastIndex("Anna", 'a')`, expected: "3", hidden: true },
          { call: `lastIndex("Abc", 'a')`, expected: "-1", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-string-1-space-count",
      prompt: predict,
      ...varying(
        [3, 2],
        (int) => [int(0, 5), int(0, 5)],
        ([x, y]) => {
          const a = ["red", "blue", "green", "black", "gold", "pink"][x];
          const b = ["fox", "bird", "whale", "cat", "mouse", "lion"][y];
          const length = a.length + 1 + b.length;
          return {
            explanation: {
              id: `\`length()\` menghitung ${a.length} huruf, 1 spasi, dan ${b.length} huruf, jadi ${length}. Spasi ada di index ${a.length}, sehingga baris kedua output adalah \`true\` dan huruf pertama kata kedua ada di index ${a.length + 1}. Kesalahan umum adalah tidak menghitung spasi.`,
              en: `\`length()\` counts ${a.length} letters, 1 space and ${b.length} letters, so ${length}. The space is at index ${a.length}, so the second output line is \`true\` and the first letter of the second word is at index ${a.length + 1}. The common mistake is not to count the space.`,
            },
            task: {
              type: "output",
              code: `void main() {
    String text = "${a} ${b}";
    IO.println(text.length());
    IO.println(text.charAt(${a.length}) == ' ');
    IO.println(text.charAt(${a.length + 1}));
    IO.println(text.charAt(${a.length - 1}));
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-string-1-substring-limits",
      prompt: { id: "Apa yang terjadi di baris 3 dan baris 4 program ini?", en: "What happens on line 3 and line 4 of this program?" },
      code: `void main() {
    String word = "planet";
    IO.println(word.substring(6).length());
    IO.println(word.substring(3, 100));
}`,
      choices: [
        {
          prompt: { id: "Baris 3", en: "Line 3" },
          options: [
            { id: "Mencetak 0", en: "Prints 0" },
            { id: "Mencetak 1", en: "Prints 1" },
            { id: "Error saat berjalan", en: "Error while running" },
          ],
        },
        {
          prompt: { id: "Baris 4", en: "Line 4" },
          options: [
            { id: "Mencetak `net`", en: "Prints `net`" },
            { id: "Mencetak baris kosong", en: "Prints an empty line" },
            { id: "Error saat berjalan", en: "Error while running" },
          ],
        },
      ],
      explanation: {
        id: "Index awal boleh sama dengan panjang string, hasilnya string kosong dengan panjang 0. Tetapi index akhir tidak boleh melewati panjang: `substring(3, 100)` menimbulkan `StringIndexOutOfBoundsException`.",
        en: "The start index may equal the length of the string, which gives an empty string of length 0. But the end index must not pass the length: `substring(3, 100)` raises `StringIndexOutOfBoundsException`.",
      },
      task: { type: "choice", answers: [0, 2] },
    },
    {
      ...base,
      id: "java-string-1-shift-letter",
      prompt: {
        id: "Huruf a berkode 97 dan A berkode 65. Tulis semua output program, satu baris per IO.println().",
        en: "The letter a has code 97 and A has code 65. Write everything the program prints, one line per IO.println().",
      },
      ...varying(
        [4, 5],
        (int) => [int(0, 12), int(2, 9)],
        ([p, k]) => {
          const code = 97 + p;
          const letter = String.fromCharCode(code);
          const next = String.fromCharCode(code + k);
          return {
            explanation: {
              id: `Saat disimpan ke \`int\`, huruf ${letter} menjadi ${code}. Menambah ${k} memberi ${code + k}, dan \`(char)\` mengubahnya menjadi ${next}. Huruf besar berjarak 32 dari huruf kecilnya, jadi ${code - 32} adalah ${letter.toUpperCase()}. Tanpa \`(char)\`, yang tercetak angka.`,
              en: `Stored in an \`int\`, the letter ${letter} becomes ${code}. Adding ${k} gives ${code + k}, and \`(char)\` turns it into ${next}. An uppercase letter is 32 below its lowercase one, so ${code - 32} is ${letter.toUpperCase()}. Without \`(char)\`, a number is printed.`,
            },
            task: {
              type: "output",
              code: `void main() {
    char letter = '${letter}';
    int code = letter;
    IO.println(code);
    IO.println((char) (code + ${k}));
    IO.println((char) (code - 32));
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-string-1-first-match",
      prompt: fill,
      ...varying(
        [3, 1],
        (int) => [int(0, 3), int(0, 5)],
        ([x, y]) => {
          const start = ["b", "fl", "pl", "st"][x];
          const word = `${start}a${["n", "t", "ss", "ck", "mp", "rd"][y]}a`;
          return {
            explanation: {
              id: `\`found\` mulai dari -1. Huruf a pertama ada di index ${start.length}, jadi \`found\` menjadi ${start.length} dan \`break\` langsung menghentikan loop. Huruf a di akhir tidak pernah diperiksa.`,
              en: `\`found\` starts at -1. The first a is at index ${start.length}, so \`found\` becomes ${start.length} and \`break\` ends the loop at once. The a at the end is never checked.`,
            },
            task: {
              type: "trace",
              code: `void main() {
    String word = "${word}";
    int found = -1;
    for (int i = 0; i < word.length(); i++) {
        if (word.charAt(i) == 'a') {
            found = i;
            break;
        }
    }
    IO.println(found);
}`,
              checkpoints: [
                { line: 5, visit: 1, variables: ["i", "found"] },
                { line: 6, visit: 1, variables: ["i", "found"] },
                { line: 10, visit: 1, variables: ["found"] },
              ],
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-string-1-double-letters",
      prompt: fill,
      ...varying(
        [3, 2, 2],
        (int) => [int(0, 3), int(0, 3), int(0, 3)],
        ([x, y, z]) => {
          const start = ["b", "co", "ma", "fu"][x];
          const double = ["ll", "tt", "nn", "ss"][y];
          const word = start + double + ["o", "er", "a", "y"][z];
          return {
            explanation: {
              id: `Setiap karakter dibandingkan dengan karakter di kirinya, jadi loop mulai dari \`i = 1\`. Pasangan ${double} ada di index ${start.length} dan ${start.length + 1}, sehingga \`count\` naik hanya saat \`i\` = ${start.length + 1}.`,
              en: `Each character is compared with the one on its left, so the loop starts at \`i = 1\`. The pair ${double} is at indexes ${start.length} and ${start.length + 1}, so \`count\` rises only when \`i\` = ${start.length + 1}.`,
            },
            task: {
              type: "trace",
              code: `void main() {
    String word = "${word}";
    int count = 0;
    for (int i = 1; i < word.length(); i++) {
        if (word.charAt(i) == word.charAt(i - 1)) count++;
    }
    IO.println(count);
}`,
              checkpoints: [
                { line: 5, visit: 1, variables: ["i", "count"] },
                { line: 5, visit: 2, variables: ["i", "count"] },
                { line: 5, visit: 3, variables: ["i", "count"] },
              ],
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-string-1-lowercase-range",
      prompt: {
        id: "`ch` adalah satu `char`. Kondisi mana yang `true` tepat untuk semua huruf kecil a sampai z, dan tidak untuk karakter lain?",
        en: "`ch` is a single `char`. Which condition is `true` for exactly the lowercase letters a to z, and for no other character?",
      },
      choices: [
        {
          prompt: { id: "Kondisi", en: "Condition" },
          options: [
            { id: "`ch > 'a' && ch < 'z'`", en: "`ch > 'a' && ch < 'z'`" },
            { id: "`ch >= 'A' && ch <= 'Z'`", en: "`ch >= 'A' && ch <= 'Z'`" },
            { id: "`ch >= 'a' && ch <= 'z'`", en: "`ch >= 'a' && ch <= 'z'`" },
            { id: "`ch >= 'a' || ch <= 'z'`", en: "`ch >= 'a' || ch <= 'z'`" },
          ],
        },
      ],
      explanation: {
        id: "`char` adalah angka, jadi bisa dibandingkan dengan `>=` dan `<=`. Huruf a dan z harus ikut. Dengan `||` setiap karakter lolos, dan `'A'` sampai `'Z'` adalah huruf besar.",
        en: "A `char` is a number, so it can be compared with `>=` and `<=`. The letters a and z must count. With `||` every character passes, and `'A'` to `'Z'` are the uppercase letters.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "java-string-1-ends-case",
      prompt: predict,
      ...varying(
        [2, 2],
        (int) => [int(0, 5), int(0, 4)],
        ([x, y]) => {
          const name = ["Anna", "Otto", "Elle", "Abba", "Hannah", "Ada"][x];
          const word = ["level", "noon", "radar", "civic", "kayak"][y];
          const last = name[name.length - 1];
          return {
            explanation: {
              id: `${name[0]} dan ${last} punya kode berbeda, jadi baris pertama output \`false\`. Setelah \`toLowerCase\` keduanya sama, jadi \`true\`. \`name\` sendiri tidak berubah. Pada ${word} huruf pertama dan terakhir sudah sama persis.`,
              en: `${name[0]} and ${last} have different codes, so the first output line is \`false\`. After \`toLowerCase\` they match, so \`true\`. \`name\` itself does not change. In ${word} the first and last letters already match exactly.`,
            },
            task: {
              type: "output",
              code: `void main() {
    String name = "${name}";
    String word = "${word}";
    IO.println(name.charAt(0) == name.charAt(name.length() - 1));
    String low = name.toLowerCase();
    IO.println(low.charAt(0) == low.charAt(low.length() - 1));
    IO.println(name);
    IO.println(word.charAt(0) == word.charAt(word.length() - 1));
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-string-1-count-vowels",
      prompt: {
        id: "Tulis `countVowels(text)` yang menghitung huruf vokal a, e, i, o, u di `text`, baik huruf kecil maupun besar. Teks kosong menghasilkan 0.",
        en: "Write `countVowels(text)`, which counts the vowels a, e, i, o, u in `text`, both lowercase and uppercase. An empty text gives 0.",
      },
      starter: `int countVowels(String text) {
    return 0;
}`,
      solution: `int countVowels(String text) {
    int count = 0;
    for (char ch : text.toLowerCase().toCharArray()) {
        if (ch == 'a' || ch == 'e' || ch == 'i' || ch == 'o' || ch == 'u') count++;
    }
    return count;
}`,
      explanation: {
        id: "Ubah dulu ke huruf kecil supaya cukup memeriksa lima huruf. Setiap perbandingan harus ditulis lengkap: `ch == 'a' || ch == 'e'`.",
        en: "Turn the text into lowercase first so that five letters are enough. Every comparison must be written in full: `ch == 'a' || ch == 'e'`.",
      },
      task: {
        type: "code",
        tests: [
          { call: `countVowels("banana")`, expected: "3" },
          { call: `countVowels("sky")`, expected: "0" },
          { call: `countVowels("")`, expected: "0", hidden: true },
          { call: `countVowels("AEIOU")`, expected: "5", hidden: true },
          { call: `countVowels("Good Idea")`, expected: "5", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-string-1-letter-sum",
      prompt: {
        id: "`letterSum(text)` harus menjumlahkan posisi huruf kecil di alfabet, dengan a = 1 sampai z = 26. Karakter lain, termasuk huruf besar dan spasi, tidak dihitung. Teks kosong menghasilkan 0. Kode ini salah. Perbaiki.",
        en: "`letterSum(text)` must add up the alphabet positions of the lowercase letters, with a = 1 up to z = 26. Other characters, including uppercase letters and spaces, do not count. An empty text gives 0. This code is wrong. Fix it.",
      },
      starter: `int letterSum(String text) {
    int sum = 0;
    for (char ch : text.toCharArray()) {
        sum += ch - 'a';
    }
    return sum;
}`,
      solution: `int letterSum(String text) {
    int sum = 0;
    for (char ch : text.toCharArray()) {
        if (ch >= 'a' && ch <= 'z') sum += ch - 'a' + 1;
    }
    return sum;
}`,
      explanation: {
        id: "`ch - 'a'` memberi a = 0, jadi untuk a = 1 tambahkan 1. Tanpa pemeriksaan rentang, spasi dan huruf besar ikut mengubah jumlahnya, bahkan bisa membuatnya negatif.",
        en: "`ch - 'a'` gives a = 0, so for a = 1 add 1. Without the range check, spaces and uppercase letters change the sum too and can even make it negative.",
      },
      task: {
        type: "code",
        tests: [
          { call: `letterSum("abc")`, expected: "6" },
          { call: `letterSum("z")`, expected: "26" },
          { call: `letterSum("")`, expected: "0", hidden: true },
          { call: `letterSum("a b!")`, expected: "3", hidden: true },
          { call: `letterSum("AbC")`, expected: "2", hidden: true },
        ],
      },
    },
  ],
};
