import type { LevelContent } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "hash-map-2" };
const predict = {
  id: "Tulis semua output program, satu baris per IO.println().",
  en: "Write everything the program prints, one line per IO.println().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const hashMap2: LevelContent = {
  lesson: {
    level: "hash-map-2",
    sections: [
      {
        title: { id: "Turus di kertas", en: "Tally marks on paper" },
        body: {
          id: "Saat menghitung suara ketua kelas, kamu menulis setiap nama sekali, lalu menambah satu garis tiap kali nama itu disebut. Di program, nama adalah key dan jumlah garis adalah value.\n\nPolanya satu baris: `counts.put(x, counts.getOrDefault(x, 0) + 1)`. `getOrDefault` mengambil jumlah lama, atau `0` kalau key belum ada. `counts.merge(x, 1, Integer::sum)` melakukan hal yang sama: simpan 1 kalau key baru, atau jumlahkan dengan value lama. `Integer::sum` menunjuk method yang menjumlahkan dua angka.\n\n`LinkedHashMap` menjaga urutan key dimasukkan, dan `entrySet()` memberi pasangannya satu per satu. Pada contoh, `ani` mendapat 3 dan `budi` 1.",
          en: "When you count votes for a class president, you write each name once and add a mark every time the name is called. In a program, the name is the key and the number of marks is the value.\n\nThe pattern is one line: `counts.put(x, counts.getOrDefault(x, 0) + 1)`. `getOrDefault` reads the old count, or `0` when the key is missing. `counts.merge(x, 1, Integer::sum)` does the same: store 1 for a new key, or add it to the old value. `Integer::sum` refers to the method that adds two numbers.\n\nA `LinkedHashMap` keeps the order in which keys were inserted, and `entrySet()` gives the pairs one by one. In the example, `ani` gets 3 and `budi` 1.",
        },
        code: `void main() {
    Map<String, Integer> counts = new LinkedHashMap<>();
    for (String name : List.of("ani", "budi", "ani", "ani")) {
        counts.merge(name, 1, Integer::sum);
    }
    for (var entry : counts.entrySet()) {
        IO.println(entry.getKey() + " " + entry.getValue());
    }
}`,
      },
      {
        title: { id: "Mengelompokkan", en: "Grouping" },
        body: {
          id: "Untuk mengelompokkan, value-nya berupa list. Tentukan dulu key kelompoknya, misalnya huruf pertama sebuah kata, yaitu `word.charAt(0)`.\n\nKalau kelompok itu belum ada, `put` list kosong. Lalu `add` kata ke list tersebut. `groups.get(key)` adalah list yang sama dengan yang tersimpan di map, jadi `add` langsung mengubah isinya. Kamu tidak perlu `put` lagi.\n\nDi sini `Character` adalah bentuk object dari `char`, karena key sebuah map harus object.",
          en: "To group items, the value is a list. First decide the group key, for example the first letter of a word, `word.charAt(0)`.\n\nWhen the group does not exist yet, `put` an empty list. Then `add` the word to it. `groups.get(key)` is the same list that is stored in the map, so `add` changes it directly. You do not need to `put` it again.\n\nHere `Character` is the object form of `char`, because a map key must be an object.",
        },
        code: `void main() {
    Map<Character, List<String>> groups = new LinkedHashMap<>();
    for (String word : List.of("apple", "bean", "apricot")) {
        char key = word.charAt(0);
        if (!groups.containsKey(key)) {
            groups.put(key, new ArrayList<>());
        }
        groups.get(key).add(word);
    }
    for (var entry : groups.entrySet()) {
        IO.println(entry.getKey() + " " + entry.getValue());
    }
}`,
      },
      {
        title: { id: "Mencari yang terbanyak", en: "Finding the most frequent" },
        body: {
          id: "Setelah semua dihitung, telusuri pasangannya sambil menyimpan pemenang sementara dan jumlah terbaik. Ganti keduanya kalau kamu menemukan jumlah yang lebih besar.\n\nPerhatikan kasus seri. Dengan `>`, key yang lebih awal tetap menang. Dengan `>=`, key yang lebih akhir mengambil alih. Tentukan aturan seri yang kamu mau sebelum menulis kondisinya.\n\nKalau aturan serimu bergantung pada urutan kemunculan, pakai `LinkedHashMap`. `HashMap` tidak menjanjikan urutan apa pun.",
          en: "After everything is counted, walk through the pairs while keeping the current winner and the best count. Replace both when you find a larger count.\n\nWatch for ties. With `>` the earlier key keeps winning. With `>=` a later key takes over. Decide which tie rule you want before you write the condition.\n\nIf your tie rule depends on the order of appearance, use a `LinkedHashMap`. A `HashMap` promises no order at all.",
        },
      },
      {
        title: { id: "Pasangan dalam satu kali jalan", en: "Pairs in one pass" },
        body: {
          id: "Cari dua angka yang jumlahnya 9. Dua loop bersarang mencoba semua pasangan, yaitu O(n^2). Dengan `HashMap`, cukup satu loop: simpan setiap angka beserta index-nya.\n\nDi setiap putaran, hitung pasangan yang dibutuhkan, yaitu `9 - nums[i]`. Kalau sudah tersimpan, jawabannya ketemu. Lalu simpan angka sekarang.\n\nUrutan ini penting: periksa dulu, baru simpan. Kalau dibalik, sebuah angka bisa berpasangan dengan dirinya sendiri. Di contoh, baru pada `i` sama dengan 2 pasangan 7 ditemukan di index 1. Karena lookup O(1) rata-rata, seluruh loop menjadi O(n) rata-rata.",
          en: "Find two numbers that add up to 9. Two nested loops try every pair, which is O(n^2). With a `HashMap`, one loop is enough: store each number with its index.\n\nIn every turn, compute the partner you need, `9 - nums[i]`. If it is already stored, you have the answer. Then store the current number.\n\nThe order matters: check first, then store. The other way around, a number could pair with itself. In the example, only when `i` is 2 is the partner 7 found at index 1. Because lookup is O(1) on average, the whole loop is O(n) on average.",
        },
        code: `void main() {
    int[] nums = {4, 7, 2};
    Map<Integer, Integer> seen = new HashMap<>();
    for (int i = 0; i < nums.length; i++) {
        int need = 9 - nums[i];
        if (seen.containsKey(need)) {
            IO.println(seen.get(need) + " " + i);
        }
        seen.put(nums[i], i);
    }
}`,
      },
      {
        title: { id: "Daftar periksa", en: "Checklist" },
        body: {
          id: "Sebelum menulis kode, jawab tiga hal. Apa key-nya? Apa value-nya: jumlah, list, atau index? Apa yang terjadi saat key belum ada?",
          en: "Before writing code, answer three things. What is the key? What is the value: a count, a list or an index? What happens when the key is missing?",
        },
      },
    ],
  },
  questions: [
    {
      ...base,
      id: "java-hash-map-2-letters",
      prompt: predict,
      explanation: {
        id: "Saat huruf pertama kali muncul, `getOrDefault` memberi 0 sebelum ditambah 1. Loop atas `LinkedHashMap` berjalan menurut urutan huruf pertama kali muncul, yaitu c, o, a. Urutannya bukan abjad dan bukan menurut jumlah.",
        en: "The first time a letter appears, `getOrDefault` gives 0 before 1 is added. Looping over the `LinkedHashMap` follows the order in which letters first appeared: c, o, a. It is not alphabetical and not sorted by count.",
      },
      task: {
        type: "output",
        code: `void main() {
    Map<Character, Integer> counts = new LinkedHashMap<>();
    for (char ch : "cocoa".toCharArray()) {
        counts.put(ch, counts.getOrDefault(ch, 0) + 1);
    }
    for (var entry : counts.entrySet()) {
        IO.println(entry.getKey() + " " + entry.getValue());
    }
}`,
      },
    },
    {
      ...base,
      id: "java-hash-map-2-group",
      prompt: fill,
      explanation: {
        id: "Key kelompok adalah panjang kata. `\"on\"` membuat kelompok 2, `\"cat\"` membuat kelompok 3, lalu `\"up\"` masuk ke kelompok 2 yang sudah ada. Jumlah kelompok tidak bertambah saat key sudah ada.",
        en: "The group key is the word length. `\"on\"` creates group 2, `\"cat\"` creates group 3, and `\"up\"` joins the existing group 2. The number of groups does not grow when the key already exists.",
      },
      task: {
        type: "trace",
        code: `void main() {
    Map<Integer, List<String>> groups = new HashMap<>();
    int total = 0;
    List<String> last = new ArrayList<>();
    for (String word : List.of("on", "cat", "up")) {
        int key = word.length();
        if (!groups.containsKey(key)) {
            groups.put(key, new ArrayList<>());
        }
        groups.get(key).add(word);
        last = groups.get(key);
        total = groups.size();
    }
}`,
        checkpoints: [
          { line: 12, visit: 1, variables: ["last", "total"] },
          { line: 12, visit: 2, variables: ["last", "total"] },
          { line: 12, visit: 3, variables: ["last", "total"] },
        ],
      },
    },
    {
      ...base,
      id: "java-hash-map-2-tie",
      prompt: { id: "Apa output program ini?", en: "What does this program print?" },
      code: `void main() {
    Map<String, Integer> votes = new LinkedHashMap<>();
    votes.put("red", 4);
    votes.put("blue", 6);
    votes.put("green", 6);
    String winner = "";
    int best = 0;
    for (var entry : votes.entrySet()) {
        if (entry.getValue() >= best) {
            winner = entry.getKey();
            best = entry.getValue();
        }
    }
    IO.println(winner + " " + best);
}`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "green 6", en: "green 6" },
            { id: "red 4", en: "red 4" },
            { id: "blue 6", en: "blue 6" },
            { id: "blue green 6", en: "blue green 6" },
          ],
        },
      ],
      explanation: {
        id: "Kondisinya memakai `>=`, jadi nilai yang sama ikut menggantikan pemenang. green datang setelah blue dengan jumlah 6, sehingga green menang. Dengan `>`, pemenangnya adalah yang pertama, yaitu blue.",
        en: "The condition uses `>=`, so an equal count also replaces the winner. green comes after blue with a count of 6, so green wins. With `>` the first one, blue, would win.",
      },
      task: { type: "choice", answers: [0] },
    },
    {
      ...base,
      id: "java-hash-map-2-pair",
      prompt: predict,
      explanation: {
        id: "Program memeriksa dulu apakah pasangan `10 - nums[i]` sudah tersimpan, baru menyimpan angka beserta index-nya. Pada index 2, angka 8 menemukan 2 di index 0. Pada index 3, angka 5 belum menemukan 5 lain. Pada index 4, angka 5 menemukan 5 di index 3. Angka 5 hanya satu key, jadi `size()` akhirnya 4.",
        en: "The program first checks whether the partner `10 - nums[i]` is already stored, and only then stores the number with its index. At index 2, the number 8 finds 2 from index 0. At index 3, the number 5 finds no other 5 yet. At index 4, the number 5 finds the 5 from index 3. The number 5 is one key only, so the final `size()` is 4.",
      },
      task: {
        type: "output",
        code: `void main() {
    int[] nums = {2, 6, 8, 5, 5};
    Map<Integer, Integer> seen = new HashMap<>();
    for (int i = 0; i < nums.length; i++) {
        int need = 10 - nums[i];
        if (seen.containsKey(need)) {
            IO.println(seen.get(need) + " " + i);
        }
        seen.put(nums[i], i);
    }
    IO.println(seen.size());
}`,
      },
    },
    {
      ...base,
      id: "java-hash-map-2-most-frequent",
      prompt: {
        id: "Lengkapi `mostFrequent(words)`. Kembalikan kata yang paling sering muncul. Kalau ada beberapa kata dengan jumlah yang sama, kembalikan kata yang pertama kali muncul di `words`. Untuk list kosong, kembalikan `null`.",
        en: "Complete `mostFrequent(words)`. Return the word that appears most often. When several words have the same count, return the one that appears first in `words`. For an empty list, return `null`.",
      },
      starter: `String mostFrequent(List<String> words) {
    return words.get(0);
}`,
      solution: `String mostFrequent(List<String> words) {
    Map<String, Integer> counts = new LinkedHashMap<>();
    for (String word : words) {
        counts.put(word, counts.getOrDefault(word, 0) + 1);
    }
    String winner = null;
    int best = 0;
    for (var entry : counts.entrySet()) {
        if (entry.getValue() > best) {
            winner = entry.getKey();
            best = entry.getValue();
        }
    }
    return winner;
}`,
      explanation: {
        id: "Hitung dulu semua kata, baru cari jumlah terbesar. `LinkedHashMap` menyimpan urutan kemunculan pertama, jadi membandingkan dengan `>` mempertahankan kata yang lebih awal saat seri. Memakai `>=` akan memilih kata yang lebih belakang.",
        en: "Count every word first, then look for the largest count. The `LinkedHashMap` keeps the order of first appearance, so comparing with `>` keeps the earlier word on a tie. Using `>=` would pick a later word.",
      },
      task: {
        type: "code",
        tests: [
          { call: `mostFrequent(List.of("a", "b", "b"))`, expected: `"b"` },
          { call: `mostFrequent(List.of("x", "y", "x", "z"))`, expected: `"x"` },
          { call: `mostFrequent(List.of("b", "a", "a", "b"))`, expected: `"b"`, hidden: true },
          { call: "mostFrequent(List.of())", expected: "null", hidden: true },
          { call: `mostFrequent(List.of("c", "d", "d", "e", "e"))`, expected: `"d"`, hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-hash-map-2-pair-indices",
      prompt: {
        id: "Tulis `pairIndices(nums, target)`. Kembalikan array `{i, j}` dengan `i < j` dan `nums[i] + nums[j]` sama dengan `target`. Kalau ada beberapa pasangan, pilih yang `j`-nya paling kecil. Kalau nilai pasangannya muncul beberapa kali sebelum `j`, pakai index yang paling akhir. Kalau tidak ada pasangan, kembalikan array kosong. Usahakan cukup satu loop.",
        en: "Write `pairIndices(nums, target)`. Return the array `{i, j}` with `i < j` and `nums[i] + nums[j]` equal to `target`. When there are several pairs, pick the one with the smallest `j`. When the partner value appears more than once before `j`, use its latest index. When there is no pair, return an empty array. Try to use a single loop.",
      },
      starter: `int[] pairIndices(int[] nums, int target) {
    return null;
}`,
      solution: `int[] pairIndices(int[] nums, int target) {
    Map<Integer, Integer> seen = new HashMap<>();
    for (int j = 0; j < nums.length; j++) {
        int need = target - nums[j];
        if (seen.containsKey(need)) {
            return new int[]{seen.get(need), j};
        }
        seen.put(nums[j], j);
    }
    return new int[0];
}`,
      explanation: {
        id: "Simpan nilai dan index-nya sambil berjalan, lalu cari `target - nums[j]` sebelum menyimpan nilai sekarang. Dengan begitu satu elemen tidak dipakai dua kali. Periksa keberadaan key dengan `containsKey`, karena memasukkan hasil `get` yang `null` ke `int` menimbulkan `NullPointerException`.",
        en: "Store each value with its index as you go, and look up `target - nums[j]` before storing the current value. That way one element is never used twice. Test for the key with `containsKey`, because putting a `null` result of `get` into an `int` raises `NullPointerException`.",
      },
      task: {
        type: "code",
        tests: [
          { call: "pairIndices(new int[]{2, 7, 11}, 9)", expected: "new int[]{0, 1}" },
          { call: "pairIndices(new int[]{1, 5, 3, 4}, 7)", expected: "new int[]{2, 3}" },
          { call: "pairIndices(new int[]{3, 1}, 6)", expected: "new int[]{}", hidden: true },
          { call: "pairIndices(new int[]{4, 4, 4}, 8)", expected: "new int[]{0, 1}", hidden: true },
          { call: "pairIndices(new int[]{2, 2, 5}, 7)", expected: "new int[]{1, 2}", hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-hash-map-2-only-repeated",
      prompt: predict,
      ...varying(
        [22, 18, 33],
        (int) => [int(21, 29), int(11, 19), int(31, 39)],
        ([a, b, c]) => ({
          explanation: {
            id: `Hitungannya: ${a} muncul 2 kali, ${b} 3 kali, ${c} sekali. Hanya yang lebih dari 1 dicetak. \`LinkedHashMap\` menjaga urutan pertama kali muncul, jadi ${a} lebih dulu walaupun ${b} lebih sering dan lebih kecil.`,
            en: `The counts are: ${a} appears 2 times, ${b} 3 times, ${c} once. Only counts above 1 are printed. A \`LinkedHashMap\` keeps the order of first appearance, so ${a} comes first even though ${b} is more frequent and smaller.`,
          },
          task: {
            type: "output",
            code: `void main() {
    Map<Integer, Integer> counts = new LinkedHashMap<>();
    for (int n : new int[]{${a}, ${b}, ${c}, ${b}, ${a}, ${b}}) {
        counts.put(n, counts.getOrDefault(n, 0) + 1);
    }
    for (var entry : counts.entrySet()) {
        if (entry.getValue() > 1) {
            IO.println(entry.getKey() + " " + entry.getValue());
        }
    }
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-hash-map-2-second-time",
      prompt: predict,
      ...varying(
        [13, 26, 38],
        (int) => [int(11, 19), int(21, 29), int(31, 39)],
        ([a, b, c]) => ({
          explanation: {
            id: `Sebuah angka dicetak hanya saat hitungannya tepat 2, yaitu kemunculan keduanya. Kemunculan ketiga ${a} tidak mencetak lagi, dan ${c} hanya muncul sekali.`,
            en: `A number is printed only when its count is exactly 2, on its second appearance. The third ${a} prints nothing again, and ${c} appears only once.`,
          },
          task: {
            type: "output",
            code: `void main() {
    Map<Integer, Integer> counts = new HashMap<>();
    for (int n : new int[]{${a}, ${b}, ${a}, ${a}, ${b}, ${c}}) {
        int count = counts.getOrDefault(n, 0) + 1;
        counts.put(n, count);
        if (count == 2) IO.println(n);
    }
    IO.println(counts.size());
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-hash-map-2-first-unique",
      prompt: predict,
      ...varying(
        [15, 29, 32, 46],
        (int) => [int(11, 19), int(21, 29), int(31, 39), int(41, 49)],
        ([a, b, c, d]) => ({
          explanation: {
            id: `Loop pertama menghitung semua angka. Loop kedua membaca array asli dari depan: ${a} dan ${b} punya hitungan 2, lalu ${c} punya hitungan 1. \`break\` berhenti di sana, jadi ${d} tidak dicetak.`,
            en: `The first loop counts every number. The second loop reads the original array from the front: ${a} and ${b} have count 2, then ${c} has count 1. \`break\` stops there, so ${d} is not printed.`,
          },
          task: {
            type: "output",
            code: `void main() {
    int[] nums = {${a}, ${b}, ${a}, ${c}, ${b}, ${d}};
    Map<Integer, Integer> counts = new HashMap<>();
    for (int n : nums) {
        counts.put(n, counts.getOrDefault(n, 0) + 1);
    }
    for (int n : nums) {
        if (counts.get(n) == 1) {
            IO.println(n);
            break;
        }
    }
    IO.println(counts.size());
}`,
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-hash-map-2-store-first",
      prompt: {
        id: "Program ini menyimpan dulu, baru memeriksa. Apa output-nya?",
        en: "This program stores first and checks afterwards. What does it print?",
      },
      code: `void main() {
    int[] nums = {4, 1, 7};
    Map<Integer, Integer> seen = new HashMap<>();
    for (int i = 0; i < nums.length; i++) {
        seen.put(nums[i], i);
        int need = 8 - nums[i];
        if (seen.containsKey(need)) {
            IO.println(seen.get(need) + " " + i);
        }
    }
}`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "hanya 1 2", en: "only 1 2" },
            { id: "0 0 lalu 1 2", en: "0 0 then 1 2" },
            { id: "hanya 0 0", en: "only 0 0" },
            { id: "tidak ada output", en: "no output" },
          ],
        },
      ],
      explanation: {
        id: "Di index 0, angka 4 sudah tersimpan saat program mencari 8 - 4 = 4, jadi ia berpasangan dengan dirinya sendiri dan tercetak 0 0. Di index 2, angka 7 menemukan 1 di index 1.",
        en: "At index 0, the number 4 is already stored when the program looks for 8 - 4 = 4, so it pairs with itself and prints 0 0. At index 2, the number 7 finds 1 at index 1.",
      },
      task: { type: "choice", answers: [1] },
    },
    {
      ...base,
      id: "java-hash-map-2-totals",
      prompt: fill,
      ...varying(
        [3, 28, 6],
        (int) => [int(2, 9), int(21, 29), int(2, 9)],
        ([a, b, c]) => ({
          explanation: {
            id: `Value di sini adalah total uang, bukan jumlah kemunculan. ana mulai dengan ${a}, budi ${b}, lalu belanja kedua ana menambah ${c} menjadi ${a + c}. Jumlah orang tetap 2.`,
            en: `The value here is a total amount, not a number of appearances. ana starts with ${a}, budi with ${b}, then the second purchase of ana adds ${c} to make ${a + c}. The number of people stays 2.`,
          },
          task: {
            type: "trace",
            code: `void main() {
    String[] names = {"ana", "budi", "ana"};
    int[] amounts = {${a}, ${b}, ${c}};
    Map<String, Integer> totals = new HashMap<>();
    int last = 0;
    int people = 0;
    for (int i = 0; i < names.length; i++) {
        String name = names[i];
        totals.put(name, totals.getOrDefault(name, 0) + amounts[i]);
        last = totals.get(name);
        people = totals.size();
    }
}`,
            checkpoints: [
              { line: 11, visit: 1, variables: ["last", "people"] },
              { line: 11, visit: 2, variables: ["last", "people"] },
              { line: 11, visit: 3, variables: ["last", "people"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-hash-map-2-default-one",
      prompt: { id: "Apa output program ini?", en: "What does this program print?" },
      code: `void main() {
    Map<Character, Integer> counts = new HashMap<>();
    for (char ch : "aab".toCharArray()) {
        counts.put(ch, counts.getOrDefault(ch, 1) + 1);
    }
    IO.println(counts.get('a') + " " + counts.get('b'));
}`,
      choices: [
        {
          prompt: { id: "Output", en: "Output" },
          options: [
            { id: "2 1", en: "2 1" },
            { id: "3 1", en: "3 1" },
            { id: "3 2", en: "3 2" },
            { id: "2 2", en: "2 2" },
          ],
        },
      ],
      explanation: {
        id: "Nilai cadangannya 1, padahal seharusnya 0. Key baru langsung mendapat 1 + 1 = 2. Jadi setiap hitungan lebih satu: a menjadi 3 dan b menjadi 2.",
        en: "The fallback is 1, but it should be 0. A new key gets 1 + 1 = 2 right away. So every count is one too high: a becomes 3 and b becomes 2.",
      },
      task: { type: "choice", answers: [2] },
    },
    {
      ...base,
      id: "java-hash-map-2-use-up",
      prompt: fill,
      ...varying(
        [7, 16, 23],
        (int) => [int(1, 9), int(11, 19), int(21, 29)],
        ([a, b, c]) => ({
          explanation: {
            id: `Awalnya ${a} berjumlah 2, ${b} 1, dan ${c} 1. Mengambil ${a} menyisakan 1. Mengambil ${c} dan ${b} menyisakan 0, sehingga key-nya dihapus. Akhirnya hanya ${a} yang tersisa di map.`,
            en: `At first ${a} has 2, ${b} 1 and ${c} 1. Taking ${a} leaves 1. Taking ${c} and ${b} leaves 0, so those keys are removed. In the end only ${a} is left in the map.`,
          },
          task: {
            type: "trace",
            code: `void main() {
    Map<Integer, Integer> counts = new HashMap<>();
    for (int x : new int[]{${a}, ${b}, ${a}, ${c}}) {
        counts.put(x, counts.getOrDefault(x, 0) + 1);
    }
    int left = 0;
    int size = 0;
    for (int x : new int[]{${a}, ${c}, ${b}}) {
        left = counts.get(x) - 1;
        counts.put(x, left);
        if (left == 0) counts.remove(x);
        size = counts.size();
    }
}`,
            checkpoints: [
              { line: 12, visit: 1, variables: ["left", "size"] },
              { line: 12, visit: 2, variables: ["left", "size"] },
              { line: 12, visit: 3, variables: ["left", "size"] },
            ],
          },
        }),
      ),
    },
    {
      ...base,
      id: "java-hash-map-2-best-score",
      prompt: {
        id: "Perbaiki `bestScores(names, scores)`. `scores[i]` adalah skor milik `names[i]`, dan keduanya sama panjang. Kembalikan map dari nama ke skor tertingginya. Skor bisa negatif. Kalau tidak ada data, kembalikan map kosong.",
        en: "Fix `bestScores(names, scores)`. `scores[i]` is a score of `names[i]`, and both have the same length. Return a map from each name to its highest score. Scores may be negative. When there is no data, return an empty map.",
      },
      starter: `Map<String, Integer> bestScores(List<String> names, int[] scores) {
    Map<String, Integer> best = new HashMap<>();
    for (int i = 0; i < scores.length; i++) {
        String name = names.get(i);
        best.put(name, Math.max(best.getOrDefault(name, 0), scores[i]));
    }
    return best;
}`,
      solution: `Map<String, Integer> bestScores(List<String> names, int[] scores) {
    Map<String, Integer> best = new HashMap<>();
    for (int i = 0; i < scores.length; i++) {
        String name = names.get(i);
        if (!best.containsKey(name) || scores[i] > best.get(name)) {
            best.put(name, scores[i]);
        }
    }
    return best;
}`,
      explanation: {
        id: "Nilai cadangan 0 ikut dibandingkan, sehingga skor negatif kalah dan hasilnya 0. Untuk key baru, simpan skor itu apa adanya.",
        en: "The fallback 0 takes part in the comparison, so a negative score loses and the result is 0. For a new key, store the score as it is.",
      },
      task: {
        type: "code",
        tests: [
          { call: `bestScores(List.of("a", "b", "a"), new int[]{3, 5, 9})`, expected: `Map.of("a", 9, "b", 5)` },
          { call: `bestScores(List.of("a", "a"), new int[]{-7, -2})`, expected: `Map.of("a", -2)` },
          { call: "bestScores(List.of(), new int[]{})", expected: "Map.of()", hidden: true },
          { call: `bestScores(List.of("x", "x"), new int[]{8, 1})`, expected: `Map.of("x", 8)`, hidden: true },
          { call: `bestScores(List.of("a", "b"), new int[]{0, -4})`, expected: `Map.of("a", 0, "b", -4)`, hidden: true },
        ],
      },
    },
    {
      ...base,
      id: "java-hash-map-2-count-pairs",
      prompt: {
        id: "Tulis `countPairs(nums, target)`. Kembalikan banyaknya pasangan index `i < j` dengan `nums[i] + nums[j]` sama dengan `target`. Nilai yang sama di index berbeda dihitung sebagai pasangan berbeda. Kalau tidak ada pasangan, kembalikan 0. Usahakan cukup satu loop.",
        en: "Write `countPairs(nums, target)`. Return the number of index pairs `i < j` with `nums[i] + nums[j]` equal to `target`. Equal values at different indexes make different pairs. When there is no pair, return 0. Try to use a single loop.",
      },
      starter: `int countPairs(int[] nums, int target) {
    return 0;
}`,
      solution: `int countPairs(int[] nums, int target) {
    Map<Integer, Integer> counts = new HashMap<>();
    int total = 0;
    for (int x : nums) {
        total += counts.getOrDefault(target - x, 0);
        counts.put(x, counts.getOrDefault(x, 0) + 1);
    }
    return total;
}`,
      explanation: {
        id: "Simpan berapa kali tiap nilai sudah lewat. Angka sekarang berpasangan dengan semua kemunculan sebelumnya dari `target - x`, jadi tambahkan jumlahnya. Menyimpan hanya ada atau tidaknya akan menghitung terlalu sedikit.",
        en: "Keep how many times each value has passed. The current number pairs with every earlier appearance of `target - x`, so add that count. Storing only whether it was there counts too few.",
      },
      task: {
        type: "code",
        tests: [
          { call: "countPairs(new int[]{1, 3, 1, 3}, 4)", expected: "4" },
          { call: "countPairs(new int[]{1, 2, 3}, 4)", expected: "1" },
          { call: "countPairs(new int[]{}, 4)", expected: "0", hidden: true },
          { call: "countPairs(new int[]{2, 2, 2}, 4)", expected: "3", hidden: true },
          { call: "countPairs(new int[]{5}, 10)", expected: "0", hidden: true },
        ],
      },
    },
  ],
};
