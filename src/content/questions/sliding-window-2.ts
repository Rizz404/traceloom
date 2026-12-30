import type { Question } from "../types";

const base = { version: 1, level: "sliding-window-2" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};
const fill = {
  id: "Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
  en: "Fill in the variables right after the given line has run.",
};

export const slidingWindow2: Question[] = [
  {
    ...base,
    id: "sliding-window-2-under-limit",
    prompt: fill,
    explanation: {
      id: "right memperbesar window. Kalau sum melewati 8, while membuang elemen dari kiri sampai jumlahnya sah lagi. Panjang window adalah right - left + 1, dan best menyimpan yang terpanjang.",
      en: "right grows the window. When sum goes above 8, the while loop drops elements from the left until the sum is valid again. The window length is right - left + 1, and best keeps the longest one.",
    },
    task: {
      type: "trace",
      code: `const nums = [3, 1, 2, 5, 1];
let left = 0;
let sum = 0;
let best = 0;
for (let right = 0; right < nums.length; right++) {
  sum += nums[right];
  while (sum > 8) {
    sum -= nums[left];
    left++;
  }
  best = Math.max(best, right - left + 1);
}`,
      checkpoints: [
        { line: 11, visit: 3, variables: ["left", "sum", "best"] },
        { line: 11, visit: 4, variables: ["left", "sum", "best"] },
        { line: 11, visit: 5, variables: ["left", "sum", "best"] },
      ],
    },
  },
  {
    ...base,
    id: "sliding-window-2-why-linear",
    prompt: {
      id: "Sebuah variable window memakai for untuk right dan while di dalamnya untuk menaikkan left. left tidak pernah turun dan tidak melewati right + 1. Kenapa total waktunya O(n)?",
      en: "A variable window uses a for loop for right and an inner while that raises left. left never decreases and never passes right + 1. Why is the total time O(n)?",
    },
    choices: [
      {
        prompt: { id: "Alasan", en: "Reason" },
        options: [
          { id: "left naik paling banyak n kali sepanjang seluruh program", en: "left is raised at most n times over the whole run" },
          { id: "while selalu berjalan tepat sekali per right", en: "the while loop always runs exactly once per right" },
          { id: "Loop bersarang selalu O(n)", en: "Nested loops are always O(n)" },
          { id: "while berjalan paling banyak sekali sepanjang program", en: "the while loop runs at most once over the whole run" },
        ],
      },
    ],
    explanation: {
      id: "Satu putaran for bisa menjalankan while berkali-kali, tetapi semua putaran while berbagi batas yang sama: left hanya bisa naik n kali. Jadi totalnya paling banyak n langkah right dan n langkah left.",
      en: "One turn of the for loop may run the while many times, but all while turns share one budget: left can only rise n times. So there are at most n steps of right and n steps of left.",
    },
    task: { type: "choice", answers: [0] },
  },
  {
    ...base,
    id: "sliding-window-2-unique",
    prompt: predict,
    explanation: {
      id: 'Saat huruf yang masuk sudah ada di window, huruf di kiri dibuang sampai duplikatnya keluar. Pada "b" kedua, "a" dan "b" pertama dibuang. Log mencetak isi window setelah huruf baru masuk.',
      en: 'When the incoming letter is already in the window, letters on the left are dropped until the duplicate is gone. At the second "b", the first "a" and "b" are dropped. The log prints the window after the new letter enters.',
    },
    task: {
      type: "output",
      code: `const text = "abcbda";
const seen = new Set<string>();
let left = 0;
for (let right = 0; right < text.length; right++) {
  while (seen.has(text[right])) {
    seen.delete(text[left]);
    left++;
  }
  seen.add(text[right]);
  console.log(text.slice(left, right + 1));
}`,
    },
  },
  {
    ...base,
    id: "sliding-window-2-shortest-trace",
    prompt: fill,
    explanation: {
      id: "Di sini while berjalan selama window masih memenuhi sum >= 7. Panjangnya dicatat dulu, lalu elemen kiri dibuang untuk mencari window yang lebih pendek. Setelah while selesai, sum sudah di bawah 7.",
      en: "Here the while loop runs as long as the window still satisfies sum >= 7. The length is recorded first, then the left element is dropped to look for a shorter window. After the while ends, sum is below 7.",
    },
    task: {
      type: "trace",
      code: `const nums = [2, 3, 1, 4, 5];
let left = 0;
let sum = 0;
let best = 99;
for (let right = 0; right < nums.length; right++) {
  sum += nums[right];
  while (sum >= 7) {
    best = Math.min(best, right - left + 1);
    sum -= nums[left];
    left++;
  }
}`,
      checkpoints: [
        { line: 10, visit: 1, variables: ["left", "sum", "best"] },
        { line: 10, visit: 2, variables: ["left", "sum", "best"] },
        { line: 10, visit: 4, variables: ["left", "sum", "best"] },
      ],
    },
  },
  {
    ...base,
    id: "sliding-window-2-shortest",
    prompt: {
      id: "Semua angka di nums adalah positif dan target > 0. Tulis shortestLength(nums, target) yang mengembalikan panjang subarray berurutan terpendek dengan jumlah >= target. Kalau tidak ada, kembalikan 0. Solusimu harus O(n). Mencoba setiap titik awal akan melewati batas operasi pada input besar.",
      en: "All numbers in nums are positive and target > 0. Write shortestLength(nums, target), which returns the length of the shortest consecutive subarray with a sum >= target. Return 0 when there is none. Your solution must be O(n). Trying every start point will exceed the operation limit on large input.",
    },
    starter: `function shortestLength(nums: number[], target: number): number {
  return nums.length;
}`,
    solution: `function shortestLength(nums: number[], target: number): number {
  let left = 0;
  let sum = 0;
  let best = 0;
  for (let right = 0; right < nums.length; right++) {
    sum += nums[right];
    while (sum >= target) {
      const length = right - left + 1;
      if (best === 0 || length < best) best = length;
      sum -= nums[left];
      left++;
    }
  }
  return best;
}`,
    explanation: {
      id: "Karena semua angka positif, memperkecil window selalu menurunkan sum. Jadi begitu window memenuhi target, catat panjangnya dan geser left selama masih memenuhi. Nilai 0 dipakai sebagai tanda belum ada jawaban.",
      en: "Because all numbers are positive, shrinking the window always lowers the sum. So once a window meets the target, record its length and move left while it still does. The value 0 marks that there is no answer yet.",
    },
    task: {
      type: "code",
      tests: [
        { call: "shortestLength([2, 3, 1, 2, 4, 3], 7)", expected: "2" },
        { call: "shortestLength([1, 1, 1], 9)", expected: "0" },
        { call: "[shortestLength([], 3), shortestLength([5], 5), shortestLength([2, 2, 2], 4)]", expected: "[0, 1, 2]", hidden: true },
        { call: "shortestLength([1, 2, 3], 6)", expected: "3", hidden: true },
        { call: "shortestLength(Array.from({ length: 8000 }, () => 1), 4000)", expected: "4000", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "sliding-window-2-two-kinds",
    prompt: {
      id: "Tulis longestTwoKinds(items) yang mengembalikan panjang subarray berurutan terpanjang yang berisi paling banyak dua nilai berbeda. Untuk array kosong, hasilnya 0.",
      en: "Write longestTwoKinds(items), which returns the length of the longest consecutive subarray holding at most two different values. For an empty array the result is 0.",
    },
    starter: `function longestTwoKinds(items: number[]): number {
  return items.length;
}`,
    solution: `function longestTwoKinds(items: number[]): number {
  const counts = new Map<number, number>();
  let left = 0;
  let best = 0;
  for (let right = 0; right < items.length; right++) {
    counts.set(items[right], (counts.get(items[right]) ?? 0) + 1);
    while (counts.size > 2) {
      const out = items[left];
      counts.set(out, counts.get(out)! - 1);
      if (counts.get(out) === 0) counts.delete(out);
      left++;
    }
    best = Math.max(best, right - left + 1);
  }
  return best;
}`,
    explanation: {
      id: "Map menyimpan berapa kali tiap nilai ada di window. Saat jenisnya menjadi tiga, buang dari kiri dan hapus key yang jumlahnya turun ke 0. Kalau key tidak dihapus, size tidak pernah berkurang.",
      en: "A Map stores how often each value is in the window. When there are three kinds, drop from the left and delete a key whose count falls to 0. Without that delete, size never goes down.",
    },
    task: {
      type: "code",
      tests: [
        { call: "longestTwoKinds([1, 2, 1, 3, 3])", expected: "3" },
        { call: "longestTwoKinds([4, 4, 4])", expected: "3" },
        { call: "[longestTwoKinds([]), longestTwoKinds([7])]", expected: "[0, 1]", hidden: true },
        { call: "longestTwoKinds([1, 2, 3, 2, 2, 3])", expected: "5", hidden: true },
        { call: "longestTwoKinds([-1, 0, -1, 0, 5])", expected: "4", hidden: true },
      ],
    },
  },
];
