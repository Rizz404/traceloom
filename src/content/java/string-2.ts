import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "string-2" };
const predict = {
  id: "Tulis semua output program, satu baris per IO.println().",
  en: "Write everything the program prints, one line per IO.println().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const string2: LevelContent = {
  lesson: {
    level: "string-2",
    sections: [
      {
        title: { id: "Merangkai string baru", en: "Building a new string" },
        body: {
          id: "Bayangkan kamu membuat gelang manik-manik. Kamu mulai dari tali kosong dan menambah manik satu per satu. Di program, tali kosong itu adalah `\"\"`.\n\nKarena string tidak bisa diubah, `result += ch` membuat string baru berisi isi lama ditambah `ch`, lalu menyimpannya di `result`. Posisi menentukan urutan: `result = ch + result` menaruh karakter di depan, sehingga hasilnya terbalik.\n\n`StringBuilder` adalah teks yang bisa diubah. `append` menambah di belakang dan `toString` memberi hasilnya sebagai `String`. Ini lebih efisien daripada `+=` di loop yang panjang. Program di bawah menampilkan kedua cara. Baris 8 mencetak `cat tac`.",
          en: "Imagine making a bead bracelet. You start with an empty thread and add beads one at a time. In a program, the empty thread is `\"\"`.\n\nBecause a string cannot be changed, `result += ch` makes a new string holding the old content plus `ch`, then stores it in `result`. The position decides the order: `result = ch + result` puts the character in front, so the result is reversed.\n\n`StringBuilder` is text that can be changed. `append` adds at the back and `toString` gives the result as a `String`. This is more efficient than `+=` in a long loop. The program below shows both ways. Line 8 prints `cat tac`.",
        },
        code: `void main() {
    StringBuilder same = new StringBuilder();
    String back = "";
    for (char ch : "cat".toCharArray()) {
        same.append(ch);
        back = ch + back;
    }
    IO.println(same.toString() + " " + back);
}`,
      },
      {
        title: { id: "split dan join", en: "split and join" },
        body: {
          id: "`split` memotong string menjadi array `String[]`. `String.join` menggabungkan array atau list berisi string menjadi satu string. Pemisahnya adalah argumen pertama, misalnya `String.join(\", \", parts)`.\n\n`text.split(\" \")` memberi daftar kata. `text.toCharArray()` memberi array karakter. Pada `join`, pemisah hanya muncul di antara bagian, tidak di awal atau akhir.\n\nDi program ini, setiap kata diubah dengan `toUpperCase`, lalu disimpan kembali ke index yang sama sebelum digabung.",
          en: "`split` cuts a string into a `String[]` array. `String.join` glues an array or list of strings into one string. The separator is the first argument, for example `String.join(\", \", parts)`.\n\n`text.split(\" \")` gives the words. `text.toCharArray()` gives an array of characters. With `join`, the separator appears only between parts, never at the start or end.\n\nIn this program, every word is changed with `toUpperCase` and stored back at the same index before joining.",
        },
        code: `void main() {
    String[] parts = "one two three".split(" ");
    for (int i = 0; i < parts.length; i++) {
        parts[i] = parts[i].toUpperCase();
    }
    IO.println(String.join(", ", parts));
}`,
      },
      {
        title: { id: "Membalik dan mengecek palindrome", en: "Reversing and checking palindromes" },
        body: {
          id: "Palindrome adalah teks yang sama dibaca dari dua arah, seperti `level`. Salah satu cara mengeceknya: balik teksnya dengan `new StringBuilder(word).reverse().toString()`, lalu bandingkan dengan aslinya.\n\nBandingkan isi string dengan `equals`. `==` memeriksa apakah keduanya object yang sama, sehingga bisa `false` walau isinya sama.\n\nHuruf besar berbeda dari huruf kecil, jadi `Level` perlu diubah dulu dengan `toLowerCase`. Di program bawah, baris 4 mencetak `false`, lalu baris 7 mencetak `true`.",
          en: "A palindrome is a text that reads the same in both directions, like `level`. One way to check: reverse it with `new StringBuilder(word).reverse().toString()` and compare it with the original.\n\nCompare the contents of strings with `equals`. `==` checks whether both are the same object, so it can be `false` although the contents match.\n\nUppercase differs from lowercase, so `Level` needs `toLowerCase` first. In the program below, line 4 prints `false`, and line 7 prints `true`.",
        },
        code: `void main() {
    String word = "Level";
    String back = new StringBuilder(word).reverse().toString();
    IO.println(back.equals(word));
    String low = word.toLowerCase();
    String lowBack = new StringBuilder(low).reverse().toString();
    IO.println(lowBack.equals(low));
}`,
      },
      {
        title: { id: "Membandingkan urutan string", en: "Comparing string order" },
        body: {
          id: "`<` dan `>` tidak bisa dipakai pada string. Pakai `a.compareTo(b)`: hasilnya negatif jika `a` lebih dulu, 0 jika sama, dan positif jika `a` sesudah `b`.\n\nPerbandingan berjalan dari kiri memakai kode karakter, dan selesai pada karakter pertama yang berbeda. Kalau satu string habis lebih dulu, yang lebih pendek dianggap lebih kecil.\n\nAkibatnya, `\"10\"` datang sebelum `\"9\"`, karena `1` lebih kecil dari `9`. Ubah dengan `Integer.parseInt` jika kamu ingin nilai angkanya. Huruf besar Latin punya kode lebih kecil dari huruf kecil.",
          en: "`<` and `>` cannot be used on strings. Use `a.compareTo(b)`: the result is negative when `a` comes first, 0 when they are equal, and positive when `a` comes after `b`.\n\nThe comparison runs from the left using character codes and ends at the first character that differs. If one string runs out first, the shorter one counts as smaller.\n\nSo `\"10\"` comes before `\"9\"`, because `1` is smaller than `9`. Convert with `Integer.parseInt` if you want the numeric values. Latin uppercase letters have smaller codes than lowercase ones.",
        },
        code: `void main() {
    IO.println("10".compareTo("9") < 0);
    IO.println(Integer.parseInt("10") < Integer.parseInt("9"));
    IO.println("Zoo".compareTo("ant") < 0);
    IO.println("car".compareTo("cart") < 0);
}`,
      },
      {
        title: { id: "Ringkasan", en: "Summary" },
        body: {
          id: "Perhatikan sisi mana karakter baru ditempel.\n\nCek pemisah pada `split` dan `join`. `String.join(\"\", parts)` menyambung tanpa jarak, sedangkan `String.join(\" \", parts)` memberi spasi.\n\nPakai `equals` untuk kesamaan isi dan `compareTo` untuk urutan. Samakan huruf besar kecilnya kalau perbedaan itu tidak penting.",
          en: "Watch which side a new character is attached to.\n\nCheck the separator in `split` and `join`. `String.join(\"\", parts)` joins without a gap, while `String.join(\" \", parts)` puts spaces in between.\n\nUse `equals` for equal contents and `compareTo` for order. Make the letter case the same when that difference does not matter.",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "java-string-2-build-reverse",
      prompt: fill,
      explanation: {
        id: "Setiap karakter baru diletakkan di depan `result`, bukan di belakang. Jadi urutannya terbalik: m, lalu am, lalu pam.",
        en: "Each new character goes in front of `result`, not behind it. So the order is reversed: m, then am, then pam.",
      },
      task: {
        type: "trace",
        code: `void main() {
    String word = "map";
    String result = "";
    for (char ch : word.toCharArray()) {
        result = ch + result;
    }
}`,
        checkpoints: [
          { line: 5, visit: 1, variables: ["result"] },
          { line: 5, visit: 2, variables: ["result"] },
          { line: 5, visit: 3, variables: ["result"] },
        ],
      },
    },
    {
      ...base,
      id: "java-string-2-split-join",
      prompt: predict,
      explanation: {
        id: "`split(\"-\")` memotong di setiap tanda hubung dan menghasilkan tiga bagian. `join` hanya menaruh pemisah di antara bagian, tidak di ujung. String `date` sendiri tidak berubah.",
        en: "`split(\"-\")` cuts at every hyphen and gives three parts. `join` puts the separator only between parts, not at the ends. The string `date` itself does not change.",
      },
      task: {
        type: "output",
        code: `void main() {
    String date = "2027-01-15";
    String[] parts = date.split("-");
    IO.println(parts.length);
    IO.println(String.join("/", parts));
    IO.println(String.join("", parts));
    IO.println(date);
}`,
      },
    },
    {
      ...base,
      id: "java-string-2-order",
      prompt: { id: "Apa hasil tiap perbandingan?", en: "What is the result of each comparison?" },
      code: `void main() {
    IO.println("20".compareTo("9") < 0);
    IO.println("mango".compareTo("Zebra") < 0);
}`,
      choices: [
        {
          prompt: { id: "Baris 2", en: "Line 2" },
          options: [
            { id: "false", en: "false" },
            { id: "true", en: "true" },
            { id: "Error kompilasi", en: "Compile error" },
          ],
        },
        {
          prompt: { id: "Baris 3", en: "Line 3" },
          options: [
            { id: "false", en: "false" },
            { id: "true", en: "true" },
            { id: "Error kompilasi", en: "Compile error" },
          ],
        },
      ],
      explanation: {
        id: "`compareTo` membandingkan karakter demi karakter memakai kode karakter. `2` lebih kecil dari `9`, jadi `\"20\"` datang lebih dulu dan baris 2 mencetak `true`. Huruf besar Latin berada sebelum huruf kecil, sehingga `\"mango\"` datang sesudah `\"Zebra\"` dan baris 3 mencetak `false`.",
        en: "`compareTo` compares character by character using character codes. `2` is smaller than `9`, so `\"20\"` comes first and line 2 prints `true`. Latin uppercase letters come before lowercase ones, so `\"mango\"` comes after `\"Zebra\"` and line 3 prints `false`.",
      },
      task: { type: "choice", answers: [1, 0] },
    },
    {
      ...base,
      id: "java-string-2-palindrome-trace",
      prompt: fill,
      explanation: {
        id: "`left` dan `right` bergerak ke tengah. Pasangan pertama sama (m dan m). Pasangan kedua berbeda (a dan o), jadi `ok` menjadi `false` dan `break` menghentikan loop sebelum `left` dan `right` berubah lagi.",
        en: "`left` and `right` move toward the middle. The first pair matches (m and m). The second pair differs (a and o), so `ok` becomes `false` and `break` ends the loop before `left` and `right` change again.",
      },
      task: {
        type: "trace",
        code: `void main() {
    String word = "madom";
    int left = 0;
    int right = word.length() - 1;
    boolean ok = true;
    while (left < right) {
        if (word.charAt(left) != word.charAt(right)) {
            ok = false;
            break;
        }
        left++;
        right--;
    }
    IO.println(ok);
}`,
        checkpoints: [
          { line: 12, visit: 1, variables: ["left", "right", "ok"] },
          { line: 8, visit: 1, variables: ["left", "right", "ok"] },
          { line: 14, visit: 1, variables: ["left", "right", "ok"] },
        ],
      },
    },
    {
      ...base,
      id: "java-string-2-reverse-words",
      prompt: {
        id: "`trim` membuang spasi di awal dan akhir string. Tulis semua output program, satu baris per IO.println().",
        en: "`trim` removes the spaces at the start and end of a string. Write everything the program prints, one line per IO.println().",
      },
      explanation: {
        id: "Loop membaca array kata dari belakang, jadi hanya urutan kata yang terbalik. Setiap kata diikuti satu spasi, termasuk yang terakhir, lalu `trim` membuang spasi di ujung. `reverse` pada `StringBuilder` membalik semua karakter, termasuk huruf di dalam setiap kata. `text` sendiri tidak berubah.",
        en: "The loop reads the array of words from the back, so only the word order is reversed. Every word is followed by a space, the last one too, and `trim` removes the space at the end. `reverse` on a `StringBuilder` reverses every character, including the letters inside each word. `text` itself does not change.",
      },
      task: {
        type: "output",
        code: `void main() {
    String text = "you are ok";
    String[] words = text.split(" ");
    StringBuilder result = new StringBuilder();
    for (int i = words.length - 1; i >= 0; i--) {
        result.append(words[i]).append(" ");
    }
    IO.println(result.toString().trim());
    IO.println(new StringBuilder(text).reverse().toString());
    IO.println(text);
}`,
      },
    },
    {
      ...base,
      id: "java-string-2-is-palindrome",
      prompt: {
        id: "`isPalindrome(text)` harus mengembalikan `true` jika `text` sama dibaca dari depan dan belakang. Abaikan spasi dan perbedaan huruf besar dan kecil. `text` hanya berisi huruf Latin dan spasi, dan boleh kosong (hasilnya `true`). Kode ini hanya membandingkan apa adanya. Perbaiki.",
        en: "`isPalindrome(text)` must return `true` when `text` reads the same forwards and backwards. Ignore spaces and the difference between uppercase and lowercase. `text` holds only Latin letters and spaces, and may be empty (the result is `true`). This code compares it as it is. Fix it.",
      },
      starter: `boolean isPalindrome(String text) {
    String back = new StringBuilder(text).reverse().toString();
    return back.equals(text);
}`,
      solution: `boolean isPalindrome(String text) {
    String clean = text.toLowerCase().replace(" ", "");
    String back = new StringBuilder(clean).reverse().toString();
    return back.equals(clean);
}`,
      explanation: {
        id: "Bersihkan dulu string-nya: ubah ke huruf kecil dengan `toLowerCase` dan buang spasi dengan `replace`. Baru bandingkan dengan versi terbaliknya memakai `equals`. Lupa memakai versi bersih di salah satu sisi adalah kesalahan yang sering terjadi.",
        en: "Clean the string first: make it lowercase with `toLowerCase` and remove spaces with `replace`. Then compare it with its reverse using `equals`. Forgetting to use the clean version on one side is a common mistake.",
      },
      task: {
        type: "code",
        tests: [
          { call: `isPalindrome("Level")`, expected: "true" },
          { call: `isPalindrome("hello")`, expected: "false" },
          { call: `isPalindrome("nurses run")`, expected: "true", hidden: true },
          { call: `isPalindrome("")`, expected: "true", hidden: true },
          { call: `isPalindrome("ab ca")`, expected: "false", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-string-2-both-sides",
      prompt: fill,
      ...varying(
        [1, 0, 2, 2],
        (int) => [int(0, 2), int(0, 2), int(0, 2), int(0, 2)],
        ([w, x, y, z]) => {
          const [a, b, c, d] = ["abc"[w], "def"[x], "mno"[y], "rst"[z]];
          return {
            explanation: {
              id: `Saat \`i\` genap karakter ditempel di belakang, saat \`i\` ganjil di depan. Jadi \`result\` berubah menjadi ${a}, lalu ${b}${a}, lalu ${b}${a}${c}, lalu ${d}${b}${a}${c}.`,
              en: `When \`i\` is even the character goes to the back, when \`i\` is odd to the front. So \`result\` becomes ${a}, then ${b}${a}, then ${b}${a}${c}, then ${d}${b}${a}${c}.`,
            },
            task: {
              type: "trace",
              code: `void main() {
    String word = "${a}${b}${c}${d}";
    String result = "";
    for (int i = 0; i < word.length(); i++) {
        if (i % 2 == 0) {
            result = result + word.charAt(i);
        } else {
            result = word.charAt(i) + result;
        }
    }
    IO.println(result);
}`,
              checkpoints: [
                { line: 6, visit: 1, variables: ["result"] },
                { line: 8, visit: 1, variables: ["result"] },
                { line: 6, visit: 2, variables: ["result"] },
                { line: 8, visit: 2, variables: ["result"] },
              ],
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-string-2-trailing-comma",
      prompt: predict,
      ...varying(
        [2, 0, 1],
        (int) => [int(0, 2), int(0, 2), int(0, 2)],
        ([x, y, z]) => {
          const [a, b, c] = [["red", "tan", "sky"][x], ["tea", "jam", "oil"][y], ["cup", "pan", "box"][z]];
          return {
            explanation: {
              id: `Setiap putaran menambah kata dan satu koma, jadi ada koma sisa di ujung. \`substring(0, line.length() - 1)\` membuang satu karakter terakhir itu. \`String.join\` hanya menaruh pemisah di antara bagian, sehingga tidak ada " + " di awal atau akhir.`,
              en: `Each round adds a word and a comma, so one comma is left at the end. \`substring(0, line.length() - 1)\` drops that last character. \`String.join\` puts the separator only between parts, so there is no " + " at the start or end.`,
            },
            task: {
              type: "output",
              code: `void main() {
    String[] words = {"${a}", "${b}", "${c}"};
    String line = "";
    for (String word : words) {
        line += word + ",";
    }
    IO.println(line);
    IO.println(line.substring(0, line.length() - 1));
    IO.println(String.join(" + ", words));
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-string-2-empty-parts",
      prompt: predict,
      ...varying(
        [2, 2],
        (int) => [int(0, 5), int(0, 5)],
        ([x, y]) => {
          const a = ["ab", "cd", "ef", "gh", "ij", "kl"][x];
          const b = ["mn", "op", "qr", "st", "uv", "wx"][y];
          return {
            explanation: {
              id: `\`split(",")\` memotong di setiap koma. Koma di awal dan dua koma berurutan menghasilkan string kosong. Tetapi \`split\` di Java membuang string kosong di ujung akhir. Jadi ada 4 bagian: kosong, ${a}, kosong, ${b}.`,
              en: `\`split(",")\` cuts at every comma. A comma at the start and two commas in a row give empty strings. But \`split\` in Java drops the empty strings at the very end. So there are 4 parts: empty, ${a}, empty, ${b}.`,
            },
            task: {
              type: "output",
              code: `void main() {
    String text = ",${a},,${b},";
    String[] parts = text.split(",");
    IO.println(parts.length);
    IO.println(String.join("|", parts));
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-string-2-largest-text",
      prompt: fill,
      ...varying(
        [7, 42, 5],
        (int) => [int(6, 9), int(10, 59), int(2, 5)],
        ([a, b, c]) => ({
          explanation: {
            id: `\`values\` berisi string, jadi \`compareTo\` membandingkan karakter, bukan nilai angka. \`"${a}"\` datang sesudah \`"${b}"\` karena ${a} lebih besar dari ${String(b)[0]}. \`"${c}"\` datang sebelum \`"${a}"\`. Sebagai angka, ${b} tetap lebih besar, sehingga baris terakhir mencetak \`true\`.`,
            en: `\`values\` holds strings, so \`compareTo\` compares characters, not numbers. \`"${a}"\` comes after \`"${b}"\` because ${a} is greater than ${String(b)[0]}. \`"${c}"\` comes before \`"${a}"\`. As numbers, ${b} is still larger, so the last line prints \`true\`.`,
          },
          task: {
            type: "trace",
            code: `void main() {
    String[] values = {"${b}", "${a}", "${c}"};
    String best = values[0];
    for (int i = 1; i < values.length; i++) {
        if (values[i].compareTo(best) > 0) best = values[i];
    }
    IO.println(best);
    IO.println(Integer.parseInt(values[0]) > Integer.parseInt(best));
}`,
            checkpoints: [
              { line: 5, visit: 1, variables: ["i", "best"] },
              { line: 5, visit: 2, variables: ["i", "best"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-string-2-prefix-order",
      prompt: {
        id: "Apakah hasil `compareTo` tiap baris negatif atau positif?",
        en: "Is the result of `compareTo` on each line negative or positive?",
      },
      code: `void main() {
    IO.println("sun".compareTo("sunday"));
    IO.println("b".compareTo("apple"));
}`,
      choices: [
        {
          prompt: { id: "Baris 2", en: "Line 2" },
          options: [
            { id: "Positif", en: "Positive" },
            { id: "Negatif", en: "Negative" },
            { id: "0", en: "0" },
          ],
        },
        {
          prompt: { id: "Baris 3", en: "Line 3" },
          options: [
            { id: "Negatif", en: "Negative" },
            { id: "Positif", en: "Positive" },
            { id: "0", en: "0" },
          ],
        },
      ],
      explanation: {
        id: "`\"sun\"` habis lebih dulu dan semua karakternya sama dengan awal `\"sunday\"`, jadi ia datang lebih dulu dan hasilnya negatif. Pada baris 3 karakter pertama sudah berbeda: b sesudah a, jadi positif walau `\"b\"` lebih pendek.",
        en: "`\"sun\"` runs out first and all its characters match the start of `\"sunday\"`, so it comes first and the result is negative. On line 3 the first characters already differ: b comes after a, so it is positive although `\"b\"` is shorter.",
      },
      task: { type: "choice", answers: [1, 1] },
    },
    {
      ...base,
      id: "java-string-2-equals",
      prompt: { id: "Apa yang dicetak baris 4 dan baris 5 program ini?", en: "What do line 4 and line 5 of this program print?" },
      code: `void main() {
    String typed = new StringBuilder("ab").append("c").toString();
    String saved = "abc";
    IO.println(typed == saved);
    IO.println(typed.equals(saved));
}`,
      choices: [
        {
          prompt: { id: "Baris 4", en: "Line 4" },
          options: [
            { id: "true", en: "true" },
            { id: "false", en: "false" },
          ],
        },
        {
          prompt: { id: "Baris 5", en: "Line 5" },
          options: [
            { id: "true", en: "true" },
            { id: "false", en: "false" },
          ],
        },
      ],
      explanation: {
        id: "`toString` membuat object string baru saat program berjalan. `==` memeriksa apakah keduanya object yang sama, jadi `false`. `equals` membandingkan isinya, jadi `true`.",
        en: "`toString` makes a new string object while the program runs. `==` checks whether both are the same object, so `false`. `equals` compares the contents, so `true`.",
      },
      task: { type: "choice", answers: [1, 0] },
    },
    {
      ...base,
      id: "java-string-2-capitalize",
      prompt: predict,
      ...varying(
        [2, 2],
        (int) => [int(0, 5), int(0, 4)],
        ([x, y]) => {
          const first = ["ana", "budi", "citra", "dewi", "eka", "fajar"][x];
          const last = ["putri", "wijaya", "lestari", "halim", "santoso"][y];
          return {
            explanation: {
              id: `Di setiap kata, \`substring(0, 1)\` dijadikan huruf besar lalu disambung dengan \`substring(1)\`. Hasilnya disimpan kembali ke array, jadi baris terakhir output memakai huruf besar: ${first[0].toUpperCase()}${last[0].toUpperCase()}. \`name\` tidak berubah.`,
              en: `In each word, \`substring(0, 1)\` is made uppercase and joined with \`substring(1)\`. The result is stored back in the array, so the last output line uses the capitals: ${first[0].toUpperCase()}${last[0].toUpperCase()}. \`name\` does not change.`,
            },
            task: {
              type: "output",
              code: `void main() {
    String name = "${first} ${last}";
    String[] parts = name.split(" ");
    for (int i = 0; i < parts.length; i++) {
        parts[i] = parts[i].substring(0, 1).toUpperCase() + parts[i].substring(1);
    }
    IO.println(String.join(" ", parts));
    IO.println(name);
    IO.println(parts[0].substring(0, 1) + parts[1].substring(0, 1));
}`,
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-string-2-compress",
      prompt: {
        id: "Tulis `compress(text)` yang mengganti setiap deretan karakter sama dengan karakternya diikuti jumlahnya. Contoh: `\"aaab\"` menjadi `\"a3b1\"`. Teks kosong menghasilkan string kosong.",
        en: "Write `compress(text)`, which replaces every run of equal characters with the character followed by the run length. Example: `\"aaab\"` becomes `\"a3b1\"`. An empty text gives an empty string.",
      },
      starter: `String compress(String text) {
    return text;
}`,
      solution: `String compress(String text) {
    StringBuilder result = new StringBuilder();
    int count = 0;
    for (int i = 0; i < text.length(); i++) {
        count++;
        if (i == text.length() - 1 || text.charAt(i) != text.charAt(i + 1)) {
            result.append(text.charAt(i)).append(count);
            count = 0;
        }
    }
    return result.toString();
}`,
      explanation: {
        id: "Hitung panjang deretan, dan saat karakter berikutnya berbeda atau teks habis, tempel karakter serta jumlahnya lalu mulai dari 0 lagi. Kesalahan umum adalah lupa menulis deretan terakhir.",
        en: "Count the length of the run, and when the next character differs or the text ends, append the character and the count, then start from 0 again. The common mistake is to forget the last run.",
      },
      task: {
        type: "code",
        tests: [
          { call: `compress("aaab")`, expected: `"a3b1"` },
          { call: `compress("abc")`, expected: `"a1b1c1"` },
          { call: `compress("")`, expected: `""`, hidden: true },
          { call: `compress("aabaa")`, expected: `"a2b1a2"`, hidden: true },
          { call: `compress("zzzzzzzzzzzz")`, expected: `"z12"`, hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-string-2-each-word",
      prompt: {
        id: "`reverseEachWord(text)` harus membalik huruf di setiap kata, tetapi urutan katanya tetap. Kata dipisahkan satu spasi. Contoh: `\"ab cd\"` menjadi `\"ba dc\"`. Teks kosong menghasilkan string kosong. Kode ini salah. Perbaiki.",
        en: "`reverseEachWord(text)` must reverse the letters of every word but keep the order of the words. Words are separated by one space. Example: `\"ab cd\"` becomes `\"ba dc\"`. An empty text gives an empty string. This code is wrong. Fix it.",
      },
      starter: `String reverseEachWord(String text) {
    return new StringBuilder(text).reverse().toString();
}`,
      solution: `String reverseEachWord(String text) {
    String[] words = text.split(" ");
    for (int i = 0; i < words.length; i++) {
        words[i] = new StringBuilder(words[i]).reverse().toString();
    }
    return String.join(" ", words);
}`,
      explanation: {
        id: "Membalik seluruh string juga membalik urutan kata. Potong dulu per spasi, balik tiap kata sendiri, lalu gabungkan lagi dengan spasi.",
        en: "Reversing the whole string also reverses the order of the words. Cut at the spaces first, reverse each word on its own, then join them with spaces again.",
      },
      task: {
        type: "code",
        tests: [
          { call: `reverseEachWord("ab cd")`, expected: `"ba dc"` },
          { call: `reverseEachWord("hello")`, expected: `"olleh"` },
          { call: `reverseEachWord("")`, expected: `""`, hidden: true },
          { call: `reverseEachWord("go is fun")`, expected: `"og si nuf"`, hidden: true },
          { call: `reverseEachWord("A b")`, expected: `"A b"`, hidden: true },
        ],
      },
    },
  ],
};
