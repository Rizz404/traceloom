import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "set-1" };
const predict = {
  id: "Tulis semua output program, satu baris per IO.println().",
  en: "Write everything the program prints, one line per IO.println().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const set1: LevelContent = {
  lesson: {
    level: "set-1",
    sections: [
      {
        title: { id: "Set seperti daftar tamu", en: "A set is like a guest list" },
        body: {
          id: "Daftar tamu di pintu pesta hanya mencatat setiap nama sekali. Kalau orang yang sama datang lagi, daftarnya tidak bertambah. Penjaga cukup menjawab: nama ini ada atau tidak?\n\n`Set` adalah kumpulan nilai unik, dan `HashSet` adalah jenis yang paling sering dipakai. `Set<String>` berarti set berisi string. `add` menambah nilai, `contains` mengecek keanggotaan, `remove` menghapus, dan `size()` memberi banyaknya nilai.\n\n`add` mengembalikan `false` kalau nilainya sudah ada. `remove` mengembalikan `false` kalau nilainya tidak ada. Set tidak punya index, jadi tidak ada `get(0)`.",
          en: "The guest list at a party door records each name only once. If the same person arrives again, the list does not grow. The guard only answers: is this name on it or not?\n\nA `Set` is a collection of unique values, and `HashSet` is the kind used most often. `Set<String>` means a set of strings. `add` adds a value, `contains` checks membership, `remove` deletes, and `size()` gives the number of values.\n\n`add` returns `false` when the value is already there. `remove` returns `false` when the value is missing. A set has no indexes, so there is no `get(0)`.",
        },
        code: `void main() {
    Set<String> guests = new HashSet<>();
    guests.add("Ana");
    guests.add("Budi");
    IO.println(guests.add("Ana"));
    IO.println(guests.size());
    IO.println(guests.contains("Ana"));
    guests.remove("Ana");
    IO.println(guests.contains("Ana") + " " + guests.size());
}`,
      },
      {
        title: { id: "Duplikat dan urutan", en: "Duplicates and order" },
        body: {
          id: "`HashSet` tidak menjanjikan urutan. Jangan mengandalkan urutan saat meloop atau mencetaknya. `TreeSet` menjaga nilai dari kecil ke besar, dan `LinkedHashSet` menjaga urutan kemunculan pertama.\n\nSet bisa langsung diisi dari list: `new TreeSet<>(items)`. Pengulangan terbuang, dan list asli tidak berubah. `List.of(...)` membuat list yang isinya tidak bisa diubah.\n\nPada program di bawah, baris 3 mencetak `[2, 5, 9]`, baris 4 mencetak `[5, 2, 9]`, dan baris 5 membuktikan bahwa `items` masih berisi lima nilai.",
          en: "A `HashSet` does not promise any order. Do not rely on the order when you loop over it or print it. A `TreeSet` keeps values from small to large, and a `LinkedHashSet` keeps the order of first appearance.\n\nA set can be filled from a list right away: `new TreeSet<>(items)`. Repeats are dropped, and the original list does not change. `List.of(...)` creates a list whose contents cannot be changed.\n\nIn the program below, line 3 prints `[2, 5, 9]`, line 4 prints `[5, 2, 9]`, and line 5 shows that `items` still holds five values.",
        },
        code: `void main() {
    List<Integer> items = List.of(5, 2, 5, 9, 2);
    IO.println(new TreeSet<>(items));
    IO.println(new LinkedHashSet<>(items));
    IO.println(items.size());
}`,
      },
      {
        title: { id: "Mencari nilai yang sudah dilihat", en: "Finding values you have seen" },
        body: {
          id: "Untuk tahu apakah sebuah nilai ada di list, `contains` memeriksa elemen satu per satu. Makin panjang list, makin banyak pemeriksaan. `contains` pada `HashSet` menemukan nilai lewat hash, yaitu angka yang dihitung dari nilai itu, tanpa menyisir semuanya, sehingga rata-rata waktunya hampir sama walau isinya banyak.\n\nPola yang sering dipakai: selama meloop, cek dulu dengan `contains`, lalu `add`. Temuan pertama yang sudah ada adalah nilai berulang pertama. `Set<Character>` berisi karakter: `Character` adalah bentuk object dari `char`.\n\nJejaki programnya. `k` ditambah, lalu `o`, lalu `d`. Saat `o` muncul lagi, baris 5 mencetak `o` dan `break` menghentikan loop.",
          en: "To find out whether a value is in a list, `contains` checks the elements one by one. The longer the list, the more checks. `contains` on a `HashSet` finds a value by its hash, a number computed from the value, without scanning everything, so on average it takes about the same time even with many values.\n\nA common pattern: while looping, check with `contains` first, then `add`. The first value that is already there is the first repeated value. A `Set<Character>` holds characters: `Character` is the object form of `char`.\n\nTrace the program. `k` is added, then `o`, then `d`. When `o` appears again, line 5 prints `o` and `break` stops the loop.",
        },
        code: `void main() {
    Set<Character> seen = new HashSet<>();
    for (char ch : "kodok".toCharArray()) {
        if (seen.contains(ch)) {
            IO.println(ch);
            break;
        }
        seen.add(ch);
    }
}`,
      },
      {
        title: { id: "Apa yang dianggap sama", en: "What counts as the same" },
        body: {
          id: "`HashSet` mencari tempat sebuah nilai dengan `hashCode`, yaitu method yang memberi hash-nya, lalu memakai `equals` untuk menentukan apakah dua nilai sama. Class yang menulis `equals` sendiri harus menulis `hashCode` juga. Angka dan string dibandingkan dari isinya.\n\n`record` adalah cara singkat membuat class data: `record Point(int x, int y) {}`. Dua record dengan isi sama dianggap sama.\n\nClass biasa adalah cetakan untuk membuat object, misalnya `new Tag()`. Kalau class itu tidak menulis `equals` sendiri, object dibandingkan dari identitasnya: hanya object yang sama persis yang dianggap sama. Array juga begitu. Pada program di bawah, baris 9 mencetak `true`, baris 12 mencetak `true`, dan baris 13 mencetak `false` karena `new Tag()` membuat object baru.",
          en: "A `HashSet` finds the place of a value with `hashCode`, the method that gives its hash, and then uses `equals` to decide whether two values are the same. A class that writes its own `equals` must write `hashCode` too. Numbers and strings are compared by content.\n\nA `record` is a short way to write a data class: `record Point(int x, int y) {}`. Two records with the same content count as the same.\n\nA plain class is a template for making objects, for example `new Tag()`. If the class does not write its own `equals`, objects are compared by identity: only the very same object counts as the same. Arrays behave this way too. In the program below, line 9 prints `true`, line 12 prints `true`, and line 13 prints `false` because `new Tag()` creates a new object.",
        },
        code: `record Point(int x, int y) {}

class Tag {}

void main() {
    Set<Point> points = new HashSet<>();
    Set<Tag> tags = new HashSet<>();
    points.add(new Point(1, 2));
    IO.println(points.contains(new Point(1, 2)));
    Tag first = new Tag();
    tags.add(first);
    IO.println(tags.contains(first));
    IO.println(tags.contains(new Tag()));
}`,
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "java-set-1-add-delete",
      prompt: predict,
      explanation: {
        id: "`add` mengembalikan `true` kalau nilainya baru, dan `false` kalau sudah ada, jadi menambah `\"red\"` lagi tidak berpengaruh. `remove` mengembalikan `true` untuk red dan `false` untuk green yang tidak pernah ada. Sisanya hanya blue.",
        en: "`add` returns `true` when the value is new and `false` when it is already there, so adding `\"red\"` again changes nothing. `remove` returns `true` for red and `false` for green, which was never there. Only blue is left.",
      },
      task: {
        type: "output",
        code: `void main() {
    Set<String> colors = new HashSet<>();
    IO.println(colors.add("red"));
    colors.add("blue");
    IO.println(colors.add("red"));
    IO.println(colors.size());
    IO.println(colors.remove("red"));
    IO.println(colors.remove("green"));
    IO.println(colors.contains("red") + " " + colors.size());
}`,
      },
    },
    {
      ...base,
      id: "java-set-1-sorted",
      prompt: { id: "Apa output program ini?", en: "What does this program print?" },
      code: `void main() {
    Set<Integer> seen = new TreeSet<>(List.of(3, 1, 3, 2, 1));
    seen.add(3);
    IO.println(seen.size() + " " + seen);
}`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "6 [1, 1, 2, 3, 3, 3]", en: "6 [1, 1, 2, 3, 3, 3]" },
            { id: "3 [3, 1, 2]", en: "3 [3, 1, 2]" },
            { id: "3 [1, 2, 3]", en: "3 [1, 2, 3]" },
            { id: "4 [1, 2, 3, 3]", en: "4 [1, 2, 3, 3]" },
          ],
        },
      ],
      explanation: {
        id: "Set menyimpan tiap nilai sekali, jadi menambah 3 lagi tidak mengubah apa pun. `TreeSet` menjaga nilai dari kecil ke besar, bukan sesuai urutan penulisan.",
        en: "A set keeps each value once, so adding 3 again changes nothing. A `TreeSet` keeps values from small to large, not in the order they were written.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "java-set-1-first-repeat",
      prompt: fill,
      explanation: {
        id: "Sebelum menambah, loop memeriksa apakah nilainya sudah pernah dilihat. Nilai 8 muncul lagi pada putaran ketiga, jadi `repeat = 8` dan `break` berjalan. Nilai 5 yang juga berulang tidak pernah dicapai.",
        en: "Before adding, the loop checks whether the value was seen already. 8 shows up again on the third pass, so `repeat = 8` and `break` runs. The repeated 5 is never reached.",
      },
      task: {
        type: "trace",
        code: `void main() {
    int[] numbers = {8, 5, 8, 5};
    Set<Integer> seen = new HashSet<>();
    int repeat = -1;
    for (int x : numbers) {
        if (seen.contains(x)) {
            repeat = x;
            break;
        }
        seen.add(x);
    }
    int size = seen.size();
}`,
        checkpoints: [
          { line: 10, visit: 1, variables: ["x", "repeat"] },
          { line: 7, visit: 1, variables: ["x", "repeat"] },
          { line: 12, visit: 1, variables: ["repeat", "size"] },
        ],
      },
    },
    {
      ...base,
      id: "java-set-1-identity",
      prompt: {
        id: "`Box(int number)` adalah constructor: ia berjalan saat `new Box(1)` dan menyimpan angkanya di object baru, yaitu `this`. Tulis semua output program, satu baris per IO.println().",
        en: "`Box(int number)` is a constructor: it runs on `new Box(1)` and stores the number in the new object, `this`. Write everything the program prints, one line per IO.println().",
      },
      explanation: {
        id: "`Box` tidak menulis `equals`, jadi set membandingkan identitas. `a` dan `b` adalah dua object, sedangkan `c` adalah object yang sama dengan `a`. `new Box(1)` tidak ada di set. `Point` adalah record, dibandingkan dari isinya, sehingga hanya tersimpan sekali.",
        en: "`Box` writes no `equals`, so the set compares identity. `a` and `b` are two objects, while `c` is the same object as `a`. A `new Box(1)` is not in the set. `Point` is a record, compared by content, so it is stored only once.",
      },
      task: {
        type: "output",
        code: `record Point(int x, int y) {}

class Box {
    int number;

    Box(int number) {
        this.number = number;
    }
}

void main() {
    Box a = new Box(1);
    Box b = new Box(1);
    Box c = a;
    Set<Box> boxes = new HashSet<>();
    boxes.add(a);
    boxes.add(b);
    boxes.add(c);
    IO.println(boxes.size());
    IO.println(boxes.contains(c));
    IO.println(boxes.contains(new Box(1)));
    Set<Point> points = new HashSet<>();
    points.add(new Point(1, 2));
    points.add(new Point(1, 2));
    IO.println(points.size());
}`,
      },
    },
    {
      ...base,
      id: "java-set-1-has-cost",
      prompt: {
        id: "Hitung hanya pemanggilan `IO.println()` saat `work(n)` dipanggil sekali. Berapa jumlahnya untuk n = 6, apa rumusnya, dan bagaimana pertumbuhannya?",
        en: "Count only the `IO.println()` calls when `work(n)` is called once. How many are there for n = 6, what is the formula, and how does it grow?",
      },
      explanation: {
        id: "Loop pertama mencetak sekali per putaran, walaupun set hanya pernah berisi 0, 1, dan 2. Loop kedua berjalan `n` kali dan mencetak sekali per putaran, apa pun hasil `contains`. Totalnya 2n, linear.",
        en: "The first loop prints once per pass, although the set only ever holds 0, 1 and 2. The second loop runs `n` times and prints once per pass, whatever `contains` returns. The total is 2n, linear.",
      },
      task: {
        type: "complexity",
        code: `void work(int n) {
    Set<Integer> seen = new HashSet<>();
    for (int i = 0; i < n; i++) {
        seen.add(i % 3);
        IO.println("add " + i);
    }
    for (int i = 0; i < n; i++) {
        IO.println(seen.contains(i));
    }
}`,
        call: "work(n)",
        n: 6,
        formula: "2n",
        growth: "linear",
      },
    },
    {
      ...base,
      id: "java-set-1-unique",
      prompt: {
        id: "`unique(xs)` harus mengembalikan list baru berisi nilai `xs` tanpa duplikat, sesuai urutan kemunculan pertama. `xs` boleh kosong dan tidak boleh diubah.",
        en: "`unique(xs)` must return a new list with the values of `xs` without duplicates, in the order of first appearance. `xs` may be empty and must not be changed.",
      },
      starter: `List<Integer> unique(List<Integer> xs) {
    return xs;
}`,
      solution: `List<Integer> unique(List<Integer> xs) {
    Set<Integer> seen = new HashSet<>();
    List<Integer> result = new ArrayList<>();
    for (int x : xs) {
        if (seen.add(x)) result.add(x);
    }
    return result;
}`,
      explanation: {
        id: "`seen.add(x)` mengembalikan `true` hanya untuk nilai baru, dan list `result` menjaga urutannya. `new ArrayList<>(new HashSet<>(xs))` memang membuang duplikat, tetapi urutan kemunculan pertama tidak dijamin.",
        en: "`seen.add(x)` returns `true` only for a new value, and the list `result` keeps the order. `new ArrayList<>(new HashSet<>(xs))` does remove duplicates, but the order of first appearance is not guaranteed.",
      },
      task: {
        type: "code",
        tests: [
          { call: "unique(List.of(2, 1, 2, 3, 1))", expected: "List.of(2, 1, 3)" },
          { call: "unique(List.of(5, 5, 5))", expected: "List.of(5)" },
          { call: "unique(List.of())", expected: "List.of()", hidden: true },
          { call: "unique(List.of(0, -1, 0))", expected: "List.of(0, -1)", hidden: true },
          { call: "unique(List.of(9, 4, 7, 4, 9))", expected: "List.of(9, 4, 7)", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-set-1-copy",
      prompt: predict,
      ...varying(
        [8, 16, 21, 34],
        (int) => [int(1, 9), int(11, 19), int(21, 29), int(31, 39)],
        ([a, b, c, d]) => ({
          explanation: {
            id: `\`new HashSet<>(items)\` menyalin nilai yang ada saat itu, yaitu ${a} dan ${b}. Menambah ${c} ke list sesudahnya tidak masuk ke set. \`new ArrayList<>(set)\` juga list baru, jadi \`add\` ke sana tidak mengubah set.`,
            en: `\`new HashSet<>(items)\` copies the values that exist at that moment, ${a} and ${b}. Adding ${c} to the list afterwards does not reach the set. \`new ArrayList<>(set)\` is a new list too, so \`add\` on it does not change the set.`,
          },
          task: {
            type: "output",
            code: `void main() {
    List<Integer> items = new ArrayList<>(List.of(${a}, ${b}, ${a}));
    Set<Integer> set = new HashSet<>(items);
    items.add(${c});
    IO.println(items.size() + " " + set.size());
    IO.println(set.contains(${c}));
    List<Integer> list = new ArrayList<>(set);
    list.add(${d});
    IO.println(list.size() + " " + set.size());
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-set-1-guest-check",
      prompt: predict,
      ...varying(
        [2, 18, 23, 39],
        (int) => [int(1, 9), int(11, 19), int(21, 29), int(31, 39)],
        ([a, b, c, d]) => ({
          explanation: {
            id: `Loop berjalan atas \`arrivals\`, bukan atas set. Jadi ${b} dicetak dua kali karena muncul dua kali di \`arrivals\`, dan ${d} dilewati karena tidak diundang. \`contains\` tidak mengubah set, jadi \`size()\` tetap 3.`,
            en: `The loop runs over \`arrivals\`, not over the set. So ${b} is printed twice because it appears twice in \`arrivals\`, and ${d} is skipped because it was not invited. \`contains\` does not change the set, so \`size()\` stays 3.`,
          },
          task: {
            type: "output",
            code: `void main() {
    Set<Integer> invited = new HashSet<>(List.of(${a}, ${b}, ${c}));
    int[] arrivals = {${b}, ${d}, ${b}, ${a}};
    for (int guest : arrivals) {
        if (invited.contains(guest)) IO.println(guest);
    }
    IO.println(invited.size());
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-set-1-toggle",
      prompt: predict,
      ...varying(
        [4, 19, 22],
        (int) => [int(1, 9), int(11, 19), int(21, 29)],
        ([a, b, c]) => ({
          explanation: {
            id: `\`remove\` mengembalikan \`false\` kalau nilainya tidak ada, dan saat itulah nilai ditambah. Jadi \`size()\` naik turun: 1, 2, 1, 2, 1, 2. ${a} muncul tiga kali sehingga akhirnya ada. ${b} muncul dua kali sehingga akhirnya tidak ada.`,
            en: `\`remove\` returns \`false\` when the value is missing, and that is when it is added. So \`size()\` goes up and down: 1, 2, 1, 2, 1, 2. ${a} appears three times, so it ends up inside. ${b} appears twice, so it ends up gone.`,
          },
          task: {
            type: "output",
            code: `void main() {
    Set<Integer> lit = new HashSet<>();
    int[] rooms = {${a}, ${b}, ${a}, ${c}, ${b}, ${a}};
    for (int room : rooms) {
        if (!lit.remove(room)) lit.add(room);
        IO.println(lit.size());
    }
    IO.println(lit.contains(${a}) + " " + lit.contains(${b}));
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-set-1-move-to-end",
      prompt: { id: "Apa output program ini?", en: "What does this program print?" },
      code: `void main() {
    Set<String> tags = new LinkedHashSet<>(List.of("a", "b", "c"));
    tags.add("a");
    tags.remove("b");
    tags.add("b");
    IO.println(tags);
}`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "[a, b, c]", en: "[a, b, c]" },
            { id: "[c, b, a]", en: "[c, b, a]" },
            { id: "[a, c, b]", en: "[a, c, b]" },
            { id: "[a, c, a, b]", en: "[a, c, a, b]" },
          ],
        },
      ],
      explanation: {
        id: "`LinkedHashSet` menjaga urutan masuk. Menambah `\"a\"` yang sudah ada tidak memindahkannya. `\"b\"` dihapus, lalu ditambah lagi sebagai nilai baru, sehingga pindah ke akhir.",
        en: "A `LinkedHashSet` keeps the order of insertion. Adding `\"a\"`, which is already there, does not move it. `\"b\"` is removed and then added again as a new value, so it moves to the end.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "java-set-1-count-repeats",
      prompt: fill,
      ...varying(
        [9, 12, 25],
        (int) => [int(1, 9), int(11, 19), int(21, 29)],
        ([a, b, c]) => ({
          explanation: {
            id: `Setiap nilai yang sudah ada menambah \`repeats\`, tanpa berhenti. Itu terjadi untuk ${a} (dua kali) dan ${b} (sekali), jadi \`repeats\` = 3. Set hanya berisi ${a}, ${b}, dan ${c}, jadi \`unique\` = 3.`,
            en: `Every value that is already there raises \`repeats\`, without stopping. That happens for ${a} (twice) and ${b} (once), so \`repeats\` = 3. The set only holds ${a}, ${b} and ${c}, so \`unique\` = 3.`,
          },
          task: {
            type: "trace",
            code: `void main() {
    int[] nums = {${a}, ${b}, ${a}, ${c}, ${a}, ${b}};
    Set<Integer> seen = new HashSet<>();
    int repeats = 0;
    for (int x : nums) {
        if (seen.contains(x)) {
            repeats++;
        } else {
            seen.add(x);
        }
    }
    int unique = seen.size();
}`,
            checkpoints: [
              { line: 7, visit: 2, variables: ["x", "repeats"] },
              { line: 12, visit: 1, variables: ["repeats", "unique"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-set-1-mutated-object",
      prompt: {
        id: "`User(String name)` adalah constructor yang menyimpan nama di object baru. Apa output program ini?",
        en: "`User(String name)` is a constructor that stores the name in the new object. What does this program print?",
      },
      code: `class User {
    String name;

    User(String name) {
        this.name = name;
    }
}

void main() {
    User user = new User("Ana");
    Set<User> online = new HashSet<>();
    online.add(user);
    user.name = "Budi";
    online.add(user);
    IO.println(online.contains(user) + " " + online.size());
}`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "true 1", en: "true 1" },
            { id: "true 2", en: "true 2" },
            { id: "false 1", en: "false 1" },
            { id: "false 2", en: "false 2" },
          ],
        },
      ],
      explanation: {
        id: "`User` tidak menulis `equals` sendiri, jadi set melihat identitas object. Mengubah `name` tidak membuat object baru, jadi `user` tetap ditemukan dan `add` tidak menambah apa pun.",
        en: "`User` writes no `equals` of its own, so the set looks at object identity. Changing `name` does not create a new object, so `user` is still found and `add` adds nothing.",
      },
      task: { type: "choice", answers: [0] },
    },
    {
      ...base,
      id: "java-set-1-fix-duplicate",
      prompt: {
        id: "Perbaiki `hasDuplicate(xs)`. Method ini harus mengembalikan `true` hanya kalau ada nilai yang muncul lebih dari sekali. Untuk list kosong, kembalikan `false`.",
        en: "Fix `hasDuplicate(xs)`. It must return `true` only when some value appears more than once. For an empty list, return `false`.",
      },
      starter: `boolean hasDuplicate(List<Integer> xs) {
    Set<Integer> seen = new HashSet<>();
    for (int x : xs) {
        seen.add(x);
        if (seen.contains(x)) return true;
    }
    return false;
}`,
      solution: `boolean hasDuplicate(List<Integer> xs) {
    Set<Integer> seen = new HashSet<>();
    for (int x : xs) {
        if (seen.contains(x)) return true;
        seen.add(x);
    }
    return false;
}`,
      explanation: {
        id: "Kalau nilai ditambah dulu, `contains` pasti `true`, bahkan pada kemunculan pertama. Periksa dulu, baru tambah. `if (!seen.add(x)) return true;` juga benar.",
        en: "When the value is added first, `contains` is always `true`, even on its first appearance. Check first, then add. `if (!seen.add(x)) return true;` is also correct.",
      },
      task: {
        type: "code",
        tests: [
          { call: "hasDuplicate(List.of(1, 2, 1))", expected: "true" },
          { call: "hasDuplicate(List.of(1, 2, 3))", expected: "false" },
          { call: "hasDuplicate(List.of())", expected: "false", hidden: true },
          { call: "hasDuplicate(List.of(4, 5, 6, 6))", expected: "true", hidden: true },
          { call: "hasDuplicate(List.of(0))", expected: "false", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-set-1-jumps",
      prompt: fill,
      ...varying(
        [3, 1, 0],
        (int) => [int(0, 3), int(0, 2), int(0, 1)],
        (picks) => {
          const free = [1, 2, 3, 4];
          const [p, q, r] = picks.map((i) => free.splice(i, 1)[0]);
          const jumps = [0, 0, 0, 0, 0];
          jumps[0] = p;
          jumps[p] = q;
          jumps[q] = r;
          jumps[r] = p;
          return {
            explanation: {
              id: `Program melompat 0, ${p}, ${q}, ${r}, lalu kembali ke ${p}. ${p} sudah ada di \`visited\`, jadi loop berhenti dengan \`i\` = ${p}. Ada 4 posisi yang dikunjungi. Posisi ${free[0]} tidak pernah dicapai. Tanpa set, loop ini tidak akan berhenti.`,
              en: `The program jumps 0, ${p}, ${q}, ${r}, then back to ${p}. ${p} is already in \`visited\`, so the loop stops with \`i\` = ${p}. 4 positions were visited. Position ${free[0]} is never reached. Without the set this loop would not end.`,
            },
            task: {
              type: "trace",
              code: `void main() {
    int[] jumps = {${jumps.join(", ")}};
    Set<Integer> visited = new HashSet<>();
    int i = 0;
    while (!visited.contains(i)) {
        visited.add(i);
        i = jumps[i];
    }
    int count = visited.size();
}`,
              checkpoints: [
                { line: 7, visit: 2, variables: ["i"] },
                { line: 7, visit: 4, variables: ["i"] },
                { line: 9, visit: 1, variables: ["count"] },
              ],
            },
          };
        },
      ),
    },
    {
      ...base,
      id: "java-set-1-missing",
      prompt: {
        id: "Tulis `missing(n, xs)`. Kembalikan list berisi angka dari 1 sampai `n` yang tidak ada di `xs`, dari kecil ke besar. `xs` boleh berisi duplikat dan angka di luar 1 sampai `n`. Kalau `n` adalah 0, kembalikan list kosong.",
        en: "Write `missing(n, xs)`. Return a list of the numbers from 1 to `n` that are not in `xs`, from small to large. `xs` may hold duplicates and numbers outside 1 to `n`. When `n` is 0, return an empty list.",
      },
      starter: `List<Integer> missing(int n, List<Integer> xs) {
    return new ArrayList<>();
}`,
      solution: `List<Integer> missing(int n, List<Integer> xs) {
    Set<Integer> present = new HashSet<>(xs);
    List<Integer> result = new ArrayList<>();
    for (int value = 1; value <= n; value++) {
        if (!present.contains(value)) result.add(value);
    }
    return result;
}`,
      explanation: {
        id: "Masukkan `xs` ke set sekali, lalu periksa setiap angka 1 sampai `n` dengan `contains`. Meloop `xs` saja tidak cukup, karena angka yang hilang tidak ada di `xs`.",
        en: "Put `xs` into a set once, then check every number from 1 to `n` with `contains`. Looping over `xs` alone is not enough, because the missing numbers are not in `xs`.",
      },
      task: {
        type: "code",
        tests: [
          { call: "missing(5, List.of(2, 4))", expected: "List.of(1, 3, 5)" },
          { call: "missing(3, List.of(3, 1, 2))", expected: "List.of()" },
          { call: "missing(0, List.of(1))", expected: "List.of()", hidden: true },
          { call: "missing(4, List.of())", expected: "List.of(1, 2, 3, 4)", hidden: true },
          { call: "missing(3, List.of(2, 2, 9, -1))", expected: "List.of(1, 3)", hidden: true },
        ],
      },
    },
  ],
};
