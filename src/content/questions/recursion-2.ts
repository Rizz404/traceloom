import type { Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "recursion-2" };
const predict = {
  id: "Tulis semua output program, satu baris per console.log().",
  en: "Write everything the program prints, one line per console.log().",
};

export const recursion2: Question[] = [
  {
    ...base,
    id: "recursion-2-two-branches",
    prompt: predict,
    explanation: {
      id: "Cabang pertama, show(n - 1), selesai seluruhnya sebelum n dicetak. Baru setelah itu cabang show(n - 2) berjalan. Untuk show(3) urutannya 1, 2, 3, 1.",
      en: "The first branch, show(n - 1), finishes completely before n is printed. Only then does the show(n - 2) branch run. For show(3) the order is 1, 2, 3, 1.",
    },
    task: {
      type: "output",
      code: `function show(n: number): void {
  if (n <= 0) return;
  show(n - 1);
  console.log(n);
  show(n - 2);
}
show(3);`,
    },
  },
  {
    ...base,
    id: "recursion-2-count-calls",
    prompt: {
      id: "Hitung hanya pemanggilan console.log() saat work(n) dipanggil sekali, dengan n ≥ 0. Berapa jumlahnya untuk n = 4, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "Count only the console.log() calls when work(n) is called once, with n ≥ 0. How many are there for n = 4, what is the formula, and how does it grow?",
    },
    explanation: {
      id: "Setiap pemanggilan mencetak sekali. Tingkatnya berisi 1, 2, 4, sampai 2^n pemanggilan, jumlahnya 2^(n+1) - 1. Untuk n = 4 hasilnya 31, dan tumbuhnya eksponensial.",
      en: "Every call prints once. The levels hold 1, 2, 4, up to 2^n calls, which adds up to 2^(n+1) - 1. For n = 4 that is 31, and the growth is exponential.",
    },
    task: {
      type: "complexity",
      code: `function work(n: number): void {
  console.log(n);
  if (n === 0) return;
  work(n - 1);
  work(n - 1);
}`,
      call: "work(n)",
      n: 4,
      formula: "2^(n+1)-1",
      growth: "exponential",
    },
  },
  {
    ...base,
    id: "recursion-2-stairs",
    prompt: {
      id: "Kamu menaiki n anak tangga. Setiap langkah naik 1 atau 3 anak tangga. Lengkapi ways(n) secara rekursif agar mengembalikan banyaknya urutan langkah yang berbeda untuk sampai tepat di anak tangga n. n adalah bilangan bulat dari 0 sampai 20, dan ways(0) bernilai 1.",
      en: "You climb n stairs. Each step goes up 1 or 3 stairs. Complete ways(n) with recursion so it returns the number of different step sequences that land exactly on stair n. n is a whole number from 0 to 20, and ways(0) is 1.",
    },
    starter: `function ways(n: number): number {

}`,
    solution: `function ways(n: number): number {
  if (n < 0) return 0;
  if (n === 0) return 1;
  return ways(n - 1) + ways(n - 3);
}`,
    explanation: {
      id: "Langkah terakhir adalah 1 atau 3, jadi jumlahkan kedua cabang. n negatif berarti melewati tangga, sehingga bernilai 0. n = 0 berarti satu cara yang berhasil.",
      en: "The last step is 1 or 3, so add the two branches. A negative n means you overshot, so it is worth 0. n = 0 is one successful way.",
    },
    task: {
      type: "code",
      tests: [
        { call: "ways(4)", expected: "3" },
        { call: "ways(3)", expected: "2" },
        { call: "ways(0)", expected: "1" },
        { call: "ways(1)", expected: "1", hidden: true },
        { call: "ways(10)", expected: "28", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "recursion-2-total-calls",
    prompt: {
      id: "Berapa kali f dipanggil seluruhnya saat f(4) dijalankan, termasuk pemanggilan pertama?",
      en: "How many times is f called in total when f(4) runs, counting the first call?",
    },
    code: `function f(n: number): number {
  if (n < 2) return n;
  return f(n - 1) + f(n - 2);
}
f(4);`,
    choices: [
      {
        prompt: { id: "Jumlah pemanggilan", en: "Number of calls" },
        options: [
          { id: "4", en: "4" },
          { id: "5", en: "5" },
          { id: "9", en: "9" },
          { id: "16", en: "16" },
        ],
      },
    ],
    explanation: {
      id: "f(0) dan f(1) masing-masing satu pemanggilan. f(2) butuh 1 + 1 + 1 = 3, f(3) butuh 1 + 3 + 1 = 5, dan f(4) butuh 1 + 5 + 3 = 9. Pemanggilan dengan argumen sama tetap dihitung lagi.",
      en: "f(0) and f(1) are one call each. f(2) takes 1 + 1 + 1 = 3, f(3) takes 1 + 3 + 1 = 5, and f(4) takes 1 + 5 + 3 = 9. Calls with the same argument are counted again.",
    },
    task: { type: "choice", answers: [2] },
  },
  {
    ...base,
    id: "recursion-2-trace-tree",
    prompt: {
      id: "Fungsi ini menjumlahkan value di sebuah struktur bercabang. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan, milik pemanggilan yang menjalankannya.",
      en: "This function adds the values in a branching structure. Fill in the variables right after the given line has run, for the call that runs it.",
    },
    explanation: {
      id: "Baris 6 pertama kali tercapai oleh node tanpa anak yang paling kiri, yaitu 4. Berikutnya node 2, yang menambahkan 4 miliknya menjadi 6. Lalu node 7 selesai, dan terakhir akar dengan 1 + 6 + 7 = 14.",
      en: "Line 6 is first reached by the leftmost node without children, the 4. Next comes node 2, which adds its child's 4 to get 6. Then node 7 finishes, and last the root with 1 + 6 + 7 = 14.",
    },
    task: {
      type: "trace",
      code: `const leaf = { v: 4, kids: [] };
const tree = { v: 1, kids: [{ v: 2, kids: [leaf] }, { v: 7, kids: [] }] };
function total(node: { v: number; kids: any[] }): number {
  let sum = node.v;
  for (const kid of node.kids) sum += total(kid);
  return sum;
}
console.log(total(tree));`,
      checkpoints: [
        { line: 6, visit: 1, variables: ["sum"] },
        { line: 6, visit: 2, variables: ["sum"] },
        { line: 6, visit: 3, variables: ["sum"] },
        { line: 6, visit: 4, variables: ["sum"] },
      ],
    },
  },
  {
    ...base,
    id: "recursion-2-signs",
    prompt: {
      id: "Beri setiap angka di xs tanda + atau -, lalu jumlahkan. Lengkapi countSigns(xs, target) agar mengembalikan banyaknya pilihan tanda yang hasilnya sama dengan target. Setiap posisi dihitung terpisah, walaupun angkanya sama atau 0. Array kosong berjumlah 0. xs berisi paling banyak 12 bilangan bulat.",
      en: "Give every number in xs a + or a - sign, then add them up. Complete countSigns(xs, target) so it returns how many sign choices give exactly target. Each position counts on its own, even for equal numbers or 0. An empty array adds up to 0. xs holds at most 12 whole numbers.",
    },
    starter: `function countSigns(xs: number[], target: number): number {

}`,
    solution: `function countSigns(xs: number[], target: number): number {
  function go(i: number, sum: number): number {
    if (i === xs.length) return sum === target ? 1 : 0;
    return go(i + 1, sum + xs[i]) + go(i + 1, sum - xs[i]);
  }
  return go(0, 0);
}`,
    explanation: {
      id: "Setiap angka membuat dua cabang: ditambah atau dikurangi. Di ujung cabang, hitung 1 jika jumlahnya sama dengan target. Jangan berhenti lebih awal saat jumlahnya sudah pas, karena sisa angka tetap harus diberi tanda.",
      en: "Each number makes two branches: add it or subtract it. At the end of a branch, count 1 when the sum equals target. Do not stop early when the sum already matches, because the remaining numbers still need a sign.",
    },
    task: {
      type: "code",
      tests: [
        { call: "countSigns([1, 1, 1], 1)", expected: "3" },
        { call: "countSigns([2, 3], 0)", expected: "0" },
        { call: "countSigns([], 0)", expected: "1", hidden: true },
        { call: "countSigns([], 2)", expected: "0", hidden: true },
        { call: "countSigns([0, 0], 0)", expected: "4", hidden: true },
        { call: "countSigns([5, -2], -7)", expected: "1", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "recursion-2-uneven-steps",
    prompt: predict,
    ...varying(
      [1, 1],
      (int) => [int(1, 9), int(1, 8)],
      ([x, shift]) => {
        const y = ((x - 1 + shift) % 9) + 1;
        return {
          explanation: {
            id: `Cabang pertama memakai 1 jatah dan menambah ${x}, cabang kedua memakai 2 jatah dan menambah ${y}. Semua string yang diawali ${x} selesai dulu, baru yang diawali ${y}. Saat left = 1, cabang kedua menjadi -1 dan berhenti tanpa mencetak.`,
            en: `The first branch uses 1 unit and adds ${x}, the second uses 2 units and adds ${y}. All strings that start with ${x} finish first, then those that start with ${y}. When left = 1, the second branch gets -1 and stops without printing.`,
          },
          task: {
            type: "output",
            code: `function fill(text: string, left: number): void {
  if (left < 0) return;
  if (left === 0) {
    console.log(text);
    return;
  }
  fill(text + "${x}", left - 1);
  fill(text + "${y}", left - 2);
}
fill("", 4);`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "recursion-2-combine-halves",
    prompt: predict,
    ...varying(
      [6, 4, 2, 3],
      (int) => [int(4, 9), int(4, 9), int(1, 3), int(1, 3)],
      ([a, b, c, d]) => ({
        explanation: {
          id: `Setiap bagian dibelah dua, dan jumlahnya baru dicetak setelah kedua cabang selesai. Separuh kiri selesai seluruhnya: ${a}, ${b}, lalu ${a + b}. Baru separuh kanan: ${c}, ${d}, ${c + d}. Terakhir ${a + b + c + d}.`,
          en: `Each part is split in two, and its sum is printed only after both branches finish. The left half finishes completely: ${a}, ${b}, then ${a + b}. Only then the right half: ${c}, ${d}, ${c + d}. Last comes ${a + b + c + d}.`,
        },
        task: {
          type: "output",
          code: `const xs = [${a}, ${b}, ${c}, ${d}];
function total(lo: number, hi: number): number {
  if (lo === hi) {
    console.log(xs[lo]);
    return xs[lo];
  }
  const mid = Math.floor((lo + hi) / 2);
  const sum = total(lo, mid) + total(mid + 1, hi);
  console.log(sum);
  return sum;
}
total(0, 3);`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "recursion-2-stop-early",
    prompt: predict,
    ...varying(
      [3, 2, 2],
      (int) => [int(1, 5), int(1, 5), int(1, 3)],
      ([a, c, extra]) => {
        const b = c + extra;
        return {
          explanation: {
            id: `Cabang pertama mengambil angka, cabang kedua melewatinya. Operator || hanya menjalankan cabang kedua kalau cabang pertama memberi false. Begitu total ${a + c} ditemukan, true naik terus dan cabang yang belum dicoba tidak pernah dipanggil.`,
            en: `The first branch takes the number, the second skips it. The || operator runs the second branch only when the first gives false. Once the total ${a + c} is found, true travels up and the branches not tried yet are never called.`,
          },
          task: {
            type: "output",
            code: `const xs = [${a}, ${b}, ${c}];
function find(i: number, sum: number): boolean {
  console.log(sum);
  if (sum === ${a + c}) return true;
  if (i === xs.length) return false;
  return find(i + 1, sum + xs[i]) || find(i + 1, sum);
}
console.log(find(0, 0));`,
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "recursion-2-trace-best-child",
    prompt: {
      id: "Array ini dibaca sebagai pohon: anak dari posisi i ada di 2*i+1 dan 2*i+2. Fungsi mencari jumlah terbesar dari atas sampai ujung. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan, milik pemanggilan yang menjalankannya.",
      en: "This array is read as a tree: the children of position i are at 2*i+1 and 2*i+2. The function finds the largest sum from the top to an end. Fill in the variables right after the given line has run, for the call that runs it.",
    },
    ...varying(
      [2, 8, 1, 3, 1, 17, 4],
      (int) => {
        const d = int(1, 4);
        return [int(1, 9), int(7, 9), int(1, 3), d, d + int(1, 2), int(16, 19), int(1, 5)];
      },
      ([a, b, c, d, e, f, g]) => ({
        explanation: {
          id: `Posisi 1 selesai dulu: ${b} + ${e} = ${b + e}. Lalu posisi 2: ${c} + ${f} = ${c + f}. Akar memilih yang lebih besar, ${c + f}. Memilih anak ${b} hanya karena lebih besar dari ${c} akan salah, karena isi di bawahnya belum dihitung.`,
          en: `Position 1 finishes first: ${b} + ${e} = ${b + e}. Then position 2: ${c} + ${f} = ${c + f}. The root picks the larger one, ${c + f}. Picking the child ${b} only because it is larger than ${c} is wrong, since what lies below is not counted yet.`,
        },
        task: {
          type: "trace",
          code: `const xs = [${a}, ${b}, ${c}, ${d}, ${e}, ${f}, ${g}];
function best(i: number): number {
  if (2 * i + 1 >= xs.length) return xs[i];
  const left = best(2 * i + 1);
  const right = best(2 * i + 2);
  const total = xs[i] + Math.max(left, right);
  return total;
}
console.log(best(0));`,
          checkpoints: [
            { line: 6, visit: 1, variables: ["i", "left", "right", "total"] },
            { line: 6, visit: 2, variables: ["i", "left", "right", "total"] },
            { line: 6, visit: 3, variables: ["i", "left", "right", "total"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "recursion-2-trace-cheapest",
    prompt: {
      id: "cost(n) mencari biaya termurah untuk mengubah n menjadi 1: kurangi 1, atau bagi 2 kalau n genap. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan, milik pemanggilan yang menjalankannya.",
      en: "cost(n) finds the cheapest price to turn n into 1: subtract 1, or halve when n is even. Fill in the variables right after the given line has run, for the call that runs it.",
    },
    ...varying(
      [5, 2],
      (int) => {
        const p = int(3, 9);
        return [p, int(1, p - 1)];
      },
      ([p, more]) => {
        const q = p + more;
        return {
          explanation: {
            id: `Di n = 2, mengurangi (${p}) lebih murah daripada membagi (${q}). Di n = 4, membagi menang: ${q} + ${p} = ${q + p}, lebih kecil dari ${p} + ${2 * p} = ${3 * p}. cost(2) dipanggil dua kali, satu kali dari tiap cabang.`,
            en: `At n = 2, subtracting (${p}) is cheaper than halving (${q}). At n = 4, halving wins: ${q} + ${p} = ${q + p}, which is less than ${p} + ${2 * p} = ${3 * p}. cost(2) is called twice, once from each branch.`,
          },
          task: {
            type: "trace",
            code: `function cost(n: number): number {
  if (n === 1) return 0;
  let best = ${p} + cost(n - 1);
  if (n % 2 === 0) best = Math.min(best, ${q} + cost(n / 2));
  return best;
}
console.log(cost(4));`,
            checkpoints: [
              { line: 5, visit: 1, variables: ["n", "best"] },
              { line: 5, visit: 2, variables: ["n", "best"] },
              { line: 5, visit: 3, variables: ["n", "best"] },
              { line: 5, visit: 4, variables: ["n", "best"] },
            ],
          },
        };
      },
    ),
  },
  {
    ...base,
    id: "recursion-2-time-and-stack",
    prompt: {
      id: "Misalkan g(10) butuh kira-kira 1 detik, dan waktunya sebanding dengan banyaknya pemanggilan. Jawab dua pertanyaan.",
      en: "Say g(10) takes about 1 second, and the time is proportional to the number of calls. Answer two questions.",
    },
    code: `function g(n: number): number {
  if (n === 0) return 1;
  return g(n - 1) + g(n - 1);
}`,
    choices: [
      {
        prompt: { id: "Kira-kira berapa lama g(13)?", en: "About how long does g(13) take?" },
        options: [
          { id: "1,3 detik", en: "1.3 seconds" },
          { id: "3 detik", en: "3 seconds" },
          { id: "8 detik", en: "8 seconds" },
          { id: "1000 detik", en: "1000 seconds" },
        ],
      },
      {
        prompt: { id: "Paling banyak berapa frame g ada di call stack saat g(10)?", en: "At most how many g frames are on the call stack during g(10)?" },
        options: [
          { id: "10", en: "10" },
          { id: "11", en: "11" },
          { id: "1023", en: "1023" },
          { id: "2047", en: "2047" },
        ],
      },
    ],
    explanation: {
      id: "Setiap kenaikan 1 pada n menggandakan pemanggilan, jadi naik 3 berarti sekitar 2 × 2 × 2 = 8 kali lebih lama. Call stack hanya memuat satu jalur, g(10) sampai g(0), yaitu 11 frame. Semua 2047 pemanggilan tidak pernah menumpuk sekaligus.",
      en: "Each step of 1 in n doubles the calls, so 3 more means about 2 × 2 × 2 = 8 times longer. The call stack holds only one path, g(10) down to g(0), which is 11 frames. The 2047 calls are never stacked all at once.",
    },
    task: { type: "choice", answers: [2, 1] },
  },
  {
    ...base,
    id: "recursion-2-missing-base",
    prompt: { id: "Jawab dua pertanyaan tentang fungsi ini.", en: "Answer two questions about this function." },
    code: `function count(n: number): number {
  if (n === 0) return 1;
  return count(n - 1) + count(n - 2);
}
console.log(count(3));`,
    choices: [
      {
        prompt: { id: "Apa yang terjadi saat program dijalankan?", en: "What happens when the program runs?" },
        options: [
          { id: "Mencetak 3", en: "Prints 3" },
          { id: "Mencetak 5", en: "Prints 5" },
          { id: "Error karena pemanggilan terlalu dalam", en: "Fails because the calls go too deep" },
          { id: "Mencetak 0", en: "Prints 0" },
        ],
      },
      {
        prompt: { id: "Satu perubahan mana yang membuat program mencetak 3?", en: "Which single change makes the program print 3?" },
        options: [
          { id: "Tambah: jika n === 1, kembalikan 0", en: "Add: if n === 1, return 0" },
          { id: "Tambah di baris pertama fungsi: jika n < 0, kembalikan 1", en: "Add as the first line of the function: if n < 0, return 1" },
          { id: "Ubah hasil base case n === 0 menjadi 0", en: "Change the result of the base case n === 0 to 0" },
          { id: "Tambah di baris pertama fungsi: jika n < 0, kembalikan 0", en: "Add as the first line of the function: if n < 0, return 0" },
        ],
      },
    ],
    explanation: {
      id: "count(1) memanggil count(-1), yang turun terus karena cabang kedua melompati 0. Dengan n < 0 bernilai 0, count(1) = 1, count(2) = 2, dan count(3) = 3. Kalau n < 0 bernilai 1 hasilnya 5, dan kalau n === 1 bernilai 0 hasilnya 1.",
      en: "count(1) calls count(-1), which keeps going down because the second branch jumps over 0. With n < 0 worth 0, count(1) = 1, count(2) = 2 and count(3) = 3. With n < 0 worth 1 the result is 5, and with n === 1 worth 0 it is 1.",
    },
    task: { type: "choice", answers: [2, 3] },
  },
  {
    ...base,
    id: "recursion-2-no-neighbors",
    prompt: {
      id: "Setiap angka di xs adalah isi satu kotak. Kamu tidak boleh mengambil dua kotak yang bersebelahan. Lengkapi bestSum(xs) secara rekursif agar mengembalikan jumlah terbesar yang bisa diambil. Tidak mengambil apa pun berjumlah 0. xs berisi paling banyak 12 bilangan bulat dari 0 sampai 1000.",
      en: "Each number in xs is the content of one box. You may not take two boxes that are next to each other. Complete bestSum(xs) with recursion so it returns the largest total you can take. Taking nothing gives 0. xs holds at most 12 whole numbers from 0 to 1000.",
    },
    starter: `function bestSum(xs: number[]): number {
  return 0;
}`,
    solution: `function bestSum(xs: number[]): number {
  function go(i: number): number {
    if (i >= xs.length) return 0;
    return Math.max(go(i + 1), xs[i] + go(i + 2));
  }
  return go(0);
}`,
    explanation: {
      id: "Di setiap posisi ada dua cabang: lewati, atau ambil lalu lompat dua posisi. Ambil yang lebih besar. Menjumlahkan posisi selang-seling saja tidak cukup, karena kadang harus melewati dua kotak berturut-turut.",
      en: "Each position has two branches: skip it, or take it and jump two positions. Keep the larger one. Adding every other position is not enough, because sometimes you have to skip two boxes in a row.",
    },
    task: {
      type: "code",
      tests: [
        { call: "bestSum([2, 7, 9, 3, 1])", expected: "12" },
        { call: "bestSum([5, 1, 1, 5])", expected: "10" },
        { call: "bestSum([])", expected: "0", hidden: true },
        { call: "bestSum([4])", expected: "4", hidden: true },
        { call: "bestSum([2, 9, 2])", expected: "9", hidden: true },
        { call: "bestSum([3, 4, 3])", expected: "6", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "recursion-2-fix-closed-point",
    prompt: {
      id: "paths(right, down, closedRight, closedDown) menghitung jalan di kisi yang hanya bergerak ke kanan atau bawah. right dan down adalah langkah yang masih harus ditempuh. Titik dengan sisa persis closedRight dan closedDown tidak boleh dilewati, termasuk titik awal dan tujuan. Kode ini salah. Perbaiki. Semua argumen dari 0 sampai 8.",
      en: "paths(right, down, closedRight, closedDown) counts routes in a grid where you only move right or down. right and down are the steps still to go. The point with exactly closedRight and closedDown left may not be passed, and that includes the start and the goal. This code is wrong. Fix it. All arguments are from 0 to 8.",
    },
    starter: `function paths(right: number, down: number, closedRight: number, closedDown: number): number {
  if (right === closedRight && down === closedDown) return 0;
  if (right === 0 || down === 0) return 1;
  return paths(right - 1, down, closedRight, closedDown) + paths(right, down - 1, closedRight, closedDown);
}`,
    solution: `function paths(right: number, down: number, closedRight: number, closedDown: number): number {
  if (right === closedRight && down === closedDown) return 0;
  if (right === 0 && down === 0) return 1;
  let total = 0;
  if (right > 0) total += paths(right - 1, down, closedRight, closedDown);
  if (down > 0) total += paths(right, down - 1, closedRight, closedDown);
  return total;
}`,
    explanation: {
      id: "Base case lama berhenti di tepi dan langsung menghitung 1, padahal titik tertutup bisa ada di sisa jalan lurus itu. Berhentilah hanya di tujuan, dan panggil cabang hanya untuk arah yang masih punya langkah.",
      en: "The old base case stops at the edge and counts 1 right away, but the closed point may lie on the straight line that is left. Stop only at the goal, and call a branch only for a direction that still has steps.",
    },
    task: {
      type: "code",
      tests: [
        { call: "paths(2, 2, 1, 1)", expected: "2" },
        { call: "paths(2, 2, 0, 1)", expected: "3" },
        { call: "paths(2, 3, 8, 8)", expected: "10" },
        { call: "paths(3, 0, 1, 0)", expected: "0", hidden: true },
        { call: "paths(1, 1, 0, 0)", expected: "0", hidden: true },
        { call: "paths(0, 0, 0, 0)", expected: "0", hidden: true },
      ],
    },
  },
];
