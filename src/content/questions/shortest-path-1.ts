import type { Question } from "../types";
import { varying } from "../vary";

const base = { version: 1, level: "shortest-path-1" };
const options = (...texts: string[]) => texts.map((text) => ({ id: text, en: text }));

export const shortestPath1: Question[] = [
  {
    ...base,
    id: "shortest-path-1-fewest-or-cheapest",
    prompt: {
      id: "Edge berarah dengan bobot: A -> B (10), A -> C (2), C -> D (3), D -> B (1). Jawab untuk perjalanan dari A ke B.",
      en: "Directed weighted edges: A -> B (10), A -> C (2), C -> D (3), D -> B (1). Answer for the trip from A to B.",
    },
    choices: [
      { prompt: { id: "Total bobot termurah", en: "Cheapest total weight" }, options: options("10", "6", "5", "4") },
      {
        prompt: { id: "Jumlah edge pada jalur yang ditemukan BFS biasa", en: "Edges on the path plain BFS finds" },
        options: options("1", "2", "3"),
      },
    ],
    explanation: {
      id: "Jalur A, C, D, B berbobot 2 + 3 + 1 = 6. BFS mengabaikan bobot dan memilih edge langsung karena hanya 1 edge, padahal bobotnya 10. Edge paling sedikit belum tentu paling murah.",
      en: "The path A, C, D, B weighs 2 + 3 + 1 = 6. BFS ignores weights and takes the direct edge because it is only 1 edge, although it weighs 10. Fewest edges is not the same as cheapest.",
    },
    task: { type: "choice", answers: [1, 0] },
  },
  {
    ...base,
    id: "shortest-path-1-relax",
    prompt: {
      id: "Edge [from, to, weight] berarah. Relaxation memperbarui jarak jika lewat from lebih murah. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "Edge [from, to, weight] is directed. Relaxation updates a distance when going through from is cheaper. Fill in the variables right after the given line has run.",
    },
    explanation: {
      id: "dist[2] awalnya 7 lewat edge langsung, lalu turun menjadi 5 lewat node 1. Setelah itu dist[3] dihitung dari 5, bukan dari 7. Kesalahan umum adalah memakai jarak lama.",
      en: "dist[2] is first 7 through the direct edge, then drops to 5 through node 1. After that dist[3] is computed from 5, not from 7. A common mistake is to use the old distance.",
    },
    task: {
      type: "trace",
      code: `const edges = [[0, 2, 7], [0, 1, 2], [1, 2, 3], [2, 3, 4]];
const dist = [0, 100, 100, 100];
for (const [from, to, weight] of edges) {
  const cost = dist[from] + weight;
  if (cost < dist[to]) dist[to] = cost;
  console.log(to, dist[to]);
}`,
      checkpoints: [
        { line: 6, visit: 1, variables: ["cost", "dist"] },
        { line: 6, visit: 3, variables: ["cost", "dist"] },
        { line: 6, visit: 4, variables: ["cost", "dist"] },
      ],
    },
  },
  {
    ...base,
    id: "shortest-path-1-distances",
    prompt: {
      id: "Ada n node bernomor 0 sampai n - 1. Edge [from, to, weight] berarah dan weight tidak negatif. Lengkapi distances(n, edges, start) yang mengembalikan array berisi total bobot termurah dari start ke setiap node, dengan -1 untuk node yang tidak bisa dicapai.",
      en: "There are n nodes numbered 0 to n - 1. Edge [from, to, weight] is directed and weight is not negative. Complete distances(n, edges, start), which returns an array with the cheapest total weight from start to every node, using -1 for nodes that cannot be reached.",
    },
    starter: `function distances(n: number, edges: number[][], start: number): number[] {
  return [];
}`,
    solution: `function distances(n: number, edges: number[][], start: number): number[] {
  const dist: number[] = [];
  const done: boolean[] = [];
  for (let i = 0; i < n; i++) {
    dist.push(Infinity);
    done.push(false);
  }
  dist[start] = 0;
  for (let round = 0; round < n; round++) {
    let node = -1;
    for (let v = 0; v < n; v++) {
      if (!done[v] && (node === -1 || dist[v] < dist[node])) node = v;
    }
    done[node] = true;
    for (const [from, to, weight] of edges) {
      if (from === node && dist[node] + weight < dist[to]) dist[to] = dist[node] + weight;
    }
  }
  return dist.map((d) => (d === Infinity ? -1 : d));
}`,
    explanation: {
      id: "Dijkstra berulang kali mengambil node belum selesai dengan jarak terkecil, lalu me-relax edge keluarnya. Karena bobot tidak negatif, jarak node yang diambil sudah final. Ubah Infinity menjadi -1 hanya di akhir.",
      en: "Dijkstra repeatedly takes the unfinished node with the smallest distance and relaxes its outgoing edges. Since no weight is negative, the distance of the taken node is final. Turn Infinity into -1 only at the end.",
    },
    task: {
      type: "code",
      tests: [
        { call: "distances(3, [[0, 1, 4], [0, 2, 1], [2, 1, 2]], 0)", expected: "[0, 3, 1]" },
        { call: "distances(3, [[0, 1, 5]], 0)", expected: "[0, 5, -1]" },
        { call: "distances(1, [], 0)", expected: "[0]", hidden: true },
        { call: "distances(3, [[0, 1, 2], [2, 1, 3]], 2)", expected: "[-1, 3, 0]", hidden: true },
        { call: "distances(3, [[0, 1, 0], [1, 2, 0], [0, 2, 8], [0, 1, 6]], 0)", expected: "[0, 0, 0]", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "shortest-path-1-order",
    prompt: {
      id: "Program ini menjalankan Dijkstra pada graph berarah. graph[v] berisi pasangan [tetangga, bobot]. Tulis semua output program, satu baris per console.log().",
      en: "This program runs Dijkstra on a directed graph. graph[v] holds pairs of [neighbor, weight]. Write everything the program prints, one line per console.log().",
    },
    explanation: {
      id: "Node diambil menurut jarak sementara terkecil: 0, lalu 2 (jarak 1), lalu 1 (jarak 3), lalu 3 (jarak 4). Jarak node 1 sempat 5 sebelum diperbaiki lewat node 2.",
      en: "Nodes are taken by the smallest tentative distance: 0, then 2 (distance 1), then 1 (distance 3), then 3 (distance 4). Node 1 had distance 5 before node 2 improved it.",
    },
    task: {
      type: "output",
      code: `const graph = [[[1, 5], [2, 1]], [[3, 1]], [[1, 2], [3, 7]], []];
const dist = [0, 100, 100, 100];
const done = [false, false, false, false];
for (let round = 0; round < 4; round++) {
  let node = -1;
  for (let v = 0; v < 4; v++) {
    if (!done[v] && (node === -1 || dist[v] < dist[node])) node = v;
  }
  done[node] = true;
  console.log(node, dist[node]);
  for (const [to, weight] of graph[node]) {
    dist[to] = Math.min(dist[to], dist[node] + weight);
  }
}`,
    },
  },
  {
    ...base,
    id: "shortest-path-1-negative",
    prompt: {
      id: "Edge berarah: A -> B (2), A -> C (5), C -> B (-4). Versi Dijkstra ini tidak pernah mengubah jarak node yang sudah selesai. Berapa jarak B yang ia laporkan, dan berapa yang benar?",
      en: "Directed edges: A -> B (2), A -> C (5), C -> B (-4). This version of Dijkstra never changes the distance of a finished node. What distance does it report for B, and what is the correct one?",
    },
    choices: [
      { prompt: { id: "Dilaporkan", en: "Reported" }, options: options("1", "2", "5") },
      { prompt: { id: "Benar", en: "Correct" }, options: options("1", "2", "-4") },
    ],
    explanation: {
      id: "B selesai lebih dulu dengan jarak 2 karena lebih kecil daripada 5. Padahal A, C, B berbobot 5 - 4 = 1. Bobot negatif mematahkan anggapan bahwa jalur hanya bisa makin mahal.",
      en: "B is finished first with distance 2 because it is smaller than 5. But A, C, B weighs 5 - 4 = 1. A negative weight breaks the assumption that a path can only get more expensive.",
    },
    task: { type: "choice", answers: [1, 0] },
  },
  {
    ...base,
    id: "shortest-path-1-path",
    prompt: {
      id: "Edge [from, to, weight] berarah, weight positif, node bernomor 0 sampai n - 1, dan setiap input punya paling banyak satu jalur termurah dari start ke goal. Lengkapi cheapestPath(n, edges, start, goal) yang mengembalikan node-node jalur itu berurutan dari start sampai goal. Jika goal tidak bisa dicapai, kembalikan array kosong. Jika start sama dengan goal, kembalikan [start].",
      en: "Edge [from, to, weight] is directed, weights are positive, nodes are numbered 0 to n - 1, and every input has at most one cheapest path from start to goal. Complete cheapestPath(n, edges, start, goal), which returns the nodes of that path in order from start to goal. If goal cannot be reached, return an empty array. If start equals goal, return [start].",
    },
    starter: `function cheapestPath(n: number, edges: number[][], start: number, goal: number): number[] {
  return [];
}`,
    solution: `function cheapestPath(n: number, edges: number[][], start: number, goal: number): number[] {
  const dist: number[] = [];
  const prev: number[] = [];
  const done: boolean[] = [];
  for (let i = 0; i < n; i++) {
    dist.push(Infinity);
    prev.push(-1);
    done.push(false);
  }
  dist[start] = 0;
  for (let round = 0; round < n; round++) {
    let node = -1;
    for (let v = 0; v < n; v++) {
      if (!done[v] && (node === -1 || dist[v] < dist[node])) node = v;
    }
    done[node] = true;
    for (const [from, to, weight] of edges) {
      if (from === node && dist[node] + weight < dist[to]) {
        dist[to] = dist[node] + weight;
        prev[to] = node;
      }
    }
  }
  if (dist[goal] === Infinity) return [];
  const path: number[] = [];
  for (let v = goal; v !== -1; v = prev[v]) path.push(v);
  return path.reverse();
}`,
    explanation: {
      id: "Setiap kali jarak sebuah node membaik, catat node sebelumnya. Di akhir, telusuri catatan itu mundur dari goal lalu balik hasilnya. Catatan harus ikut diganti saat ada jalur yang lebih murah.",
      en: "Every time the distance of a node improves, record the node before it. At the end, follow those records back from goal and reverse the result. The record must be replaced too when a cheaper path appears.",
    },
    task: {
      type: "code",
      tests: [
        { call: "cheapestPath(4, [[0, 3, 9], [0, 1, 2], [1, 3, 3]], 0, 3)", expected: "[0, 1, 3]" },
        { call: "cheapestPath(3, [[0, 1, 1]], 0, 2)", expected: "[]" },
        { call: "cheapestPath(1, [], 0, 0)", expected: "[0]", hidden: true },
        { call: "cheapestPath(3, [[0, 1, 1], [1, 2, 1]], 2, 0)", expected: "[]", hidden: true },
        { call: "cheapestPath(5, [[4, 0, 10], [4, 2, 1], [2, 3, 1], [3, 0, 1], [0, 1, 1]], 4, 1)", expected: "[4, 2, 3, 0, 1]", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "shortest-path-1-walk-back",
    prompt: {
      id: "Edge [from, to, weight] berarah dan selalu dari nomor kecil ke nomor besar, jadi satu kali relaxation menurut urutan daftar sudah cukup. Tulis semua output program, satu baris per console.log().",
      en: "Edge [from, to, weight] is directed and always goes from a smaller to a larger number, so one pass of relaxation in list order is enough. Write everything the program prints, one line per console.log().",
    },
    ...varying(
      [2, 3, 1, 4, 3, 2],
      (int) => {
        const a = int(1, 3);
        const b = a + int(1, 2);
        const d = int(1, 2);
        const e = int(2, 4);
        return [a, b, d + b - a + int(1, 3), d, e, b + d + e + int(1, 4)];
      },
      ([a, b, c, d, e, f]) => ({
        explanation: {
          id: `Node 3 mula-mula dicatat lewat node 1 dengan jarak ${a + c}, lalu diganti lewat node 2 dengan ${b + d}. Node 4 mula-mula ${f} lewat edge langsung, lalu menjadi ${b + d + e}. Loop terakhir berjalan mundur mengikuti prev, jadi tujuan dicetak lebih dulu. Node 1 tidak ada di jalur, walaupun edge dari 0 ke 1 lebih murah daripada edge dari 0 ke 2.`,
          en: `Node 3 is first recorded through node 1 with distance ${a + c}, then replaced through node 2 with ${b + d}. Node 4 is first ${f} through the direct edge, then becomes ${b + d + e}. The last loop walks backward along prev, so the target is printed first. Node 1 is not on the path, although the edge from 0 to 1 is cheaper than the edge from 0 to 2.`,
        },
        task: {
          type: "output",
          code: `const edges = [[0, 1, ${a}], [0, 2, ${b}], [0, 4, ${f}], [1, 3, ${c}], [2, 3, ${d}], [3, 4, ${e}]];
const dist = [0, Infinity, Infinity, Infinity, Infinity];
const prev = [-1, -1, -1, -1, -1];
for (const [from, to, weight] of edges) {
  if (dist[from] + weight < dist[to]) {
    dist[to] = dist[from] + weight;
    prev[to] = from;
  }
}
for (let v = 4; v !== -1; v = prev[v]) console.log(v, dist[v]);`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "shortest-path-1-stop-early",
    prompt: {
      id: "Edge berarah: A -> B (2), A -> G (15), B -> C (3), B -> G (11), C -> G (4). Kita hanya perlu jarak dari A ke G. Jarak berapa yang dilaporkan oleh dua cara berhenti ini?",
      en: "Directed edges: A -> B (2), A -> G (15), B -> C (3), B -> G (11), C -> G (4). We only need the distance from A to G. What distance do these two ways of stopping report?",
    },
    choices: [
      {
        prompt: { id: "Berhenti begitu G pertama kali mendapat jarak", en: "Stop as soon as G first gets a distance" },
        options: options("9", "13", "15"),
      },
      {
        prompt: {
          id: "Berhenti saat G diambil sebagai node belum selesai yang terdekat",
          en: "Stop when G is taken as the nearest unfinished node",
        },
        options: options("9", "13", "15"),
      },
    ],
    explanation: {
      id: "G mendapat 15 saat A diproses, lalu turun menjadi 13 lewat B dan 9 lewat C. Jarak baru final saat G diambil, bukan saat pertama ditemukan. Berhenti di G baru aman setelah semua node yang lebih dekat selesai.",
      en: "G gets 15 when A is processed, then drops to 13 through B and 9 through C. A distance is final when G is taken, not when it is first found. Stopping at G is safe only after every nearer node is finished.",
    },
    task: { type: "choice", answers: [2, 0] },
  },
  {
    ...base,
    id: "shortest-path-1-small-infinity",
    prompt: {
      id: "Program ini memakai angka far sebagai tanda belum tercapai. Edge [from, to, weight] berarah. Tulis semua output program, satu baris per console.log().",
      en: "This program uses the number far to mean not reached yet. Edge [from, to, weight] is directed. Write everything the program prints, one line per console.log().",
    },
    ...varying(
      [60, 15, 20, 30],
      (int) => {
        const far = int(5, 9) * 10;
        const a = int(10, 20);
        const b = int(10, 20);
        return [far, a, b, far - a - b + int(1, 15)];
      },
      ([far, a, b, c]) => ({
        explanation: {
          id: `Node 1 dan 2 mendapat ${a} dan ${a + b}. Jalur ke node 3 berbobot ${a + b + c}, tetapi ${a + b + c} < ${far} bernilai false, jadi jaraknya tidak pernah diganti dan dicetak -1 seperti node 4. Tanda tak hingga harus lebih besar dari jalur mana pun, misalnya Infinity.`,
          en: `Nodes 1 and 2 get ${a} and ${a + b}. The path to node 3 weighs ${a + b + c}, but ${a + b + c} < ${far} is false, so its distance is never replaced and -1 is printed, as for node 4. The mark for infinity must be larger than any path, for example Infinity.`,
        },
        task: {
          type: "output",
          code: `const far = ${far};
const dist = [0, far, far, far, far];
for (const [from, to, weight] of [[0, 1, ${a}], [1, 2, ${b}], [2, 3, ${c}]]) {
  const cost = dist[from] + weight;
  if (cost < dist[to]) dist[to] = cost;
}
for (let v = 1; v < 5; v++) {
  console.log(v, dist[v] === far ? -1 : dist[v]);
}`,
        },
      }),
    ),
  },
  {
    ...base,
    id: "shortest-path-1-stale-entries",
    prompt: {
      id: "Program ini menjalankan Dijkstra dengan queue berisi [jarak, node] yang diurutkan sebelum setiap pengambilan. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan.",
      en: "This program runs Dijkstra with a queue of [distance, node] that is sorted before every removal. Fill in the variables right after the given line has run.",
    },
    ...varying(
      [2, 3, 7, 4, 8],
      (int) => {
        const b = int(1, 4);
        const c = int(2, 4);
        const gap = int(1, 3);
        const e = gap + int(1, 3);
        return [b, c, b + c + gap, e, c + e + int(1, 4)];
      },
      ([b, c, a, e, d]) => ({
        explanation: {
          id: `Node 1 masuk queue dua kali, dengan ${a} lalu ${b + c}. Node 3 juga dua kali, dengan ${b + d} lalu ${b + c + e}. Entry yang lebih mahal keluar belakangan dan dilewati: jarak ${a} dan ${b + d}. Karena itu skipped menjadi 2.`,
          en: `Node 1 enters the queue twice, with ${a} and then ${b + c}. Node 3 also enters twice, with ${b + d} and then ${b + c + e}. The more expensive entry comes out later and is skipped: distances ${a} and ${b + d}. That is why skipped becomes 2.`,
        },
        task: {
          type: "trace",
          code: `const graph = [[[1, ${a}], [2, ${b}]], [[3, ${e}]], [[1, ${c}], [3, ${d}]], []];
const dist = [0, Infinity, Infinity, Infinity];
const queue = [[0, 0]];
let skipped = 0;
while (queue.length > 0) {
  queue.sort((x, y) => x[0] - y[0]);
  const [d, node] = queue.shift()!;
  if (d > dist[node]) skipped++;
  else for (const [to, weight] of graph[node]) {
    if (d + weight < dist[to]) {
      dist[to] = d + weight;
      queue.push([dist[to], to]);
    }
  }
  const left = queue.length;
  console.log(node, left);
}`,
          checkpoints: [
            { line: 16, visit: 3, variables: ["d", "left", "skipped"] },
            { line: 16, visit: 4, variables: ["d", "left", "skipped"] },
            { line: 16, visit: 6, variables: ["d", "left", "skipped"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "shortest-path-1-two-starts",
    prompt: {
      id: "Lima kota berjajar, dan jalannya dua arah. Rumah sakit ada di node 0 dan node 4, jadi keduanya mulai dengan jarak 0. Jika dua jarak sama, node bernomor kecil diambil lebih dulu. Isi nilai variabel tepat setelah baris yang diminta selesai dijalankan. Tulis array seperti [1, 2, 3].",
      en: "Five towns stand in a row, and the roads go both ways. There are hospitals at node 0 and node 4, so both start with distance 0. If two distances are equal, the smaller node number is taken first. Fill in the variables right after the given line has run. Write an array like [1, 2, 3].",
    },
    ...varying(
      [4, 2, 6, 2],
      (int) => {
        const right = int(1, 3);
        const left = right + int(1, 3);
        const b = int(1, 3);
        return [left, b, left + b - right + int(1, 3), right];
      },
      ([a, b, c, d]) => ({
        explanation: {
          id: `Node 0 dan 4 diambil lebih dulu karena jaraknya 0. Lalu node 3 (${d}) memberi node 2 jarak ${d + c}. Setelah itu node 1 (${a}) memperbaikinya menjadi ${a + b}. Dengan dua titik awal, setiap node mendapat jarak ke rumah sakit terdekat dalam satu kali jalan.`,
          en: `Nodes 0 and 4 are taken first because their distance is 0. Then node 3 (${d}) gives node 2 the distance ${d + c}. After that node 1 (${a}) improves it to ${a + b}. With two start points, every node gets the distance to its nearest hospital in a single run.`,
        },
        task: {
          type: "trace",
          code: `const graph = [[[1, ${a}]], [[0, ${a}], [2, ${b}]], [[1, ${b}], [3, ${c}]], [[2, ${c}], [4, ${d}]], [[3, ${d}]]];
const dist = [0, 100, 100, 100, 0];
const done = [false, false, false, false, false];
for (let round = 0; round < 5; round++) {
  let node = -1;
  for (let v = 0; v < 5; v++) {
    if (!done[v] && (node === -1 || dist[v] < dist[node])) node = v;
  }
  done[node] = true;
  for (const [to, weight] of graph[node]) {
    dist[to] = Math.min(dist[to], dist[node] + weight);
  }
  console.log(node);
}`,
          checkpoints: [
            { line: 13, visit: 2, variables: ["node", "dist"] },
            { line: 13, visit: 3, variables: ["node", "dist"] },
            { line: 13, visit: 4, variables: ["node", "dist"] },
          ],
        },
      }),
    ),
  },
  {
    ...base,
    id: "shortest-path-1-add-constant",
    prompt: {
      id: "Edge berarah: A -> B (4), B -> C (-3), A -> C (2). Untuk menghilangkan bobot negatif, seseorang menambah 3 ke setiap edge, lalu mencari jalur termurah dari A ke C.",
      en: "Directed edges: A -> B (4), B -> C (-3), A -> C (2). To get rid of the negative weight, someone adds 3 to every edge and then looks for the cheapest path from A to C.",
    },
    choices: [
      {
        prompt: { id: "Jalur termurah sebelum dan sesudah diubah", en: "Cheapest path before and after the change" },
        options: [
          { id: "Sebelum A, B, C. Sesudah A, B, C", en: "Before A, B, C. After A, B, C" },
          { id: "Sebelum A, B, C. Sesudah A, C", en: "Before A, B, C. After A, C" },
          { id: "Sebelum A, C. Sesudah A, C", en: "Before A, C. After A, C" },
        ],
      },
      {
        prompt: { id: "Apa sebabnya?", en: "What is the reason?" },
        options: [
          { id: "Jalur dengan lebih banyak edge mendapat tambahan lebih banyak", en: "A path with more edges gets the addition more times" },
          { id: "Bobot 0 tidak boleh dipakai pada jalur termurah", en: "A weight of 0 may not be used on a cheapest path" },
          { id: "Setiap jalur bertambah 3, jadi urutannya tetap", en: "Every path grows by 3, so the order stays" },
        ],
      },
    ],
    explanation: {
      id: "Sebelum diubah, A, B, C berbobot 4 - 3 = 1 dan A, C berbobot 2. Sesudah diubah menjadi 7 + 0 = 7 dan 5. Jalur dua edge bertambah 6, jalur satu edge hanya 3. Jadi menggeser semua bobot tidak bisa dipakai untuk menyiasati bobot negatif.",
      en: "Before the change, A, B, C weighs 4 - 3 = 1 and A, C weighs 2. After it they are 7 + 0 = 7 and 5. The path with two edges grows by 6, the one with one edge only by 3. So shifting every weight is no way around negative weights.",
    },
    task: { type: "choice", answers: [1, 0] },
  },
  {
    ...base,
    id: "shortest-path-1-scan-cost",
    prompt: {
      id: "work(n) menjalankan Dijkstra tanpa heap pada rantai 0 -> 1 -> ... -> n - 1. Hitung hanya pemanggilan console.log(): satu per node yang dilihat saat mencari yang terdekat, dan satu per edge yang di-relax. Berapa jumlahnya untuk nilai n pada panggilan, apa rumusnya, dan bagaimana pertumbuhannya?",
      en: "work(n) runs Dijkstra without a heap on the chain 0 -> 1 -> ... -> n - 1. Count only the console.log() calls: one per node looked at while searching for the nearest, and one per edge relaxed. How many are there for the n in the call, what is the formula, and how does it grow?",
    },
    ...varying(
      12,
      (int) => int(6, 30),
      (n) => ({
        explanation: {
          id: `Ada ${n} ronde, dan tiap ronde melihat ${n} node, jadi ${n * n} baris. Edge-nya hanya ${n - 1}. Totalnya n² + n - 1 = ${n * n + n - 1}. Edge sedikit pun tidak mengurangi biaya pencarian node terdekat. Bagian itulah yang dipercepat oleh heap.`,
          en: `There are ${n} rounds and each one looks at ${n} nodes, so ${n * n} lines. There are only ${n - 1} edges. The total is n² + n - 1 = ${n * n + n - 1}. Having few edges does not lower the cost of finding the nearest node. That is the part a heap speeds up.`,
        },
        task: {
          type: "complexity",
          code: `function work(n: number): void {
  const dist: number[] = [];
  const done: boolean[] = [];
  for (let i = 0; i < n; i++) {
    dist.push(i === 0 ? 0 : Infinity);
    done.push(false);
  }
  for (let round = 0; round < n; round++) {
    let node = -1;
    for (let v = 0; v < n; v++) {
      console.log("look", v);
      if (!done[v] && (node === -1 || dist[v] < dist[node])) node = v;
    }
    done[node] = true;
    if (node + 1 < n) {
      console.log("relax", node);
      dist[node + 1] = dist[node] + 1;
    }
  }
}`,
          call: "work(n)",
          n,
          formula: "n*n+n-1",
          growth: "quadratic",
        },
      }),
    ),
  },
  {
    ...base,
    id: "shortest-path-1-grid",
    prompt: {
      id: "grid berisi biaya masuk setiap kotak, bulat dari 0 sampai 100, dengan 1 sampai 8 baris dan 1 sampai 8 kolom. Kamu mulai di kiri atas dan mau ke kanan bawah. Kamu boleh bergerak ke atas, bawah, kiri, atau kanan. Tulis cheapestRoute(grid) yang mengembalikan total biaya termurah dari semua kotak yang dilewati, termasuk kotak awal dan akhir.",
      en: "grid holds the cost to enter every cell, whole numbers from 0 to 100, with 1 to 8 rows and 1 to 8 columns. You start at the top left and want to reach the bottom right. You may move up, down, left or right. Write cheapestRoute(grid), which returns the cheapest total cost of all cells on the way, including the first and the last one.",
    },
    starter: `function cheapestRoute(grid: number[][]): number {

}`,
    solution: `function cheapestRoute(grid: number[][]): number {
  const rows = grid.length;
  const cols = grid[0].length;
  const dist = grid.map((row) => row.map(() => Infinity));
  const done = grid.map((row) => row.map(() => false));
  dist[0][0] = grid[0][0];
  for (let round = 0; round < rows * cols; round++) {
    let r = -1;
    let c = -1;
    for (let i = 0; i < rows; i++) {
      for (let j = 0; j < cols; j++) {
        if (!done[i][j] && (r === -1 || dist[i][j] < dist[r][c])) {
          r = i;
          c = j;
        }
      }
    }
    done[r][c] = true;
    for (const [i, j] of [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]]) {
      if (i >= 0 && i < rows && j >= 0 && j < cols) {
        dist[i][j] = Math.min(dist[i][j], dist[r][c] + grid[i][j]);
      }
    }
  }
  return dist[rows - 1][cols - 1];
}`,
    explanation: {
      id: "Setiap kotak adalah node, dan edge ke kotak tetangga berbobot biaya masuk kotak itu. Bobotnya tidak negatif, jadi Dijkstra berlaku. Jarak awal adalah biaya kotak pertama, bukan 0. Jalur termurah bisa berbelok ke kiri atau naik, jadi mengisi tabel hanya dari atas dan kiri tidak cukup.",
      en: "Every cell is a node, and the edge into a neighbor cell weighs the cost of entering it. No weight is negative, so Dijkstra applies. The start distance is the cost of the first cell, not 0. The cheapest path may turn left or go up, so filling a table only from above and from the left is not enough.",
    },
    task: {
      type: "code",
      tests: [
        { call: "cheapestRoute([[1, 3, 1], [1, 5, 1], [4, 2, 1]])", expected: "7" },
        { call: "cheapestRoute([[1, 1, 1], [9, 9, 1], [1, 1, 1], [1, 9, 9], [1, 1, 1]])", expected: "11" },
        { call: "cheapestRoute([[7]])", expected: "7", hidden: true },
        { call: "cheapestRoute([[2, 99, 2, 2, 2], [2, 99, 2, 99, 2], [2, 2, 2, 99, 2]])", expected: "22", hidden: true },
        { call: "cheapestRoute([[0, 0], [0, 0]])", expected: "0", hidden: true },
        { call: "cheapestRoute([[1, 2, 3, 4]])", expected: "10", hidden: true },
      ],
    },
  },
  {
    ...base,
    id: "shortest-path-1-signal-bug",
    prompt: {
      id: "Sinyal dikirim dari start. Edge [from, to, weight] berarah, weight adalah lama kirim, bulat dari 0 sampai 1000, dan node bernomor 0 sampai n - 1, dengan 1 ≤ n ≤ 20. Ada paling banyak 100 edge. signalTime(n, edges, start) harus mengembalikan waktu paling awal saat semua node sudah menerima sinyal lewat jalur tercepat masing-masing, atau -1 jika ada node yang tidak pernah menerimanya. Kode ini salah. Cari dan perbaiki.",
      en: "A signal is sent from start. Edge [from, to, weight] is directed, weight is the travel time, a whole number from 0 to 1000, and nodes are numbered 0 to n - 1, with 1 ≤ n ≤ 20. There are at most 100 edges. signalTime(n, edges, start) must return the earliest time at which every node has received the signal along its fastest path, or -1 if some node never gets it. This code is wrong. Find and fix the bug.",
    },
    starter: `function signalTime(n: number, edges: number[][], start: number): number {
  const dist: number[] = [];
  for (let i = 0; i < n; i++) dist.push(Infinity);
  dist[start] = 0;
  const queue = [start];
  while (queue.length > 0) {
    const node = queue.shift()!;
    for (const [from, to, weight] of edges) {
      if (from === node && dist[to] === Infinity) {
        dist[to] = dist[node] + weight;
        queue.push(to);
      }
    }
  }
  const slowest = Math.max(...dist);
  return slowest === Infinity ? -1 : slowest;
}`,
    solution: `function signalTime(n: number, edges: number[][], start: number): number {
  const dist: number[] = [];
  const done: boolean[] = [];
  for (let i = 0; i < n; i++) {
    dist.push(Infinity);
    done.push(false);
  }
  dist[start] = 0;
  for (let round = 0; round < n; round++) {
    let node = -1;
    for (let v = 0; v < n; v++) {
      if (!done[v] && (node === -1 || dist[v] < dist[node])) node = v;
    }
    done[node] = true;
    for (const [from, to, weight] of edges) {
      if (from === node) dist[to] = Math.min(dist[to], dist[node] + weight);
    }
  }
  const slowest = Math.max(...dist);
  return slowest === Infinity ? -1 : slowest;
}`,
    explanation: {
      id: "Kode awal seperti BFS: jarak sebuah node dikunci saat pertama ditemukan, padahal jalur dengan edge lebih banyak bisa lebih cepat. Pakai Dijkstra, yaitu ganti jarak setiap kali ada yang lebih murah dan proses node terdekat lebih dulu. Jawabannya adalah jarak terbesar di antara semua node.",
      en: "The starting code behaves like BFS: the distance of a node is fixed when it is first found, although a path with more edges can be faster. Use Dijkstra: replace a distance whenever a cheaper one appears and process the nearest node first. The answer is the largest distance over all nodes.",
    },
    task: {
      type: "code",
      tests: [
        { call: "signalTime(4, [[0, 1, 10], [0, 2, 1], [2, 1, 2], [1, 3, 1]], 0)", expected: "4" },
        { call: "signalTime(3, [[0, 1, 5]], 0)", expected: "-1" },
        { call: "signalTime(1, [], 0)", expected: "0", hidden: true },
        { call: "signalTime(3, [[1, 0, 2], [1, 2, 7]], 1)", expected: "7", hidden: true },
        { call: "signalTime(3, [[0, 1, 0], [1, 2, 0], [0, 2, 9]], 0)", expected: "0", hidden: true },
        { call: "signalTime(4, [[0, 3, 1], [0, 1, 8], [3, 1, 2], [1, 2, 1]], 0)", expected: "4", hidden: true },
      ],
    },
  },
];
