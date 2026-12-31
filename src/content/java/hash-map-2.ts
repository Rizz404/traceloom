import type { LevelContent } from "../types";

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
  ],
};
